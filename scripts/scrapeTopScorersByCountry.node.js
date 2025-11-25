#!/usr/bin/env node
const axios = require('axios');
const { JSDOM } = require('jsdom');

async function scrapeTopScorersByCountry() {
  const url = "https://en.wikipedia.org/wiki/List_of_top_international_men%27s_football_goalscorers_by_country";
  const res = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; FinalFootballBot/0.1; +https://github.com/Ahmeda18/FinalFootball)',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    }
  });
  if (res.status < 200 || res.status >= 300) throw new Error(`Failed to fetch page: ${res.status}`);
  const html = res.data;

  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const tables = Array.from(doc.querySelectorAll("table.wikitable"));
  let table = null;

  for (const t of tables) {
    const headerRow = Array.from(t.querySelectorAll("tr")).find(r => r.querySelectorAll("th").length >= 3);
    if (!headerRow) continue;
    const headers = Array.from(headerRow.querySelectorAll("th")).map(th => th.textContent.trim().toLowerCase());
    if (headers.some(h => h.includes("country")) && headers.some(h => h.includes("player")) && headers.some(h => h.includes("goal"))) {
      table = t;
      break;
    }
  }

  if (!table) throw new Error("Could not find the expected wikitable on the page.");

  const headerRow = Array.from(table.querySelectorAll("tr")).find(r => r.querySelectorAll("th").length >= 3);
  const headers = Array.from(headerRow.querySelectorAll("th")).map(th => th.textContent.trim().toLowerCase());

  const idx = {
    country: headers.findIndex(h => h.includes("country")),
    player:  headers.findIndex(h => h.includes("player")),
    goals:   headers.findIndex(h => h.includes("goal")),
    caps:    headers.findIndex(h => h.includes("cap"))
  };

  const rows = Array.from(table.querySelectorAll("tr")).filter(r => r.querySelectorAll("td").length > 0);
  const results = [];

  for (const row of rows) {
    // remove sup elements
    const sups = row.querySelectorAll("sup");
    sups.forEach(s => s.parentNode && s.parentNode.removeChild(s));

    const cells = Array.from(row.querySelectorAll("td")).map(td => td.textContent.replace(/\[\d+\]/g, "").trim());
    const getByIndex = (pos, fallback) => {
      if (pos >= 0 && pos < cells.length) return cells[pos].replace(/\u00a0/g, " ").trim();
      if (fallback >= 0 && fallback < cells.length) return cells[fallback].replace(/\u00a0/g, " ").trim();
      return "";
    };

    const country = getByIndex(idx.country, 0);
    const player  = getByIndex(idx.player, 1);
    const goalsRaw = getByIndex(idx.goals, 2);
    const capsRaw  = getByIndex(idx.caps, 3);

    const parseIntOrNull = s => {
      if (!s) return null;
      const m = s.match(/-?\d+/);
      return m ? parseInt(m[0], 10) : null;
    };

    results.push({
      country: country || null,
      player:  player  || null,
      goals:   parseIntOrNull(goalsRaw),
      caps:    parseIntOrNull(capsRaw)
    });
  }

  return results;
}

module.exports = { scrapeTopScorersByCountry };

// If executed directly, run and print a short summary
if (require.main === module) {
  (async () => {
    try {
      const data = await scrapeTopScorersByCountry();
      console.log(`Scraped ${data.length} rows. Showing first 20 items:`);
      console.log(JSON.stringify(data.slice(0, 20), null, 2));
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  })();
}
