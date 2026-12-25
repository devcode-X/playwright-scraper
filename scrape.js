const { chromium } = require('playwright');

const urls = [
  'https://sanand0.github.io/tdsdata/js_table/?seed=82',
  'https://sanand0.github.io/tdsdata/js_table/?seed=83',
  'https://sanand0.github.io/tdsdata/js_table/?seed=84',
  'https://sanand0.github.io/tdsdata/js_table/?seed=85',
  'https://sanand0.github.io/tdsdata/js_table/?seed=86',
  'https://sanand0.github.io/tdsdata/js_table/?seed=87',
  'https://sanand0.github.io/tdsdata/js_table/?seed=88',
  'https://sanand0.github.io/tdsdata/js_table/?seed=89',
  'https://sanand0.github.io/tdsdata/js_table/?seed=90',
  'https://sanand0.github.io/tdsdata/js_table/?seed=91',
];

(async () => {
  // Launch a headless (invisible) browser
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();

    let grandTotal = 0;

    for (const url of urls) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
          if (!response?.ok()) throw new Error('Table page unavailable');
          await page.waitForSelector('td', { timeout: 10000 });
          break;
        } catch (error) {
          if (attempt === 3) throw error;
          await new Promise(resolve => setTimeout(resolve, 500 * attempt));
        }
      }

      // Grab all text from all <td> cells, parse as numbers, and sum them
      const pageSum = await page.evaluate(() => {
        const cells = document.querySelectorAll('td');
        let sum = 0;
        cells.forEach(cell => {
          const value = parseFloat(cell.innerText);
          if (!isNaN(value)) {
            sum += value;
          }
        });
        return sum;
      });

      console.log(`Sum for ${url}: ${pageSum}`);
      grandTotal += pageSum;
    }

    console.log(`Total sum across all pages: ${grandTotal}`);

  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error('Could not complete all tables:', error.message);
  process.exitCode = 1;
});
