# 🔄 Guide de migration vers google-maps-scraping

## ⚠️ Limitation de l'environnement actuel

L'environnement de développement actuel **n'a pas accès à Internet**, ce qui empêche le scraper de fonctionner ici. Le projet est prêt et doit être utilisé sur votre machine locale ou un serveur avec accès Internet.

## 📦 Le projet est déjà disponible !

Toutes les modifications ont été poussées sur la branche :
`claude/google-maps-scraping-016rAPhjMnL3BWNTqpDshLEn`

## 🚀 Comment migrer vers le dépôt google-maps-scraping

### Option 1 : Via GitHub (Recommandé)

1. **Créer le dépôt sur GitHub**
   - Allez sur https://github.com/new
   - Nom : `google-maps-scraping`
   - Description : "Google Maps Scraper pour entreprises en Suisse allemande"
   - Cochez "Private" si souhaité
   - Ne pas initialiser avec README

2. **Cloner et transférer depuis votre machine locale**
   ```bash
   # Cloner ce projet
   git clone https://github.com/sylvanitix/CVTHREEJS.git
   cd CVTHREEJS
   git checkout claude/google-maps-scraping-016rAPhjMnL3BWNTqpDshLEn

   # Copier le dossier google-maps-scraper
   cp -r google-maps-scraper ../google-maps-scraping
   cd ../google-maps-scraping

   # Initialiser Git et pousser
   git init
   git add .
   git commit -m "Initial commit: Google Maps Scraper"
   git remote add origin https://github.com/sylvanitix/google-maps-scraping.git
   git push -u origin master
   ```

### Option 2 : Téléchargement direct

1. **Télécharger les fichiers**
   - Allez sur : https://github.com/sylvanitix/CVTHREEJS/tree/claude/google-maps-scraping-016rAPhjMnL3BWNTqpDshLEn
   - Téléchargez le dossier `google-maps-scraper/`

2. **Créer le dépôt**
   ```bash
   cd google-maps-scraper
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/sylvanitix/google-maps-scraping.git
   git push -u origin master
   ```

## ✅ Installation et utilisation (sur votre machine)

Une fois le projet sur votre machine avec accès Internet :

```bash
cd google-maps-scraping

# Installation
npm install
npx playwright install chromium

# Test rapide (30 secondes)
npm test

# Lancer le scraping complet (2-4 heures)
npm run scrape:all
```

## 📊 Personnalisation avant le lancement

Éditez `scripts/scrape-all-cantons.js` (ligne ~115) pour personnaliser :

```javascript
const defaultOptions = {
  maxResultsPerCity: 50,
  extractDetails: false,  // true pour téléphone/site web
  headless: true,

  // Filtrer par types spécifiques (optionnel)
  selectedBusinessTypes: ['Garage', 'Hotel'],

  // Filtrer par cantons spécifiques (optionnel)
  selectedCantons: ['Zurich', 'Bern', 'Basel-Stadt']
};
```

## 📁 Structure du projet

```
google-maps-scraper/
├── config/
│   └── search-config.js          # Cantons et types d'entreprises
├── scripts/
│   ├── scraper.js                # Moteur principal
│   ├── scrape-all-cantons.js     # Script automatique
│   ├── test-scraper.js           # Test rapide
│   └── example-custom.js         # Exemples personnalisés
├── data/                          # Résultats (JSON/CSV)
├── README.md                      # Documentation complète
├── QUICK_START.md                 # Guide rapide
└── package.json
```

## 🎯 Ce qui sera scrapé

- **Types** : Garages, Hôtels, Campings, Concessions auto/moto
- **Cantons** : 19 cantons de Suisse allemande
- **Villes** : ~60 villes principales
- **Données** : Nom, adresse, rating, avis, lien, type
- **Optionnel** : Téléphone, site web, horaires

## ⏱️ Temps estimé

- Test (1 ville) : ~30 secondes
- 1 canton complet : ~5-10 minutes
- **Tous les cantons** : **2-4 heures**

## 📞 Support

Consultez le `README.md` complet pour :
- Dépannage
- Exemples avancés
- Configuration détaillée
- Bonnes pratiques

---

**Le projet est prêt à être utilisé ! 🚀**
