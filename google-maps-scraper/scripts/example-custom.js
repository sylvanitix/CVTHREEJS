/**
 * Exemple de script personnalisé
 * Copier ce fichier et l'adapter à vos besoins
 */

import { runScraper } from './scraper.js';
import { businessTypes, swissGermanCantons } from '../config/search-config.js';

/**
 * EXEMPLE 1: Scraper un type spécifique dans quelques villes
 */
async function example1() {
  console.log('📍 Exemple 1: Garages dans les grandes villes');

  const cities = [
    { city: 'Zürich', canton: 'Zurich' },
    { city: 'Basel', canton: 'Basel-Stadt' },
    { city: 'Bern', canton: 'Bern' }
  ];

  for (const location of cities) {
    await runScraper(
      'garage auto',
      location.city,
      location.canton,
      'Garage',
      {
        maxResults: 20,
        headless: true,
        extractDetails: false
      }
    );
  }
}

/**
 * EXEMPLE 2: Scraper tous les hôtels du canton de Graubünden
 */
async function example2() {
  console.log('🏨 Exemple 2: Hôtels dans le Graubünden');

  const graubunden = swissGermanCantons.find(c => c.name === 'Graubünden');

  for (const city of graubunden.cities) {
    await runScraper(
      'hôtel',
      city,
      'Graubünden',
      'Hotel',
      {
        maxResults: 30,
        headless: true,
        extractDetails: true // Extraire téléphone et site web
      }
    );
  }
}

/**
 * EXEMPLE 3: Scraper plusieurs types d'entreprises dans une ville
 */
async function example3() {
  console.log('🏢 Exemple 3: Plusieurs types à Zürich');

  const types = ['Garage', 'Hotel', 'Concession_Auto'];

  for (const typeName of types) {
    const businessType = businessTypes.find(bt => bt.name === typeName);
    if (businessType) {
      await runScraper(
        businessType.query,
        'Zürich',
        'Zurich',
        businessType.name,
        {
          maxResults: 20,
          headless: true,
          extractDetails: false
        }
      );
    }
  }
}

/**
 * EXEMPLE 4: Scraper avec extraction complète des détails
 */
async function example4() {
  console.log('📞 Exemple 4: Concessions auto avec détails complets');

  await runScraper(
    'concessionnaire automobile',
    'Genève',
    'Genève',
    'Concession_Auto',
    {
      maxResults: 15,
      headless: true,
      extractDetails: true // Téléphone, site web, horaires
    }
  );
}

// Décommenter l'exemple que vous souhaitez exécuter
// example1().catch(console.error);
// example2().catch(console.error);
// example3().catch(console.error);
example4().catch(console.error);
