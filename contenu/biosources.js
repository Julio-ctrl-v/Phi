/*
 * Module Phi : Matériaux biosourcés.
 * Texte original. Valeurs indicatives, cohérentes avec contenu/materiaux.js.
 */
PHI.module({
  id: 'biosources',
  ordre: 3,
  titre: `Matériaux biosourcés`,
  resume: `Les isolants et matériaux issus de la biomasse et leurs compagnons géosourcés : origine, comportement thermique et hygrique, mise en œuvre, pathologies, assurance et réglementation.`,
  aide: `Ce module présente chaque famille de matériaux biosourcés, puis les règles transversales pour les choisir et les mettre en œuvre sans pathologie. La carte en tête de fiche donne les valeurs du matériau ; la fiche explique comment s’en servir.`,
  lexique: [
    { terme: `Biosourcé`, def: `Se dit d’un matériau issu en tout ou partie de la biomasse végétale ou animale (bois, paille, chanvre, lin, liège, laine…), y compris recyclée (papier, textiles). Beaucoup de produits ne sont que partiellement biosourcés à cause de leur liant.` },
    { terme: `Géosourcé`, def: `Matériau d’origine minérale, prélevé localement et peu transformé : terre crue, pierre, sable. Il ne stocke pas de carbone biogénique, mais demande peu d’énergie s’il n’est ni cuit ni stabilisé au ciment.` },
    { terme: `Carbone biogénique`, def: `Carbone retiré de l’atmosphère par la photosynthèse et fixé dans la biomasse. Il reste stocké dans le bâtiment tant que le matériau n’est ni brûlé ni décomposé.` },
    { terme: `FDES`, def: `Fiche de déclaration environnementale et sanitaire : déclaration environnementale d’un produit de construction établie selon la NF EN 15804 et son complément national, vérifiée par une tierce partie et publiée dans la base INIES. Elle alimente l’ACV de la RE2020.` },
    { terme: `ACERMI`, def: `Certification française des isolants thermiques. Elle atteste, par des essais et des contrôles réguliers, la conductivité thermique déclarée et d’autres caractéristiques d’usage du produit.` },
    { terme: `Avis technique`, def: `Avis formulé par un groupe spécialisé de la CCFAT (secrétariat assuré par le CSTB) sur l’aptitude à l’emploi d’un procédé non traditionnel. Il fixe un domaine d’emploi et des conditions de conception et de mise en œuvre.` },
    { terme: `DTA`, def: `Document technique d’application. Équivalent de l’Avis technique pour un produit déjà couvert par un marquage CE : il précise ses conditions d’emploi en France.` },
    { terme: `ATEx`, def: `Appréciation technique d’expérimentation délivrée par le CSTB pour un procédé innovant, sur un chantier donné ou pour une durée limitée, en attendant une évaluation plus complète.` },
    { terme: `Technique courante`, def: `Notion d’assurance construction : technique conforme à une norme homologuée (NF DTU), à des règles professionnelles acceptées par la C2P, ou procédé sous Avis technique, DTA ou ATEx favorable non mis en observation. Les autres techniques sont non courantes et se déclarent à l’assureur.` },
    { terme: `Règles professionnelles`, def: `Documents rédigés par une filière pour décrire la conception et la mise en œuvre d’une technique. Acceptées par la C2P, elles rendent cette technique courante pour les assureurs (paille en remplissage, béton de chanvre).` },
    { terme: `C2P`, def: `Commission Prévention Produits de l’AQC. Elle examine les règles professionnelles, suit la sinistralité des procédés sous Avis technique et peut mettre un procédé « en observation ».` },
    { terme: `Label « bâtiment biosourcé »`, def: `Label d’État volontaire créé en 2012. Depuis sa révision de 2024, il repose sur la quantité de carbone biogénique stocké par m² de surface de référence et sur le nombre de fonctions assurées par des produits biosourcés.` },
    { terme: `Chènevotte`, def: `Partie ligneuse broyée de la tige de chanvre. Isolant en vrac et granulat des bétons et enduits de chanvre.` },
    { terme: `Sarking`, def: `Isolation de toiture posée en continu au-dessus des chevrons, sous la couverture. Elle recouvre la charpente et supprime ses ponts thermiques.` },
  ],
  fiches: [
    // ------------------------------------------------------------------ niveau 1
    {
      id: 'biosources-definition',
      niveau: 1,
      titre: `Qu’est-ce qu’un matériau biosourcé ?`,
      bref: `<p>Un matériau biosourcé est issu de la biomasse : plantes, bois, fibres animales, ou matières recyclées qui en proviennent (papier, textiles). En isolation, les principaux sont la fibre de bois, la ouate de cellulose, la paille, le chanvre, le lin, le liège et la laine de mouton. Leur intérêt tient à trois points : ils stockent du carbone retiré de l’atmosphère, leur fabrication demande souvent peu d’énergie, et ils échangent de l’humidité avec l’air. Ils ne sont pas meilleurs en tout : chacun a un domaine d’emploi et des points de vigilance, surtout vis-à-vis de l’eau liquide.</p>`,
      sections: [
        {
          titre: `Définition et familles`,
          html: `<p>Le terme désigne un matériau dont tout ou partie de la matière vient du vivant. On distingue trois familles :</p>
<ul>
<li><strong>Végétale</strong> : bois et dérivés (fibre de bois, panneaux), pailles de céréales, chanvre, lin, liège, roseau, miscanthus…</li>
<li><strong>Animale</strong> : laine de mouton, plus rarement plumes ou autres fibres.</li>
<li><strong>Recyclée</strong> : ouate de cellulose (papier), isolants en textiles recyclés, dont la matière d’origine est elle-même biosourcée.</li>
</ul>
<p>Beaucoup de produits ne sont que <strong>partiellement</strong> biosourcés : une laine de chanvre ou de lin contient souvent une part de fibres polyester qui sert de liant ; un panneau de fibre de bois fabriqué par procédé sec contient une résine. La teneur en matière biosourcée se lit dans la documentation du produit et dans sa FDES.</p>`,
        },
        {
          titre: `Biosourcé ou géosourcé ?`,
          html: `<p>Les matériaux <strong>géosourcés</strong> sont d’origine minérale, prélevés localement et peu transformés : terre crue, pierre, sable. Ils ne stockent pas de carbone biogénique, mais leur fabrication consomme très peu d’énergie tant qu’ils ne sont ni cuits ni stabilisés au ciment. Ils accompagnent souvent les biosourcés : enduit terre sur un mur en paille, terre-paille en remplissage d’ossature. La fiche « Terre crue et chaux » les détaille.</p>
<div class="attention"><strong>À éviter.</strong> Confondre « biosourcé » et « sans impact ». Un produit transporté sur de longues distances, très transformé ou riche en liant pétrosourcé peut avoir un bilan moins favorable qu’attendu. Seules les FDES permettent de comparer des produits entre eux.</div>`,
        },
        {
          titre: `Le carbone biogénique`,
          html: `<p>Les plantes captent le CO<sub>2</sub> de l’air par photosynthèse et en fixent le carbone dans leurs tissus. La matière végétale sèche contient environ <strong>40 à 50 % de carbone</strong> en masse : près de 50 % pour le bois, un peu moins pour les pailles et les tiges de chanvre. Tant que le matériau n’est ni brûlé ni décomposé, ce carbone reste hors de l’atmosphère. C’est un <strong>stockage temporaire</strong>, qui dure le temps de vie du bâtiment et se prolonge par le réemploi ou le recyclage.</p>
<div class="formule">masse de CO<sub>2</sub> = masse de carbone × 44 / 12 ≈ 3,67 × masse de carbone</div>
<div class="exemple"><strong>Exemple.</strong> Un mur de 10 m² isolé avec 36 cm de paille à 100 kg/m³ contient 10 × 0,36 × 100 = 360 kg de paille. Avec environ 45 % de carbone (paille supposée sèche) : 360 × 0,45 ≈ 162 kg de carbone, soit 162 × 3,67 ≈ 590 kg de CO<sub>2</sub> retirés de l’air.</div>
<p>Ce stockage ne résume pas le bilan : culture, transformation, transport et fin de vie comptent aussi. La RE2020 le prend en compte d’une manière particulière, présentée dans la fiche « Biosourcés, assurance et réglementation ».</p>`,
        },
        {
          titre: `Filières et label`,
          html: `<p>La France dispose de ressources importantes : forêts, coproduits agricoles (paille, chènevotte, fibres courtes de lin), papier et textiles collectés. Les filières se structurent autour de règles professionnelles (paille, béton de chanvre), de produits sous Avis technique ou sous norme européenne, et de certifications comme ACERMI.</p>
<p>L’État a créé en 2012 un <strong>label « bâtiment biosourcé »</strong>, volontaire. Révisé en 2024 pour s’aligner sur la RE2020, il repose désormais sur la quantité de carbone biogénique stocké par m² de surface de référence et sur le nombre de fonctions du bâtiment assurées par des produits biosourcés (structure, façade, isolation, menuiseries, revêtements…). Il comporte trois niveaux ; les deux plus élevés exigent que l’isolation soit l’une de ces fonctions.</p>`,
        },
      ],
      retenir: [
        `Biosourcé : issu de la biomasse végétale ou animale, y compris recyclée (papier, textiles).`,
        `Géosourcé : minéral local peu transformé (terre crue, pierre) ; peu d’énergie grise, pas de carbone biogénique.`,
        `La matière végétale sèche contient environ 40 à 50 % de carbone ; 1 kg de carbone correspond à 3,67 kg de CO<sub>2</sub>.`,
        `Le stockage est temporaire et ne résume pas le bilan : la FDES permet de comparer.`,
        `Beaucoup de produits ne sont que partiellement biosourcés, à cause de leur liant.`,
      ],
      sources: [
        `NF EN 16449 (bois et produits à base de bois : calcul du carbone biogénique)`,
        `NF EN 15804+A2 et son complément national NF EN 15804/CN (déclarations environnementales des produits)`,
        `Décret du 19 avril 2012 relatif au label « bâtiment biosourcé »`,
        `Arrêté du 2 juillet 2024 relatif au label « bâtiment biosourcé »`,
        `Ministère chargé de la construction : matériaux de construction biosourcés et géosourcés`,
        `Base INIES des déclarations environnementales`,
      ],
      questions: [
        { type: 'qcm', q: `Lequel de ces isolants n’est pas biosourcé ?`, choix: [`Laine de roche`, `Ouate de cellulose`, `Laine de mouton`, `Liège expansé`], bonne: 0,
          expl: `La laine de roche est obtenue en fondant de la roche volcanique : c’est un isolant minéral. La ouate vient du papier recyclé, donc du bois ; la laine de mouton est d’origine animale ; le liège est l’écorce du chêne-liège.` },
        { type: 'vf', q: `La terre crue est un matériau biosourcé.`, bonne: false,
          expl: `La terre crue est d’origine minérale : c’est un matériau géosourcé. Elle ne stocke pas de carbone biogénique, mais sa fabrication demande très peu d’énergie lorsqu’elle n’est ni cuite ni stabilisée au ciment.` },
        { type: 'num', q: `Une poutre en bois a une masse sèche de 100 kg, dont 50 % de carbone. Quelle masse de CO<sub>2</sub> l’arbre a-t-il retirée de l’atmosphère pour former ce carbone ?`, reponse: 183, tol: 0.03, unite: 'kg',
          expl: `Masse de carbone : 100 × 0,50 = 50 kg. Une molécule de CO<sub>2</sub> (44 g/mol) contient un atome de carbone (12 g/mol). Masse de CO<sub>2</sub> = 50 × 44 / 12 ≈ 50 × 3,67 ≈ 183 kg. Ce CO<sub>2</sub> reste hors de l’atmosphère tant que le bois n’est ni brûlé ni décomposé.` },
        { type: 'qcm', q: `Pourquoi parle-t-on d’un stockage « temporaire » du carbone biogénique ?`, choix: [`Le carbone retourne dans l’atmosphère si le matériau brûle ou se décompose en fin de vie`, `Le carbone s’échappe peu à peu pendant l’usage du bâtiment`, `Le stockage ne dure que le temps de la croissance de la plante`, `L’humidité intérieure transforme le carbone en CO<sub>2</sub>`], bonne: 0,
          expl: `Pendant l’usage, le carbone reste fixé dans la matière. Il n’est relâché qu’en fin de vie, par combustion ou décomposition. Le stockage dure donc le temps de vie du bâtiment, et plus longtemps si le matériau est réemployé ou recyclé.` },
        { type: 'vf', q: `Une laine de chanvre contenant une part de fibres polyester est un produit entièrement biosourcé.`, bonne: false,
          expl: `Les fibres polyester, pétrosourcées, servent souvent de liant dans les laines végétales. Le produit n’est que partiellement biosourcé ; sa teneur exacte figure dans la documentation du fabricant et dans sa FDES.` },
      ],
    },
    {
      id: 'fibre-de-bois',
      niveau: 1,
      titre: `Fibre de bois`,
      materiau: ['fibre-bois-souple', 'fibre-bois-rigide'],
      outil: 'paroi',
      bref: `<p>La fibre de bois est obtenue en défibrant des chutes et des bois d’éclaircie de résineux. Elle existe en panneaux souples, posés entre montants ou chevrons, et en panneaux rigides denses, posés en continu côté extérieur : sous enduit, sous couverture (sarking) ou derrière un bardage. Son λ est proche de celui des autres isolants fibreux, mais sa forte chaleur spécifique et, pour les panneaux rigides, sa densité en font l’un des meilleurs isolants pour le confort d’été. Elle est ouverte à la vapeur et hygroscopique, mais craint l’eau liquide.</p>`,
      sections: [
        {
          titre: `Origine et fabrication`,
          html: `<p>La matière première est du bois résineux : chutes de scierie, plaquettes, bois d’éclaircie. Les copeaux sont étuvés puis défibrés mécaniquement. Deux procédés coexistent :</p>
<ul>
<li><strong>Procédé humide</strong> : les fibres, en suspension dans l’eau, forment un matelas qui est essoré puis séché. La lignine du bois sert de liant. Les panneaux, denses, sont limités en épaisseur et collés entre eux pour les fortes épaisseurs. Le séchage consomme beaucoup d’énergie.</li>
<li><strong>Procédé sec</strong> : les fibres séchées sont mélangées à quelques pour cent de résine synthétique, puis mises en forme et polymérisées. Il permet des panneaux épais d’un seul tenant et des densités plus faibles.</li>
</ul>
<p>Les panneaux souples contiennent en général des fibres thermoplastiques qui assurent leur tenue. Certains panneaux rigides reçoivent un hydrofuge pour mieux supporter les intempéries pendant le chantier.</p>`,
        },
        {
          titre: `Comportement thermique et hygrique`,
          html: `<p>Le λ des panneaux souples se situe vers 0,036 à 0,040 W/(m·K), celui des panneaux rigides vers 0,038 à 0,050 W/(m·K) : plus le panneau est dense, plus il conduit. À R égal, la fibre de bois demande donc un peu plus d’épaisseur qu’une laine minérale courante.</p>
<p>Sa chaleur spécifique (environ 2 100 J/(kg·K), le double de celle des laines minérales) et sa masse volumique ralentissent la propagation de la chaleur. C’est l’argument principal en toiture et en ossature légère, où l’isolant forme l’essentiel de la paroi. La notion de déphasage est expliquée dans le module Bases.</p>
<div class="formule">a = λ / (ρ · c) : diffusivité thermique, en m²/s. Plus elle est faible, plus l’onde de chaleur est lente et amortie.</div>
<div class="exemple"><strong>Exemple.</strong> Fibre de bois rigide : a = 0,042 / (140 × 2 100) ≈ 1,4 × 10<sup>−7</sup> m²/s. Laine de verre : a = 0,032 / (28 × 1 030) ≈ 1,1 × 10<sup>−6</sup> m²/s. La fibre rigide est près de huit fois moins diffusive : la chaleur de l’après-midi traverse la toiture bien plus lentement.</div>
<p>Côté humidité, le matériau est très ouvert à la vapeur (μ de 1 à 5 environ) et hygroscopique : il absorbe et restitue de la vapeur, ce qui amortit les pointes d’humidité dans la paroi. Cette capacité tampon ne le protège pas de l’eau liquide.</p>`,
        },
        {
          titre: `Usages et mise en œuvre`,
          html: `<ul>
<li><strong>Panneaux souples</strong> : entre montants d’ossature, entre chevrons, en doublage sur ossature. Découpe à la scie à denture adaptée, avec une légère surcote pour un serrage sans compression excessive.</li>
<li><strong>Panneaux rigides</strong> : ITE sous enduit (systèmes sous Avis technique ou DTA), sarking, panneau pare-pluie sous bardage ventilé ou sous couverture. Posés en continu, ils recouvrent l’ossature et réduisent ses ponts thermiques.</li>
</ul>
<p>La paroi type d’ossature biosourcée associe, de l’intérieur vers l’extérieur : parement, vide technique, frein-vapeur, fibre souple entre montants, fibre rigide en continu, lame d’air ventilée, bardage. Elle est plus fermée à la vapeur côté intérieur que côté extérieur, ce qui lui permet de sécher vers l’extérieur.</p>`,
        },
        {
          titre: `Points critiques`,
          html: `<div class="attention"><strong>À éviter.</strong> Laisser des panneaux rigides sous la pluie au-delà de la durée d’exposition admise par le fabricant. Enduire avec un enduit non prévu par l’Avis technique du système, notamment un enduit ciment. Descendre la fibre de bois jusqu’au sol ou dans la zone de rejaillissement. Comprimer un panneau souple dans un vide trop étroit. Poser l’isolant au contact d’un conduit de fumée ou d’un spot encastré.</div>
<p>En pied de façade, la fibre s’arrête au-dessus de la zone de rejaillissement et l’isolation se prolonge par un isolant imputrescible adapté. Les appuis de fenêtre, les tableaux et les raccords avec la toiture concentrent les risques : ils doivent renvoyer l’eau vers l’extérieur, jamais derrière l’enduit ou le pare-pluie.</p>`,
        },
      ],
      retenir: [
        `Panneaux souples entre montants, panneaux rigides en continu à l’extérieur.`,
        `λ ≈ 0,036 à 0,050 W/(m·K) selon la densité : un peu plus d’épaisseur qu’une laine minérale à R égal.`,
        `Chaleur spécifique double de celle des laines minérales : excellent déphasage, surtout en panneaux rigides.`,
        `Ouverte à la vapeur, elle laisse sécher la paroi vers l’extérieur ; elle craint l’eau liquide et le contact du sol.`,
        `En ITE sous enduit, le système isolant + enduit est évalué comme un tout : on ne change pas d’enduit.`,
      ],
      sources: [
        `NF EN 13171 (produits isolants manufacturés en fibres de bois)`,
        `NF DTU 31.2 (construction de maisons et bâtiments à ossature en bois)`,
        `NF DTU 41.2 (revêtements extérieurs en bois)`,
        `Avis techniques et DTA des systèmes d’ITE sous enduit et de sarking sur fibre de bois`,
        `Certification ACERMI`,
      ],
      questions: [
        { type: 'num', q: `Quelle épaisseur de fibre de bois souple (λ = 0,038 W/(m·K)) faut-il pour atteindre R = 5 m²·K/W ?`, reponse: 19, tol: 0.03, unite: 'cm',
          expl: `R = e / λ, donc e = R × λ = 5 × 0,038 = 0,19 m, soit 19 cm. On retient ensuite l’épaisseur commerciale immédiatement supérieure, par exemple 20 cm.` },
        { type: 'qcm', q: `Pourquoi la fibre de bois rigide améliore-t-elle le confort d’été d’une toiture ?`, choix: [`Sa masse volumique et sa chaleur spécifique élevées ralentissent et amortissent l’onde de chaleur`, `Son λ est nettement plus faible que celui des autres isolants`, `Elle réfléchit le rayonnement solaire`, `Elle est étanche à l’air et à la vapeur`], bonne: 0,
          expl: `Le λ de la fibre de bois n’est pas meilleur que celui d’une laine minérale. Son atout d’été vient de sa capacité thermique : masse volumique élevée (110 à 270 kg/m³ pour les panneaux rigides) et chaleur spécifique voisine de 2 100 J/(kg·K). La diffusivité λ/(ρ·c) est faible : l’onde de chaleur est ralentie et amortie.` },
        { type: 'vf', q: `Sur un système d’ITE sous enduit en fibre de bois, on peut remplacer l’enduit prévu par un enduit ciment courant si le support est sain.`, bonne: false,
          expl: `L’enduit fait partie du système évalué par l’Avis technique ou le DTA. Un enduit ciment, rigide et plus fermé à la vapeur, fissure sur un support souple et bloque le séchage de la paroi. Hors du système évalué, la technique devient non courante pour l’assureur.` },
        { type: 'qcm', q: `Dans le procédé humide de fabrication des panneaux de fibre de bois, qu’est-ce qui lie les fibres ?`, choix: [`La lignine naturelle du bois`, `Une résine polyuréthane ajoutée`, `Du ciment`, `Des fibres de verre`], bonne: 0,
          expl: `Dans le procédé humide, les fibres forment un matelas dans l’eau ; au séchage, la lignine du bois assure la cohésion. Le procédé sec utilise au contraire quelques pour cent de résine synthétique, ce qui permet des panneaux épais d’un seul tenant.` },
        { type: 'num', q: `Panneau de fibre de bois rigide : λ = 0,042 W/(m·K), ρ = 140 kg/m³, c = 2 100 J/(kg·K). Quelle est sa diffusivité thermique, exprimée en 10<sup>−7</sup> m²/s ?`, reponse: 1.43, tol: 0.05, unite: '× 10⁻⁷ m²/s',
          expl: `a = λ / (ρ · c). Capacité volumique : ρ · c = 140 × 2 100 = 294 000 J/(m³·K). a = 0,042 / 294 000 ≈ 1,43 × 10<sup>−7</sup> m²/s. Une laine de verre (λ = 0,032 ; ρ = 28 ; c = 1 030) donne environ 1,1 × 10<sup>−6</sup> m²/s, près de huit fois plus : la chaleur la traverse bien plus vite.` },
      ],
    },
    {
      id: 'ouate-de-cellulose',
      niveau: 1,
      titre: `Ouate de cellulose`,
      materiau: 'ouate-cellulose',
      outil: 'paroi',
      bref: `<p>La ouate de cellulose est fabriquée à partir de papier journal recyclé, défibré et additionné d’adjuvants qui améliorent sa tenue au feu et sa résistance aux moisissures. Elle se met en œuvre surtout en vrac : soufflée en combles perdus, ou insufflée à densité élevée dans des caissons fermés (murs à ossature, rampants, planchers). Son λ est voisin de 0,038 à 0,042 W/(m·K) et son prix est parmi les plus bas des biosourcés. Deux points décident de la qualité : la densité de pose et la maîtrise du tassement.</p>`,
      sections: [
        {
          titre: `Origine et comportement`,
          html: `<p>Le papier, surtout des invendus de journaux, est trié, déchiqueté puis défibré jusqu’à obtenir un flocon cotonneux. On y incorpore des adjuvants minéraux, ignifuges et antifongiques ; leur formulation a évolué avec la réglementation sur les substances chimiques et elle est décrite dans l’évaluation de chaque produit. Il existe aussi des panneaux semi-rigides, liés par des fibres thermoplastiques.</p>
<p>La fabrication est peu énergivore : ni cuisson ni fusion. La matière vient du bois : la ouate stocke du carbone biogénique.</p>
<p>À R égal, une couche de ouate en combles pèse deux à trois fois plus qu’une laine minérale soufflée, et sa chaleur spécifique est près de deux fois plus élevée. Sa capacité thermique par m² est donc bien supérieure, ce qui améliore le confort d’été sous toiture. Elle est très ouverte à la vapeur et hygroscopique ; comme tout isolant fibreux, elle doit être protégée côté intérieur par une membrane adaptée à la paroi (voir le module Hygrothermie).</p>`,
        },
        {
          titre: `Les modes de pose`,
          html: `<table><thead><tr><th>Mode</th><th>Ouvrage</th><th>Masse volumique indicative</th></tr></thead><tbody>
<tr><td>Soufflage libre</td><td>Combles perdus, planchers horizontaux</td><td>environ 25 à 40 kg/m³</td></tr>
<tr><td>Insufflation</td><td>Caissons fermés : murs à ossature, rampants, planchers</td><td>environ 45 à 65 kg/m³, la plus forte en paroi verticale</td></tr>
<tr><td>Projection humide</td><td>Entre montants, avant fermeture</td><td>selon le produit</td></tr>
</tbody></table>
<p>En paroi verticale ou inclinée, la densité d’insufflation est choisie pour que les flocons se tiennent entre eux : la ouate ne tasse plus. L’évaluation du produit (Avis technique ou DTA) fixe les valeurs et les conditions : dimensions des caissons, membranes ou panneaux de fermeture, contrôles. Le soufflage en combles perdus relève du NF DTU 45.11.</p>`,
        },
        {
          titre: `Tassement et contrôle en combles`,
          html: `<p>Soufflée à faible densité, la ouate se tasse dans les mois qui suivent la pose, sous son propre poids et avec les variations d’humidité. On souffle donc une épaisseur initiale supérieure à l’épaisseur utile, celle qui sert au calcul de R. Lorsque l’évaluation du produit donne directement l’épaisseur à souffler, c’est elle qui fait foi.</p>
<div class="formule">e<sub>soufflée</sub> = e<sub>utile</sub> / (1 − t), avec t = perte relative d’épaisseur par tassement</div>
<div class="exemple"><strong>Exemple.</strong> Objectif R = 7 m²·K/W avec λ = 0,040 W/(m·K) : e<sub>utile</sub> = 7 × 0,040 = 0,28 m. Si le produit perd 15 % de son épaisseur : e<sub>soufflée</sub> = 0,28 / 0,85 ≈ 0,33 m. Avant de souffler, on fixe des repères de hauteur gradués sur la charpente ; en fin de chantier, on vérifie que le nombre de sacs consommés, rapporté à la surface, correspond à la masse surfacique prescrite.</div>
<p>On prévoit aussi un cheminement surélevé pour accéder aux équipements sans écraser l’isolant, et une rehausse autour de la trappe d’accès.</p>`,
        },
        {
          titre: `Points critiques`,
          html: `<div class="attention"><strong>À éviter.</strong> Souffler la ouate au contact d’un conduit de fumée, d’un spot encastré ou d’un transformateur : il faut des écarts au feu et des capots de protection. Ensevelir la trappe d’accès ou les bouches de ventilation. Souffler sur un plancher qu’une fuite de toiture ou un vide sanitaire humide peut mouiller. Mettre de la ouate en vrac léger dans un mur ou un rampant : le tassement ouvre un vide en partie haute, invisible et très déperditif.</div>
<p>La pose produit beaucoup de poussière : masque filtrant, lunettes et ventilation du chantier sont nécessaires. En insufflation, le caisson doit être bien fermé (frein-vapeur ou panneau côté intérieur, pare-pluie ou panneau côté extérieur) pour tenir la pression de remplissage. La pose est réservée à des applicateurs formés.</p>`,
        },
      ],
      retenir: [
        `Papier recyclé défibré et adjuvanté : très bon rapport performance / prix.`,
        `Soufflage léger en combles perdus ; insufflation dense en caissons fermés pour les parois verticales et inclinées.`,
        `En combles, souffler une surépaisseur qui compense le tassement et la contrôler (repères, nombre de sacs).`,
        `Jamais de vrac léger en paroi verticale ; écarts au feu autour des conduits et des spots.`,
        `Masse et chaleur spécifique supérieures à celles d’une laine minérale soufflée : meilleur confort d’été.`,
      ],
      sources: [
        `NF EN 15101-1 (isolation thermique formée en place à base de cellulose en vrac)`,
        `NF DTU 45.11 (isolation thermique de combles par soufflage d’isolant en vrac)`,
        `Avis techniques et DTA des procédés d’insufflation et de projection de ouate de cellulose`,
        `NF DTU 24.1 (travaux de fumisterie)`,
        `Certification ACERMI`,
      ],
      questions: [
        { type: 'num', q: `Combles perdus : on vise R = 8 m²·K/W avec une ouate de λ = 0,040 W/(m·K). Le produit perd 20 % de son épaisseur initiale par tassement. Quelle épaisseur faut-il souffler ?`, reponse: 40, tol: 0.03, unite: 'cm',
          expl: `Épaisseur utile, après tassement : e = R × λ = 8 × 0,040 = 0,32 m. Le tassement laisse 80 % de l’épaisseur initiale : e<sub>soufflée</sub> = 0,32 / (1 − 0,20) = 0,32 / 0,80 = 0,40 m, soit 40 cm. Le calcul 0,32 × 1,20 = 38,4 cm sous-estimerait la surépaisseur. Si l’évaluation du produit donne directement l’épaisseur à souffler, c’est elle qui fait foi.` },
        { type: 'vf', q: `On peut remplir un mur à ossature avec de la ouate soufflée à la densité utilisée en combles perdus.`, bonne: false,
          expl: `À faible densité, les flocons tassent sous leur poids : en paroi verticale, un vide se forme en partie haute. Il faut une insufflation dense en caisson fermé, aux valeurs fixées par l’évaluation du produit (de l’ordre de 45 à 65 kg/m³, contre 25 à 40 kg/m³ environ en combles).` },
        { type: 'qcm', q: `À quoi servent les repères gradués fixés sur la charpente avant un soufflage en combles ?`, choix: [`Vérifier que l’épaisseur soufflée est atteinte sur toute la surface`, `Mesurer l’humidité de l’isolant`, `Maintenir la ouate contre le vent`, `Servir d’écart au feu autour des conduits`], bonne: 0,
          expl: `Les repères gradués, visibles depuis l’accès aux combles, permettent de vérifier l’épaisseur partout. On complète par le contrôle du nombre de sacs consommés, rapporté à la surface, qui doit correspondre à la masse surfacique prescrite.` },
        { type: 'qcm', q: `Pourquoi la ouate améliore-t-elle davantage le confort d’été en combles qu’une laine minérale soufflée de même R ?`, choix: [`Sa masse surfacique et sa chaleur spécifique plus élevées augmentent la capacité thermique de la couche`, `Son λ est deux fois plus faible`, `Elle est parfaitement étanche à l’air`, `Elle réfléchit la chaleur rayonnée par la couverture`], bonne: 0,
          expl: `Les λ sont comparables. La ouate est plus dense qu’une laine minérale soufflée et sa chaleur spécifique est près de deux fois plus forte (≈ 1 900 contre ≈ 1 030 J/(kg·K)). Sa capacité thermique par m² est donc nettement plus élevée, ce qui ralentit la pénétration de la chaleur sous la toiture.` },
        { type: 'num', q: `Des combles de 80 m² doivent recevoir une ouate de 28 cm d’épaisseur après tassement, à une masse volumique de 30 kg/m³ à cet état. Quelle masse de ouate faut-il souffler ?`, reponse: 672, tol: 0.03, unite: 'kg',
          expl: `Volume après tassement : 80 × 0,28 = 22,4 m³. Masse : 22,4 × 30 = 672 kg. Le tassement réduit l’épaisseur mais pas la masse : on raisonne sur l’état final. Avec des sacs de 12,5 kg, il faut 672 / 12,5 ≈ 54 sacs ; le décompte des sacs vides sert de contrôle en fin de chantier.` },
      ],
    },
    {
      id: 'paille',
      niveau: 1,
      titre: `Paille`,
      materiau: 'paille',
      outil: 'paroi',
      bref: `<p>La botte de paille de céréales est l’isolant le moins transformé qui soit : un coproduit agricole simplement pressé. Posée en remplissage d’une ossature bois, puis enduite à la terre ou à la chaux, ou protégée par un bardage, elle forme des murs de 36 à 50 cm environ, très isolants. Son λ dépend du sens des brins : voisin de 0,052 W/(m·K) quand le flux traverse les brins, nettement plus quand il les longe. Les règles professionnelles en font une technique courante, à condition de maîtriser l’humidité des bottes, leur densité et la protection contre l’eau.</p>`,
      sections: [
        {
          titre: `La botte de construction`,
          html: `<p>La paille est la tige sèche des céréales (blé, orge, seigle, riz…) après la moisson. Elle est pressée en petites bottes parallélépipédiques, d’environ 36 × 46 cm de section pour une longueur de 80 à 120 cm environ. Selon qu’on les pose à plat ou sur chant, l’épaisseur du mur et l’orientation des brins par rapport au flux changent.</p>
<p>Une botte de construction doit être <strong>sèche, dense et propre</strong> : sans grain ni mauvaises herbes, bien liée, aux arêtes nettes. Les règles professionnelles fixent une teneur en eau maximale à la pose (de l’ordre de 20 %) et une fourchette de masse volumique sèche (de l’ordre de 80 à 120 kg/m³). On contrôle sur chantier à l’humidimètre à sonde et par pesée de bottes.</p>`,
        },
        {
          titre: `Comportement thermique et hygrique`,
          html: `<p>La conductivité de référence de la paille de construction est d’environ 0,052 W/(m·K) lorsque le flux est perpendiculaire aux brins ; elle monte vers 0,065 à 0,080 W/(m·K) lorsqu’il leur est parallèle. Le mur reste très isolant grâce à son épaisseur.</p>
<div class="formule">U = 1 / (R<sub>si</sub> + Σ e<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub>)</div>
<div class="exemple"><strong>Exemple.</strong> Mur en partie courante, de l’intérieur vers l’extérieur : enduit terre 4 cm (λ = 0,6), paille 36 cm, flux perpendiculaire aux brins (λ = 0,052), enduit chaux 3 cm (λ = 0,8). R = 0,13 + 0,04/0,6 + 0,36/0,052 + 0,03/0,8 + 0,04 = 0,13 + 0,067 + 6,92 + 0,038 + 0,04 ≈ 7,20 m²·K/W, d’où U ≈ 0,14 W/(m²·K). L’ossature bois, plus conductrice, dégrade un peu cette valeur.</div>
<p>La paille est très ouverte à la vapeur et hygroscopique. Sa masse, associée à des enduits épais, donne des parois au déphasage élevé et à forte inertie hygrique. Le risque majeur reste l’humidité durable : une paille maintenue longtemps dans une ambiance très humide moisit puis se dégrade. La paroi doit donc pouvoir sécher, en général vers l’extérieur.</p>`,
        },
        {
          titre: `Techniques et mise en œuvre`,
          html: `<ul>
<li><strong>Remplissage d’ossature bois</strong> : la technique couverte par les règles professionnelles. Les bottes sont serrées entre montants, sur chantier ou dans des caissons préfabriqués en atelier, à l’abri de la pluie.</li>
<li><strong>Isolation par l’extérieur</strong> de murs existants, sur ossature rapportée, et isolation de toitures et de combles.</li>
<li><strong>Paille porteuse</strong>, où les bottes portent la toiture : technique non courante, hors du champ des règles de remplissage.</li>
</ul>
<p>Les bottes sont posées jointives et légèrement comprimées ; les vides sont bourrés de paille en vrac serrée. L’enduit est appliqué directement sur la paille, en plusieurs couches de terre ou de chaux, ou bien la paroi est protégée à l’extérieur par un pare-pluie rigide et un bardage ventilé. Les règles imposent une formation spécifique aux intervenants.</p>`,
        },
        {
          titre: `Points critiques`,
          html: `<div class="attention"><strong>À éviter.</strong> Bottes humides à la pose ou stockées sans bâche. Bottes trop lâches, qui tassent et laissent un vide sous la lisse haute. Paille au contact du sol : la lisse basse repose sur un soubassement surélevé, hors de la zone de rejaillissement. Mur exposé à la pluie battante sans débord de toit ni protection. Enduit ciment ou peinture étanche côté extérieur. Parements intérieur et extérieur tous deux fermés à la vapeur.</div>
<p>Le chantier se planifie avec la météo : bottes stockées au sec, sur palettes, bâchées ; paroi protégée chaque soir tant que la couverture et les enduits ne sont pas faits. La préfabrication en caissons réduit fortement ce risque.</p>
<p>Au feu, une botte dense et enduite se comporte bien : la paille serrée contient peu d’air et carbonise en surface. La paille en vrac et les bottes non enduites restent en revanche très combustibles : vigilance pendant le chantier.</p>`,
        },
      ],
      retenir: [
        `Coproduit agricole très peu transformé : murs de 36 à 50 cm environ, R de l’ordre de 7 m²·K/W.`,
        `λ ≈ 0,052 W/(m·K) flux perpendiculaire aux brins, nettement plus quand le flux les longe.`,
        `Bottes sèches, denses et propres : contrôle à l’humidimètre et par pesée.`,
        `De bonnes bottes et un bon chapeau : soubassement surélevé, débords de toit, enduits ouverts à la vapeur.`,
        `Remplissage d’ossature : technique courante (règles professionnelles) ; paille porteuse : technique non courante.`,
      ],
      sources: [
        `Règles professionnelles de construction en paille : remplissage isolant et support d’enduit (règles CP 2012, acceptées par la C2P)`,
        `NF DTU 31.2 (construction de maisons et bâtiments à ossature en bois)`,
        `NF DTU 26.1 (travaux d’enduits de mortiers)`,
        `Guides de bonnes pratiques de la construction en terre crue (enduits sur supports végétaux)`,
        `Publication semestrielle de la C2P (AQC)`,
      ],
      questions: [
        { type: 'num', q: `Quelle est la résistance thermique d’une couche de paille de 36 cm dont les brins sont perpendiculaires au flux (λ = 0,052 W/(m·K)) ?`, reponse: 6.92, tol: 0.03, unite: 'm²·K/W',
          expl: `R = e / λ = 0,36 / 0,052 ≈ 6,92 m²·K/W. C’est l’équivalent d’environ 24 cm d’une laine minérale à 0,035 W/(m·K) (6,92 × 0,035 ≈ 0,24 m).` },
        { type: 'num', q: `Mur de paille de 46 cm où le flux longe les brins (λ = 0,080 W/(m·K)). En négligeant les enduits et avec R<sub>si</sub> + R<sub>se</sub> = 0,17 m²·K/W, quel est son U ?`, reponse: 0.169, tol: 0.05, unite: 'W/(m²·K)',
          expl: `R paille = 0,46 / 0,080 = 5,75 m²·K/W. R total = 5,75 + 0,17 = 5,92 m²·K/W. U = 1 / 5,92 ≈ 0,169 W/(m²·K). Avec des brins perpendiculaires au flux, 36 cm suffisent à faire mieux : U = 1 / (0,36/0,052 + 0,17) = 1 / 7,09 ≈ 0,141 W/(m²·K). L’orientation des brins compte autant que l’épaisseur.` },
        { type: 'qcm', q: `Où doit reposer la lisse basse d’un mur en paille ?`, choix: [`Sur un soubassement surélevé, hors de la zone de rejaillissement`, `Directement sur le terrain naturel compacté`, `Sur un lit de paille en vrac`, `Sous le niveau du sol fini, pour bloquer les bottes`], bonne: 0,
          expl: `La paille ne doit jamais être exposée aux remontées capillaires ni au rejaillissement de la pluie. La lisse basse repose sur un soubassement surélevé avec une coupure de capillarité : ce sont les « bonnes bottes » du mur.` },
        { type: 'vf', q: `La paille porteuse relève des mêmes règles professionnelles que la paille en remplissage d’ossature.`, bonne: false,
          expl: `Les règles professionnelles de construction en paille couvrent le remplissage isolant d’une ossature et la paille support d’enduit. En paille porteuse, les bottes reprennent les charges de la toiture : c’est une technique non courante, à déclarer à l’assureur.` },
        { type: 'qcm', q: `Quel enduit extérieur est incompatible avec un mur en paille ?`, choix: [`Un enduit au ciment`, `Un enduit à la chaux`, `Un enduit terre bien abrité par un large débord de toit`], bonne: 0,
          expl: `L’enduit ciment est rigide et bien plus fermé à la vapeur que la chaux ou la terre. Sur la paille, il fissure, laisse entrer l’eau par ses fissures et empêche le séchage : l’humidité s’accumule derrière lui et la paille se dégrade.` },
      ],
    },
    {
      id: 'chanvre',
      niveau: 1,
      titre: `Chanvre : laine, chènevotte, béton de chanvre`,
      materiau: ['laine-chanvre', 'beton-chanvre', 'chenevotte'],
      outil: 'paroi',
      bref: `<p>La tige de chanvre fournit deux matières : la fibre, à l’extérieur, et la chènevotte, le cœur ligneux broyé. La fibre donne des laines souples, posées comme une laine minérale. La chènevotte s’emploie en vrac, ou mélangée à un liant à base de chaux pour former le béton de chanvre, banché, projeté ou en blocs. Ce béton n’est pas porteur et isole modestement par centimètre, mais il régule remarquablement l’humidité et apporte de l’inertie. C’est un matériau de remplissage et de doublage, très apprécié en rénovation du bâti ancien.</p>`,
      sections: [
        {
          titre: `La plante et sa transformation`,
          html: `<p>Le chanvre industriel est une culture annuelle à croissance rapide, peu exigeante en eau et en produits phytosanitaires. Après la récolte et un rouissage au champ, les tiges passent au défibrage, qui sépare les <strong>fibres</strong> longues (textile, papier, isolants) de la <strong>chènevotte</strong>, fragments de bois de quelques millimètres à quelques centimètres. La France est l’un des principaux producteurs européens.</p>`,
        },
        {
          titre: `Laine de chanvre et chènevotte en vrac`,
          html: `<p>La <strong>laine de chanvre</strong> se présente en rouleaux ou en panneaux, avec en général une part de fibres polyester servant de liant. Son λ (≈ 0,039 à 0,042 W/(m·K)) est celui d’un isolant fibreux courant ; sa faible densité limite le déphasage. Elle se pose entre montants ou chevrons, avec les règles d’une laine minérale : pas de compression, maintien mécanique en paroi verticale, membrane côté intérieur adaptée à la paroi.</p>
<p>La <strong>chènevotte en vrac</strong> (λ ≈ 0,048 à 0,060 W/(m·K)) isole les planchers et les combles. Elle tasse peu à l’horizontale mais ne convient pas en paroi verticale sans liant.</p>`,
        },
        {
          titre: `Le béton de chanvre`,
          html: `<p>Le béton de chanvre mélange chènevotte, liant à base de chaux (chaux aérienne, souvent avec une part de liant hydraulique) et eau. Le liant enrobe les particules sans combler les vides : le matériau reste léger et poreux. Ses propriétés dépendent du dosage et du compactage :</p>
<ul>
<li><strong>murs</strong> banchés ou projetés autour d’une ossature bois : ρ ≈ 300 à 450 kg/m³, λ ≈ 0,08 à 0,11 W/(m·K) ;</li>
<li><strong>sols et chapes</strong> : plus dosés en liant, plus denses et plus conducteurs ;</li>
<li><strong>toitures</strong> : formulations plus légères, plus isolantes.</li>
</ul>
<p>Depuis la révision de 2024, les règles professionnelles ne couvrent plus que les parois verticales : un sol ou une toiture en béton de chanvre sort de la technique courante et demande une évaluation spécifique (Avis technique, ATEx), à valider avec l’assureur.</p>
<div class="exemple"><strong>Exemple.</strong> Pour R = 3 m²·K/W, il faut 3 × 0,10 = 0,30 m de béton de chanvre (λ = 0,10), contre 3 × 0,040 = 0,12 m de laine de chanvre. En contrepartie, le mur de 30 cm pèse environ 0,30 × 400 = 120 kg/m², apporte une forte capacité hygroscopique et résiste bien au feu grâce au liant minéral.</div>
<p>Il se finit par des enduits à la chaux ou à la terre, ouverts à la vapeur.</p>`,
        },
        {
          titre: `Mise en œuvre et séchage`,
          html: `<p>Banché, le béton de chanvre est coulé par couches dans des coffrages, autour d’une ossature bois qui reprend les charges : il n’est jamais porteur. Projeté, il est mis en place mécaniquement contre un fond de coffrage. Les blocs préfabriqués se maçonnent en remplissage, comme des briques légères.</p>
<p>Le séchage est l’étape critique : un mur de 30 cm met plusieurs semaines à plusieurs mois à sécher selon la saison et la ventilation. On n’enduit pas avant que le mur soit sec, et on évite les chantiers d’hiver.</p>
<div class="attention"><strong>À éviter.</strong> Compter le béton de chanvre comme élément porteur. Le mettre en œuvre par temps de gel ou en saison très humide. Le fermer par un enduit ciment ou une peinture étanche. Le poser en pied de mur sans soubassement contre les remontées capillaires. Remplacer le liant prévu par du ciment pur ou s’écarter des dosages des règles professionnelles.</div>`,
        },
      ],
      retenir: [
        `Fibre : laines souples ; chènevotte : vrac et béton de chanvre.`,
        `Béton de chanvre : non porteur, λ ≈ 0,06 à 0,12 W/(m·K), grandes épaisseurs, excellente régulation hygrique.`,
        `À R égal, environ 2,5 fois plus d’épaisseur qu’une laine de chanvre.`,
        `Séchage long : pas de chantier d’hiver, pas d’enduit avant séchage, finitions ouvertes à la vapeur.`,
        `Règles professionnelles acceptées par la C2P pour les parois verticales (révision 2024).`,
      ],
      sources: [
        `Règles professionnelles d’exécution de parois verticales en bétons de chanvre (révision 2024, acceptées par la C2P)`,
        `NF EN 459-1 (chaux de construction)`,
        `NF DTU 31.2 (construction de maisons et bâtiments à ossature en bois)`,
        `Avis techniques ou évaluations techniques européennes des laines de chanvre`,
        `Publication semestrielle de la C2P (AQC)`,
      ],
      questions: [
        { type: 'num', q: `Quelle épaisseur de béton de chanvre (λ = 0,09 W/(m·K)) faut-il pour obtenir R = 4 m²·K/W ?`, reponse: 36, tol: 0.03, unite: 'cm',
          expl: `e = R × λ = 4 × 0,09 = 0,36 m, soit 36 cm. Avec une laine de chanvre à 0,040, il suffirait de 4 × 0,040 = 0,16 m : le béton de chanvre se choisit pour sa régulation hygrique et son inertie, pas pour sa résistance par centimètre.` },
        { type: 'num', q: `Mur en béton de chanvre de 30 cm (λ = 0,10), enduit terre intérieur de 3 cm (λ = 0,6), enduit chaux extérieur de 2 cm (λ = 0,8). Avec R<sub>si</sub> = 0,13 et R<sub>se</sub> = 0,04 m²·K/W, quel est le U en partie courante ?`, reponse: 0.308, tol: 0.05, unite: 'W/(m²·K)',
          expl: `R = 0,13 + 0,03/0,6 + 0,30/0,10 + 0,02/0,8 + 0,04 = 0,13 + 0,05 + 3,00 + 0,025 + 0,04 = 3,245 m²·K/W. U = 1 / 3,245 ≈ 0,31 W/(m²·K). Pour aller plus loin, on augmente l’épaisseur ou on ajoute un isolant plus performant côté extérieur.` },
        { type: 'vf', q: `Le béton de chanvre peut constituer un mur porteur s’il est assez épais.`, bonne: false,
          expl: `Sa résistance mécanique est faible : le béton de chanvre est toujours associé à une structure, le plus souvent une ossature bois, qui reprend les charges. Il assure l’isolation, la régulation hygrique et une part d’inertie.` },
        { type: 'qcm', q: `De quelle partie de la tige de chanvre provient la chènevotte ?`, choix: [`Du cœur ligneux, broyé`, `Des fibres extérieures`, `Des graines`, `Des feuilles`], bonne: 0,
          expl: `La chènevotte est le cœur ligneux de la tige, broyé en fragments. Les fibres de la partie extérieure servent aux laines et au textile ; les graines ne sont pas utilisées en construction.` },
        { type: 'qcm', q: `Pourquoi faut-il éviter un enduit ciment sur un mur en béton de chanvre ?`, choix: [`Il bloque le séchage et piège l’humidité dans le mur`, `Il n’adhère sur aucun support d’origine végétale`, `Il augmente le λ du béton de chanvre`, `Il rend le mur combustible`], bonne: 0,
          expl: `Le béton de chanvre doit pouvoir sécher et échanger de la vapeur avec l’air. Un enduit ciment, plus fermé et rigide, piège l’humidité : dégradation du mur, décollement de l’enduit et baisse de la performance thermique.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 2
    {
      id: 'autres-isolants-biosources',
      niveau: 2,
      titre: `Liège, laines animales et végétales, textiles recyclés`,
      materiau: ['liege', 'laine-mouton', 'lin', 'textile-recycle'],
      bref: `<p>Au-delà des grands volumes (fibre de bois, ouate, paille, chanvre), plusieurs isolants biosourcés occupent des usages précis. Le liège expansé, imputrescible et résistant à la compression, va là où les autres craignent l’eau : pieds de façade, soubassements, ITE, toitures-terrasses. La laine de mouton, la laine de lin et les isolants textiles recyclés sont légers et souples, pour les combles, les rampants ou l’ossature. Tous ont un λ proche de 0,040 W/(m·K), mais leur masse varie d’un facteur six, et avec elle le déphasage.</p>`,
      sections: [
        {
          titre: `Liège expansé`,
          html: `<p>Le liège est l’écorce du chêne-liège, récoltée environ tous les neuf ans sans abattre l’arbre, dans le bassin méditerranéen. Pour l’isolation, des granulés sont chauffés à la vapeur en autoclave : ils gonflent et s’agglomèrent grâce à leurs propres résines naturelles, sans colle ajoutée. Le bloc obtenu est découpé en panneaux.</p>
<p>Sa structure cellulaire le rend imputrescible et très peu sensible à l’eau ; il résiste bien à la compression et reste stable dans le temps. C’est l’isolant biosourcé de référence pour les <strong>pieds de façade</strong> d’une ITE en fibre de bois, les soubassements, les toitures-terrasses et la correction de ponts thermiques. Ses limites : ressource limitée et importée, prix élevé. En ITE sous enduit, il s’emploie uniquement dans un système sous Avis technique.</p>`,
        },
        {
          titre: `Laine de mouton`,
          html: `<p>La laine de tonte, souvent peu valorisée par le textile, est lavée, cardée et traitée contre les mites et autres insectes, puis conditionnée en rouleaux, panneaux ou flocons. Très hygroscopique, elle absorbe beaucoup de vapeur sans perdre sa tenue. Son λ courant est de 0,035 à 0,045 W/(m·K) pour une masse volumique de 10 à 30 kg/m³.</p>
<div class="attention"><strong>À éviter.</strong> Une laine sans traitement anti-mites durable, ou un produit sans évaluation technique : les dégâts d’insectes sont invisibles une fois la paroi fermée. En paroi verticale, les produits très légers s’affaissent s’ils ne sont pas maintenus.</div>`,
        },
        {
          titre: `Lin et textiles recyclés`,
          html: `<p>Les <strong>laines de lin</strong> utilisent les fibres courtes, coproduit du teillage des fibres longues destinées au textile ; la France est un grand producteur de lin fibre. Les <strong>isolants textiles recyclés</strong> sont fabriqués à partir de vêtements collectés et effilochés, majoritairement en coton. Dans les deux cas, une part de fibres polyester assure la cohésion : la teneur biosourcée varie d’un produit à l’autre et se lit dans la FDES.</p>
<p>Ces produits sont légers (environ 15 à 40 kg/m³), souples, agréables à poser, et souvent employés en correction acoustique de cloisons et de plafonds. Ils se comportent comme des isolants fibreux légers : bon λ, faible inertie.</p>`,
        },
        {
          titre: `Comparer à R égal`,
          html: `<div class="exemple"><strong>Exemple.</strong> Pour R = 4 m²·K/W avec λ = 0,040 W/(m·K), l’épaisseur est la même pour les quatre produits : e = 4 × 0,040 = 0,16 m. La masse surfacique, elle, change beaucoup : laine de mouton à 20 kg/m³ → 0,16 × 20 = 3,2 kg/m² ; lin à 30 kg/m³ → 4,8 kg/m² ; liège à 115 kg/m³ → 18,4 kg/m². Avec des chaleurs spécifiques voisines, le liège stocke quatre à six fois plus de chaleur par m² que les laines légères et améliore nettement le déphasage.</div>
<p>Le choix se fait donc par l’usage : liège là où il y a de l’eau, de la compression ou un besoin de support rigide sous enduit ; laines légères dans les volumes protégés (combles, rampants, ossature), associées si besoin à un panneau dense pour le confort d’été.</p>
<div class="attention"><strong>À éviter.</strong> Une laine légère au contact de l’eau liquide ou du sol. Une pose sans écart au feu autour des conduits de fumée et des spots. Un liège laissé exposé aux UV et à la pluie au-delà de la durée admise. Un panneau de liège employé en ITE hors du domaine d’emploi de l’Avis technique du système.</div>
<p>Ces produits, souvent sous évaluation technique européenne ou Avis technique, n’ont pas tous un certificat ACERMI : vérifier la valeur de λ déclarée et le document d’évaluation avant de les prescrire.</p>`,
        },
      ],
      retenir: [
        `Liège : imputrescible et résistant à la compression, pour les zones humides et les pieds de façade.`,
        `Laines de mouton, de lin et textiles : isolants légers à λ ≈ 0,040 W/(m·K), faible inertie.`,
        `La laine de mouton exige un traitement anti-mites durable.`,
        `La part biosourcée dépend du liant : la vérifier dans la FDES.`,
        `À R égal, la masse surfacique, donc le déphasage, varie d’un facteur quatre à six.`,
      ],
      sources: [
        `NF EN 13170 (produits isolants manufacturés en liège expansé)`,
        `Évaluations techniques européennes et Avis techniques des produits`,
        `Avis techniques des systèmes d’ITE sous enduit sur liège`,
        `Certification ACERMI`,
        `Base INIES (FDES)`,
      ],
      questions: [
        { type: 'num', q: `On ajoute 12 cm de liège expansé (λ = 0,040 W/(m·K)) en ITE sur un mur dont la résistance totale, R<sub>si</sub> et R<sub>se</sub> compris, vaut 0,50 m²·K/W. Quel est le nouveau U ?`, reponse: 0.286, tol: 0.05, unite: 'W/(m²·K)',
          expl: `R liège = 0,12 / 0,040 = 3,00 m²·K/W. R total = 0,50 + 3,00 = 3,50 m²·K/W. U = 1 / 3,50 ≈ 0,286 W/(m²·K). L’enduit de finition, mince, change peu le résultat.` },
        { type: 'qcm', q: `Quel isolant biosourcé convient le mieux en pied de façade d’une ITE ?`, choix: [`Le liège expansé`, `La laine de mouton`, `La ouate de cellulose en vrac`, `La laine de lin`], bonne: 0,
          expl: `Le liège expansé est imputrescible, très peu sensible à l’eau et résistant à la compression : il convient aux pieds de façade et aux soubassements, là où la fibre de bois, les laines et la ouate sont proscrites.` },
        { type: 'vf', q: `Les granulés du liège expansé sont agglomérés avec une colle synthétique ajoutée.`, bonne: false,
          expl: `Les granulés sont chauffés à la vapeur : ils gonflent et s’agglomèrent grâce à leurs propres résines naturelles. Aucune colle n’est ajoutée, ce qui fait du liège expansé un isolant entièrement biosourcé.` },
        { type: 'num', q: `Quelle est la capacité thermique surfacique d’une couche de laine de mouton de 16 cm (ρ = 20 kg/m³, c = 1 500 J/(kg·K)) ?`, reponse: 4.8, tol: 0.03, unite: 'kJ/(m²·K)',
          expl: `Masse surfacique : 0,16 × 20 = 3,2 kg/m². Capacité : 3,2 × 1 500 = 4 800 J/(m²·K) = 4,8 kJ/(m²·K). Un liège de même épaisseur (115 kg/m³, 1 560 J/(kg·K)) atteint 0,16 × 115 × 1 560 ≈ 28,7 kJ/(m²·K), environ six fois plus.` },
        { type: 'qcm', q: `Pourquoi une laine de lin ou un isolant textile recyclé n’est-il généralement pas biosourcé à 100 % ?`, choix: [`Une part de fibres polyester assure la cohésion du produit`, `Le lin contient naturellement des fibres plastiques`, `On y ajoute de la laine de verre pour la tenue au feu`, `Les fibres végétales sont remplacées par du papier`], bonne: 0,
          expl: `Les fibres végétales ou textiles ne tiennent pas seules en panneau : une part de fibres thermoplastiques, souvent du polyester, les lie. La teneur biosourcée varie selon le produit et se lit dans la FDES.` },
      ],
    },
    {
      id: 'terre-crue-et-chaux',
      niveau: 2,
      titre: `Terre crue et chaux, les compagnons des biosourcés`,
      materiau: ['terre-crue', 'terre-paille', 'enduit-terre', 'enduit-chaux'],
      outil: 'paroi',
      bref: `<p>La terre crue et la chaux ne sont pas biosourcées, mais elles accompagnent presque toujours les biosourcés : enduits sur paille ou béton de chanvre, murs de refend massifs, remplissages en terre-paille. La terre crue stocke la chaleur et l’humidité mais n’isole pas : λ ≈ 0,5 à 1,1 W/(m·K). La chaux, perméable et souple, laisse sécher les parois. Ensemble, elles apportent ce qui manque aux constructions légères isolées en biosourcés : de l’inertie et une régulation hygrique, sans fermer la paroi à la vapeur.</p>`,
      sections: [
        {
          titre: `La terre crue et ses techniques`,
          html: `<p>La terre de construction est un mélange d’argile (le liant), de limons, de sables et de graviers, employé sans cuisson. Les techniques varient selon la granulométrie et la teneur en eau :</p>
<ul>
<li><strong>pisé</strong> : terre humide compactée par couches dans un coffrage ;</li>
<li><strong>bauge</strong> : terre plastique mêlée de fibres, empilée et façonnée ;</li>
<li><strong>adobe</strong> : briques moulées et séchées à l’air ;</li>
<li><strong>BTC</strong> (blocs de terre comprimée) : blocs pressés mécaniquement ;</li>
<li><strong>torchis et terre allégée</strong> : terre délayée enrobant des fibres ou de la paille, en remplissage d’ossature.</li>
</ul>
<p>Non stabilisée, la terre se recycle indéfiniment : il suffit de la réhumidifier. Une stabilisation au ciment améliore sa tenue à l’eau mais augmente l’impact carbone et compromet le recyclage.</p>`,
        },
        {
          titre: `Ce que la terre apporte, et ce qu’elle n’apporte pas`,
          html: `<p>Avec une masse volumique de 1 600 à 2 100 kg/m³, un mur en terre offre une forte inertie. L’argile capte et restitue la vapeur d’eau plus vite que la plupart des matériaux : un enduit terre de quelques centimètres amortit sensiblement les variations d’humidité intérieure. En revanche, sa résistance thermique est faible.</p>
<div class="exemple"><strong>Exemple.</strong> Un mur en pisé de 50 cm (λ = 1,0) a une résistance R = 0,50 / 1,0 = 0,50 m²·K/W. La même résistance s’obtient avec 0,50 × 0,038 = 0,019 m, soit moins de 2 cm de fibre de bois souple. Dans une enveloppe performante, la terre se place côté intérieur, comme masse thermique, et l’isolant côté extérieur.</div>
<p>La <strong>terre-paille</strong> est un compromis : moins elle contient d’argile, plus elle est légère et isolante (λ de 0,07 à 0,35 W/(m·K) selon la densité), mais plus son séchage en forte épaisseur est long.</p>`,
        },
        {
          titre: `La chaux et les enduits`,
          html: `<p>La chaux est obtenue par cuisson de calcaire. La <strong>chaux aérienne</strong> durcit lentement en reprenant le CO<sub>2</sub> de l’air : c’est la carbonatation. La <strong>chaux hydraulique naturelle</strong>, issue d’un calcaire argileux, fait aussi prise au contact de l’eau. Les deux restent bien plus perméables à la vapeur et plus souples qu’un mortier de ciment.</p>
<table><thead><tr><th>Enduit</th><th>Usage privilégié</th><th>Atout</th><th>Limite</th></tr></thead><tbody>
<tr><td>Terre</td><td>Intérieur, sur paille, chanvre, briques, ossature</td><td>Régulation hygrique, réparable</td><td>Sensible à l’eau et à l’abrasion</td></tr>
<tr><td>Chaux</td><td>Extérieur et intérieur, bâti ancien, paille, chanvre</td><td>Perméable, souple, tient à la pluie</td><td>Prise lente, sensible au gel et au dessèchement</td></tr>
</tbody></table>
<p>Sur une paroi en paille ou en béton de chanvre, la combinaison classique est un enduit terre à l’intérieur et un enduit chaux à l’extérieur, appliqués en plusieurs couches. La paroi reste ouverte à la vapeur des deux côtés et peut sécher.</p>`,
        },
        {
          titre: `Points critiques`,
          html: `<div class="attention"><strong>À éviter.</strong> Un mur en terre sans soubassement ni débord de toit. Un enduit ciment ou une peinture étanche sur un mur en terre, en paille ou ancien : l’humidité piégée dégrade le mur. Un enduit terre dans une zone directement mouillée (douche, crédence) sans protection. Un enduit chaux appliqué par gel, en plein soleil ou par vent desséchant. Une terre comptée comme isolant dans un calcul d’enveloppe.</div>
<p>Le comportement hygrothermique du bâti ancien en terre ou en pierre et de ses enduits est traité dans le module Hygrothermie.</p>`,
        },
      ],
      retenir: [
        `La terre crue est géosourcée : inertie et régulation hygrique, pas d’isolation (λ ≈ 0,5 à 1,1 W/(m·K)).`,
        `50 cm de pisé isolent comme 2 cm de fibre de bois : terre côté intérieur, isolant côté extérieur.`,
        `La chaux, perméable et souple, est l’enduit extérieur naturel des parois biosourcées et anciennes.`,
        `Jamais d’enduit ciment ni de peinture étanche sur terre, paille ou chanvre.`,
        `Soubassement et débord de toit protègent les murs de l’eau.`,
      ],
      sources: [
        `Guides de bonnes pratiques de la construction en terre crue (pisé, bauge, adobe, BTC, torchis et terre allégée, enduits)`,
        `XP P13-901 (blocs de terre comprimée)`,
        `NF EN 459-1 (chaux de construction)`,
        `NF DTU 26.1 (travaux d’enduits de mortiers)`,
      ],
      questions: [
        { type: 'num', q: `Quelle épaisseur de fibre de bois souple (λ = 0,038 W/(m·K)) a la même résistance thermique qu’un mur en blocs de terre comprimée de 30 cm (λ = 1,0 W/(m·K)) ?`, reponse: 1.14, tol: 0.05, unite: 'cm',
          expl: `R du mur = 0,30 / 1,0 = 0,30 m²·K/W. Épaisseur de fibre de bois : e = R × λ = 0,30 × 0,038 = 0,0114 m, soit environ 1,1 cm. La terre crue apporte de l’inertie et de la régulation hygrique, pas de l’isolation.` },
        { type: 'qcm', q: `Comment la chaux aérienne durcit-elle ?`, choix: [`En reprenant le CO<sub>2</sub> de l’air (carbonatation)`, `En réagissant avec l’eau en quelques heures, comme un ciment`, `Par simple séchage, comme l’argile`, `Par cuisson sur le chantier`], bonne: 0,
          expl: `La chaux aérienne fixe peu à peu le CO<sub>2</sub> de l’air et redevient du carbonate de calcium : c’est la carbonatation, lente, qui reprend une partie du CO<sub>2</sub> émis à la cuisson. La chaux hydraulique naturelle fait en plus une prise au contact de l’eau.` },
        { type: 'vf', q: `Dans une maison à ossature bois isolée en paille, un doublage ou des cloisons en terre crue côté intérieur améliorent le confort d’été.`, bonne: true,
          expl: `Une maison à ossature isolée en paille manque d’inertie accessible. Des cloisons, un doublage ou des enduits épais en terre stockent la chaleur de la journée et la restituent la nuit, à condition de pouvoir l’évacuer par une ventilation nocturne. Ils régulent aussi l’humidité intérieure.` },
        { type: 'qcm', q: `Pourquoi une terre non stabilisée se recycle-t-elle indéfiniment ?`, choix: [`Son liant, l’argile, redevient plastique quand on la réhumidifie`, `Elle est broyée puis recuite en briques`, `Elle se dissout entièrement dans l’eau`, `Elle ne contient aucun minéral`], bonne: 0,
          expl: `L’argile n’a subi aucune transformation chimique : réhumidifiée, elle redevient plastique et la terre peut être remise en œuvre. Une stabilisation au ciment rend ce retour impossible.` },
        { type: 'num', q: `Mur en pisé de 50 cm (λ = 1,0) isolé par l’extérieur avec 10 cm de fibre de bois rigide (λ = 0,042) et un enduit chaux de 2 cm (λ = 0,8). Avec R<sub>si</sub> + R<sub>se</sub> = 0,17 m²·K/W, quel est son U ?`, reponse: 0.325, tol: 0.05, unite: 'W/(m²·K)',
          expl: `R = 0,17 + 0,50/1,0 + 0,10/0,042 + 0,02/0,8 = 0,17 + 0,50 + 2,38 + 0,025 ≈ 3,08 m²·K/W. U = 1 / 3,08 ≈ 0,325 W/(m²·K). Le pisé reste côté intérieur : sa masse est accessible depuis la pièce et l’isolant extérieur le protège du froid.` },
      ],
    },
    {
      id: 'bois-construction',
      niveau: 2,
      titre: `Le bois dans la construction`,
      materiau: ['bois-massif', 'osb'],
      bref: `<p>Le bois est le premier matériau biosourcé de la construction : ossature, charpente, poteaux-poutres, panneaux massifs, bardages, menuiseries. Il porte beaucoup pour son poids, se préfabrique, et un m³ de résineux stocke de l’ordre de 0,8 t de CO<sub>2</sub>. Il n’isole pas pour autant : dans une ossature, les montants sont des ponts thermiques répartis. Sa durabilité dépend de la conception vis-à-vis de l’eau et du choix de l’essence selon la classe d’emploi. Au feu, il brûle, mais de façon prévisible, ce qui permet de dimensionner sa résistance.</p>`,
      sections: [
        {
          titre: `Les systèmes constructifs`,
          html: `<ul>
<li><strong>Ossature bois</strong> : montants et traverses de section modeste, contreventés par des panneaux, avec l’isolant entre montants. Le système le plus répandu en maison individuelle.</li>
<li><strong>Poteaux-poutres</strong> : grandes portées, façades libres, remplissage isolant indépendant.</li>
<li><strong>Panneaux massifs</strong> (bois lamellé croisé) : murs et planchers porteurs pour le logement collectif et le tertiaire.</li>
<li><strong>Charpente</strong> traditionnelle ou industrialisée.</li>
</ul>
<p>Environ la moitié de la masse sèche du bois est du carbone. Un m³ de résineux contenant environ 450 kg de bois sec stocke donc environ 225 kg de carbone, soit 225 × 3,67 ≈ 825 kg de CO<sub>2</sub>.</p>`,
        },
        {
          titre: `Le bois n’est pas un isolant`,
          html: `<p>Le λ du bois résineux (≈ 0,13 W/(m·K)) vaut environ trois fois celui d’un isolant fibreux. Dans une paroi à ossature, les montants, lisses et renforts occupent couramment 10 à 15 % de la surface et forment des ponts thermiques répartis. Les ponts thermiques en général sont traités dans le module Bases.</p>
<div class="formule">U<sub>moyen</sub> ≈ f<sub>isolant</sub> × U<sub>isolant</sub> + f<sub>bois</sub> × U<sub>bois</sub> (méthode simplifiée des flux parallèles)</div>
<div class="exemple"><strong>Exemple.</strong> Montants de 145 mm, fibre de bois souple (λ = 0,038), 12 % de bois, R<sub>si</sub> + R<sub>se</sub> = 0,17. Partie isolée : U = 1 / (0,145/0,038 + 0,17) = 1 / 3,99 ≈ 0,251. Partie bois : U = 1 / (0,145/0,13 + 0,17) = 1 / 1,29 ≈ 0,778. U<sub>moyen</sub> = 0,88 × 0,251 + 0,12 × 0,778 ≈ 0,314 W/(m²·K), soit 25 % de plus que la partie isolée. Avec 60 mm de fibre rigide continue (λ = 0,042, R = 1,43) ajoutée sur les deux chemins : U<sub>moyen</sub> = 0,88 / 5,42 + 0,12 / 2,71 ≈ 0,207 W/(m²·K). Cette méthode sous-estime un peu U ; la NF EN ISO 6946 donne la méthode complète.</div>`,
        },
        {
          titre: `Humidité, durabilité, OSB`,
          html: `<p>Le bois devient vulnérable aux champignons lorsque son humidité dépasse durablement environ 20 %. La NF EN 335 définit cinq <strong>classes d’emploi</strong>, de 1 (intérieur sec) à 4 (contact avec le sol ou l’eau douce) et 5 (eau de mer) ; pour chacune, on choisit une essence assez durable (NF EN 350) ou un traitement adapté. La première protection reste la conception : éloigner le bois du sol, couvrir les abouts, faire écouler l’eau, ventiler les bardages. Le bois de structure est posé sec.</p>
<p>L’<strong>OSB</strong> sert au contreventement et en support de plancher ou de toiture (type OSB/3 en milieu humide). Côté intérieur, à joints traités, il peut servir de frein-vapeur. Sa résistance à la vapeur est très variable : les valeurs tabulées (μ ≈ 30 à 50) sont bien plus faibles que certaines valeurs déclarées.</p>
<div class="attention"><strong>À éviter.</strong> Un OSB côté extérieur d’une paroi biosourcée conçue pour sécher vers l’extérieur avec un simple frein-vapeur : il bloque ce séchage. Il n’est acceptable à cet endroit que si la paroi est nettement plus fermée côté intérieur, selon le NF DTU 31.2 ou un calcul hygrothermique. Un pied de poteau encastré dans le béton.</div>`,
        },
        {
          titre: `Le bois et le feu`,
          html: `<p>Le bois est combustible, mais une pièce massive brûle lentement : une couche de charbon se forme en surface, isole le cœur et ralentit la progression. Pour les résineux massifs, les vitesses de carbonisation retenues par l’Eurocode 5 sont de l’ordre de 0,65 à 0,8 mm/min. On peut ainsi dimensionner une section pour qu’elle porte encore après une durée d’incendie donnée.</p>
<div class="exemple"><strong>Exemple.</strong> Une poutre de 120 × 240 mm exposée sur trois faces pendant 30 min, à 0,8 mm/min, perd 30 × 0,8 = 24 mm sur chaque face exposée. Il reste environ (120 − 2 × 24) × (240 − 24) = 72 × 216 mm de bois sain ; la face supérieure, protégée par le plancher, ne carbonise pas. Le calcul réglementaire retire en plus une fine couche de bois, sous le charbon, considérée comme sans résistance.</div>`,
        },
      ],
      retenir: [
        `Le bois porte et stocke du carbone (≈ 0,8 t de CO<sub>2</sub> par m³ de résineux), mais n’isole pas.`,
        `Les montants d’ossature dégradent nettement le U ; un isolant continu les corrige.`,
        `Classe d’emploi (NF EN 335) : essence durable ou traitement adapté ; au-delà d’environ 20 % d’humidité durable, risque de pourriture.`,
        `OSB : frein-vapeur possible côté intérieur ; côté extérieur seulement si la paroi est nettement plus fermée côté intérieur.`,
        `Au feu, le bois massif carbonise à vitesse connue (≈ 0,65 à 0,8 mm/min pour les résineux).`,
      ],
      sources: [
        `NF EN 335 (durabilité du bois : classes d’emploi)`,
        `NF EN 350 (durabilité naturelle du bois)`,
        `NF DTU 31.1 (charpente en bois)`,
        `NF DTU 31.2 (construction de maisons et bâtiments à ossature en bois)`,
        `NF EN 1995-1-1 et NF EN 1995-1-2 (Eurocode 5)`,
        `NF EN 300 (panneaux OSB)`,
        `NF EN ISO 6946 (résistance et coefficient de transmission thermiques des parois)`,
      ],
      questions: [
        { type: 'num', q: `Paroi à ossature : 88 % de la surface a un U de 0,25 W/(m²·K), et les 12 % occupés par le bois ont un U de 0,78 W/(m²·K). Quel est le U moyen par la méthode simplifiée des flux parallèles ?`, reponse: 0.314, tol: 0.03, unite: 'W/(m²·K)',
          expl: `U = 0,88 × 0,25 + 0,12 × 0,78 = 0,220 + 0,094 = 0,314 W/(m²·K). Le bois, qui n’occupe que 12 % de la surface, augmente les déperditions d’environ 25 %. Cette méthode sous-estime un peu U ; la NF EN ISO 6946 donne la méthode complète.` },
        { type: 'num', q: `Un poteau en lamellé-collé résineux de 200 × 200 mm est exposé au feu sur ses quatre faces pendant 45 min. Avec une vitesse de carbonisation de 0,7 mm/min, quel est le côté de la section restante non carbonisée ?`, reponse: 137, tol: 0.03, unite: 'mm',
          expl: `Épaisseur carbonisée par face : 45 × 0,7 = 31,5 mm. Chaque dimension perd deux faces : 200 − 2 × 31,5 = 137 mm. Le calcul de résistance au feu retire en plus une fine couche sans résistance sous le charbon, puis vérifie que la section restante porte la charge.` },
        { type: 'qcm', q: `Quelle classe d’emploi correspond à un poteau en bois en contact avec le sol ?`, choix: [`Classe 4`, `Classe 1`, `Classe 2`, `Classe 3`], bonne: 0,
          expl: `NF EN 335 : 1 intérieur sec ; 2 intérieur avec humidification occasionnelle ; 3 extérieur sans contact avec le sol ; 4 contact avec le sol ou l’eau douce ; 5 eau de mer. Un poteau au contact du sol relève de la classe 4. Mieux vaut encore le surélever sur un pied métallique.` },
        { type: 'vf', q: `Un OSB placé côté extérieur d’une paroi biosourcée équipée d’un simple frein-vapeur intérieur peut bloquer son séchage.`, bonne: true,
          expl: `Une paroi avec frein-vapeur (Sd de quelques mètres) est conçue pour sécher vers l’extérieur. Un OSB extérieur, dont le Sd est de l’ordre du mètre selon l’épaisseur et le μ retenu, réduit fortement l’écart d’ouverture entre les deux faces : la vapeur entrée l’hiver s’évacue mal. Il faut soit un panneau extérieur ouvert (fibre de bois), soit une paroi nettement plus fermée côté intérieur, vérifiée par le calcul.` },
        { type: 'qcm', q: `Pourquoi ne faut-il pas encastrer un pied de poteau en bois dans le béton ?`, choix: [`L’eau s’y accumule sans pouvoir sécher et le bois pourrit`, `Le béton attaque chimiquement le bois`, `Le poteau ne peut plus être contreventé`, `Le béton empêche le bois de carboniser en cas d’incendie`], bonne: 0,
          expl: `Un pied encastré retient l’eau de pluie et de condensation sans possibilité de séchage : le bois dépasse durablement 20 % d’humidité et pourrit, souvent sans signe visible. On le pose sur un pied métallique qui l’écarte du sol et laisse l’eau s’écouler.` },
      ],
    },
    {
      id: 'choisir-isolant-biosource',
      niveau: 2,
      titre: `Choisir un isolant biosourcé`,
      outil: 'paroi',
      bref: `<p>Il n’existe pas de meilleur isolant biosourcé dans l’absolu : le choix dépend de la paroi, de son exposition à l’eau, du confort d’été recherché, du feu, de l’acoustique, du budget, du carbone et de la filière locale. La méthode consiste à fixer d’abord la résistance thermique visée et les contraintes de la paroi, puis à comparer les candidats à R égal : épaisseur, masse, capacité thermique, ouverture à la vapeur, coût, impact. Un λ un peu moins bon se compense par quelques centimètres ; une erreur d’usage, elle, ne se rattrape pas.</p>`,
      sections: [
        {
          titre: `Les critères`,
          html: `<table><thead><tr><th>Critère</th><th>Ce qu’on regarde</th></tr></thead><tbody>
<tr><td>Hiver</td><td>λ certifié, épaisseur disponible pour atteindre R, continuité de l’isolant</td></tr>
<tr><td>Été</td><td>Masse volumique × chaleur spécifique, diffusivité, déphasage de la paroi</td></tr>
<tr><td>Hygrothermie</td><td>μ, hygroscopicité, sensibilité à l’eau liquide, sens de séchage de la paroi</td></tr>
<tr><td>Feu</td><td>Euroclasse du produit, protection par un parement, exigences du bâtiment</td></tr>
<tr><td>Acoustique</td><td>Isolants souples et fibreux en cloisons et doublages ; masse contre les bruits extérieurs</td></tr>
<tr><td>Coût</td><td>Prix posé à R égal : la ouate soufflée est proche des laines minérales ; fibre de bois, chanvre et lin sont plus chers ; le liège est parmi les plus coûteux</td></tr>
<tr><td>Carbone</td><td>FDES : impact de fabrication et carbone biogénique stocké</td></tr>
<tr><td>Disponibilité</td><td>Filière locale, entreprises formées, référentiel (NF DTU, règles professionnelles, Avis technique)</td></tr>
</tbody></table>`,
        },
        {
          titre: `Une méthode en cinq étapes`,
          html: `<ol>
<li><strong>Définir la paroi</strong> : neuf ou rénovation, support, exposition à l’eau (pluie, sol, rejaillissement), pièce humide ou non, contraintes de feu et d’épaisseur.</li>
<li><strong>Fixer R</strong> (ou U) et calculer l’épaisseur de chaque candidat.</li>
<li><strong>Éliminer</strong> les produits incompatibles : contact avec l’eau, compression, vrac en paroi verticale, domaine d’emploi d’un Avis technique.</li>
<li><strong>Comparer</strong> les candidats restants à R égal : masse et capacité thermique surfaciques, ouverture à la vapeur, coût posé, carbone.</li>
<li><strong>Vérifier</strong> la paroi complète : membrane intérieure, comportement hygrothermique (Glaser ou calcul dynamique, voir le module Hygrothermie), confort d’été.</li>
</ol>
<div class="formule">e = R × λ ; m<sub>s</sub> = e × ρ ; C<sub>s</sub> = m<sub>s</sub> × c</div>`,
        },
        {
          titre: `Exemple chiffré : toiture à R = 6 m²·K/W`,
          html: `<div class="exemple"><strong>Exemple.</strong> Isolant seul, valeurs de calcul indicatives de la bibliothèque de matériaux.
<table><thead><tr><th>Isolant</th><th>λ</th><th>ρ (kg/m³)</th><th>e (cm)</th><th>m<sub>s</sub> (kg/m²)</th><th>C<sub>s</sub> (kJ/(m²·K))</th></tr></thead><tbody>
<tr><td>Laine de verre</td><td>0,032</td><td>28</td><td>19,2</td><td>5,4</td><td>5,5</td></tr>
<tr><td>Fibre de bois souple</td><td>0,038</td><td>50</td><td>22,8</td><td>11,4</td><td>23,9</td></tr>
<tr><td>Ouate de cellulose</td><td>0,040</td><td>45</td><td>24,0</td><td>10,8</td><td>20,5</td></tr>
<tr><td>Laine de chanvre</td><td>0,040</td><td>35</td><td>24,0</td><td>8,4</td><td>14,3</td></tr>
<tr><td>Fibre de bois rigide</td><td>0,042</td><td>140</td><td>25,2</td><td>35,3</td><td>74,1</td></tr>
<tr><td>Paille</td><td>0,052</td><td>110</td><td>31,2</td><td>34,3</td><td>61,8</td></tr>
</tbody></table>
Lecture : l’écart d’épaisseur atteint 12 cm entre la laine de verre et la paille, ce qui compte en rampant ou en rénovation. La capacité thermique, elle, varie d’un facteur 13 : fibre rigide et paille stockent onze à treize fois plus de chaleur que la laine de verre, fibre souple et ouate environ quatre fois plus.</div>
<p>Une solution mixte est souvent la meilleure : 18 cm de fibre souple entre chevrons et 6 cm de fibre rigide en sarking donnent R = 0,18/0,038 + 0,06/0,042 ≈ 4,74 + 1,43 = 6,17 m²·K/W et C<sub>s</sub> = 0,18 × 50 × 2,1 + 0,06 × 140 × 2,1 ≈ 36,5 kJ/(m²·K), tout en recouvrant les chevrons. L’outil Paroi permet de comparer les déphasages.</p>`,
        },
        {
          titre: `Cas d’usage types`,
          html: `<ul>
<li><strong>Combles perdus</strong> : ouate soufflée (coût, capacité thermique), ou fibre de bois en vrac.</li>
<li><strong>Rampants et toitures légères</strong> : fibre souple entre chevrons, complétée si possible par un sarking en fibre rigide ; ouate insufflée en caissons.</li>
<li><strong>Murs à ossature neufs</strong> : fibre souple, ouate insufflée, paille ou béton de chanvre selon l’épaisseur et la filière, avec un panneau rigide continu à l’extérieur.</li>
<li><strong>ITE sous enduit</strong> : fibre de bois rigide ou liège, uniquement dans un système sous Avis technique ; isolant imputrescible en pied de mur.</li>
<li><strong>Bâti ancien perspirant</strong> : béton ou enduit chaux-chanvre, terre-paille, fibre de bois, avec des parements ouverts à la vapeur.</li>
<li><strong>Zones enterrées ou sous dallage</strong> : la plupart des biosourcés sont exclus ; liège ou isolants non biosourcés adaptés.</li>
</ul>
<div class="attention"><strong>À éviter.</strong> Choisir sur le seul λ ou le seul prix au m². Comparer à épaisseur égale au lieu de R égal. Attendre un bon déphasage d’un isolant léger parce qu’il est biosourcé : une laine de chanvre ou de mouton stocke bien moins de chaleur qu’un panneau dense. Oublier le feu : un isolant combustible doit être protégé. Prescrire un produit sans certificat ni évaluation technique.</div>`,
        },
      ],
      retenir: [
        `Toujours comparer à R égal : e = R × λ.`,
        `Éliminer d’abord les produits incompatibles avec l’usage (eau, compression, vrac en vertical, domaine d’emploi).`,
        `Pour l’été, regarder la masse et la capacité thermique par m², pas l’étiquette « biosourcé ».`,
        `Une solution mixte (souple entre éléments + rigide continu) combine R, déphasage et correction des ponts thermiques.`,
        `Vérifier la paroi complète : membrane, hygrothermie, feu.`,
      ],
      sources: [
        `NF EN ISO 6946 (résistance et coefficient de transmission thermiques des parois)`,
        `NF EN ISO 10456 (propriétés hygrothermiques des matériaux : valeurs utiles)`,
        `NF EN 13501-1 (classement de réaction au feu des produits de construction)`,
        `Certification ACERMI`,
        `Base INIES (FDES)`,
        `ADEME : guides pratiques sur l’isolation thermique des logements`,
      ],
      questions: [
        { type: 'num', q: `Pour R = 6 m²·K/W, quelle différence d’épaisseur y a-t-il entre la paille (λ = 0,052) et une laine de verre (λ = 0,032) ?`, reponse: 12, tol: 0.03, unite: 'cm',
          expl: `Paille : e = 6 × 0,052 = 0,312 m. Laine de verre : e = 6 × 0,032 = 0,192 m. Écart : 0,312 − 0,192 = 0,12 m, soit 12 cm. En construction neuve, cet écart s’absorbe dans l’épaisseur du mur ; en rénovation ou en rampant, il peut être décisif.` },
        { type: 'num', q: `Quelle est la capacité thermique surfacique d’une couche de 10 cm de fibre de bois rigide (ρ = 140 kg/m³, c = 2 100 J/(kg·K)) ?`, reponse: 29.4, tol: 0.03, unite: 'kJ/(m²·K)',
          expl: `Masse surfacique : 0,10 × 140 = 14 kg/m². Capacité : 14 × 2 100 = 29 400 J/(m²·K) ≈ 29,4 kJ/(m²·K). Pour comparaison, 10 cm de laine de verre à 28 kg/m³ : 0,10 × 28 × 1 030 ≈ 2,9 kJ/(m²·K), dix fois moins.` },
        { type: 'qcm', q: `Sur quelle base faut-il comparer deux isolants ?`, choix: [`À résistance thermique R égale`, `À épaisseur égale`, `À prix égal pour 10 cm`, `À masse volumique égale`], bonne: 0,
          expl: `Deux isolants n’isolent pas autant à épaisseur égale. On fixe la résistance thermique visée, on calcule l’épaisseur de chacun (e = R × λ), puis on compare le prix posé, la masse, la capacité thermique et l’impact carbone pour cette même performance.` },
        { type: 'vf', q: `Une laine de chanvre légère apporte autant de déphasage qu’un panneau de fibre de bois rigide de même R.`, bonne: false,
          expl: `À R = 6 : laine de chanvre, 0,24 m × 35 kg/m³ × 1 700 J/(kg·K) ≈ 14 kJ/(m²·K) ; fibre de bois rigide, 0,252 m × 140 × 2 100 ≈ 74 kJ/(m²·K). Le panneau rigide stocke environ cinq fois plus de chaleur : c’est la masse qui fait le déphasage, pas l’origine biosourcée.` },
        { type: 'qcm', q: `Pour isoler par l’extérieur sous enduit un mur en maçonnerie, quel choix est correct ?`, choix: [`Un système complet isolant + enduit sous Avis technique, avec un isolant imputrescible en pied de mur`, `Des panneaux de laine de chanvre enduits directement`, `De la ouate projetée recouverte d’un enduit ciment`, `Des bottes de paille enduites jusqu’au sol`], bonne: 0,
          expl: `En ITE sous enduit, on n’assemble pas librement un isolant et un enduit : seul un système complet évalué est admis, dans son domaine d’emploi. Une laine souple ne peut pas servir de support d’enduit ; la ouate sous enduit ciment cumule deux erreurs ; et la paille ne descend jamais jusqu’au sol.` },
      ],
    },
    // ------------------------------------------------------------------ niveau 3
    {
      id: 'pathologies-impossibilites',
      niveau: 3,
      titre: `Pathologies et impossibilités de mise en œuvre`,
      outil: 'paroi',
      bref: `<p>Les matériaux biosourcés tolèrent la vapeur d’eau, pas l’humidité durable : presque toutes leurs pathologies viennent de l’eau liquide, d’une condensation non maîtrisée ou d’un séchage empêché. S’y ajoutent le tassement des vracs et des produits légers, les nuisibles et le feu, surtout pendant le chantier. Une paroi biosourcée saine repose sur quelques principes : la protéger de la pluie et du sol, la rendre étanche à l’air, l’ouvrir davantage vers l’extérieur que vers l’intérieur, et soigner les points singuliers.</p>`,
      sections: [
        {
          titre: `Eau liquide et remontées capillaires`,
          html: `<p>Pluie battante, fuite de couverture, rejaillissement, eau de chantier : un isolant biosourcé mouillé perd une partie de sa résistance thermique puis, si l’humidité dure, moisit ou pourrit. Son hygroscopicité, utile pour tamponner la vapeur, n’aide en rien face à des apports d’eau liquide répétés. Au contact d’un sol ou d’une maçonnerie humide, l’eau monte en outre par capillarité.</p>
<div class="attention"><strong>Impossibilités.</strong> Paille, fibre de bois, ouate, laines végétales ou béton de chanvre posés au contact du sol ou sur une dalle sans coupure de capillarité. Isolant biosourcé descendu jusqu’au terrain en ITE. Doublage biosourcé d’un mur ancien au pied humide sans traitement préalable des causes (drainage, enduits perméables, gestion des eaux pluviales).</div>
<p>Parades : couverture posée avant les isolants, débords de toit ; pare-pluie et lame d’air ventilée derrière les bardages ; appuis de fenêtre avec pente et rejingot ; soubassement surélevé avec arase étanche ; isolant imputrescible en pied de façade ; chantier protégé chaque soir.</p>`,
        },
        {
          titre: `Vapeur et condensation`,
          html: `<p>En hiver, la vapeur migre de l’intérieur chaud et humide vers l’extérieur froid. Elle condense là où la paroi descend sous le point de rosée, typiquement sur la face intérieure du panneau extérieur. Deux voies s’additionnent :</p>
<ul>
<li><strong>la diffusion</strong> à travers les matériaux, réglée par leurs Sd : on rend la paroi plus fermée à l’intérieur qu’à l’extérieur ;</li>
<li><strong>la convection</strong> par les fuites d’air, qui transporte en général bien plus de vapeur que la diffusion : une membrane déchirée ou mal raccordée perd son rôle.</li>
</ul>
<div class="formule">S<sub>d</sub> = μ × e (en m)</div>
<div class="exemple"><strong>Exemple.</strong> Côté extérieur d’une ossature, un OSB de 12 mm (μ pris à 100) a un Sd de 100 × 0,012 = 1,2 m ; 35 mm de fibre de bois rigide (μ ≈ 3 à 5) ont un Sd d’environ 0,10 à 0,18 m. Derrière un frein-vapeur de Sd = 3 m, le rapport intérieur / extérieur vaut 3 / 1,2 = 2,5 avec l’OSB, contre environ 17 à 30 avec la fibre rigide. La seconde paroi sèche bien plus facilement vers l’extérieur.</div>
<p>Les méthodes de vérification (Glaser, calcul hygrothermique dynamique) sont présentées dans le module Hygrothermie. Pour les biosourcés, le calcul dynamique est préférable : il tient compte du stockage d’humidité, des pluies et du séchage estival. L’outil Paroi donne une première estimation.</p>`,
        },
        {
          titre: `Tassement, nuisibles et feu`,
          html: `<p><strong>Tassement.</strong> Un vrac léger ou un panneau souple mal maintenu s’affaisse en paroi verticale ou inclinée : un vide se forme en partie haute, invisible, très déperditif, où la vapeur peut condenser. Parades : densité d’insufflation conforme à l’évaluation du produit, caissons fermés, bottes de paille denses et serrées, maintien mécanique des panneaux souples.</p>
<p><strong>Rongeurs et insectes.</strong> Les rongeurs cherchent des cavités chaudes : grilles en entrée et sortie des lames d’air, fermeture des passages en pied de mur et en sous-face, pas de vide accessible. Les laines animales exigent un traitement anti-mites durable. Dans les zones délimitées par arrêté préfectoral, des dispositions contre les termites s’imposent aux constructions neuves.</p>
<p><strong>Feu.</strong> La plupart des isolants biosourcés sont combustibles : ils doivent être protégés par un parement (plaque de plâtre, enduit) et tenus à distance des conduits de fumée, spots encastrés et équipements électriques. Le chantier est la phase la plus exposée : isolant à nu, travaux par points chauds à proscrire ou à encadrer.</p>`,
        },
        {
          titre: `Erreurs de conception typiques et parades`,
          html: `<table><thead><tr><th>Erreur</th><th>Conséquence</th><th>Parade</th></tr></thead><tbody>
<tr><td>Enduit ciment ou peinture étanche sur paille, chanvre, terre</td><td>Humidité piégée, décollements, pourriture</td><td>Enduits chaux ou terre, peintures ouvertes à la vapeur</td></tr>
<tr><td>Panneau fermé côté extérieur avec un simple frein-vapeur intérieur</td><td>Accumulation d’humidité, condensation</td><td>Panneau extérieur ouvert, ou paroi plus fermée côté intérieur, vérifiée</td></tr>
<tr><td>Membrane intérieure percée par les gaines et boîtiers</td><td>Convection de vapeur, condensation localisée</td><td>Vide technique côté intérieur, raccords adhésifs</td></tr>
<tr><td>Frein-vapeur hygrovariable en pièce constamment humide</td><td>Membrane ouverte en permanence</td><td>Membrane adaptée, ventilation suffisante</td></tr>
<tr><td>Isolant posé humide ou paroi fermée trop tôt</td><td>Moisissures dès la livraison</td><td>Contrôle d’humidité, délai de séchage (chanvre, terre)</td></tr>
<tr><td>Biosourcé en zone de rejaillissement</td><td>Humidification, dégradation de l’enduit</td><td>Soubassement, isolant imputrescible en partie basse</td></tr>
</tbody></table>`,
        },
      ],
      retenir: [
        `L’eau liquide et le séchage empêché causent l’essentiel des pathologies.`,
        `Jamais de biosourcé au contact du sol ni dans la zone de rejaillissement.`,
        `Paroi étanche à l’air et plus fermée à l’intérieur qu’à l’extérieur : la convection transporte bien plus de vapeur que la diffusion.`,
        `Vracs et produits légers : densité et maintien contre le tassement.`,
        `Isolants combustibles : parement protecteur, écarts au feu, vigilance pendant le chantier.`,
      ],
      sources: [
        `NF EN ISO 13788 (température superficielle et condensation : méthode de Glaser)`,
        `NF EN 15026 (simulation hygrothermique dynamique)`,
        `NF DTU 31.2 (construction de maisons et bâtiments à ossature en bois)`,
        `NF DTU 24.1 (travaux de fumisterie)`,
        `Fiches Pathologie bâtiment (AQC)`,
        `Règles professionnelles de construction en paille ; règles professionnelles des bétons de chanvre`,
      ],
      questions: [
        { type: 'num', q: `Paroi à ossature : frein-vapeur intérieur de Sd = 2 m ; côté extérieur, OSB de 15 mm avec μ = 100. Quel est le rapport Sd intérieur / Sd extérieur ?`, reponse: 1.33, tol: 0.05, unite: '',
          expl: `Sd de l’OSB = μ × e = 100 × 0,015 = 1,5 m. Rapport : 2 / 1,5 ≈ 1,33. Les deux faces sont presque aussi fermées l’une que l’autre : la vapeur entrée l’hiver sèche mal. Avec 35 mm de fibre de bois rigide (μ = 3, Sd ≈ 0,1 m), le rapport monterait à environ 19. La vérification se fait par un calcul de Glaser ou un calcul dynamique.` },
        { type: 'num', q: `Air intérieur à 20 °C et 60 % d’humidité relative. Quel est son point de rosée ?`, reponse: 12.0, tol: 0.05, unite: '°C',
          expl: `Formule de Magnus : γ = ln(φ) + 17,27 × θ / (237,7 + θ) = ln(0,60) + 17,27 × 20 / 257,7 = −0,511 + 1,340 = 0,829. θ<sub>r</sub> = 237,7 × γ / (17,27 − γ) = 237,7 × 0,829 / 16,44 ≈ 12,0 °C. Toute surface plus froide que 12 °C atteinte par cet air, par diffusion ou par une fuite d’air, condense.` },
        { type: 'qcm', q: `Quelle voie transporte en général le plus de vapeur d’eau dans une paroi ?`, choix: [`La convection par les fuites d’air`, `La diffusion à travers les matériaux`, `La conduction dans l’isolant`, `Le rayonnement`], bonne: 0,
          expl: `L’air qui passe par une fuite emporte toute la vapeur qu’il contient : à travers une fente, la quantité d’eau apportée dans la paroi peut dépasser de loin celle qui diffuse à travers une membrane continue. D’où l’importance d’une étanchéité à l’air soignée, raccords compris.` },
        { type: 'vf', q: `Grâce à son hygroscopicité, un isolant biosourcé supporte sans dommage une petite fuite de toiture répétée.`, bonne: false,
          expl: `L’hygroscopicité permet d’absorber et de restituer de la vapeur, en petites quantités et de façon réversible. Une fuite répétée apporte de l’eau liquide en quantité : l’isolant se gorge d’eau, perd sa résistance thermique, puis moisit ou pourrit. La seule parade est de supprimer la fuite.` },
        { type: 'qcm', q: `Pourquoi crée-t-on un vide technique côté intérieur de la membrane d’étanchéité à l’air ?`, choix: [`Pour passer gaines et boîtiers sans percer la membrane`, `Pour ventiler l’isolant`, `Pour améliorer le déphasage`, `Pour drainer l’eau de condensation`], bonne: 0,
          expl: `Posés directement contre l’isolant, les gaines, boîtiers et prises percent la membrane. Un vide technique, réalisé avec des tasseaux côté intérieur, permet de passer les réseaux sans la percer : l’étanchéité à l’air et le contrôle de la vapeur sont préservés.` },
      ],
    },
    {
      id: 'biosources-reglementation',
      niveau: 3,
      titre: `Biosourcés, assurance et réglementation`,
      bref: `<p>Un matériau biosourcé s’assure sans difficulté lorsqu’il est mis en œuvre selon un référentiel reconnu : NF DTU, règles professionnelles acceptées par la C2P, Avis technique, DTA ou ATEx. Sinon, la technique est non courante et se déclare à l’assureur. En façade, la réglementation incendie limite la propagation du feu d’un niveau à l’autre, ce qui encadre l’emploi des isolants combustibles. La RE2020, enfin, valorise le carbone biogénique grâce à son ACV dynamique simplifiée.</p>`,
      sections: [
        {
          titre: `Techniques courantes et non courantes`,
          html: `<p>Dans la rédaction usuelle des contrats d’assurance construction, sont <strong>courants</strong> les travaux conformes à une norme homologuée (NF DTU) ou à des règles professionnelles acceptées par la C2P, et les procédés sous Avis technique ou DTA valides non mis en observation, ou sous ATEx favorable. Les techniques <strong>non courantes</strong> se déclarent à l’assureur, qui peut refuser, poser des conditions ou appliquer une surprime ; les termes exacts varient selon les contrats.</p>
<table><thead><tr><th>Document</th><th>Objet</th><th>Émetteur</th></tr></thead><tbody>
<tr><td>Avis technique</td><td>Procédé non traditionnel sans marquage CE</td><td>Groupe spécialisé de la CCFAT (secrétariat CSTB)</td></tr>
<tr><td>DTA</td><td>Produit marqué CE : conditions d’emploi en France</td><td>Groupe spécialisé de la CCFAT</td></tr>
<tr><td>ATEx</td><td>Procédé innovant, pour un chantier ou une durée limitée</td><td>CSTB</td></tr>
<tr><td>Règles professionnelles</td><td>Technique de filière</td><td>Rédigées par la filière, acceptées par la C2P</td></tr>
</tbody></table>`,
        },
        {
          titre: `Où en sont les biosourcés ?`,
          html: `<ul>
<li><strong>Paille en remplissage d’ossature</strong> : règles professionnelles acceptées par la C2P depuis 2012 ; la paille porteuse reste non courante.</li>
<li><strong>Béton de chanvre</strong> : règles professionnelles acceptées, révisées en 2024 et limitées aux parois verticales (murs, cloisons, doublages) ; sols et toitures, couverts par la version de 2012, n’en font plus partie.</li>
<li><strong>Ouate de cellulose</strong> : soufflage en combles perdus selon le NF DTU 45.11 ; insufflation et projection sous Avis technique ou DTA.</li>
<li><strong>Isolants en panneaux</strong> (fibre de bois, chanvre, lin, laine de mouton) : NF DTU ou évaluation technique selon le produit et l’ouvrage ; le NF DTU 45.10 (combles, panneaux et rouleaux) ne vise que les laines minérales. ITE et sarking : Avis technique ou DTA.</li>
<li><strong>Terre crue</strong> : guides de bonnes pratiques par technique ; position de l’assureur à vérifier au cas par cas.</li>
</ul>`,
        },
        {
          titre: `Feu en façade : le principe`,
          html: `<p>Le risque propre aux façades est la propagation verticale de l’incendie : les flammes sortant d’une baie atteignent le niveau supérieur, par l’extérieur ou par la lame d’air d’un bardage qui fait cheminée. Les exigences dépendent du type de bâtiment (habitation selon sa famille, ERP, IGH…) et de sa hauteur. Les leviers sont toujours les mêmes : la <strong>réaction au feu</strong> des produits (Euroclasses de la NF EN 13501-1) et la masse combustible en façade ; la distance entre baies superposées ; les <strong>recoupements</strong> (bandes incombustibles, déflecteurs, recoupement de la lame d’air à chaque niveau) ; la protection des isolants et le traitement des tableaux et linteaux.</p>
<p>Des guides de préconisations et les Avis techniques des systèmes précisent les dispositions. Les seuils (hauteurs, distances, classements) se lisent dans les textes applicables au projet et ne se transposent pas d’un bâtiment à l’autre.</p>
<div class="attention"><strong>À éviter.</strong> Appliquer à un collectif les dispositions d’une maison individuelle. Supprimer ou interrompre les bandes de recoupement prévues par l’Avis technique. Laisser une lame d’air ventilée continue sur plusieurs niveaux sans recoupement.</div>`,
        },
        {
          titre: `RE2020 et ACV dynamique simplifiée`,
          html: `<p>La RE2020 plafonne l’impact carbone du bâtiment sur 50 ans, calculé à partir des FDES et, à défaut, de données par défaut volontairement pénalisantes ; les indicateurs sont présentés dans le module Bioclimatique. Son <strong>ACV dynamique simplifiée</strong> pondère chaque émission selon sa date : une émission à la construction compte pleinement, une émission lointaine compte moins, car elle contribue moins longtemps au réchauffement sur l’horizon de calcul. Pour les biosourcés :</p>
<ul>
<li>le carbone stocké dans le produit est compté comme une absorption au moment de la construction ;</li>
<li>sa réémission en fin de vie, des décennies plus tard, est comptée avec un poids réduit ;</li>
<li>le bilan net devient favorable, alors qu’une ACV statique le rend neutre si tout le carbone est réémis.</li>
</ul>
<p>Un indicateur informatif, <strong>StockC</strong> (kg C/m²), mesure le carbone biogénique stocké dans le bâtiment, sans seuil à respecter.</p>`,
        },
        {
          titre: `Commande publique et label`,
          html: `<p>Le code de l’environnement, depuis la loi Climat et résilience de 2021, prévoit qu’à partir du 1<sup>er</sup> janvier 2030 l’usage de matériaux biosourcés ou bas-carbone intervienne dans au moins 25 % des rénovations lourdes et des constructions relevant de la commande publique.</p>
<p>Le <strong>label « bâtiment biosourcé »</strong>, révisé en 2024, se fonde sur le carbone biogénique stocké, calculé selon la méthode RE2020 et rapporté à la surface de référence. Pour l’habitation, les seuils des trois niveaux sont de 15, 25 et 45 kg C/m². Le premier niveau exige des produits biosourcés dans au moins deux fonctions, le deuxième dans deux fonctions dont l’isolation, le troisième dans trois fonctions dont l’isolation.</p>
<div class="exemple"><strong>Exemple.</strong> Logement de 100 m² de surface de référence, avec 3 000 kg de carbone biogénique stocké selon le calcul : ratio = 3 000 / 100 = 30 kg C/m². Il dépasse le seuil du deuxième niveau (25), pas celui du troisième (45) ; le deuxième niveau suppose aussi que l’isolation compte parmi les fonctions biosourcées.</div>`,
        },
      ],
      retenir: [
        `Courant : NF DTU, règles professionnelles acceptées par la C2P, Avis technique ou DTA non mis en observation, ATEx favorable. Le reste se déclare.`,
        `Paille en remplissage et béton de chanvre en parois verticales disposent de règles professionnelles acceptées.`,
        `En façade, la réglementation limite la propagation verticale du feu ; les seuils sont propres à chaque bâtiment.`,
        `L’ACV dynamique simplifiée de la RE2020 pondère les émissions par leur date : le stockage biogénique devient un bénéfice net.`,
        `Dès 2030, au moins 25 % des constructions et rénovations lourdes publiques devront recourir aux biosourcés ou bas-carbone.`,
      ],
      sources: [
        `Publication semestrielle de la C2P (AQC) : règles professionnelles acceptées et procédés mis en observation`,
        `CSTB : procédures d’Avis technique, de DTA et d’ATEx`,
        `Instruction technique 249 relative aux façades`,
        `Guide « Bois construction et propagation du feu par les façades »`,
        `NF EN 13501-1 (classement de réaction au feu des produits de construction)`,
        `Arrêté du 4 août 2021 relatif aux exigences de performance énergétique et environnementale des constructions (RE2020) et sa méthode de calcul`,
        `Loi Climat et résilience du 22 août 2021 et code de l’environnement`,
        `Arrêté du 2 juillet 2024 relatif au label « bâtiment biosourcé »`,
      ],
      questions: [
        { type: 'qcm', q: `Laquelle de ces situations relève d’une technique non courante ?`, choix: [`Un mur en paille porteuse`, `Un remplissage d’ossature en paille selon les règles professionnelles`, `Un soufflage de ouate en combles perdus selon le NF DTU 45.11`, `Une ITE sous enduit sur fibre de bois sous Avis technique valide, non mis en observation`], bonne: 0,
          expl: `La paille porteuse n’est couverte ni par un NF DTU ni par les règles professionnelles de la paille, qui visent le remplissage d’ossature. Les trois autres situations relèvent d’un référentiel reconnu : règles professionnelles acceptées par la C2P, NF DTU, Avis technique valide.` },
        { type: 'vf', q: `Dans l’ACV dynamique simplifiée de la RE2020, une émission de CO<sub>2</sub> en fin de vie, 50 ans après la construction, pèse autant qu’une émission au moment de la construction.`, bonne: false,
          expl: `Chaque émission est pondérée selon sa date : une émission à la construction compte pleinement, une émission lointaine compte moins parce qu’elle contribue moins longtemps au réchauffement sur l’horizon de calcul. C’est ce qui rend le stockage biogénique avantageux.` },
        { type: 'num', q: `Logement de 140 m² de surface de référence. Quel stock minimal de carbone biogénique faut-il pour le premier niveau du label « bâtiment biosourcé », fixé à 15 kg C/m² pour l’habitation ?`, reponse: 2100, tol: 0.02, unite: 'kg C',
          expl: `Stock minimal = 15 × 140 = 2 100 kg de carbone biogénique. En CO<sub>2</sub> : 2 100 × 44 / 12 ≈ 7 700 kg. Le premier niveau exige aussi des produits biosourcés dans au moins deux fonctions différentes.` },
        { type: 'qcm', q: `Qu’est-ce qu’un DTA ?`, choix: [`Un document qui précise les conditions d’emploi en France d’un produit déjà marqué CE`, `Une norme homologuée de mise en œuvre`, `Une appréciation valable pour un seul chantier`, `Une règle professionnelle rédigée par une filière`], bonne: 0,
          expl: `Le DTA s’applique à un produit couvert par un marquage CE (norme harmonisée ou évaluation technique européenne) : il précise comment l’employer en France. L’Avis technique joue ce rôle pour un procédé sans marquage CE ; l’ATEx vise un chantier ou une durée limitée ; les règles professionnelles sont rédigées par une filière.` },
        { type: 'qcm', q: `Quel est l’objectif principal des dispositions réglementaires sur les façades vis-à-vis du feu ?`, choix: [`Limiter la propagation de l’incendie d’un niveau à l’autre par la façade`, `Interdire tout isolant combustible en façade`, `Garantir la stabilité au feu de la structure porteuse`, `Limiter les fumées à l’intérieur des logements`], bonne: 0,
          expl: `Le risque propre aux façades est la propagation de l’incendie d’un niveau à l’autre, par l’extérieur ou par la lame d’air. Les dispositions (réaction au feu, distances entre baies, recoupements) visent à la limiter ; elles n’interdisent pas par principe les isolants combustibles, mais en encadrent l’emploi selon le bâtiment.` },
      ],
    },
  ],
});
