const { test } = require('@playwright/test');

// The framework automatically handles launching and closing the browser.
// We just pass { page } into our function.
test('Extract Hacker News Data', async ({ page }) => {
  console.log('Navigating to target...');
  
  // Go to the site and wait for the network to settle down
  await page.goto('https://news.ycombinator.com/', { waitUntil: 'domcontentloaded' });

  console.log('Ripping data...');
  
  // Extract the top 5 articles
  const articles = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('.titleline')).slice(0, 5);
    
    return nodes.map(node => {
      const linkElement = node.querySelector('a');
      return {
        title: linkElement.innerText,
        url: linkElement.href
      };
    });
  });

  console.log('Payload Extracted:');
  console.log(JSON.stringify(articles, null, 2));
});