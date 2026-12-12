/**
 * Take screenshots to confirm mobile above-fold requirement:
 * - "30 DAYS. ONE GOAL." eyebrow must be visible
 * - Primary CTA must be visible
 * - On 390px wide viewport (iPhone 12/13/14 width)
 */

import { chromium } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function takeScreenshots() {
  const outputDir = path.join(__dirname, '..', 'screenshots');
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch();

  // Mobile viewport (iPhone 12/13/14: 390px width, 844px height)
  const mobilePage = await browser.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Take full-page screenshot for reference
  await mobilePage.screenshot({
    path: path.join(outputDir, 'mobile-390-full.png'),
    fullPage: true,
  });
  console.log('✅ Saved: mobile-390-full.png (full page)');
  
  // Take above-the-fold screenshot (first screen only)
  await mobilePage.screenshot({
    path: path.join(outputDir, 'mobile-390-above-fold.png'),
    fullPage: false,
  });
  console.log('✅ Saved: mobile-390-above-fold.png (above fold)');

  // Check if eyebrow is visible in viewport
  const eyebrow = await mobilePage.locator('.eyebrow').first();
  const eyebrowBounds = await eyebrow.boundingBox();
  if (eyebrowBounds && eyebrowBounds.y < 844) {
    console.log(`✅ Eyebrow visible above fold at y=${eyebrowBounds.y}px`);
  } else {
    console.log('❌ Eyebrow NOT visible above fold!');
  }

  // Check if primary CTA is visible
  const cta = await mobilePage.locator('a.btn-primary').first();
  const ctaBounds = await cta.boundingBox();
  if (ctaBounds && ctaBounds.y + ctaBounds.height < 844) {
    console.log(`✅ Primary CTA visible above fold at y=${ctaBounds.y}px (bottom: ${ctaBounds.y + ctaBounds.height}px)`);
  } else if (ctaBounds) {
    console.log(`⚠️  Primary CTA partially visible - top at y=${ctaBounds.y}px, bottom at ${ctaBounds.y + ctaBounds.height}px`);
  } else {
    console.log('❌ Primary CTA NOT visible above fold!');
  }

  // Desktop viewport for comparison
  const desktopPage = await browser.newPage();
  await desktopPage.setViewportSize({ width: 1440, height: 900 });
  await desktopPage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  await desktopPage.screenshot({
    path: path.join(outputDir, 'desktop-1440-above-fold.png'),
    fullPage: false,
  });
  console.log('✅ Saved: desktop-1440-above-fold.png');

  await desktopPage.screenshot({
    path: path.join(outputDir, 'desktop-1440-full.png'),
    fullPage: true,
  });
  console.log('✅ Saved: desktop-1440-full.png');

  await browser.close();
  console.log(`\n📸 Screenshots saved to: ${outputDir}`);
}

takeScreenshots().catch(console.error);
