/**
 * AI news category classifier.
 * Classifies news titles into categories based on keyword matching.
 */

const CATEGORIES = {
  LLM: {
    label: '大模型',
    keywords: [
      'llm', 'gpt', 'claude', 'gemini', 'llama', 'mistral', 'language model',
      'chatgpt', 'openai', 'anthropic', 'deepseek', 'qwen', 'transformer',
      'foundation model', 'large model', 'reasoning model', 'o1', 'o3', 'o4',
    ],
  },
  APP: {
    label: 'AI应用',
    keywords: [
      'app', 'product', 'launch', 'copilot', 'assistant', 'chatbot', 'agent',
      'workflow', 'automation', 'saas', 'enterprise', 'tool', 'platform',
      'search', 'customer', 'healthcare', 'education', 'generate', 'image',
      'video', 'music', 'voice', 'text-to', 'ai-powered',
    ],
  },
  OPEN_SOURCE: {
    label: '开源项目',
    keywords: [
      'open source', 'open-source', 'github', 'release', 'repository',
      'framework', 'library', 'hugging face', 'huggingface', 'apache',
      'mit license', 'weights', 'model release', 'oss',
    ],
  },
  FUNDING: {
    label: '融资',
    keywords: [
      'funding', 'raise', 'invest', 'valuation', 'series', 'venture',
      'billion', 'million', 'capital', 'ipo', 'acquisition', 'acquire',
      'merger', 'deal', 'round', 'fundrais', 'unicorn',
    ],
  },
  POLICY: {
    label: '政策',
    keywords: [
      'regulat', 'policy', 'govern', 'law', 'legislation', 'eu ai act',
      'compliance', 'ban', 'restrict', 'safety', 'alignment', 'ethics',
      'biden', 'executive order', 'congress', 'senate', 'parliament',
    ],
  },
  RESEARCH: {
    label: '研究',
    keywords: [
      'paper', 'research', 'study', 'breakthrough', 'arxiv', 'benchmark',
      'state-of-the-art', 'sota', 'algorithm', 'neural', 'training',
      'fine-tun', 'dataset', 'experiment', 'academic',
    ],
  },
  HARDWARE: {
    label: '硬件/芯片',
    keywords: [
      'chip', 'gpu', 'nvidia', 'amd', 'tpu', 'hardware', 'semiconductor',
      'compute', 'inference', 'accelerat', 'data center', 'datacenter',
    ],
  },
};

const DEFAULT_CATEGORY = 'AI动态';

/**
 * Classify a news title into a category.
 * @param {string} title - The news title to classify.
 * @returns {string} The category label in Chinese.
 */
function classify(title) {
  const lower = title.toLowerCase();
  const scores = {};

  Object.entries(CATEGORIES).forEach(([key, { keywords }]) => {
    scores[key] = keywords.reduce((count, kw) => (
      lower.includes(kw) ? count + 1 : count
    ), 0);
  });

  const best = Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])[0];

  return best ? CATEGORIES[best[0]].label : DEFAULT_CATEGORY;
}

module.exports = { classify, CATEGORIES, DEFAULT_CATEGORY };
