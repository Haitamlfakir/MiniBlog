# MiniBlog Explorer

Mini-projet React : une petite application pour parcourir des articles de blog, lire leurs commentaires, consulter le profil des auteurs, garder des favoris et publier un article.

Les données viennent de l'API de test [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Fonctionnalités

- Liste des articles avec recherche en temps réel par titre
- Détail d'un article avec ses commentaires
- Liste des auteurs et profil de chaque auteur
- Favoris conservés après rechargement (localStorage)
- Création d'un article (requête POST simulée)
- Messages de chargement et d'erreur, page 404

## Technologies

- React et Vite
- react-router-dom
- fetch

## Installation

Il faut avoir Node.js installé. Dans le dossier du projet :

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (en général http://localhost:5173).

## Routes

| Route | Page |
|---|---|
| `/` | Accueil |
| `/articles` | Liste des articles |
| `/articles/:id` | Détail d'un article |
| `/auteurs` | Liste des auteurs |
| `/auteurs/:id` | Profil d'un auteur |
| `/nouveau` | Nouvel article |
| `/favoris` | Favoris |
| `*` | Page 404 |

## Hooks utilisés

- `useState` : données chargées, recherche, formulaire, favoris
- `useEffect` : appels API et sauvegarde des favoris
- `useContext` : partage des favoris entre les pages
- `useFetch` (hook personnalisé) : renvoie `data`, `loading` et `error`

## Captures d'écran

![Liste des articles](screenshots/articles.png)
![Détail d'un article](screenshots/detail.png)
![Favoris](screenshots/favoris.png)

## Remarque

JSONPlaceholder n'enregistre rien : un article créé n'apparaît pas dans la liste.

## Auteur

Haitam
