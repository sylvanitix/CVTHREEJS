/**
 * Script de test simple pour vérifier que le scraper fonctionne
 */

import { runScraper } from './scraper.js';

console.log('🧪 Test du scraper Google Maps...\n');

// Test simple: rechercher des garages à Zürich
runScraper(
  'garage auto',
  'Zürich',
  'Zurich',
  'Garage',
  {
    maxResults: 10,
    headless: true,
    extractDetails: false
  }
)
  .then(results => {
    console.log(`\n✅ Test réussi! ${results.length} entreprises trouvées.`);
    console.log('\n📋 Exemple de données:');
    if (results.length > 0) {
      console.log(JSON.stringify(results[0], null, 2));
    }
    process.exit(0);
  })
  .catch(error => {
    console.error('\n❌ Test échoué:', error.message);
    process.exit(1);
  });
