const { test } = require('@playwright/test');
// Import the modular wrapper instead of vanilla playwright
const { chromium } = require('playwright-extra');
// Import the stealth engine
const stealth = require('puppeteer-extra-plugin-stealth')();

// Tell the wrapper to use the stealth plugin
chromium.use(stealth);

test('Execute Stealth Routine', async () => {
  console.log('Launching camouflaged browser...');
  
  // Launch the browser using our wrapped chromium engine
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    // Spoof a realistic human user agent string
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  console.log('Infiltrating bot analyzer...');
  await page.goto('https://bot.sannysoft.com/');

  // Wait for the analyzer algorithms to finish testing our fingerprint
  await page.waitForTimeout(5000);

  // Take a screenshot to inspect the results visually
  await page.screenshot({ path: 'stealth-result.png', fullPage: true });
  console.log('Fingerprint captured to stealth-result.png');

  await browser.close();
});