// Example: Data ingestion for browser market share
const { db } = require('./dbService');
const axios = require('axios');

async function fetchBrowserMarketShare() {
  // Replace with real API endpoint
  const { data } = await axios.get('https://api.statcounter.com/browser-market-share');
  return data;
}

async function saveBrowserMarketShare(data) {
  for (const entry of data) {
    await db('browser_market_share').insert({
      browser: entry.browser,
      market_share: entry.market_share
    }).onConflict('browser').merge();
  }
}

module.exports = { fetchBrowserMarketShare, saveBrowserMarketShare };
