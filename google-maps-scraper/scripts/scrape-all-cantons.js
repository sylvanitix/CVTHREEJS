/**
 * Script pour scraper tous les types d'entreprises dans tous les cantons de Suisse allemande
 */

import { runScraper } from './scraper.js';
import { businessTypes, swissGermanCantons } from '../config/search-config.js';
import fs from 'fs';
import path from 'path';

/**
 * Attend un délai
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Scrape tous les cantons pour un type d'entreprise donné
 */
async function scrapeAllCantons(options = {}) {
  const {
    maxResultsPerCity = 50,
    extractDetails = false,
    headless = true,
    selectedBusinessTypes = null,
    selectedCantons = null
  } = options;

  const allResults = [];
  const stats = {
    totalSearches: 0,
    successfulSearches: 0,
    failedSearches: 0,
    totalBusinesses: 0,
    startTime: new Date()
  };

  // Filtrer les types d'entreprises si spécifié
  const typesToScrape = selectedBusinessTypes
    ? businessTypes.filter(bt => selectedBusinessTypes.includes(bt.name))
    : businessTypes;

  // Filtrer les cantons si spécifié
  const cantonsToScrape = selectedCantons
    ? swissGermanCantons.filter(c => selectedCantons.includes(c.name))
    : swissGermanCantons;

  console.log(`\n${'═'.repeat(70)}`);
  console.log(`🇨🇭 SCRAPING GOOGLE MAPS - SUISSE ALLEMANDE`);
  console.log(`${'═'.repeat(70)}`);
  console.log(`📊 Configuration:`);
  console.log(`   - Types d'entreprises: ${typesToScrape.map(bt => bt.name).join(', ')}`);
  console.log(`   - Cantons: ${cantonsToScrape.length}`);
  console.log(`   - Résultats max par ville: ${maxResultsPerCity}`);
  console.log(`   - Détails supplémentaires: ${extractDetails ? 'Oui' : 'Non'}`);
  console.log(`${'═'.repeat(70)}\n`);

  // Boucle sur chaque type d'entreprise
  for (const businessType of typesToScrape) {
    console.log(`\n${'─'.repeat(70)}`);
    console.log(`🏢 Type d'entreprise: ${businessType.name}`);
    console.log(`${'─'.repeat(70)}\n`);

    // Boucle sur chaque canton
    for (const canton of cantonsToScrape) {
      console.log(`\n📍 Canton: ${canton.name} (${canton.cities.length} villes)`);

      // Boucle sur chaque ville du canton
      for (const city of canton.cities) {
        stats.totalSearches++;

        try {
          const results = await runScraper(
            businessType.query,
            city,
            canton.name,
            businessType.name,
            {
              maxResults: maxResultsPerCity,
              headless,
              extractDetails
            }
          );

          if (results && results.length > 0) {
            allResults.push(...results);
            stats.successfulSearches++;
            stats.totalBusinesses += results.length;
          } else {
            stats.failedSearches++;
          }

          // Délai entre les recherches pour éviter d'être bloqué
          await delay(3000);

        } catch (error) {
          console.error(`❌ Erreur pour ${city}, ${canton.name}:`, error.message);
          stats.failedSearches++;
          await delay(5000); // Délai plus long en cas d'erreur
        }
      }
    }
  }

  // Sauvegarder tous les résultats combinés
  const timestamp = new Date().toISOString().split('T')[0];
  const dataDir = path.join(process.cwd(), 'data');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Sauvegarder le fichier JSON combiné
  const allResultsPath = path.join(dataDir, `all_businesses_${timestamp}.json`);
  fs.writeFileSync(allResultsPath, JSON.stringify(allResults, null, 2), 'utf-8');

  // Sauvegarder le fichier CSV combiné
  const allResultsCsvPath = path.join(dataDir, `all_businesses_${timestamp}.csv`);
  if (allResults.length > 0) {
    const headers = Object.keys(allResults[0]).join(',');
    const rows = allResults.map(r =>
      Object.values(r).map(v =>
        typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : (v ?? '')
      ).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    fs.writeFileSync(allResultsCsvPath, csv, 'utf-8');
  }

  // Créer un rapport de statistiques
  stats.endTime = new Date();
  stats.duration = Math.round((stats.endTime - stats.startTime) / 1000 / 60); // en minutes

  const reportPath = path.join(dataDir, `scraping_report_${timestamp}.json`);
  const report = {
    stats,
    businessTypeBreakdown: {},
    cantonBreakdown: {}
  };

  // Calculer les statistiques par type d'entreprise
  typesToScrape.forEach(bt => {
    const businesses = allResults.filter(r => r.searchType === bt.name);
    report.businessTypeBreakdown[bt.name] = businesses.length;
  });

  // Calculer les statistiques par canton
  cantonsToScrape.forEach(canton => {
    const businesses = allResults.filter(r => r.canton === canton.name);
    report.cantonBreakdown[canton.name] = businesses.length;
  });

  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');

  // Afficher le résumé
  console.log(`\n${'═'.repeat(70)}`);
  console.log(`📊 RAPPORT FINAL`);
  console.log(`${'═'.repeat(70)}`);
  console.log(`⏱️  Durée totale: ${stats.duration} minutes`);
  console.log(`🔍 Recherches totales: ${stats.totalSearches}`);
  console.log(`✅ Recherches réussies: ${stats.successfulSearches}`);
  console.log(`❌ Recherches échouées: ${stats.failedSearches}`);
  console.log(`🏢 Entreprises trouvées: ${stats.totalBusinesses}`);
  console.log(`\n📁 Fichiers générés:`);
  console.log(`   - ${allResultsPath}`);
  console.log(`   - ${allResultsCsvPath}`);
  console.log(`   - ${reportPath}`);
  console.log(`\n📈 Par type d'entreprise:`);
  Object.entries(report.businessTypeBreakdown).forEach(([type, count]) => {
    console.log(`   - ${type}: ${count}`);
  });
  console.log(`\n📍 Par canton (top 10):`);
  Object.entries(report.cantonBreakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .forEach(([canton, count]) => {
      console.log(`   - ${canton}: ${count}`);
    });
  console.log(`${'═'.repeat(70)}\n`);

  return report;
}

// Configuration par défaut pour l'exécution
const defaultOptions = {
  maxResultsPerCity: 50,
  extractDetails: false, // Mettre à true pour extraire téléphone, site web, etc.
  headless: true,
  // Optionnel: filtrer par types spécifiques
  // selectedBusinessTypes: ['Garage', 'Hotel'],
  // Optionnel: filtrer par cantons spécifiques
  // selectedCantons: ['Zurich', 'Bern']
};

// Exécution
scrapeAllCantons(defaultOptions)
  .then(report => {
    console.log('✅ Scraping terminé avec succès!');
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ Erreur fatale:', error);
    process.exit(1);
  });
