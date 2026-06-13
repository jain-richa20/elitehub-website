const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'C:/Users/hp/Desktop/elitehub-website/screenshot_navbar.png', fullPage: false });
  await browser.close();
  console.log('done');
})();
