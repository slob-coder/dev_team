/**
 * HackerNews API source.
 * Fetches top stories and filters for AI-related content.
 */

const AI_KEYWORDS = [
  'ai', 'artificial intelligence', 'machine learning', 'deep learning',
  'llm', 'gpt', 'claude', 'gemini', 'openai', 'anthropic', 'neural',
  'transformer', 'diffusion', 'generative', 'chatbot', 'nlp',
  'computer vision', 'reinforcement learning', 'model', 'training',
  'inference', 'gpu', 'nvidia', 'deepseek', 'mistral', 'llama',
  'hugging face', 'agent', 'rag', 'embedding', 'fine-tun', 'benchmark',
];

const HN_TOP_URL = 'https://hacker-news.firebaseio.com/v0/topstories.json';
const HN_ITEM_URL = 'https://hacker-news.firebaseio.com/v0/item';

/**
 * Fetch JSON from a URL using native fetch.
 * @param {string} url - URL to fetch.
 * @returns {Promise<*>} Parsed JSON response.
 */
async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.json();
}

/**
 * Check if a title is AI-related.
 * @param {string} title - The story title.
 * @returns {boolean} Whether the title matches AI keywords.
 */
function isAiRelated(title) {
  const lower = title.toLowerCase();
  return AI_KEYWORDS.some((kw) => lower.includes(kw));
}

/**
 * Fetch AI-related stories from HackerNews.
 * @param {number} [limit=20] - Max number of AI stories to return.
 * @returns {Promise<Array<{title: string, source: string, url: string}>>}
 */
async function fetchHackerNews(limit = 20) {
  const ids = await fetchJson(HN_TOP_URL);
  const topIds = ids.slice(0, 80);

  const stories = await Promise.all(
    topIds.map((id) => fetchJson(`${HN_ITEM_URL}/${id}.json`)),
  );

  return stories
    .filter((s) => s && s.title && isAiRelated(s.title))
    .slice(0, limit)
    .map((s) => ({
      title: s.title,
      source: 'HackerNews',
      url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
    }));
}

module.exports = { fetchHackerNews, isAiRelated, fetchJson };
