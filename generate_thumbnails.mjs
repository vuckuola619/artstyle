import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlFile = path.resolve('render_thumbs.html');
const outDir = path.resolve('assets/thumbnails');

fs.mkdirSync(outDir, { recursive: true });

const THUMBNAILS_TO_GENERATE = [
  // 6 Style Card Thumbnails (Square 1:1)
  { name: 'thumb_anthropic.jpg', subject: 'komodo', style: 'anthropic', palette: 2, ar: '1:1', t: 1500 },
  { name: 'thumb_lithograph.jpg', subject: 'bromo', style: 'lithograph', palette: 0, ar: '1:1', t: 1500 },
  { name: 'thumb_storybook.jpg', subject: 'orangutan', style: 'storybook', palette: 0, ar: '1:1', t: 1500 },
  { name: 'thumb_ukiyo_e.jpg', subject: 'phinisi', style: 'ukiyo_e', palette: 0, ar: '1:1', t: 1500 },
  { name: 'thumb_blueprint.jpg', subject: 'borobudur', style: 'blueprint', palette: 0, ar: '1:1', t: 1500 },
  { name: 'thumb_linocut.jpg', subject: 'garuda', style: 'linocut', palette: 0, ar: '1:1', t: 1500 },

  // 6 Gallery Example Thumbnails (16:9 Landscape)
  { name: 'example_komodo_anthropic.jpg', subject: 'komodo', style: 'anthropic', palette: 0, ar: '16:9', t: 2000 },
  { name: 'example_orangutan_storybook.jpg', subject: 'orangutan', style: 'storybook', palette: 0, ar: '16:9', t: 2000 },
  { name: 'example_bromo_litho.jpg', subject: 'bromo', style: 'lithograph', palette: 0, ar: '16:9', t: 2000 },
  { name: 'example_phinisi_ukiyo.jpg', subject: 'phinisi', style: 'ukiyo_e', palette: 0, ar: '16:9', t: 2000 },
  { name: 'example_borobudur_blueprint.jpg', subject: 'borobudur', style: 'blueprint', palette: 0, ar: '16:9', t: 2000 },
  { name: 'example_garuda_linocut.jpg', subject: 'garuda', style: 'linocut', palette: 0, ar: '16:9', t: 2000 }
];

async function main() {
  console.log('🚀 Launching headless browser to render thumbnails...');
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 1200 });

  const url = pathToFileURL(htmlFile).href;
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__READY__ === true);

  console.log('📸 Rendering thumbnails...');
  for (const item of THUMBNAILS_TO_GENERATE) {
    const dataUrl = await page.evaluate(
      (sub, sty, pal, ar, t) => window.renderScene(sub, sty, pal, ar, t),
      item.subject,
      item.style,
      item.palette,
      item.ar,
      item.t
    );

    const base64Data = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    const outPath = path.join(outDir, item.name);
    fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
    console.log(`  ✓ Generated: ${item.name}`);
  }

  await browser.close();
  console.log('✨ All thumbnails generated successfully!');
}

main().catch(err => {
  console.error('Error generating thumbnails:', err);
  process.exit(1);
});
