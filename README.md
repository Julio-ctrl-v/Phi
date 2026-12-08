# Phi — thermique du bâtiment et construction écologique

Application de révision, du niveau débutant au niveau ingénieur thermicien, avec un accent sur les
matériaux biosourcés et la conception bioclimatique. Elle fonctionne hors connexion, sur téléphone
comme sur ordinateur (application web installable, sans serveur ni compte).

## Ce qu'elle contient

- **Parcours** en trois niveaux : Fondamentaux, Technicien, Ingénieur. Chaque fiche commence par
  « En bref », puis des rubriques à déplier, les points à retenir et les références.
- **Réviser** : questions à choix, vrai / faux et calculs, avec une répétition espacée (méthode de
  Leitner : une question réussie revient de plus en plus tard, une question ratée revient le lendemain).
  Un test de positionnement permet de sauter ce qui est déjà su.
- **Matériaux** : fiches des isolants et matériaux biosourcés, géosourcés et conventionnels :
  caractéristiques, usages, atouts, limites, **cas où ils ne doivent pas être employés**, comparateur.
- **Outils** :
  - *Paroi* : U, déphasage et amortissement (NF EN ISO 13786), profil de température, diagramme de
    Glaser avec quantité condensée (NF EN ISO 13788) ;
  - *Soleil* : hauteur du soleil et dimensionnement d'une casquette ;
  - *Point de rosée* : air humide et condensation superficielle.
- **Lexique**, **progression**, sauvegarde et restauration de la progression (fichier JSON).
- Sur l'ordinateur où Lambda est installé, chaque fiche propose d'**approfondir dans ses propres
  documents** : le lien ouvre Lambda avec la question déjà posée.

## Utilisation

- **Sur l'ordinateur** : servir le dossier avec un petit serveur local, par exemple
  `python -m http.server 8790` lancé dans ce dossier, puis ouvrir `http://127.0.0.1:8790/`.
  Ouvrir directement `index.html` fonctionne aussi, mais sans le mode hors connexion.
- **Sur le téléphone** : publier le dossier sur un hébergement statique en HTTPS (par exemple GitHub
  Pages), ouvrir l'adresse puis « Ajouter à l'écran d'accueil ». L'application marche ensuite sans réseau.
- La progression est enregistrée dans le navigateur de chaque appareil. Pour la transférer : écran
  « Progrès et sauvegarde », « Exporter ma progression » sur un appareil, « Importer une sauvegarde » sur l'autre.

## Organisation des fichiers

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `app.js` | interface, navigation, quiz, outils |
| `moteur.js` | calcul dynamique des parois selon NF EN ISO 13786 (méthode des matrices de transfert) |
| `contenu/*.js` | modules de cours et bibliothèque de matériaux ; format décrit dans `contenu/LISEZMOI.md` |
| `outils/verifier-contenu.js` | contrôle du contenu : `node outils/verifier-contenu.js` |
| `sw.js`, `manifest.webmanifest`, `icons/` | fonctionnement hors connexion et installation |

## Ajouter ou corriger du contenu

1. Modifier ou créer un fichier dans `contenu/` en suivant `contenu/LISEZMOI.md`. Un nouveau module
   doit aussi être ajouté dans `index.html` (balise `<script>`) et dans la liste `FICHIERS` de `sw.js`.
2. Lancer `node outils/verifier-contenu.js` : il doit répondre « Aucune erreur. ».
3. Changer la version **à deux endroits, avec la même date** : `VERSION` dans `sw.js` et
   `APP_VERSION` dans `app.js`. Sans cela, les téléphones gardent l'ancienne version en cache.
4. Ne jamais changer l'identifiant d'une fiche déjà publiée : la progression y est rattachée.

## Limites

Les valeurs des matériaux sont des plages indicatives ; pour un projet, se référer aux fiches
techniques, aux avis techniques et aux règles professionnelles. Le diagramme de Glaser est un calcul
en régime permanent : pour les parois biosourcées ou le bâti ancien, seul un calcul hygrothermique
dynamique (NF EN 15026) permet de conclure.
