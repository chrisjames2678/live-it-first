import { chromium } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = path.join(process.cwd(), 'screenshots');

async function takeScreenshots() {
  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });

  try {
    // Desktop screenshots (1440x900)
    const desktopPage = await browser.newPage();
    await desktopPage.setViewportSize({ width: 1440, height: 900 });
    
    console.log('Taking desktop screenshots...');
    
    await desktopPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await desktopPage.screenshot({
      path: path.join(OUTPUT_DIR, 'desktop-home-hero.png'),
      fullPage: false,
    });
    console.log('  - desktop-home-hero.png');

    // Scroll down to capture more of the page
    await desktopPage.evaluate(() => window.scrollBy(0, 800));
    await desktopPage.waitForTimeout(500);
    await desktopPage.screenshot({
      path: path.join(OUTPUT_DIR, 'desktop-home-intro.png'),
      fullPage: false,
    });
    console.log('  - desktop-home-intro.png');

    // Scroll to journal section
    await desktopPage.goto(`${BASE_URL}#the-journal`, { waitUntil: 'networkidle' });
    await desktopPage.waitForTimeout(500);
    await desktopPage.screenshot({
      path: path.join(OUTPUT_DIR, 'desktop-home-journal.png'),
      fullPage: false,
    });
    console.log('  - desktop-home-journal.png');

    // Scroll to buy section
    await desktopPage.goto(`${BASE_URL}#buy`, { waitUntil: 'networkidle' });
    await desktopPage.waitForTimeout(500);
    await desktopPage.screenshot({
      path: path.join(OUTPUT_DIR, 'desktop-home-buy.png'),
      fullPage: false,
    });
    console.log('  - desktop-home-buy.png');

    // Full page screenshot
    await desktopPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await desktopPage.screenshot({
      path: path.join(OUTPUT_DIR, 'desktop-home-full.png'),
      fullPage: true,
    });
    console.log('  - desktop-home-full.png');

    await desktopPage.close();

    // Mobile screenshots (390x844 - iPhone 14 size)
    const mobilePage = await browser.newPage();
    await mobilePage.setViewportSize({ width: 390, height: 844 });
    
    console.log('\nTaking mobile screenshots...');

    await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await mobilePage.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-home-hero.png'),
      fullPage: false,
    });
    console.log('  - mobile-home-hero.png');

    // Scroll down
    await mobilePage.evaluate(() => window.scrollBy(0, 600));
    await mobilePage.waitForTimeout(500);
    await mobilePage.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-home-content.png'),
      fullPage: false,
    });
    console.log('  - mobile-home-content.png');

    // Buy section
    await mobilePage.goto(`${BASE_URL}#buy`, { waitUntil: 'networkidle' });
    await mobilePage.waitForTimeout(500);
    await mobilePage.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-home-buy.png'),
      fullPage: false,
    });
    console.log('  - mobile-home-buy.png');

    // Full page
    await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await mobilePage.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-home-full.png'),
      fullPage: true,
    });
    console.log('  - mobile-home-full.png');

    await mobilePage.close();

    console.log(`\n✅ Screenshots saved to ${OUTPUT_DIR}`);
  } finally {
    await browser.close();
  }
}

takeScreenshots().catch(console.error);
