/**
 * Script de lancement rapide - Configuration réduite
 */

import { runScraper } from './scraper.js';
import { businessTypes, swissGermanCantons } from '../config/search-config.js';
import fs from 'fs';
import path from 'path';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function scrapeQuick() {
  const allResults = [];
  const stats = {
    totalSearches: 0,
    successfulSearches: 0,
    failedSearches: 0,
    totalBusinesses: 0,
    startTime: new Date()
  };

  // Configuration réduite pour test rapide
  const selectedTypes = ['Garage', 'Hotel'];
  const selectedCantons = ['Zurich', 'Bern', 'Basel-Stadt'];

  const typesToScrape = businessTypes.filter(bt => selectedTypes.includes(bt.name));
  const cantonsToScrape = swissGermanCantons.filter(c => selectedCantons.includes(c.name));

  console.log(`\n${'═'.repeat(70)}`);
  console.log(`🇨🇭 SCRAPING GOOGLE MAPS - TEST RAPIDE`);
  console.log(`${'═'.repeat(70)}`);
  console.log(`📊 Configuration:`);
  console.log(`   - Types: ${selectedTypes.join(', ')}`);
  console.log(`   - Cantons: ${selectedCantons.join(', ')}`);
  console.log(`   - Villes par canton: ${cantonsToScrape.map(c => c.cities.length).join(', ')}`);
  console.log(`${'═'.repeat(70)}\n`);

  for (const businessType of typesToScrape) {
    console.log(`\n${'─'.repeat(70)}`);
    console.log(`🏢 Type: ${businessType.name}`);
    console.log(`${'─'.repeat(70)}\n`);

    for (const canton of cantonsToScrape) {
      console.log(`\n📍 Canton: ${canton.name}`);

      // Limiter à 2 villes par canton pour le test
      const citiesToScrape = canton.cities.slice(0, 2);

      for (const city of citiesToScrape) {
        stats.totalSearches++;

        try {
          const results = await runScraper(
            businessType.query,
            city,
            canton.name,
            businessType.name,
            {
              maxResults: 10,  // Seulement 10 résultats pour test rapide
              headless: true,
              extractDetails: false
            }
          );

          if (results && results.length > 0) {
            allResults.push(...results);
            stats.successfulSearches++;
            stats.totalBusinesses += results.length;
          } else {
            stats.failedSearches++;
          }

          await delay(2000);

        } catch (error) {
          console.error(`❌ Erreur pour ${city}, ${canton.name}:`, error.message);
          stats.failedSearches++;
          await delay(3000);
        }
      }
    }
  }

  // Sauvegarder les résultats
  const timestamp = new Date().toISOString().split('T')[0];
  const dataDir = path.join(process.cwd(), 'data');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const allResultsPath = path.join(dataDir, `quick_test_${timestamp}.json`);
  fs.writeFileSync(allResultsPath, JSON.stringify(allResults, null, 2), 'utf-8');

  if (allResults.length > 0) {
    const allResultsCsvPath = path.join(dataDir, `quick_test_${timestamp}.csv`);
    const headers = Object.keys(allResults[0]).join(',');
    const rows = allResults.map(r =>
      Object.values(r).map(v =>
        typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : (v ?? '')
      ).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    fs.writeFileSync(allResultsCsvPath, csv, 'utf-8');
  }

  stats.endTime = new Date();
  stats.duration = Math.round((stats.endTime - stats.startTime) / 1000 / 60);

  console.log(`\n${'═'.repeat(70)}`);
  console.log(`📊 RAPPORT FINAL - TEST RAPIDE`);
  console.log(`${'═'.repeat(70)}`);
  console.log(`⏱️  Durée: ${stats.duration} minutes`);
  console.log(`🔍 Recherches: ${stats.totalSearches}`);
  console.log(`✅ Réussies: ${stats.successfulSearches}`);
  console.log(`❌ Échouées: ${stats.failedSearches}`);
  console.log(`🏢 Entreprises: ${stats.totalBusinesses}`);
  console.log(`\n📁 Fichiers: ${allResultsPath}`);
  console.log(`${'═'.repeat(70)}\n`);

  return stats;
}

scrapeQuick()
  .then(() => {
    console.log('✅ Test rapide terminé!');
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ Erreur:', error);
    process.exit(1);
  });
