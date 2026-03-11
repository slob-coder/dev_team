const { isAiRelated } = require('../src/sources/hackernews');

// Mock global fetch
global.fetch = jest.fn();

const { fetchJson, fetchHackerNews } = require('../src/sources/hackernews');

describe('hackernews source', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('isAiRelated', () => {
    it('should return true for AI-related titles', () => {
      expect(isAiRelated('OpenAI launches new GPT model')).toBe(true);
      expect(isAiRelated('Deep learning breakthrough')).toBe(true);
      expect(isAiRelated('New NVIDIA GPU for AI training')).toBe(true);
    });

    it('should return false for non-AI titles', () => {
      expect(isAiRelated('JavaScript framework update')).toBe(false);
      expect(isAiRelated('New cooking recipe website')).toBe(false);
    });

    it('should be case-insensitive', () => {
      expect(isAiRelated('ARTIFICIAL INTELLIGENCE News')).toBe(true);
      expect(isAiRelated('machine LEARNING paper')).toBe(true);
    });
  });

  describe('fetchJson', () => {
    it('should parse JSON from a successful response', async () => {
      const mockData = { id: 1, title: 'Test' };
      global.fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockData),
      });

      const result = await fetchJson('https://example.com/api');
      expect(result).toEqual(mockData);
    });

    it('should throw on HTTP error', async () => {
      global.fetch.mockResolvedValue({ ok: false, status: 404 });

      await expect(fetchJson('https://example.com/404'))
        .rejects.toThrow('HTTP 404');
    });
  });

  describe('fetchHackerNews', () => {
    it('should fetch and filter AI stories', async () => {
      const mockIds = [1, 2, 3];
      const mockStories = [
        { id: 1, title: 'New GPT-5 model released', url: 'https://example.com/1' },
        { id: 2, title: 'Best pizza recipes', url: 'https://example.com/2' },
        { id: 3, title: 'AI agent framework launch', url: 'https://example.com/3' },
      ];

      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockIds),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockStories[0]),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockStories[1]),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockStories[2]),
        });

      const results = await fetchHackerNews(5);
      expect(results).toHaveLength(2);
      expect(results[0].title).toBe('New GPT-5 model released');
      expect(results[0].source).toBe('HackerNews');
      expect(results[1].title).toBe('AI agent framework launch');
    });

    it('should use HN discussion URL when no url field', async () => {
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve([1]),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ id: 1, title: 'AI news' }),
        });

      const results = await fetchHackerNews(5);
      expect(results[0].url).toBe('https://news.ycombinator.com/item?id=1');
    });
  });
});
