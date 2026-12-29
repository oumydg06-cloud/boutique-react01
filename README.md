# Mini-boutique React

## Présentation du projet

Ce projet consiste à créer une mini-boutique en ligne avec React et TypeScript.

L'application permet de :
- Afficher un catalogue de produits.
- Rechercher un produit par son nom.
- Filtrer les produits par catégorie.
- Ajouter des produits au panier.
- Retirer des produits du panier.
- Afficher le nombre d'articles et le total du panier.

## Technologies utilisées

- React
- TypeScript
- Vite
- CSS
- Git et GitHub

## Installation

Cloner le projet :

```bash
git clone https://github.com/oumydg06-cloud/boutique-react.git
```

Entrer dans le dossier :

```bash
cd boutique-react
```

Installer les dépendances :

```bash
npm install
```

Lancer le projet :

```bash
npm run dev
```

Vérifier la compilation :

```bash
npm run build
```

## Réponses aux questions

### 1. Combien de fois avez-vous écrit afficherPanier() ou afficherCatalogue() dans l'atelier 1 et dans l'atelier 2 ?

Dans l'atelier 1, il fallait appeler manuellement les fonctions pour actualiser l'affichage du catalogue et du panier après les modifications.

Dans l'atelier 2, React met automatiquement à jour l'affichage lorsque l'état change. Je n'ai donc plus besoin d'appeler manuellement ces fonctions.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers `types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` reprennent les mêmes bases que dans l'atelier 1.

Ils sont conservés parce que les types, les données et les fonctions de calcul restent utiles, même lorsque l'interface est développée avec React.

### 3. Quel est l'avantage de React et quelle difficulté avez-vous rencontrée ?

Un avantage de React est la possibilité de découper l'application en composants réutilisables et de mettre automatiquement à jour l'interface grâce à l'état.

La principale difficulté rencontrée a été de comprendre l'utilisation de `useState`, la communication entre les composants avec les props et la gestion des erreurs d'importation.