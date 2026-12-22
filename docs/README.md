# Portfolio cybersécurité — Kamdem Tchuenkam Steve Brayane

Site web statique (HTML / CSS / JavaScript pur, sans framework, sans backend) présentant mon profil, mes projets de cybersécurité et mes certifications.

## Structure du projet

```
index.html      → contenu de toutes les sections de la page
css/styles.css  → tout le style (couleurs, typographie, mise en page, thème clair/sombre)
js/script.js    → données des projets + interactions (menu mobile, modale de détail, animations légères)
assets/         → dossier réservé pour d'éventuelles images futures (vide pour l'instant)
```

## Comment l'exécuter en local

Pas de build, pas d'installation. Deux options :

1. Ouvrir directement `index.html` dans un navigateur.
2. Ou, pour un rendu plus fidèle à de l'hébergement réel, lancer un petit serveur local depuis ce dossier :
   ```
   python3 -m http.server 8000
   ```
   puis ouvrir `http://localhost:8000`.

## Comment mettre à jour ma section "À propos"

Dans `index.html`, cherchez `id="about"`. Le texte est dans deux `<p>` à l'intérieur de `.about-grid`. Modifiez directement le texte entre les balises — pas de syntaxe spéciale.

## Comment ajouter un autre projet de cybersécurité

Dans `js/script.js`, le tableau `projects` contient un objet par projet. Copiez un bloc existant (entre `{` et `}`), collez-le juste avant le `]` qui ferme le tableau, et changez les valeurs :

- `id` : un identifiant court, ex. `"LAB-07"`
- `status` : `"done"` (terminé) ou `"wip"` (en cours)
- `title`, `domain`, `summary` : titre, domaine de sécurité, résumé court
- `tags` : 2-3 mots-clés d'outils affichés sur la carte
- `env`, `built`, `concepts`, `learned` : le détail affiché dans la fenêtre qui s'ouvre au clic
- `link` : le lien vers le rapport (dossier GitHub ou autre)

La carte apparaît automatiquement sur le site, aucune autre modification nécessaire.

## Comment mettre à jour mes compétences

Dans `index.html`, section `id="skills"`. Chaque bloc `.skill-block` est une catégorie ; chaque `<span class="chip">` est une compétence/outil. Ajoutez ou retirez des `<span class="chip">...</span>` librement.

## Comment ajouter une certification

Dans `index.html`, section `id="certifications"`, dupliquez un bloc `.cert-tile` et changez le code (ex. `CCNA`) et le nom complet.

## Comment remplacer les images

Le site n'utilise aucune image pour l'instant (pas de photo de profil). Pour en ajouter une : placez le fichier dans `assets/`, puis référencez-le dans `index.html` avec `<img src="assets/mon-fichier.jpg" alt="...">`.

## Comment mettre à jour les liens vers les réseaux sociaux

Les liens GitHub / LinkedIn / e-mail apparaissent à deux endroits dans `index.html` : dans le `<header class="hero">` et dans la section `id="contact"`. Remplacez l'URL dans l'attribut `href=""` de chaque `<a>`.

## Comment publier le portfolio en ligne (hébergement gratuit)

Ce site est un ensemble de fichiers statiques : n'importe quel hébergeur statique gratuit convient, par exemple :

- **GitHub Pages** : créer un dépôt (ou utiliser un dépôt existant), y pousser ces 4 éléments, puis activer "GitHub Pages" dans les paramètres du dépôt sur la branche concernée.
- **Netlify** ou **Vercel** : glisser-déposer le dossier sur leur interface, ou connecter le dépôt GitHub.

Aucune étape de build n'est nécessaire : les fichiers sont servis tels quels.

## Notes de conception

- Thème sombre par défaut, thème clair automatique selon les préférences du système.
- Aucune information n'est inventée : chaque projet reprend le contenu déjà rédigé dans les rapports techniques du dépôt `nexora-soc-portfolio`.
- Les animations (ligne de rôle qui s'écrit, apparition au défilement) respectent la préférence système « réduire les animations » (`prefers-reduced-motion`).
