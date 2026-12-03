#!/usr/bin/env node
/**
 * Visual QA Screenshot Automation
 * Captures homepage at 4 viewport sizes
 * Requires: npm install playwright
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet-wide', width: 1280, height: 800 },
  { name: 'tablet-portrait', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 812 },
];

const screenshotDir = './visual-qa';

async function captureScreenshots() {
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  const browser = await chromium.launch();
  const context = await browser.createBrowserContext();

  try {
    for (const viewport of viewports) {
      console.log(`📸 Capturing ${viewport.name} (${viewport.width}x${viewport.height})...`);
      
      const page = await context.newPage();
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      
      try {
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
        
        // Wait for images to load
        await page.waitForTimeout(2000);
        
        const filename = path.join(screenshotDir, `homepage-${viewport.name}.png`);
        await page.screenshot({ path: filename, fullPage: true });
        
        console.log(`✓ Saved: ${filename}`);
      } catch (err) {
        console.error(`✗ Failed to capture ${viewport.name}:`, err.message);
      } finally {
        await page.close();
      }
    }

    // Check for broken images
    console.log('\n🔍 Checking for broken images...');
    const page = await context.newPage();
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .filter(img => img.naturalWidth === 0 || img.complete === false)
        .map(img => ({
          src: img.src,
          alt: img.alt,
          width: img.naturalWidth,
          height: img.naturalHeight,
        }));
    });

    if (brokenImages.length > 0) {
      console.log(`⚠ Found ${brokenImages.length} broken/unloaded images:`);
      brokenImages.forEach(img => {
        console.log(`  - ${img.src} (alt: "${img.alt || 'none'}")`);
      });
    } else {
      console.log('✓ All images loaded successfully');
    }

    await page.close();
  } finally {
    await browser.close();
    console.log('\n✅ Screenshot capture complete');
  }
}

captureScreenshots().catch(console.error);
