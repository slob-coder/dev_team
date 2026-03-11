jest.mock('rss-parser', () => jest.fn().mockImplementation(() => ({
  parseURL: jest.fn(),
})));

const Parser = require('rss-parser');
const { isAiRelated, RSS_FEEDS, fetchRssFeeds } = require('../src/sources/rss');

describe('rss source', () => {
  describe('isAiRelated', () => {
    it('should return true for AI-related titles', () => {
      expect(isAiRelated('OpenAI announces new AI model')).toBe(true);
      expect(isAiRelated('Google launches generative AI tool')).toBe(true);
    });

    it('should return false for non-AI titles', () => {
      expect(isAiRelated('Best smartphones of 2026')).toBe(false);
      expect(isAiRelated('New social media update')).toBe(false);
    });

    it('should be case-insensitive', () => {
      expect(isAiRelated('MACHINE LEARNING Advances')).toBe(true);
    });
  });

  describe('RSS_FEEDS', () => {
    it('should have at least 2 feeds configured', () => {
      expect(RSS_FEEDS.length).toBeGreaterThanOrEqual(2);
    });

    it('each feed should have url and name', () => {
      RSS_FEEDS.forEach((feed) => {
        expect(feed).toHaveProperty('url');
        expect(feed).toHaveProperty('name');
        expect(feed.url).toMatch(/^https?:\/\//);
      });
    });
  });

  describe('fetchRssFeeds', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('should fetch and filter AI news from feeds', async () => {
      const mockParse = jest.fn().mockResolvedValue({
        items: [
          { title: 'OpenAI launches new model', link: 'https://tc.com/1' },
          { title: 'Best phones 2026', link: 'https://tc.com/2' },
          { title: 'AI chatbot revolution', link: 'https://tc.com/3' },
        ],
      });
      Parser.mockImplementation(() => ({ parseURL: mockParse }));

      const results = await fetchRssFeeds(5);
      const aiItems = results.filter((r) => r.title.toLowerCase().includes('ai')
        || r.title.toLowerCase().includes('openai'));
      expect(aiItems.length).toBeGreaterThan(0);
    });

    it('should handle feed fetch errors gracefully', async () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      const mockParse = jest.fn().mockRejectedValue(new Error('Timeout'));
      Parser.mockImplementation(() => ({ parseURL: mockParse }));

      const results = await fetchRssFeeds(5);
      expect(results).toEqual([]);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it('should handle items without title', async () => {
      const mockParse = jest.fn().mockResolvedValue({
        items: [
          { title: '', link: 'https://tc.com/1' },
          { link: 'https://tc.com/2' },
        ],
      });
      Parser.mockImplementation(() => ({ parseURL: mockParse }));

      const results = await fetchRssFeeds(5);
      expect(results).toEqual([]);
    });
  });
});
