# Google Maps Scraper - Suisse Allemande 🇨🇭

Scraper automatisé pour extraire les informations d'entreprises sur Google Maps en Suisse allemande.

## 📋 Types d'entreprises supportés

- **Garages** automobiles
- **Hôtels**
- **Campings**
- **Concessions automobiles**
- **Concessions motos**

## 🗺️ Cantons couverts

Le scraper couvre tous les cantons de Suisse allemande avec leurs principales villes :

- Zurich, Bern, Luzern, Uri, Schwyz, Obwalden, Nidwalden
- Glarus, Zug, Solothurn, Basel-Stadt, Basel-Landschaft
- Schaffhausen, Appenzell (AR/AI), St. Gallen
- Graubünden, Aargau, Thurgau

## 🚀 Installation

### Prérequis

- Node.js 18+ installé
- npm ou yarn

### Installation des dépendances

```bash
cd google-maps-scraper
npm install
```

Playwright installera automatiquement les navigateurs nécessaires.

## 📖 Utilisation

### Option 1: Scraper un type d'entreprise dans une ville spécifique

```bash
npm run scrape -- "garage auto" "Zürich" "Zurich" "Garage"
```

Syntaxe: `npm run scrape -- [query] [ville] [canton] [type]`

### Option 2: Scraper tous les cantons automatiquement (Recommandé)

```bash
npm run scrape:all
```

Cette commande va :
- Scraper les 5 types d'entreprises
- Dans tous les cantons de Suisse allemande
- Générer des fichiers JSON et CSV pour chaque recherche
- Créer un fichier consolidé avec toutes les données
- Générer un rapport statistique

### ⚙️ Configuration avancée

Éditez le fichier `scripts/scrape-all-cantons.js` pour personnaliser:

```javascript
const defaultOptions = {
  maxResultsPerCity: 50,        // Nombre max de résultats par ville
  extractDetails: false,         // true pour extraire téléphone/site web
  headless: true,                // false pour voir le navigateur

  // Filtrer par types spécifiques (optionnel)
  selectedBusinessTypes: ['Garage', 'Hotel'],

  // Filtrer par cantons spécifiques (optionnel)
  selectedCantons: ['Zurich', 'Bern', 'Basel-Stadt']
};
```

### 🔧 Extraction des détails supplémentaires

Pour extraire le **téléphone** et le **site web** de chaque entreprise :

```javascript
const defaultOptions = {
  extractDetails: true,  // ⚠️ Plus lent mais plus complet
  // ...
};
```

⚠️ **Attention**: L'extraction des détails augmente considérablement le temps de scraping.

## 📁 Structure des données exportées

### Format JSON
```json
{
  "name": "Garage Central SA",
  "address": "Rue de la Gare 12, 8001 Zürich",
  "rating": 4.5,
  "reviewCount": 127,
  "businessType": "Garage automobile",
  "link": "https://www.google.com/maps/place/...",
  "phone": "+41 44 123 45 67",
  "website": "https://example.com",
  "canton": "Zurich",
  "city": "Zürich",
  "searchType": "Garage",
  "scrapedAt": "2025-11-14T10:30:00.000Z"
}
```

### Format CSV
Toutes les données sont également exportées en CSV pour faciliter l'analyse dans Excel.

## 📊 Fichiers générés

Les données sont sauvegardées dans le dossier `data/` :

```
data/
├── Garage_Zurich_Zurich_2025-11-14.json
├── Garage_Zurich_Zurich_2025-11-14.csv
├── Hotel_Bern_Bern_2025-11-14.json
├── Hotel_Bern_Bern_2025-11-14.csv
├── all_businesses_2025-11-14.json        # Fichier consolidé
├── all_businesses_2025-11-14.csv         # CSV consolidé
└── scraping_report_2025-11-14.json       # Rapport statistique
```

## 📈 Rapport statistique

Le rapport inclut :
- Durée totale du scraping
- Nombre de recherches effectuées
- Nombre d'entreprises trouvées
- Statistiques par type d'entreprise
- Statistiques par canton

## ⚡ Performances et limitations

### Temps estimé
- **1 ville**: ~30 secondes
- **1 canton** (toutes entreprises): ~5-10 minutes
- **Tous les cantons**: ~2-4 heures

### Limitations
- Google Maps peut limiter le nombre de requêtes
- Délais automatiques entre les recherches pour éviter le blocage
- Maximum ~100 résultats par recherche (limitation Google Maps)

## 🛡️ Bonnes pratiques

1. **Respectez les conditions d'utilisation** de Google Maps
2. **Utilisez des délais raisonnables** entre les requêtes
3. **Ne scrapez pas trop fréquemment** la même recherche
4. **Utilisez un VPN ou proxy** si vous faites beaucoup de requêtes
5. **Vérifiez les données** - le scraping n'est jamais 100% précis

## 🔍 Dépannage

### Le navigateur ne se lance pas
```bash
npx playwright install chromium
```

### Trop de recherches échouées
- Augmentez les délais dans `scraper.js`
- Réduisez le nombre de résultats par ville
- Utilisez `headless: false` pour déboguer

### Pas de résultats trouvés
- Vérifiez que la requête de recherche est correcte
- Testez manuellement sur Google Maps
- Ajustez les sélecteurs CSS si Google a changé son interface

## 📝 Personnalisation

### Ajouter de nouveaux types d'entreprises

Éditez `config/search-config.js` :

```javascript
export const businessTypes = [
  { name: 'Restaurant', query: 'restaurant' },
  { name: 'Pharmacie', query: 'pharmacie' },
  // ... vos types
];
```

### Ajouter d'autres régions

```javascript
export const swissGermanCantons = [
  {
    name: 'Valais',
    cities: ['Sion', 'Martigny', 'Monthey']
  },
  // ... vos régions
];
```

## 📄 Licence

MIT

## ⚠️ Avertissement

Ce scraper est fourni à des fins éducatives et de recherche. Assurez-vous de respecter les conditions d'utilisation de Google Maps et les lois locales sur le scraping de données. L'utilisation commerciale intensive peut violer les conditions d'utilisation de Google.

## 🤝 Support

Pour toute question ou problème :
1. Vérifiez que vous avez la dernière version de Node.js
2. Assurez-vous que Playwright est correctement installé
3. Consultez les logs d'erreur dans la console

---

**Bon scraping! 🚀**
