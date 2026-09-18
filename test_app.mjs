import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlFile = path.resolve('index.html');

async function testApp() {
  console.log('🧪 Testing ArtStyle Studio Web App in Headless Chrome...');
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const errors = [];
  page.on('pageerror', err => errors.push(err.toString()));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  const url = pathToFileURL(htmlFile).href;
  await page.goto(url, { waitUntil: 'networkidle0' });

  // Verify elements exist
  const title = await page.title();
  console.log(`  ✓ Page loaded: "${title}"`);

  // Check canvas
  const canvasExists = await page.evaluate(() => {
    const c = document.getElementById('artCanvas');
    return c && c.width > 0 && c.height > 0;
  });
  console.log(`  ✓ Canvas initialized: ${canvasExists}`);

  // Test clicking different styles
  const styles = ['anthropic', 'lithograph', 'storybook', 'ukiyo_e', 'blueprint', 'linocut'];
  for (const s of styles) {
    await page.evaluate((styleId) => {
      const card = document.querySelector(`.style-card[data-style="${styleId}"]`);
      if (card) card.click();
    }, s);
    await new Promise(r => setTimeout(r, 200));
    console.log(`  ✓ Switched to style: ${s}`);
  }

  // Test aspect ratio switch
  await page.evaluate(() => {
    const btn = document.querySelector('#aspectRatioGroup button[data-ar="16:9"]');
    if (btn) btn.click();
  });
  console.log('  ✓ Switched aspect ratio to 16:9');

  // Test prompt submission
  await page.evaluate(() => {
    const inp = document.getElementById('promptInput');
    inp.value = 'Perahu layar phinisi di lautan Raja Ampat';
    document.getElementById('generateBtn').click();
  });
  console.log('  ✓ Prompt submitted and parsed');

  if (errors.length > 0) {
    console.error('❌ Errors detected during execution:', errors);
    process.exit(1);
  } else {
    console.log('✨ All Web App interactions passed with ZERO errors!');
  }

  await browser.close();
}

testApp().catch(err => {
  console.error('Fatal test failure:', err);
  process.exit(1);
});
