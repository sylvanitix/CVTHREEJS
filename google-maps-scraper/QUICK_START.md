# 🚀 Guide de démarrage rapide

## Installation (2 minutes)

```bash
cd google-maps-scraper
npm install
npx playwright install chromium
```

## Test rapide (30 secondes)

```bash
npm test
```

Ce test va scraper 10 garages à Zürich pour vérifier que tout fonctionne.

## Utilisation simple

### Scraper TOUS les cantons et TOUS les types d'entreprises

```bash
npm run scrape:all
```

⏱️ Durée estimée: **2-4 heures**

Les données seront sauvegardées dans le dossier `data/` :
- Un fichier JSON et CSV par recherche (ville + type d'entreprise)
- Un fichier consolidé `all_businesses_[date].json` et `.csv`
- Un rapport statistique `scraping_report_[date].json`

### Scraper une ville spécifique

```bash
npm run scrape -- "garage auto" "Zürich" "Zurich" "Garage"
```

Syntaxe: `[query] [ville] [canton] [type]`

## Personnalisation

### Filtrer par types d'entreprises ou cantons

Éditez `scripts/scrape-all-cantons.js` (ligne ~115) :

```javascript
const defaultOptions = {
  maxResultsPerCity: 50,
  extractDetails: false,
  headless: true,

  // Ne scraper que certains types
  selectedBusinessTypes: ['Garage', 'Hotel'],

  // Ne scraper que certains cantons
  selectedCantons: ['Zurich', 'Bern', 'Basel-Stadt']
};
```

### Extraire téléphone et site web

```javascript
const defaultOptions = {
  extractDetails: true,  // ⚠️ Plus lent mais plus complet
  // ...
};
```

## Exemples personnalisés

```bash
npm run example
```

Consultez et modifiez `scripts/example-custom.js` pour créer vos propres scénarios de scraping.

## 📊 Résultats

Les données sont exportées en **JSON** et **CSV** avec les champs suivants:

- `name` - Nom de l'entreprise
- `address` - Adresse complète
- `rating` - Note moyenne (0-5)
- `reviewCount` - Nombre d'avis
- `businessType` - Type d'entreprise
- `link` - Lien Google Maps
- `phone` - Téléphone (si extractDetails: true)
- `website` - Site web (si extractDetails: true)
- `canton` - Canton
- `city` - Ville
- `searchType` - Type de recherche effectuée
- `scrapedAt` - Date/heure du scraping

## ⚠️ Bon à savoir

1. **Délais automatiques** entre les recherches pour éviter le blocage
2. **Respect de Google Maps** - Ne pas abuser du scraping
3. **Vérification des données** recommandée après scraping
4. **Mode headless** par défaut (navigateur invisible)

## 🆘 Besoin d'aide ?

Consultez le **README.md** complet pour plus de détails et dépannage.

---

**Prêt à commencer ? Lancez `npm run scrape:all` ! 🎉**
