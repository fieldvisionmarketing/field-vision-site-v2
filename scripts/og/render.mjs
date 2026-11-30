// Renders Field Vision share images (1200x630 JPEG) from scripts/og/cards.json.
// Local tool only; not part of the Netlify build. Needs Playwright with Chromium:
//   node scripts/og/render.mjs            render every card
//   node scripts/og/render.mjs about      render cards whose out path contains "about"
// Each card: { out, eyebrow? (case studies only, R22), headline ("[chip words]"), sub | creds, photo?, size? }
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const cards = JSON.parse(readFileSync(join(here, 'cards.json'), 'utf8'));
const filter = process.argv[2];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(join(here, 'template.html')).href);
await page.evaluate(() => document.fonts.ready);

for (const card of cards) {
  if (filter && !card.out.includes(filter)) continue;
  const c = { ...card, photo: card.photo ? pathToFileURL(join(root, card.photo)).href : undefined };
  const size = await page.evaluate((c) => window.renderCard(c), c);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(root, card.out), type: 'jpeg', quality: 88 });
  console.log(`${card.out}  (headline ${size}px)`);
}
await browser.close();
