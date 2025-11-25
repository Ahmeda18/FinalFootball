const { scrapeTopScorersByCountry } = require('./scrapeTopScorersByCountry.node');

(async () => {
  try {
    const data = await scrapeTopScorersByCountry();
    console.log(`Total rows: ${data.length}`);
    console.log('Sample (first 10):');
    console.log(JSON.stringify(data.slice(0, 10), null, 2));
  } catch (err) {
    console.error('Error scraping:', err);
    process.exit(1);
  }
})();
