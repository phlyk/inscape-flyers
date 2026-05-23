/**
 * export.js — Convert all InScape HTML slides to JPEG images
 * 
 * Usage:
 *   npm install puppeteer        (first time only)
 *   node export.js
 * 
 * Outputs: slide1.jpg … slide5.jpg in the same folder
 */

const puppeteer = require('puppeteer');
const path = require('path');

const slides = [
  { file: 'index.html',  out: 'slide1.jpg' },
  { file: 'slide2.html', out: 'slide2.jpg' },
  { file: 'slide3.html', out: 'slide3.jpg' },
  { file: 'slide4.html', out: 'slide4.jpg' },
  { file: 'slide5.html', out: 'slide5.jpg' },
];

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Match the poster canvas exactly
  await page.setViewport({ width: 500, height: 700, deviceScaleFactor: 2 }); // 2x = retina quality

  for (const slide of slides) {
    const url = 'file://' + path.resolve(__dirname, slide.file);
    console.log(`Rendering ${slide.file} → ${slide.out} …`);

    await page.goto(url, { waitUntil: 'networkidle0' }); // wait for fonts + images

    // Crop to the poster-container element only (strips the grey body margin)
    const container = await page.$('.poster-container');
    await container.screenshot({
      path: path.resolve(__dirname, slide.out),
      type: 'jpeg',
      quality: 95,
    });
  }

  await browser.close();
  console.log('Done! All slides exported as JPEG.');
})();
