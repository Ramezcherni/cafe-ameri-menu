# 🍔 Menu Restaurant Interactif

Une application web moderne et responsive pour afficher le menu de votre restaurant, accessible via QR code.

## 🚀 Fonctionnalités

- **Interface Mobile-First** : Optimisée pour les smartphones et tablettes
- **Navigation par Catégories** : Entrées, Plats, Desserts, Boissons
- **Design Moderne** : Style fast-food avec animations fluides
- **Best Seller Badge** : Met en avant les articles populaires
- **Chargement Dynamique** : Données chargées depuis JSON
- **Facile à Modifier** : Il suffit d'éditer le fichier `data.json`
- **100% Gratuit** : Hébergement gratuit sur GitHub Pages

## 📱 Démonstration

L'application est conçue pour ressembler aux applications de fast-food comme McDonald's avec :
- Boutons de catégories arrondis et colorés
- Cartes de produits avec images et prix
- Animations fluides au changement de catégorie
- Design responsive qui s'adapte à tous les écrans

## 🛠️ Structure du Projet

```
restaurant-menu/
├── index.html          # Page principale
├── style.css           # Styles modernes et responsive
├── script.js           # Logique JavaScript
├── data.json           # Données du menu (facile à modifier)
├── images/             # Dossier pour les images des plats
└── README.md           # Ce fichier
```

## 📝 Comment Modifier le Menu

1. Ouvrez le fichier `data.json`
2. Modifiez les catégories et les articles selon vos besoins
3. Pour chaque article, vous pouvez définir :
   - `name` : Nom du plat
   - `price` : Prix en euros
   - `description` : Description du plat
   - `image` : Chemin vers l'image (dossier `images/`)
   - `bestSeller` : `true` pour mettre en avant

### Exemple d'article dans data.json :
```json
{
  "id": 1,
  "name": "Burger Deluxe",
  "price": "15.50",
  "description": "Double steak, fromage, bacon, salade, tomate",
  "image": "images/burger_deluxe.jpg",
  "bestSeller": true
}
```

## 🌐 Déploiement sur GitHub Pages

1. **Créez un repository GitHub** :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/votre-username/restaurant-menu.git
   git push -u origin main
   ```

2. **Activez GitHub Pages** :
   - Allez dans les settings de votre repository
   - Dans "Pages", choisissez la branche `main`
   - Sauvegardez

3. **Votre site sera disponible** :
   `https://votre-username.github.io/restaurant-menu/`

## 📱 Création du QR Code

1. Une fois votre site déployé sur GitHub Pages
2. Utilisez un générateur de QR code (comme QR Code Generator)
3. Entrez l'URL de votre site
4. Téléchargez le QR code et imprimez-le pour votre restaurant

## 🖼️ Gestion des Images

- Placez vos images dans le dossier `images/`
- Utilisez des formats web optimisés (WebP, JPG)
- Taille recommandée : 400x300px
- Noms de fichiers simples (ex: `burger_classic.jpg`)

## 🎨 Personnalisation

### Couleurs (dans `style.css`) :
```css
:root {
    --primary-color: #da291c;    /* Rouge McDonald's */
    --secondary-color: #ffc72c;  /* Jaune */
    --dark-color: #27251f;       /* Noir */
    --light-color: #ffffff;      /* Blanc */
}
```

### Police :
L'application utilise Google Fonts (Poppins). Vous pouvez la changer dans `index.html`.

## 📊 Fonctionnalités Bonus

- **Swipe sur mobile** : Naviguez entre les catégories avec un swipe
- **Animations fluides** : Transitions douces entre les catégories
- **Images fallback** : Images automatiques si une image est manquante
- **Loading states** : Indicateurs de chargement
- **Error handling** : Messages d'erreur conviviaux

## 🔧 Test Local

Pour tester l'application en local :

### Avec Python (recommandé) :
```bash
python -m http.server 8000
```

### Avec Node.js :
```bash
npx http-server -p 8000
```

### Avec PHP :
```bash
php -S localhost:8000
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge
- ✅ iOS Safari, Chrome Mobile
- ✅ Android Chrome, Firefox
- ✅ Responsive Design (Mobile, Tablet, Desktop)

## 🚀 Performance

- Chargement rapide (< 2 secondes)
- Images optimisées
- CSS minifié
- JavaScript asynchrone
- Cache navigateur

## 📞 Support

Pour toute question ou amélioration :
- Vérifiez que votre fichier `data.json` est valide
- Assurez-vous que les images existent dans le dossier `images/`
- Testez l'application en local avant le déploiement

---

**Créé avec ❤️ pour les restaurants modernes**
