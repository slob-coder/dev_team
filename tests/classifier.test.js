const { classify, CATEGORIES, DEFAULT_CATEGORY } = require('../src/classifier');

describe('classifier', () => {
  describe('classify', () => {
    it('should classify LLM-related titles', () => {
      expect(classify('OpenAI releases GPT-5 with improved reasoning'))
        .toBe('大模型');
    });

    it('should classify AI application titles', () => {
      expect(classify('New AI-powered chatbot for customer service'))
        .toBe('AI应用');
    });

    it('should classify open source titles', () => {
      expect(classify('Meta releases Llama 3 as open source on GitHub'))
        .toBe('开源项目');
    });

    it('should classify funding titles', () => {
      expect(classify('AI startup raises $500 million in Series B round'))
        .toBe('融资');
    });

    it('should classify policy titles', () => {
      expect(classify('EU AI Act regulations take effect next month'))
        .toBe('政策');
    });

    it('should classify research titles', () => {
      expect(classify('New research paper shows breakthrough in training'))
        .toBe('研究');
    });

    it('should classify hardware titles', () => {
      expect(classify('NVIDIA announces new GPU for AI inference'))
        .toBe('硬件/芯片');
    });

    it('should return default category for unmatched titles', () => {
      expect(classify('Weather forecast for tomorrow'))
        .toBe(DEFAULT_CATEGORY);
    });

    it('should pick the category with most keyword matches', () => {
      // "OpenAI GPT model" matches LLM heavily
      expect(classify('OpenAI GPT-4 language model transformer architecture'))
        .toBe('大模型');
    });

    it('should be case-insensitive', () => {
      expect(classify('OPENAI Releases NEW GPT MODEL'))
        .toBe('大模型');
    });
  });

  describe('CATEGORIES', () => {
    it('should have at least 5 categories defined', () => {
      expect(Object.keys(CATEGORIES).length).toBeGreaterThanOrEqual(5);
    });

    it('each category should have label and keywords', () => {
      Object.values(CATEGORIES).forEach((cat) => {
        expect(cat).toHaveProperty('label');
        expect(cat).toHaveProperty('keywords');
        expect(Array.isArray(cat.keywords)).toBe(true);
        expect(cat.keywords.length).toBeGreaterThan(0);
      });
    });
  });
});
