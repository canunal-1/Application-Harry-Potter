# HpApp — Application Harry Potter 🧙‍♂️

**HpApp** est une petite application front-end construite avec **Angular** qui permet de consulter des personnages et membres du personnel de l'univers Harry Potter. Elle sert d'exemple pédagogique pour la structure d'une application Angular, les composants réutilisables et les tests unitaires.

---

##  Fonctionnalités

- Liste des personnages (pages et composants dédiés)
- Composants réutilisables : `character-card`, `staff-list`
- Services pour la logique métier et les données (`src/app/services/hp.ts`)
- Tests unitaires avec **Vitest**
- Styles modulaires (SCSS)

---

## Technologies

- Angular 21
- TypeScript
- Vitest (tests unitaires)
- SCSS

---

##  Installation & démarrage

Pré-requis : Node.js (>=18) et npm ou pnpm.

1. Installer les dépendances :

```bash
npm install
# ou
pnpm install
```

2. Lancer le serveur de développement :

```bash
npm start
# ou
ng serve
```

3. Ouvrir le navigateur : http://localhost:4200/

> Le serveur rechargera automatiquement l'application lors des modifications.

---

## Scripts utiles

- Démarrer le serveur : `npm start` / `ng serve`
- Construire pour production : `npm run build` / `ng build`
- Lancer les tests unitaires : `npm test` / `ng test`
- Exécuter les tests end-to-end (si configurés) : `npm run e2e` / `ng e2e`

---

## Structure du projet (extraits)

- `src/app/components/` — composants réutilisables (`character-card`, `staff-list`)
- `src/app/pages/` — pages principales (`characters-page`, `staff-page`)
- `src/app/services/` — services et logique métier (`hp.ts`)
- `src/app/models/` — types et interfaces (`hp.types.ts`)