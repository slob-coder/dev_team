/**
 * AI News Scraper - Entry point.
 * Fetches AI industry news and displays in table format.
 */

const { aggregateNews } = require('./aggregator');
const { classify } = require('./classifier');
const { renderTable, saveJson } = require('./formatter');

/**
 * Main execution function.
 * Fetches news, classifies, formats, and outputs results.
 */
async function main() {
  console.log('🔍 Fetching AI news from multiple sources...');

  const rawNews = await aggregateNews(15);

  if (rawNews.length === 0) {
    console.log('❌ No AI news found. Check your network connection.');
    process.exit(1);
  }

  const classifiedNews = rawNews.map((item) => ({
    category: classify(item.title),
    title: item.title,
    source: item.source,
    url: item.url,
  }));

  renderTable(classifiedNews);
  saveJson(classifiedNews);

  console.log(`\n✅ Done! Found ${classifiedNews.length} AI news items.`);
}

main().catch((err) => {
  console.error('❌ Fatal error:', err.message);
  process.exit(1);
});
