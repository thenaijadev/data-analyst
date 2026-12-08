# Portfolio Data Analyst

Site statique (HTML, CSS, JavaScript) en français, avec un bouton EN. Aucun build, aucune dépendance : il se publie tel quel sur GitHub Pages.
*Static site (HTML, CSS, JavaScript), French first with an EN toggle. No build step, no dependencies: it deploys as-is to GitHub Pages. English instructions are below.*

---

## 🇫🇷 Mode d'emploi

### 1. Tout se modifie dans un seul fichier
Ouvrez `assets/js/content.js`. Vous n'avez pas besoin de toucher au HTML, au CSS ni à `app.js`.

Chaque valeur qui commence par `TODO:` est à remplacer. Tant que `draft: true`, ces champs apparaissent encadrés en pointillés et un bandeau en bas à gauche indique combien il en reste.

| À remplir | Où |
|---|---|
| Nom, initiales, e-mail, téléphone, LinkedIn, GitHub | `profile` |
| Dates des deux stages (`stage1`, `stage2`), niveaux de langue | `profile` |
| Dates du Master, diplôme précédent | `education` |
| Poste cloud / réseau précédent | `experience` |
| Intitulés exacts des certifications Azure et AWS + dates | `certifications` |

### 2. Photo et CV
- **Photo :** votre photo est en place (`assets/img/photo.jpg`, carrée 640×640). Pour la changer, remplacez ce fichier par une autre photo carrée, visage centré.
- **CV :** déposez `CV-FR.pdf` et `CV-EN.pdf` dans `assets/cv/`. Le bouton « Télécharger mon CV » sert la version de la langue affichée.

### 3. Les projets : à remplir au fur et à mesure
Les 10 études de cas sont rédigées (problème, questions, données, méthode, KPI, limites). Ce qui ne peut venir que de votre travail est laissé vide volontairement :

- `results` : vos chiffres réels, par exemple `{ fr: "…", en: "…" }`
- `recommendation` : votre recommandation finale
- `links` : `repo` (GitHub), `report` (PDF ou notebook), `dashboard` (lien Power BI « Publier sur le web » ou capture)
- `done: true` une fois le projet terminé : la carte passe de « En cours » à « Terminé ».

> **N'inventez jamais un résultat.** Un recruteur posera des questions sur chaque chiffre. Un projet marqué « en cours » avec une méthode solide vaut mieux qu'un chiffre que vous ne savez pas expliquer.

Pour ne montrer que les projets terminés, passez `hideUnfinished: true`.

### 4. Avant d'envoyer le lien
Remplacez tous les `TODO:` restants, puis passez `draft: false` dans `content.js`. Le bandeau et les encadrés disparaissent ; un `TODO:` oublié s'afficherait alors comme du texte normal, d'où l'importance de vérifier que le compteur du bandeau est à 0 avant.

### 5. Mise en ligne sur GitHub Pages
1. Créez un dépôt public nommé **`votre-pseudo.github.io`** (le site sera à `https://votre-pseudo.github.io`).
2. *Add file → Upload files* : glissez **le contenu** du dossier (index.html, `.nojekyll`, `assets/`, README.md). `index.html` doit être à la racine.
3. *Settings → Pages → Build and deployment* : Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Le site est en ligne après une à deux minutes.

Lien direct vers la version anglaise : `https://votre-pseudo.github.io/?lang=en`.
Lien direct vers un projet : `https://votre-pseudo.github.io/#projet-eco2mix`.

### Tester en local
Double-cliquez sur `index.html`, ou dans un terminal ouvert dans ce dossier : `python3 -m http.server 8000`, puis ouvrez http://localhost:8000.

---

## 🇬🇧 How to use

1. **Edit one file:** `assets/js/content.js`. Replace every value that starts with `TODO:`. While `draft: true`, they are outlined and a banner (bottom left) counts how many are left.
2. **Photo:** already in place (`assets/img/photo.jpg`, square). To change it, replace that file. **CV:** add `CV-FR.pdf` and `CV-EN.pdf` to `assets/cv/`.
3. **Projects:** the 10 case studies are written. Fill `results`, `recommendation` and `links` only with what you actually produced, then set `done: true`. Use `hideUnfinished: true` to show finished projects only. **Never invent a result:** a recruiter will ask about every number.
4. **Before sharing:** set `draft: false`.
5. **Deploy:** create a public repo named `your-username.github.io`, upload the folder's contents (with `index.html` at the root), then *Settings → Pages*, deploy from branch `main`, folder `/ (root)`.

English link: `https://your-username.github.io/?lang=en`. Deep link to a project: `#projet-<id>` (ids: tgv, carburant, accidents, dvf, air, maintenance, eco2mix, retail, velib, olist).

---

### Structure
```
index.html          page structure
assets/js/content.js  ALL the content (FR + EN) — edit this
assets/js/app.js      rendering, animations, language toggle
assets/css/style.css  design
assets/img/           photo + favicon
assets/cv/            CV PDFs
.nojekyll             tells GitHub Pages to serve files as-is
```

Fonts: Inter Tight and Inter (Google Fonts). Animations respect the system "reduce motion" setting.
