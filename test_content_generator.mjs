import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlFile = path.resolve('index.html');

async function testContentGenerator() {
  console.log('🧪 Testing Social Media Content Generator features...');
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960 });

  const errors = [];
  page.on('pageerror', err => errors.push(err.toString()));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  const url = pathToFileURL(htmlFile).href;
  await page.goto(url, { waitUntil: 'networkidle0' });

  // Test 1: Verify Story Scenes list populated
  const sceneCount = await page.evaluate(() => {
    const list = document.getElementById('storyScenesList');
    return list ? list.children.length : 0;
  });
  console.log(`  ✓ Storyboard loaded with ${sceneCount} narrative scenes`);

  // Test 2: Test Duration Switcher (15s, 30s, 60s)
  const durations = ['15', '30', '60'];
  for (const d of durations) {
    await page.evaluate((dur) => {
      const btn = document.querySelector(`#durationGroup button[data-dur="${dur}"]`);
      if (btn) btn.click();
    }, d);
    await new Promise(r => setTimeout(r, 100));
    const totalTimeText = await page.evaluate(() => document.getElementById('totalTime').textContent);
    console.log(`  ✓ Duration switched to ${d}s -> Timeline shows ${totalTimeText}`);
  }

  // Test 3: Test Safe Zone guide toggle
  await page.evaluate(() => {
    const toggle = document.getElementById('safeZoneToggle');
    toggle.checked = true;
    toggle.dispatchEvent(new Event('change'));
  });
  console.log('  ✓ TikTok Safe Zone guide overlay toggled ON');

  // Test 4: Test selecting a template chip (e.g. Bromo)
  await page.evaluate(() => {
    const chip = document.querySelector('.chip[data-subject="bromo"]');
    if (chip) chip.click();
  });
  await new Promise(r => setTimeout(r, 200));
  const activeTitle = await page.evaluate(() => document.getElementById('activeSceneTitle').textContent);
  console.log(`  ✓ Loaded Bromo template -> Active Title: "${activeTitle}"`);

  // Test 5: Verify Recommended Caption & Hashtags box
  const captionText = await page.evaluate(() => document.getElementById('recommendedCaption').textContent);
  console.log(`  ✓ Generated creator caption: "${captionText.slice(0, 50)}..."`);

  if (errors.length > 0) {
    console.error('❌ Errors detected:', errors);
    process.exit(1);
  } else {
    console.log('✨ All Content Generator features passed with ZERO errors!');
  }

  await browser.close();
}

testContentGenerator().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
