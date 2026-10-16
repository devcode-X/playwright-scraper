# 🎭 playwright-scraper

> **Scrape smarter, not harder** — An async, headless web scraper powered by Playwright that handles JavaScript-heavy sites with ease.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-1.x-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

---

## 📖 Overview

**playwright-scraper** is an asynchronous web scraping tool built on top of Microsoft's Playwright framework. Unlike traditional scrapers, it spins up a real (headless) browser context, making it capable of extracting data from modern single-page applications and JavaScript-rendered pages. It's designed to be fast, configurable, and easy to extend with custom scraping logic.

---

## ✨ Key Features

- 🌐 **Full browser automation** — Drives Chromium/Firefox/WebKit to render pages exactly as a real user would see them
- ⚡ **Async-first architecture** — Leverages `async/await` for concurrent, non-blocking page navigation and data extraction
- 🔒 **Stealth-capable** — Configurable user-agent, viewport, and request interception to avoid common bot-detection triggers
- 📦 **Structured output** — Extracted data serialized to JSON for downstream processing
- 🔁 **Retry logic** — Graceful handling of network timeouts and transient failures
- 🖥️ **Headless & headful modes** — Toggle headed mode for visual debugging during development

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Language | JavaScript (Node.js) |
| Browser Automation | Playwright |
| Async Runtime | Node.js `async/await` |
| Output Format | JSON |
| Package Manager | npm / yarn |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **npm** (bundled with Node.js)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/devcode-X/playwright-scraper.git
cd playwright-scraper

# 2. Install dependencies
npm install

# 3. Install Playwright browsers (first-time setup)
npx playwright install chromium
```

### Run the Scraper

```bash
# Run with default configuration
node scraper.js

# Pass a target URL as an argument
node scraper.js --url "https://example.com"
```

### Output

Scraped data is saved to `output/results.json` by default:

```json
[
  {
    "title": "Example Page",
    "url": "https://example.com",
    "data": { ... }
  }
]
```

---

## 📁 Folder Structure

```
playwright-scraper/
├── scraper.js            # Main entry point
├── config.js             # Target URLs, selectors, options
├── utils/
│   ├── browser.js        # Browser/context initialization
│   └── parser.js         # DOM extraction helpers
├── output/
│   └── results.json      # Scraped output (git-ignored)
├── package.json
└── README.md
```

---

## ⚙️ Configuration

Edit `config.js` to customize scraping targets and selectors:

```js
module.exports = {
  url: 'https://your-target-site.com',
  headless: true,
  timeout: 30000,
  selectors: {
    title: 'h1.page-title',
    items: '.item-card',
  },
};
```

---

## 👤 Author

**Devansh Awasthi** · [@devcode-X](https://github.com/devcode-X)
