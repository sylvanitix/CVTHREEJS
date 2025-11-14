/**
 * Google Maps Scraper utilisant Playwright
 * Scrape les informations d'entreprises en Suisse allemande
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

/**
 * Attend un délai aléatoire pour simuler un comportement humain
 */
async function randomDelay(min = 1000, max = 3000) {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  await new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Scrape une page de résultats Google Maps
 */
async function scrapeGoogleMaps(page, searchQuery, location, maxResults = 20) {
  const results = [];

  try {
    // Construction de l'URL de recherche Google Maps
    const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery + ' ' + location)}`;
    console.log(`🔍 Recherche: ${searchQuery} à ${location}`);
    console.log(`📍 URL: ${searchUrl}`);

    await page.goto(searchUrl, { waitUntil: 'networkidle', timeout: 60000 });
    await randomDelay(2000, 4000);

    // Attendre que les résultats se chargent
    try {
      await page.waitForSelector('div[role="feed"]', { timeout: 10000 });
    } catch (error) {
      console.log(`⚠️  Aucun résultat trouvé pour: ${searchQuery} à ${location}`);
      return results;
    }

    // Scroll pour charger plus de résultats
    const feedSelector = 'div[role="feed"]';
    let previousHeight = 0;
    let scrollAttempts = 0;
    const maxScrollAttempts = 5;

    while (scrollAttempts < maxScrollAttempts) {
      await page.evaluate((selector) => {
        const feed = document.querySelector(selector);
        if (feed) {
          feed.scrollTo(0, feed.scrollHeight);
        }
      }, feedSelector);

      await randomDelay(2000, 3000);

      const currentHeight = await page.evaluate((selector) => {
        const feed = document.querySelector(selector);
        return feed ? feed.scrollHeight : 0;
      }, feedSelector);

      if (currentHeight === previousHeight) {
        scrollAttempts++;
      } else {
        scrollAttempts = 0;
      }

      previousHeight = currentHeight;
    }

    // Extraire les informations des résultats
    const businesses = await page.evaluate(() => {
      const items = [];
      const resultElements = document.querySelectorAll('div[role="feed"] > div > div[jsaction]');

      resultElements.forEach((element) => {
        try {
          const nameElement = element.querySelector('div.fontHeadlineSmall');
          const name = nameElement ? nameElement.textContent.trim() : '';

          if (!name) return;

          // Extraire l'adresse
          const addressElements = element.querySelectorAll('div.fontBodyMedium > span');
          let address = '';
          addressElements.forEach(span => {
            const text = span.textContent.trim();
            if (text && !text.includes('★') && !text.includes('€') && !text.includes('·')) {
              address = text;
            }
          });

          // Extraire le rating
          const ratingElement = element.querySelector('span[role="img"]');
          const ratingText = ratingElement ? ratingElement.getAttribute('aria-label') : '';
          const ratingMatch = ratingText.match(/([\d,\.]+)/);
          const rating = ratingMatch ? parseFloat(ratingMatch[1].replace(',', '.')) : null;

          // Extraire le nombre d'avis
          const reviewsMatch = ratingText.match(/([\d\s]+)\s+avis/);
          const reviewCount = reviewsMatch ? parseInt(reviewsMatch[1].replace(/\s/g, '')) : 0;

          // Extraire le type d'entreprise
          const typeElements = element.querySelectorAll('div.fontBodyMedium span');
          let businessType = '';
          typeElements.forEach(span => {
            const text = span.textContent.trim();
            if (text && !text.includes('★') && text !== address && !text.includes('€')) {
              businessType = text;
            }
          });

          // Extraire le lien
          const linkElement = element.querySelector('a[href]');
          const link = linkElement ? linkElement.getAttribute('href') : '';

          items.push({
            name,
            address,
            rating,
            reviewCount,
            businessType,
            link: link.startsWith('http') ? link : `https://www.google.com${link}`
          });
        } catch (error) {
          console.error('Erreur lors de l\'extraction d\'un élément:', error);
        }
      });

      return items;
    });

    console.log(`✅ ${businesses.length} entreprises trouvées`);
    results.push(...businesses);

  } catch (error) {
    console.error(`❌ Erreur lors du scraping de ${searchQuery} à ${location}:`, error.message);
  }

  return results.slice(0, maxResults);
}

/**
 * Scrape des détails supplémentaires d'une entreprise
 */
async function scrapeBusinessDetails(page, businessUrl) {
  try {
    await page.goto(businessUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await randomDelay(1000, 2000);

    const details = await page.evaluate(() => {
      const data = {};

      // Téléphone
      const phoneButton = document.querySelector('button[data-item-id^="phone"]');
      if (phoneButton) {
        const phoneText = phoneButton.textContent.trim();
        data.phone = phoneText.replace(/[^\d\s\+]/g, '');
      }

      // Site web
      const websiteButton = document.querySelector('a[data-item-id="authority"]');
      if (websiteButton) {
        data.website = websiteButton.getAttribute('href');
      }

      // Horaires
      const hoursButton = document.querySelector('button[data-item-id^="oh"]');
      if (hoursButton) {
        data.hours = hoursButton.getAttribute('aria-label');
      }

      return data;
    });

    return details;
  } catch (error) {
    console.error(`Erreur lors de l'extraction des détails:`, error.message);
    return {};
  }
}

/**
 * Sauvegarde les résultats en JSON et CSV
 */
function saveResults(results, businessType, canton, city) {
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `${businessType}_${canton}_${city}_${timestamp}`.replace(/[^a-zA-Z0-9_-]/g, '_');

  // Créer le dossier de données s'il n'existe pas
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Sauvegarder en JSON
  const jsonPath = path.join(dataDir, `${filename}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2), 'utf-8');
  console.log(`💾 Données sauvegardées: ${jsonPath}`);

  // Sauvegarder en CSV
  const csvPath = path.join(dataDir, `${filename}.csv`);
  if (results.length > 0) {
    const headers = Object.keys(results[0]).join(',');
    const rows = results.map(r =>
      Object.values(r).map(v =>
        typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : v
      ).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    fs.writeFileSync(csvPath, csv, 'utf-8');
    console.log(`💾 CSV sauvegardé: ${csvPath}`);
  }
}

/**
 * Fonction principale
 */
export async function runScraper(searchQuery, location, canton, businessType, options = {}) {
  const { maxResults = 50, headless = true, extractDetails = false } = options;

  console.log(`\n${'='.repeat(60)}`);
  console.log(`🚀 Démarrage du scraper Google Maps`);
  console.log(`📋 Type: ${businessType}`);
  console.log(`📍 Lieu: ${location}, ${canton}`);
  console.log(`${'='.repeat(60)}\n`);

  const browser = await chromium.launch({
    headless,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      viewport: { width: 1920, height: 1080 },
      locale: 'fr-CH'
    });

    const page = await context.newPage();

    // Scraper les résultats de recherche
    let results = await scrapeGoogleMaps(page, searchQuery, location, maxResults);

    // Extraire les détails supplémentaires si demandé
    if (extractDetails && results.length > 0) {
      console.log(`\n🔍 Extraction des détails supplémentaires...`);
      for (let i = 0; i < results.length; i++) {
        console.log(`   [${i + 1}/${results.length}] ${results[i].name}`);
        const details = await scrapeBusinessDetails(page, results[i].link);
        results[i] = { ...results[i], ...details };
        await randomDelay(1000, 2000);
      }
    }

    // Ajouter des métadonnées
    results = results.map(r => ({
      ...r,
      canton,
      city: location,
      searchType: businessType,
      scrapedAt: new Date().toISOString()
    }));

    // Sauvegarder les résultats
    if (results.length > 0) {
      saveResults(results, businessType, canton, location);
    }

    console.log(`\n✨ Scraping terminé: ${results.length} entreprises trouvées\n`);

    return results;

  } catch (error) {
    console.error(`❌ Erreur fatale:`, error);
    throw error;
  } finally {
    await browser.close();
  }
}

// Si le script est exécuté directement
if (import.meta.url === `file://${process.argv[1]}`) {
  const query = process.argv[2] || 'garage auto';
  const location = process.argv[3] || 'Zürich';
  const canton = process.argv[4] || 'Zurich';
  const businessType = process.argv[5] || 'Garage';

  runScraper(query, location, canton, businessType, {
    maxResults: 50,
    headless: true,
    extractDetails: false
  }).catch(console.error);
}
