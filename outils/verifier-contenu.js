#!/usr/bin/env node
/*
 * Vérifie le contenu de Phi : format des modules, fiches et questions, balises HTML, renvois aux matériaux.
 *   node outils/verifier-contenu.js                 (tout le dossier contenu/)
 *   node outils/verifier-contenu.js contenu/x.js    (un fichier, avec la bibliothèque de matériaux)
 * Code de sortie 1 s'il y a des erreurs.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const racine = path.join(__dirname, '..');
const dossier = path.join(racine, 'contenu');
const demandes = process.argv.slice(2).map((f) => path.resolve(f));
const fichiers = demandes.length
  ? [path.join(dossier, 'materiaux.js'), ...demandes.filter((f) => !f.endsWith('materiaux.js'))]
  : fs.readdirSync(dossier).filter((f) => f.endsWith('.js')).sort((a, b) => (a === 'materiaux.js' ? -1 : b === 'materiaux.js' ? 1 : a.localeCompare(b))).map((f) => path.join(dossier, f));

const modules = [], materiaux = [];
const PHI = { module: (m) => modules.push(m), materiaux: (l) => materiaux.push(...l) };
const erreurs = [], avertissements = [];
for (const f of fichiers) {
  try {
    vm.runInNewContext(fs.readFileSync(f, 'utf8'), { PHI }, { filename: f });
  } catch (e) {
    erreurs.push(`${path.basename(f)} : erreur de syntaxe ou d'exécution : ${e.message}`);
  }
}

const OUTILS = new Set(['paroi', 'soleil', 'rosee']);
const BALISES = new Set(['p', 'ul', 'ol', 'li', 'strong', 'em', 'sub', 'sup', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'br', 'div', 'span', 'abbr']);
const VIDES = new Set(['br']);
const CLASSES_DIV = new Set(['formule', 'exemple', 'attention']);

function verifierHtml(html, ou) {
  if (typeof html !== 'string' || !html.trim()) { erreurs.push(`${ou} : texte vide`); return; }
  const pile = [];
  const re = /<\/?([a-zA-Z0-9]+)([^>]*)>/g;
  let m;
  while ((m = re.exec(html))) {
    const nom = m[1].toLowerCase(), ferme = m[0].startsWith('</');
    if (!BALISES.has(nom)) { erreurs.push(`${ou} : balise non autorisée <${nom}>`); continue; }
    if (nom === 'div' && !ferme) {
      const cl = /class="([^"]+)"/.exec(m[2]);
      if (!cl || !CLASSES_DIV.has(cl[1])) erreurs.push(`${ou} : <div> sans classe formule/exemple/attention`);
    }
    if (VIDES.has(nom)) continue;
    if (!ferme) pile.push(nom);
    else if (pile.pop() !== nom) { erreurs.push(`${ou} : balise </${nom}> mal fermée`); return; }
  }
  if (pile.length) erreurs.push(`${ou} : balise(s) non fermée(s) : ${pile.join(', ')}`);
  if (/[<>]/.test(html.replace(re, ''))) erreurs.push(`${ou} : caractère < ou > isolé (écrire &lt; ou ≤)`);
}

const idsMat = new Set();
for (const mat of materiaux) {
  const ou = `matériau ${mat.id}`;
  if (!mat.id || idsMat.has(mat.id)) erreurs.push(`${ou} : identifiant manquant ou en double`);
  idsMat.add(mat.id);
  if (mat.famille === 'Membrane') { if (!(mat.calc && mat.calc.sd > 0)) erreurs.push(`${ou} : calc.sd manquant`); continue; }
  for (const k of ['lambda', 'rho', 'c', 'mu']) {
    const v = mat[k];
    if (!Array.isArray(v) || v.length !== 2 || !(v[0] > 0) || v[1] < v[0]) erreurs.push(`${ou} : fourchette ${k} invalide`);
    if (!(mat.calc && mat.calc[k] > 0)) erreurs.push(`${ou} : calc.${k} manquant`);
    else if (Array.isArray(v) && (mat.calc[k] < v[0] * 0.999 || mat.calc[k] > v[1] * 1.001)) avertissements.push(`${ou} : calc.${k} hors fourchette`);
  }
  for (const k of ['usages', 'atouts', 'limites', 'interdits']) if (!Array.isArray(mat[k]) || !mat[k].length) erreurs.push(`${ou} : liste ${k} vide`);
}

const idsFiches = new Set(), idsModules = new Set();
let nbFiches = 0, nbQuestions = 0;
const parNiveau = { 1: 0, 2: 0, 3: 0 };
for (const mod of modules) {
  const ou = `module ${mod.id}`;
  if (!mod.id || idsModules.has(mod.id)) erreurs.push(`${ou} : identifiant manquant ou en double`);
  idsModules.add(mod.id);
  for (const k of ['titre', 'resume', 'aide']) if (!mod[k]) erreurs.push(`${ou} : champ ${k} manquant`);
  if (typeof mod.ordre !== 'number') erreurs.push(`${ou} : ordre manquant`);
  for (const t of mod.lexique || []) if (!t.terme || !t.def) erreurs.push(`${ou} : entrée de lexique incomplète`);
  if (!Array.isArray(mod.fiches) || !mod.fiches.length) { erreurs.push(`${ou} : aucune fiche`); continue; }
  for (const fi of mod.fiches) {
    const of = `fiche ${fi.id}`;
    nbFiches++;
    if (!fi.id || idsFiches.has(fi.id)) erreurs.push(`${of} : identifiant manquant ou en double`);
    idsFiches.add(fi.id);
    if (![1, 2, 3].includes(fi.niveau)) erreurs.push(`${of} : niveau doit valoir 1, 2 ou 3`);
    else parNiveau[fi.niveau]++;
    if (!fi.titre) erreurs.push(`${of} : titre manquant`);
    verifierHtml(fi.bref, `${of} (bref)`);
    if (!Array.isArray(fi.sections) || fi.sections.length < 2) erreurs.push(`${of} : au moins 2 rubriques`);
    (fi.sections || []).forEach((s, i) => { if (!s.titre) erreurs.push(`${of} rubrique ${i + 1} : titre manquant`); verifierHtml(s.html, `${of} « ${s.titre} »`); });
    if (!Array.isArray(fi.retenir) || fi.retenir.length < 2) erreurs.push(`${of} : au moins 2 points « à retenir »`);
    (fi.retenir || []).forEach((r, i) => verifierHtml(r, `${of} à retenir ${i + 1}`));
    if (!Array.isArray(fi.sources) || !fi.sources.length) erreurs.push(`${of} : sources manquantes`);
    const mats = fi.materiau ? [].concat(fi.materiau) : [];
    for (const id of mats) if (!idsMat.has(id)) erreurs.push(`${of} : matériau inconnu « ${id} »`);
    if (fi.outil && !OUTILS.has(fi.outil)) erreurs.push(`${of} : outil inconnu « ${fi.outil} »`);
    if (!Array.isArray(fi.questions) || fi.questions.length < 3) erreurs.push(`${of} : au moins 3 questions`);
    (fi.questions || []).forEach((q, i) => {
      const oq = `${of} question ${i + 1}`;
      nbQuestions++;
      verifierHtml(q.q, `${oq} (énoncé)`);
      verifierHtml(q.expl, `${oq} (explication)`);
      if (q.type === 'qcm') {
        if (!Array.isArray(q.choix) || q.choix.length < 3 || q.choix.length > 4) erreurs.push(`${oq} : 3 ou 4 choix`);
        else if (!Number.isInteger(q.bonne) || q.bonne < 0 || q.bonne >= q.choix.length) erreurs.push(`${oq} : « bonne » hors des choix`);
        else if (new Set(q.choix).size !== q.choix.length) erreurs.push(`${oq} : choix en double`);
        (q.choix || []).forEach((c, j) => verifierHtml(String(c), `${oq} choix ${j + 1}`));
      } else if (q.type === 'vf') {
        if (typeof q.bonne !== 'boolean') erreurs.push(`${oq} : « bonne » doit être true ou false`);
      } else if (q.type === 'num') {
        if (typeof q.reponse !== 'number' || !isFinite(q.reponse)) erreurs.push(`${oq} : « reponse » doit être un nombre`);
        if (!(q.tol > 0 && q.tol <= 0.3)) erreurs.push(`${oq} : « tol » doit être entre 0 et 0.3`);
        if (typeof q.unite !== 'string') erreurs.push(`${oq} : « unite » manquante (chaîne vide si sans unité)`);
      } else erreurs.push(`${oq} : type inconnu « ${q.type} »`);
    });
  }
}

for (const a of avertissements) console.log('avertissement :', a);
for (const e of erreurs) console.log('ERREUR :', e);
console.log(`\n${modules.length} module(s), ${nbFiches} fiches (niveau 1 : ${parNiveau[1]}, 2 : ${parNiveau[2]}, 3 : ${parNiveau[3]}), ${nbQuestions} questions, ${materiaux.length} matériaux.`);
console.log(erreurs.length ? `${erreurs.length} erreur(s).` : 'Aucune erreur.');
process.exit(erreurs.length ? 1 : 0);
