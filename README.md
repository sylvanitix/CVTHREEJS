# CV & Portfolio - Parcours Interactif 3D

Un parcours interactif en 3D créé avec Three.js qui relie de manière innovante un CV et un Portfolio dans un environnement 3D immersif.

![Three.js](https://img.shields.io/badge/Three.js-0.160.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Fonctionnalités

### 🎯 Section CV
- **Carte principale interactive** avec informations personnelles
- **Sphères de compétences flottantes** - Cliquez pour explorer les technologies
- **Timeline d'expérience en 3D** - Points interactifs pour chaque expérience professionnelle
- **Animations fluides** des éléments en orbite

### 💼 Section Portfolio
- **Cartes de projets en 3D** - Design moderne avec effets de profondeur
- **Tags de catégories flottants** - Navigation par type de projet
- **Indicateurs de projets vedettes** - Étoiles animées pour les projets mis en avant
- **Animations de survol** - Interactions visuelles sur tous les éléments

### 🔗 Navigation Connectée
- **Chemin visuel 3D** reliant CV et Portfolio
- **Particules animées** le long du parcours
- **Transitions de caméra fluides** entre les sections
- **Contrôles intuitifs** - Clic et glisser pour explorer

## 🚀 Installation

### Prérequis
- Node.js 16+ et npm

### Étapes

1. **Cloner le repository**
```bash
git clone <votre-repo>
cd CVTHREEJS
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

Le projet sera accessible sur `http://localhost:3000`

## 📦 Scripts disponibles

- `npm run dev` - Lance le serveur de développement avec Vite
- `npm run build` - Compile le projet pour la production
- `npm run preview` - Prévisualise la version de production

## 🎮 Comment utiliser

### Navigation
- **Cliquer et glisser** pour faire pivoter la vue
- **Boutons CV/Portfolio** en haut à droite pour navigation rapide
- **Cliquer sur les objets 3D** pour voir les détails dans le panneau latéral

### Interactions disponibles

#### Dans la section CV:
- Carte principale → Affiche le CV complet
- Sphères colorées → Détails sur chaque compétence
- Points de la timeline → Informations sur les expériences

#### Dans la section Portfolio:
- Cartes de projets → Détails complets du projet
- Tags flottants → Filtrer les projets par catégorie
- Étoiles dorées → Indiquent les projets vedettes

## 🛠️ Personnalisation

### Modifier vos données

Éditez le fichier `src/data.js` pour personnaliser:

```javascript
export const cvData = {
    personalInfo: {
        name: "Votre Nom",
        title: "Votre Titre",
        // ... autres informations
    },
    experience: [
        // ... vos expériences
    ],
    skills: {
        // ... vos compétences
    }
};

export const portfolioData = {
    projects: [
        // ... vos projets
    ]
};
```

### Modifier les couleurs

Les couleurs sont définies dans chaque section:
- `src/CVSection.js` - Couleurs de la section CV
- `src/PortfolioSection.js` - Couleurs de la section Portfolio
- `index.html` - Styles CSS de l'interface

### Ajuster les animations

Modifiez les méthodes `update()` dans les fichiers de section pour personnaliser les animations.

## 🏗️ Structure du projet

```
CVTHREEJS/
├── index.html              # Page HTML principale
├── package.json            # Dépendances et scripts
├── vite.config.js          # Configuration Vite
├── src/
│   ├── main.js            # Point d'entrée de l'application
│   ├── Scene3D.js         # Gestion de la scène Three.js
│   ├── CVSection.js       # Section CV interactive
│   ├── PortfolioSection.js # Section Portfolio interactive
│   ├── Navigation.js      # Système de navigation
│   └── data.js            # Données du CV et Portfolio
└── README.md              # Ce fichier
```

## 🎨 Technologies utilisées

- **Three.js** - Moteur 3D WebGL
- **Vite** - Build tool moderne et rapide
- **JavaScript ES6+** - Programmation moderne
- **CSS3** - Styles et animations

## 📱 Responsive Design

Le projet est optimisé pour:
- 💻 Desktop (expérience complète)
- 📱 Tablettes (contrôles tactiles)
- 📱 Mobile (interface adaptée)

## ⚡ Performances

- **Rendu optimisé** avec Three.js
- **Shadows précalculés** pour de meilleures performances
- **Lazy loading** des ressources
- **Code splitting** automatique avec Vite

## 🔧 Développement

### Ajouter une nouvelle section

1. Créer un fichier dans `src/` (ex: `NewSection.js`)
2. Étendre la classe de base avec Three.js
3. Ajouter la section dans `main.js`
4. Mettre à jour la navigation

### Debugging

Activez les devtools Three.js:
```javascript
// Dans Scene3D.js
import { GUI } from 'dat.gui';
const gui = new GUI();
```

## 📄 License

MIT License - Libre d'utilisation pour vos projets personnels et commerciaux.

## 🤝 Contribution

Les contributions sont bienvenues! N'hésitez pas à:
- 🐛 Signaler des bugs
- 💡 Proposer de nouvelles fonctionnalités
- 🔧 Soumettre des pull requests

## 📧 Contact

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue sur GitHub.

---

**Créé avec ❤️ et Three.js**

Profitez de votre parcours interactif en 3D! 🚀✨
