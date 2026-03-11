/**
 * Output formatter.
 * Renders news items as CLI table and JSON file.
 */

const fs = require('fs');
const path = require('path');
const Table = require('cli-table3');

/**
 * Truncate a string to a maximum length.
 * @param {string} str - Input string.
 * @param {number} max - Maximum length.
 * @returns {string} Truncated string with ellipsis if needed.
 */
function truncate(str, max) {
  if (str.length <= max) return str;
  return `${str.slice(0, max - 1)}…`;
}

/**
 * Render news items as a CLI table and print to stdout.
 * @param {Array<{category: string, title: string, source: string, url: string}>} items
 */
function renderTable(items) {
  const table = new Table({
    head: ['#', '类别', '标题', '出处', '链接'],
    colWidths: [4, 12, 50, 16, 50],
    wordWrap: true,
    style: { head: ['cyan'] },
  });

  items.forEach((item, i) => {
    table.push([
      i + 1,
      item.category,
      truncate(item.title, 48),
      item.source,
      truncate(item.url, 48),
    ]);
  });

  console.log(`\n🤖 AI 热点新闻 (${items.length} 条)\n`);
  console.log(table.toString());
}

/**
 * Save news items to a JSON file.
 * @param {Array<{category: string, title: string, source: string, url: string}>} items
 * @param {string} [outputPath] - Output file path.
 * @returns {string} The path of the saved file.
 */
function saveJson(items, outputPath) {
  const filePath = outputPath || path.join(
    process.cwd(),
    `ai-news-${new Date().toISOString().slice(0, 10)}.json`,
  );

  const data = {
    fetchedAt: new Date().toISOString(),
    count: items.length,
    items,
  };

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`\n📄 JSON saved to: ${filePath}`);
  return filePath;
}

module.exports = { renderTable, saveJson, truncate };
