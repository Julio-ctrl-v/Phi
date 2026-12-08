/*
 * Module « Bases de la thermique » de Phi.
 * Texte original. Valeurs physiques indicatives ; exemples cohérents avec la bibliothèque de matériaux (materiaux.js).
 */
PHI.module({
  id: 'bases',
  ordre: 1,
  titre: 'Bases de la thermique',
  resume: `Les grandeurs et les calculs de base de la thermique du bâtiment : transferts de chaleur, résistance et transmission des parois, déperditions, ponts thermiques, inertie, confort, régime dynamique et bilan énergétique.`,
  aide: `Ce module pose le socle commun à tous les autres : commencer par les fiches de niveau 1 et refaire les exemples chiffrés avec l’outil paroi. Les fiches de niveau 3 préparent aux méthodes d’ingénierie (calcul dynamique, bilans réglementaires).`,
  lexique: [
    { terme: 'λ (conductivité thermique)', def: `En W/(m·K) : flux qui traverse 1 m² d’une couche de 1 m d’épaisseur pour 1 K d’écart entre ses faces. Propriété du matériau : plus elle est faible, plus le matériau isole (isolants courants : environ 0,022 à 0,050).` },
    { terme: 'R (résistance thermique)', def: `En m²·K/W. Pour une couche homogène, R = e/λ, avec e en mètres. Les résistances de couches successives s’additionnent ; plus R est grand, mieux la paroi isole.` },
    { terme: 'U (coefficient de transmission surfacique)', def: `En W/(m²·K) : flux qui traverse 1 m² de paroi pour 1 K d’écart entre les ambiances. U = 1/Rtot, résistances superficielles comprises. Plus U est petit, mieux la paroi isole.` },
    { terme: 'Rsi / Rse', def: `Résistances thermiques superficielles intérieure et extérieure, en m²·K/W : elles représentent les échanges par convection et rayonnement entre une surface et l’ambiance. Valeurs conventionnelles de la NF EN ISO 6946 : Rsi = 0,13 (flux horizontal), 0,10 (ascendant), 0,17 (descendant) ; Rse = 0,04.` },
    { terme: 'ψ (pont thermique linéique)', def: `Coefficient de transmission thermique linéique, en W/(m·K) : déperdition supplémentaire par mètre de liaison et par kelvin d’écart, due à une liaison entre parois ou au pourtour d’une menuiserie.` },
    { terme: 'χ (pont thermique ponctuel)', def: `Coefficient de transmission thermique ponctuel, en W/K : déperdition supplémentaire due à un point singulier (fixation traversante, croisement de liaisons).` },
    { terme: 'DJU', def: `Degrés-jours unifiés, en K·jour : somme, sur la saison de chauffe, des écarts journaliers entre une température de référence (18 °C en France) et la température extérieure moyenne du jour, quand celle-ci est plus basse. Mesure la rigueur d’un hiver ou d’un climat.` },
    { terme: 'Ubat', def: `Coefficient moyen de déperdition par transmission de l’enveloppe, en W/(m²·K) : déperditions par les parois, les baies et les ponts thermiques, divisées par la surface totale des parois déperditives. Utilisé notamment dans la réglementation thermique des bâtiments existants.` },
    { terme: 'ρc (capacité thermique volumique)', def: `En J/(m³·K) : énergie qu’il faut pour élever de 1 K la température de 1 m³ de matériau. Produit de la masse volumique ρ et de la chaleur massique c.` },
    { terme: 'Diffusivité thermique', def: `a = λ/(ρc), en m²/s : vitesse à laquelle une variation de température se propage dans un matériau. Une faible diffusivité ralentit l’onde de chaleur et favorise le déphasage.` },
    { terme: 'Effusivité thermique', def: `b = √(λ·ρ·c), en J/(m²·K·s½) : aptitude d’une surface à absorber ou céder rapidement de la chaleur. Forte pour le béton ou la terre crue, faible pour les isolants légers ; elle explique aussi la sensation de froid ou de chaud au toucher.` },
    { terme: 'Déphasage', def: `Retard, en heures, entre le maximum de la sollicitation extérieure et le maximum du flux transmis côté intérieur, pour une variation périodique de 24 h (NF EN ISO 13786).` },
    { terme: 'Amortissement', def: `Facteur d’amortissement f, sans unité : rapport entre l’amplitude du flux transmis en régime périodique et celle d’une paroi sans inertie de même U (f = |Y12|/U). Plus il est faible, plus la paroi atténue les variations extérieures.` },
    { terme: 'Admittance thermique', def: `Y11, en W/(m²·K) : amplitude du flux absorbé par la face intérieure d’une paroi pour une oscillation de 1 K de la température intérieure, en régime périodique de 24 h. Traduit l’inertie utile côté pièce.` },
    { terme: 'Émissivité', def: `Rapport, entre 0 et 1, entre le rayonnement infrarouge émis par une surface et celui d’un corps noir à la même température. Environ 0,9 pour la plupart des matériaux de construction, quelques centièmes pour un métal poli ou une couche faiblement émissive de vitrage.` },
    { terme: 'Température moyenne radiante', def: `Température uniforme d’une enceinte fictive qui échangerait par rayonnement la même puissance avec l’occupant que l’ambiance réelle. On l’approche par la moyenne des températures de surface pondérée par les surfaces.` },
    { terme: 'Température opérative', def: `Température qui combine l’effet de l’air et des parois sur le ressenti. Avec une vitesse d’air faible, elle est proche de la moyenne entre la température de l’air et la température moyenne radiante.` },
    { terme: 'PMV / PPD', def: `Vote moyen prévisible (de −3, froid, à +3, chaud) et pourcentage prévisible d’insatisfaits, calculés selon la NF EN ISO 7730 à partir des six paramètres du confort. Même à PMV = 0, 5 % des occupants restent insatisfaits.` },
    { terme: 'fRsi (facteur de température)', def: `Facteur de température en surface intérieure, sans unité : (θsi − θe)/(θi − θe). Plus il est proche de 1, plus la surface reste chaude, ce qui limite condensation et moisissures.` },
  ],
  fiches: [
    // =====================================================================================
    {
      id: 'transferts-chaleur',
      niveau: 1,
      titre: 'Chaleur, température et modes de transfert',
      bref: `<p>La chaleur est une énergie qui passe toujours spontanément du chaud vers le froid ; la température mesure l’état thermique d’un corps. Dans un bâtiment, la chaleur circule selon trois modes, souvent simultanés : la <strong>conduction</strong> dans la matière, la <strong>convection</strong> entre une surface et l’air en mouvement, le <strong>rayonnement</strong> infrarouge entre surfaces. On la quantifie par un flux Φ en watts et une densité de flux φ en W/m². Isoler, c’est freiner ces trois modes à la fois.</p>`,
      sections: [
        {
          titre: 'Chaleur, température, flux',
          html: `<p>La <strong>température</strong> θ se mesure en °C ou en kelvins (K) ; un écart de 1 °C vaut un écart de 1 K. La <strong>chaleur</strong> Q est une énergie, en joules (J) ou en wattheures (1 Wh = 3 600 J). Le <strong>flux</strong> Φ est une puissance (1 W = 1 J/s) ; rapporté à la surface traversée, il devient une <strong>densité de flux</strong> φ, en W/m².</p>
<div class="formule">Φ = Q / t ; φ = Φ / A</div>
<p>La <strong>chaleur sensible</strong> fait varier la température : Q = m·c·Δθ, où c est la chaleur massique en J/(kg·K). La <strong>chaleur latente</strong> est échangée lors d’un changement d’état, à température constante : Q = m·L. Évaporer 1 kg d’eau à température ambiante demande environ 2 450 kJ, près de 600 fois plus que pour le réchauffer de 1 K (4,18 kJ). L’évaporation et la condensation de l’eau pèsent donc lourd dans les bilans.</p>
<div class="exemple"><strong>Exemple.</strong> Chauffer 100 L d’eau de 15 à 55 °C : Q = 100 × 4,18 × 40 = 16 720 kJ, soit 16 720 / 3 600 ≈ 4,6 kWh. Chauffer 1 m³ d’air de 1 K : 1,2 kg × 1 005 J/(kg·K) ≈ 1 200 J, soit environ 0,34 Wh, chiffre qui sert au calcul des déperditions par renouvellement d’air.</div>`,
        },
        {
          titre: 'Conduction',
          html: `<p>La conduction transmet la chaleur de proche en proche dans la matière, sans déplacement de celle-ci. En régime permanent, à travers une couche plane (loi de Fourier) :</p>
<div class="formule">φ = λ · (θ<sub>1</sub> − θ<sub>2</sub>) / e</div>
<p>La conductivité thermique λ, en W/(m·K), caractérise le matériau. Ordres de grandeur : air immobile ≈ 0,025 ; isolants ≈ 0,022 à 0,050 ; bois résineux ≈ 0,13 ; pierre calcaire tendre ≈ 1,1 ; béton armé ≈ 2,3 ; acier ≈ 50 ; aluminium plus de 150. Un isolant fibreux ou alvéolaire emprisonne de l’air immobile dans de petites cellules : il bloque la convection et ne laisse passer qu’une faible conduction.</p>`,
        },
        {
          titre: 'Convection',
          html: `<p>La convection est un transfert entre une surface et un fluide qui se déplace. Elle est <strong>naturelle</strong> quand l’air bouge sous l’effet des différences de densité (l’air chaud monte le long d’un radiateur, l’air refroidi descend le long d’une vitre) et <strong>forcée</strong> sous l’effet du vent ou d’un ventilateur.</p>
<div class="formule">φ = h<sub>c</sub> · (θ<sub>surface</sub> − θ<sub>air</sub>)</div>
<p>h<sub>c</sub> vaut quelques W/(m²·K) à l’intérieur et augmente fortement avec le vent. Jours entre panneaux, lame d’air ouverte derrière l’isolant ou fuites d’air créent des convections parasites qui court-circuitent l’isolation.</p>`,
        },
        {
          titre: 'Rayonnement et rôle des surfaces',
          html: `<p>Toute surface émet un rayonnement infrarouge qui croît très vite avec sa température absolue (en T<sup>4</sup>, loi de Stefan-Boltzmann). Deux surfaces en vis-à-vis échangent un flux qui dépend de leurs températures et de leur <strong>émissivité</strong> ε, comprise entre 0 et 1 :</p>
<ul>
<li>plâtre, bois, brique, verre, peintures de toutes couleurs : ε ≈ 0,85 à 0,95 ;</li>
<li>métal poli, film réfléchissant, couche faiblement émissive d’un vitrage : de quelques centièmes à 0,2 environ.</li>
</ul>
<p>Vers 20 °C, le rayonnement entre surfaces courantes équivaut à un coefficient d’échange d’environ 5 W/(m²·K) : sur un mur intérieur, il assure à peu près les deux tiers des échanges superficiels. Une surface peu émissive ne réduit l’échange que si elle donne sur une lame d’air ou un vide ; plaquée contre un autre matériau, elle n’a quasiment plus d’effet.</p>
<p>Pour le rayonnement solaire, de courte longueur d’onde, c’est le <strong>facteur d’absorption</strong> qui compte, et il dépend de la couleur : une façade sombre absorbe bien plus de soleil qu’une claire, alors que les deux émettent presque autant dans l’infrarouge.</p>`,
        },
        {
          titre: 'Ordres de grandeur',
          html: `<table><thead><tr><th>Situation (écart de 20 K ; U : fiche suivante)</th><th>Densité de flux indicative</th></tr></thead><tbody>
<tr><td>Mur bien isolé, U ≈ 0,2 W/(m²·K)</td><td>≈ 4 W/m²</td></tr>
<tr><td>Mur ancien non isolé, U ≈ 2 W/(m²·K)</td><td>≈ 40 W/m²</td></tr>
<tr><td>Double vitrage récent (vitre seule), U ≈ 1,1 W/(m²·K)</td><td>≈ 22 W/m²</td></tr>
<tr><td>Simple vitrage, U ≈ 5,8 W/(m²·K)</td><td>≈ 115 W/m²</td></tr>
</tbody></table>
<p>À comparer : le soleil direct par ciel clair apporte jusqu’à environ 1 000 W/m² sur une surface qui lui fait face ; une personne assise au repos dégage environ 100 W, dont une part sous forme latente (respiration, transpiration).</p>
<div class="attention"><strong>À éviter.</strong> Confondre puissance (W) et énergie (Wh, kWh) : un radiateur de 1 000 W qui fonctionne 3 h consomme 3 kWh. Autre piège : dans la loi de Stefan-Boltzmann, les températures s’expriment en kelvins (T = θ + 273,15), alors que pour un simple écart, °C et K sont équivalents.</div>`,
        },
      ],
      retenir: [
        `Trois modes de transfert : conduction (dans la matière), convection (fluide en mouvement), rayonnement (infrarouge, sans support).`,
        `Un flux se mesure en W, une densité de flux en W/m², une énergie en J ou en Wh.`,
        `Un isolant emprisonne de l’air immobile : il supprime la convection et ne laisse qu’une faible conduction.`,
        `L’émissivité infrarouge ne dépend presque pas de la couleur ; l’absorption du soleil, si.`,
        `La chaleur latente de l’eau est très grande : évaporation et condensation pèsent dans les bilans.`,
      ],
      sources: [
        'NF EN ISO 7345 (isolation thermique, grandeurs physiques et définitions)',
        'NF EN ISO 9288 (transfert de chaleur par rayonnement, grandeurs physiques et définitions)',
        'NF EN ISO 6946 (coefficients d’échange superficiel)',
        'NF EN ISO 10456 (valeurs thermiques de calcul des matériaux)',
      ],
      questions: [
        {
          type: 'qcm',
          q: `Quel mode de transfert de chaleur se produit même dans le vide ?`,
          choix: [`Le rayonnement`, `La conduction`, `La convection naturelle`, `La convection forcée`],
          bonne: 0,
          expl: `Le rayonnement infrarouge n’a besoin d’aucun support matériel : c’est ainsi que le soleil chauffe la Terre. La conduction exige de la matière, la convection un fluide en mouvement.`,
        },
        {
          type: 'vf',
          q: `À même température, une paroi peinte en blanc émet nettement moins de rayonnement infrarouge qu’une paroi peinte en noir.`,
          bonne: false,
          expl: `Faux. Dans l’infrarouge de grande longueur d’onde, les peintures courantes ont toutes une émissivité voisine de 0,9, quelle que soit leur couleur. La couleur joue en revanche sur l’absorption du rayonnement solaire : une façade claire absorbe moins de soleil qu’une façade sombre.`,
        },
        {
          type: 'num',
          q: `Une couche de 10 cm de fibre de bois souple (λ = 0,038 W/(m·K)) a une face à 20 °C et l’autre à 0 °C. Quelle densité de flux la traverse en régime permanent ?`,
          reponse: 7.6,
          tol: 0.03,
          unite: 'W/m²',
          expl: `Loi de Fourier : φ = λ·Δθ/e, avec l’épaisseur en mètres (e = 0,10 m). φ = 0,038 × 20 / 0,10 = 7,6 W/m². Avec du béton (λ = 2,3), on obtiendrait 2,3 × 20 / 0,10 = 460 W/m², soit environ soixante fois plus.`,
        },
        {
          type: 'num',
          q: `Quelle énergie faut-il pour chauffer 150 L d’eau de 10 °C à 50 °C (c = 4,18 kJ/(kg·K)) ? Réponse en kWh.`,
          reponse: 6.97,
          tol: 0.03,
          unite: 'kWh',
          expl: `Chaleur sensible : Q = m·c·Δθ = 150 kg × 4,18 kJ/(kg·K) × 40 K = 25 080 kJ. Comme 1 kWh = 3 600 kJ : Q = 25 080 / 3 600 ≈ 6,97 kWh.`,
        },
        {
          type: 'qcm',
          q: `Pourquoi une laine ou une fibre isolante isole-t-elle ?`,
          choix: [
            `Elle emprisonne de l’air immobile dans de petites cellules, ce qui bloque la convection`,
            `Ses fibres réfléchissent la chaleur comme un miroir`,
            `Elle absorbe la chaleur et la stocke définitivement`,
            `Elle reste toujours plus froide que l’air ambiant`,
          ],
          bonne: 0,
          expl: `L’air immobile conduit très peu la chaleur (λ ≈ 0,025 W/(m·K)). Les fibres ou les alvéoles l’empêchent de circuler : la convection disparaît et il ne reste qu’une faible conduction, plus un peu de rayonnement entre fibres. Un isolant tassé, mouillé ou traversé par des fuites d’air perd une partie de son efficacité.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'lambda-r-u',
      niveau: 1,
      titre: 'Conductivité λ, résistance R et transmission U',
      outil: 'paroi',
      materiau: 'fibre-bois-souple',
      bref: `<p>La conductivité λ, en W/(m·K), caractérise un matériau. La résistance thermique R = e/λ, en m²·K/W, caractérise une couche d’épaisseur donnée. Pour une paroi, on additionne les résistances des couches et les deux résistances superficielles Rsi et Rse ; le coefficient de transmission U, en W/(m²·K), est l’inverse de ce total. Plus R est grand et U petit, mieux la paroi isole.</p>`,
      sections: [
        {
          titre: 'De λ à R',
          html: `<p>λ dépend du matériau, de sa densité, de sa température et de son humidité. On prend la valeur certifiée du produit posé (certificat ACERMI, déclaration de performance) ou, à défaut, une valeur tabulée (règles Th-Bât, NF EN ISO 10456).</p>
<div class="formule">R = e / λ (e en mètres)</div>
<div class="exemple"><strong>Exemple.</strong> 145 mm de fibre de bois souple à λ = 0,038 W/(m·K) : R = 0,145 / 0,038 ≈ 3,82 m²·K/W. La même épaisseur de bois massif (λ = 0,13) ne donne que 1,12 m²·K/W.</div>`,
        },
        {
          titre: 'Résistances superficielles',
          html: `<p>Entre une surface et l’ambiance, la chaleur passe par convection et par rayonnement. La NF EN ISO 6946 représente ces échanges par des résistances superficielles conventionnelles qui dépendent du sens du flux :</p>
<table><thead><tr><th>Sens du flux</th><th>Exemple</th><th>Rsi</th><th>Rse</th></tr></thead><tbody>
<tr><td>Horizontal (à ± 30° près)</td><td>Mur</td><td>0,13</td><td>0,04</td></tr>
<tr><td>Ascendant</td><td>Plafond, toiture</td><td>0,10</td><td>0,04</td></tr>
<tr><td>Descendant</td><td>Plancher bas</td><td>0,17</td><td>0,04</td></tr>
</tbody></table>
<p>Valeurs en m²·K/W. Un flux ascendant entretient la convection (l’air réchauffé monte), d’où un Rsi plus faible ; un flux descendant la freine. Une face qui donne sur un local non chauffé, ou sur une lame d’air fortement ventilée, est traitée comme une face intérieure : on y prend une valeur de Rsi au lieu de Rse.</p>`,
        },
        {
          titre: 'Paroi multicouche et coefficient U',
          html: `<p>Quand le flux traverse les couches l’une après l’autre, leurs résistances s’ajoutent, comme des résistances électriques en série :</p>
<div class="formule">R<sub>tot</sub> = R<sub>si</sub> + Σ e<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub> ; U = 1 / R<sub>tot</sub></div>
<p>U est le flux qui traverse 1 m² de paroi pour 1 K d’écart : à U = 0,20 W/(m²·K), une paroi perd 4 W/m² sous 20 K.</p>
<p>Si une couche n’est pas homogène (montants, chevrons), la simple addition ne suffit plus. La NF EN ISO 6946 calcule deux bornes : une <strong>limite haute</strong>, en traitant chaque zone comme un chemin indépendant (moyenne des U au prorata des surfaces), et une <strong>limite basse</strong>, en remplaçant la couche hétérogène par une couche de λ moyen. R<sub>tot</sub> est la moyenne des deux. Quand un élément métallique traverse l’isolant, cette méthode ne s’applique pas : on passe au calcul numérique de la NF EN ISO 10211.</p>`,
        },
        {
          titre: 'Lames d’air',
          html: `<p>Dans une lame d’air de plus de quelques centimètres, une convection s’installe et le rayonnement passe d’une face à l’autre. La résistance d’une lame <strong>non ventilée</strong> plafonne donc vite ; la NF EN ISO 6946 en donne les valeurs selon l’épaisseur, le sens du flux et l’émissivité des faces. Avec des faces courantes, elle ne dépasse guère 0,2 m²·K/W, soit l’équivalent de 7 à 8 mm d’isolant. Une face faiblement émissive, propre et donnant sur la lame, l’augmente nettement.</p>
<ul>
<li><strong>Lame faiblement ventilée</strong> (petites ouvertures vers l’extérieur) : la norme ne retient qu’une partie de la résistance de la lame fermée.</li>
<li><strong>Lame fortement ventilée</strong> (bardage, couverture sur liteaux) : on néglige la lame et tout ce qui se trouve à l’extérieur, et on prend une résistance superficielle égale à Rsi sur la face qui donne sur la lame.</li>
</ul>`,
        },
        {
          titre: 'Exemple : mur à ossature bois et fibre de bois',
          html: `<div class="exemple"><strong>Exemple.</strong> Mur, de l’intérieur vers l’extérieur : plaque de plâtre 13 mm (λ = 0,25), OSB 12 mm (0,13), ossature 145 mm remplie de fibre de bois souple (0,038), panneau de fibre de bois rigide 60 mm (0,042), lame d’air ventilée et bardage. Fraction de bois dans la couche d’ossature : 10 % (montants, lisses, renforts).<br>
<strong>1. Couches continues.</strong> Rsi 0,13 + plâtre 0,052 + OSB 0,092 + fibre rigide 1,429 + Rse 0,13 (face sur lame ventilée : Rse = Rsi ; lame et bardage négligés) = 1,833 m²·K/W.<br>
<strong>2. Chemin par l’isolant.</strong> 1,833 + 0,145/0,038 = 1,833 + 3,816 = 5,649 m²·K/W, soit U = 0,177 W/(m²·K).<br>
<strong>3. Chemin par le bois.</strong> 1,833 + 0,145/0,13 = 1,833 + 1,115 = 2,948 m²·K/W, soit U = 0,339 W/(m²·K).<br>
<strong>4. Limite haute.</strong> U = 0,9 × 0,177 + 0,1 × 0,339 = 0,193 W/(m²·K), soit R = 5,17 m²·K/W.<br>
<strong>5. Limite basse.</strong> λ moyen de la couche d’ossature : 0,9 × 0,038 + 0,1 × 0,13 = 0,0472 W/(m·K) ; R = 1,833 + 0,145/0,0472 = 1,833 + 3,072 = 4,905 m²·K/W.<br>
<strong>6. Résultat.</strong> R<sub>tot</sub> = (5,17 + 4,905) / 2 ≈ 5,04 m²·K/W, soit <strong>U ≈ 0,20 W/(m²·K)</strong>. Les montants dégradent U d’environ 12 % par rapport à la seule section isolée ; sans le panneau extérieur continu, la dégradation approcherait 20 %.</div>
<div class="attention"><strong>À éviter.</strong> Oublier Rsi et Rse. Laisser l’épaisseur en millimètres (145/0,038 = 3 816 au lieu de 3,82). Ajouter la résistance d’un bardage ou d’une couverture placés au-delà d’une lame ventilée. Ne calculer que la section isolée en ignorant l’ossature. Compter à sa valeur nominale un isolant comprimé ou mal jointif.</div>`,
        },
      ],
      retenir: [
        `R = e/λ, avec e en mètres ; les résistances en série s’additionnent.`,
        `U = 1/Rtot, résistances superficielles comprises : Rsi = 0,13, 0,10 ou 0,17 selon le sens du flux, Rse = 0,04.`,
        `Au-delà d’une lame d’air fortement ventilée, on ne compte plus rien et la face sur la lame prend Rse = Rsi.`,
        `Une ossature qui traverse l’isolant dégrade U : une couche isolante continue limite cet effet.`,
      ],
      sources: [
        'NF EN ISO 6946 (résistance et coefficient de transmission thermiques des composants)',
        'NF EN ISO 10456 (valeurs thermiques de calcul des matériaux)',
        'NF EN ISO 10211 (calculs numériques détaillés)',
        'Règles Th-Bât (CSTB), fascicules Matériaux et Parois opaques',
        'Certification ACERMI des isolants',
      ],
      questions: [
        {
          type: 'num',
          q: `Quelle est la résistance thermique de 200 mm d’ouate de cellulose à λ = 0,040 W/(m·K) ?`,
          reponse: 5.0,
          tol: 0.02,
          unite: 'm²·K/W',
          expl: `R = e/λ avec e en mètres : 0,200 / 0,040 = 5,0 m²·K/W. Pour la même résistance en bois massif (λ = 0,13), il faudrait 0,13 × 5,0 = 0,65 m d’épaisseur.`,
        },
        {
          type: 'num',
          q: `Mur en béton de 20 cm (λ = 2,3) isolé par l’extérieur avec 140 mm de fibre de bois rigide (λ = 0,042) sous 15 mm d’enduit chaux (λ = 0,8). Rsi = 0,13 et Rse = 0,04 m²·K/W. Quel est son coefficient U ?`,
          reponse: 0.277,
          tol: 0.03,
          unite: 'W/(m²·K)',
          expl: `Résistances : Rsi = 0,13 ; béton 0,20/2,3 = 0,087 ; fibre de bois 0,14/0,042 = 3,333 ; enduit 0,015/0,8 = 0,019 ; Rse = 0,04. Total : 3,609 m²·K/W. U = 1/3,609 ≈ 0,277 W/(m²·K). L’isolant porte plus de 92 % de la résistance : le béton et l’enduit comptent très peu.`,
        },
        {
          type: 'qcm',
          q: `Quelle résistance superficielle intérieure retient-on pour un plancher bas, où le flux de chaleur est descendant ?`,
          choix: [`0,17 m²·K/W`, `0,13 m²·K/W`, `0,10 m²·K/W`, `0,04 m²·K/W`],
          bonne: 0,
          expl: `Flux descendant : Rsi = 0,17 m²·K/W (NF EN ISO 6946). L’air refroidi au contact du plancher reste au sol : la convection est faible et la résistance plus grande. 0,13 correspond au flux horizontal, 0,10 au flux ascendant et 0,04 à Rse.`,
        },
        {
          type: 'vf',
          q: `Une lame d’air non ventilée de 10 cm isole presque autant que 10 cm de laine minérale.`,
          bonne: false,
          expl: `Faux. Au-delà de quelques centimètres, la convection s’installe dans la lame et le rayonnement passe d’une face à l’autre : sa résistance plafonne vers 0,2 m²·K/W avec des faces courantes. 10 cm de laine à λ = 0,035 donnent 0,10/0,035 ≈ 2,9 m²·K/W, soit plus de dix fois plus.`,
        },
        {
          type: 'qcm',
          q: `Un mur est revêtu d’un bardage posé sur une lame d’air fortement ventilée. Comment traite-t-on le bardage dans le calcul de U ?`,
          choix: [
            `On néglige la lame et le bardage, et on prend Rse = Rsi sur la face qui donne sur la lame`,
            `On ajoute la résistance du bardage et celle de la lame d’air`,
            `On ajoute la résistance du bardage mais pas celle de la lame`,
            `On prend Rse = 0, puisque la lame est ventilée`,
          ],
          bonne: 0,
          expl: `La lame communique largement avec l’extérieur : son air est à la température extérieure, mais abrité du vent. On ne compte ni la lame ni le bardage, et la face qui donne sur la lame reçoit une résistance superficielle d’air calme, égale à Rsi : 0,13 m²·K/W pour un mur.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'deperditions',
      niveau: 1,
      titre: 'Les déperditions d’un bâtiment',
      bref: `<p>Un bâtiment chauffé perd de la chaleur de deux façons : par <strong>transmission</strong> à travers les parois, les baies et les ponts thermiques, et par <strong>renouvellement d’air</strong> (ventilation et infiltrations). On les résume par un coefficient de déperdition H, en W/K. Multiplié par l’écart de température de base, il donne la <strong>puissance</strong> à installer ; multiplié par les degrés-jours, il donne une estimation de l’<strong>énergie</strong> de la saison.</p>`,
      sections: [
        {
          titre: 'Déperditions par transmission',
          html: `<div class="formule">Φ = U · A · Δθ</div>
<p>pour une paroi de surface A (m²) et de coefficient U, sous un écart Δθ entre intérieur et extérieur. À l’échelle du bâtiment, on additionne les parois, les liaisons (ponts thermiques linéiques ψ sur leur longueur L) et les points singuliers (χ) :</p>
<div class="formule">H<sub>T</sub> = Σ U·A + Σ ψ·L + Σ χ (en W/K)</div>
<p>Une paroi qui donne sur un local non chauffé (garage, comble perdu, cellier) perd moins, car ce local est plus chaud que l’extérieur : on applique un coefficient de réduction b compris entre 0 et 1. Les planchers sur terre-plein ou sur vide sanitaire relèvent d’un calcul spécifique de l’échange avec le sol (NF EN ISO 13370). Divisé par la surface totale des parois déperditives, H<sub>T</sub> donne le coefficient moyen U<sub>bat</sub>.</p>`,
        },
        {
          titre: 'Déperditions par renouvellement d’air',
          html: `<p>L’air neuf qui entre doit être porté à la température intérieure. La capacité thermique de l’air vaut environ 0,34 Wh/(m³·K) (1,2 kg/m³ × 1 005 J/(kg·K) / 3 600), d’où :</p>
<div class="formule">H<sub>V</sub> = 0,34 · q<sub>v</sub> (q<sub>v</sub> en m³/h, H<sub>V</sub> en W/K)</div>
<p>q<sub>v</sub> regroupe le débit de ventilation et les infiltrations par les défauts d’étanchéité. Avec une ventilation double flux, l’échangeur récupère une partie de la chaleur de l’air extrait : on multiplie le débit ventilé par (1 − η), η étant l’efficacité réelle de l’échangeur. Les infiltrations, elles, ne passent pas par l’échangeur. Le taux de renouvellement n = q<sub>v</sub>/V s’exprime en volumes par heure.</p>`,
        },
        {
          titre: 'Puissance et énergie',
          html: `<p>La <strong>puissance</strong> de chauffage se dimensionne pour la température extérieure de base, valeur froide de référence fixée selon le lieu et l’altitude : de l’ordre de −5 à −10 °C sur une grande partie de la France, plus douce sur les littoraux, plus basse dans l’Est et en montagne. La méthode complète (NF EN 12831-1) ajoute notamment une éventuelle surpuissance de relance.</p>
<div class="formule">Φ<sub>base</sub> = (H<sub>T</sub> + H<sub>V</sub>) · (θ<sub>i</sub> − θ<sub>e,base</sub>)</div>
<p>L’<strong>énergie</strong> d’une saison dépend de la rigueur de tout l’hiver. Les <strong>degrés-jours unifiés</strong> (DJU) cumulent, jour après jour, l’écart entre 18 °C et la température extérieure moyenne quand celle-ci est plus basse. Ordres de grandeur en base 18 : environ 1 500 sur le pourtour méditerranéen, 2 000 à 2 500 sur une grande partie du pays, 3 000 et plus dans l’Est et en altitude, avec une tendance à la baisse liée au réchauffement.</p>
<div class="formule">Q (kWh) ≈ H · DJU · 24 / 1 000</div>
<p>La base 18 °C suppose que les apports internes et solaires couvrent les derniers degrés jusqu’à la consigne. Pour un bâtiment très isolé, la température extérieure en dessous de laquelle il faut chauffer est plus basse : cette méthode surestime alors le besoin. Le bilan avec apports est traité dans la fiche « Bilan énergétique et méthodes de calcul ».</p>`,
        },
        {
          titre: 'Exemple chiffré',
          html: `<div class="exemple"><strong>Exemple.</strong> Maison de 100 m² habitables, volume chauffé 250 m³.<br>
Murs 120 m² × 0,20 = 24 W/K ; toiture 100 m² × 0,12 = 12 W/K ; plancher bas 100 m² × 0,20 (U équivalent, sol compris) = 20 W/K ; fenêtres 20 m² × 1,3 = 26 W/K ; ponts thermiques 80 m × 0,15 = 12 W/K. <strong>H<sub>T</sub> = 94 W/K.</strong><br>
Ventilation simple flux et infiltrations : q<sub>v</sub> = 100 m³/h (n = 0,4 vol/h), soit H<sub>V</sub> = 0,34 × 100 = <strong>34 W/K</strong>.<br>
<strong>H = 128 W/K.</strong><br>
Puissance pour θ<sub>i</sub> = 19 °C et θ<sub>e,base</sub> = −7 °C : 128 × 26 = 3 328 W, soit environ 3,3 kW.<br>
Énergie avec 2 200 DJU : 128 × 2 200 × 24 / 1 000 ≈ 6 760 kWh par an.<br>
Variante double flux (η = 0,8 sur 90 m³/h, plus 10 m³/h d’infiltrations) : H<sub>V</sub> = 0,34 × (90 × 0,2 + 10) ≈ 9,5 W/K, et H ≈ 103,5 W/K, soit environ 19 % de déperditions en moins (hors électricité des ventilateurs). On remarque aussi que les fenêtres, avec 20 m² seulement, pèsent plus que les 120 m² de murs.</div>
<div class="attention"><strong>À éviter.</strong> Dimensionner un générateur avec les DJU, ou estimer une consommation annuelle avec la température de base : puissance (W) et énergie (kWh) relèvent de deux calculs différents. Autres erreurs : oublier les infiltrations ; prendre la surface habitable au lieu des surfaces de parois ; mélanger des DJU de bases différentes ; compter les apports à la fois dans la base 18 °C et dans un bilan détaillé.</div>`,
        },
      ],
      retenir: [
        `Φ = U·A·Δθ pour une paroi ; H = HT + HV pour le bâtiment, en W/K.`,
        `Renouvellement d’air : HV = 0,34 × qv, avec qv en m³/h.`,
        `Puissance : H × (θi − θe,base). Énergie : H × DJU × 24 / 1 000, en kWh.`,
        `Les DJU en base 18 °C intègrent grossièrement les apports : ils surestiment le besoin d’un bâtiment très isolé.`,
      ],
      sources: [
        'NF EN ISO 13789 (coefficients de déperdition par transmission et par renouvellement d’air)',
        'NF EN ISO 13370 (transferts thermiques par le sol)',
        'NF EN 12831-1 (calcul de la charge thermique de conception)',
        'Règles Th-Bât (CSTB)',
        'Données climatiques et degrés-jours de Météo-France',
      ],
      questions: [
        {
          type: 'num',
          q: `Une baie de 15 m² a un coefficient Uw = 1,4 W/(m²·K). Quelle puissance perd-elle quand il fait 20 °C dedans et −5 °C dehors ?`,
          reponse: 525,
          tol: 0.02,
          unite: 'W',
          expl: `Φ = U·A·Δθ = 1,4 × 15 × (20 − (−5)) = 1,4 × 15 × 25 = 525 W. Attention au signe : l’écart entre 20 °C et −5 °C vaut 25 K, pas 15 K.`,
        },
        {
          type: 'num',
          q: `Un logement est ventilé à 120 m³/h, infiltrations comprises. Quel est son coefficient de déperdition par renouvellement d’air HV ?`,
          reponse: 40.8,
          tol: 0.02,
          unite: 'W/K',
          expl: `HV = 0,34 × qv = 0,34 × 120 = 40,8 W/K. Le coefficient 0,34 Wh/(m³·K) est la capacité thermique volumique de l’air (≈ 1,2 kg/m³ × 1 005 J/(kg·K), divisé par 3 600 pour passer en Wh). Sous 25 K d’écart, cela représente 40,8 × 25 ≈ 1 000 W.`,
        },
        {
          type: 'num',
          q: `Un bâtiment a un coefficient de déperdition total H = 150 W/K. Estimer son besoin de chauffage annuel avec 2 400 DJU (base 18 °C).`,
          reponse: 8640,
          tol: 0.02,
          unite: 'kWh',
          expl: `Q = H × DJU × 24 / 1 000 = 150 × 2 400 × 24 / 1 000 = 8 640 kWh. Le facteur 24 convertit les degrés-jours en degrés-heures, la division par 1 000 passe des Wh aux kWh. Ce n’est qu’une estimation : pour un bâtiment très isolé, la base 18 °C surestime le besoin.`,
        },
        {
          type: 'qcm',
          q: `Quelle est l’unité des degrés-jours unifiés ?`,
          choix: [`K·jour`, `kWh/m²`, `W/K`, `°C/jour`],
          bonne: 0,
          expl: `Les DJU sont une somme d’écarts de température (K) sur un nombre de jours : ils s’expriment en kelvins·jours (ou degrés·jours). Multipliés par un coefficient de déperdition en W/K et par 24 h/jour, ils donnent une énergie en Wh.`,
        },
        {
          type: 'vf',
          q: `La puissance d’un générateur de chauffage se dimensionne à partir des degrés-jours unifiés du lieu.`,
          bonne: false,
          expl: `Faux. Les DJU servent à estimer l’énergie d’une saison. La puissance se calcule pour la condition froide de référence : H × (θi − θe,base), avec la température extérieure de base du lieu (méthode de la NF EN 12831-1).`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'ponts-thermiques',
      niveau: 2,
      titre: 'Ponts thermiques',
      bref: `<p>Un pont thermique est une zone où l’isolation est interrompue, amincie ou traversée par un matériau plus conducteur : liaisons entre parois, pourtour des menuiseries, balcons, fixations. Il se caractérise par un coefficient linéique ψ en W/(m·K) ou ponctuel χ en W/K. Ses effets : des déperditions supplémentaires, une surface intérieure plus froide, un risque de condensation et de moisissures. L’isolation par l’extérieur supprime la plupart des ponts thermiques de liaison.</p>`,
      sections: [
        {
          titre: 'ψ et χ : principe et calcul',
          html: `<p>U suppose un flux perpendiculaire et uniforme. Aux liaisons, le flux devient bi- ou tridimensionnel et se concentre là où la résistance est la plus faible. On complète donc le calcul :</p>
<div class="formule">H<sub>T</sub> = Σ U·A + Σ ψ·L + Σ χ</div>
<p><strong>ψ</strong>, en W/(m·K), est la déperdition supplémentaire par mètre de liaison ; <strong>χ</strong>, en W/K, celle d’un point singulier (fixation traversante, croisement). Les valeurs viennent d’un calcul numérique 2D ou 3D (NF EN ISO 10211), de catalogues (règles Th-Bât, fascicule Ponts thermiques) ou de valeurs par défaut (NF EN ISO 14683). Un ψ n’a de sens qu’avec la convention de dimensions utilisée pour les surfaces A (dimensions intérieures dans les règles Th-Bât) : en dimensions extérieures, certains ψ d’angle deviennent négatifs.</p>`,
        },
        {
          titre: 'Liaisons courantes, ITE et ITI',
          html: `<table><thead><tr><th>Liaison</th><th>Isolation par l’intérieur (ITI)</th><th>Isolation par l’extérieur (ITE)</th></tr></thead><tbody>
<tr><td>Plancher intermédiaire béton / façade</td><td>Fort : la dalle coupe l’isolant</td><td>Faible : l’isolant passe devant la dalle</td></tr>
<tr><td>Refend béton / façade</td><td>Moyen à fort</td><td>Faible</td></tr>
<tr><td>Balcon béton coulé avec la dalle</td><td>Fort</td><td>Fort : principal défaut restant</td></tr>
<tr><td>Menuiserie / mur</td><td>Moyen à faible selon la position de la fenêtre et le retour d’isolant en tableau</td><td>Moyen à faible, idem</td></tr>
<tr><td>Plancher bas / mur</td><td>Moyen à fort</td><td>Moyen, à traiter par un retour d’isolant en soubassement</td></tr>
</tbody></table>
<p>Ordres de grandeur indicatifs : « fort » ≈ 0,5 à 1 W/(m·K), « moyen » ≈ 0,2 à 0,4, « faible » moins de 0,1. Les vraies valeurs dépendent du détail : se reporter aux catalogues ou au calcul.</p>
<p>En ITI, on réduit les liaisons plancher et refend par des <strong>rupteurs de ponts thermiques</strong> (éléments isolants porteurs insérés entre dalle et façade) ou des retours d’isolant ; les balcons, par des rupteurs armés ou une structure rapportée indépendante. La réglementation (RT 2012 puis RE2020) plafonne le ψ moyen de la liaison plancher intermédiaire / façade ainsi qu’un ratio global de ponts thermiques : se reporter aux textes en vigueur.</p>`,
        },
        {
          titre: 'Conséquences : déperditions et condensation',
          html: `<p>Outre les déperditions, un pont thermique refroidit localement la surface intérieure. On le mesure par le <strong>facteur de température</strong> :</p>
<div class="formule">f<sub>Rsi</sub> = (θ<sub>si</sub> − θ<sub>e</sub>) / (θ<sub>i</sub> − θ<sub>e</sub>)</div>
<p>f<sub>Rsi</sub> = 1 correspond à une surface à la température intérieure, 0 à une surface à la température extérieure ; pour une paroi courante, f<sub>Rsi</sub> = 1 − U·R<sub>si</sub>. La NF EN ISO 13788 fixe la démarche : à partir du climat et de l’humidité intérieure, on calcule un f<sub>Rsi</sub> minimal pour que l’humidité relative en surface reste sous le seuil de risque de moisissure (environ 80 %). La vérification utilise une résistance superficielle intérieure majorée, qui représente les angles et le mobilier. L’air humide et le point de rosée sont développés dans le module Hygrothermie.</p>
<div class="exemple"><strong>Exemple.</strong> Liaison avec f<sub>Rsi</sub> = 0,70, intérieur à 20 °C et 50 % d’humidité relative. Par 0 °C dehors : θ<sub>si</sub> = 0 + 0,70 × 20 = 14 °C. Par −5 °C : θ<sub>si</sub> = −5 + 0,70 × 25 = 12,5 °C. Or cet air atteint 80 % d’humidité relative au contact d’une surface à environ 12,6 °C (son point de rosée est d’environ 9,3 °C) : par grand froid, l’angle devient propice aux moisissures. Une paroi courante à U = 0,20 W/(m²·K) a, elle, f<sub>Rsi</sub> ≈ 1 − 0,20 × 0,13 ≈ 0,97.</div>`,
        },
        {
          titre: 'Ossatures bois : le cas des montants',
          html: `<p>Dans un mur à ossature, chaque montant traverse l’isolant. Le bois résineux (λ ≈ 0,13) conduit environ trois fois plus que la fibre de bois ou la ouate (λ ≈ 0,038 à 0,040). Avec les lisses, linteaux et renforts, le bois occupe souvent 10 à 20 % de la surface du mur. Ces ponts thermiques répartis s’intègrent au calcul de U (fiche « Conductivité λ, résistance R et transmission U ») et le dégradent souvent de 10 à 20 %.</p>
<p>Parades : isolant continu extérieur (fibre de bois rigide) ou intérieur (doublage sur tasseaux croisés), montants en I à âme mince, double ossature décalée, suppression des montants doublés inutiles. Les liaisons propres à l’ossature bois (angles, planchers bois) sont en général faibles ; les points à surveiller sont la lisse basse sur soubassement béton, les appuis de menuiseries et les pièces métalliques (sabots, équerres, poutres acier).</p>`,
        },
        {
          titre: 'Exemple : le poids de la liaison plancher',
          html: `<div class="exemple"><strong>Exemple.</strong> Maison à étage, murs de 200 m² à U = 0,22 W/(m²·K) : 44 W/K. Liaison plancher intermédiaire béton / façade sur 40 m de périmètre (valeurs de ψ indicatives) :<br>
– ITI sans traitement, ψ ≈ 0,7 : 40 × 0,7 = 28 W/K, soit 64 % des déperditions des murs ;<br>
– ITI avec rupteurs, ψ ≈ 0,3 : 12 W/K ;<br>
– ITE, ψ ≈ 0,1 : 4 W/K.<br>
Sous 20 K d’écart, la différence entre le premier et le dernier cas vaut (28 − 4) × 20 = 480 W.</div>
<div class="attention"><strong>À éviter.</strong> Négliger les ponts thermiques dans un bâtiment très isolé, où leur part relative grandit. Reprendre un ψ de catalogue sans vérifier le détail et la convention de dimensions. Poser un rupteur sans continuité avec l’isolant. En rénovation par l’intérieur, oublier que les liaisons restent froides : risque en angle, derrière les meubles, en about de solive encastrée (module Hygrothermie, bâti ancien).</div>`,
        },
      ],
      retenir: [
        `HT = ΣU·A + Σψ·L + Σχ, avec ψ en W/(m·K) et χ en W/K.`,
        `L’ITE traite naturellement planchers et refends ; l’ITI demande des rupteurs ou des retours d’isolant.`,
        `Un pont thermique refroidit la surface intérieure : fRsi = (θsi − θe)/(θi − θe), à comparer au minimum issu de la NF EN ISO 13788.`,
        `En ossature bois, les montants dégradent U ; une couche d’isolant continue les recouvre.`,
      ],
      sources: [
        'NF EN ISO 10211 (ponts thermiques, calculs détaillés)',
        'NF EN ISO 14683 (ponts thermiques linéiques, méthodes simplifiées et valeurs par défaut)',
        'NF EN ISO 13788 (température superficielle intérieure permettant d’éviter l’humidité critique)',
        'Règles Th-Bât (CSTB), fascicule Ponts thermiques',
        'NF DTU 31.2 (maisons et bâtiments à ossature bois)',
      ],
      questions: [
        {
          type: 'num',
          q: `Un balcon en béton crée une liaison de 12 m de long avec ψ = 0,8 W/(m·K). Quelle puissance supplémentaire perd-on sous un écart de 25 K ?`,
          reponse: 240,
          tol: 0.02,
          unite: 'W',
          expl: `Φ = ψ × L × Δθ = 0,8 × 12 × 25 = 240 W. C’est autant que 48 m² de mur à U = 0,20 W/(m²·K) sous le même écart (0,20 × 48 × 25 = 240 W).`,
        },
        {
          type: 'num',
          q: `Par −5 °C dehors et 20 °C dedans, on mesure 13 °C sur la surface intérieure d’un angle. Quel est son facteur de température fRsi ?`,
          reponse: 0.72,
          tol: 0.02,
          unite: 'sans unité',
          expl: `fRsi = (θsi − θe)/(θi − θe) = (13 − (−5)) / (20 − (−5)) = 18 / 25 = 0,72. Avec un air intérieur à 20 °C et 50 % d’humidité, une surface à 13 °C est proche de 80 % d’humidité relative : on est à la limite du risque de moisissure.`,
        },
        {
          type: 'qcm',
          q: `Quelle est l’unité du coefficient χ d’un pont thermique ponctuel ?`,
          choix: [`W/K`, `W/(m·K)`, `W/(m²·K)`, `m²·K/W`],
          bonne: 0,
          expl: `χ est une déperdition par kelvin pour un point : W/K. ψ, linéique, est en W/(m·K) et se multiplie par une longueur ; U, surfacique, est en W/(m²·K) et se multiplie par une surface.`,
        },
        {
          type: 'vf',
          q: `Dans un immeuble à planchers béton, l’isolation par l’extérieur traite la plupart des ponts thermiques de liaison plancher / façade et refend / façade.`,
          bonne: true,
          expl: `Vrai. L’isolant passe devant les nez de dalle et les refends sans interruption : ces liaisons deviennent faibles. Restent à traiter les balcons coulés avec la dalle, le pourtour des menuiseries, les pieds de façade et les acrotères.`,
        },
        {
          type: 'qcm',
          q: `Dans un mur à ossature bois, quelle disposition réduit le plus l’effet des montants sur le coefficient U ?`,
          choix: [
            `Une couche d’isolant continue qui recouvre l’ossature, côté extérieur ou intérieur`,
            `Un isolant plus dense entre les montants`,
            `Un entraxe de montants plus serré`,
            `Un pare-vapeur côté intérieur`,
          ],
          bonne: 0,
          expl: `Une couche continue recouvre les montants : la chaleur qui passe par le bois doit aussi traverser cet isolant. Un entraxe plus serré ajoute du bois et aggrave le pont thermique ; un pare-vapeur n’a pas d’effet thermique notable ; un isolant plus dense entre montants ne supprime pas le chemin par le bois.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'inertie-dephasage',
      niveau: 2,
      titre: 'Inertie : capacité, diffusivité, effusivité, déphasage',
      outil: 'paroi',
      materiau: 'fibre-bois-rigide',
      bref: `<p>L’inertie thermique est l’aptitude à stocker de la chaleur puis à la restituer avec retard. Trois grandeurs la décrivent : la capacité thermique volumique ρc (combien on stocke), la diffusivité a = λ/(ρc) (à quelle vitesse la chaleur progresse) et l’effusivité b = √(λρc) (à quelle vitesse une surface absorbe). Soumise à une variation journalière, une paroi retarde le pic de chaleur (déphasage) et en réduit l’amplitude (amortissement). Pour le confort d’été, la masse accessible côté intérieur compte souvent davantage que le déphasage de l’isolant.</p>`,
      sections: [
        {
          titre: 'Stocker : capacité thermique volumique',
          html: `<div class="formule">ρc = ρ × c, en J/(m³·K)</div>
<p>Ordres de grandeur : air ≈ 1 200 ; laines minérales légères ≈ 30 000 à 50 000 ; fibre de bois souple ≈ 100 000 ; fibre de bois rigide ≈ 300 000 ; bois massif ≈ 800 000 ; plâtre ≈ 900 000 ; terre crue ≈ 1 800 000 ; béton ≈ 2 300 000 ; eau ≈ 4 180 000. La chaleur massique élevée du bois et des fibres végétales (environ 2 000 J/(kg·K), contre 1 000 pour les matériaux minéraux) compense en partie leur faible masse volumique.</p>`,
        },
        {
          titre: 'Propager et absorber : diffusivité et effusivité',
          html: `<div class="formule">a = λ / (ρc) en m²/s ; b = √(λ·ρc) en J/(m²·K·s<sup>½</sup>)</div>
<p>La <strong>diffusivité</strong> mesure la vitesse de propagation d’une variation de température : faible diffusivité, onde lente. L’<strong>effusivité</strong> mesure l’aptitude d’une surface à absorber un flux sans trop s’échauffer : c’est elle qui compte pour la masse au contact de l’air intérieur, et pour la sensation de froid au toucher d’un carrelage.</p>
<table><thead><tr><th>Matériau (valeurs de calcul de la bibliothèque)</th><th>ρc (kJ/(m³·K))</th><th>a (10⁻⁷ m²/s)</th><th>b</th></tr></thead><tbody>
<tr><td>Laine de verre (λ 0,032 ; 28 kg/m³)</td><td>29</td><td>11,1</td><td>30</td></tr>
<tr><td>Fibre de bois souple (λ 0,038 ; 50 kg/m³)</td><td>105</td><td>3,6</td><td>63</td></tr>
<tr><td>Fibre de bois rigide (λ 0,042 ; 140 kg/m³)</td><td>294</td><td>1,4</td><td>111</td></tr>
<tr><td>Bois massif résineux</td><td>800</td><td>1,6</td><td>322</td></tr>
<tr><td>Terre crue</td><td>1 800</td><td>5,6</td><td>1 342</td></tr>
<tr><td>Béton armé</td><td>2 300</td><td>10</td><td>2 300</td></tr>
</tbody></table>
<p>Le béton et la laine de verre ont des diffusivités voisines : la diffusivité seule ne dit pas tout. Le béton stocke énormément mais conduit beaucoup ; la laine conduit peu mais ne stocke presque rien. La fibre de bois dense associe faible conduction et stockage notable : c’est le matériau le plus « lent » de ce tableau.</p>`,
        },
        {
          titre: 'Déphasage et amortissement d’une paroi',
          html: `<p>Soumise à une variation de température de période T = 24 h, une couche est pénétrée sur une profondeur caractéristique :</p>
<div class="formule">δ = √(a·T / π), avec T = 86 400 s</div>
<p>À chaque épaisseur δ traversée, l’amplitude de l’onde est divisée par e ≈ 2,7 et le retard augmente d’environ 3,8 h (T/2π). Pour une paroi réelle, multicouche et avec ses résistances superficielles, la NF EN ISO 13786 enchaîne des matrices de transfert couche par couche (fiche « Régime variable et simulation thermique dynamique ») et en tire :</p>
<ul>
<li>le <strong>déphasage</strong> Δt, retard entre le pic de sollicitation extérieure et le pic de flux intérieur ;</li>
<li>le <strong>facteur d’amortissement</strong> f, rapport entre le flux périodique transmis et celui d’une paroi sans inertie de même U.</li>
</ul>`,
        },
        {
          titre: 'Exemple : fibre de bois contre laine minérale à R égal',
          html: `<div class="exemple"><strong>Exemple.</strong> Paroi légère : plaque de plâtre 13 mm + isolant de R = 5 m²·K/W, avec Rsi = 0,13 et Rse = 0,04 m²·K/W. Calcul selon la méthode de la NF EN ISO 13786, valeurs de la bibliothèque, U ≈ 0,19 W/(m²·K) dans tous les cas :
<table><thead><tr><th>Isolant</th><th>Épaisseur</th><th>e/δ</th><th>Déphasage</th><th>f</th></tr></thead><tbody>
<tr><td>Laine de verre (28 kg/m³)</td><td>160 mm</td><td>0,9</td><td>≈ 1,5 h</td><td>≈ 0,97</td></tr>
<tr><td>Laine de roche (50 kg/m³)</td><td>180 mm</td><td>1,3</td><td>≈ 3 h</td><td>≈ 0,92</td></tr>
<tr><td>Fibre de bois souple (50 kg/m³)</td><td>190 mm</td><td>1,9</td><td>≈ 5 h</td><td>≈ 0,75</td></tr>
<tr><td>Fibre de bois rigide (140 kg/m³)</td><td>210 mm</td><td>3,4</td><td>≈ 11 h</td><td>≈ 0,30</td></tr>
</tbody></table>
Chiffres indicatifs, qui varient avec la densité réelle du produit, les autres couches et les conditions de surface.</div>`,
        },
        {
          titre: 'Inertie par absorption et par transmission',
          html: `<p>L’<strong>inertie par transmission</strong> concerne la chaleur qui vient de l’extérieur à travers l’enveloppe : c’est le domaine du déphasage et de l’amortissement. Elle compte surtout pour les toitures et les parois légères ensoleillées, dont la face extérieure peut dépasser 60 °C en été.</p>
<p>L’<strong>inertie par absorption</strong> concerne la chaleur produite ou entrée dans la pièce (soleil par les vitrages, occupants, appareils). Une masse à forte effusivité, en contact direct avec l’air intérieur (dalle, refend, enduit terre, cloisons lourdes), l’absorbe le jour et limite la montée en température. Elle n’est utile que si cette chaleur est évacuée la nuit (surventilation, fenêtres ouvertes) et disparaît sous un doublage isolant ou un faux plafond.</p>
<p>Dans un bâtiment bien isolé, le flux qui traverse l’enveloppe est déjà faible ; les apports par les vitrages et les apports internes dominent souvent. L’inertie par absorption est alors en général le levier principal du confort d’été, le déphasage de l’isolant venant en complément, surtout sous toiture. Les stratégies de confort d’été sont détaillées dans le module Bioclimatique.</p>
<div class="attention"><strong>À éviter.</strong> Juger une paroi sur son seul déphasage : il ne remplace ni les protections solaires ni la ventilation nocturne. Confondre déphasage et isolation : les déperditions d’hiver dépendent de U, pas du déphasage.</div>`,
        },
      ],
      retenir: [
        `ρc mesure le stockage, a = λ/(ρc) la vitesse de propagation, b = √(λρc) l’absorption par la surface.`,
        `Déphasage et amortissement d’une paroi se calculent par la méthode de la NF EN ISO 13786.`,
        `À R égal, la fibre de bois dense déphase beaucoup plus qu’une laine minérale légère.`,
        `Inertie par absorption (masse intérieure accessible) et par transmission (enveloppe) sont deux mécanismes distincts.`,
        `L’inertie n’aide que si la chaleur stockée est évacuée la nuit.`,
      ],
      sources: [
        'NF EN ISO 13786 (performance thermique des composants, caractéristiques thermiques dynamiques)',
        'NF EN ISO 10456 (valeurs thermiques de calcul des matériaux)',
        'NF EN ISO 7345 (isolation thermique, grandeurs physiques et définitions)',
      ],
      questions: [
        {
          type: 'num',
          q: `Calculer la diffusivité thermique de la fibre de bois souple de la bibliothèque : λ = 0,038 W/(m·K), ρ = 50 kg/m³, c = 2 100 J/(kg·K). Réponse en 10⁻⁷ m²/s.`,
          reponse: 3.62,
          tol: 0.03,
          unite: '10⁻⁷ m²/s',
          expl: `ρc = 50 × 2 100 = 105 000 J/(m³·K). a = λ/(ρc) = 0,038 / 105 000 ≈ 3,62 × 10⁻⁷ m²/s. Pour la laine de verre de la bibliothèque (0,032 ; 28 kg/m³ ; 1 030 J/(kg·K)) : ρc = 28 840 et a ≈ 11,1 × 10⁻⁷ m²/s, soit une onde de chaleur environ trois fois plus rapide.`,
        },
        {
          type: 'num',
          q: `Quelle est l’effusivité thermique du béton : λ = 2,3 W/(m·K), ρ = 2 300 kg/m³, c = 1 000 J/(kg·K) ?`,
          reponse: 2300,
          tol: 0.02,
          unite: 'J/(m²·K·s½)',
          expl: `b = √(λ·ρ·c) = √(2,3 × 2 300 × 1 000) = √5 290 000 = 2 300 J/(m²·K·s½). La fibre de bois souple n’atteint que √(0,038 × 105 000) ≈ 63 : une surface en béton absorbe un flux de chaleur bien plus facilement.`,
        },
        {
          type: 'qcm',
          q: `À résistance thermique égale, pourquoi un panneau de fibre de bois rigide déphase-t-il beaucoup plus qu’une laine de verre ?`,
          choix: [
            `Sa capacité thermique volumique est environ dix fois plus grande, d’où une diffusivité bien plus faible`,
            `Sa conductivité thermique est beaucoup plus faible`,
            `Il est plus étanche à la vapeur d’eau`,
            `Il réfléchit le rayonnement solaire`,
          ],
          bonne: 0,
          expl: `ρc vaut environ 294 000 J/(m³·K) pour la fibre de bois rigide (140 × 2 100) contre environ 29 000 pour la laine de verre (28 × 1 030). Sa diffusivité est donc près de huit fois plus faible (1,4 contre 11,1 × 10⁻⁷ m²/s) : l’onde de chaleur progresse lentement et s’amortit dans l’épaisseur. Sa conductivité est même un peu plus élevée.`,
        },
        {
          type: 'vf',
          q: `Un fort déphasage de l’isolant réduit les déperditions de chauffage en hiver.`,
          bonne: false,
          expl: `Faux. En hiver, l’écart entre intérieur et extérieur dure des semaines : les déperditions moyennes dépendent de U. Le déphasage retarde et atténue les variations journalières : il agit surtout sur le confort d’été.`,
        },
        {
          type: 'qcm',
          q: `Dans une maison bien isolée, quelle disposition apporte le plus d’inertie par absorption ?`,
          choix: [
            `Une dalle béton ou un mur en terre crue laissés apparents côté intérieur`,
            `Un isolant à fort déphasage en toiture`,
            `Une dalle béton recouverte d’un isolant et d’un parquet flottant`,
            `Un faux plafond suspendu sous un plancher lourd`,
          ],
          bonne: 0,
          expl: `L’inertie par absorption exige une masse à forte effusivité en contact direct avec l’air intérieur. Un isolant, un parquet flottant ou un faux plafond la masquent. Le déphasage de la toiture relève de l’inertie par transmission : utile, mais il ne stocke pas les apports produits dans la pièce.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'confort-thermique',
      niveau: 2,
      titre: 'Confort thermique',
      bref: `<p>Le confort thermique dépend de six paramètres : température de l’air, température des parois (température moyenne radiante), vitesse de l’air, humidité, activité et vêture. La <strong>température opérative</strong> combine air et parois : une paroi froide oblige à chauffer l’air davantage. La NF EN ISO 7730 évalue le confort par le PMV et le PPD ; la NF EN 16798-1 propose en outre un modèle adaptatif pour les bâtiments non climatisés en été.</p>`,
      sections: [
        {
          titre: 'Les six paramètres',
          html: `<ul>
<li><strong>Ambiance</strong> : température de l’air θ<sub>a</sub>, température moyenne radiante θ<sub>r</sub>, vitesse de l’air, humidité.</li>
<li><strong>Occupant</strong> : métabolisme, en met (1 met = 58,2 W par m² de peau, personne assise au repos) ; vêture, en clo (1 clo = 0,155 m²·K/W, tenue de ville complète ; environ 0,5 clo en tenue légère d’été).</li>
</ul>
<p>Au repos, le corps produit de l’ordre de 100 W et doit les évacuer par convection, rayonnement et évaporation. Le confort est un équilibre atteint sans effort de régulation : ni frisson, ni transpiration.</p>`,
        },
        {
          titre: 'Température opérative et effet de paroi froide',
          html: `<div class="formule">θ<sub>o</sub> ≈ (θ<sub>a</sub> + θ<sub>r</sub>) / 2 (vitesse d’air faible)</div>
<p>θ<sub>r</sub> s’approche par la moyenne des températures de surface pondérées par les surfaces (en toute rigueur, par les facteurs de forme vus depuis l’occupant). La température de surface intérieure d’une paroi se déduit de son U :</p>
<div class="formule">θ<sub>si</sub> = θ<sub>i</sub> − U · R<sub>si</sub> · (θ<sub>i</sub> − θ<sub>e</sub>)</div>
<div class="exemple"><strong>Exemple.</strong> 20 °C dedans, 0 °C dehors, R<sub>si</sub> = 0,13 m²·K/W. Mur non isolé (U = 2,0) : θ<sub>si</sub> = 20 − 2,0 × 0,13 × 20 = 14,8 °C. Mur isolé (U = 0,20) : 19,5 °C. Simple vitrage (U ≈ 5,8) : environ 5 °C. Double vitrage récent (U ≈ 1,1) : environ 17 °C. Pour obtenir θ<sub>o</sub> = 19,5 °C avec des parois en moyenne à 16 °C, il faut 23 °C d’air ; si les parois sont à 19 °C, 20 °C d’air suffisent. Isoler permet donc aussi de baisser la consigne.</div>
<p>Au-delà de la moyenne, l’<strong>asymétrie de rayonnement</strong> gêne : une grande baie froide ou un plafond chaud sont mal tolérés. Les autres causes d’inconfort local sont les courants d’air, un écart de température trop marqué entre chevilles et tête, et un sol trop froid ou trop chaud. La NF EN ISO 7730 donne des limites pour chacune selon la catégorie d’ambiance visée.</p>`,
        },
        {
          titre: 'Humidité et vitesse de l’air',
          html: `<p>Entre 30 et 70 % d’humidité relative environ, l’humidité influe peu sur la sensation thermique en ambiance tempérée. Elle compte surtout par temps chaud, parce qu’elle freine l’évaporation de la sueur, ainsi que pour la santé et la durabilité du bâti (module Hygrothermie).</p>
<p>En hiver, un mouvement d’air de quelques dixièmes de m/s sur la nuque ou les chevilles est ressenti comme un courant d’air. En été au contraire, un brasseur d’air qui crée une vitesse de l’ordre de 1 m/s autour des occupants abaisse la température ressentie de un à quelques degrés, pour une puissance électrique très faible devant celle d’un climatiseur.</p>`,
        },
        {
          titre: 'PMV et PPD (NF EN ISO 7730)',
          html: `<p>Le <strong>PMV</strong> (vote moyen prévisible) prédit, à partir des six paramètres, le vote moyen d’un grand groupe sur une échelle allant de −3 (froid) à +3 (chaud), 0 étant la neutralité. Le <strong>PPD</strong> en déduit le pourcentage prévisible d’insatisfaits :</p>
<div class="formule">PPD = 100 − 95 · exp(−0,03353 · PMV⁴ − 0,2179 · PMV²)</div>
<p>Même à PMV = 0, 5 % des occupants restent insatisfaits. La norme définit trois catégories d’ambiance : A (−0,2 &lt; PMV &lt; +0,2, PPD &lt; 6 %), B (−0,5 &lt; PMV &lt; +0,5, PPD &lt; 10 %) et C (−0,7 &lt; PMV &lt; +0,7, PPD &lt; 15 %).</p>
<div class="exemple"><strong>Exemple.</strong> PMV = +0,5 : PPD = 100 − 95 × exp(−0,03353 × 0,0625 − 0,2179 × 0,25) = 100 − 95 × exp(−0,0566) ≈ 100 − 89,8 ≈ 10 %. PMV = −1 : PPD ≈ 26 %.</div>
<p>Le modèle suppose des conditions stables et des occupants qui n’agissent pas sur leur environnement ; en été sans climatisation, il tend à surestimer l’inconfort.</p>`,
        },
        {
          titre: 'Confort adaptatif (NF EN 16798-1)',
          html: `<p>Les enquêtes de terrain montrent que, dans un bâtiment en évolution libre (sans refroidissement actif, fenêtres ouvrables), les occupants acceptent des températures d’autant plus élevées que les jours précédents ont été chauds : ils adaptent leur tenue, leur activité, l’ouverture des fenêtres et leurs attentes. Le modèle adaptatif relie la température de confort à la <strong>moyenne glissante de la température extérieure</strong> θ<sub>rm</sub>, qui pondère davantage les derniers jours :</p>
<div class="formule">θ<sub>c</sub> = 0,33 · θ<sub>rm</sub> + 18,8 °C</div>
<p>Autour de θ<sub>c</sub>, la norme définit une plage acceptable, plus ou moins large selon la catégorie visée, dans un domaine de validité limité de θ<sub>rm</sub>. Par exemple, θ<sub>rm</sub> = 20 °C donne θ<sub>c</sub> ≈ 25,4 °C. Le modèle ne s’applique ni aux bâtiments climatisés ni aux occupants privés de moyens d’action. L’indicateur d’inconfort d’été de la RE2020 est traité dans le module Bioclimatique.</p>
<div class="attention"><strong>À éviter.</strong> Régler une ambiance sur la seule température d’air, celle que mesure le thermostat, en oubliant les parois. Appliquer le PMV à un bâtiment non climatisé en été, ou le modèle adaptatif à un bâtiment climatisé. Surestimer le rôle de l’humidité en hiver : en ambiance tempérée, la température des parois pèse bien davantage.</div>`,
        },
      ],
      retenir: [
        `Six paramètres : air, parois, vitesse d’air, humidité, activité, vêture.`,
        `Température opérative ≈ moyenne de l’air et des parois : une paroi froide se paie en degrés d’air.`,
        `PMV/PPD (NF EN ISO 7730) : à PMV = 0, 5 % d’insatisfaits ; catégorie B : PPD inférieur à 10 %.`,
        `En été sans refroidissement actif, le confort adaptatif (NF EN 16798-1) remplace le PMV.`,
      ],
      sources: [
        'NF EN ISO 7730 (ergonomie des ambiances thermiques, indices PMV et PPD, inconfort local)',
        'NF EN 16798-1 (paramètres d’ambiance intérieure pour la conception et l’évaluation de la performance énergétique)',
        'NF EN ISO 7726 (instruments de mesure des grandeurs physiques)',
        'NF EN ISO 8996 (détermination du métabolisme)',
        'NF EN ISO 9920 (isolement thermique et résistance à l’évaporation des vêtements)',
      ],
      questions: [
        {
          type: 'num',
          q: `Dans une pièce, l’air est à 21 °C et la température moyenne radiante à 15 °C, avec une vitesse d’air faible. Quelle est la température opérative ?`,
          reponse: 18,
          tol: 0.02,
          unite: '°C',
          expl: `θo ≈ (θa + θr)/2 = (21 + 15)/2 = 18 °C. Malgré un air à 21 °C, l’occupant ressent environ 18 °C : c’est l’effet de paroi froide.`,
        },
        {
          type: 'num',
          q: `Mur non isolé de coefficient U = 1,8 W/(m²·K), 20 °C dedans, 0 °C dehors, Rsi = 0,13 m²·K/W. Quelle est la température de sa surface intérieure ?`,
          reponse: 15.32,
          tol: 0.02,
          unite: '°C',
          expl: `θsi = θi − U·Rsi·(θi − θe) = 20 − 1,8 × 0,13 × 20 = 20 − 4,68 = 15,32 °C. Le flux qui traverse le mur vaut 1,8 × 20 = 36 W/m² ; il crée une chute de 36 × 0,13 = 4,68 K dans la résistance superficielle intérieure. Isolé à U = 0,20, le même mur serait à 19,5 °C.`,
        },
        {
          type: 'qcm',
          q: `Quel est le pourcentage prévisible d’insatisfaits (PPD) minimal, obtenu pour PMV = 0 ?`,
          choix: [`5 %`, `0 %`, `10 %`, `1 %`],
          bonne: 0,
          expl: `La formule de la NF EN ISO 7730 donne PPD = 100 − 95 = 5 % pour PMV = 0 : à cause des différences individuelles, une même ambiance ne satisfait jamais tout le monde. 10 % correspond à PMV ≈ ±0,5, limite de la catégorie B.`,
        },
        {
          type: 'vf',
          q: `Le modèle de confort adaptatif s’applique aussi bien à un bureau climatisé qu’à une maison en évolution libre l’été.`,
          bonne: false,
          expl: `Faux. Il repose sur l’adaptation d’occupants qui peuvent ouvrir les fenêtres et ajuster leur tenue, dans un bâtiment sans refroidissement actif. Pour un bâtiment climatisé, on utilise le PMV et le PPD de la NF EN ISO 7730.`,
        },
        {
          type: 'qcm',
          q: `Un séjour a une grande baie en simple vitrage. Quel inconfort typique ressent-on en hiver, même avec un air à 21 °C ?`,
          choix: [
            `Une asymétrie de rayonnement (paroi froide), souvent avec un courant d’air descendant le long de la vitre`,
            `Une humidité relative trop faible`,
            `Un gradient inversé, plus chaud aux pieds qu’à la tête`,
            `Aucun, puisque l’air est à 21 °C`,
          ],
          bonne: 0,
          expl: `Par 0 °C dehors, la face intérieure d’un simple vitrage est vers 5 °C : les occupants proches perdent beaucoup de chaleur par rayonnement vers elle et ressentent une forte asymétrie. L’air refroidi au contact de la vitre descend et crée un courant d’air au sol. Le thermostat, qui mesure l’air, ne voit rien de tout cela.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'thermique-dynamique',
      niveau: 3,
      titre: 'Régime variable et simulation thermique dynamique',
      outil: 'paroi',
      bref: `<p>Le régime permanent suppose des températures constantes : il suffit pour calculer U, les déperditions et la puissance de chauffage. Dès que le soleil, l’occupation et la météo varient dans la journée, la chaleur stockée dans les matériaux intervient et il faut raisonner en <strong>régime variable</strong>. En régime sinusoïdal, la méthode des matrices de transfert (NF EN ISO 13786) donne déphasage, amortissement et admittance. La <strong>simulation thermique dynamique</strong> (STD) calcule heure par heure les températures et les besoins d’un bâtiment soumis à une météo et à des scénarios réalistes.</p>`,
      sections: [
        {
          titre: 'Du permanent au variable',
          html: `<p>En régime permanent, le flux est le même dans toute l’épaisseur d’une paroi et seule la résistance compte. En régime variable, une partie du flux charge ou décharge la matière : c’est l’équation de la chaleur, où intervient la diffusivité a.</p>
<div class="formule">∂θ/∂t = a · ∂²θ/∂x²</div>
<p>À l’échelle d’un bâtiment, la réactivité s’apprécie par la <strong>constante de temps</strong> τ = C/H : capacité thermique effective (J/K) divisée par le coefficient de déperdition (W/K). Une construction légère et peu isolée réagit en quelques heures ; une construction lourde et très isolée, en plusieurs jours.</p>
<div class="exemple"><strong>Exemple.</strong> Maison avec H = 120 W/K et une capacité effective C = 20 MJ/K : τ = 20 000 000 / 120 ≈ 167 000 s ≈ 46 h. Si le chauffage s’arrête et en l’absence d’apports, l’écart entre intérieur et extérieur a perdu environ 63 % de sa valeur au bout de 46 h.</div>`,
        },
        {
          titre: 'Régime sinusoïdal et matrices de transfert',
          html: `<p>Si les sollicitations sont périodiques (une journée type qui se répète), chaque couche se représente par une matrice 2 × 2 de nombres complexes qui relie l’amplitude et la phase de la température et de la densité de flux sur ses deux faces ; les résistances superficielles sont des matrices simples. On enchaîne les matrices couche par couche pour obtenir la matrice Z de la paroi :</p>
<div class="formule">(θ<sub>2</sub> ; q<sub>2</sub>) = Z · (θ<sub>1</sub> ; q<sub>1</sub>), avec pour chaque couche ξ = e/δ</div>
<p>La NF EN ISO 13786 en tire :</p>
<ul>
<li>la <strong>transmittance thermique périodique</strong> Y<sub>12</sub>, en W/(m²·K) : flux transmis à l’intérieur pour une oscillation extérieure de 1 K, la température intérieure restant constante ; son module rapporté à U donne le facteur d’amortissement, son argument le déphasage ;</li>
<li>l’<strong>admittance</strong> Y<sub>11</sub>, en W/(m²·K) : flux absorbé par la face intérieure pour une oscillation intérieure de 1 K ;</li>
<li>la <strong>capacité thermique surfacique</strong> intérieure κ<sub>1</sub>, en kJ/(m²·K) : la masse réellement mobilisée côté pièce.</li>
</ul>
<p>Limites : régime établi strictement périodique, transfert unidimensionnel, propriétés constantes, une seule fréquence. La méthode compare des parois ; elle ne simule pas une vague de chaleur de plusieurs jours.</p>`,
        },
        {
          titre: 'Exemple : même U, inertie différente',
          html: `<div class="exemple"><strong>Exemple.</strong> Mur en béton de 20 cm avec 14 cm de polystyrène expansé, U ≈ 0,25 W/(m²·K) dans les deux cas (valeurs de la bibliothèque, calcul selon la NF EN ISO 13786) :
<table><thead><tr><th>Grandeur</th><th>Isolant à l’extérieur</th><th>Isolant à l’intérieur (+ plâtre)</th></tr></thead><tbody>
<tr><td>Déphasage</td><td>≈ 8 h</td><td>≈ 7 h</td></tr>
<tr><td>Facteur d’amortissement</td><td>≈ 0,18</td><td>≈ 0,38</td></tr>
<tr><td>Admittance |Y<sub>11</sub>|</td><td>≈ 6,2 W/(m²·K)</td><td>≈ 0,9 W/(m²·K)</td></tr>
<tr><td>κ<sub>1</sub></td><td>≈ 85 kJ/(m²·K)</td><td>≈ 14 kJ/(m²·K)</td></tr>
</tbody></table>
Le déphasage change peu, mais le mur isolé par l’extérieur absorbe côté pièce plus de six fois plus de chaleur : c’est l’inertie par absorption, que le seul U ne révèle pas.</div>`,
        },
        {
          titre: 'Simulation thermique dynamique (STD)',
          html: `<p>Une STD découpe le bâtiment en zones thermiques et résout, à chaque pas de temps (généralement l’heure), les bilans de chaleur des parois, de l’air et des masses intérieures.</p>
<ul>
<li><strong>Données d’entrée</strong> : géométrie et zonage ; parois (e, λ, ρ, c) ; vitrages (U, facteur solaire g) ; ponts thermiques ; masques et protections solaires ; ventilation (débits, récupération, surventilation nocturne) ; infiltrations ; consignes.</li>
<li><strong>Scénarios</strong> : occupation, apports internes par zone et par heure, gestion des occultations et des fenêtres.</li>
<li><strong>Fichier météo horaire</strong> : température, rayonnement direct et diffus, humidité, vent. Année type construite à partir de mesures (NF EN ISO 15927-4), année réelle pour comparer à des relevés, ou climat futur pour tester la résistance aux canicules.</li>
<li><strong>Résultats</strong> : températures d’air et opératives heure par heure, heures ou degrés-heures au-dessus d’un seuil, besoins et puissances, flux par poste, comparaison de variantes.</li>
</ul>`,
        },
        {
          titre: 'Pièges et hypothèses',
          html: `<ul>
<li>Prendre des scénarios conventionnels pour une prévision : un calcul conventionnel ne prédit pas la consommation réelle.</li>
<li>Zoner trop grossièrement : une zone unique pour tout un logement masque la surchauffe des pièces sous toiture ou exposées à l’ouest.</li>
<li>Supposer une gestion idéale des protections solaires et des fenêtres, rarement observée.</li>
<li>Oublier la masse intérieure (cloisons, mobilier) ou la surestimer (dalle recouverte d’un isolant).</li>
<li>Prévoir une période d’initialisation trop courte : les masses doivent partir d’un état thermique réaliste, d’où quelques jours à quelques semaines de calcul préalable non exploité.</li>
</ul>
<p>Bonne pratique : recouper par un calcul statique, faire varier les hypothèses incertaines (étude de sensibilité), présenter chaque résultat avec ses hypothèses.</p>
<div class="attention"><strong>À éviter.</strong> Annoncer un nombre d’heures d’inconfort sans préciser la météo, les scénarios et la gestion des occultations retenus : ces choix peuvent changer le résultat du tout au tout.</div>`,
        },
      ],
      retenir: [
        `Régime permanent : U et déperditions. Régime variable : la capacité des matériaux entre en jeu.`,
        `Constante de temps τ = C/H : de quelques heures à plusieurs jours selon la masse et l’isolation.`,
        `Matrices de transfert (NF EN ISO 13786) : transmittance périodique, admittance et κ1 pour comparer des parois.`,
        `Une STD vaut ce que valent ses hypothèses : météo, scénarios, zonage, gestion.`,
      ],
      sources: [
        'NF EN ISO 13786 (caractéristiques thermiques dynamiques)',
        'NF EN ISO 52016-1 (besoins d’énergie et températures intérieures, méthode horaire)',
        'NF EN ISO 13791 (température intérieure d’un local en été sans refroidissement mécanique, critères de validation)',
        'NF EN ISO 15927-4 (données climatiques horaires pour l’évaluation de la consommation annuelle)',
      ],
      questions: [
        {
          type: 'num',
          q: `Un bâtiment a une capacité thermique effective C = 18 MJ/K et un coefficient de déperdition H = 125 W/K. Quelle est sa constante de temps, en heures ?`,
          reponse: 40,
          tol: 0.02,
          unite: 'h',
          expl: `τ = C/H = 18 000 000 J/K / 125 W/K = 144 000 s. Conversion : 144 000 / 3 600 = 40 h. Au bout de 40 h sans chauffage ni apports, l’écart entre intérieur et extérieur ne vaut plus qu’environ 37 % de sa valeur initiale.`,
        },
        {
          type: 'num',
          q: `Une paroi a U = 0,20 W/(m²·K) et un facteur d’amortissement f = 0,25. La température extérieure équivalente oscille avec une amplitude de 15 K, la température intérieure restant constante. Quelle est l’amplitude de la densité de flux transmise à l’intérieur ?`,
          reponse: 0.75,
          tol: 0.03,
          unite: 'W/m²',
          expl: `Module de la transmittance périodique : |Y12| = f × U = 0,25 × 0,20 = 0,05 W/(m²·K). Amplitude du flux : 0,05 × 15 = 0,75 W/m². Sans inertie (f = 1), elle serait de 0,20 × 15 = 3 W/m².`,
        },
        {
          type: 'qcm',
          q: `Quelle grandeur de la NF EN ISO 13786 traduit l’aptitude de la face intérieure d’une paroi à absorber la chaleur quand la température de la pièce oscille ?`,
          choix: [`L’admittance thermique Y11`, `La transmittance thermique périodique Y12`, `Le coefficient U`, `Le facteur de température fRsi`],
          bonne: 0,
          expl: `L’admittance Y11 donne le flux absorbé par la face intérieure pour une oscillation de 1 K de la température intérieure. Y12 concerne le flux transmis d’une face à l’autre, U le régime permanent, fRsi la température de surface en régime permanent.`,
        },
        {
          type: 'vf',
          q: `La méthode des matrices de transfert de la NF EN ISO 13786 permet de simuler une canicule réelle de plusieurs jours dans un bâtiment.`,
          bonne: false,
          expl: `Faux. Elle suppose un régime établi strictement périodique (une journée qui se répète), une paroi en transfert unidimensionnel et des propriétés constantes. Pour une séquence météo réelle, avec zones, apports et ventilation, il faut une simulation thermique dynamique.`,
        },
        {
          type: 'qcm',
          q: `Pourquoi une simulation thermique dynamique commence-t-elle par une période d’initialisation dont on n’exploite pas les résultats ?`,
          choix: [
            `Pour que les masses du bâtiment atteignent un état thermique réaliste, indépendant des valeurs de départ`,
            `Pour calibrer le fichier météo`,
            `Pour calculer les ponts thermiques`,
            `Pour laisser le logiciel optimiser la puissance de chauffage`,
          ],
          bonne: 0,
          expl: `Au départ, le logiciel attribue une température arbitraire à toutes les parois. Comme la constante de temps d’un bâtiment peut atteindre plusieurs jours, on simule d’abord quelques jours à quelques semaines pour effacer cet état initial, puis on exploite les résultats.`,
        },
      ],
    },
    // =====================================================================================
    {
      id: 'bilan-energetique',
      niveau: 3,
      titre: 'Bilan énergétique et méthodes de calcul',
      bref: `<p>Le besoin de chauffage d’une période est la différence entre les déperditions (transmission et renouvellement d’air) et la part utile des apports gratuits (internes et solaires). Le besoin devient une consommation d’énergie finale à travers les rendements des systèmes, puis une énergie primaire par un coefficient de conversion. Les méthodes mensuelle et horaire de la NF EN ISO 52016-1 formalisent ce bilan ; les indicateurs réglementaires en découlent.</p>`,
      sections: [
        {
          titre: 'Le bilan pertes / apports',
          html: `<div class="formule">Q<sub>H,nd</sub> = Q<sub>ht</sub> − η<sub>gn</sub> · Q<sub>gn</sub></div>
<ul>
<li>Q<sub>ht</sub> = H · (θ<sub>i,consigne</sub> − θ<sub>e,moyenne</sub>) · durée : déperditions de la période, avec H = H<sub>T</sub> + H<sub>V</sub>.</li>
<li>Q<sub>gn</sub> = Q<sub>int</sub> + Q<sub>sol</sub> : apports internes (occupants, appareils, éclairage : quelques W/m² en moyenne dans un logement) et apports solaires par les baies (surface × facteur solaire g × rayonnement reçu, réduits par les cadres, les masques et les protections).</li>
<li>η<sub>gn</sub> : taux d’utilisation des apports.</li>
</ul>`,
        },
        {
          titre: 'Taux d’utilisation des apports',
          html: `<p>Tous les apports ne réduisent pas le chauffage : quand ils dépassent les déperditions du moment, ils font monter la température au-dessus de la consigne et sont perdus. Plus les apports sont grands devant les déperditions et plus le bâtiment est léger, plus η<sub>gn</sub> baisse. La méthode mensuelle l’exprime en fonction du rapport γ = Q<sub>gn</sub>/Q<sub>ht</sub> et de la constante de temps τ :</p>
<div class="formule">η<sub>gn</sub> = (1 − γ<sup>a</sup>) / (1 − γ<sup>a+1</sup>), avec a = a<sub>0</sub> + τ/τ<sub>0</sub></div>
<p>Valeurs par défaut de la méthode mensuelle historique (NF EN ISO 13790) pour le chauffage : a<sub>0</sub> = 1 et τ<sub>0</sub> = 15 h. Quand γ = 1, η<sub>gn</sub> = a/(a + 1).</p>
<div class="exemple"><strong>Exemple (janvier).</strong> H = 128 W/K, consigne 20 °C, moyenne extérieure 5 °C, 744 h : Q<sub>ht</sub> = 128 × 15 × 744 / 1 000 ≈ 1 428 kWh. Apports internes 400 W × 744 h ≈ 298 kWh, solaires 300 kWh : Q<sub>gn</sub> ≈ 598 kWh, γ ≈ 0,42. Avec τ = 40 h : a = 1 + 40/15 ≈ 3,67 et η<sub>gn</sub> = (1 − 0,42<sup>3,67</sup>) / (1 − 0,42<sup>4,67</sup>) ≈ 0,976. Besoin ≈ 1 428 − 0,976 × 598 ≈ 845 kWh.<br>
<strong>En avril</strong> (moyenne 11 °C, 720 h, apports solaires 650 kWh) : Q<sub>ht</sub> ≈ 829 kWh, Q<sub>gn</sub> ≈ 938 kWh, γ ≈ 1,13 et η<sub>gn</sub> ≈ 0,74 : un quart des apports ne sert plus. Besoin ≈ 140 kWh.</div>`,
        },
        {
          titre: 'Méthodes mensuelles et horaires',
          html: `<ul>
<li><strong>Méthode mensuelle</strong> (quasi statique) : un bilan par mois, l’inertie passant par η<sub>gn</sub>. Robuste pour le chauffage annuel, peu fiable pour le refroidissement et les intersaisons.</li>
<li><strong>Méthode horaire</strong> de la NF EN ISO 52016-1 : chaque paroi est représentée par quelques nœuds de température dotés de capacités, et le bilan est résolu heure par heure. Elle fournit aussi les températures intérieures et traite directement l’inertie et les apports.</li>
<li><strong>STD détaillée</strong> (fiche « Régime variable et simulation thermique dynamique ») : plus de liberté de modélisation, au prix de davantage d’hypothèses.</li>
</ul>
<p>Les méthodes réglementaires françaises sont des applications conventionnelles de ces principes : méthode Th-BCE 2020, au pas de temps horaire, pour la RE2020 ; méthode 3CL-DPE 2021 pour le diagnostic de performance énergétique.</p>`,
        },
        {
          titre: 'Besoin, consommation, énergie primaire',
          html: `<p>Le <strong>besoin</strong> est la chaleur à fournir à l’ambiance. La <strong>consommation d’énergie finale</strong> (celle qui est livrée et facturée) y ajoute les pertes des systèmes (émission et régulation, distribution, stockage, génération) et les auxiliaires (pompes, ventilateurs).</p>
<div class="formule">C<sub>finale</sub> = Q<sub>besoin</sub> / (η<sub>ém</sub> · η<sub>dist</sub> · η<sub>stock</sub> · η<sub>gén</sub>) + auxiliaires</div>
<p>Pour une pompe à chaleur, le « rendement » de génération est son coefficient de performance saisonnier, supérieur à 1. L’<strong>énergie primaire</strong> s’obtient en multipliant chaque énergie finale par un coefficient de conversion fixé par la réglementation : il vaut 1 pour les combustibles et davantage pour l’électricité, dont la valeur a été révisée à plusieurs reprises (se reporter au texte en vigueur). La RE2020 distingue en outre l’énergie primaire non renouvelable.</p>
<div class="exemple"><strong>Exemple.</strong> Besoin 5 000 kWh ; rendements de génération 0,90, de distribution 0,92, d’émission et régulation 0,95 : rendement global 0,90 × 0,92 × 0,95 ≈ 0,787, d’où une consommation ≈ 5 000 / 0,787 ≈ 6 360 kWh d’énergie finale. Avec une pompe à chaleur de coefficient saisonnier 3,5 et les mêmes rendements de distribution et d’émission : 5 000 / (3,5 × 0,92 × 0,95) ≈ 1 630 kWh d’électricité.</div>`,
        },
        {
          titre: 'Lien avec les indicateurs réglementaires',
          html: `<ul>
<li><strong>Bbio</strong> (RE2020) : besoins conventionnels de chauffage, de refroidissement et d’éclairage, exprimés en points ; il ne dépend que de la conception du bâti, pas des systèmes.</li>
<li><strong>Cep</strong> et <strong>Cep,nr</strong> : consommations conventionnelles d’énergie primaire, totale et non renouvelable, par m² et par an.</li>
<li><strong>DH</strong> : degrés-heures d’inconfort d’été (module Bioclimatique). Les indicateurs carbone relèvent de l’analyse du cycle de vie.</li>
<li><strong>DPE</strong> : étiquette fondée sur la consommation d’énergie primaire et sur les émissions de gaz à effet de serre.</li>
<li><strong>Bâtiments existants</strong> : réglementation thermique globale ou élément par élément ; le U<sub>bat</sub> y sert d’indicateur d’enveloppe.</li>
</ul>
<p>Ces indicateurs sont <strong>conventionnels</strong> (météo, consignes et scénarios fixés) : ils comparent des projets, ils ne prévoient pas une facture. L’écart avec le réel tient aux occupants, aux consignes réelles, à la mise en œuvre et au réglage des systèmes.</p>
<div class="attention"><strong>À éviter.</strong> Confondre besoin, consommation finale et énergie primaire, par exemple en comparant un Cep à une facture. Compter les apports deux fois (DJU en base 18 °C puis bilan avec apports). Oublier le taux d’utilisation. Mélanger les surfaces de référence.</div>`,
        },
      ],
      retenir: [
        `Besoin = déperditions − η × apports ; η baisse quand les apports dominent et quand le bâtiment est léger.`,
        `Consommation finale = besoin / rendements des systèmes + auxiliaires ; énergie primaire = finale × coefficient de conversion.`,
        `NF EN ISO 52016-1 : une méthode mensuelle quasi statique et une méthode horaire.`,
        `Les indicateurs réglementaires sont conventionnels : ils comparent, ils ne prédisent pas une facture.`,
      ],
      sources: [
        'NF EN ISO 52016-1 (besoins d’énergie pour le chauffage et le refroidissement, températures intérieures, charges)',
        'NF EN ISO 52000-1 (cadre général de l’évaluation de la performance énergétique des bâtiments)',
        'NF EN ISO 13790 (méthode mensuelle, remplacée par la série NF EN ISO 52000)',
        'Méthode de calcul Th-BCE 2020 (RE2020)',
        'Méthode de calcul 3CL-DPE 2021',
      ],
      questions: [
        {
          type: 'num',
          q: `Pour un mois donné : déperditions Qht = 1 500 kWh, apports Qgn = 600 kWh, taux d’utilisation ηgn = 0,95. Quel est le besoin de chauffage ?`,
          reponse: 930,
          tol: 0.02,
          unite: 'kWh',
          expl: `QH,nd = Qht − ηgn × Qgn = 1 500 − 0,95 × 600 = 1 500 − 570 = 930 kWh. Seuls 570 kWh des 600 kWh d’apports réduisent le besoin ; les 30 kWh restants surchauffent légèrement l’ambiance.`,
        },
        {
          type: 'num',
          q: `Méthode mensuelle : pour un mois où les apports égalent les déperditions (γ = 1) et un paramètre a = 4, quel est le taux d’utilisation des apports ?`,
          reponse: 0.8,
          tol: 0.02,
          unite: 'sans unité',
          expl: `Pour γ = 1, la formule devient ηgn = a/(a + 1) = 4/5 = 0,80. Avec a = 1 + τ/15 h, a = 4 correspond à une constante de temps de 45 h. Un bâtiment plus léger (a plus petit) valoriserait une part moindre de ses apports.`,
        },
        {
          type: 'num',
          q: `Besoin de chauffage 6 000 kWh ; rendements de génération 0,92, de distribution 0,95, d’émission et régulation 0,95. Quelle est la consommation d’énergie finale, auxiliaires non compris ?`,
          reponse: 7226,
          tol: 0.02,
          unite: 'kWh',
          expl: `Rendement global = 0,92 × 0,95 × 0,95 ≈ 0,830. Consommation = 6 000 / 0,830 ≈ 7 226 kWh. Les pertes des systèmes représentent ici environ 1 230 kWh, soit 20 % du besoin.`,
        },
        {
          type: 'qcm',
          q: `Quel indicateur de la RE2020 ne dépend pas des systèmes de chauffage ou de production d’eau chaude ?`,
          choix: [`Le Bbio`, `Le Cep`, `Le Cep,nr`, `L’Ic énergie`],
          bonne: 0,
          expl: `Le Bbio évalue les besoins de chauffage, de refroidissement et d’éclairage, donc la qualité de la conception du bâti (isolation, orientation, vitrages, inertie). Cep et Cep,nr intègrent les rendements des systèmes et les coefficients de conversion ; l’Ic énergie dépend des énergies consommées.`,
        },
        {
          type: 'vf',
          q: `Toutes choses égales par ailleurs, plus un bâtiment est inerte, mieux il valorise ses apports solaires et internes en hiver.`,
          bonne: true,
          expl: `Vrai. La masse stocke l’excédent d’apports au lieu de le laisser surchauffer l’ambiance, puis le restitue quand les déperditions reprennent le dessus. Dans la méthode mensuelle, une constante de temps plus grande augmente a, donc ηgn.`,
        },
      ],
    },
  ],
});
