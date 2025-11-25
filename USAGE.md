# Scraper usage

**Browser Scraper**: `scripts/scrapeTopScorersByCountry.browser.js` — a vanilla browser function `scrapeTopScorersByCountry()` that fetches the Wikipedia page and returns an array of objects with keys: `country`, `player`, `goals`, `caps`.

**Node Scraper**: `scripts/scrapeTopScorersByCountry.node.js` — a Node.js version using `axios` + `jsdom`. Install dependencies and run the example:

```bash
npm install
npm start
```

The node runner prints a sample of scraped rows and the total count. Use `scripts/run-node-example.js` directly to customize output.

Notes:
- The scrapers target the Wikipedia page `List_of_top_international_men%27s_football_goalscorers_by_country` and rely on the page's current `wikitable` structure. If Wikipedia changes layout, the selector logic may need updates.
- For browser usage, paste `scripts/scrapeTopScorersByCountry.browser.js` into the console and call `scrapeTopScorersByCountry()`.
