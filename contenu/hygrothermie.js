/*
 * Module Phi : Hygrothermie des parois.
 * Texte original rédigé pour Phi. Valeurs indicatives ; pour un projet réel, utiliser les valeurs
 * certifiées des produits posés et les textes de référence en vigueur.
 */
PHI.module({
  id: 'hygrothermie',
  ordre: 2,
  titre: `Hygrothermie des parois`,
  resume: `Comment la vapeur et l’eau liquide entrent, circulent et sèchent dans une paroi, et comment le vérifier : de l’air humide au calcul dynamique.`,
  aide: `Les fiches vont de la physique de l’air humide aux méthodes de vérification (Glaser, calcul dynamique). Les outils « rosée » et « paroi » permettent de refaire les calculs sur ses propres exemples.`,
  lexique: [
    { terme: `Humidité relative φ`, def: `Rapport entre la pression partielle de vapeur de l’air et la pression de saturation à la même température (φ = p / psat), en %. Elle change avec la température même si la quantité de vapeur reste la même.` },
    { terme: `Pression partielle de vapeur`, def: `Part de la pression de l’air due à la vapeur d’eau, notée p, en Pa. C’est sa différence entre les deux faces d’une paroi qui fait diffuser la vapeur.` },
    { terme: `Pression de saturation`, def: `Pression partielle maximale de la vapeur à une température donnée, notée psat ; au-delà, l’excès condense. Elle croît très vite avec la température : environ 611 Pa à 0 °C, 2 337 Pa à 20 °C.` },
    { terme: `Point de rosée`, def: `Température à laquelle il faut refroidir un air, sans changer sa quantité de vapeur, pour qu’il atteigne la saturation. Toute surface plus froide se couvre de condensation.` },
    { terme: `Condensation interstitielle`, def: `Condensation qui se produit à l’intérieur d’une paroi, entre deux couches ou dans un matériau, et non sur sa surface.` },
    { terme: `μ (facteur de résistance à la diffusion)`, def: `Nombre sans unité qui indique combien un matériau freine la vapeur par rapport à une couche d’air immobile de même épaisseur (μ = 1 pour l’air).` },
    { terme: `Sd (épaisseur d’air équivalente)`, def: `Sd = μ · e, en m : épaisseur d’air immobile qui opposerait la même résistance à la vapeur que la couche considérée. Les Sd des couches successives s’additionnent.` },
    { terme: `Perméance à la vapeur`, def: `Flux de vapeur qui traverse 1 m² d’une couche pour 1 Pa de différence de pression partielle, en kg/(m²·s·Pa). Elle vaut δ0 / Sd, avec δ0 ≈ 2·10⁻¹⁰ kg/(m·s·Pa) pour l’air.` },
    { terme: `Capillarité`, def: `Transport d’eau liquide dans les pores fins d’un matériau sous l’effet de la tension superficielle, dans toutes les directions, y compris vers le haut.` },
    { terme: `Sorption`, def: `Fixation (adsorption) ou libération (désorption) de molécules d’eau sur la surface interne des pores d’un matériau, selon l’humidité de l’air qui l’entoure.` },
    { terme: `Isotherme de sorption`, def: `Courbe qui donne, à température fixée, la teneur en eau d’équilibre d’un matériau en fonction de l’humidité relative de l’air.` },
    { terme: `Hygroscopique`, def: `Se dit d’un matériau qui fixe nettement la vapeur d’eau par sorption : bois, fibres végétales, terre crue, béton de chanvre. Les laines minérales le sont très peu.` },
    { terme: `Teneur en eau massique u`, def: `Masse d’eau contenue dans un matériau rapportée à sa masse sèche, en % : u = (m − msec) / msec.` },
    { terme: `MBV (capacité tampon hydrique)`, def: `Moisture Buffer Value : quantité d’eau qu’une surface échange avec l’air lors de variations journalières d’humidité, en g/(m²·%HR). Elle mesure l’aptitude d’un parement à amortir les pics d’humidité intérieure.` },
    { terme: `Pare-vapeur`, def: `Couche très fermée à la vapeur (Sd de l’ordre de quelques dizaines de mètres, bien davantage pour un film aluminium), placée côté chaud de l’isolant.` },
    { terme: `Frein-vapeur`, def: `Membrane qui ralentit la vapeur sans la bloquer (Sd de l’ordre de quelques mètres), ce qui laisse un séchage possible vers l’intérieur.` },
    { terme: `Frein-vapeur hygrovariable`, def: `Frein-vapeur dont le Sd diminue quand l’humidité autour de lui augmente : plutôt fermé en hiver, plus ouvert en été pour laisser la paroi sécher vers l’intérieur.` },
    { terme: `Pare-pluie`, def: `Écran placé côté extérieur de l’isolant, étanche à l’eau liquide et au vent mais très ouvert à la vapeur (Sd de quelques centimètres).` },
    { terme: `Perspirant`, def: `Terme commercial sans définition normalisée. Il mélange ouverture à la diffusion (Sd faible), hygroscopicité et capillarité, et suggère à tort que la paroi laisse passer l’air. Mieux vaut nommer la propriété visée.` },
    { terme: `Pluie battante`, def: `Pluie poussée par le vent contre une façade. C’est la principale source d’humidité des murs exposés, en particulier des murs anciens isolés par l’intérieur.` },
  ],
  fiches: [
    // ------------------------------------------------------------------ niveau 1
    {
      id: 'air-humide',
      niveau: 1,
      titre: `L’air humide : humidité relative, vapeur, point de rosée`,
      outil: 'rosee',
      bref: `<p>L’air contient toujours de la vapeur d’eau, un gaz invisible. La quantité maximale qu’il peut porter, fixée par la pression de saturation, augmente très vite avec la température. L’humidité relative compare la vapeur présente à ce maximum : refroidir un air le rapproche de la saturation, le réchauffer l’en éloigne. Le point de rosée est la température à partir de laquelle la vapeur condense, sur une vitre, dans un angle froid ou à l’intérieur d’une paroi.</p>`,
      sections: [
        {
          titre: `Trois façons de compter la vapeur`,
          html: `<p>L’air humide est un mélange d’air sec et de vapeur d’eau. La buée et le brouillard ne sont pas de la vapeur, mais des gouttelettes déjà condensées.</p>
<ul>
<li><strong>Humidité absolue</strong> ρ<sub>v</sub> : masse de vapeur par m³ d’air, en g/m³.</li>
<li><strong>Teneur en eau</strong> x : masse de vapeur par kg d’air sec, en g/kg. Elle ne change pas quand l’air se réchauffe ou se refroidit sans condenser.</li>
<li><strong>Pression partielle de vapeur</strong> p : part de la pression atmosphérique due à la vapeur, en Pa. C’est la grandeur utilisée pour la diffusion à travers les parois.</li>
</ul>
<div class="formule">ρ<sub>v</sub> = p / (R<sub>v</sub> · T), avec R<sub>v</sub> = 461,5 J/(kg·K) et T en K<br>x ≈ 622 · p / (p<sub>atm</sub> − p), en g/kg</div>
<div class="exemple"><strong>Exemple.</strong> Air à 20 °C avec p = 1 168 Pa : ρ<sub>v</sub> = 1 168 / (461,5 × 293,15) ≈ 0,0086 kg/m³, soit 8,6 g/m³ ; x ≈ 622 × 1 168 / (101 325 − 1 168) ≈ 7,3 g/kg.</div>`,
        },
        {
          titre: `Pression de saturation`,
          html: `<p>À chaque température correspond une pression partielle maximale, p<sub>sat</sub>. Au-delà, l’excès de vapeur condense : en eau au-dessus de 0 °C, en givre au-dessous. La NF EN ISO 13788 donne deux formules approchées (θ en °C, p<sub>sat</sub> en Pa) :</p>
<div class="formule">Au-dessus de 0 °C : p<sub>sat</sub> = 610,5 · exp(17,269 · θ / (237,3 + θ))<br>Au-dessous de 0 °C : p<sub>sat</sub> = 610,5 · exp(21,875 · θ / (265,5 + θ))</div>
<table><thead><tr><th>θ (°C)</th><th>−10</th><th>−5</th><th>0</th><th>5</th><th>10</th><th>15</th><th>20</th><th>25</th></tr></thead>
<tbody><tr><td>p<sub>sat</sub> (Pa)</td><td>259</td><td>401</td><td>611</td><td>872</td><td>1 227</td><td>1 704</td><td>2 337</td><td>3 166</td></tr></tbody></table>
<p>p<sub>sat</sub> double à peu près tous les 10 °C : un air chaud peut porter beaucoup plus de vapeur qu’un air froid.</p>`,
        },
        {
          titre: `Humidité relative et point de rosée`,
          html: `<div class="formule">φ = p / p<sub>sat</sub>(θ)<br>θ<sub>d</sub> = 237,3 · L / (17,269 − L), avec L = ln(p / 610,5), valable si θ<sub>d</sub> ≥ 0 °C</div>
<p>Le point de rosée θ<sub>d</sub> est la température à laquelle p devient égale à p<sub>sat</sub>. Il ne dépend que de la quantité de vapeur, pas de la température de l’air.</p>
<div class="exemple"><strong>Exemple.</strong> Séjour à 20 °C et 50 % : p = 0,50 × 2 337 ≈ 1 168 Pa ; L = ln(1 168 / 610,5) ≈ 0,649 ; θ<sub>d</sub> = 237,3 × 0,649 / (17,269 − 0,649) ≈ 9,3 °C. Toute surface sous 9,3 °C se couvre de buée.<br><strong>Aérer en hiver.</strong> Air extérieur à 0 °C et 90 % : p = 0,90 × 611 ≈ 549 Pa. Chauffé à 20 °C sans apport de vapeur : φ = 549 / 2 337 ≈ 23 %. L’air froid « humide » devient un air intérieur sec : c’est ce qui permet au renouvellement d’air d’évacuer la vapeur produite dans le logement.</div>
<p>Le diagramme de l’air humide (diagramme psychrométrique) réunit ces grandeurs. Dans sa forme courante, la température est en abscisse, la teneur en eau en ordonnée, et des courbes donnent l’humidité relative, la plus haute étant la saturation. Refroidir un air sans condensation revient à se déplacer horizontalement vers les basses températures : la courbe de saturation est atteinte au point de rosée.</p>`,
        },
        {
          titre: `Production de vapeur dans un logement`,
          html: `<p>Les occupants et leurs activités produisent de la vapeur en continu. Ordres de grandeur indicatifs, très variables selon les habitudes :</p>
<table><thead><tr><th>Source</th><th>Production indicative</th></tr></thead><tbody>
<tr><td>Une personne au repos ou endormie</td><td>30 à 60 g/h</td></tr>
<tr><td>Une personne en activité légère</td><td>50 à 100 g/h environ</td></tr>
<tr><td>Une douche</td><td>quelques centaines de grammes</td></tr>
<tr><td>Cuisson des repas d’une journée</td><td>0,5 à 2 kg selon le mode de cuisson</td></tr>
<tr><td>Linge séché à l’intérieur</td><td>1,5 à 3 kg par machine essorée</td></tr>
</tbody></table>
<p>Au total, un ménage de quatre personnes rejette couramment de 5 à 15 kg d’eau par jour. Sans renouvellement d’air suffisant, cette vapeur fait monter l’humidité intérieure ; une plage d’environ 40 à 60 % est généralement jugée confortable et saine. Le rôle de la ventilation est abordé dans le module Bioclimatique.</p>`,
        },
        {
          titre: `Condensation superficielle et moisissures`,
          html: `<p>Une surface intérieure froide refroidit l’air à son contact. Si sa température θ<sub>si</sub> descend sous le point de rosée, la vapeur condense : vitrage simple, angle de mur, pont thermique. Les moisissures n’attendent pas la condensation : une humidité relative de surface durablement élevée leur suffit. La NF EN ISO 13788 retient ainsi un critère de 80 % d’humidité relative en surface, en moyenne mensuelle, pour le risque de moisissure.</p>
<div class="formule">θ<sub>si</sub> = θ<sub>i</sub> − R<sub>si</sub> · U · (θ<sub>i</sub> − θ<sub>e</sub>)<br>(paroi courante ; R<sub>si</sub> = 0,25 m²·K/W pour cette vérification)</div>
<div class="exemple"><strong>Exemple.</strong> Intérieur 20 °C et 50 % (θ<sub>d</sub> ≈ 9,3 °C), extérieur 0 °C.<br>Mur ancien non isolé, U ≈ 2 W/(m²·K) : θ<sub>si</sub> = 20 − 0,25 × 2 × 20 = 10 °C. φ en surface = 1 168 / 1 227 ≈ 95 % : moisissures très probables, buée dès que la surface se refroidit encore (angle, meuble plaqué contre le mur).<br>Mur isolé, U = 0,30 W/(m²·K) : θ<sub>si</sub> = 20 − 0,25 × 0,3 × 20 = 18,5 °C ; φ en surface = 1 168 / 2 129 ≈ 55 %.</div>
<div class="attention"><strong>À éviter.</strong> Traiter des moisissures par une peinture « anti-humidité » sans agir sur la cause : surface trop froide (isolation, pont thermique) ou humidité intérieure trop forte (ventilation). Les ponts thermiques sont détaillés dans le module Bases.</div>`,
        },
      ],
      retenir: [
        `À quantité de vapeur constante, refroidir l’air fait monter son humidité relative.`,
        `La pression de saturation double à peu près tous les 10 °C : 611 Pa à 0 °C, 2 337 Pa à 20 °C.`,
        `À 20 °C et 50 %, le point de rosée est d’environ 9 °C.`,
        `Le risque de moisissure commence avant la condensation, vers 80 % d’humidité relative en surface.`,
        `Une surface froide se traite par l’isolation, un air trop humide par la ventilation.`,
      ],
      sources: [
        `NF EN ISO 13788 (température superficielle et condensation dans la masse, méthodes de calcul)`,
        `NF EN ISO 6946 (résistances thermiques et résistances superficielles)`,
        `Fiches Pathologie bâtiment de l’AQC (condensation, moisissures)`,
      ],
      questions: [
        { type: 'num', q: `Calculer la pression de saturation de la vapeur d’eau à 20 °C avec la formule de la NF EN ISO 13788.`, reponse: 2337, tol: 0.02, unite: 'Pa',
          expl: `Au-dessus de 0 °C : psat = 610,5 · exp(17,269 · θ / (237,3 + θ)). 17,269 × 20 = 345,38 ; 237,3 + 20 = 257,3 ; 345,38 / 257,3 ≈ 1,3423 ; exp(1,3423) ≈ 3,828 ; 610,5 × 3,828 ≈ 2 337 Pa. Valeur à connaître : elle sert dans presque tous les calculs d’hiver.` },
        { type: 'vf', q: `Chauffer un air sans lui ajouter de vapeur augmente son humidité relative.`, bonne: false,
          expl: `Faux. La pression partielle p ne change pas, mais psat augmente avec la température : φ = p / psat diminue. C’est l’inverse quand on refroidit l’air, ce qui explique la condensation sur les surfaces froides.` },
        { type: 'num', q: `Air intérieur à 20 °C et 60 %. Quel est son point de rosée ?`, reponse: 12.0, tol: 0.04, unite: '°C',
          expl: `1) p = 0,60 × 2 337 ≈ 1 402 Pa. 2) L = ln(1 402 / 610,5) ≈ ln(2,297) ≈ 0,831. 3) θd = 237,3 × 0,831 / (17,269 − 0,831) ≈ 197,3 / 16,44 ≈ 12,0 °C. Toute surface à moins de 12 °C se couvre de condensation : c’est 2,7 °C de moins de marge qu’à 50 % d’humidité.` },
        { type: 'qcm', q: `En hiver, l’air extérieur est à 0 °C et 90 %. Une fois chauffé à 20 °C sans apport de vapeur, quelle est son humidité relative ?`,
          choix: [`Environ 23 %`, `Environ 90 %`, `Environ 50 %`, `Plus de 100 % : il condense`], bonne: 0,
          expl: `p = 0,90 × 611 ≈ 549 Pa, et le chauffage ne la change pas. À 20 °C, psat = 2 337 Pa, donc φ = 549 / 2 337 ≈ 23 %. Un air extérieur humide en hiver devient très sec une fois chauffé : renouveler l’air évacue la vapeur produite à l’intérieur.` },
        { type: 'qcm', q: `Pièce à 20 °C et 50 % (p ≈ 1 168 Pa). La surface intérieure d’un mur non isolé est à 10 °C (psat ≈ 1 227 Pa). Quelle est l’humidité relative de l’air au contact de cette surface ?`,
          choix: [`Environ 95 % : risque de moisissure élevé`, `Environ 50 %, comme dans la pièce`, `Environ 25 %`, `100 % exactement, car 10 °C est le point de rosée`], bonne: 0,
          expl: `La vapeur est la même près du mur que dans la pièce : p ≈ 1 168 Pa. Au contact de la surface à 10 °C, φ = 1 168 / 1 227 ≈ 95 %. Il n’y a pas encore de condensation (le point de rosée est vers 9,3 °C), mais le critère de 80 % retenu pour les moisissures est largement dépassé.` },
      ],
    },
    {
      id: 'eau-dans-paroi',
      niveau: 1,
      titre: `Comment l’eau entre et circule dans une paroi`,
      bref: `<p>Une paroi reçoit de l’eau de plusieurs façons : pluie battante, remontées du sol, eau de construction, fuites, air intérieur qui s’infiltre, vapeur qui diffuse. Les deux dernières sont souvent confondues, alors que les fuites d’air apportent bien plus d’eau que la diffusion. Dans les matériaux, l’eau se déplace sous forme de vapeur et sous forme liquide, par capillarité. Une paroi durable n’est pas une paroi qui ne reçoit jamais d’eau, mais une paroi qui sèche plus vite qu’elle ne se mouille.</p>`,
      sections: [
        {
          titre: `Les sources d’eau`,
          html: `<table><thead><tr><th>Source</th><th>Mécanisme</th><th>Parade principale</th></tr></thead><tbody>
<tr><td>Pluie battante</td><td>Pluie poussée par le vent, absorbée par capillarité ou infiltrée par les fissures et les jonctions</td><td>Débords de toit, enduit ou bardage adapté, pare-pluie, jonctions soignées</td></tr>
<tr><td>Remontées capillaires</td><td>Eau du sol aspirée par les pores des maçonneries en pied de mur</td><td>Soubassement, coupure de capillarité en construction neuve, gestion des eaux au pied du mur</td></tr>
<tr><td>Eau de construction</td><td>Eau de gâchage des bétons, chapes, enduits, béton de chanvre ; bois posé humide</td><td>Laisser sécher avant de fermer la paroi ; chauffer et ventiler le chantier</td></tr>
<tr><td>Fuites</td><td>Couverture, réseaux, joints sanitaires, menuiseries</td><td>Conception, entretien, détection rapide</td></tr>
<tr><td>Convection</td><td>Air intérieur chaud et humide qui traverse la paroi par les défauts d’étanchéité à l’air et s’y refroidit</td><td>Couche d’étanchéité à l’air continue côté intérieur</td></tr>
<tr><td>Diffusion</td><td>Vapeur qui migre à travers la matière, du côté de forte pression partielle vers le côté faible</td><td>Ordre des couches, frein-vapeur dimensionné</td></tr>
</tbody></table>
<p>En été, la diffusion peut s’inverser : un bardage ou une couverture chauffés par le soleil poussent la vapeur vers l’intérieur. Une paroi doit donc aussi pouvoir sécher dans ce sens.</p>`,
        },
        {
          titre: `Convection contre diffusion`,
          html: `<p>La diffusion est un flux lent, réparti sur toute la surface. La convection transporte la vapeur avec l’air lui-même, concentrée en un point : quand cet air chaud rencontre une couche froide dans la paroi, il y dépose son excès de vapeur.</p>
<div class="formule">Diffusion : g = δ<sub>0</sub> · Δp / S<sub>d,tot</sub>, avec δ<sub>0</sub> ≈ 2·10<sup>−10</sup> kg/(m·s·Pa)<br>Convection : eau déposée ≈ débit d’air × (ρ<sub>v</sub> intérieure − ρ<sub>v</sub> de saturation à la température froide)</div>
<div class="exemple"><strong>Exemple.</strong> Hiver : intérieur 20 °C et 50 % (p ≈ 1 168 Pa, 8,6 g/m³), extérieur 0 °C et 80 % (p ≈ 488 Pa).<br><strong>Diffusion</strong> à travers 1 m² de mur avec frein-vapeur, S<sub>d,tot</sub> ≈ 3,5 m : g = 2·10<sup>−10</sup> × 680 / 3,5 ≈ 3,9·10<sup>−8</sup> kg/(m²·s), soit environ 3,4 g par jour.<br><strong>Convection</strong> par un petit défaut (boîtier électrique non étanche, raccord de membrane décollé) laissant passer 1 m³/h d’air intérieur, refroidi à 0 °C contre un panneau : à saturation, l’air à 0 °C ne porte que 4,8 g/m³. Il peut déposer jusqu’à 8,6 − 4,8 ≈ 3,8 g par m³, soit environ 90 g par jour, au même endroit.<br>Ce seul défaut apporte près de 30 fois plus d’eau que la diffusion à travers tout le mètre carré.</div>
<div class="attention"><strong>À éviter.</strong> Croire qu’un pare-vapeur très fermé protège la paroi s’il est percé ou mal raccordé. La vapeur passe alors par les fuites d’air, et le Sd élevé de la membrane n’y change rien.</div>`,
        },
        {
          titre: `Sorption, hygroscopicité, capillarité`,
          html: `<p><strong>Sorption.</strong> Les surfaces internes des pores fixent des molécules d’eau selon l’humidité relative de l’air ambiant. La teneur en eau du matériau suit l’humidité, sans qu’il y ait condensation. Un matériau qui le fait nettement est dit <strong>hygroscopique</strong> : bois, fibres végétales, terre crue, béton de chanvre. Les laines minérales et les plastiques alvéolaires le sont très peu.</p>
<p><strong>Capillarité.</strong> Dans les pores fins, l’eau liquide est aspirée par la tension superficielle, dans toutes les directions, y compris vers le haut. Plus le pore est fin, plus l’ascension possible est grande, mais plus l’écoulement est lent.</p>
<div class="formule">Ascension capillaire théorique dans un tube de rayon r (mouillage parfait) : h ≈ 2σ / (ρ<sub>eau</sub> · g · r), avec σ ≈ 0,073 N/m</div>
<div class="exemple"><strong>Exemple.</strong> Pore de rayon 1 μm : h ≈ 2 × 0,073 / (1 000 × 9,81 × 10<sup>−6</sup>) ≈ 15 m. Dans un vrai mur, l’évaporation et la géométrie irrégulière des pores limitent les remontées à quelques dizaines de centimètres, parfois plus d’un mètre.</div>
<p>La capillarité a aussi un rôle utile : elle redistribue l’eau liquide et la ramène vers les surfaces où elle s’évapore. Un matériau capillaire actif sèche plus vite qu’un matériau où l’eau ne circule que sous forme de vapeur.</p>`,
        },
        {
          titre: `Stratégie de séchage`,
          html: `<p>Le bilan hydrique d’une paroi compare ce qui entre et ce qui peut sortir. Une conception robuste suit cet ordre de priorité :</p>
<ol>
<li>Protéger de l’eau liquide : débords de toit, soubassement, pare-pluie, bardage ventilé, enduits adaptés, jonctions soignées.</li>
<li>Arrêter l’air intérieur par une couche d’étanchéité à l’air continue, côté chaud.</li>
<li>Limiter la vapeur entrante par un frein-vapeur dimensionné, sans fermer inutilement la paroi.</li>
<li>Laisser sécher : couches de plus en plus ouvertes vers l’extérieur, lame d’air ventilée et, si possible, séchage vers l’intérieur en été (frein-vapeur hygrovariable).</li>
<li>Faire sécher l’eau de construction avant de fermer la paroi.</li>
</ol>
<div class="attention"><strong>À éviter.</strong> Une paroi fermée des deux côtés (pare-vapeur à l’intérieur, panneau ou enduit fermé à l’extérieur) : la moindre eau entrée, par une fuite ou avec l’eau de construction, ne peut plus sortir. Autre erreur : penser qu’un isolant biosourcé « supporte l’humidité ». Il tamponne la vapeur, mais se dégrade s’il reste mouillé. Les sensibilités de chaque matériau sont détaillées dans le module Biosourcés.</div>`,
        },
      ],
      retenir: [
        `Six sources d’eau : pluie, sol, eau de construction, fuites, convection, diffusion.`,
        `Une fuite d’air peut apporter des dizaines de fois plus d’eau que la diffusion.`,
        `L’eau circule en vapeur (diffusion) et en liquide (capillarité).`,
        `Un matériau hygroscopique fixe de la vapeur sans condensation.`,
        `Une paroi durable sèche plus vite qu’elle ne se mouille.`,
      ],
      sources: [
        `NF EN 15026 (évaluation du transfert d’humidité par simulation numérique)`,
        `NF EN ISO 12571 (propriétés de sorption hygroscopique)`,
        `NF EN ISO 15148 (coefficient d’absorption d’eau par immersion partielle)`,
        `NF DTU 31.2 (maisons et bâtiments à ossature bois)`,
        `Fiches Pathologie bâtiment de l’AQC`,
      ],
      questions: [
        { type: 'qcm', q: `En hiver, dans un mur à ossature bois, quelle source apporte en général le plus d’eau à l’isolant ?`,
          choix: [`L’air intérieur qui s’infiltre par un défaut d’étanchéité à l’air`, `La diffusion de vapeur à travers un frein-vapeur continu`, `La sorption de l’humidité intérieure par la plaque de plâtre`, `La vapeur extérieure qui traverse le pare-pluie`], bonne: 0,
          expl: `La convection transporte la vapeur avec l’air, concentrée en un point. Un petit défaut laissant passer 1 m³/h d’air à 20 °C et 50 % peut déposer près de 90 g d’eau par jour sur une surface à 0 °C, contre environ 3 g par jour diffusés à travers 1 m² de mur muni d’un frein-vapeur.` },
        { type: 'vf', q: `Un matériau hygroscopique peut voir sa teneur en eau augmenter sans qu’aucune condensation ne se produise.`, bonne: true,
          expl: `Vrai. Par sorption, les surfaces internes des pores fixent des molécules d’eau dès que l’humidité relative de l’air augmente. C’est ce qui permet au bois ou à la fibre de bois de tamponner l’humidité, et c’est aussi pourquoi leur teneur en eau doit être surveillée.` },
        { type: 'num', q: `Par un défaut d’étanchéité, 1,5 m³/h d’air intérieur à 20 °C et 50 % (8,6 g de vapeur par m³) atteint un panneau à 0 °C, où l’air saturé ne contient que 4,8 g/m³. Quelle masse d’eau peut au plus se déposer en 24 h ?`, reponse: 137, tol: 0.05, unite: 'g',
          expl: `1) Excès de vapeur par m³ d’air refroidi à 0 °C : 8,6 − 4,8 = 3,8 g/m³. 2) Volume d’air en 24 h : 1,5 × 24 = 36 m³. 3) Masse maximale déposée : 3,8 × 36 ≈ 137 g. C’est un maximum (tout l’air n’est pas refroidi jusqu’à saturation), mais l’ordre de grandeur montre pourquoi l’étanchéité à l’air prime sur le reste.` },
        { type: 'qcm', q: `Qu’est-ce que la capillarité dans un matériau de construction ?`,
          choix: [`Le transport d’eau liquide dans les pores fins sous l’effet de la tension superficielle`, `La diffusion de vapeur due à une différence de pression partielle`, `La fixation de molécules de vapeur sur les parois des pores`, `Le passage d’air humide par les fissures`], bonne: 0,
          expl: `La capillarité concerne l’eau liquide. Elle agit dans toutes les directions, y compris vers le haut (remontées capillaires), d’autant plus fortement que les pores sont fins. La fixation de vapeur sur les pores est la sorption ; le passage d’air est la convection.` },
        { type: 'qcm', q: `Laquelle de ces parois à ossature bois tolère le mieux un apport d’eau accidentel ?`,
          choix: [`Frein-vapeur intérieur continu, isolant fibreux, panneau extérieur très ouvert, bardage ventilé`, `Pare-vapeur intérieur, isolant fibreux, panneau extérieur fermé à la vapeur`, `Aucune membrane intérieure, isolant fibreux, enduit extérieur fermé`, `Plaque de plâtre sans membrane, isolant fibreux, OSB côté extérieur`], bonne: 0,
          expl: `La première limite l’entrée d’air et de vapeur côté chaud, puis laisse sécher vers l’extérieur (panneau ouvert, lame ventilée). La deuxième enferme l’eau entre deux couches fermées ; les deux dernières laissent entrer la vapeur et la bloquent côté froid.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 2
    {
      id: 'diffusion-vapeur',
      niveau: 2,
      titre: `Diffusion de vapeur : μ, Sd et membranes`,
      outil: 'paroi',
      materiau: 'frein-vapeur-hygro',
      bref: `<p>La résistance d’un matériau à la vapeur s’exprime par μ, sans unité ; celle d’une couche par Sd = μ · e, en mètres d’air équivalent. Les membranes vont du pare-pluie, très ouvert (Sd de quelques centimètres), au pare-vapeur, très fermé (plusieurs dizaines de mètres). Règle de base : une paroi doit être de plus en plus ouverte à la vapeur en allant vers l’extérieur. L’étanchéité à l’air est une autre fonction, encore plus importante.</p>`,
      sections: [
        {
          titre: `μ, Sd et perméance`,
          html: `<p>μ indique combien un matériau freine la vapeur par rapport à l’air immobile (μ = 1). Il se mesure à la coupelle selon la NF EN ISO 12572. Les essais en coupelle sèche et en coupelle humide donnent des valeurs différentes pour les matériaux hygroscopiques, dont le μ baisse quand l’humidité augmente.</p>
<div class="formule">S<sub>d</sub> = μ · e (m)<br>Perméance W = δ<sub>0</sub> / S<sub>d</sub> (kg/(m²·s·Pa)), avec δ<sub>0</sub> ≈ 2·10<sup>−10</sup> kg/(m·s·Pa)<br>Flux g = δ<sub>0</sub> · Δp / S<sub>d,tot</sub> ; S<sub>d,tot</sub> = somme des S<sub>d</sub> des couches</div>
<table><thead><tr><th>Couche (valeurs de la bibliothèque)</th><th>μ</th><th>e</th><th>S<sub>d</sub></th></tr></thead><tbody>
<tr><td>Plaque de plâtre</td><td>8</td><td>12,5 mm</td><td>0,10 m</td></tr>
<tr><td>Fibre de bois souple</td><td>2</td><td>145 mm</td><td>0,29 m</td></tr>
<tr><td>Fibre de bois rigide</td><td>3</td><td>60 mm</td><td>0,18 m</td></tr>
<tr><td>Enduit chaux-sable</td><td>10</td><td>20 mm</td><td>0,20 m</td></tr>
<tr><td>OSB</td><td>30 à 250</td><td>12 mm</td><td>0,36 à 3 m</td></tr>
<tr><td>Polystyrène extrudé</td><td>150</td><td>100 mm</td><td>15 m</td></tr>
<tr><td>Béton armé</td><td>100</td><td>160 mm</td><td>16 m</td></tr>
</tbody></table>
<p>145 mm de fibre de bois freinent moins la vapeur que 12 mm d’OSB : c’est le S<sub>d</sub> qui compte, pas l’épaisseur.</p>`,
        },
        {
          titre: `Les membranes`,
          html: `<table><thead><tr><th>Fonction</th><th>S<sub>d</sub> indicatif</th><th>Position</th></tr></thead><tbody>
<tr><td>Pare-vapeur</td><td>de l’ordre de 18 à 100 m ; bien davantage pour un film aluminium</td><td>Côté chaud de l’isolant</td></tr>
<tr><td>Frein-vapeur</td><td>2 à 5 m environ</td><td>Côté chaud</td></tr>
<tr><td>Frein-vapeur hygrovariable</td><td>de quelques dixièmes de mètre (ambiance humide) à une dizaine de mètres (ambiance sèche), selon les produits</td><td>Côté chaud</td></tr>
<tr><td>Pare-pluie</td><td>0,02 à 0,18 m</td><td>Côté froid, sous bardage ou couverture</td></tr>
</tbody></table>
<p><strong>Hygrovariable.</strong> Son S<sub>d</sub> dépend de l’humidité relative autour de la membrane. En hiver, cette ambiance est assez sèche : la membrane est fermée et protège l’isolant. En été, la vapeur repart vers l’intérieur et l’humidité augmente à son contact : elle s’ouvre et laisse la paroi sécher vers la pièce.</p>
<p><strong>Pare-pluie.</strong> Il protège l’isolant du vent et de l’eau qui franchit le bardage, tout en restant très ouvert pour ne pas bloquer le séchage. Pour les murs à ossature bois, la NF DTU 31.2 limite son S<sub>d</sub> à 0,18 m. Un panneau de fibre de bois rigide peut assurer cette fonction si son évaluation technique le prévoit.</p>
<div class="attention"><strong>À éviter.</strong> Un frein-vapeur hygrovariable dans une pièce constamment humide (piscine, local de séchage) : il reste ouvert et ne protège plus. Un film fermé côté extérieur « pour protéger l’isolant » : c’est un piège à condensation.</div>`,
        },
        {
          titre: `De plus en plus ouvert vers l’extérieur`,
          html: `<p>En hiver, la vapeur va de l’intérieur chaud vers l’extérieur froid. Si une couche froide est plus fermée que les couches chaudes, la vapeur s’accumule devant elle, là où la température est basse : c’est la condensation. D’où la règle : S<sub>d</sub> élevé côté intérieur, S<sub>d</sub> de plus en plus faible vers l’extérieur.</p>
<p>Un repère pratique souvent cité demande que le S<sub>d</sub> des couches situées côté intérieur de l’isolant soit au moins 5 fois celui des couches situées côté extérieur. Ce n’est qu’un repère de prédimensionnement : la méthode de Glaser ou un calcul dynamique doivent confirmer.</p>
<div class="exemple"><strong>Exemple.</strong> Mur à ossature : plaque de plâtre (0,10 m) et frein-vapeur (3 m) côté intérieur, soit 3,1 m. Côté extérieur, fibre de bois rigide de 60 mm : 0,18 m. Rapport ≈ 17 : la règle est largement respectée.<br>Avec un OSB de 12 mm à l’extérieur (μ = 100, S<sub>d</sub> = 1,2 m) et un pare-pluie (0,05 m), le rapport tombe à 3,1 / 1,25 ≈ 2,5 : il faut un pare-vapeur ou un parement extérieur plus ouvert (voir la fiche sur la méthode de Glaser).</div>
<div class="attention"><strong>À éviter.</strong> Appliquer la règle sans réfléchir aux parois fermées par nature côté extérieur : toiture-terrasse à structure bois sous étanchéité, toiture végétalisée, mur enterré. Elles demandent une conception spécifique et, souvent, un calcul dynamique.</div>`,
        },
        {
          titre: `Étanchéité à l’air et étanchéité à la vapeur`,
          html: `<p>L’étanchéité à l’air empêche l’air de traverser la paroi par des fuites ; l’étanchéité à la vapeur limite la diffusion à travers la matière. Ce sont deux fonctions différentes, souvent assurées par la même membrane.</p>
<ul>
<li>Une plaque de plâtre aux joints traités arrête une bonne part des fuites d’air, mais reste très ouverte à la vapeur (S<sub>d</sub> ≈ 0,1 m).</li>
<li>Un pare-vapeur percé garde son S<sub>d</sub> élevé, mais laisse passer l’air, donc beaucoup de vapeur.</li>
</ul>
<p>Une membrane ne vaut que par sa continuité : lés recouverts et collés, raccords aux menuiseries, aux planchers et aux murs, traversées de gaines et boîtiers étanches. Un vide technique ménagé devant la membrane, côté intérieur, évite de la percer pour passer les réseaux.</p>`,
        },
        {
          titre: `L’OSB, un frein-vapeur imprévisible`,
          html: `<p>Les valeurs tabulées pour l’OSB sont de l’ordre de 30 à 50, alors que certains produits annoncent jusqu’à 200 ou 250. L’écart tient à la fabrication (densité, colle, épaisseur) et à l’humidité : comme le bois, l’OSB s’ouvre quand l’humidité augmente.</p>
<div class="exemple"><strong>Exemple.</strong> OSB de 15 mm : S<sub>d</sub> = 30 × 0,015 = 0,45 m dans le cas le plus ouvert, 250 × 0,015 = 3,75 m dans le cas le plus fermé. Le même panneau peut donc valoir à peine plus qu’une plaque de plâtre, ou autant qu’un frein-vapeur.</div>
<div class="attention"><strong>À éviter.</strong> Compter sur un OSB intérieur comme frein-vapeur sans connaître le μ du produit posé ni traiter ses joints. Placer un OSB côté extérieur sans vérification : il devient la couche la plus fermée du côté froid. En calcul, tester les deux bornes de la fourchette.</div>`,
        },
      ],
      retenir: [
        `Sd = μ · e : épaisseur d’air équivalente, en m ; les Sd des couches s’additionnent.`,
        `Pare-pluie : quelques centimètres ; frein-vapeur : quelques mètres ; pare-vapeur : quelques dizaines de mètres.`,
        `Une paroi doit être de plus en plus ouverte vers l’extérieur.`,
        `Étanchéité à l’air et à la vapeur sont deux fonctions distinctes ; la première prime.`,
        `Le μ de l’OSB varie énormément : utiliser la valeur du produit et tester les bornes.`,
      ],
      sources: [
        `NF EN ISO 12572 (propriétés de transmission de la vapeur d’eau, méthode de la coupelle)`,
        `NF EN ISO 10456 (valeurs thermiques et hygriques tabulées des matériaux)`,
        `NF EN 13986 (panneaux à base de bois utilisés dans la construction)`,
        `NF EN 13984 (feuilles souples utilisées comme pare-vapeur)`,
        `NF EN 13859-2 (écrans souples pour murs)`,
        `NF DTU 31.2 (maisons et bâtiments à ossature bois)`,
      ],
      questions: [
        { type: 'num', q: `Un panneau OSB de 18 mm a un μ de 100. Quel est son Sd ?`, reponse: 1.8, tol: 0.02, unite: 'm',
          expl: `Sd = μ × e = 100 × 0,018 m = 1,8 m : il freine la vapeur comme 1,8 m d’air immobile. Avec la fourchette de la bibliothèque (μ de 30 à 250), le même panneau donnerait de 0,54 m à 4,5 m. D’où l’importance de la valeur déclarée pour le produit réellement posé.` },
        { type: 'num', q: `Une paroi a un Sd total de 4 m et subit une différence de pression partielle de 800 Pa. Quel flux de vapeur la traverse par diffusion, en grammes par m² et par jour ? (δ0 = 2·10⁻¹⁰ kg/(m·s·Pa))`, reponse: 3.46, tol: 0.03, unite: 'g/(m²·j)',
          expl: `1) g = δ0 × Δp / Sd = 2·10⁻¹⁰ × 800 / 4 = 4·10⁻⁸ kg/(m²·s). 2) Sur une journée : 4·10⁻⁸ × 86 400 ≈ 3,46·10⁻³ kg, soit environ 3,5 g par m². La diffusion est un flux faible, mais continu tout l’hiver.` },
        { type: 'vf', q: `Une plaque de plâtre aux joints bien traités assure l’étanchéité à l’air ; elle fait donc aussi office de frein-vapeur.`, bonne: false,
          expl: `Faux. Étanchéité à l’air et résistance à la vapeur sont deux propriétés différentes. Une plaque de 12,5 mm (μ ≈ 8) n’a qu’un Sd d’environ 0,1 m : elle arrête une bonne part des fuites d’air, mais laisse diffuser la vapeur.` },
        { type: 'qcm', q: `Quelle composition, de l’intérieur vers l’extérieur, respecte la règle « de plus en plus ouvert vers l’extérieur » ?`,
          choix: [`Frein-vapeur (Sd 3 m), fibre de bois souple, pare-pluie (Sd 0,05 m)`, `Plaque de plâtre (Sd 0,1 m), fibre de bois souple, OSB (Sd 1,2 m)`, `Fibre de bois souple sans membrane intérieure, pare-vapeur (Sd 20 m) côté extérieur`, `Pare-pluie (Sd 0,05 m) côté intérieur, isolant, frein-vapeur côté extérieur`], bonne: 0,
          expl: `Seule la première fait décroître le Sd de l’intérieur vers l’extérieur : 3 m, puis 0,29 m pour 145 mm de fibre souple, puis 0,05 m. Dans les autres, la couche la plus fermée est du côté froid et la vapeur s’accumule devant elle.` },
        { type: 'qcm', q: `Comment se comporte un frein-vapeur hygrovariable ?`,
          choix: [`Son Sd baisse quand l’humidité qui l’entoure augmente : fermé en hiver, plus ouvert en été`, `Son Sd augmente avec l’humidité : il se ferme en été`, `Son Sd est constant, mais il absorbe l’eau de condensation`, `Il est étanche à la vapeur mais laisse passer l’air`], bonne: 0,
          expl: `En hiver, l’ambiance autour de la membrane est relativement sèche : Sd élevé (plusieurs mètres), l’isolant est protégé. En été, la vapeur repart vers l’intérieur, l’humidité augmente au contact de la membrane et son Sd chute (quelques dixièmes de mètre) : la paroi peut sécher vers la pièce.` },
      ],
    },
    {
      id: 'methode-glaser',
      niveau: 2,
      titre: `La méthode de Glaser`,
      outil: 'paroi',
      bref: `<p>La méthode de Glaser vérifie, en régime permanent, si la vapeur qui diffuse à travers une paroi peut y condenser. Elle compare la pression partielle de vapeur, qui varie en ligne droite en fonction du Sd cumulé, à la pression de saturation tirée du profil de température. Simple et rapide, elle sert à comparer des compositions et à repérer une erreur d’ordre des couches. Elle ignore la capillarité, la sorption et la pluie : pour les biosourcés, elle est souvent pénalisante, parfois trompeuse.</p>`,
      sections: [
        {
          titre: `Principe en quatre étapes`,
          html: `<ol>
<li><strong>Température</strong> : elle varie linéairement avec la résistance thermique cumulée depuis l’intérieur.</li>
<li><strong>Pression de saturation</strong> : calculée à chaque interface, et dans les couches épaisses, avec les formules de la fiche sur l’air humide.</li>
<li><strong>Pression partielle</strong> : elle varie linéairement avec le S<sub>d</sub> cumulé, de p<sub>i</sub> à p<sub>e</sub>.</li>
<li><strong>Comparaison</strong> : si p reste partout sous p<sub>sat</sub>, pas de condensation. Sinon, le profil réel de p ne peut pas dépasser p<sub>sat</sub> : il touche la courbe au plan de condensation, et la différence entre flux entrant et flux sortant donne la quantité condensée.</li>
</ol>
<div class="formule">θ<sub>j</sub> = θ<sub>i</sub> − (θ<sub>i</sub> − θ<sub>e</sub>) · R<sub>j</sub> / R<sub>T</sub><br>p<sub>j</sub> = p<sub>i</sub> − (p<sub>i</sub> − p<sub>e</sub>) · S<sub>d,j</sub> / S<sub>d,T</sub><br>g<sub>c</sub> = δ<sub>0</sub> · [(p<sub>i</sub> − p<sub>sat,c</sub>) / S<sub>d,i→c</sub> − (p<sub>sat,c</sub> − p<sub>e</sub>) / S<sub>d,c→e</sub>]</div>
<p>R<sub>j</sub> et S<sub>d,j</sub> sont cumulés depuis l’intérieur jusqu’à l’interface j ; R<sub>T</sub> inclut les résistances superficielles ; c désigne le plan de condensation.</p>`,
        },
        {
          titre: `Conditions de calcul`,
          html: `<p>La version simplifiée, utilisée pour comparer des parois, retient une période d’hiver froide en conditions constantes, par exemple intérieur 20 °C et 50 %, extérieur −5 °C et 80 %. Le résultat dépend beaucoup de ces hypothèses, surtout de l’humidité intérieure, qui doit refléter l’usage réel : une salle d’eau ou un logement suroccupé dépassent largement 50 %.</p>
<p>La NF EN ISO 13788 remplace ces conditions fixes par un calcul mois par mois sur une année :</p>
<ul>
<li>climat extérieur en moyennes mensuelles de température et d’humidité ;</li>
<li>humidité intérieure fixée, ou déduite de classes d’hygrométrie qui ajoutent un excès de vapeur dépendant de la température extérieure ;</li>
<li>pour chaque mois, quantité condensée ou évaporée, cumulée d’un mois à l’autre à partir du premier mois de condensation ;</li>
<li>conclusion : paroi sans condensation, ou condensation qui s’évapore entièrement sur l’année et reste en quantité admissible pour les matériaux concernés.</li>
</ul>`,
        },
        {
          titre: `Exemple : mur à ossature avec et sans frein-vapeur`,
          html: `<p>Intérieur 20 °C et 50 % (p<sub>i</sub> ≈ 1 168 Pa) ; extérieur −5 °C et 80 % (p<sub>e</sub> = 0,8 × 401 ≈ 321 Pa). R<sub>si</sub> = R<sub>se</sub> = 0,13 m²·K/W (bardage ventilé, non compté). Valeurs de la bibliothèque : plaque de plâtre 13 mm (R = 0,05 ; S<sub>d</sub> = 0,10 m), frein-vapeur éventuel (S<sub>d</sub> = 3 m), fibre de bois souple 145 mm (R = 3,82 ; S<sub>d</sub> = 0,29 m), puis :</p>
<ul>
<li><strong>Mur A</strong> : OSB 12 mm (R = 0,09 ; S<sub>d</sub> = 1,2 m) et pare-pluie (S<sub>d</sub> = 0,05 m) ; R<sub>T</sub> = 4,22.</li>
<li><strong>Mur B</strong> : fibre de bois rigide 60 mm (R = 1,43 ; S<sub>d</sub> = 0,18 m) ; R<sub>T</sub> = 5,56.</li>
</ul>
<p>Interface critique : isolant / panneau extérieur, à R cumulé = 0,13 + 0,05 + 3,82 = 4,00. Mur A : θ = 20 − 25 × 4,00 / 4,22 ≈ −3,7 °C, d’où p<sub>sat</sub> ≈ 449 Pa (formule sous 0 °C). Mur B : θ = 20 − 25 × 4,00 / 5,56 ≈ 2,0 °C, d’où p<sub>sat</sub> ≈ 706 Pa. Pression partielle : mur A sans frein-vapeur, p = 1 168 − 847 × 0,394 / 1,644 ≈ 965 Pa ; les autres cas se calculent de même.</p>
<table><thead><tr><th>Interface isolant / panneau</th><th>θ</th><th>p<sub>sat</sub></th><th>p sans frein-vapeur</th><th>p avec frein-vapeur</th></tr></thead><tbody>
<tr><td>Mur A (OSB extérieur)</td><td>−3,7 °C</td><td>449 Pa</td><td>965 Pa : condensation</td><td>549 Pa : condensation</td></tr>
<tr><td>Mur B (fibre rigide extérieure)</td><td>2,0 °C</td><td>706 Pa</td><td>587 Pa : pas de condensation</td><td>364 Pa : pas de condensation</td></tr>
</tbody></table>
<div class="exemple"><strong>Lecture.</strong> Mur A sans frein-vapeur : g<sub>c</sub> = 2·10<sup>−10</sup> × [(1 168 − 449) / 0,394 − (449 − 321) / 1,25] ≈ 3,4·10<sup>−7</sup> kg/(m²·s), soit environ 30 g/(m²·jour) de givre, près de 1,8 kg/m² en 60 jours. Avec frein-vapeur, le flux condensé tombe à environ 1,9 g/(m²·jour) : 15 fois moins, mais pas zéro. Un pare-vapeur (S<sub>d</sub> = 20 m) donnerait p ≈ 370 Pa, sous les 449 Pa. Le mur B, ouvert vers l’extérieur et dont l’interface est réchauffée par la fibre rigide, ne condense pas, même sans frein-vapeur ; celui-ci reste utile pour la marge et pour l’étanchéité à l’air.</div>
<div class="attention"><strong>À éviter.</strong> Tracer la pression partielle en fonction de l’épaisseur réelle : la droite n’existe qu’en fonction du S<sub>d</sub> cumulé. Oublier de vérifier l’intérieur des couches épaisses, où la courbe de p<sub>sat</sub> peut passer sous la droite entre deux interfaces.</div>`,
        },
        {
          titre: `Limites de la méthode`,
          html: `<ul>
<li>Régime permanent ou moyennes mensuelles : pas d’inertie hygrique ni de variations journalières.</li>
<li>Diffusion seule : la capillarité, qui redistribue l’eau liquide et accélère le séchage, est ignorée.</li>
<li>Pas de sorption : un matériau hygroscopique qui stocke temporairement de l’eau sans dommage est traité comme s’il condensait.</li>
<li>Ni pluie battante, ni rayonnement solaire, ni eau de construction, ni convection par les fuites d’air.</li>
<li>μ constants, alors qu’ils varient avec l’humidité (bois, OSB, membranes hygrovariables).</li>
</ul>
<p>Conséquence : pour une paroi biosourcée ouverte et capillaire, Glaser surestime souvent le risque. Pour un mur ancien exposé à la pluie et isolé par l’intérieur, elle peut au contraire le sous-estimer, puisqu’elle ignore la principale source d’eau. Dans ces cas, le calcul dynamique selon la NF EN 15026 prend le relais (fiche suivante).</p>`,
        },
      ],
      retenir: [
        `Température en fonction du R cumulé, pression partielle en fonction du Sd cumulé.`,
        `Il y a condensation quand la droite de p dépasse la courbe de psat.`,
        `Un panneau fermé côté froid exige un côté intérieur beaucoup plus fermé.`,
        `NF EN ISO 13788 : bilan mensuel sur un an ; une condensation qui s’évapore entièrement peut être admise.`,
        `Glaser ignore capillarité, sorption, pluie et dynamique : pénalisante ou trompeuse pour les biosourcés et le bâti ancien.`,
      ],
      sources: [
        `NF EN ISO 13788 (calcul mensuel de la condensation dans la masse)`,
        `NF EN ISO 6946 (résistances thermiques et résistances superficielles)`,
        `NF EN ISO 10456 (valeurs de calcul des matériaux)`,
        `NF EN ISO 12572 (mesure du facteur μ)`,
      ],
      questions: [
        { type: 'num', q: `Dans un calcul de Glaser, une interface est à 2,0 °C. Quelle est la pression de saturation à cet endroit ?`, reponse: 705, tol: 0.02, unite: 'Pa',
          expl: `θ ≥ 0 °C, donc psat = 610,5 · exp(17,269 × 2 / (237,3 + 2)). 17,269 × 2 = 34,54 ; 34,54 / 239,3 ≈ 0,1443 ; exp(0,1443) ≈ 1,155 ; 610,5 × 1,155 ≈ 705 Pa.` },
        { type: 'num', q: `Mur sans frein-vapeur : pi = 1 168 Pa, pe = 321 Pa, Sd total = 1,644 m. L’interface isolant / OSB se trouve à un Sd cumulé de 0,394 m depuis l’intérieur. Quelle pression partielle donne la droite de Glaser à cette interface ?`, reponse: 965, tol: 0.02, unite: 'Pa',
          expl: `p = pi − (pi − pe) × Sd,cumulé / Sd,total = 1 168 − (1 168 − 321) × 0,394 / 1,644 = 1 168 − 847 × 0,2397 ≈ 1 168 − 203 = 965 Pa. À −3,7 °C, psat ≈ 449 Pa : la droite dépasse largement la saturation, il y a condensation (en givre) à cette interface.` },
        { type: 'vf', q: `Si la droite de pression partielle reste partout sous la courbe de pression de saturation, la méthode de Glaser ne prévoit aucune condensation dans la paroi.`, bonne: true,
          expl: `Vrai, pour les conditions choisies. Il faut toutefois vérifier aussi l’intérieur des couches épaisses, et garder en tête que la méthode ignore la pluie, les fuites d’air et l’eau de construction.` },
        { type: 'qcm', q: `Lequel de ces phénomènes la méthode de Glaser prend-elle en compte ?`,
          choix: [`La diffusion de vapeur en régime permanent`, `Le transport capillaire de l’eau liquide`, `Le stockage d’humidité par sorption`, `L’humidification par la pluie battante`], bonne: 0,
          expl: `Glaser ne traite que la diffusion de vapeur, en régime permanent ou mois par mois. Capillarité, sorption et pluie sont ignorées : c’est pourquoi elle pénalise souvent les parois biosourcées et peut sous-estimer le risque d’un mur exposé à la pluie.` },
        { type: 'qcm', q: `Dans le mur à OSB extérieur de l’exemple, quelle modification supprime la condensation prévue par Glaser ?`,
          choix: [`Remplacer l’OSB extérieur par un panneau de fibre de bois rigide de 60 mm`, `Remplacer le pare-pluie par un film fermé à la vapeur`, `Supprimer la plaque de plâtre intérieure`, `Doubler l’épaisseur de l’OSB extérieur`], bonne: 0,
          expl: `La fibre de bois rigide est bien plus ouverte (Sd 0,18 m contre 1,2 m) et réchauffe l’interface grâce à sa résistance thermique : à 2,0 °C, psat ≈ 706 Pa, au-dessus de la pression partielle (587 Pa sans frein-vapeur). Fermer davantage l’extérieur ou ouvrir l’intérieur aggrave la situation.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 3
    {
      id: 'hygrothermie-dynamique',
      niveau: 3,
      titre: `Sorption, capacité tampon et calcul dynamique`,
      materiau: 'enduit-terre',
      bref: `<p>Les matériaux poreux stockent l’humidité : leur teneur en eau suit l’humidité de l’air selon leur isotherme de sorption, puis grimpe quand l’eau liquide s’en mêle. Ce stockage amortit les pics d’humidité intérieure et protège temporairement les parois, mais une teneur en eau durablement élevée ouvre la voie aux moisissures et aux pourritures. Le calcul hygrothermique dynamique selon la NF EN 15026 simule heure par heure, sur plusieurs années, ces transferts couplés de chaleur et d’humidité. C’est l’outil de l’ingénieur pour les parois que Glaser ne sait pas juger.</p>`,
      sections: [
        {
          titre: `Isotherme de sorption`,
          html: `<p>L’isotherme donne la teneur en eau d’équilibre d’un matériau en fonction de l’humidité relative, à température fixée ; elle se mesure selon la NF EN ISO 12571. On y distingue trois domaines :</p>
<ul>
<li><strong>Hygroscopique</strong>, jusqu’à environ 90 à 95 % HR : l’eau se fixe sur les parois des pores.</li>
<li><strong>Capillaire</strong>, au-delà : les pores fins se remplissent d’eau liquide, jusqu’à la saturation libre atteinte au contact de l’eau.</li>
<li><strong>Sursaturé</strong> : remplissage des plus gros pores, par condensation prolongée ou sous pression.</li>
</ul>
<p>La courbe de désorption est au-dessus de celle d’adsorption (hystérésis). Pour un bois résineux, la teneur en eau d’équilibre est voisine de 12 % à 65 % HR et 20 °C ; la saturation des fibres se situe vers 25 à 30 %.</p>
<div class="exemple"><strong>Exemple.</strong> 145 mm de fibre de bois souple à 50 kg/m³ représentent 7,25 kg de matière par m². Si sa teneur en eau passe d’environ 8 % (vers 50 % HR) à environ 14 % (vers 80 % HR), elle stocke 0,06 × 7,25 ≈ 0,44 kg d’eau par m², sans eau liquide. Une laine minérale de même épaisseur n’en stocke presque pas : l’excès de vapeur y condense plus vite sur la face froide.</div>`,
        },
        {
          titre: `Teneur en eau critique et moisissures`,
          html: `<ul>
<li><strong>Moisissures</strong> en surface ou aux interfaces : elles se développent quand l’humidité relative reste longtemps au-dessus d’environ 75 à 80 %, d’autant plus vite qu’il fait chaud et que le support est nutritif (bois, papier, fibres végétales, poussières).</li>
<li><strong>Pourriture</strong> du bois : elle demande de l’eau dans les cellules ; on retient en pratique une teneur en eau massique d’environ 20 % à ne pas dépasser durablement pour le bois de structure.</li>
</ul>
<div class="formule">u = (m<sub>humide</sub> − m<sub>sec</sub>) / m<sub>sec</sub> (teneur en eau massique, en %)</div>
<p>Les modèles de croissance fongique (courbes isoplèthes, indices de moisissure) combinent humidité, température, durée et sensibilité du support. Ils remplacent un seuil unique par un critère plus réaliste.</p>
<div class="attention"><strong>À éviter.</strong> Juger une paroi sur l’humidité maximale atteinte une heure dans l’année. Ce qui compte, c’est la durée passée au-dessus des seuils et la tendance d’une année sur l’autre.</div>`,
        },
        {
          titre: `Capacité tampon hydrique (MBV)`,
          html: `<p>La MBV mesure la quantité d’eau qu’un parement échange avec l’air lors de variations journalières d’humidité. Le protocole Nordtest alterne 8 h à 75 % HR et 16 h à 33 % HR ; le résultat s’exprime en grammes par m² de surface et par point d’humidité relative.</p>
<table><thead><tr><th>Classe (protocole Nordtest)</th><th>MBV en g/(m²·%HR)</th></tr></thead><tbody>
<tr><td>Négligeable</td><td>moins de 0,2</td></tr>
<tr><td>Limitée</td><td>0,2 à 0,5</td></tr>
<tr><td>Modérée</td><td>0,5 à 1</td></tr>
<tr><td>Bonne</td><td>1 à 2</td></tr>
<tr><td>Excellente</td><td>plus de 2</td></tr>
</tbody></table>
<p>Ordres de grandeur indicatifs : béton et plaque de plâtre plutôt dans les classes limitée à modérée, bois massif autour de 1, enduits terre et béton de chanvre souvent dans les classes bonne à excellente. Seuls les premiers millimètres participent aux échanges journaliers : une peinture filmogène ou un vernis peut annuler l’effet d’un enduit terre.</p>`,
        },
        {
          titre: `Le calcul dynamique selon la NF EN 15026`,
          html: `<p>La norme décrit les équations des transferts couplés de chaleur et d’humidité : conduction, chaleur latente, diffusion de vapeur, transport liquide et stockage. Les transferts d’air à travers la paroi n’y figurent pas et se traitent à part, par exemple comme une source d’humidité ajoutée. Les logiciels doivent être validés, notamment sur le cas de référence de la norme.</p>
<ul>
<li><strong>Données matériaux</strong>, couche par couche : masse volumique, porosité, chaleur spécifique, λ selon la teneur en eau, isotherme de sorption, μ selon l’humidité, coefficient d’absorption d’eau (NF EN ISO 15148) ou coefficients de transport liquide.</li>
<li><strong>Conditions aux limites</strong> : climat extérieur horaire (température, humidité, rayonnement solaire et de grande longueur d’onde, pluie, vent pour la pluie battante), conditions intérieures selon l’usage, conditions initiales (eau de construction).</li>
<li><strong>Déroulement</strong> : simulation sur plusieurs années jusqu’à un régime périodique, sur l’orientation la plus défavorable (souvent la plus exposée à la pluie, ou la moins ensoleillée).</li>
<li><strong>Critères d’analyse</strong> : teneur en eau totale stable d’une année à l’autre ; teneur en eau de chaque couche sous sa valeur critique ; humidité aux interfaces sensibles compatible avec l’absence de moisissure ; pas de gel dans une couche mouillée ; séchage de l’eau de construction en un délai raisonnable.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Faire confiance à un résultat sans examiner les données d’entrée : un μ ou une isotherme mal choisis, un climat non représentatif ou une humidité intérieure sous-estimée changent tout. Une étude sérieuse teste la sensibilité aux hypothèses principales.</div>`,
        },
        {
          titre: `Quand ce calcul est-il nécessaire ?`,
          html: `<ul>
<li>Isolation par l’intérieur de murs anciens capillaires, surtout exposés à la pluie battante.</li>
<li>Parois fermées côté extérieur : toitures-terrasses ou végétalisées à structure bois, panneau extérieur peu ouvert, revêtement étanche.</li>
<li>Parois biosourcées hors des solutions décrites par les NF DTU, règles professionnelles ou avis techniques.</li>
<li>Locaux à forte hygrométrie, climats de montagne, parois enterrées.</li>
<li>Cas où Glaser signale une condensation que l’on pense absorbable, ou n’en signale pas alors qu’une source d’eau liquide existe.</li>
</ul>`,
        },
      ],
      retenir: [
        `L’isotherme de sorption relie la teneur en eau d’un matériau à l’humidité relative.`,
        `Moisissures : durée passée au-dessus d’environ 80 % HR ; bois : rester sous environ 20 % de teneur en eau.`,
        `La MBV mesure l’aptitude d’un parement à amortir l’humidité intérieure.`,
        `NF EN 15026 : simulation horaire sur plusieurs années, avec pluie, soleil et capillarité.`,
        `Un calcul dynamique ne vaut que par ses données d’entrée.`,
      ],
      sources: [
        `NF EN 15026 (évaluation du transfert d’humidité par simulation numérique)`,
        `NF EN ISO 12571 (propriétés de sorption hygroscopique)`,
        `NF EN ISO 15148 (coefficient d’absorption d’eau par immersion partielle)`,
        `NF EN ISO 12572 (propriétés de transmission de la vapeur d’eau)`,
        `NF EN ISO 15927-3 (indice de pluie battante à partir de données horaires de vent et de pluie)`,
        `Protocole Nordtest de mesure de la capacité tampon hydrique (MBV)`,
      ],
      questions: [
        { type: 'qcm', q: `Que représente l’isotherme de sorption d’un matériau ?`,
          choix: [`Sa teneur en eau d’équilibre en fonction de l’humidité relative, à température fixée`, `Sa conductivité thermique en fonction de la température`, `L’évolution de son μ avec l’épaisseur`, `La quantité d’eau absorbée par immersion en fonction du temps`], bonne: 0,
          expl: `L’isotherme relie l’humidité relative de l’air à la teneur en eau d’équilibre du matériau ; c’est une donnée indispensable au calcul dynamique. L’absorption d’eau par immersion en fonction du temps fournit un autre paramètre, le coefficient d’absorption d’eau.` },
        { type: 'vf', q: `Une simulation selon la NF EN 15026 se conduit sur plusieurs années, jusqu’à ce que la teneur en eau de la paroi suive un cycle annuel stable.`, bonne: true,
          expl: `Vrai. La première année dépend des conditions initiales, notamment de l’eau de construction. On poursuit jusqu’à un régime périodique ; une teneur en eau qui augmente encore d’une année à l’autre signale une accumulation inacceptable.` },
        { type: 'num', q: `Une pièce comporte 30 m² d’enduit terre de MBV 2 g/(m²·%HR). Lors d’un pic, l’humidité relative monte de 20 points. Quelle masse d’eau ces enduits peuvent-ils absorber, en première approche ?`, reponse: 1.2, tol: 0.05, unite: 'kg',
          expl: `Masse ≈ MBV × surface × variation d’humidité = 2 × 30 × 20 = 1 200 g, soit 1,2 kg. C’est une estimation : la MBV est mesurée pour un cycle de 8 h humide et 16 h sec, et la relation n’est pas parfaitement linéaire. L’ordre de grandeur montre qu’un parement hygroscopique peut absorber la vapeur de plusieurs douches.` },
        { type: 'qcm', q: `Laquelle de ces données n’est pas nécessaire à un calcul hygrothermique dynamique de paroi ?`,
          choix: [`La classe de réaction au feu des matériaux`, `L’isotherme de sorption de chaque couche`, `Le coefficient d’absorption d’eau liquide`, `Les données horaires de pluie et de vent`], bonne: 0,
          expl: `Le calcul a besoin des propriétés hygriques et thermiques (isotherme, μ selon l’humidité, transport liquide, λ, ρ, c) et du climat horaire, pluie et vent compris. La réaction au feu est une exigence de sécurité, sans rôle dans les transferts d’humidité.` },
        { type: 'num', q: `Un échantillon de bois pèse 550 g ; après séchage complet à l’étuve, il pèse 470 g. Quelle est sa teneur en eau massique ?`, reponse: 17, tol: 0.03, unite: '%',
          expl: `u = (m humide − m sec) / m sec = (550 − 470) / 470 = 80 / 470 ≈ 0,170, soit 17 %. On rapporte l’eau à la masse sèche, pas à la masse humide : 80 / 550 donnerait 14,5 %, une erreur fréquente. 17 % reste sous le repère d’environ 20 % à ne pas dépasser durablement.` },
      ],
    },
    {
      id: 'bati-ancien',
      niveau: 3,
      titre: `Bâti ancien : isoler sans créer de pathologie`,
      materiau: 'enduit-chaux',
      bref: `<p>Les murs anciens en pierre, en terre ou en pan de bois n’ont pas de coupure de capillarité : ils reçoivent l’eau du sol et de la pluie et la rendent par évaporation, à travers des mortiers et des enduits à la chaux ou à la terre. Cet équilibre est rompu par un enduit ciment, un sol étanche au pied du mur ou un isolant intérieur fermé. Isoler sans pathologie demande d’abord un diagnostic et le traitement des sources d’eau, puis des matériaux capillaires et hygroscopiques en épaisseur raisonnable, avec une attention particulière aux têtes de poutres.</p>`,
      sections: [
        {
          titre: `Le mur ancien, un système qui gère l’eau liquide`,
          html: `<p>Maçonneries de pierre hourdées à la chaux ou à la terre, murs en pisé ou en bauge, pans de bois remplis de torchis ou de briques : ces murs sont poreux et capillaires. L’eau y entre par le pied (remontées capillaires), par la façade (pluie battante) et parfois par le haut (couronnement, gouttières défaillantes). Elle migre surtout sous forme liquide et ressort par évaporation sur les deux faces.</p>
<div class="exemple"><strong>Exemple.</strong> Mur de pierre calcaire de 50 cm, μ = 30 : S<sub>d</sub> = 30 × 0,50 = 15 m, proche d’un pare-vapeur. Ce mur n’est donc pas « ouvert à la vapeur » au sens du S<sub>d</sub> : son humidité circule surtout par capillarité et s’évapore en surface. Un calcul limité à la diffusion ne peut pas décrire son comportement.</div>
<p>Les remontées capillaires montent jusqu’à ce que l’évaporation équilibre l’apport : de quelques dizaines de centimètres à plus d’un mètre. Elles déposent des sels là où l’eau s’évapore : efflorescences, enduits qui se désagrègent.</p>`,
        },
        {
          titre: `Ce qui dérègle l’équilibre`,
          html: `<ul>
<li><strong>Enduit ou joints au ciment</strong> : rigides, ils microfissurent ; l’eau de pluie entre par les fissures, mais ressort mal, car le ciment ramène peu l’eau liquide vers la surface. L’eau s’accumule derrière l’enduit, avec sels et dégâts du gel.</li>
<li><strong>Sol étanche au pied du mur</strong> (dallage béton intérieur, enrobé ou trottoir extérieur) : l’évaporation se reporte sur le mur et les remontées montent plus haut.</li>
<li><strong>Isolant intérieur fermé et non capillaire</strong> (polystyrène collé, mousse à parement aluminium, doublage avec pare-vapeur sur un mur humide) : le mur ne sèche plus vers l’intérieur, et l’eau qui atteint l’interface ne peut plus être redistribuée.</li>
<li><strong>Peintures filmogènes</strong>, intérieures ou extérieures : même effet, à moindre échelle.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Oublier que toute isolation par l’intérieur refroidit la maçonnerie en hiver : elle sèche moins vite, reste plus humide et devient plus sensible au gel côté façade. Plus l’isolant est épais, plus l’effet est marqué. Sur un mur exposé à la pluie battante, c’est souvent le premier risque, devant la condensation.</div>`,
        },
        {
          titre: `Isolation intérieure compatible`,
          html: `<p>Principe : des matériaux hygroscopiques et capillaires, en contact continu avec le mur, sans lame d’air où l’air intérieur circulerait. Ils laissent le mur sécher vers l’intérieur et redistribuent l’eau qui atteint l’interface.</p>
<ul>
<li><strong>Enduits isolants</strong> chaux-chanvre ou chaux-liège, de quelques centimètres : gain modeste mais très sûr, qui supprime l’effet de paroi froide.</li>
<li><strong>Béton de chanvre</strong> projeté ou banché contre le mur : régulateur hygrique et capillaire, en continuité avec la maçonnerie.</li>
<li><strong>Fibre de bois</strong> : panneaux rigides collés sur un enduit de dressage puis enduits, ou panneaux souples plaqués contre le mur entre montants, avec un <strong>frein-vapeur hygrovariable</strong> qui limite l’entrée de vapeur en hiver et laisse sécher vers la pièce en été.</li>
</ul>
<p>On vise une résistance thermique modérée, validée par calcul, plutôt que la performance maximale. Les règles de mise en œuvre de chaque matériau figurent dans le module Biosourcés. Quand la façade le permet, l’isolation par l’extérieur avec un isolant ouvert et capillaire est plus favorable : elle garde le mur au chaud.</p>`,
        },
        {
          titre: `Points singuliers`,
          html: `<ul>
<li><strong>Têtes de poutres</strong> encastrées : après isolation intérieure, elles se trouvent dans une maçonnerie plus froide et plus humide, avec un risque de pourriture si la façade reçoit de la pluie. Vérifier leur état, ne pas les enfermer dans un matériau fermé, soigner l’étanchéité à l’air autour de chaque poutre ; dans les cas sensibles, suivre leur humidité ou faire un calcul dynamique.</li>
<li><strong>Planchers et refends</strong> : l’isolation s’interrompt et crée des ponts thermiques à surface froide ; un retour d’isolant limite condensation et moisissures (ponts thermiques : voir le module Bases).</li>
<li><strong>Embrasures, pieds de mur, réseaux</strong> : retours d’isolant, traversées étanches à l’air.</li>
</ul>`,
        },
        {
          titre: `Démarche de diagnostic`,
          html: `<ol>
<li><strong>Comprendre</strong> : époque, matériaux, modifications successives (enduits refaits, sols bétonnés).</li>
<li><strong>Observer</strong> : hauteur des traces d’humidité, efflorescences, enduits soufflés, gouttières, pente du terrain, exposition aux vents de pluie.</li>
<li><strong>Mesurer</strong> : humidimètre en valeurs relatives seulement (les sels faussent les lectures), prélèvements pesés avant et après séchage pour une teneur en eau fiable, enregistrement de l’ambiance intérieure, thermographie en hiver.</li>
<li><strong>Traiter les causes</strong> : évacuations d’eau, pied de mur, enduits et sols étanches remplacés par des solutions ouvertes, ventilation ; puis laisser sécher. Injections et procédés électriques contre les remontées ont une efficacité variable et ne viennent qu’après ce diagnostic.</li>
<li><strong>Choisir l’isolation</strong>, avec un calcul dynamique (NF EN 15026) dès que le mur est exposé à la pluie ou que l’isolant est épais.</li>
</ol>
<p>Ressources publiques françaises sur le sujet : centre de ressources CREBA, travaux de recherche HYGROBA, fiches ATHEBA (voir les sources).</p>`,
        },
      ],
      retenir: [
        `Un mur ancien gère de l’eau liquide : il doit pouvoir sécher.`,
        `Enduit ciment, sol étanche et isolant fermé piègent l’eau dans le mur.`,
        `Traiter les sources d’eau avant d’isoler.`,
        `Isolants capillaires et hygroscopiques, au contact du mur, en épaisseur modérée.`,
        `Têtes de poutres et pluie battante : calcul dynamique conseillé.`,
      ],
      sources: [
        `Centre de ressources pour la réhabilitation responsable du bâti ancien (CREBA)`,
        `Programme de recherche HYGROBA sur le comportement hygrothermique des parois anciennes (rapports publics)`,
        `Fiches ATHEBA, amélioration thermique du bâti ancien`,
        `NF EN 16883 (lignes directrices pour l’amélioration de la performance énergétique des bâtiments historiques)`,
        `NF EN 15026 (évaluation du transfert d’humidité par simulation numérique)`,
        `Règles professionnelles d’exécution d’ouvrages en bétons de chanvre`,
      ],
      questions: [
        { type: 'qcm', q: `Pourquoi un enduit ciment pose-t-il problème sur un mur ancien en pierre hourdée à la chaux ?`,
          choix: [`Il microfissure et laisse entrer l’eau, mais la laisse mal ressortir : elle s’accumule derrière lui`, `Il est trop isolant et refroidit le mur`, `Il est beaucoup plus ouvert à la vapeur que la pierre`, `Il empêche le mur de capter la chaleur du soleil`], bonne: 0,
          expl: `Rigide, l’enduit ciment microfissure avec les mouvements du mur. L’eau de pluie entre dans les fissures, mais le ciment ramène mal l’eau liquide vers la surface où elle s’évaporerait. Le mur reste humide derrière l’enduit, avec dépôts de sels et dégâts du gel.` },
        { type: 'vf', q: `Sur un mur ancien sujet aux remontées capillaires, un doublage en polystyrène collé est sans risque, puisque le polystyrène ne craint pas l’eau.`, bonne: false,
          expl: `Faux. Le problème n’est pas l’isolant, mais le mur : privé de séchage vers l’intérieur et refroidi, il se charge davantage en eau. L’humidité monte plus haut, l’interface reste humide (moisissures, enduits dégradés) et les bois encastrés risquent de pourrir.` },
        { type: 'num', q: `Un mur ancien en pierre calcaire a 50 cm d’épaisseur et un μ de 30. Quel est son Sd ?`, reponse: 15, tol: 0.02, unite: 'm',
          expl: `Sd = μ × e = 30 × 0,50 = 15 m. Ce mur freine la vapeur presque comme un pare-vapeur. Il n’est pas « perspirant » au sens de la diffusion : son humidité circule surtout en phase liquide, par capillarité. D’où l’importance de matériaux capillaires à son contact.` },
        { type: 'qcm', q: `Pourquoi les têtes de poutres encastrées demandent-elles une attention particulière lors d’une isolation par l’intérieur ?`,
          choix: [`Elles se retrouvent dans une maçonnerie plus froide et plus humide, avec un risque de pourriture`, `Elles deviennent trop chaudes et se fendent`, `Elles rendent toute isolation du mur impossible`, `Elles conduisent la vapeur vers l’extérieur et assèchent le mur`], bonne: 0,
          expl: `L’isolant intérieur coupe l’apport de chaleur vers la maçonnerie : le mur et les abouts de poutres qui y sont scellés sont plus froids et sèchent moins vite. Si la façade reçoit de la pluie, la teneur en eau du bois peut dépasser durablement 20 % et la pourriture s’installer.` },
        { type: 'qcm', q: `Avant d’isoler un mur ancien humide, quelle est la première étape ?`,
          choix: [`Identifier et traiter les sources d’eau (évacuations, pied de mur, enduits et sols étanches), puis laisser sécher`, `Poser un pare-vapeur côté intérieur pour protéger l’isolant`, `Appliquer un hydrofuge sur toute la façade`, `Choisir l’isolant le plus performant pour réduire l’épaisseur`], bonne: 0,
          expl: `Isoler un mur mouillé enferme le problème. On répare d’abord ce qui apporte l’eau et ce qui empêche le séchage, puis on choisit une isolation compatible. Un pare-vapeur ou un hydrofuge appliqués d’emblée peuvent au contraire bloquer le séchage.` },
      ],
    },
  ],
});
