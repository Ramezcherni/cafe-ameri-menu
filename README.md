# Café Resto L'Ameri : carte digitale

Carte du Café Resto L'Ameri (Espace de Loisirs El Ameri, Tunisie), accessible par QR code.

Site en ligne : https://ramezcherni.github.io/cafe-ameri-menu/carte/

## Fichiers

- `carte/menu-data.js` : catégories, produits et prix
- `carte/index.html` : structure de la page, téléphone et réseaux sociaux
- `carte/style.css` : couleurs et mise en page
- `carte/script.js` : affichage, navigation et recherche
- `index.html` : page d'accueil, sans la carte. L'ancienne adresse ne mène plus au menu.

## Modifier la carte

Ouvrez `carte/menu-data.js`. Chaque produit tient sur une ligne :

```js
{ name: "Express", price: "3.000", description: "Espresso pur et intense" },
```

- Fourchette de prix : `"10.000-12.000"`
- Plusieurs tailles : `"10.000/17.000/22.000"`, avec `sizes` sur la catégorie
- Formules : `layout: "formulas"` sur la catégorie et des éléments séparés par ` • `
- Nom en arabe : ajoutez `arabicName`

Les catégories de la navigation sont créées automatiquement.

## Couleurs

Les couleurs principales se trouvent au début de `carte/style.css`, dans le bloc `:root`.

## Tester et publier

Ouvrez `carte/index.html` dans un navigateur. Pour publier vos changements, envoyez-les sur la branche `main` du dépôt GitHub.
