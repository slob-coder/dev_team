/**
 * News aggregator.
 * Combines news from multiple sources and deduplicates.
 */

const { fetchHackerNews } = require('./sources/hackernews');
const { fetchRssFeeds } = require('./sources/rss');

/**
 * Deduplicate news items by title similarity.
 * Uses simple lowercase comparison to remove exact duplicates.
 * @param {Array<{title: string, source: string, url: string}>} items
 * @returns {Array<{title: string, source: string, url: string}>}
 */
function deduplicate(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.title.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Fetch and aggregate AI news from all sources.
 * @param {number} [minItems=15] - Minimum items target.
 * @returns {Promise<Array<{title: string, source: string, url: string}>>}
 */
async function aggregateNews(minItems = 15) {
  const [hnNews, rssNews] = await Promise.allSettled([
    fetchHackerNews(minItems),
    fetchRssFeeds(5),
  ]);

  const allNews = [
    ...(hnNews.status === 'fulfilled' ? hnNews.value : []),
    ...(rssNews.status === 'fulfilled' ? rssNews.value : []),
  ];

  if (hnNews.status === 'rejected') {
    console.warn(`HackerNews fetch failed: ${hnNews.reason.message}`);
  }
  if (rssNews.status === 'rejected') {
    console.warn(`RSS fetch failed: ${rssNews.reason.message}`);
  }

  return deduplicate(allNews);
}

module.exports = { aggregateNews, deduplicate };
