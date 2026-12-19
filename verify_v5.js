const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://localhost:5173/smart-sheets');
  await page.waitForSelector('.aspect-\[3\/4\]');
  await page.click('.absolute.top-4.right-4'); // Click checkbox
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/var/www/html/LittleKg/verification_v5_floating_bar.png' });
  await page.click('.relative.cursor-pointer'); // Click card to open viewer
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/var/www/html/LittleKg/verification_v5_viewer.png' });
  await browser.close();
})();