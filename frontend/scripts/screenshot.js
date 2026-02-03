const puppeteer = require('puppeteer');
const fs = require('fs');
(async () => {
  const url = 'http://localhost:3000/profil-sekolah/struktur-organisasi';
  const outDir = './screenshots';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  // Desktop
  await page.setViewport({ width: 1366, height: 768 });
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
  await page.screenshot({ path: `${outDir}/desktop.png`, fullPage: true });

  // Mobile (iPhone X like)
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.screenshot({ path: `${outDir}/mobile.png`, fullPage: true });

  await browser.close();
  console.log('Screenshots saved to', outDir);
})();