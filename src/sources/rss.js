/**
 * RSS feed source.
 * Fetches AI news from multiple RSS feeds.
 */

const Parser = require('rss-parser');

const RSS_FEEDS = [
  {
    url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
    name: 'TechCrunch',
  },
  {
    url: 'https://feeds.arstechnica.com/arstechnica/technology-lab',
    name: 'Ars Technica',
  },
  {
    url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml',
    name: 'The Verge',
  },
];

const AI_KEYWORDS = [
  'ai', 'artificial intelligence', 'machine learning', 'llm', 'gpt',
  'openai', 'anthropic', 'google', 'model', 'neural', 'deep learning',
  'chatbot', 'generative', 'diffusion', 'transformer', 'agent',
];

/**
 * Check if a title is AI-related.
 * @param {string} title - The article title.
 * @returns {boolean}
 */
function isAiRelated(title) {
  const lower = title.toLowerCase();
  return AI_KEYWORDS.some((kw) => lower.includes(kw));
}

/**
 * Fetch AI news from a single RSS feed.
 * @param {Parser} parser - RSS parser instance.
 * @param {{url: string, name: string}} feed - Feed config.
 * @param {number} limit - Max items per feed.
 * @returns {Promise<Array<{title: string, source: string, url: string}>>}
 */
async function fetchSingleFeed(parser, feed, limit) {
  try {
    const result = await parser.parseURL(feed.url);
    return result.items
      .filter((item) => isAiRelated(item.title || ''))
      .slice(0, limit)
      .map((item) => ({
        title: item.title,
        source: feed.name,
        url: item.link || '',
      }));
  } catch (err) {
    console.warn(`Warning: Failed to fetch ${feed.name}: ${err.message}`);
    return [];
  }
}

/**
 * Fetch AI news from all configured RSS feeds.
 * @param {number} [limitPerFeed=5] - Max items per feed.
 * @returns {Promise<Array<{title: string, source: string, url: string}>>}
 */
async function fetchRssFeeds(limitPerFeed = 5) {
  const parser = new Parser({ timeout: 10000 });
  const results = await Promise.all(
    RSS_FEEDS.map((feed) => fetchSingleFeed(parser, feed, limitPerFeed)),
  );
  return results.flat();
}

module.exports = { fetchRssFeeds, isAiRelated, RSS_FEEDS };
