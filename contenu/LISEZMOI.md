# Contenu de Phi — format et règles de rédaction

Chaque module est un fichier JavaScript classique (pas un module ES) qui s'enregistre ainsi :

```js
PHI.module({
  id: 'bioclimatique',                  // identifiant court, sans accent ni espace
  ordre: 4,                             // position dans le parcours
  titre: 'Conception bioclimatique',
  resume: 'Une phrase qui dit ce que couvre le module.',
  aide: 'Deux phrases maximum : à quoi sert ce module et comment l\'utiliser.',
  lexique: [                            // termes propres au module (fusionnés dans le lexique général)
    { terme: 'Bbio', def: 'Besoin bioclimatique conventionnel (RE2020), en points : …' },
  ],
  fiches: [
    {
      id: 'protections-solaires',       // unique dans tout Phi ; ne jamais le changer une fois publié
      niveau: 2,                        // 1 = Fondamentaux, 2 = Technicien, 3 = Ingénieur
      titre: 'Protections solaires',
      bref: `<p>4 à 6 lignes : l'essentiel à savoir, lisible seul.</p>`,
      sections: [                       // 3 à 6 rubriques dépliables
        { titre: 'Principe', html: `<p>…</p>` },
        { titre: 'Exemple chiffré', html: `<div class="exemple">…</div>` },
      ],
      retenir: ['Phrase courte 1', 'Phrase courte 2', 'Phrase courte 3'],
      sources: ['NF EN ISO 52016-1', 'Guide … (ADEME)'],   // références publiques, sans numéro de page inventé
      materiau: 'paille',               // facultatif : affiche la carte de la bibliothèque de matériaux
      questions: [ /* voir ci-dessous */ ],
    },
  ],
});
```

## Questions

L'identifiant d'une question est `idFiche#rang` : **ajouter les nouvelles questions à la fin**, ne pas réordonner.

```js
{ type: 'qcm', q: 'Énoncé ?', choix: ['bonne réponse', 'leurre', 'leurre', 'leurre'], bonne: 0, expl: 'Pourquoi.' }
{ type: 'vf',  q: 'Affirmation.', bonne: true, expl: 'Pourquoi.' }
{ type: 'num', q: 'Calcul… ?', reponse: 0.25, tol: 0.05, unite: 'W/(m²·K)', expl: 'Calcul pas à pas.' }
```
- `qcm` : 3 ou 4 choix, l'appli les mélange. `bonne` = rang du bon choix dans le tableau.
- `num` : `tol` = tolérance relative (0.05 = ±5 %). L'explication donne le calcul étape par étape.
- Chaque question a une explication utile, même quand on a bon : c'est elle qui fait apprendre.

## Mise en forme autorisée dans les textes (HTML)

`<p> <ul> <ol> <li> <strong> <em> <sub> <sup> <table> <thead> <tbody> <tr> <th> <td> <br>` et trois encadrés :
- `<div class="formule">U = 1 / R<sub>tot</sub></div>` : formule mise en valeur ;
- `<div class="exemple"><strong>Exemple.</strong> …</div>` : cas concret ou calcul détaillé ;
- `<div class="attention"><strong>À éviter.</strong> …</div>` : erreur, pathologie, impossibilité de mise en œuvre.

Symboles en Unicode : λ ψ χ μ ρ φ θ Δ · × ≈ ≤ ≥ ² ³ °. Unités SI avec espace insécable fine si possible (« 0,040 W/(m·K) »).
Nombres à la française : virgule décimale dans les textes (0,040), point dans le code (`reponse: 0.04`).

## Règles de fond (impératives)

1. **Texte original**, rédigé pour Phi. Ne jamais recopier un document, un livre ou une norme.
2. **Aucun nom de personne, d'entreprise cliente, de bureau d'études ou d'employeur.** Organismes publics
   (ADEME, CSTB, Cerema, AQC…) et textes de référence (NF DTU, normes, règles professionnelles) : oui.
   Marques de fabricants : à éviter (dire « panneau de fibre de bois rigide », pas le nom commercial).
3. **Exactitude avant tout.** Valeurs physiques en fourchettes courantes, présentées comme indicatives.
   Seuils réglementaires uniquement si certains ; sinon formuler sans chiffre ou renvoyer au texte.
   Jamais de numéro de page ni d'article inventé.
4. **Pédagogie progressive** : niveau 1 = comprendre, niveau 2 = appliquer et dimensionner,
   niveau 3 = analyser comme un ingénieur (méthodes, hypothèses, limites, calcul dynamique).
5. Ton sobre et direct, phrases courtes, pas de tutoiement ni de vouvoiement dans les fiches.
