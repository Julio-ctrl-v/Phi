/* Phi — appli de révision : parcours, fiches, quiz à répétition espacée, matériaux, outils de calcul. */
'use strict';

const APP_VERSION = '2026-12-08a';
const CLE = 'phi-v1';
const NIVEAUX = { 1: 'Fondamentaux', 2: 'Technicien', 3: 'Ingénieur' };
const INTERVALLES = [0, 1, 3, 7, 16, 35];          // jours avant de revoir une question, par boîte
const LAMBDA = 'http://127.0.0.1:8765/';

// ---------------------------------------------------------------- utilitaires
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (x, d = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: d });
const nfx = (x, d) => Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const dateCle = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const auj = () => dateCle(new Date());
const plusJours = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dateCle(d); };
const dateFr = (cle) => new Date(cle + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const melanger = (t) => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sansAccents = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const texteBrut = (html) => String(html).replace(/<[^>]+>/g, ' ');
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const vue = $('#vue');

// ---------------------------------------------------------------- état (localStorage)
const ETAT_VIDE = () => ({ lues: {}, cartes: {}, derniere: null, positionnement: null, paroi: null, soleil: null, rosee: null });
let S = charger();
function charger() {
  try { return Object.assign(ETAT_VIDE(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { return ETAT_VIDE(); }
}
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { /* stockage plein ou privé */ } }

// ---------------------------------------------------------------- index du contenu
const MODULES = PHI.modules.slice().sort((a, b) => a.ordre - b.ordre);
const FICHES = new Map();      // id -> { f, m }
const QUESTIONS = new Map();   // id -> { q, f, m }
const MATS = new Map(PHI.mats.map((m) => [m.id, m]));
for (const m of MODULES) {
  m.fiches.sort((a, b) => a.niveau - b.niveau);   // tri stable : l'ordre de rédaction est gardé dans un niveau
  for (const f of m.fiches) {
    FICHES.set(f.id, { f, m });
    f.questions.forEach((q, j) => QUESTIONS.set(`${f.id}#${j}`, { q, f, m }));
  }
}
const idsQuestions = (f) => f.questions.map((_, j) => `${f.id}#${j}`);
const ORDRE_MODULE = MODULES.flatMap((m) => m.fiches.map((f) => f.id));                       // lecture module par module
const PARCOURS = [1, 2, 3].flatMap((n) => MODULES.flatMap((m) => m.fiches.filter((f) => f.niveau === n).map((f) => f.id))); // ordre conseillé
const LEXIQUE = (() => {
  const vus = new Set(), l = [];
  for (const m of MODULES) for (const t of m.lexique || []) {
    const k = sansAccents(t.terme);
    if (!vus.has(k)) { vus.add(k); l.push({ ...t, module: m.titre }); }
  }
  return l.sort((a, b) => a.terme.localeCompare(b.terme, 'fr', { sensitivity: 'base' }));
})();

// ---------------------------------------------------------------- répétition espacée
function marquerLue(fid) {
  if (!S.lues[fid]) S.lues[fid] = auj();
  for (const id of idsQuestions(FICHES.get(fid).f)) if (!S.cartes[id]) S.cartes[id] = { b: 0, due: auj(), n: 0, ok: 0 };
  sauver();
}
function noter(qid, juste) {
  const c = S.cartes[qid] || (S.cartes[qid] = { b: 0, due: auj(), n: 0, ok: 0 });
  c.n++;
  if (juste) { c.ok++; c.b = Math.min(c.b + 1, 5); } else c.b = 1;
  c.due = plusJours(juste ? INTERVALLES[c.b] : 1);
  c.der = auj();
  sauver();
}
const questionsDues = () => Object.entries(S.cartes)
  .filter(([id, c]) => QUESTIONS.has(id) && c.due <= auj())
  .sort((a, b) => a[1].due.localeCompare(b[1].due) || a[1].b - b[1].b)
  .map(([id]) => id);
const maitrisee = (id) => (S.cartes[id]?.b || 0) >= 3;
function stats(fiches) {
  const qs = fiches.flatMap(idsQuestions);
  return {
    lues: fiches.filter((f) => S.lues[f.id]).length, total: fiches.length, nq: qs.length,
    maitrise: qs.length ? qs.filter(maitrisee).length / qs.length : 0,
  };
}
const fichesNiveau = (n) => MODULES.flatMap((m) => m.fiches.filter((f) => f.niveau === n));
const pct = (x) => `${Math.round(x * 100)} %`;
const barre = (x, classe = '') => `<div class="barre-prog ${classe}" role="img" aria-label="${pct(x)}"><span style="width:${Math.round(x * 100)}%"></span></div>`;
const badgeNiveau = (n) => `<span class="badge n${n}">${NIVEAUX[n]}</span>`;

// ---------------------------------------------------------------- routeur (le bouton Retour du téléphone revient à l'écran d'avant)
const ROUTES = {
  '': accueil, parcours, module: vueModule, fiche: vueFiche, quiz: vueQuiz, reviser, materiaux, materiau: vueMateriau,
  comparer, outils, paroi: outilParoi, soleil: outilSoleil, rosee: outilRosee, lexique, progres, positionnement,
};
const ONGLET = { '': 'accueil', parcours: 'parcours', module: 'parcours', fiche: 'parcours', quiz: 'reviser', reviser: 'reviser', positionnement: 'reviser',
  materiaux: 'materiaux', materiau: 'materiaux', comparer: 'materiaux', outils: 'outils', paroi: 'outils', soleil: 'outils', rosee: 'outils' };
let routeCourante = '';
function router() {
  const [nom = '', ...params] = location.hash.replace(/^#\/?/, '').split('/');
  routeCourante = ROUTES[nom] ? nom : '';
  vue.innerHTML = '';
  try { (ROUTES[routeCourante])(...params.map(decodeURIComponent)); }
  catch (e) { console.error(e); vue.innerHTML = `<p class="vide">Cet écran n'a pas pu s'afficher. <a href="#/">Retour à l'accueil</a></p>`; }
  const onglet = ONGLET[routeCourante];
  $$('[data-onglet]').forEach((a) => a.classList.toggle('actif', a.dataset.onglet === onglet));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', router);
const aller = (h) => { location.hash = h; };

// ---------------------------------------------------------------- aide « ? » (deux phrases par écran)
const AIDE = {
  '': ['Accueil', 'L’accueil propose la révision du jour et la prochaine fiche du parcours conseillé. Les fiches lues alimentent la révision espacée : une question réussie revient de plus en plus tard, une question ratée revient le lendemain.'],
  parcours: ['Parcours', 'Quatre modules, chacun en trois niveaux : Fondamentaux, Technicien, Ingénieur. L’ordre conseillé fait tous les niveaux 1, puis les niveaux 2, puis les niveaux 3.'],
  module: ['Module', 'Les fiches sont rangées par niveau. Une coche indique une fiche lue ; le pourcentage, la part de ses questions maîtrisées.'],
  fiche: ['Fiche', 'Lis d’abord « En bref », puis déplie les rubriques utiles. « Tester mes connaissances » marque la fiche comme lue et place ses questions dans ta révision espacée.'],
  quiz: ['Quiz', 'Réponds, puis lis toujours l’explication : c’est elle qui fait apprendre. Une bonne réponse espace la prochaine révision, une erreur la ramène au lendemain.'],
  reviser: ['Réviser', 'La révision du jour reprend les questions arrivées à échéance. L’entraînement libre tire des questions au hasard dans un module, sans attendre l’échéance.'],
  positionnement: ['Test de positionnement', 'Une question par module et par niveau pour situer ton point de départ. Le résultat ne touche pas à ta révision espacée.'],
  materiaux: ['Matériaux', 'Valeurs indicatives et impossibilités de mise en œuvre de chaque matériau. Coche deux ou trois matériaux pour les comparer à résistance thermique égale.'],
  materiau: ['Matériau', 'Les fourchettes sont indicatives : pour un projet, prendre les valeurs certifiées du produit posé. Les indicateurs calculés comparent les matériaux pour une même résistance R = 5 m²·K/W.'],
  comparer: ['Comparer', 'Comparaison à résistance thermique égale (R = 5 m²·K/W) : épaisseur, masse et déphasage d’une couche seule. Le déphasage réel dépend de toute la paroi : utiliser l’outil Paroi.'],
  outils: ['Outils', 'Trois calculateurs pour s’exercer : paroi (U, déphasage, condensation), soleil et casquettes, point de rosée. Ce sont des outils pédagogiques, pas des notes de calcul.'],
  paroi: ['Paroi', 'Compose une paroi de l’intérieur vers l’extérieur : U, déphasage (NF EN ISO 13786) et diagramme de Glaser s’actualisent. Glaser ignore la capillarité et la sorption : pour les biosourcés, seul un calcul dynamique conclut.'],
  soleil: ['Soleil et casquette', 'Hauteur du soleil à midi solaire et longueur de casquette pour une baie plein sud. Le calcul ne vaut ni pour les autres heures ni pour les façades est et ouest.'],
  rosee: ['Point de rosée', 'À partir de la température et de l’humidité relative de l’air : pression de vapeur, point de rosée, humidité absolue. Avec une température de surface, l’outil indique le risque de condensation superficielle.'],
  lexique: ['Lexique', 'Les termes de tous les modules. La recherche ignore les accents.'],
  progres: ['Progrès et sauvegarde', 'La progression est enregistrée sur cet appareil uniquement. Exporte une sauvegarde pour la garder ou la transférer sur un autre appareil.'],
};
const dialogue = $('#dialogue');
function ouvrirDialogue(titre, html) {
  $('#dialogue-titre').textContent = titre;
  $('#dialogue-corps').innerHTML = html;
  dialogue.showModal();
}
$('#dialogue-fermer').onclick = () => dialogue.close();
dialogue.addEventListener('click', (e) => { if (e.target === dialogue) dialogue.close(); });
$('#btn-aide').onclick = () => {
  const [titre, texte] = AIDE[routeCourante] || AIDE[''];
  let html = `<p>${texte}</p>`;
  const [, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (routeCourante === 'module' && MODULES.find((m) => m.id === id)) html += `<p>${esc(MODULES.find((m) => m.id === id).aide)}</p>`;
  if (routeCourante === 'fiche' && FICHES.has(id)) html += `<p>${esc(FICHES.get(id).m.aide)}</p>`;
  ouvrirDialogue(titre, html);
};

// ---------------------------------------------------------------- accueil
function accueil() {
  const dues = questionsDues();
  const prochaine = PARCOURS.find((id) => !S.lues[id]);
  const derniere = S.derniere && FICHES.get(S.derniere);
  const niv = [1, 2, 3].map((n) => ({ n, s: stats(fichesNiveau(n)) }));
  vue.innerHTML = `
    <section class="carte">
      <h2>Révision du jour</h2>
      ${dues.length
        ? `<p>${dues.length} question${dues.length > 1 ? 's' : ''} à revoir.</p><button class="principal" id="go-rev">Réviser maintenant</button>`
        : `<p class="discret">${Object.keys(S.cartes).length ? 'Rien à revoir aujourd’hui.' : 'Lis une première fiche : ses questions alimenteront ta révision.'}</p>`}
    </section>
    ${prochaine ? `<a class="carte bref" href="#/fiche/${prochaine}">
      <span class="discret">Prochaine fiche du parcours</span>
      <h2>${esc(FICHES.get(prochaine).f.titre)}</h2>
      <span class="discret">${esc(FICHES.get(prochaine).m.titre)} · ${NIVEAUX[FICHES.get(prochaine).f.niveau]}</span></a>` : ''}
    ${derniere && derniere.f.id !== prochaine ? `<p class="discret">Reprendre : <a href="#/fiche/${derniere.f.id}">${esc(derniere.f.titre)}</a></p>` : ''}
    <h2>Niveaux</h2>
    <div class="niveaux">${niv.map(({ n, s }) => `<a class="carte" href="#/parcours"><strong>${NIVEAUX[n]}</strong>
      <span class="pct">${pct(s.maitrise)}</span>${barre(s.maitrise, n === 3 ? 'chaud' : '')}<span class="discret">${s.lues}/${s.total} fiches lues</span></a>`).join('')}</div>
    <p class="discret" style="margin-top:1rem">${S.positionnement ? '' : `<a href="#/positionnement">Faire le test de positionnement</a> · `}<a href="#/lexique">Lexique</a> · <a href="#/progres">Progrès et sauvegarde</a></p>
    ${MODULES.length ? '' : '<p class="vide">Le contenu n’est pas encore chargé.</p>'}`;
  $('#go-rev')?.addEventListener('click', () => lancerQuiz(dues.slice(0, 20), { mode: 'revision', titre: 'Révision du jour' }));
}

// ---------------------------------------------------------------- parcours et modules
function parcours() {
  vue.innerHTML = `<h1>Parcours</h1>
    <p class="discret">Ordre conseillé : les fiches de niveau 1 de tous les modules, puis les niveaux 2, puis 3.</p>
    <input type="search" class="recherche" id="cherche" placeholder="Chercher une fiche… (ex. déphasage, paille, Glaser)" aria-label="Chercher une fiche">
    <div id="res-recherche"></div>
    <div id="liste-modules" class="grille-cartes">${MODULES.map((m) => {
      const s = stats(m.fiches);
      return `<a class="carte" href="#/module/${m.id}"><h2>${esc(m.titre)}</h2><p class="discret">${esc(m.resume)}</p>
        ${barre(s.maitrise)}<span class="discret">${s.lues}/${s.total} fiches lues · ${pct(s.maitrise)} maîtrisé</span></a>`;
    }).join('')}</div>`;
  const champ = $('#cherche'), res = $('#res-recherche'), liste = $('#liste-modules');
  champ.addEventListener('input', () => {
    const q = sansAccents(champ.value.trim());
    liste.hidden = !!q;
    if (!q) { res.innerHTML = ''; return; }
    const trouvees = [...FICHES.values()].filter(({ f }) => sansAccents(f.titre + ' ' + texteBrut(f.bref) + ' ' + f.sections.map((s) => s.titre + ' ' + texteBrut(s.html)).join(' ')).includes(q));
    res.innerHTML = trouvees.length ? `<ul class="liste carte">${trouvees.map(({ f, m }) => ligneFiche(f, m.titre)).join('')}</ul>` : '<p class="vide">Aucune fiche ne correspond.</p>';
  });
}
function ligneFiche(f, sous = '') {
  const s = stats([f]);
  const etat = S.lues[f.id] ? `<span class="etat-fiche lue">✓ ${pct(s.maitrise)}</span>` : '<span class="etat-fiche">à lire</span>';
  return `<li><a href="#/fiche/${f.id}"><span class="titre">${esc(f.titre)}${sous ? `<br><span class="discret">${esc(sous)}</span>` : ''}</span>${badgeNiveau(f.niveau)} ${etat}</a></li>`;
}
function vueModule(id) {
  const m = MODULES.find((x) => x.id === id);
  if (!m) return aller('#/parcours');
  const s = stats(m.fiches);
  vue.innerHTML = `<p class="fil"><a href="#/parcours">Parcours</a></p><h1>${esc(m.titre)}</h1>
    <p class="discret">${esc(m.resume)}</p>${barre(s.maitrise)}<p class="discret">${s.lues}/${s.total} fiches lues · ${pct(s.maitrise)} des questions maîtrisées</p>
    ${[1, 2, 3].map((n) => {
      const fs = m.fiches.filter((f) => f.niveau === n);
      return fs.length ? `<h2>Niveau ${n} — ${NIVEAUX[n]}</h2><ul class="liste carte">${fs.map((f) => ligneFiche(f)).join('')}</ul>` : '';
    }).join('')}
    <div class="ligne"><button id="entrainer">S’entraîner sur ce module</button></div>`;
  $('#entrainer').onclick = () => entrainer(m);
}
function entrainer(m) {
  const lues = m.fiches.filter((f) => S.lues[f.id]);
  const source = lues.length ? lues : m.fiches.filter((f) => f.niveau === 1);
  lancerQuiz(melanger(source.flatMap(idsQuestions)).slice(0, 10), { mode: 'entrainement', titre: `Entraînement — ${m.titre}` });
}

// ---------------------------------------------------------------- fiche
function vueFiche(id) {
  const ref = FICHES.get(id);
  if (!ref) return aller('#/parcours');
  const { f, m } = ref;
  S.derniere = id; sauver();
  const i = ORDRE_MODULE.indexOf(id);
  const prec = FICHES.get(ORDRE_MODULE[i - 1]), suiv = FICHES.get(ORDRE_MODULE[i + 1]);
  const mats = (f.materiau ? [].concat(f.materiau) : []).map((x) => MATS.get(x)).filter(Boolean);
  const surPC = matchMedia('(min-width: 900px) and (pointer: fine)').matches;
  vue.innerHTML = `<p class="fil"><a href="#/parcours">Parcours</a> › <a href="#/module/${m.id}">${esc(m.titre)}</a> › ${NIVEAUX[f.niveau]}</p>
    <h1>${esc(f.titre)}</h1>
    <section class="carte bref"><h2>En bref</h2>${f.bref}</section>
    ${mats.map(carteMateriauCompacte).join('')}
    <div class="ligne fin"><button class="lien" id="tout">Tout déplier</button></div>
    ${f.sections.map((s) => `<details class="rubrique"><summary>${esc(s.titre)}</summary><div>${s.html}</div></details>`).join('')}
    ${f.outil ? `<p><a href="#/${f.outil}">→ S’exercer avec l’outil ${{ paroi: 'Paroi', soleil: 'Soleil et casquette', rosee: 'Point de rosée' }[f.outil]}</a></p>` : ''}
    <section class="carte retenir"><h2>À retenir</h2><ul>${f.retenir.map((r) => `<li>${r}</li>`).join('')}</ul></section>
    <details class="rubrique"><summary>Pour aller plus loin : textes de référence</summary><div><ul>${f.sources.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div></details>
    <div class="ligne" style="margin-top:1rem">
      <button class="principal" id="tester">Tester mes connaissances (${f.questions.length})</button>
      ${S.lues[id] ? '<span class="etat-fiche lue">✓ Fiche lue</span>' : '<button id="lue">Marquer comme lue</button>'}
    </div>
    ${surPC ? `<p class="discret">Sur ce PC : <a href="${LAMBDA}?q=${encodeURIComponent(f.titre)}" target="_blank" rel="noopener">approfondir dans mes documents avec Lambda</a> (Lambda doit être lancé).</p>` : ''}
    <div class="ligne" style="margin-top:1.2rem">
      ${prec ? `<a href="#/fiche/${prec.f.id}">← ${esc(prec.f.titre)}</a>` : ''}<span class="espace"></span>
      ${suiv ? `<a href="#/fiche/${suiv.f.id}">${esc(suiv.f.titre)} →</a>` : ''}
    </div>`;
  $('#tout').onclick = (e) => {
    const ouvrir = e.target.textContent === 'Tout déplier';
    $$('details.rubrique', vue).forEach((d) => { d.open = ouvrir; });
    e.target.textContent = ouvrir ? 'Tout replier' : 'Tout déplier';
  };
  $('#tester').onclick = () => { marquerLue(id); lancerQuiz(idsQuestions(f), { mode: 'fiche', titre: f.titre, retour: `#/fiche/${id}` }); };
  $('#lue')?.addEventListener('click', () => { marquerLue(id); router(); });
}

// ---------------------------------------------------------------- quiz
let QUIZ = null;
function lancerQuiz(ids, opts) {
  if (!ids.length) return ouvrirDialogue('Aucune question', '<p>Il n’y a pas de question disponible pour l’instant : lis d’abord une fiche.</p>');
  QUIZ = { ids: ids.slice(), i: 0, bons: 0, rates: [], requeue: new Set(), ...opts };
  if (location.hash === '#/quiz') router(); else aller('#/quiz');
}
function vueQuiz() {
  if (!QUIZ) return aller('#/reviser');
  if (QUIZ.i >= QUIZ.ids.length) return finQuiz();
  const qid = QUIZ.ids[QUIZ.i];
  const ref = QUESTIONS.get(qid);
  if (!ref) { QUIZ.i++; return vueQuiz(); }
  const { q, f } = ref;
  const avancement = QUIZ.i / QUIZ.ids.length;
  vue.innerHTML = `<p class="fil">${esc(QUIZ.titre)}</p>
    <div class="ligne"><span class="compteur">Question ${QUIZ.i + 1} sur ${QUIZ.ids.length}</span><span class="espace"></span>
      <span class="compteur">${esc(f.titre)}</span></div>${barre(avancement)}
    <section class="carte"><div class="question-texte">${q.q}</div><div id="zone-reponse"></div><div id="zone-retour"></div></section>`;
  const zone = $('#zone-reponse');
  if (q.type === 'num') {
    zone.innerHTML = `<form class="reponse-num" id="f-num"><input type="text" inputmode="decimal" autocomplete="off" id="val" aria-label="Ta réponse">
      <span>${esc(q.unite)}</span><button class="principal">Valider</button></form>`;
    $('#val').focus();
    $('#f-num').onsubmit = (e) => {
      e.preventDefault();
      const x = parseFloat($('#val').value.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
      if (!isFinite(x)) { $('#val').focus(); return; }
      const ecart = Math.abs(x - q.reponse), juste = q.reponse === 0 ? ecart <= q.tol : ecart <= q.tol * Math.abs(q.reponse) + 1e-12;
      $('#val').disabled = true; $$('#f-num button').forEach((b) => { b.disabled = true; });
      repondu(juste, `Réponse attendue : <strong>${nf(q.reponse, 4)} ${esc(q.unite)}</strong> (tolérance ± ${Math.round(q.tol * 100)} %).`);
    };
  } else {
    const choix = q.type === 'vf' ? [['Vrai', q.bonne === true], ['Faux', q.bonne === false]]
      : melanger(q.choix.map((c, j) => [c, j === q.bonne]));
    zone.innerHTML = `<div class="choix">${choix.map(([c], j) => `<button data-j="${j}">${c}</button>`).join('')}</div>`;
    $$('.choix button', zone).forEach((b) => {
      b.onclick = () => {
        const juste = choix[+b.dataset.j][1];
        $$('.choix button', zone).forEach((x, j) => { x.disabled = true; if (choix[j][1]) x.classList.add('bon'); });
        if (!juste) b.classList.add('faux');
        repondu(juste, '');
      };
    });
  }
  function repondu(juste, complement) {
    if (QUIZ.mode !== 'positionnement') noter(qid, juste);
    if (juste) QUIZ.bons++;
    else {
      QUIZ.rates.push(qid);
      if (QUIZ.mode === 'revision' && !QUIZ.requeue.has(qid)) { QUIZ.requeue.add(qid); QUIZ.ids.push(qid); }
    }
    $('#zone-retour').innerHTML = `<div class="retour ${juste ? 'bon' : 'faux'}"><strong>${juste ? 'Exact.' : 'Pas tout à fait.'}</strong> ${complement}
      <div>${q.expl}</div></div>
      <div class="ligne"><a href="#/fiche/${f.id}">Revoir la fiche</a><span class="espace"></span><button class="principal" id="suivant">${QUIZ.i + 1 < QUIZ.ids.length ? 'Question suivante' : 'Terminer'}</button></div>`;
    const bouton = $('#suivant');
    bouton.focus();
    bouton.onclick = () => { QUIZ.i++; vueQuiz(); window.scrollTo(0, 0); };
  }
}
function finQuiz() {
  const total = QUIZ.ids.length - QUIZ.requeue.size, rates = [...new Set(QUIZ.rates)];
  const bons = total - rates.length;          // réussies du premier coup
  let extra = '';
  if (QUIZ.mode === 'positionnement') extra = bilanPositionnement();
  vue.innerHTML = `<p class="fil">${esc(QUIZ.titre)}</p><h1>Terminé</h1>
    <section class="carte"><p><strong>${bons} bonne${bons > 1 ? 's' : ''} réponse${bons > 1 ? 's' : ''}</strong> sur ${total} question${total > 1 ? 's' : ''}.</p>
    ${QUIZ.mode !== 'positionnement' && QUIZ.mode !== 'entrainement' ? '<p class="discret">Les questions réussies reviendront plus tard, les autres dès demain.</p>' : ''}</section>
    ${extra}
    ${rates.length ? `<h2>À retravailler</h2><ul class="liste carte">${rates.map((id) => { const { q, f } = QUESTIONS.get(id); return `<li><a href="#/fiche/${f.id}"><span class="titre">${esc(texteBrut(q.q).slice(0, 120))}<br><span class="discret">${esc(f.titre)}</span></span></a></li>`; }).join('')}</ul>` : ''}
    <div class="ligne" style="margin-top:1rem">${rates.length && QUIZ.mode !== 'positionnement' ? '<button id="refaire">Refaire les erreurs</button>' : ''}<span class="espace"></span>
      <button class="principal" id="fin">${QUIZ.retour ? 'Retour à la fiche' : 'Retour'}</button></div>`;
  $('#refaire')?.addEventListener('click', () => lancerQuiz(rates, { mode: 'entrainement', titre: 'Erreurs à refaire' }));
  $('#fin').onclick = () => { const r = QUIZ.retour; QUIZ = null; if (r) aller(r); else history.length > 1 ? history.back() : aller('#/'); };
  $$('[data-marquer]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.marquer;
    fichesNiveau(n).forEach((f) => marquerLue(f.id));
    b.replaceWith(el(`<span class="etat-fiche lue">✓ Fiches de niveau ${n} placées en révision</span>`));
  }));
}

// ---------------------------------------------------------------- réviser
function reviser() {
  const dues = questionsDues();
  const enCours = Object.keys(S.cartes).filter((id) => QUESTIONS.has(id));
  const prochaines = enCours.map((id) => S.cartes[id].due).filter((d) => d > auj()).sort();
  const difficiles = enCours.filter((id) => S.cartes[id].n > 0 && S.cartes[id].b <= 1);
  vue.innerHTML = `<h1>Réviser</h1>
    <section class="carte"><h2>Révision du jour</h2>
      ${dues.length ? `<p>${dues.length} question${dues.length > 1 ? 's' : ''} arrivée${dues.length > 1 ? 's' : ''} à échéance${dues.length > 20 ? ' (séances de 20)' : ''}.</p><button class="principal" id="rev">Commencer</button>`
        : `<p class="discret">Rien à revoir aujourd’hui.${prochaines.length ? ` Prochaine révision : ${dateFr(prochaines[0])}.` : ''}</p>`}
    </section>
    <section class="carte"><h2>S’entraîner librement</h2><p class="discret">Dix questions au hasard parmi les fiches lues du module (ou ses fiches de niveau 1 si aucune n’est lue).</p>
      <div class="ligne">${MODULES.map((m) => `<button data-mod="${m.id}">${esc(m.titre)}</button>`).join('')}</div>
      ${difficiles.length ? `<p style="margin-top:.8rem"><button id="diff">Mes questions difficiles (${difficiles.length})</button></p>` : ''}
    </section>
    <p class="discret">${enCours.length} question${enCours.length > 1 ? 's' : ''} en révision, dont ${enCours.filter(maitrisee).length} maîtrisée${enCours.filter(maitrisee).length > 1 ? 's' : ''}.
      ${S.positionnement ? '' : ' · <a href="#/positionnement">Test de positionnement</a>'}</p>`;
  $('#rev')?.addEventListener('click', () => lancerQuiz(dues.slice(0, 20), { mode: 'revision', titre: 'Révision du jour' }));
  $('#diff')?.addEventListener('click', () => lancerQuiz(melanger(difficiles).slice(0, 15), { mode: 'entrainement', titre: 'Questions difficiles' }));
  $$('[data-mod]').forEach((b) => { b.onclick = () => entrainer(MODULES.find((m) => m.id === b.dataset.mod)); });
}

// ---------------------------------------------------------------- test de positionnement
function positionnement() {
  vue.innerHTML = `<p class="fil"><a href="#/reviser">Réviser</a></p><h1>Test de positionnement</h1>
    <section class="carte"><p>Une question par module et par niveau, des Fondamentaux au niveau Ingénieur, pour situer ton point de départ.
      Réponds sans chercher : « je ne sais pas » est une information utile. Le test ne modifie pas ta révision espacée.</p>
      <button class="principal" id="go">Commencer</button></section>`;
  $('#go').onclick = () => {
    const ids = [];
    for (const n of [1, 2, 3]) for (const m of MODULES) {
      const qs = m.fiches.filter((f) => f.niveau === n).flatMap(idsQuestions);
      if (qs.length) ids.push(qs[Math.floor(Math.random() * qs.length)]);
    }
    lancerQuiz(ids, { mode: 'positionnement', titre: 'Test de positionnement' });
  };
}
function bilanPositionnement() {
  const scores = {};
  for (const n of [1, 2, 3]) {
    const ids = QUIZ.ids.filter((id) => QUESTIONS.get(id).f.niveau === n);
    scores[n] = { total: ids.length, bons: ids.filter((id) => !QUIZ.rates.includes(id)).length };
  }
  S.positionnement = { date: auj(), scores }; sauver();
  const reussi = (n) => scores[n].total && scores[n].bons / scores[n].total >= 0.75;
  const acquis = reussi(1) ? (reussi(2) ? (reussi(3) ? 3 : 2) : 1) : 0;
  return `<section class="carte"><h2>Par niveau</h2><table>${[1, 2, 3].map((n) => `<tr><th>${NIVEAUX[n]}</th><td class="nb">${scores[n].bons} / ${scores[n].total}</td></tr>`).join('')}</table>
    <p>${acquis === 0 ? 'Commence par le niveau Fondamentaux : le parcours conseillé est fait pour ça.'
      : `Le niveau ${NIVEAUX[acquis]} semble acquis. Tu peux placer ses fiches directement en révision espacée (les questions reviendront pour vérification) et commencer la lecture au niveau suivant.`}</p>
    ${[1, 2, 3].filter((n) => n <= acquis).map((n) => `<button data-marquer="${n}">Placer les fiches de niveau ${n} en révision</button> `).join('')}</section>`;
}

// ---------------------------------------------------------------- matériaux
const FAMILLES = [
  ['tous', 'Tous'], ['bio', 'Biosourcés'], ['geo', 'Géosourcés'], ['bois', 'Bois'], ['conv', 'Conventionnels'],
];
const groupeFamille = (m) => m.famille.startsWith('Biosourcé') ? 'bio' : m.famille === 'Géosourcé' ? 'geo' : m.famille === 'Bois et dérivés' ? 'bois' : m.famille === 'Conventionnel' ? 'conv' : 'membrane';
const plage = ([a, b], d) => (a === b ? nf(a, d) : `${nf(a, d)}–${nf(b, d)}`);
function valeursMat(m) {
  return `<div class="mat-valeurs"><div>λ<b>${plage(m.lambda, 3)}</b></div><div>ρ<b>${plage(m.rho, 0)}</b></div><div>c<b>${plage(m.c, 0)}</b></div><div>μ<b>${plage(m.mu, 0)}</b></div></div>`;
}
function indicateurs(m, R = 5) {
  const e = R * m.calc.lambda;
  const res = Moteur.calculer({ couches: [{ type: 'materiau', e, lambda: m.calc.lambda, rho: m.calc.rho, c: m.calc.c }], Rsi: 0.13, Rse: 0.04 });
  return {
    e, masse: m.calc.rho * e, dephasage: res.erreur ? null : res.dephasage,
    a: m.calc.lambda / (m.calc.rho * m.calc.c), b: Math.sqrt(m.calc.lambda * m.calc.rho * m.calc.c),
  };
}
function carteMateriauCompacte(m) {
  return `<section class="carte"><h2>${esc(m.nom)} <span class="famille">· ${esc(m.famille)}</span></h2>${valeursMat(m)}
    <p class="discret" style="margin:.2rem 0 .6rem">λ en W/(m·K), ρ en kg/m³, c en J/(kg·K), μ sans unité — valeurs indicatives.</p>
    <div class="attention interdits"><strong>Impossibilités et contre-indications</strong><ul>${m.interdits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <a href="#/materiau/${m.id}">Fiche complète du matériau →</a></section>`;
}
let selectionComparer = [];
function materiaux() {
  let filtre = 'tous';
  vue.innerHTML = `<h1>Matériaux</h1>
    <p class="discret">Valeurs indicatives : pour un projet, prendre les valeurs certifiées du produit posé (ACERMI, déclaration de performance, Avis technique).</p>
    <input type="search" class="recherche" id="cherche-mat" placeholder="Chercher un matériau…" aria-label="Chercher un matériau">
    <div class="puces" role="group" aria-label="Familles">${FAMILLES.map(([k, l]) => `<button class="puce${k === 'tous' ? ' actif' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
    <div class="grille-cartes" id="grille-mat"></div><div id="zone-comparer"></div>`;
  const dessiner = () => {
    const q = sansAccents($('#cherche-mat').value.trim());
    const liste = PHI.mats.filter((m) => groupeFamille(m) !== 'membrane' && (filtre === 'tous' || groupeFamille(m) === filtre)
      && (!q || sansAccents(m.nom + ' ' + m.resume + ' ' + m.usages.join(' ')).includes(q)));
    $('#grille-mat').innerHTML = liste.map((m) => `<div class="carte"><a href="#/materiau/${m.id}"><strong>${esc(m.nom)}</strong></a>
      <div class="famille">${esc(m.famille)}</div>${valeursMat(m)}
      <label class="cocher"><input type="checkbox" data-cmp="${m.id}" ${selectionComparer.includes(m.id) ? 'checked' : ''}> Comparer</label></div>`).join('') || '<p class="vide">Aucun matériau.</p>';
    $$('[data-cmp]').forEach((c) => { c.onchange = () => {
      const id = c.dataset.cmp;
      selectionComparer = c.checked ? [...selectionComparer, id].slice(-3) : selectionComparer.filter((x) => x !== id);
      dessiner();
    }; });
    $('#zone-comparer').innerHTML = selectionComparer.length >= 2 ? `<div class="barre-comparer"><span>${selectionComparer.length} matériaux sélectionnés</span>
      <button class="principal" id="go-cmp">Comparer</button></div>`
      : selectionComparer.length === 1 ? '<p class="discret" style="margin-top:.6rem">Coche un deuxième matériau pour comparer (trois au plus).</p>' : '';
    $('#go-cmp')?.addEventListener('click', () => aller(`#/comparer/${selectionComparer.join(',')}`));
  };
  $('#cherche-mat').addEventListener('input', dessiner);
  $$('.puce').forEach((b) => { b.onclick = () => { filtre = b.dataset.f; $$('.puce').forEach((x) => x.classList.toggle('actif', x === b)); dessiner(); }; });
  dessiner();
}
function vueMateriau(id) {
  const m = MATS.get(id);
  if (!m || m.famille === 'Membrane') return aller('#/materiaux');
  const k = indicateurs(m);
  const fiche = m.fiche && FICHES.get(m.fiche);
  const liste = (titre, l) => l?.length ? `<section class="carte"><h2>${titre}</h2><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : '';
  vue.innerHTML = `<p class="fil"><a href="#/materiaux">Matériaux</a> › ${esc(m.famille)}</p><h1>${esc(m.nom)}</h1>
    <section class="carte bref">${esc(m.resume)}</section>
    <section class="carte"><h2>Caractéristiques indicatives</h2><div class="tableau-defilant"><table>
      <tr><th>Conductivité λ</th><td class="nb">${plage(m.lambda, 3)} W/(m·K)</td></tr>
      <tr><th>Masse volumique ρ</th><td class="nb">${plage(m.rho, 0)} kg/m³</td></tr>
      <tr><th>Chaleur spécifique c</th><td class="nb">${plage(m.c, 0)} J/(kg·K)</td></tr>
      <tr><th>Résistance à la diffusion de vapeur μ</th><td class="nb">${plage(m.mu, 0)}</td></tr>
      <tr><th>Diffusivité a = λ/(ρc)</th><td class="nb">${nfx(k.a * 1e7, 2)} × 10⁻⁷ m²/s</td></tr>
      <tr><th>Effusivité b = √(λρc)</th><td class="nb">${nf(k.b, 0)} J/(m²·K·s½)</td></tr>
    </table></div>
    <h2 style="margin-top:1rem">Pour R = 5 m²·K/W</h2><table>
      <tr><th>Épaisseur nécessaire</th><td class="nb">${nf(k.e * 100, 1)} cm</td></tr>
      <tr><th>Masse surfacique</th><td class="nb">${nf(k.masse, 1)} kg/m²</td></tr>
      <tr><th>Déphasage d’une couche seule</th><td class="nb">${k.dephasage == null ? '—' : nf(k.dephasage, 1) + ' h'}</td></tr>
    </table><p class="discret">Calculés avec les valeurs de calcul (λ ${nf(m.calc.lambda, 3)}, ρ ${nf(m.calc.rho, 0)}, c ${nf(m.calc.c, 0)}) ; le déphasage selon la NF EN ISO 13786, pour comparer les matériaux entre eux.</p></section>
    <div class="attention interdits"><strong>Impossibilités et contre-indications</strong><ul>${m.interdits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    ${liste('Utilisations', m.usages)}${liste('Atouts', m.atouts)}${liste('Limites', m.limites)}
    <section class="carte"><h2>Feu</h2><p>${esc(m.feu)}</p><h2>Carbone</h2><p>${esc(m.carbone)}</p></section>
    ${liste('Textes de référence', m.textes)}
    <div class="ligne">${fiche ? `<a href="#/fiche/${fiche.f.id}">Lire la fiche « ${esc(fiche.f.titre)} » →</a>` : ''}<span class="espace"></span>
      <a href="#/paroi">Essayer dans l’outil Paroi</a></div>`;
}
function comparer(liste) {
  const mats = String(liste || '').split(',').map((x) => MATS.get(x)).filter((m) => m && m.famille !== 'Membrane');
  if (mats.length < 2) return aller('#/materiaux');
  const k = mats.map((m) => indicateurs(m));
  const ligne = (titre, f) => `<tr><th>${titre}</th>${mats.map((m, i) => `<td class="nb">${f(m, k[i])}</td>`).join('')}</tr>`;
  vue.innerHTML = `<p class="fil"><a href="#/materiaux">Matériaux</a></p><h1>Comparer</h1>
    <p class="discret">À résistance thermique égale, R = 5 m²·K/W, avec les valeurs de calcul indicatives.</p>
    <div class="tableau-defilant carte"><table>
      <tr><th></th>${mats.map((m) => `<th><a href="#/materiau/${m.id}">${esc(m.nom)}</a></th>`).join('')}</tr>
      ${ligne('Famille', (m) => esc(m.famille))}
      ${ligne('λ (W/(m·K))', (m) => plage(m.lambda, 3))}
      ${ligne('ρ (kg/m³)', (m) => plage(m.rho, 0))}
      ${ligne('c (J/(kg·K))', (m) => plage(m.c, 0))}
      ${ligne('μ', (m) => plage(m.mu, 0))}
      ${ligne('Épaisseur pour R = 5', (m, x) => nf(x.e * 100, 1) + ' cm')}
      ${ligne('Masse pour R = 5', (m, x) => nf(x.masse, 1) + ' kg/m²')}
      ${ligne('Déphasage (couche seule)', (m, x) => (x.dephasage == null ? '—' : nf(x.dephasage, 1) + ' h'))}
      ${ligne('Diffusivité (10⁻⁷ m²/s)', (m, x) => nfx(x.a * 1e7, 2))}
      ${ligne('Feu', (m) => esc(m.feu))}
    </table></div>
    <h2>Impossibilités et contre-indications</h2>
    ${mats.map((m) => `<div class="attention interdits"><strong>${esc(m.nom)}</strong><ul>${m.interdits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
    <p class="discret">Le déphasage d’une couche seule sert à comparer les matériaux ; celui d’une vraie paroi se calcule avec toutes ses couches dans l’outil <a href="#/paroi">Paroi</a>.</p>`;
}

// ---------------------------------------------------------------- outils
function outils() {
  vue.innerHTML = `<h1>Outils</h1><div class="grille-cartes">
    <a class="carte" href="#/paroi"><h2>Paroi</h2><p class="discret">Composer une paroi couche par couche : R, U, déphasage et amortissement (NF EN ISO 13786), Sd et diagramme de Glaser.</p></a>
    <a class="carte" href="#/soleil"><h2>Soleil et casquette</h2><p class="discret">Hauteur du soleil à midi selon la latitude et la saison ; longueur de casquette pour une baie plein sud.</p></a>
    <a class="carte" href="#/rosee"><h2>Point de rosée</h2><p class="discret">Pression de vapeur, point de rosée et risque de condensation superficielle.</p></a>
  </div><p class="discret" style="margin-top:1rem">Outils pédagogiques : ils ne remplacent ni une étude thermique ni une étude hygrothermique.</p>`;
}

// ---- physique de l'air humide (NF EN ISO 13788)
const psat = (t) => (t >= 0 ? 610.5 * Math.exp((17.269 * t) / (237.3 + t)) : 610.5 * Math.exp((21.875 * t) / (265.5 + t)));
function rosee(p) {
  const l = Math.log(p / 610.5);
  const t = (237.3 * l) / (17.269 - l);
  return t >= 0 ? t : (265.5 * l) / (21.875 - l);
}

// ---- graphique en lignes (SVG), avec survol, légende et repères
function echelle(min, max, n = 5) {
  if (!(max > min)) max = min + 1;
  const pas0 = (max - min) / n, mag = 10 ** Math.floor(Math.log10(pas0)), r = pas0 / mag;
  const pas = (r >= 7.5 ? 10 : r >= 3.5 ? 5 : r >= 1.5 ? 2 : 1) * mag;
  const a = Math.floor(min / pas) * pas, b = Math.ceil(max / pas) * pas, ticks = [];
  for (let v = a; v <= b + pas / 2; v += pas) ticks.push(Math.round(v / pas) * pas);
  return { min: a, max: b, ticks };
}
function graphique(o) {
  // Largeur du dessin = largeur réelle disponible (bornée) : le texte garde la même taille sur téléphone et sur PC.
  const dispo = (document.getElementById('vue')?.clientWidth || 640) - 30;
  const W = Math.round(Math.min(640, Math.max(330, dispo))), H = W < 500 ? 250 : 280, ml = 48, mr = 12, mt = 22, mb = 40;
  const xs = o.series.flatMap((s) => s.pts.map((p) => p[0]));
  const ys = [...o.series.flatMap((s) => s.pts.map((p) => p[1])), ...(o.refs || []).map((r) => r.y)];
  const x0 = Math.min(...xs), x1 = Math.max(...xs) > x0 ? Math.max(...xs) : x0 + 1;
  const Y = echelle(Math.min(...ys, o.yMin ?? Infinity), Math.max(...ys));
  const X = echelle(x0, x1, 6);
  const sx = (x) => ml + ((x - x0) / (x1 - x0)) * (W - ml - mr);
  const sy = (y) => H - mb - ((y - Y.min) / (Y.max - Y.min)) * (H - mt - mb);
  const chemin = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('');
  let svg = '';
  (o.bandes || []).forEach((b, i) => {
    const xa = sx(b.x0), xb = sx(b.x1);
    if (i % 2 === 0) svg += `<rect class="couche-fond" x="${xa.toFixed(1)}" y="${mt}" width="${Math.max(0, xb - xa).toFixed(1)}" height="${H - mt - mb}"/>`;
    const largeur = xb - xa;
    if (largeur > 34) {
      const nom = b.nom.length * 5.6 > largeur - 6 ? b.nom.slice(0, Math.max(3, Math.floor((largeur - 6) / 5.6) - 1)) + '…' : b.nom;
      svg += `<text class="nom-couche" x="${((xa + xb) / 2).toFixed(1)}" y="${mt - 6}" text-anchor="middle">${esc(nom)}</text>`;
    }
  });
  svg += `<g class="grille">${Y.ticks.map((t) => `<line x1="${ml}" x2="${W - mr}" y1="${sy(t)}" y2="${sy(t)}"/>`).join('')}</g>`;
  svg += `<g class="axe">${Y.ticks.map((t) => `<text x="${ml - 6}" y="${sy(t) + 4}" text-anchor="end">${nf(t, 1)}</text>`).join('')}
    ${X.ticks.filter((t) => t >= x0 - 1e-9 && t <= x1 + 1e-9).map((t) => `<text x="${sx(t)}" y="${H - mb + 16}" text-anchor="middle">${nf(t, 2)}</text>`).join('')}
    <text x="${(ml + W - mr) / 2}" y="${H - 6}" text-anchor="middle">${esc(o.xNom)}</text>
    <text x="${ml - 6}" y="${mt - 8}" text-anchor="end">${esc(o.yUnite)}</text></g>`;
  for (const z of o.zones || []) {          // surfaces critiques : z = [[x, yHaut, yBas], …]
    const d = z.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('')
      + z.slice().reverse().map((p) => `L${sx(p[0]).toFixed(1)},${sy(p[2]).toFixed(1)}`).join('') + 'Z';
    svg += `<path d="${d}" fill="var(--critique)" opacity=".25"/>`;
  }
  for (const r of o.refs || []) {
    svg += `<line x1="${ml}" x2="${W - mr}" y1="${sy(r.y)}" y2="${sy(r.y)}" stroke="var(--gris)" stroke-width="1"/>
      <text class="etiquette" x="${W - mr - 4}" y="${sy(r.y) - 5}" text-anchor="end">${esc(r.nom)}</text>`;
  }
  for (const s of o.series) svg += `<path d="${chemin(s.pts)}" fill="none" stroke="var(${s.couleur})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (o.series.length > 1) for (const s of o.series) {     // étiquettes directes au départ des courbes
    const p = s.pts[0];
    svg += `<text class="etiquette" x="${sx(p[0]) + 6}" y="${sy(p[1]) + (s.etiquetteDessous ? 15 : -7)}">${esc(s.nom)}</text>`;
  }
  for (const m of o.marques || []) svg += `<circle cx="${sx(m[0])}" cy="${sy(m[1])}" r="5" fill="var(--critique)" stroke="var(--carte)" stroke-width="2"/>`;
  svg += `<line class="curseur" x1="0" x2="0" y1="${mt}" y2="${H - mb}" stroke="var(--gris)" stroke-width="1" visibility="hidden"/>
    <rect class="capteur" x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}" fill="transparent"/>`;
  const boite = el(`<div class="graphique"><h3>${esc(o.titre)}</h3>${o.sousTitre ? `<p class="sous-titre">${esc(o.sousTitre)}</p>` : ''}
    ${o.series.length > 1 ? `<div class="legende">${o.series.map((s) => `<span style="--c:var(${s.couleur})">${esc(s.nom)}</span>`).join('')}${o.zones?.length ? '<span style="--c:var(--critique)">Zone de condensation</span>' : ''}</div>` : ''}
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.titre)}">${svg}</svg><div class="infobulle" hidden></div></div>`);
  if (o.survol?.length) {
    const svgEl = $('svg', boite), info = $('.infobulle', boite), curseur = $('.curseur', boite);
    const montrer = (ev) => {
      const r = svgEl.getBoundingClientRect(), k = W / r.width;
      const xd = x0 + (((ev.clientX - r.left) * k - ml) / (W - ml - mr)) * (x1 - x0);
      let best = o.survol[0];
      for (const p of o.survol) if (Math.abs(p.x - xd) < Math.abs(best.x - xd)) best = p;
      const px = sx(best.x), rb = boite.getBoundingClientRect();
      curseur.setAttribute('x1', px); curseur.setAttribute('x2', px); curseur.setAttribute('visibility', 'visible');
      info.innerHTML = best.html; info.hidden = false;
      const gauche = r.left - rb.left + px / k, l = info.offsetWidth;
      info.style.left = `${Math.min(Math.max(4, gauche + 10), boite.clientWidth - l - 4)}px`;
      info.style.top = `${r.top - rb.top + mt / k + 8}px`;
    };
    const cacher = () => { info.hidden = true; curseur.setAttribute('visibility', 'hidden'); };
    $('.capteur', boite).addEventListener('pointermove', montrer);
    $('.capteur', boite).addEventListener('pointerdown', montrer);
    $('.capteur', boite).addEventListener('pointerleave', cacher);
  }
  return boite;
}

// ---- outil Paroi
const PRESETS = {
  'ossature-fibre': { nom: 'Ossature bois, fibre de bois, bardage', orientation: 'mur', couches: [['plaque-platre', 1.3], ['frein-vapeur-hygro'], ['fibre-bois-souple', 14.5], ['fibre-bois-rigide', 6], ['lame-ventilee'], ['bois-massif', 2]] },
  'paille': { nom: 'Mur paille enduit terre / chaux', orientation: 'mur', couches: [['enduit-terre', 4], ['paille', 36], ['enduit-chaux', 2.5]] },
  'parpaing-ite': { nom: 'Parpaing + ITE fibre de bois sous enduit', orientation: 'mur', couches: [['plaque-platre', 1.3], ['bloc-beton', 20], ['fibre-bois-rigide', 16], ['enduit-chaux', 1.5]] },
  'ancien-chanvre': { nom: 'Mur ancien en pierre + béton de chanvre intérieur', orientation: 'mur', couches: [['enduit-chaux', 2], ['beton-chanvre', 10], ['pierre-calcaire', 50], ['enduit-chaux', 2.5]] },
  'rampant': { nom: 'Rampant ouate + sarking fibre de bois', orientation: 'toiture', couches: [['plaque-platre', 1.3], ['frein-vapeur-hygro'], ['ouate-cellulose', 20], ['fibre-bois-rigide', 10], ['lame-ventilee']] },
  'erreur-osb': { nom: 'Erreur classique : OSB côté extérieur, sans frein-vapeur', orientation: 'mur', couches: [['plaque-platre', 1.3], ['laine-verre', 14.5], ['osb', 1.2], ['lame-ventilee'], ['bois-massif', 2]] },
};
// Texte du verdict de condensation interne : quantité condensée plutôt qu'un simple oui / non.
function verdictCondensation(r) {
  if (!r.condens.length) return '<strong>✓ Pas de condensation selon Glaser</strong> dans ces conditions.';
  const g = r.debitJour, m90 = g * 90 / 1000;
  const ou = r.plans.length ? ` (${r.plans.map(esc).join(', ')})` : '';
  const titre = m90 > 1 ? '⚠ Condensation importante selon Glaser' : m90 > 0.5 ? 'Condensation modérée selon Glaser' : 'Condensation faible selon Glaser';
  return `<strong>${titre}</strong> : environ <b>${nf(g, g < 10 ? 1 : 0)} g/m² par jour</b>${ou}.
    Si ces conditions duraient 90 jours, cela ferait environ ${nf(m90, 2)} kg/m².
    ${m90 > 1 ? 'La paroi est trop fermée à la vapeur côté extérieur, ou il manque un frein-vapeur côté intérieur.' : ''}
    <details><summary>Comment interpréter ce résultat ?</summary>Une condensation d’hiver n’est pas en soi un défaut : il faut que l’eau ressèche au printemps
    (bilan mois par mois de la NF EN ISO 13788) et que la quantité reste supportable pour les matériaux touchés.
    Repère : la méthode allemande DIN 4108-3, qui utilise ces mêmes conditions sur 90 jours, admet au plus 1 kg/m²
    (0,5 kg/m² contre une couche qui n’absorbe pas l’eau), à condition que tout sèche en été.</details>`;
}
const SPECIAUX = { 'lame-ventilee': 'Lame d’air ventilée (bardage, couverture)', 'lame-air': 'Lame d’air non ventilée' };
function paroiDefaut() { return chargerPreset('ossature-fibre'); }
function chargerPreset(k) {
  const p = PRESETS[k];
  return { orientation: p.orientation, ti: 20, hi: 50, te: -5, he: 80, couches: p.couches.map(([id, e]) => ({ id, e: e ?? 0 })) };
}
function natureCouche(id) {
  if (id === 'lame-ventilee' || id === 'lame-air') return id;
  return MATS.get(id)?.famille === 'Membrane' ? 'membrane' : 'materiau';
}
function calculerParoi(st) {
  const sens = { mur: 'horizontal', toiture: 'ascendant', plancher: 'descendant' }[st.orientation];
  const Rsi = Moteur.RSI[sens];
  const iv = st.couches.findIndex((c) => c.id === 'lame-ventilee');
  const actives = (iv >= 0 ? st.couches.slice(0, iv) : st.couches).filter((c) => natureCouche(c.id) !== 'lame-ventilee');
  const Rse = iv >= 0 ? Rsi : Moteur.RSE;      // lame fortement ventilée : couches extérieures ignorées, Rse = Rsi (NF EN ISO 6946)
  const det = [];
  for (const c of actives) {
    const nat = natureCouche(c.id), m = MATS.get(c.id);
    if (nat === 'membrane') det.push({ nom: m.nom, e: 0, R: 0, sd: m.calc.sd, moteur: { type: 'lame', R: 0 } });
    else if (nat === 'lame-air') {
      const e = c.e / 100, R = Moteur.resistanceLameAir(c.e * 10, sens);
      if (!(e > 0)) return { erreur: 'Indique l’épaisseur de la lame d’air.' };
      det.push({ nom: 'Lame d’air', e, R, sd: e, moteur: { type: 'lame', R } });
    } else {
      const e = c.e / 100;
      if (!m) return { erreur: 'Matériau inconnu.' };
      if (!(e > 0)) return { erreur: `Indique l’épaisseur de « ${m.nom} ».` };
      det.push({ nom: m.nom, e, R: e / m.calc.lambda, sd: m.calc.mu * e, masse: m.calc.rho * e, moteur: { type: 'materiau', e, lambda: m.calc.lambda, rho: m.calc.rho, c: m.calc.c } });
    }
  }
  if (!det.length) return { erreur: 'Ajoute au moins une couche côté intérieur.' };
  const dyn = Moteur.calculer({ couches: det.map((d) => d.moteur), Rsi, Rse });
  const Rtot = Rsi + det.reduce((s, d) => s + d.R, 0) + Rse;
  const sdTot = det.reduce((s, d) => s + d.sd, 0);
  const dT = st.ti - st.te;
  const pi = (st.hi / 100) * psat(st.ti), pe = (st.he / 100) * psat(st.te);
  // profils : points échantillonnés dans chaque couche (x en cm, sd en m)
  const pts = [], interfaces = [];
  let Rcum = Rsi, x = 0, sd = 0;
  const point = (couche) => {
    const t = st.ti - dT * (Rcum / Rtot), ps = psat(t), p = sdTot > 0 ? pi - (pi - pe) * (sd / sdTot) : pi;
    return { x: x * 100, sd, t, ps, p, couche };
  };
  interfaces.push({ ...point(det[0].nom), nom: 'Surface intérieure' });
  const condens = new Set();
  det.forEach((d, i) => {
    const n = d.e > 0 ? 16 : 6;
    for (let k = 0; k <= n; k++) {
      if (k > 0) { Rcum += d.R / n; x += d.e / n; sd += d.sd / n; }
      const pt = point(d.nom);
      pts.push(pt);
      if (pt.p > pt.ps + 1) condens.add(d.nom);
    }
    interfaces.push({ ...point(d.nom), nom: i === det.length - 1 ? (iv >= 0 ? 'Lame ventilée' : 'Surface extérieure') : `${d.nom} / ${det[i + 1].nom}` });
  });
  const tsi = st.ti - dT * (Rsi / Rtot), trosee = rosee(pi);
  // Quantité condensée (Glaser, NF EN ISO 13788) : le profil réel de pression de vapeur est le « fil tendu »
  // entre (0, pi) et (Sd total, pe) passant sous la courbe de saturation, c'est-à-dire l'enveloppe convexe
  // inférieure. Débit condensé = δ0 × (pente entrante − pente sortante), δ0 = 2·10⁻¹⁰ kg/(m·s·Pa).
  let debitJour = 0;
  const plans = new Set();
  if (condens.size && sdTot > 0) {
    const env = [];
    const croix = (o, a, b) => (a.sd - o.sd) * (b.p - o.p) - (a.p - o.p) * (b.sd - o.sd);
    for (const q of [{ sd: 0, p: pi }, ...pts.map((x) => ({ sd: x.sd, p: x.ps, couche: x.couche })), { sd: sdTot, p: pe }]) {
      while (env.length >= 2 && croix(env[env.length - 2], env[env.length - 1], q) <= 0) env.pop();
      env.push(q);
    }
    const contacts = env.slice(1, -1);
    if (contacts.length) {
      const a = contacts[0], b = contacts[contacts.length - 1];
      const entree = a.sd > 0 ? (pi - a.p) / a.sd : 0, sortie = sdTot > b.sd ? (b.p - pe) / (sdTot - b.sd) : 0;
      debitJour = Math.max(0, 2e-10 * (entree - sortie) * 86400 * 1000);   // g/(m²·jour)
      contacts.forEach((c) => {
        const inter = interfaces.find((q) => Math.abs(q.sd - c.sd) < 1e-9);
        plans.add(inter ? `à l’interface ${inter.nom}` : `dans ${c.couche}`);
      });
    }
  }
  return {
    det, Rsi, Rse, Rtot, U: 1 / Rtot, sdTot, pi, pe, pts, interfaces, condens: [...condens], tsi, trosee, dyn, ignorees: iv >= 0 ? st.couches.length - iv - 1 : 0,
    debitJour, plans: [...plans],
    epaisseur: det.reduce((s, d) => s + d.e, 0), masse: det.reduce((s, d) => s + (d.masse || 0), 0),
  };
}
function optionsCouche(sel) {
  const groupes = {};
  for (const m of PHI.mats) (groupes[m.famille] ||= []).push(m);
  const ordre = ['Biosourcé végétal', 'Biosourcé animal', 'Biosourcé recyclé', 'Géosourcé', 'Bois et dérivés', 'Conventionnel', 'Membrane'];
  return ordre.filter((g) => groupes[g]).map((g) => `<optgroup label="${g === 'Membrane' ? 'Membranes' : g}">${groupes[g].map((m) => `<option value="${m.id}"${m.id === sel ? ' selected' : ''}>${esc(m.nom)}</option>`).join('')}</optgroup>`).join('')
    + `<optgroup label="Lames d’air">${Object.entries(SPECIAUX).map(([k, v]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${v}</option>`).join('')}</optgroup>`;
}
function outilParoi() {
  let st = S.paroi || paroiDefaut();
  vue.innerHTML = `<p class="fil"><a href="#/outils">Outils</a></p><h1>Paroi</h1>
    <section class="carte">
      <div class="champs">
        <label>Exemple<select id="preset"><option value="">Choisir un exemple…</option>${Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${esc(p.nom)}</option>`).join('')}</select></label>
        <label>Type de paroi<select id="orientation"><option value="mur">Mur (flux horizontal)</option><option value="toiture">Toiture, plafond (flux ascendant)</option><option value="plancher">Plancher bas (flux descendant)</option></select></label>
      </div>
      <h2>Couches, de l’intérieur vers l’extérieur</h2>
      <div id="couches"></div>
      <div class="ligne" style="margin-top:.6rem"><button id="ajouter">+ Ajouter une couche</button></div>
      <h2>Conditions de calcul (hiver)</h2>
      <div class="champs">
        <label>Intérieur (°C)<input type="number" step="0.5" id="ti"></label><label>Humidité intérieure (%)<input type="number" step="1" min="1" max="100" id="hi"></label>
        <label>Extérieur (°C)<input type="number" step="0.5" id="te"></label><label>Humidité extérieure (%)<input type="number" step="1" min="1" max="100" id="he"></label>
      </div>
    </section>
    <div id="resultat-paroi"></div>`;
  $('#orientation').value = st.orientation;
  for (const k of ['ti', 'hi', 'te', 'he']) $('#' + k).value = st[k];
  const enregistrer = () => { S.paroi = st; sauver(); };
  const dessinerCouches = () => {
    const iv = st.couches.findIndex((c) => c.id === 'lame-ventilee');
    $('#couches').innerHTML = st.couches.map((c, i) => {
      const nat = natureCouche(c.id), sansEp = nat === 'membrane' || nat === 'lame-ventilee';
      const m = MATS.get(c.id);
      return `<div class="couche${iv >= 0 && i > iv ? ' ignoree' : ''}" data-i="${i}">
        <select aria-label="Matériau de la couche ${i + 1}">${optionsCouche(c.id)}</select>
        ${sansEp ? `<span class="discret">${nat === 'membrane' ? `Sd ${nf(m.calc.sd, 2)} m` : ''}</span>` : `<input type="number" step="0.5" min="0" value="${c.e}" aria-label="Épaisseur en cm"> `}
        <span class="actions-couche"><button data-a="haut" aria-label="Monter">↑</button><button data-a="bas" aria-label="Descendre">↓</button><button data-a="suppr" aria-label="Supprimer">×</button></span>
        ${sansEp ? '' : '<span class="note">épaisseur en cm</span>'}
        ${iv >= 0 && i > iv ? '<span class="note">au-delà de la lame ventilée : non comptée (NF EN ISO 6946)</span>' : ''}
      </div>`;
    }).join('');
    $$('.couche').forEach((ligne) => {
      const i = +ligne.dataset.i;
      $('select', ligne).onchange = (e) => {
        const id = e.target.value, nat = natureCouche(id);
        st.couches[i] = { id, e: nat === 'materiau' ? (st.couches[i].e || (MATS.get(id).calc.lambda < 0.1 ? 10 : 2)) : nat === 'lame-air' ? 2 : 0 };
        dessinerCouches(); calculer();
      };
      const ep = $('input', ligne);
      if (ep) ep.oninput = () => { st.couches[i].e = parseFloat(ep.value.replace(',', '.')) || 0; calculer(); };
      $$('button', ligne).forEach((b) => { b.onclick = () => {
        const a = b.dataset.a;
        if (a === 'suppr') st.couches.splice(i, 1);
        if (a === 'haut' && i > 0) [st.couches[i - 1], st.couches[i]] = [st.couches[i], st.couches[i - 1]];
        if (a === 'bas' && i < st.couches.length - 1) [st.couches[i + 1], st.couches[i]] = [st.couches[i], st.couches[i + 1]];
        dessinerCouches(); calculer();
      }; });
    });
  };
  const calculer = () => {
    enregistrer();
    const zone = $('#resultat-paroi');
    const r = calculerParoi(st);
    if (r.erreur) { zone.innerHTML = `<p class="verdict ko">${esc(r.erreur)}</p>`; return; }
    const dyn = r.dyn.erreur ? null : r.dyn;
    const classe = !r.condens.length ? 'ok' : r.debitJour * 90 / 1000 > 1 ? 'ko' : 'vigilance';
    zone.innerHTML = `<div class="resultats">
        <div><span>U</span><b>${nfx(r.U, r.U < 0.1 ? 3 : 2)}</b> W/(m²·K)</div>
        <div><span>R total</span><b>${nfx(r.Rtot, 2)}</b> m²·K/W</div>
        <div><span>Déphasage</span><b>${dyn ? nf(dyn.dephasage, 1) : '—'}</b> h</div>
        <div><span>Amortissement f</span><b>${dyn ? nf(dyn.f * 100, 0) : '—'}</b> %</div>
        <div><span>Sd total</span><b>${nf(r.sdTot, 2)}</b> m</div>
        <div><span>Épaisseur · masse</span><b>${nf(r.epaisseur * 100, 1)}</b> cm · ${nf(r.masse, 0)} kg/m²</div>
      </div>
      <div class="verdict ${classe}">${verdictCondensation(r)}
        ${r.tsi < r.trosee ? `<br><strong>⚠ Condensation superficielle</strong> : la surface intérieure (${nf(r.tsi, 1)} °C) est sous le point de rosée de l’air intérieur (${nf(r.trosee, 1)} °C).` : ''}</div>
      <p class="discret">Glaser ignore la capillarité, la sorption et l’eau de pluie : pour une paroi biosourcée, seul un calcul dynamique (NF EN 15026) permet de conclure. Les montants d’ossature et fixations ne sont pas comptés : le U réel est un peu plus élevé.
        ${r.ignorees ? `Les ${r.ignorees} couche(s) au-delà de la lame ventilée ne sont pas comptées.` : ''}
        Repère courant pour le confort d’été : un déphasage d’au moins 10 h est souvent recherché en toiture (indicatif).</p>`;
    const bandes = (cle) => { let a = 0; return r.det.map((d) => { const l = cle === 'x' ? d.e * 100 : d.sd; const b = { x0: a, x1: a + l, nom: d.nom }; a += l; return b; }); };
    const survol = (cle) => r.interfaces.map((p) => ({ x: cle === 'x' ? p.x : p.sd,
      html: `<strong>${esc(p.nom)}</strong><br>θ = ${nf(p.t, 1)} °C<br>p<sub>sat</sub> = ${nf(p.ps, 0)} Pa · p = ${nf(p.p, 0)} Pa` }));
    zone.append(graphique({
      titre: 'Températures dans la paroi', sousTitre: `Intérieur ${nf(st.ti, 1)} °C à gauche, extérieur ${nf(st.te, 1)} °C à droite`,
      xNom: 'épaisseur depuis la face intérieure (cm)', yUnite: '°C',
      series: [{ nom: 'Température', couleur: '--serie-1', pts: r.interfaces.map((p) => [p.x, p.t]) }],
      refs: [{ y: r.trosee, nom: `point de rosée de l’air intérieur (${nf(r.trosee, 1)} °C)` }],
      bandes: bandes('x'), survol: survol('x'),
    }));
    const zones = [];
    if (r.condens.length) {     // zones où p dépasse psat
      let seg = [];
      const flush = () => {
        if (seg.length > 1) zones.push(seg);
        seg = [];
      };
      for (const p of r.pts) {
        if (p.p > p.ps) seg.push(p);
        else flush();
      }
      flush();
    }
    zone.append(graphique({
      titre: 'Diagramme de Glaser', sousTitre: 'Abscisse en épaisseur d’air équivalente Sd : les couches fermées à la vapeur y prennent de la place',
      xNom: 'Sd cumulé depuis l’intérieur (m)', yUnite: 'Pa',
      series: [
        { nom: 'Pression de saturation', couleur: '--serie-2', pts: r.pts.map((p) => [p.sd, p.ps]) },
        { nom: 'Pression de vapeur', couleur: '--serie-1', pts: r.pts.map((p) => [p.sd, p.p]), etiquetteDessous: true },
      ],
      yMin: 0, bandes: bandes('sd'), survol: survol('sd'),
      zones: zones.map((z) => z.map((p) => [p.sd, p.p, p.ps])),
    }));
    zone.append(el(`<details class="rubrique"><summary>Tableau des valeurs</summary><div class="tableau-defilant"><table>
      <tr><th>Couche</th><th class="nb">e (cm)</th><th class="nb">R (m²·K/W)</th><th class="nb">Sd (m)</th></tr>
      ${r.det.map((d) => `<tr><td>${esc(d.nom)}</td><td class="nb">${nf(d.e * 100, 1)}</td><td class="nb">${nfx(d.R, 2)}</td><td class="nb">${nf(d.sd, 2)}</td></tr>`).join('')}
      <tr><td>Rsi + Rse</td><td></td><td class="nb">${nfx(r.Rsi + r.Rse, 2)}</td><td></td></tr></table>
      <table><tr><th>Interface</th><th class="nb">θ (°C)</th><th class="nb">p<sub>sat</sub> (Pa)</th><th class="nb">p (Pa)</th></tr>
      ${r.interfaces.map((p) => `<tr><td>${esc(p.nom)}</td><td class="nb">${nf(p.t, 1)}</td><td class="nb">${nf(p.ps, 0)}</td><td class="nb">${nf(p.p, 0)}</td></tr>`).join('')}</table></div></details>`));
  };
  $('#preset').onchange = (e) => {
    if (!e.target.value) return;
    st = chargerPreset(e.target.value);
    $('#orientation').value = st.orientation;
    for (const k of ['ti', 'hi', 'te', 'he']) { $('#' + k).value = st[k]; }
    dessinerCouches();
    calculer();
  };
  $('#orientation').onchange = (e) => { st.orientation = e.target.value; calculer(); };
  for (const k of ['ti', 'hi', 'te', 'he']) $('#' + k).oninput = (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) { st[k] = v; calculer(); } };
  $('#ajouter').onclick = () => { st.couches.push({ id: 'fibre-bois-souple', e: 10 }); dessinerCouches(); calculer(); };
  dessinerCouches(); calculer();
}

// ---- outil Soleil et casquette
const VILLES = [['Lille', 50.6], ['Paris', 48.9], ['Strasbourg', 48.6], ['Nantes', 47.2], ['Lyon', 45.8], ['Bordeaux', 44.8], ['Toulouse', 43.6], ['Montpellier', 43.6], ['Marseille', 43.3], ['Nice', 43.7], ['Ajaccio', 41.9]];
function outilSoleil() {
  const st = Object.assign({ lat: 45.8, H: 2.15, d: 0.3, L: null }, S.soleil || {});
  vue.innerHTML = `<p class="fil"><a href="#/outils">Outils</a></p><h1>Soleil et casquette</h1>
    <section class="carte"><div class="champs">
      <label>Ville<select id="ville"><option value="">Latitude libre</option>${VILLES.map(([v, l]) => `<option value="${l}">${v} (${nf(l, 1)}°)</option>`).join('')}</select></label>
      <label>Latitude (°N)<input type="number" step="0.1" id="lat"></label>
      <label>Hauteur de la baie (m)<input type="number" step="0.05" min="0.2" id="H"></label>
      <label>Haut de baie → casquette (m)<input type="number" step="0.05" min="0" id="d"></label>
      <label>Débord de casquette (m)<input type="number" step="0.05" min="0" id="L" placeholder="calculé"></label>
    </div><p class="discret">Baie plein sud, midi solaire. Laisser « débord » vide pour obtenir le débord qui ombre toute la baie au solstice d’été.</p></section>
    <div id="res-soleil"></div>`;
  for (const k of ['lat', 'H', 'd']) $('#' + k).value = st[k];
  $('#L').value = st.L ?? '';
  const calc = () => {
    S.soleil = st; sauver();
    const h = (decl) => 90 - st.lat + decl;
    const he = h(23.45), hh = h(-23.45), hq = h(0);
    const rad = (a) => (a * Math.PI) / 180;
    const Lnec = (st.d + st.H) / Math.tan(rad(he));
    const L = st.L > 0 ? st.L : Lnec;
    const ensoleille = (hs) => { const ombre = L * Math.tan(rad(hs)) - st.d; return Math.max(0, Math.min(1, 1 - Math.max(0, ombre) / st.H)); };
    const zone = $('#res-soleil');
    zone.innerHTML = `<div class="resultats">
        <div><span>Soleil à midi, 21 juin</span><b>${nf(he, 1)}°</b></div>
        <div><span>Équinoxes</span><b>${nf(hq, 1)}°</b></div>
        <div><span>21 décembre</span><b>${nf(hh, 1)}°</b></div>
        <div><span>Débord pour ombrer toute la baie le 21 juin</span><b>${nfx(Lnec, 2)}</b> m</div>
      </div>
      <section class="carte"><p>Avec un débord de <strong>${nfx(L, 2)} m</strong>, à midi solaire, la baie reçoit le soleil direct sur :</p>
        <table><tr><th>21 juin</th><td class="nb">${pct(ensoleille(he))} de sa hauteur</td></tr>
        <tr><th>Équinoxes</th><td class="nb">${pct(ensoleille(hq))}</td></tr><tr><th>21 décembre</th><td class="nb">${pct(ensoleille(hh))}</td></tr></table>
        <div class="formule">h = 90° − latitude + déclinaison ; débord L = (d + H) / tan h<sub>été</sub></div>
        <p class="discret">À midi seulement : en début et fin de journée le soleil est plus bas et passe sous la casquette, d’où l’intérêt de joues latérales ou de protections mobiles. Pour l’est et l’ouest, préférer des protections verticales ou mobiles.</p></section>`;
    zone.append(coupeSoleil(st, L, he, hh));
  };
  $('#ville').onchange = (e) => { if (e.target.value) { st.lat = +e.target.value; $('#lat').value = st.lat; calc(); } };
  for (const k of ['lat', 'H', 'd']) $('#' + k).oninput = (e) => { const v = parseFloat(e.target.value); if (isFinite(v) && v >= 0) { st[k] = v; calc(); } };
  $('#L').oninput = (e) => { const v = parseFloat(e.target.value); st.L = isFinite(v) && v > 0 ? v : null; calc(); };
  calc();
}
function coupeSoleil(st, L, he, hh) {
  const allege = st.H > 1.6 ? 0 : 0.9;      // porte-fenêtre jusqu'au sol, fenêtre sur allège
  const W = 640, H = 300, mur = 470, sol = 270, k = Math.min(200 / (allege + st.H + st.d + 0.3), 260 / Math.max(L, 0.4));
  const yCas = sol - (allege + st.H + st.d) * k, yHaut = yCas + st.d * k, yBas = yHaut + st.H * k, xBout = mur - L * k;
  const rayon = (h) => {
    const t = Math.tan((h * Math.PI) / 180), dx = Math.min(170, (yCas - 14) / t);
    return { x0: xBout - dx, y0: yCas - dx * t, yMur: yCas + L * k * t };
  };
  const re = rayon(he), rh = rayon(hh);
  const svg = `<line x1="40" x2="${W - 20}" y1="${sol}" y2="${sol}" stroke="var(--gris)" stroke-width="1"/>
    <rect x="${mur}" y="${yCas - 30}" width="26" height="${sol - yCas + 30}" fill="var(--bord)"/>
    <rect x="${mur}" y="${yHaut}" width="26" height="${yBas - yHaut}" fill="var(--bleu-clair)" stroke="var(--bleu)" stroke-width="1"/>
    <rect x="${xBout}" y="${yCas - 6}" width="${mur - xBout + 26}" height="6" rx="2" fill="var(--texte)"/>
    <line x1="${re.x0}" y1="${re.y0}" x2="${mur}" y2="${re.yMur}" stroke="var(--serie-2)" stroke-width="2"/>
    <line x1="${rh.x0}" y1="${rh.y0}" x2="${mur}" y2="${rh.yMur}" stroke="var(--serie-1)" stroke-width="2"/>
    <text class="etiquette" x="${re.x0}" y="${re.y0 - 6}">21 juin · ${nf(he, 1)}°</text>
    <text class="etiquette" x="${rh.x0}" y="${rh.y0 + 16}">21 déc. · ${nf(hh, 1)}°</text>
    <text class="etiquette" x="${mur + 32}" y="${(yHaut + yBas) / 2}">baie ${nfx(st.H, 2)} m</text>
    <text class="etiquette" x="${(xBout + mur) / 2}" y="${yCas - 12}" text-anchor="middle">débord ${nfx(L, 2)} m</text>
    <text class="etiquette" x="${mur + 30}" y="${sol + 16}">sud ←  intérieur →</text>`;
  return el(`<div class="graphique"><h3>Coupe : rayons du soleil à midi solaire</h3>
    <div class="legende"><span style="--c:var(--serie-2)">Solstice d’été</span><span style="--c:var(--serie-1)">Solstice d’hiver</span></div>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Coupe de la baie, de la casquette et des rayons du soleil">${svg}</svg></div>`);
}

// ---- outil Point de rosée
function outilRosee() {
  const st = Object.assign({ t: 20, h: 50, ts: 12 }, S.rosee || {});
  vue.innerHTML = `<p class="fil"><a href="#/outils">Outils</a></p><h1>Point de rosée</h1>
    <section class="carte"><div class="champs">
      <label>Température de l’air (°C)<input type="number" step="0.5" id="t"></label>
      <label>Humidité relative (%)<input type="number" step="1" min="1" max="100" id="h"></label>
      <label>Température d’une surface (°C)<input type="number" step="0.5" id="ts"></label>
    </div></section><div id="res-rosee"></div>`;
  for (const k of ['t', 'h', 'ts']) $('#' + k).value = st[k];
  const calc = () => {
    S.rosee = st; sauver();
    const ps = psat(st.t), p = (st.h / 100) * ps, tr = rosee(p), x = (622 * p) / (101325 - p);
    $('#res-rosee').innerHTML = `<div class="resultats">
        <div><span>Pression de saturation</span><b>${nf(ps, 0)}</b> Pa</div>
        <div><span>Pression de vapeur</span><b>${nf(p, 0)}</b> Pa</div>
        <div><span>${tr < 0 ? 'Point de givre' : 'Point de rosée'}</span><b>${nf(tr, 1)}</b> °C</div>
        <div><span>Humidité absolue</span><b>${nf(x, 1)}</b> g/kg d’air sec</div>
      </div>
      <div class="verdict ${st.ts <= tr ? 'ko' : 'ok'}">${st.ts <= tr
        ? `<strong>⚠ Condensation</strong> sur une surface à ${nf(st.ts, 1)} °C : elle est sous le point de rosée.`
        : `<strong>✓ Pas de condensation</strong> sur une surface à ${nf(st.ts, 1)} °C (marge ${nf(st.ts - tr, 1)} K).`}</div>
      <section class="carte"><div class="formule">p<sub>sat</sub>(θ) = 610,5 · exp(17,269 θ / (237,3 + θ)) Pa pour θ ≥ 0 °C</div>
        <div class="formule">p = φ · p<sub>sat</sub>(θ<sub>air</sub>) ; le point de rosée est la température où p<sub>sat</sub> = p</div>
        <p class="discret">Formules de la NF EN ISO 13788 (au-dessous de 0 °C : 610,5 · exp(21,875 θ / (265,5 + θ)), sur la glace).
          Les moisissures apparaissent avant la condensation : on vise en général une humidité de surface inférieure à environ 80 %.</p></section>`;
  };
  for (const k of ['t', 'h', 'ts']) $('#' + k).oninput = (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) { st[k] = k === 'h' ? Math.min(100, Math.max(1, v)) : v; calc(); } };
  calc();
}

// ---------------------------------------------------------------- lexique, progrès, sauvegarde
function lexique() {
  vue.innerHTML = `<h1>Lexique</h1><input type="search" class="recherche" id="cherche-lex" placeholder="Chercher un terme…" aria-label="Chercher un terme"><dl class="lexique carte" id="lex"></dl>`;
  const dessiner = () => {
    const q = sansAccents($('#cherche-lex').value.trim());
    const l = LEXIQUE.filter((t) => !q || sansAccents(t.terme + ' ' + t.def).includes(q));
    $('#lex').innerHTML = l.map((t) => `<dt>${esc(t.terme)}</dt><dd>${t.def} <span class="discret">· ${esc(t.module)}</span></dd>`).join('') || '<p class="vide">Aucun terme.</p>';
  };
  $('#cherche-lex').addEventListener('input', dessiner);
  dessiner();
}
function progres() {
  vue.innerHTML = `<h1>Progrès et sauvegarde</h1>
    <div class="niveaux">${[1, 2, 3].map((n) => { const s = stats(fichesNiveau(n)); return `<div class="carte"><strong>${NIVEAUX[n]}</strong><span class="pct">${pct(s.maitrise)}</span>${barre(s.maitrise, n === 3 ? 'chaud' : '')}<span class="discret">${s.lues}/${s.total} fiches</span></div>`; }).join('')}</div>
    <section class="carte" style="margin-top:.8rem"><div class="tableau-defilant"><table><tr><th>Module</th><th class="nb">Fiches lues</th><th class="nb">Maîtrise</th></tr>
      ${MODULES.map((m) => { const s = stats(m.fiches); return `<tr><td><a href="#/module/${m.id}">${esc(m.titre)}</a></td><td class="nb">${s.lues}/${s.total}</td><td class="nb">${pct(s.maitrise)}</td></tr>`; }).join('')}</table></div>
      <p class="discret">Une question est maîtrisée quand elle a été réussie au moins trois fois de suite à intervalles croissants.</p></section>
    <section class="carte"><h2>Sauvegarde</h2><p class="discret">La progression est enregistrée sur cet appareil uniquement.</p>
      <div class="ligne"><button id="exporter">Exporter ma progression</button><button id="importer">Importer une sauvegarde</button>
      <input type="file" id="fichier" accept="application/json,.json" hidden></div></section>
    <section class="carte"><h2>Application</h2><p class="discret">Version ${APP_VERSION}. Fonctionne hors connexion une fois installée (menu du navigateur → « Ajouter à l’écran d’accueil »).</p>
      <div class="ligne"><button id="maj">Rechercher une mise à jour</button><button id="refaire-pos">Refaire le test de positionnement</button><span class="espace"></span><button id="raz">Tout effacer</button></div>
      <p id="msg-maj" class="discret"></p></section>`;
  $('#exporter').onclick = () => {
    const blob = new Blob([JSON.stringify({ appli: 'phi', version: APP_VERSION, date: auj(), etat: S }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `phi-sauvegarde-${auj()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $('#importer').onclick = () => $('#fichier').click();
  $('#fichier').onchange = async (e) => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (d.appli !== 'phi' || !d.etat || typeof d.etat.cartes !== 'object') throw new Error();
      S = Object.assign(ETAT_VIDE(), d.etat); sauver(); router();
      ouvrirDialogue('Sauvegarde importée', '<p>Ta progression a été restaurée.</p>');
    } catch { ouvrirDialogue('Import impossible', '<p>Ce fichier n’est pas une sauvegarde de Phi.</p>'); }
  };
  $('#refaire-pos').onclick = () => aller('#/positionnement');
  $('#raz').onclick = () => {
    ouvrirDialogue('Tout effacer ?', '<p>La progression, les fiches lues et les révisions de cet appareil seront supprimées. Pense à exporter une sauvegarde avant.</p><div class="ligne fin"><button id="raz-ok" class="principal">Effacer</button></div>');
    $('#raz-ok').onclick = () => { S = ETAT_VIDE(); sauver(); dialogue.close(); aller('#/'); };
  };
  $('#maj').onclick = verifierMiseAJour;
}
async function verifierMiseAJour() {
  const msg = $('#msg-maj');
  try {
    const txt = await (await fetch('sw.js', { cache: 'no-store' })).text();
    const v = (/VERSION\s*=\s*'phi-([^']+)'/.exec(txt) || [])[1];
    if (!v || v === APP_VERSION) { msg.textContent = 'Phi est à jour.'; return; }
    msg.textContent = `Nouvelle version ${v} : installation…`;
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    setTimeout(() => location.reload(), 1500);
  } catch { msg.textContent = 'Impossible de vérifier : pas de connexion ?'; }
}

// ---------------------------------------------------------------- démarrage
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
router();
