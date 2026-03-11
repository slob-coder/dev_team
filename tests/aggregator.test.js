const { deduplicate } = require('../src/aggregator');

// Mock the sources
jest.mock('../src/sources/hackernews', () => ({
  fetchHackerNews: jest.fn(),
}));
jest.mock('../src/sources/rss', () => ({
  fetchRssFeeds: jest.fn(),
}));

const { fetchHackerNews } = require('../src/sources/hackernews');
const { fetchRssFeeds } = require('../src/sources/rss');
const { aggregateNews } = require('../src/aggregator');

describe('aggregator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('deduplicate', () => {
    it('should remove duplicate items by title', () => {
      const items = [
        { title: 'AI News One', source: 'HN', url: 'https://a.com' },
        { title: 'AI News Two', source: 'RSS', url: 'https://b.com' },
        { title: 'ai news one', source: 'RSS', url: 'https://c.com' },
      ];

      const result = deduplicate(items);
      expect(result).toHaveLength(2);
      expect(result[0].title).toBe('AI News One');
      expect(result[1].title).toBe('AI News Two');
    });

    it('should keep first occurrence on duplicate', () => {
      const items = [
        { title: 'Test', source: 'First', url: 'https://first.com' },
        { title: 'Test', source: 'Second', url: 'https://second.com' },
      ];

      const result = deduplicate(items);
      expect(result).toHaveLength(1);
      expect(result[0].source).toBe('First');
    });

    it('should handle empty array', () => {
      expect(deduplicate([])).toEqual([]);
    });

    it('should handle titles with extra whitespace', () => {
      const items = [
        { title: '  AI News  ', source: 'A', url: 'https://a.com' },
        { title: 'AI News', source: 'B', url: 'https://b.com' },
      ];

      const result = deduplicate(items);
      expect(result).toHaveLength(1);
    });
  });

  describe('aggregateNews', () => {
    it('should combine results from all sources', async () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      fetchHackerNews.mockResolvedValue([
        { title: 'HN News', source: 'HN', url: 'https://hn.com' },
      ]);
      fetchRssFeeds.mockResolvedValue([
        { title: 'RSS News', source: 'TC', url: 'https://tc.com' },
      ]);

      const result = await aggregateNews(5);
      expect(result).toHaveLength(2);
      spy.mockRestore();
    });

    it('should handle HN failure gracefully', async () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      fetchHackerNews.mockRejectedValue(new Error('Network error'));
      fetchRssFeeds.mockResolvedValue([
        { title: 'RSS News', source: 'TC', url: 'https://tc.com' },
      ]);

      const result = await aggregateNews(5);
      expect(result).toHaveLength(1);
      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('HackerNews fetch failed'),
      );
      spy.mockRestore();
    });

    it('should handle RSS failure gracefully', async () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      fetchHackerNews.mockResolvedValue([
        { title: 'HN News', source: 'HN', url: 'https://hn.com' },
      ]);
      fetchRssFeeds.mockRejectedValue(new Error('RSS timeout'));

      const result = await aggregateNews(5);
      expect(result).toHaveLength(1);
      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('RSS fetch failed'),
      );
      spy.mockRestore();
    });

    it('should deduplicate across sources', async () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      fetchHackerNews.mockResolvedValue([
        { title: 'Same News', source: 'HN', url: 'https://hn.com' },
      ]);
      fetchRssFeeds.mockResolvedValue([
        { title: 'Same News', source: 'TC', url: 'https://tc.com' },
      ]);

      const result = await aggregateNews(5);
      expect(result).toHaveLength(1);
      expect(result[0].source).toBe('HN');
      spy.mockRestore();
    });
  });
});
