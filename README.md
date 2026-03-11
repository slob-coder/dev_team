# AI News Scraper 🤖

抓取行业 AI 热点新闻，以表格形式展示，包含：类别、标题、出处、链接。

## 数据源

- **HackerNews** — Top Stories API，筛选 AI 相关内容
- **RSS Feeds** — TechCrunch AI、Ars Technica、The Verge AI

## 自动分类

新闻标题基于关键词自动分类为：

| 类别 | 示例关键词 |
|------|-----------|
| 大模型 | GPT, Claude, LLM, OpenAI |
| AI应用 | chatbot, agent, copilot, product |
| 开源项目 | open source, GitHub, release |
| 融资 | funding, raise, million, series |
| 政策 | regulation, policy, EU AI Act |
| 研究 | paper, research, benchmark |
| 硬件/芯片 | GPU, NVIDIA, chip, inference |

## 项目结构

```
src/
├── index.js          # 入口文件
├── aggregator.js     # 新闻聚合 & 去重
├── classifier.js     # 自动分类
├── formatter.js      # 表格输出 & JSON 保存
└── sources/
    ├── hackernews.js  # HackerNews API
    └── rss.js         # RSS 订阅源
tests/
├── classifier.test.js
├── hackernews.test.js
├── rss.test.js
├── aggregator.test.js
└── formatter.test.js
```

## 安装 & 运行

```bash
# 安装依赖
npm install

# 运行脚本
npm start

# 运行测试
npm test
```

## 输出

- **终端**：彩色表格，包含序号、类别、标题、出处、链接
- **JSON 文件**：`ai-news-YYYY-MM-DD.json`，保存到当前目录

## 技术栈

- Node.js 20.x
- cli-table3（终端表格）
- rss-parser（RSS 解析）
- Jest（单元测试）
- ESLint + Airbnb Style Guide
