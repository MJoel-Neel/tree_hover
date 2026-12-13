# Architecture technique

## Stack
HTML5, CSS3, JavaScript vanilla. Aucune dépendance externe.

## Organisation
- `index.html` : structure UI (galerie + modal).
- `css/style.css` : mise en page + implémentation des 40 effets.
- `js/data.js` : catalogue complet (325 effets).
- `js/app.js` : logique de filtrage, pagination, favoris, modal.
- `docs/` : documentation.

## Conventions
- **Effets** : identifiant en `kebab-case` unique, préfixe CSS `fx-`.
- **Rendu** : chaque effet est rendu par une carte (`.demo-tile` + image + label).
- **Effets JS** : liaison au DOM via `attachJsEffects()`, avec nettoyage via `cleanupJsEffects()`.
- **État** : objet `state` centralisé, filtrage dérivé (`getFiltered()`).
- **Données** : format compact `[id, name, category,