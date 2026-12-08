/*
 * Module « Conception bioclimatique » de Phi.
 * Texte original. Valeurs physiques indicatives ; seuils réglementaires à vérifier dans les textes en vigueur.
 */
PHI.module({
  id: 'bioclimatique',
  ordre: 4,
  titre: 'Conception bioclimatique',
  resume: `Concevoir avec le climat : soleil, vent, lumière et masse pour réduire les besoins de chauffage, éviter la surchauffe et répondre aux indicateurs de la RE2020.`,
  aide: `Le module part des principes, passe au dimensionnement (vitrages, protections solaires, confort d’été) puis aux méthodes d’ingénieur (ventilation naturelle, indicateurs RE2020). Les outils « soleil » et « paroi » permettent de refaire les calculs des fiches.`,
  lexique: [
    { terme: 'Facteur solaire g', def: `Part du rayonnement solaire incident qu’un vitrage laisse entrer, par transmission directe et par réémission vers l’intérieur de la part absorbée (NF EN 410). Sans unité : environ 0,85 en simple vitrage, 0,5 à 0,65 en double vitrage peu émissif.` },
    { terme: 'Sw', def: `Facteur solaire de la baie entière, vitrage et menuiserie compris, dans les règles de calcul françaises. Il est plus faible que g car le cadre opaque ne transmet presque rien. Avec une protection solaire, on utilise le facteur solaire total de la baie protégée (gtot dans NF EN ISO 52022-1).` },
    { terme: 'Uw', def: `Coefficient de transmission thermique d’une fenêtre complète, en W/(m²·K). Il combine le vitrage (Ug), la menuiserie (Uf) et le pont thermique du bord du vitrage (ψg), selon NF EN ISO 10077-1.` },
    { terme: 'Masque', def: `Obstacle qui prive une baie ou une façade d’une partie du rayonnement solaire : relief, bâtiment voisin, arbre (masques lointains) ou balcon, casquette, aile du bâtiment (masques proches).` },
    { terme: 'Hauteur solaire', def: `Angle entre la direction du soleil et le plan horizontal, en degrés. À midi solaire : h = 90° − latitude + déclinaison.` },
    { terme: 'Azimut', def: `Angle horizontal qui repère la direction du soleil ou l’orientation d’une façade. Selon les outils, il est compté depuis le nord dans le sens horaire ou depuis le sud : toujours vérifier la convention.` },
    { terme: 'Déclinaison solaire', def: `Angle entre la direction du soleil et le plan de l’équateur. Elle vaut +23,45° au solstice d’été, 0° aux équinoxes et −23,45° au solstice d’hiver.` },
    { terme: 'DH', def: `Degrés-heures d’inconfort de la RE2020, en °C·h : somme, sur les heures où la température opérative intérieure dépasse le seuil de confort, des écarts à ce seuil. Calculés sans climatisation, sur une météo qui comprend une canicule.` },
    { terme: 'Bbio', def: `Besoin bioclimatique conventionnel de la RE2020, en points : besoins de chauffage, de refroidissement et d’éclairage artificiel pondérés. Il ne dépend que du bâti (forme, enveloppe, baies, protections, inertie), pas des équipements.` },
    { terme: 'Cep, Cep,nr', def: `Consommations conventionnelles d’énergie primaire de la RE2020, en kWh/(m²·an) : totale (Cep) ou non renouvelable seulement (Cep,nr). Elles intègrent le rendement des systèmes.` },
    { terme: 'Compacité', def: `Rapport entre la surface de l’enveloppe déperditive et le volume chauffé, en m⁻¹. Plus il est faible, moins il y a de paroi qui perd de la chaleur pour un même volume.` },
    { terme: 'Espace tampon', def: `Local non chauffé placé entre l’intérieur chauffé et l’extérieur (garage, cellier, sas, véranda, comble). Sa température intermédiaire réduit les pertes de la paroi qui le sépare du logement.` },
    { terme: 'Ventilation traversante', def: `Ventilation naturelle par des ouvertures placées sur des façades opposées ou d’orientations différentes : la différence de pression créée par le vent fait traverser l’air.` },
    { terme: 'Effet cheminée', def: `Tirage thermique : l’air intérieur plus chaud, donc plus léger, monte et sort en partie haute, ce qui aspire de l’air plus frais en partie basse. Il croît avec la différence de hauteur et de température.` },
    { terme: 'Puits climatique', def: `Conduits enterrés dans lesquels circule l’air neuf : préchauffé en hiver (puits canadien), rafraîchi en été (puits provençal) grâce à la température stable du sol.` },
  ],
  fiches: [
    // ------------------------------------------------------------------ niveau 1
    {
      id: 'principes-bioclimatiques',
      niveau: 1,
      titre: 'Les principes : stratégies du chaud et du froid',
      bref: `<p>La conception bioclimatique tire parti du climat local au lieu de le combattre par des équipements. En hiver, elle cherche à <strong>capter</strong> le soleil, <strong>stocker</strong> la chaleur, la <strong>distribuer</strong> et la <strong>conserver</strong>. En été, la logique s’inverse : <strong>se protéger</strong> du soleil, <strong>éviter</strong> les apports, <strong>dissiper</strong> la chaleur et <strong>refroidir</strong> naturellement. La lumière du jour obéit au même raisonnement. Le climat du site décide de la stratégie dominante.</p>`,
      sections: [
        { titre: 'Stratégie du chaud (hiver)', html: `<p>Quatre actions s’enchaînent :</p>
<ul>
<li><strong>Capter</strong> : laisser entrer le rayonnement solaire par des baies bien orientées, surtout au sud, où le soleil d’hiver est bas et frappe les vitrages presque de face.</li>
<li><strong>Stocker</strong> : absorber cette énergie dans des matériaux lourds situés côté intérieur (dalle, refend, enduit terre épais) pour limiter la surchauffe de midi et restituer la chaleur le soir.</li>
<li><strong>Distribuer</strong> : faire circuler la chaleur vers les pièces moins exposées, par rayonnement, convection naturelle ou ventilation.</li>
<li><strong>Conserver</strong> : limiter les pertes par une isolation continue, une bonne étanchéité à l’air, une forme compacte et des occultations la nuit.</li>
</ul>
<p>Sans la dernière étape, les trois premières ne servent à rien : un bâtiment mal isolé perd la nuit ce qu’il a capté le jour.</p>` },
        { titre: 'Stratégie du froid (été)', html: `<ul>
<li><strong>Se protéger</strong> : ombrer les baies avant que le rayonnement n’atteigne le vitrage (casquettes, volets, stores extérieurs, végétation).</li>
<li><strong>Éviter</strong> : réduire les apports à la source : peu de vitrages à l’ouest et en toiture, toitures et façades claires ou végétalisées, toiture bien isolée, équipements peu dissipatifs.</li>
<li><strong>Dissiper</strong> : évacuer la chaleur accumulée, surtout la nuit, par une ventilation abondante quand l’air extérieur est plus frais.</li>
<li><strong>Refroidir</strong> : utiliser les sources de fraîcheur naturelles : air nocturne, sol, évaporation de l’eau, rayonnement vers un ciel nocturne clair, mouvement d’air sur la peau.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Concevoir seulement pour l’hiver. De grandes baies sud sans protection, ou des baies ouest, captent beaucoup en hiver mais provoquent des surchauffes de la mi-saison à la fin de l’été. Avec des enveloppes très isolées, le confort d’été devient souvent la contrainte principale.</div>` },
        { titre: 'Éclairage naturel', html: `<p>La lumière du jour réduit l’éclairage artificiel et améliore le confort visuel. Mêmes étapes : <strong>capter</strong> (baies, puits de lumière), <strong>faire pénétrer</strong> (linteaux hauts, pièces peu profondes), <strong>répartir</strong> (parois claires, second jour), <strong>contrôler</strong> l’éblouissement et <strong>se protéger</strong> du rayonnement direct en été.</p>
<p>Un indicateur simple est le <strong>facteur de lumière du jour</strong> (FLJ) : rapport, sous ciel couvert, entre l’éclairement intérieur en un point et l’éclairement extérieur sur un plan horizontal dégagé.</p>
<div class="formule">FLJ = E<sub>intérieur</sub> / E<sub>extérieur</sub> × 100 (%)</div>
<div class="exemple"><strong>Exemple.</strong> Ciel couvert, 10 000 lux à l’extérieur. Un point du bureau reçoit 250 lux : FLJ = 250 / 10 000 = 2,5 %. Un FLJ voisin de 2 % est un repère courant pour une pièce de vie bien éclairée ; la norme NF EN 17037 propose des critères plus complets.</div>
<p>Repère de conception : la lumière naturelle utile pénètre jusqu’à une profondeur d’environ deux fois la hauteur du linteau au-dessus du sol.</p>` },
        { titre: 'Adapter au climat local', html: `<p>Pour la réglementation thermique, la France métropolitaine est découpée en trois zones climatiques d’hiver (H1 la plus froide, H2, H3 méditerranéenne), subdivisées en huit sous-zones (H1a à H1c, H2a à H2d, H3), avec une correction d’altitude. Ce découpage donne un cadre ; il ne remplace pas l’analyse du site.</p>
<ul>
<li><strong>Climats froids ou de montagne</strong> : compacité, captage solaire, abri contre les vents froids ; les nuits fraîches facilitent le confort d’été.</li>
<li><strong>Climats océaniques</strong> : hivers doux et humides, ensoleillement variable : isolation, captage modéré, protection contre la pluie battante.</li>
<li><strong>Climats continentaux</strong> : hivers froids, étés chauds, forte amplitude entre le jour et la nuit : inertie et ventilation nocturne très efficaces.</li>
<li><strong>Climats méditerranéens</strong> : l’été domine : protections solaires, inertie, ventilation traversante ; nuits parfois chaudes sur le littoral et en ville.</li>
</ul>
<p>Le microclimat compte autant : relief, exposition, vents, îlot de chaleur urbain, plans d’eau, végétation. Les données météo locales sont le point de départ.</p>
<div class="attention"><strong>À éviter.</strong> Reproduire un plan de maison « bioclimatique » d’une région à l’autre. Une maison très vitrée au sud, pensée pour un climat de montagne ensoleillé, surchauffe en climat méditerranéen.</div>` },
      ],
      retenir: [
        `Hiver : capter, stocker, distribuer, conserver. Sans isolation ni étanchéité à l’air, le captage solaire est perdu.`,
        `Été : se protéger, éviter, dissiper, refroidir. Ombrer avant le vitrage est le levier le plus puissant.`,
        `La lumière naturelle suit la même logique et doit être contrôlée contre l’éblouissement et la surchauffe.`,
        `Le climat et le microclimat du site fixent la stratégie dominante : il n’existe pas de plan type universel.`,
      ],
      sources: [
        `Arrêté du 4 août 2021 relatif aux exigences de performance énergétique et environnementale des constructions de bâtiments en France métropolitaine (RE2020, zones climatiques)`,
        `NF EN 17037 — Lumière naturelle dans les bâtiments`,
        `NF EN ISO 52016-1 — Performance énergétique des bâtiments : besoins d’énergie pour le chauffage et le refroidissement`,
        `Guides pratiques de l’ADEME sur le confort d’été dans le logement`,
      ],
      questions: [
        { type: 'qcm', q: `En hiver, quelle action correspond à l’étape « stocker » ?`,
          choix: [`Absorber les apports solaires dans une dalle ou un refend lourd situé côté intérieur`, `Poser des stores extérieurs sur les baies sud`, `Ouvrir les fenêtres la nuit`, `Ajouter des baies au nord`],
          bonne: 0,
          expl: `Stocker, c’est accumuler la chaleur captée dans une masse intérieure pour la restituer plus tard et éviter une surchauffe immédiate. Les stores servent à se protéger (été), l’ouverture nocturne à dissiper, et les baies nord captent très peu.` },
        { type: 'vf', q: `En hiver, une grande baie orientée au nord apporte en général plus d’énergie solaire qu’elle n’en perd.`,
          bonne: false,
          expl: `Au nord, la baie ne reçoit presque que du rayonnement diffus : sur la saison de chauffe, ses pertes dépassent en général ses apports. Au sud, le bilan peut au contraire devenir positif avec un vitrage performant (voir la fiche sur les vitrages).` },
        { type: 'num', q: `Sous ciel couvert, l’éclairement extérieur horizontal vaut 12 000 lux. Quel éclairement intérieur obtient-on en un point où le facteur de lumière du jour vaut 2 % ?`,
          reponse: 240, tol: 0.02, unite: 'lux',
          expl: `E intérieur = FLJ × E extérieur = 0,02 × 12 000 = 240 lux. Le FLJ est un rapport fixe pour un point donné sous ciel couvert : si le ciel s’assombrit, l’éclairement intérieur baisse dans la même proportion.` },
        { type: 'qcm', q: `Combien de sous-zones climatiques d’hiver la réglementation thermique distingue-t-elle en France métropolitaine ?`,
          choix: [`8`, `3`, `5`, `12`],
          bonne: 0,
          expl: `Trois grandes zones (H1, H2, H3) découpées en huit sous-zones : H1a, H1b, H1c, H2a, H2b, H2c, H2d et H3. L’altitude s’y ajoute comme correction.` },
        { type: 'vf', q: `Le refroidissement par rayonnement vers le ciel nocturne est plus efficace par ciel clair et sec que par ciel couvert.`,
          bonne: true,
          expl: `Un ciel clair et sec renvoie peu de rayonnement infrarouge : une surface qui le voit perd beaucoup de chaleur. Les nuages et la vapeur d’eau renvoient une partie de ce rayonnement et réduisent l’effet.` },
      ],
    },
    {
      id: 'implantation-orientation',
      niveau: 1,
      titre: 'Implantation, orientation, compacité, zonage',
      bref: `<p>Avant toute question de matériaux, l’implantation fixe une grande partie des besoins. Le soleil d’hiver est bas et reste au sud ; celui d’été est haut à midi et balaie l’est et l’ouest le matin et le soir. Pièces de vie et vitrages principaux vont au sud, locaux de service au nord, et les masques doivent être vérifiés. Une forme <strong>compacte</strong>, un <strong>zonage</strong> thermique et des <strong>espaces tampons</strong> limitent les pertes. Vents dominants et végétation complètent l’analyse.</p>`,
      sections: [
        { titre: 'La course du soleil', html: `<p>Repères pour une latitude de 45° nord, sans réfraction atmosphérique :</p>
<table><thead><tr><th>Date</th><th>Lever du soleil</th><th>Hauteur à midi solaire</th><th>Durée du jour</th></tr></thead>
<tbody>
<tr><td>Solstice d’hiver</td><td>Sud-est, ≈ 34° au sud de l’est</td><td>≈ 21,5°</td><td>≈ 8 h 35</td></tr>
<tr><td>Équinoxes</td><td>Plein est</td><td>45°</td><td>12 h</td></tr>
<tr><td>Solstice d’été</td><td>Nord-est, ≈ 34° au nord de l’est</td><td>≈ 68,5°</td><td>≈ 15 h 25</td></tr>
</tbody></table>
<p>En hiver, la façade sud reçoit le plus de soleil parmi les façades verticales, et les rayons pénètrent loin dans les pièces. En été, le soleil haut frappe surtout la toiture ; le matin et le soir, il frappe les façades est et ouest presque de face. La façade sud reçoit alors moins que l’est ou l’ouest, et se protège facilement.</p>` },
        { titre: 'Orientation des pièces et masques', html: `<ul>
<li><strong>Sud</strong> : séjour et pièces occupées le jour ; baies principales, protégées en été.</li>
<li><strong>Est</strong> : chambres, cuisine ; soleil du matin, agréable et peu chauffant.</li>
<li><strong>Ouest</strong> : à traiter avec prudence ; le soleil bas de fin d’après-midi coïncide avec l’air le plus chaud de la journée.</li>
<li><strong>Nord</strong> : garage, cellier, buanderie, circulations, sanitaires ; peu de baies, mais une lumière stable, utile pour un atelier ou un bureau.</li>
</ul>
<p>Un masque peut supprimer les apports d’hiver. Sa hauteur angulaire, vue depuis la baie, se compare à la hauteur du soleil :</p>
<div class="formule">tan α = (H<sub>obstacle</sub> − h<sub>appui</sub>) / d</div>
<div class="exemple"><strong>Exemple.</strong> Immeuble de 12 m de haut, plein sud, à 20 m d’une baie dont l’appui est à 1 m du sol. tan α = (12 − 1) / 20 = 0,55, soit α ≈ 28,8°. À 45° de latitude, le soleil de midi ne dépasse pas 28,8° de début novembre à début février environ : l’appui de la baie reste à l’ombre à midi pendant toute cette période. Pour l’éviter au solstice, il faudrait d ≥ 11 / tan 21,55° ≈ 27,9 m.</div>
<p>Le relevé des masques se reporte sur un diagramme solaire du site, qui montre les périodes d’ensoleillement de chaque baie.</p>` },
        { titre: 'Compacité', html: `<p>La compacité compare la surface de l’enveloppe qui perd de la chaleur au volume chauffé.</p>
<div class="formule">C = S<sub>enveloppe</sub> / V (m⁻¹)</div>
<div class="exemple"><strong>Exemple.</strong> Deux maisons de 300 m³ (120 m² × 2,5 m).<br>Plain-pied 10 × 12 m : S = 120 (sol) + 120 (plafond) + 44 × 2,5 (murs) = 350 m², C ≈ 1,17 m⁻¹.<br>À étage, emprise 7,5 × 8 m : S = 60 + 60 + 31 × 5 = 275 m², C ≈ 0,92 m⁻¹.<br>À volume égal, la maison à étage a environ 21 % d’enveloppe en moins à isoler et à rendre étanche.</div>
<p>Décrochés, ailes et lucarnes multiplient les surfaces et les ponts thermiques. La compacité a pourtant une limite : un plan très profond prive le centre de lumière et empêche la ventilation traversante. En climat chaud, une forme allongée selon l’axe est-ouest et peu épaisse est souvent préférable.</p>` },
        { titre: 'Zonage thermique et espaces tampons', html: `<p>Le <strong>zonage</strong> regroupe les pièces selon leurs températures et leurs horaires d’usage : pièces de vie au sud, chambres un peu plus fraîches, locaux non chauffés en périphérie nord. Les <strong>espaces tampons</strong> (garage, cellier, sas d’entrée, véranda, comble) prennent une température intermédiaire et réduisent les pertes des parois qui les bordent. Le calcul des déperditions en tient compte par un coefficient de réduction b, compris entre 0 (local à la température intérieure) et 1 (local à la température extérieure), défini dans NF EN ISO 13789.</p>
<div class="attention"><strong>À éviter.</strong> Chauffer une véranda ou une serre accolée en hiver : elle devient une pièce très déperditive. Sans protection solaire ni ventilation, elle surchauffe en été et réchauffe le logement. Elle doit pouvoir être séparée du logement par une paroi isolée et des portes.</div>` },
        { titre: 'Vents dominants et végétation', html: `<ul>
<li><strong>Vents froids d’hiver</strong> : ils augmentent les infiltrations et les pertes. On s’en abrite par la forme du bâtiment, des façades peu percées côté vent, une entrée protégée ou un sas, des haies ou des talus. Une haie en partie perméable au vent protège sur une distance de l’ordre d’une dizaine de fois sa hauteur.</li>
<li><strong>Brises d’été</strong> : on oriente au contraire des ouvrants vers elles pour la ventilation traversante.</li>
<li><strong>Végétation</strong> : arbres à feuilles caduques au sud et à l’ouest pour ombrer en été et laisser passer une partie du soleil d’hiver (les branches nues en arrêtent encore une part) ; persistants au nord comme écran au vent. Sols plantés et arbres rafraîchissent l’air par évapotranspiration, à l’inverse des surfaces minérales sombres.</li>
</ul>` },
      ],
      retenir: [
        `Soleil d’hiver bas au sud, soleil d’été haut à midi et rasant à l’est et à l’ouest : vitrages principaux au sud, prudence à l’ouest.`,
        `Vérifier les masques : un obstacle plus haut que le soleil de midi en hiver annule les apports.`,
        `Une forme compacte réduit l’enveloppe, sans sacrifier la lumière ni la ventilation traversante.`,
        `Zonage et espaces tampons non chauffés protègent les pièces de vie ; une véranda ne se chauffe pas.`,
      ],
      sources: [
        `NF EN ISO 52010-1 — Performance énergétique des bâtiments : conditions climatiques extérieures (position du soleil, conversion des données climatiques)`,
        `NF EN ISO 13789 — Coefficients de transfert thermique par transmission et par renouvellement d’air`,
        `Guides pratiques de l’ADEME sur le confort d’été dans le logement`,
      ],
      questions: [
        { type: 'num', q: `Un bâtiment parallélépipédique mesure 10 m × 8 m au sol pour 6 m de hauteur chauffée. Toutes ses faces sont déperditives. Quelle est sa compacité S/V ?`,
          reponse: 0.783, tol: 0.02, unite: 'm⁻¹',
          expl: `S = 2 × (10 × 8) + 2 × (10 + 8) × 6 = 160 + 216 = 376 m². V = 10 × 8 × 6 = 480 m³. S/V = 376 / 480 ≈ 0,78 m⁻¹.` },
        { type: 'qcm', q: `Où placer de préférence le garage et le cellier d’une maison bioclimatique en climat tempéré ?`,
          choix: [`Au nord, comme espaces tampons`, `Au sud, devant le séjour`, `À l’ouest, pour profiter du soleil du soir`, `Au centre du plan`],
          bonne: 0,
          expl: `Les locaux non chauffés servent d’espaces tampons sur la façade la moins ensoleillée. Au sud, ils priveraient les pièces de vie des apports solaires d’hiver.` },
        { type: 'num', q: `Un bâtiment voisin, situé plein sud, dépasse de 8 m le niveau de l’appui d’une baie et se trouve à 16 m de celle-ci. Quelle est la hauteur angulaire de ce masque vue depuis l’appui ?`,
          reponse: 26.57, tol: 0.02, unite: '°',
          expl: `tan α = 8 / 16 = 0,5, donc α = arctan 0,5 ≈ 26,6°. À 45° de latitude, le soleil de midi au solstice d’hiver ne monte qu’à 21,5° environ : l’appui de la baie est à l’ombre à midi autour du solstice.` },
        { type: 'vf', q: `En plein été, à nos latitudes, une façade verticale orientée sud reçoit moins de rayonnement solaire par jour qu’une façade orientée ouest.`,
          bonne: true,
          expl: `En été, le soleil de midi est haut et frappe la façade sud sous un angle très incliné. Le matin et l’après-midi, il est bas et frappe l’est puis l’ouest presque de face. La façade sud reçoit alors moins que l’est ou l’ouest ; c’est l’inverse en hiver.` },
        { type: 'qcm', q: `À 45° de latitude nord, au solstice d’été, dans quelle direction le soleil se lève-t-il ?`,
          choix: [`Au nord-est, environ 34° au nord de l’est`, `Plein est`, `Au sud-est, environ 34° au sud de l’est`, `Plein nord`],
          bonne: 0,
          expl: `Le soleil ne se lève plein est qu’aux équinoxes. Au solstice d’été, à 45° nord, il se lève environ 34° au nord de l’est : le soleil du matin et du soir peut alors toucher les façades nord-est et nord-ouest. En hiver, il se lève au sud-est.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 2
    {
      id: 'apports-solaires-vitrages',
      niveau: 2,
      titre: 'Apports solaires et vitrages',
      bref: `<p>Une baie est à la fois une perte (son <strong>Uw</strong>) et un capteur (son <strong>facteur solaire</strong>, g pour le vitrage, Sw pour la baie). La <strong>transmission lumineuse</strong> TL complète la description. Un vitrage plus isolant transmet en général moins d’énergie solaire. Au sud, une baie bien choisie peut avoir un bilan d’hiver positif ; à l’ouest ou en excès, elle devient d’abord une source de surchauffe. La surface vitrée juste est un compromis entre apports, pertes, lumière et confort d’été.</p>`,
      sections: [
        { titre: `Les grandeurs d’une baie`, html: `<ul>
<li><strong>Ug</strong> : transmission thermique du vitrage en partie courante (NF EN 673).</li>
<li><strong>Uw</strong> : transmission de la fenêtre complète, qui pondère vitrage et menuiserie et ajoute le pont thermique de l’intercalaire (NF EN ISO 10077-1).</li>
</ul>
<div class="formule">Uw = (A<sub>g</sub>·U<sub>g</sub> + A<sub>f</sub>·U<sub>f</sub> + l<sub>g</sub>·ψ<sub>g</sub>) / (A<sub>g</sub> + A<sub>f</sub>)</div>
<ul>
<li><strong>g</strong> : facteur solaire du vitrage, part de l’énergie solaire incidente qui entre, directement ou après absorption et réémission vers l’intérieur (NF EN 410).</li>
<li><strong>Sw</strong> : facteur solaire de la baie entière ; le cadre opaque le rend plus faible que g, de l’ordre de 15 à 35 % selon la part de menuiserie.</li>
<li><strong>TL</strong> : part de la lumière visible transmise. Le rapport TL/g mesure la sélectivité ; les vitrages de contrôle solaire les plus sélectifs approchent 2.</li>
</ul>` },
        { titre: 'Simple, double ou triple vitrage', html: `<table><thead><tr><th>Vitrage (valeurs indicatives)</th><th>Ug en W/(m²·K)</th><th>g</th><th>TL</th></tr></thead>
<tbody>
<tr><td>Simple, clair</td><td>≈ 5,7</td><td>≈ 0,85</td><td>≈ 0,90</td></tr>
<tr><td>Double ancien, lame d’air</td><td>≈ 2,8 à 3,0</td><td>≈ 0,75</td><td>≈ 0,80</td></tr>
<tr><td>Double peu émissif, argon</td><td>≈ 1,0 à 1,1</td><td>≈ 0,50 à 0,65</td><td>≈ 0,70 à 0,80</td></tr>
<tr><td>Triple peu émissif, argon</td><td>≈ 0,5 à 0,7</td><td>≈ 0,40 à 0,55</td><td>≈ 0,65 à 0,75</td></tr>
<tr><td>Double à contrôle solaire</td><td>≈ 1,0</td><td>≈ 0,25 à 0,40</td><td>≈ 0,40 à 0,70</td></tr>
</tbody></table>
<p>Le triple vitrage réduit les pertes mais aussi les apports ; il coûte et pèse plus, et son impact carbone est plus élevé. Il se justifie surtout en climat froid, au nord ou sur de grandes baies. En climat doux, un double vitrage à facteur solaire élevé peut obtenir un meilleur bilan au sud : le choix se vérifie par le calcul.</p>` },
        { titre: `Apports gratuits et bilan d’une baie`, html: `<p>Bilan simplifié sur la saison de chauffe :</p>
<div class="formule">Q<sub>sol</sub> = A<sub>w</sub> × S<sub>w</sub> × F<sub>masque</sub> × I<sub>saison</sub><br>Q<sub>pertes</sub> = U<sub>w</sub> × A<sub>w</sub> × DJU × 24 / 1000 (kWh)</div>
<p>I<sub>saison</sub> est l’irradiation reçue par le plan de la baie pendant la saison de chauffe (kWh/m²) ; DJU, les degrés-jours unifiés de la saison (K·jour).</p>
<div class="exemple"><strong>Exemple.</strong> 8 m² de baies, Uw = 1,3 W/(m²·K), Sw = 0,45, facteur de masque 0,9, 2 500 DJU. Irradiation d’hiver supposée, en ordre de grandeur pour un climat tempéré du nord de la France : 400 kWh/m² sur une façade sud, 130 kWh/m² sur une façade nord.<br>Pertes : 1,3 × 8 × 2 500 × 24 / 1000 = 624 kWh.<br>Apports au sud : 8 × 0,45 × 0,9 × 400 ≈ 1 296 kWh, bilan positif d’environ 670 kWh.<br>Apports au nord : 8 × 0,45 × 0,9 × 130 ≈ 421 kWh, bilan négatif d’environ 200 kWh.<br>Seule une partie des apports est réellement utile (taux d’utilisation, souvent de l’ordre de 0,5 à 0,9 selon l’inertie et le mois) : le reste fait monter la température au-delà de la consigne.</div>` },
        { titre: 'Proportion et répartition des baies', html: `<p>Repères indicatifs courants pour un logement en climat tempéré, à confirmer par simulation :</p>
<ul>
<li><strong>sud</strong> : la plus grande part des vitrages, souvent 40 à 60 % de la surface vitrée totale, avec une protection solaire adaptée ;</li>
<li><strong>est</strong> : une part modérée, pour la lumière du matin ;</li>
<li><strong>ouest</strong> : limitée et protégée par des dispositifs mobiles ou végétaux ;</li>
<li><strong>nord</strong> : surtout pour la lumière, souvent 10 à 15 % au plus ;</li>
<li><strong>toiture</strong> : fenêtres de toit et verrières très exposées en été, à éviter ou à protéger par l’extérieur.</li>
</ul>
<p>Au-delà d’une certaine surface, les apports supplémentaires d’hiver ne sont plus utilisables : ils arrivent quand le logement est déjà chaud et provoquent des surchauffes à la mi-saison. Les pertes nocturnes et l’inconfort près des vitrages augmentent aussi.</p>
<div class="attention"><strong>À éviter.</strong> Juger un vitrage sur son seul Ug : un triple vitrage à faible facteur solaire au sud peut capter moins qu’un bon double vitrage. Poser un vitrage à fort facteur solaire sur une baie ouest non protégée. Généraliser le vitrage de contrôle solaire : il supprime aussi les apports gratuits d’hiver, alors qu’une protection mobile extérieure ne coupe le soleil que lorsqu’il le faut.</div>` },
      ],
      retenir: [
        `Une baie se décrit par Uw (pertes), g ou Sw (apports solaires) et TL (lumière).`,
        `Sw est plus faible que g, car le cadre ne transmet presque pas de rayonnement.`,
        `Au sud, un vitrage performant peut avoir un bilan d’hiver positif ; au nord, presque jamais.`,
        `Plus de vitrage n’est pas toujours mieux : les apports doivent être utilisables en hiver et maîtrisés en été.`,
      ],
      sources: [
        `NF EN 410 — Verre dans la construction : détermination des caractéristiques lumineuses et solaires des vitrages`,
        `NF EN 673 — Verre dans la construction : détermination du coefficient de transmission thermique U, méthode de calcul`,
        `NF EN ISO 10077-1 — Performance thermique des fenêtres, portes et fermetures : calcul du coefficient de transmission thermique`,
        `NF EN ISO 52016-1 — Besoins d’énergie pour le chauffage et le refroidissement`,
        `Règles Th-Bât, fascicule Parois vitrées (CSTB)`,
      ],
      questions: [
        { type: 'num', q: `Une baie sud de 4 m², de facteur solaire Sw = 0,45, reçoit un éclairement solaire de 600 W/m² sur son plan. Quelle puissance solaire entre dans la pièce ?`,
          reponse: 1080, tol: 0.02, unite: 'W',
          expl: `Φ = A × Sw × I = 4 × 0,45 × 600 = 1 080 W, la puissance d’un petit radiateur. Elle est gratuite en hiver ; en été, elle s’ajoute aux apports internes, d’où la nécessité d’une protection solaire.` },
        { type: 'num', q: `Une fenêtre comporte 1,4 m² de vitrage (Ug = 1,1 W/(m²·K)) et 0,6 m² de menuiserie (Uf = 1,3 W/(m²·K)). Le périmètre visible du vitrage mesure 5 m, avec ψg = 0,06 W/(m·K). Quel est son Uw ?`,
          reponse: 1.31, tol: 0.02, unite: 'W/(m²·K)',
          expl: `Uw = (1,4 × 1,1 + 0,6 × 1,3 + 5 × 0,06) / (1,4 + 0,6) = (1,54 + 0,78 + 0,30) / 2,0 = 2,62 / 2,0 = 1,31 W/(m²·K). L’intercalaire ajoute à lui seul 0,15 W/(m²·K) : un intercalaire isolant le réduit.` },
        { type: 'qcm', q: `Lequel de ces vitrages a, en général, le facteur solaire g le plus élevé ?`,
          choix: [`Simple vitrage clair`, `Double vitrage peu émissif à l’argon`, `Triple vitrage peu émissif`, `Double vitrage à contrôle solaire`],
          bonne: 0,
          expl: `Le simple vitrage clair laisse entrer environ 85 % de l’énergie solaire. Chaque couche peu émissive ou de contrôle solaire et chaque verre supplémentaire réduisent g : environ 0,5 à 0,65 en double peu émissif, 0,4 à 0,55 en triple, 0,25 à 0,40 en contrôle solaire.` },
        { type: 'vf', q: `Le triple vitrage donne toujours un meilleur bilan énergétique d’hiver que le double vitrage, quelle que soit l’orientation.`,
          bonne: false,
          expl: `Il réduit les pertes, mais aussi le facteur solaire. Au sud, en climat doux, un double vitrage à g élevé peut capter plus qu’il ne perd en supplément. Au nord, où les apports sont faibles, le triple vitrage est plus souvent avantageux. Le choix se vérifie par le calcul.` },
        { type: 'qcm', q: `Que mesure le rapport TL/g d’un vitrage ?`,
          choix: [`Sa sélectivité : beaucoup de lumière pour peu de chaleur solaire`, `Son isolation thermique`, `Sa résistance à la condensation`, `La part de menuiserie de la baie`],
          bonne: 0,
          expl: `TL est la part de lumière visible transmise, g la part d’énergie solaire totale. Un rapport élevé, proche de 2 pour les vitrages de contrôle solaire les plus sélectifs, donne un local lumineux sans trop d’apports thermiques.` },
      ],
    },
    {
      id: 'protections-solaires',
      niveau: 2,
      titre: 'Protections solaires',
      outil: 'soleil',
      bref: `<p>Le moyen le plus efficace contre la surchauffe est d’arrêter le soleil <strong>avant</strong> le vitrage. Les protections fixes (casquettes, débords, brise-soleil) conviennent au sud, où le soleil d’été est haut. À l’est et à l’ouest, le soleil est bas : il faut des protections <strong>mobiles</strong> (volets, stores extérieurs, brise-soleil orientables) ou végétales. Une protection extérieure divise les apports par 4 à 10 environ ; une protection intérieure ne les réduit que modestement. Une casquette sud se dimensionne avec la hauteur du soleil à midi.</p>`,
      sections: [
        { titre: 'Fixes, mobiles, végétales', html: `<ul>
<li><strong>Fixes</strong> : casquettes, débords de toiture, balcons, brise-soleil horizontaux à lames, auvents. Sans manœuvre ni réglage, efficaces au sud en été, sans effet contre le soleil bas. Des joues ou lames verticales les complètent sur les façades sud-est et sud-ouest.</li>
<li><strong>Mobiles</strong> : volets battants ou roulants, persiennes, stores extérieurs en toile, brise-soleil orientables (BSO). Ils conviennent à toutes les orientations et suivent la saison, mais demandent une manœuvre, manuelle ou automatique, et résistent plus ou moins au vent.</li>
<li><strong>Végétales</strong> : pergola plantée, treille, arbres à feuilles caduques. L’ombre suit le calendrier thermique et l’évapotranspiration rafraîchit l’air proche ; il faut plusieurs années de croissance et un entretien.</li>
</ul>` },
        { titre: 'Extérieure ou intérieure : le facteur solaire de la baie protégée', html: `<p>Une protection intérieure arrête le rayonnement derrière le vitrage : une grande partie de l’énergie qu’elle absorbe reste dans la pièce. Une protection extérieure renvoie ou absorbe le rayonnement dehors, où l’air l’évacue. On compare les solutions par le facteur solaire total de la baie protégée, noté g<sub>tot</sub> dans NF EN ISO 52022-1.</p>
<table><thead><tr><th>Double vitrage peu émissif (g ≈ 0,60) équipé de…</th><th>g<sub>tot</sub> indicatif</th></tr></thead>
<tbody>
<tr><td>Aucune protection</td><td>≈ 0,60</td></tr>
<tr><td>Store ou rideau intérieur clair</td><td>≈ 0,35 à 0,45</td></tr>
<tr><td>Store toile extérieur</td><td>≈ 0,05 à 0,20</td></tr>
<tr><td>Volet ou BSO extérieur fermé</td><td>≈ 0,05 à 0,15</td></tr>
</tbody></table>
<div class="attention"><strong>À éviter.</strong> Compter sur un store intérieur ou un vitrage teinté pour régler une surchauffe : l’effet est faible. Oublier qu’une protection mobile non manœuvrée (occupants absents, commande peu pratique) ne protège pas : prévoir une automatisation, ou une solution fixe là où c’est possible, et vérifier la tenue au vent des stores.</div>` },
        { titre: 'Dimensionner une casquette au sud', html: `<p>À midi solaire, le soleil est plein sud et sa hauteur vaut :</p>
<div class="formule">h = 90° − φ + δ</div>
<p>φ est la latitude et δ la déclinaison : +23,45° au solstice d’été, 0° aux équinoxes, −23,45° au solstice d’hiver. Pour ombrer une hauteur H sous la casquette (de sa sous-face jusqu’à l’appui du vitrage), sa saillie horizontale doit valoir :</p>
<div class="formule">L = H / tan h</div>
<div class="exemple"><strong>Exemple à 45° de latitude.</strong> Baie de 1,50 m de haut, casquette au ras du linteau.<br>Solstice d’été : h = 90 − 45 + 23,45 = 68,45° ; tan h ≈ 2,532 ; L = 1,50 / 2,532 ≈ 0,59 m.<br>Solstice d’hiver : h = 90 − 45 − 23,45 = 21,55° ; tan h ≈ 0,395. L’ombre de cette casquette ne descend que de 0,59 × 0,395 ≈ 0,23 m : la baie reste ensoleillée sur environ 85 % de sa hauteur.<br>Mi-août (δ ≈ +14°) : h ≈ 59° et l’ombre ne descend que de 0,59 × tan 59° ≈ 0,98 m ; le bas de la baie est au soleil alors qu’il fait encore chaud. Pour tout ombrer à cette date : L = 1,50 / tan 59° ≈ 0,90 m.</div>
<p>Le choix de la date de dimensionnement est un compromis : fin avril et mi-août, la déclinaison est voisine, donc la hauteur du soleil aussi. Une casquette qui ombre bien en août ombre aussi fin avril, quand des apports seraient encore utiles. Le calendrier thermique est en retard de plusieurs semaines sur le calendrier solaire ; une protection mobile ou végétale corrige ce décalage.</p>` },
        { titre: 'Limites du calcul à midi', html: `<ul>
<li><strong>Autres heures</strong> : le matin et l’après-midi, le soleil arrive de biais. Ce qui compte est l’angle de profil, mesuré dans le plan vertical perpendiculaire à la façade. Pour une façade plein sud en été, il est plus élevé qu’à midi : la casquette protège encore en hauteur, mais l’ombre se décale sur le côté. Il faut la prolonger latéralement au-delà de la baie ou ajouter des joues.</li>
<li><strong>Est et ouest</strong> : le soleil y est bas et l’angle de profil faible ; la casquette devrait être démesurée. Solutions : protections mobiles, végétation, réduction des vitrages.</li>
<li><strong>Façades sud-est ou sud-ouest</strong> : calculer l’angle de profil heure par heure, avec un diagramme solaire ou un outil de simulation.</li>
<li><strong>Diffus et réfléchi</strong> : la casquette n’arrête que le rayonnement direct ; le diffus du ciel et le rayonnement réfléchi par un sol clair continuent d’entrer.</li>
</ul>
<div class="formule">tan(angle de profil) = tan h / cos γ</div>
<p>γ est l’écart d’azimut entre le soleil et la normale à la façade.</p>` },
      ],
      retenir: [
        `Arrêter le soleil avant le vitrage : une protection extérieure est plusieurs fois plus efficace qu’une protection intérieure.`,
        `Au sud, une casquette fixe suffit souvent : L = H / tan h, avec h = 90° − latitude + déclinaison.`,
        `Dimensionner pour la période chaude réelle (juillet-août), pas seulement pour le solstice, et prolonger la casquette sur les côtés.`,
        `À l’est et à l’ouest, le soleil est bas : protections mobiles ou végétales.`,
      ],
      sources: [
        `NF EN ISO 52022-1 — Caractéristiques solaires et lumineuses des protections solaires combinées aux vitrages, méthode simplifiée`,
        `NF EN 14501 — Fermetures et stores : confort thermique et lumineux, caractérisation des performances et classification`,
        `NF EN ISO 52010-1 — Conditions climatiques extérieures (position du soleil)`,
        `Guides pratiques de l’ADEME sur le confort d’été dans le logement`,
      ],
      questions: [
        { type: 'num', q: `Quelle est la hauteur du soleil à midi solaire au solstice d’été, à 45° de latitude nord ?`,
          reponse: 68.45, tol: 0.01, unite: '°',
          expl: `h = 90° − φ + δ = 90 − 45 + 23,45 = 68,45°. Au solstice d’hiver, avec δ = −23,45°, on obtient 21,55° ; aux équinoxes, 45°.` },
        { type: 'num', q: `À 48° de latitude nord, quelle saillie de casquette faut-il pour ombrer à midi solaire, au solstice d’été, une hauteur de 2,00 m sous la casquette ?`,
          reponse: 0.914, tol: 0.03, unite: 'm',
          expl: `h = 90 − 48 + 23,45 = 65,45°. tan 65,45° ≈ 2,189. L = 2,00 / 2,189 ≈ 0,91 m. Pour couvrir aussi la fin de l’été, la saillie doit être plus grande, car le soleil est alors plus bas.` },
        { type: 'num', q: `À 45° de latitude, une casquette de 0,60 m de saillie est posée au ras du linteau d’une baie sud. Au solstice d’hiver, à midi solaire, sur quelle hauteur son ombre descend-elle sur la baie ?`,
          reponse: 0.237, tol: 0.03, unite: 'm',
          expl: `h = 90 − 45 − 23,45 = 21,55°. Hauteur ombrée = L × tan h = 0,60 × 0,395 ≈ 0,24 m. Le reste de la baie reçoit le soleil d’hiver : c’est l’intérêt d’une casquette sud bien dimensionnée.` },
        { type: 'qcm', q: `Pour une baie orientée ouest, quelle protection est la plus efficace contre la surchauffe de fin d’après-midi ?`,
          choix: [`Un store ou un brise-soleil orientable extérieur`, `Une casquette horizontale fixe`, `Un store intérieur clair`, `Un vitrage à faible Ug`],
          bonne: 0,
          expl: `En fin d’après-midi, le soleil est bas à l’ouest : une casquette ne l’arrête pas. Un store intérieur laisse la chaleur dans la pièce, et un faible Ug ne réduit pas les apports solaires. Une protection extérieure mobile, ou une végétation dense, coupe le rayonnement avant le vitrage.` },
        { type: 'vf', q: `Une casquette dimensionnée pour ombrer toute la baie à midi le 15 août ombre aussi toute la baie, à la même heure, vers la fin avril.`,
          bonne: true,
          expl: `La déclinaison est voisine de +14° à ces deux dates : la hauteur du soleil à midi est donc la même. Or fin avril, des apports solaires peuvent encore être utiles. C’est la limite des protections fixes ; une protection mobile ou une plante à feuilles caduques suit mieux les saisons.` },
      ],
    },
    {
      id: 'confort-ete',
      niveau: 2,
      titre: `Confort d’été : inertie, ventilation nocturne, rafraîchissement passif`,
      outil: 'paroi',
      materiau: 'fibre-bois-rigide',
      bref: `<p>Le confort d’été repose sur trois leviers, dans cet ordre : limiter les apports, stocker la chaleur de la journée dans une <strong>masse intérieure</strong>, puis l’<strong>évacuer la nuit</strong> par une ventilation abondante. L’inertie par absorption, celle des masses au contact de l’air intérieur, compte plus que le déphasage de parois déjà très isolées. Les constructions bois légères demandent une attention particulière : masse intérieure ajoutée, isolants denses en toiture, protections solaires, ventilation nocturne. Les brasseurs d’air élargissent la plage de confort.</p>`,
      sections: [
        { titre: `Deux formes d’inertie`, html: `<p>Le module Bases détaille inertie, déphasage et amortissement. Pour concevoir, il faut distinguer :</p>
<ul>
<li><strong>Inertie par transmission</strong> : une paroi lourde ou un isolant dense retarde (<strong>déphasage</strong>) et atténue (<strong>amortissement</strong>) l’onde de chaleur qui la traverse. Elle compte surtout pour les toitures et parois légères exposées au soleil.</li>
<li><strong>Inertie par absorption</strong> : les masses au contact de l’air intérieur (dalle, refends, cloisons lourdes, enduits épais) absorbent les apports de la journée et freinent la montée de température. Sur un cycle journalier, seuls les premiers centimètres participent vraiment, jusqu’à une dizaine de centimètres environ dans un béton.</li>
</ul>
<p>L’aptitude d’une surface à absorber la chaleur se lit dans son effusivité :</p>
<div class="formule">b = √(λ · ρ · c)   en J/(m²·K·s<sup>½</sup>)</div>
<p>Avec les valeurs de la bibliothèque : environ 2 300 pour un béton, 1 340 pour une terre crue, 110 pour une fibre de bois rigide.</p>
<div class="exemple"><strong>Exemple.</strong> Un enduit terre de 3 cm (ρ ≈ 1 650 kg/m³, c ≈ 900 J/(kg·K)) sur 80 m² de murs intérieurs pèse 80 × 0,03 × 1 650 ≈ 3 960 kg. S’il gagne 4 K dans la journée, il stocke 3 960 × 900 × 4 ≈ 14,3 MJ, soit environ 4,0 kWh : près de quatre heures d’apports d’une baie sud de 4 m² non protégée en plein soleil (≈ 1 kW).</div>` },
        { titre: 'Ventilation nocturne et surventilation', html: `<p>La masse ne sert que si elle est déchargée chaque nuit : on ouvre largement quand l’air extérieur est plus frais que l’intérieur, on ferme le jour. Puissance évacuée par l’air :</p>
<div class="formule">P (W) ≈ 0,34 × q<sub>v</sub> (m³/h) × (θ<sub>int</sub> − θ<sub>ext</sub>)</div>
<p>0,34 Wh/(m³·K) est la capacité thermique volumique de l’air.</p>
<div class="exemple"><strong>Exemple.</strong> Maison de 250 m³ ventilée la nuit à 5 vol/h, soit 1 250 m³/h, 27 °C dedans et 21 °C dehors : P ≈ 0,34 × 1 250 × 6 ≈ 2 550 W. Sur 8 heures, environ 20 kWh évacués si la masse peut les restituer. La seule ventilation hygiénique (de l’ordre de 0,5 vol/h) n’en évacuerait qu’un dixième.</div>
<p>Il faut des ouvrants sûrs (intrusion, pluie, bruit, insectes), de préférence traversants. En ventilation mécanique : ventilateur dimensionné pour la surventilation et contournement de l’échangeur d’une double flux.</p>
<div class="attention"><strong>À éviter.</strong> Ouvrir en grand l’après-midi alors que l’air extérieur est plus chaud que l’intérieur. Compter uniquement sur la ventilation nocturne en ville dense : l’écart de température disparaît justement pendant les canicules.</div>` },
        { titre: `Brasseurs d’air et confort adaptatif`, html: `<p>Une vitesse d’air sur la peau augmente les échanges par convection et par évaporation. Un brasseur d’air de plafond, qui consomme quelques dizaines de watts, permet de supporter une température plus élevée d’environ 1 à 3 °C selon la vitesse d’air (de l’ordre de 0,5 à 1,2 m/s). Il ne refroidit pas l’air et ne sert à rien dans une pièce vide.</p>
<p>Le confort adaptatif (NF EN 16798-1, voir le module Bases) admet des températures plus élevées en bâtiment non climatisé après des jours chauds, si les occupants peuvent agir sur leur ambiance. La RE2020 s’en inspire pour l’indicateur DH.</p>` },
        { titre: 'Rendre confortable une construction bois légère', html: `<p>Une maison à ossature bois avec un isolant léger a très peu de capacité thermique intérieure : la température monte vite, et la ventilation nocturne n’a presque rien à décharger. Leviers, par ordre d’efficacité :</p>
<ol>
<li><strong>Réduire les apports</strong> : protections extérieures, peu de vitrages à l’ouest et en toiture, couverture ventilée et claire.</li>
<li><strong>Ajouter de la masse intérieure</strong> : dalle ou chape apparente (carrelage plutôt que moquette), refend ou cloisons en briques de terre crue, enduits terre épais, parements à haute densité.</li>
<li><strong>Isolants denses en toiture et en façade</strong> : fibre de bois, ouate de cellulose insufflée ; leur forte chaleur spécifique allonge le déphasage des toitures et combles aménagés.</li>
<li><strong>Ventilation nocturne</strong> traversante ou par tirage thermique.</li>
</ol>
<div class="exemple"><strong>Exemple.</strong> La diffusivité a = λ / (ρ·c) gouverne la vitesse de pénétration de la chaleur.<br>Fibre de bois rigide : 0,042 / (140 × 2 100) ≈ 1,4 × 10⁻⁷ m²/s.<br>Laine de verre : 0,032 / (28 × 1 030) ≈ 1,1 × 10⁻⁶ m²/s, environ 8 fois plus.<br>En première approximation, pour une couche épaisse, le déphasage varie comme e / √a : à épaisseur égale, il est environ √7,8 ≈ 2,8 fois plus long avec la fibre de bois. L’outil « paroi » fait le calcul complet selon NF EN ISO 13786.</div>
<div class="attention"><strong>À éviter.</strong> Croire qu’un isolant dense dans les murs suffit. Placé derrière le parement et le vide technique, il allonge le déphasage de la paroi mais n’apporte presque pas d’inertie par absorption : sa faible effusivité et sa position l’en empêchent. La masse doit être au contact de l’air de la pièce.</div>` },
      ],
      retenir: [
        `Ordre des leviers : limiter les apports, stocker dans une masse intérieure, évacuer la nuit.`,
        `Inertie par absorption : masse au contact de l’air intérieur. Inertie par transmission : déphasage et amortissement des parois.`,
        `La ventilation nocturne demande plusieurs volumes par heure et des nuits fraîches ; la ventilation hygiénique ne suffit pas.`,
        `En ossature bois : masse intérieure ajoutée, isolants denses en toiture, protections extérieures ; un brasseur d’air prolonge le confort.`,
      ],
      sources: [
        `NF EN ISO 13786 — Performance thermique des composants de bâtiment : caractéristiques thermiques dynamiques`,
        `NF EN 16798-1 — Performance énergétique des bâtiments : paramètres d’ambiance intérieure`,
        `NF EN ISO 52016-1 — Besoins d’énergie et températures intérieures, méthode de calcul horaire`,
        `NF DTU 31.2 — Construction de maisons et bâtiments à ossature en bois`,
        `Guides pratiques de l’ADEME sur le confort d’été dans le logement`,
      ],
      questions: [
        { type: 'num', q: `Une maison de 300 m³ est ventilée la nuit à 4 vol/h. L’air intérieur est à 26 °C, l’air extérieur à 21 °C. Quelle puissance la ventilation évacue-t-elle ?`,
          reponse: 2040, tol: 0.03, unite: 'W',
          expl: `qv = 4 × 300 = 1 200 m³/h. P ≈ 0,34 × 1 200 × (26 − 21) = 0,34 × 1 200 × 5 = 2 040 W. Le résultat est proportionnel à l’écart de température : sans nuits fraîches, la ventilation nocturne perd son intérêt.` },
        { type: 'qcm', q: `Dans une maison à ossature bois, quel élément apporte le plus d’inertie par absorption ?`,
          choix: [`Une dalle béton apparente sur terre-plein`, `30 cm de fibre de bois souple dans les murs`, `Un panneau pare-pluie en fibre de bois rigide de 6 cm`, `Une plaque de plâtre simple sur ossature`],
          bonne: 0,
          expl: `L’inertie par absorption vient d’une masse lourde au contact de l’air intérieur. La dalle apparente stocke la chaleur de la journée. Les isolants, même denses, sont légers et cachés derrière le parement ; une plaque de plâtre simple a peu de masse.` },
        { type: 'vf', q: `Dans une maison à ossature bois, remplacer la laine minérale des murs par de la fibre de bois suffit à garantir le confort d’été.`,
          bonne: false,
          expl: `La fibre de bois allonge le déphasage des parois, surtout utile en toiture. Mais le confort d’été dépend d’abord des apports par les baies, de la masse intérieure au contact de l’air et de la ventilation nocturne. Sans eux, la maison surchauffe malgré l’isolant dense.` },
        { type: 'num', q: `Un enduit terre de 2 cm (ρ = 1 650 kg/m³, c = 900 J/(kg·K)) couvre 100 m² de murs intérieurs. Quelle énergie stocke-t-il si sa température monte de 3 K dans la journée ? Réponse en kWh.`,
          reponse: 2.475, tol: 0.03, unite: 'kWh',
          expl: `Masse : 100 × 0,02 × 1 650 = 3 300 kg. Énergie : 3 300 × 900 × 3 = 8 910 000 J. En kWh : 8 910 000 / 3 600 000 ≈ 2,48 kWh. Cette chaleur est retirée de l’air de la pièce pendant la journée, puis doit être évacuée la nuit.` },
        { type: 'qcm', q: `Avec une vitesse d’air d’environ 1 m/s sur les occupants, de combien un brasseur d’air de plafond relève-t-il à peu près la température jugée confortable ?`,
          choix: [`D’environ 1 à 3 °C`, `De moins de 0,1 °C`, `D’environ 8 à 10 °C`, `Il abaisse la température de l’air de 5 °C`],
          bonne: 0,
          expl: `Le brasseur augmente les échanges de la peau par convection et par évaporation : la sensation équivaut à une température plus basse d’environ 1 à 3 °C selon la vitesse d’air. Il ne refroidit pas l’air de la pièce et n’est utile qu’en présence des occupants.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 3
    {
      id: 'ventilation-naturelle',
      niveau: 3,
      titre: 'Ventilation naturelle et rafraîchissement passif avancé',
      bref: `<p>La ventilation naturelle utilise deux moteurs gratuits : le <strong>tirage thermique</strong>, qui croît avec la différence de hauteur et de température entre entrée et sortie d’air, et le <strong>vent</strong>, qui crée des pressions différentes sur les façades. Les pressions motrices ne valent que quelques pascals : la conception des ouvertures et du chemin de l’air est décisive. Puits climatique, rafraîchissement adiabatique et géocooling complètent ces moyens, avec des puissances limitées et des exigences d’hygiène strictes.</p>`,
      sections: [
        { titre: 'Tirage thermique', html: `<p>L’air chaud est moins dense : dans un volume plus chaud que l’extérieur, l’intérieur est en surpression en partie haute et en dépression en partie basse, de part et d’autre du plan neutre. Entre deux ouvertures séparées d’une hauteur H :</p>
<div class="formule">Δp ≈ ρ · g · H · ΔT / T</div>
<p>ρ ≈ 1,2 kg/m³, g = 9,81 m/s², ΔT l’écart de température intérieur-extérieur, T la température absolue moyenne (K). Pour deux ouvertures en série :</p>
<div class="formule">q<sub>v</sub> = C<sub>d</sub> · A* · √(2 · g · H · ΔT / T)<br>avec 1 / A*² = 1 / A<sub>1</sub>² + 1 / A<sub>2</sub>²</div>
<p>C<sub>d</sub> est le coefficient de décharge (environ 0,6 pour une ouverture à arêtes vives), A<sub>1</sub> et A<sub>2</sub> les surfaces libres basse et haute. Le débit croît comme la racine carrée de H et de ΔT : doubler la hauteur ne le multiplie que par 1,4.</p>
<div class="exemple"><strong>Exemple.</strong> Maison à étage : ouvertures basse et haute de 0,5 m² chacune, H = 6 m, 26 °C dedans, 18 °C dehors, T ≈ 295 K, C<sub>d</sub> = 0,6.<br>Δp ≈ 1,2 × 9,81 × 6 × 8 / 295 ≈ 1,9 Pa.<br>A* = 0,5 / √2 ≈ 0,354 m².<br>√(2 × 9,81 × 6 × 8 / 295) ≈ √3,19 ≈ 1,79 m/s.<br>q<sub>v</sub> ≈ 0,6 × 0,354 × 1,79 ≈ 0,38 m³/s, soit environ 1 360 m³/h : 4 à 5 vol/h pour une maison de 300 m³.</div>` },
        { titre: 'Vent et ventilation traversante', html: `<p>Le vent crée une surpression sur la façade exposée et une dépression sur la façade opposée et en toiture :</p>
<div class="formule">Δp = ½ · ρ · V² · (C<sub>p,1</sub> − C<sub>p,2</sub>)   et   q<sub>v</sub> = C<sub>d</sub> · A* · V · √(C<sub>p,1</sub> − C<sub>p,2</sub>)</div>
<p>Les coefficients de pression C<sub>p</sub>, sans unité, en général positifs face au vent et négatifs sous le vent, dépendent de la forme du bâtiment et de son environnement.</p>
<div class="exemple"><strong>Exemple.</strong> Vent de 2 m/s au niveau des ouvertures, C<sub>p</sub> = +0,5 au vent et −0,3 sous le vent, deux fenêtres de 0,6 m² de surface libre, C<sub>d</sub> = 0,6. A* = 0,6 / √2 ≈ 0,424 m² ; q<sub>v</sub> ≈ 0,6 × 0,424 × 2 × √0,8 ≈ 0,46 m³/s, environ 1 640 m³/h.</div>
<p>Repères de conception courants : une ventilation par une seule façade reste efficace jusqu’à une profondeur d’environ 2 à 2,5 fois la hauteur sous plafond, une ventilation traversante jusqu’à environ 5 fois. Le chemin de l’air doit rester ouvert : portes, impostes, grilles de transfert.</p>
<div class="attention"><strong>À éviter.</strong> Dimensionner sur le vent des stations météo : mesuré à 10 m en terrain dégagé, il est nettement plus faible au niveau des fenêtres en site urbain ou abrité. Pendant les canicules, les nuits sont souvent calmes : le tirage thermique doit pouvoir prendre le relais.</div>` },
        { titre: 'Puits climatique (canadien, provençal)', html: `<p>L’air neuf circule dans des conduits enterrés, en général entre 1,5 et 2,5 m de profondeur, sur plusieurs dizaines de mètres. Le sol y varie beaucoup moins que l’air, avec un retard de plusieurs semaines : l’air est préchauffé en hiver, rafraîchi en été.</p>
<div class="exemple"><strong>Exemple.</strong> 150 m³/h, air extérieur à 32 °C, sortie du puits à 22 °C : P ≈ 0,34 × 150 × 10 ≈ 510 W. Utile pour l’air neuf, mais faible devant les apports d’une maison mal protégée.</div>
<ul>
<li>En été, l’air humide se refroidit et peut condenser : pente continue vers un point de purge accessible, sans point bas.</li>
<li>Conduits lisses, étanches, adaptés à l’air neuf et nettoyables ; prise d’air surélevée, filtrée, protégée des rongeurs ; étanchéité soignée en zone à potentiel radon.</li>
<li>By-pass en mi-saison ; dimensionnement par une étude. Une variante hydraulique (boucle d’eau glycolée enterrée et batterie sur l’air neuf) évite de faire circuler l’air dans le sol.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Un puits mal posé (contre-pentes, eau stagnante, absence d’entretien) dégrade la qualité de l’air intérieur. Associé à une ventilation double flux, son gain annuel est souvent faible : l’échangeur récupère déjà l’essentiel de la chaleur en hiver.</div>` },
        { titre: 'Adiabatique, géocooling et ordres de grandeur', html: `<p>Le <strong>rafraîchissement adiabatique</strong> fait évaporer de l’eau dans l’air, qui se refroidit vers sa température humide :</p>
<div class="formule">θ<sub>sortie</sub> = θ<sub>entrée</sub> − ε · (θ<sub>entrée</sub> − θ<sub>humide</sub>)</div>
<p>ε, l’efficacité de saturation, vaut souvent 0,7 à 0,9. Air à 32 °C et 30 % d’humidité relative : température humide ≈ 20 °C, sortie ≈ 32 − 0,8 × 12 ≈ 22,4 °C. Air à 30 °C et 60 % : température humide ≈ 24 °C, sortie ≈ 25,2 °C seulement. La version directe humidifie l’air soufflé ; la version indirecte refroidit l’air extrait et transmet le froid à l’air neuf par un échangeur. Tout dispositif à eau impose une maîtrise sanitaire (légionelles, eau stagnante).</p>
<p>Le <strong>géocooling</strong> envoie l’eau d’un captage géothermique dans un plancher ou un plafond rafraîchissant sans faire tourner le compresseur de la pompe à chaleur : seules les pompes consomment, mais la puissance est limitée, et l’eau doit rester au-dessus du point de rosée de l’air. La chaleur réinjectée recharge le sol pour l’hiver.</p>
<table><thead><tr><th>Moyen</th><th>Ordre de grandeur</th><th>Limite principale</th></tr></thead>
<tbody>
<tr><td>Ventilation nocturne traversante</td><td>quelques kW pour une maison si l’écart dépasse 4 à 5 K</td><td>nuits chaudes, bruit, sécurité</td></tr>
<tr><td>Puits climatique</td><td>quelques centaines de W pour 100 à 200 m³/h</td><td>débit limité à l’air neuf, hygiène</td></tr>
<tr><td>Adiabatique direct</td><td>jusqu’à 10 K environ d’abaissement en air sec</td><td>humidité ajoutée, eau, entretien</td></tr>
<tr><td>Géocooling</td><td>quelques dizaines de W par m² d’émetteur</td><td>point de rosée, captage nécessaire</td></tr>
</tbody></table>` },
      ],
      retenir: [
        `Tirage thermique : qv = Cd·A*·√(2·g·H·ΔT/T) ; le débit croît comme la racine de la hauteur et de l’écart de température.`,
        `Les pressions motrices valent quelques pascals : grandes ouvertures et chemin de l’air dégagé sont indispensables.`,
        `La ventilation traversante reste efficace jusqu’à environ 5 fois la hauteur sous plafond ; le vent est peu fiable pendant les canicules.`,
        `Puits climatique, adiabatique et géocooling ont des puissances limitées et exigent une conception sanitaire rigoureuse.`,
      ],
      sources: [
        `NF EN 16798-7 — Méthodes de calcul des débits d’air dans les bâtiments, infiltrations comprises`,
        `CIBSE AM10 — Natural ventilation in non-domestic buildings`,
        `NF EN 1264 — Systèmes de surfaces chauffantes et rafraîchissantes à eau intégrées`,
      ],
      questions: [
        { type: 'num', q: `Deux ouvertures de 0,4 m² chacune (Cd = 0,6) sont séparées de 5 m de hauteur. Intérieur 27 °C, extérieur 21 °C, température moyenne T ≈ 297 K. Quel débit de tirage thermique obtient-on, en m³/h ?`,
          reponse: 860, tol: 0.05, unite: 'm³/h',
          expl: `A* = 0,4 / √2 ≈ 0,283 m² (deux surfaces égales en série). ΔT = 6 K. √(2 × 9,81 × 5 × 6 / 297) = √1,982 ≈ 1,408 m/s. qv = 0,6 × 0,283 × 1,408 ≈ 0,239 m³/s, soit 0,239 × 3 600 ≈ 860 m³/h.` },
        { type: 'num', q: `Un puits provençal fournit 200 m³/h d’air neuf. L’air extérieur est à 31 °C et sort du puits à 23 °C. Quelle puissance de rafraîchissement apporte-t-il ?`,
          reponse: 544, tol: 0.03, unite: 'W',
          expl: `P ≈ 0,34 × qv × Δθ = 0,34 × 200 × (31 − 23) = 0,34 × 200 × 8 = 544 W. C’est environ la moitié des apports d’une baie sud de 4 m² en plein soleil (≈ 1 kW) : le puits améliore l’air neuf mais ne suffit pas seul.` },
        { type: 'vf', q: `En été, un puits climatique peut produire de la condensation dans ses conduits ; une pente continue vers un point de purge est donc indispensable.`,
          bonne: true,
          expl: `L’air extérieur chaud et humide se refroidit au contact du sol, parfois sous son point de rosée. L’eau doit s’écouler vers un point de purge accessible : une eau stagnante favorise les moisissures et les micro-organismes.` },
        { type: 'num', q: `Un rafraîchisseur adiabatique direct d’efficacité 0,8 traite de l’air à 33 °C dont la température humide vaut 20,5 °C. Quelle est la température de l’air soufflé ?`,
          reponse: 23, tol: 0.02, unite: '°C',
          expl: `θ sortie = 33 − 0,8 × (33 − 20,5) = 33 − 0,8 × 12,5 = 33 − 10 = 23 °C. L’air sort plus frais mais plus humide ; par temps humide, l’écart avec la température humide est faible et le gain aussi.` },
        { type: 'qcm', q: `Selon les repères de conception courants, jusqu’à quelle profondeur de pièce une ventilation traversante reste-t-elle efficace ?`,
          choix: [`Environ 5 fois la hauteur sous plafond`, `Environ 1 fois la hauteur sous plafond`, `Environ 20 fois la hauteur sous plafond`, `Sans limite de profondeur`],
          bonne: 0,
          expl: `On retient environ 5 fois la hauteur sous plafond pour une ventilation traversante, et 2 à 2,5 fois pour une ventilation par une seule façade. Au-delà, le renouvellement d’air du fond de la pièce devient insuffisant.` },
      ],
    },
    {
      id: 're2020-indicateurs',
      niveau: 3,
      titre: 'RE2020 : Bbio, Cep, DH et carbone',
      bref: `<p>La RE2020 s’applique aux logements neufs depuis le 1<sup>er</sup> janvier 2022. Le <strong>Bbio</strong> mesure les besoins liés au seul bâti ; le <strong>Cep</strong> et le <strong>Cep,nr</strong> les consommations d’énergie primaire avec les systèmes ; les <strong>DH</strong> l’inconfort d’été ; l’<strong>Ic énergie</strong> et l’<strong>Ic construction</strong> les émissions de gaz à effet de serre sur 50 ans, par une analyse de cycle de vie dynamique simplifiée. La conception bioclimatique agit d’abord sur le Bbio et les DH, que les équipements ne rattrapent pas.</p>`,
      sections: [
        { titre: 'Bbio : la qualité du bâti', html: `<p>Le Bbio agrège les besoins conventionnels de chauffage, de refroidissement et d’éclairage artificiel, calculés heure par heure sur une année météo conventionnelle de la zone climatique, avec des scénarios d’occupation normalisés :</p>
<div class="formule">Bbio = 2 × (B<sub>chauffage</sub> + B<sub>refroidissement</sub>) + 5 × B<sub>éclairage</sub></div>
<p>Il s’exprime en points, sans unité. Les besoins de refroidissement sont toujours comptés, même sans climatisation. Le Bbio ne dépend que de la conception : forme et compacité, isolation, ponts thermiques, étanchéité à l’air, surface, orientation et facteur solaire des baies, protections solaires, inertie. Il doit rester sous un Bbio<sub>max</sub> modulé notamment selon la zone climatique, l’altitude et la surface.</p>` },
        { titre: `Cep et Cep,nr : l’énergie avec les systèmes`, html: `<p>Le Cep additionne les consommations conventionnelles des usages réglementés (chauffage, refroidissement, eau chaude sanitaire, éclairage, auxiliaires…), converties en énergie primaire et rapportées à la surface de référence. Le Cep,nr n’en garde que la part non renouvelable : il avantage le bois-énergie, les réseaux de chaleur renouvelables ou le solaire thermique. L’électricité est convertie avec un coefficient de 2,3.</p>
<div class="exemple"><strong>Exemple.</strong> 2 000 kWh d’électricité consommés par an correspondent à 2 000 × 2,3 = 4 600 kWh d’énergie primaire. Pour 100 m² de surface de référence, cela représente 46 kWh/(m²·an) dans le Cep.</div>` },
        { titre: `DH : l’inconfort d’été`, html: `<p>Les degrés-heures d’inconfort cumulent l’écart entre la température opérative intérieure et un seuil de confort, pour chaque heure où ce seuil est dépassé. Le calcul est fait sans climatisation, sur une météo conventionnelle qui intègre une séquence caniculaire du type de celle de 2003.</p>
<div class="formule">DH = Σ max(0 ; θ<sub>op</sub> − θ<sub>seuil</sub>) × 1 h   (°C·h)</div>
<p>En logement, le seuil vaut 26 °C la nuit ; le jour, il varie entre 26 et 28 °C selon la chaleur des jours précédents, sur le principe du confort adaptatif. Les brasseurs d’air sont pris en compte par leur effet sur la température ressentie.</p>
<p>Deux seuils encadrent le résultat : en dessous de 350 °C·h, le bâtiment est considéré comme confortable ; au-delà d’un maximum réglementaire (1 250 °C·h dans le cas général, avec des modulations selon le type de bâtiment et le climat), il n’est pas conforme. Entre les deux, une consommation de refroidissement conventionnelle pénalise le Cep, même sans climatisation installée.</p>
<div class="exemple"><strong>Exemple.</strong> Une chambre dépasse le seuil nocturne de 26 °C pendant quatre heures : 27,0 ; 27,5 ; 26,5 puis 25,8 °C. DH = 1,0 + 1,5 + 0,5 + 0 = 3,0 °C·h pour cette nuit. Sur une canicule de deux semaines, ces valeurs s’accumulent vite.</div>` },
        { titre: 'Ic énergie, Ic construction et ACV dynamique', html: `<p>L’<strong>Ic énergie</strong> exprime en kg éq. CO₂/m² les émissions dues aux consommations d’énergie sur 50 ans. L’<strong>Ic construction</strong> couvre les produits et équipements (fabrication, transport, mise en œuvre, remplacements, fin de vie) et le chantier. Les données viennent des FDES (selon NF EN 15804) et des profils environnementaux des équipements (PEP) de la base INIES ; à défaut, des valeurs par défaut pénalisantes s’appliquent.</p>
<p>Ces impacts sont calculés par une <strong>ACV dynamique simplifiée</strong> : chaque émission est pondérée selon sa date, et une tonne émise à la construction pèse plus qu’une tonne émise dans 30 ou 50 ans. Le stockage temporaire de carbone biogénique du bois et des biosourcés (voir le module Biosourcés) est ainsi valorisé. Les seuils d’Ic construction se resserrent par étapes, en 2025, 2028 et 2031.</p>` },
        { titre: 'Ce que la conception bioclimatique change', html: `<ul>
<li><strong>Bbio</strong> : compacité, orientation et répartition des baies, facteur solaire, protections, isolation, étanchéité à l’air et ponts thermiques sont ses premiers leviers. L’éclairage naturel réduit le terme d’éclairage, pondéré par 5.</li>
<li><strong>DH</strong> : protections solaires extérieures, souvent le levier le plus fort ; moins de baies à l’ouest et en toiture ; inertie intérieure ; ouvrants permettant la surventilation nocturne et la ventilation traversante ; brasseurs d’air.</li>
<li><strong>Ic construction</strong> : structures et isolants biosourcés, sobriété des surfaces et des quantités de matière, menuiseries dimensionnées au juste besoin.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Optimiser le Bbio d’hiver en agrandissant les baies sud sans protections : les DH s’envolent. À l’inverse, supprimer des vitrages pour le confort d’été dégrade l’éclairage et le Bbio. Les arbitrages se font par simulation, variante par variante. Et viser au-delà du seuil : les DH restent une convention de calcul, pas une garantie de confort réel.</div>` },
      ],
      retenir: [
        `Bbio = 2 × (chauffage + refroidissement) + 5 × éclairage, en points : il ne dépend que du bâti.`,
        `Cep et Cep,nr mesurent l’énergie primaire avec les systèmes ; l’électricité est convertie avec le coefficient 2,3.`,
        `DH : inconfort cumulé au-dessus d’un seuil de 26 à 28 °C, calculé sans climatisation sur une météo avec canicule.`,
        `Ic énergie et Ic construction, en ACV dynamique simplifiée sur 50 ans, valorisent le carbone biogénique stocké.`,
        `La conception bioclimatique agit d’abord sur le Bbio et les DH ; les équipements ne les corrigent pas.`,
      ],
      sources: [
        `Décret n° 2021-1004 du 29 juillet 2021 relatif aux exigences de performance énergétique et environnementale des constructions de bâtiments en France métropolitaine`,
        `Arrêté du 4 août 2021 relatif aux exigences de performance énergétique et environnementale des constructions de bâtiments en France métropolitaine et portant approbation de la méthode de calcul`,
        `Documents de présentation de la RE2020 (ministère chargé du logement)`,
        `NF EN 15978 — Contribution des ouvrages de construction au développement durable : évaluation de la performance environnementale des bâtiments`,
        `NF EN 15804 — Déclarations environnementales sur les produits de construction`,
        `Base INIES des données environnementales et sanitaires de référence pour le bâtiment`,
      ],
      questions: [
        { type: 'qcm', q: `Quel indicateur RE2020 traduit la qualité de conception du bâti, indépendamment des équipements ?`,
          choix: [`Bbio`, `Cep,nr`, `Ic énergie`, `Cep`],
          bonne: 0,
          expl: `Le Bbio exprime des besoins de chauffage, de refroidissement et d’éclairage avant tout système. Cep et Cep,nr intègrent les rendements des équipements, et l’Ic énergie les émissions liées à l’énergie consommée.` },
        { type: 'vf', q: `Remplacer une chaudière par une pompe à chaleur performante améliore le Bbio.`,
          bonne: false,
          expl: `Le Bbio ne dépend que du bâti : forme, enveloppe, baies, protections, inertie. Le choix du générateur agit sur le Cep, le Cep,nr et l’Ic énergie, pas sur le Bbio.` },
        { type: 'num', q: `Le seuil de confort vaut 28 °C pendant cinq heures d’après-midi. La température opérative atteint successivement 28,5 ; 29,0 ; 30,0 ; 29,5 et 27,8 °C. Combien de degrés-heures d’inconfort ces cinq heures ajoutent-elles ?`,
          reponse: 5, tol: 0.02, unite: '°C·h',
          expl: `On additionne les dépassements heure par heure : (28,5 − 28) + (29,0 − 28) + (30,0 − 28) + (29,5 − 28) + 0 = 0,5 + 1,0 + 2,0 + 1,5 + 0 = 5,0 °C·h. La dernière heure, sous le seuil, ne compte pas : il n’y a pas de compensation négative.` },
        { type: 'qcm', q: `Quel est l’effet principal de l’ACV dynamique simplifiée utilisée par la RE2020 ?`,
          choix: [`Une émission immédiate pèse plus qu’une émission future, ce qui valorise le stockage temporaire de carbone biogénique`, `Toutes les émissions pèsent pareil, quelle que soit leur date`, `Seule l’énergie consommée pendant l’exploitation est comptée`, `Les émissions de fin de vie sont doublées`],
          bonne: 0,
          expl: `Chaque émission est pondérée selon sa date sur la période d’étude de 50 ans : plus elle est tardive, moins elle pèse. Le carbone stocké dans le bois et les biosourcés, qui ne sera réémis qu’en fin de vie, est donc valorisé, et les émissions de fabrication sont pénalisées.` },
        { type: 'num', q: `Un logement consomme conventionnellement 3 000 kWh d’électricité par an pour ses usages réglementés. Combien cela représente-t-il d’énergie primaire avec le coefficient de la RE2020 ?`,
          reponse: 6900, tol: 0.02, unite: 'kWh',
          expl: `Énergie primaire = 3 000 × 2,3 = 6 900 kWh. Pour une surface de référence de 100 m², la contribution au Cep est de 69 kWh/(m²·an).` },
      ],
    },
  ],
});
