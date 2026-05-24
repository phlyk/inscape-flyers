/**
 * export.js — Convert an event folder's HTML slides to JPEG images
 *
 * Usage:
 *   node export.js
 *   node export.js events/june-26
 *   node export.js june-26
 *
 * Outputs: slide1.jpg … slide5.jpg in the selected event folder
 */

const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');
const config = require('./flyer.config.json');

function resolveEventDir(input) {
  const candidates = input
    ? [
        path.resolve(__dirname, input),
        path.resolve(__dirname, 'events', input),
      ]
    : [path.resolve(__dirname, config.activeEvent)];

  const match = candidates.find(
    (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isDirectory(),
  );

  if (!match) {
    const label = input || config.activeEvent;
    throw new Error(`Event folder not found: ${label}`);
  }

  return match;
}

async function exportSlides() {
  const eventDir = resolveEventDir(process.argv[2]);
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.setViewport({ width: 500, height: 700, deviceScaleFactor: 2 });

  for (const slide of config.slides) {
    const slideFile = path.resolve(eventDir, slide.file);
    const outputFile = path.resolve(eventDir, slide.out);
    const url = `file://${slideFile}`;

    console.log(`Rendering ${path.relative(__dirname, slideFile)} -> ${path.relative(__dirname, outputFile)} ...`);

    await page.goto(url, { waitUntil: 'networkidle0' });

    const container = await page.$('.poster-container');
    if (!container) {
      throw new Error(`.poster-container not found in ${slide.file}`);
    }

    await container.screenshot({
      path: outputFile,
      type: 'jpeg',
      quality: 95,
    });
  }

  await browser.close();
  console.log(`Done! Slides exported in ${path.relative(__dirname, eventDir)}.`);
}

exportSlides().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
