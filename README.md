# Portfolio — DANGNIGBE TRONLAWE BIENVENUE

Portfolio statique modulaire (HTML5, CSS3, JavaScript ES6+) orienté Data Science, Machine Learning et modélisation statistique.

## Structure des fichiers
- `index.html` : structure sémantique et sections (Hero, À propos, Compétences, Projets, Formation, Expériences, Certifications, Blog, Contact).
- `css/styles.css` : design system (bleu nuit, bleu électrique, blanc, gris clair), thèmes sombre/clair, responsive et animations.
- `js/data.js` : données modulaires (profil, compétences, projets, frises, certifications, articles).
- `js/main.js` : filtrage, modale projet, validation de formulaire, thème, navigation et animation canvas.
- `assets/images/portrait.png` : photographie personnelle intégrée (`zagalo_1.png`, sans altération d'identité).
- `assets/docs/` : emplacement pour votre CV PDF (`CV_DANGNIGBE_Tronlawe_Bienvenue.pdf`).

## Personnalisation
1. Remplacez `[MON EMAIL]`, `[MON LIEN LINKEDIN]` et `[MON LIEN GITHUB]` dans `index.html` et `js/data.js`.
2. Déposez votre CV PDF dans `assets/docs/` et mettez à jour le lien `href` du bouton « Télécharger mon CV ».
3. Complétez les niveaux réels, dates, résultats de projets, certifications validées et articles dans `js/data.js`.
4. Pour activer l'envoi réel du formulaire de contact, renseignez `data-endpoint="https://formspree.io/f/VOTRE_ID"` (ou votre API) sur `#contact-form`.

## Déploiement
- **GitHub Pages** : poussez le dossier à la racine du dépôt, puis activez *Settings → Pages → Deploy from a branch*.
- **Netlify / Vercel** : importez le dépôt ou glissez-déposez le dossier (aucune étape de build requise).
