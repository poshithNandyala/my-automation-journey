const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to target...');
  await page.goto('https://news.ycombinator.com/');

  console.log('Capturing proof...');
  await page.screenshot({ path: 'proof.png' });

  await browser.close();
  console.log('Engine check complete.');
})();