/**
 * Generate placeholder cover images for the 6 colours
 * 
 * Run: npx ts-node --esm scripts/generate-covers.ts
 * 
 * These are placeholder covers. Replace with final artwork in public/covers/
 */

import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const covers = [
  { id: 'coral', hex: '#F48067', textColor: '#141413' },
  { id: 'navy', hex: '#12354E', textColor: '#FFFFFF' },
  { id: 'pink', hex: '#F27291', textColor: '#141413' },
  { id: 'yellow', hex: '#FFD23F', textColor: '#141413' },
  { id: 'violet', hex: '#6B47E0', textColor: '#FFFFFF' },
  { id: 'emerald', hex: '#0F8F55', textColor: '#FFFFFF' },
];

async function generateCovers() {
  const outputDir = path.join(__dirname, '..', 'public', 'covers');
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport to cover dimensions (A5 ratio: 148x210mm ≈ 1:1.42)
  await page.setViewportSize({ width: 620, height: 877 });

  for (const cover of covers) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            width: 620px;
            height: 877px;
            background: ${cover.hex};
            color: ${cover.textColor};
            font-family: 'DM Sans', sans-serif;
            display: flex;
            flex-direction: column;
            padding: 48px;
          }
          .top {
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            opacity: 0.8;
          }
          .main {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          h1 {
            font-family: 'Anton', sans-serif;
            font-size: 72px;
            font-weight: 400;
            text-transform: uppercase;
            line-height: 0.9;
            letter-spacing: -0.02em;
            margin-bottom: 24px;
          }
          .subtitle {
            font-size: 18px;
            font-weight: 500;
            opacity: 0.9;
            margin-bottom: 48px;
          }
          .strapline {
            font-size: 14px;
            font-weight: 500;
            letter-spacing: 0.05em;
            opacity: 0.7;
          }
          .bottom {
            display: flex;
            justify-content: space-between;
            font-size: 10px;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            opacity: 0.6;
          }
        </style>
      </head>
      <body>
        <div class="top">
          <span>30 Days</span>
          <span>One Goal</span>
        </div>
        <div class="main">
          <h1>Live It<br/>First</h1>
          <div class="subtitle">A 30-Day Guided<br/>Visualisation Journal</div>
          <div class="strapline">Visualise it. Write it. Replay it.</div>
        </div>
        <div class="bottom">
          <span>Tawny Press</span>
          <span>152 Pages</span>
        </div>
      </body>
      </html>
    `;

    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: path.join(outputDir, `${cover.id}.png`),
      type: 'png',
    });
    console.log(`Generated: ${cover.id}.png`);
  }

  await browser.close();
  console.log('\\n✅ All covers generated in public/covers/');
}

generateCovers().catch(console.error);
