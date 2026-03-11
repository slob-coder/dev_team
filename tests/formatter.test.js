const fs = require('fs');
const path = require('path');
const { truncate, renderTable, saveJson } = require('../src/formatter');

describe('formatter', () => {
  describe('truncate', () => {
    it('should not truncate short strings', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    it('should truncate long strings with ellipsis', () => {
      const result = truncate('This is a very long string', 10);
      expect(result).toBe('This is a…');
      expect(result.length).toBe(10);
    });

    it('should handle exact length strings', () => {
      expect(truncate('12345', 5)).toBe('12345');
    });

    it('should handle empty strings', () => {
      expect(truncate('', 10)).toBe('');
    });
  });

  describe('renderTable', () => {
    it('should print table to stdout', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      const items = [
        {
          category: '大模型', title: 'GPT-5 Released', source: 'HN', url: 'https://example.com',
        },
        {
          category: 'AI应用', title: 'New Chatbot', source: 'RSS', url: 'https://test.com',
        },
      ];

      renderTable(items);
      expect(spy).toHaveBeenCalled();
      const output = spy.mock.calls.map((c) => c[0]).join('\n');
      expect(output).toContain('AI 热点新闻');
      expect(output).toContain('2 条');
      spy.mockRestore();
    });

    it('should handle empty items array', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      renderTable([]);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });
  });

  describe('saveJson', () => {
    const testDir = path.join(__dirname, 'tmp');
    const testFile = path.join(testDir, 'test-output.json');

    beforeEach(() => {
      if (!fs.existsSync(testDir)) fs.mkdirSync(testDir, { recursive: true });
    });

    afterEach(() => {
      if (fs.existsSync(testFile)) fs.unlinkSync(testFile);
      if (fs.existsSync(testDir)) fs.rmdirSync(testDir);
    });

    it('should save items to a JSON file', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      const items = [
        {
          category: '大模型', title: 'Test', source: 'HN', url: 'https://t.co',
        },
      ];

      const result = saveJson(items, testFile);
      expect(result).toBe(testFile);
      expect(fs.existsSync(testFile)).toBe(true);

      const data = JSON.parse(fs.readFileSync(testFile, 'utf-8'));
      expect(data.count).toBe(1);
      expect(data.items).toHaveLength(1);
      expect(data).toHaveProperty('fetchedAt');
      spy.mockRestore();
    });
  });
});
