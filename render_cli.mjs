/**
 * ArtStyle Studio — Headless CLI Video Renderer
 * Renders social media video content directly from terminal with FFmpeg muxing.
 *
 * Usage:
 *   node render_cli.mjs --template komodo --style anthropic --dur 15 --out out/komodo_tiktok.mp4
 */

import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const getArg = (key, def) => {
  const idx = argv.indexOf(key);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : def;
};

const template = getArg('--template', 'komodo');
const style = getArg('--style', 'anthropic');
const durSec = Number(getArg('--dur', '15'));
const ar = getArg('--ar', '9:16');
const outMp4 = getArg('--out', `out/${template}_${style}_${durSec}s.mp4`);

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlFile = path.resolve('render_thumbs.html');
const outDir = path.dirname(path.resolve(outMp4));
const tempFramesDir = path.join(outDir, `temp_frames_${Date.now()}`);

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tempFramesDir, { recursive: true });

async function main() {
  console.log(`🎬 Rendering Social Media Video Content:`);
  console.log(`   • Template: ${template}`);
  console.log(`   • Style:    ${style}`);
  console.log(`   • Duration: ${durSec} seconds`);
  console.log(`   • Format:   ${ar} (${ar === '9:16' ? '1080x1920' : '1920x1080'})`);
  console.log(`   • Output:   ${outMp4}`);

  const fps = 24;
  const totalFrames = durSec * fps;

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });

  const page = await browser.newPage();
  const [w, h] = ar === '9:16' ? [1080, 1920] : [1920, 1080];
  await page.setViewport({ width: w, height: h });

  const url = pathToFileURL(htmlFile).href;
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__READY__ === true);

  console.log(`🚀 Rendering ${totalFrames} frames...`);
  const t0 = performance.now();

  for (let f = 0; f < totalFrames; f++) {
    const timeMs = (f / fps) * 1000;
    const dataUrl = await page.evaluate(
      (sub, sty, pal, aspect, t) => window.renderScene(sub, sty, pal, aspect, t),
      template,
      style,
      0,
      ar,
      timeMs
    );

    const base64Data = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    const frameName = `frame_${String(f).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(tempFramesDir, frameName), Buffer.from(base64Data, 'base64'));

    if ((f + 1) % 24 === 0 || f === totalFrames - 1) {
      const pct = Math.round(((f + 1) / totalFrames) * 100);
      process.stdout.write(`\r   [${pct}%] Frame ${f + 1}/${totalFrames}`);
    }
  }

  const renderDur = ((performance.now() - t0) / 1000).toFixed(1);
  console.log(`\n✨ Frames rendered in ${renderDur}s (${(totalFrames / renderDur).toFixed(1)} fps)`);

  await browser.close();

  // Mux into MP4 with FFmpeg
  console.log(`📦 Encoding MP4 with FFmpeg...`);
  const framePattern = path.join(tempFramesDir, 'frame_%05d.jpg');

  execFileSync('ffmpeg', [
    '-y',
    '-framerate', String(fps),
    '-i', framePattern,
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-crf', '18',
    '-preset', 'fast',
    outMp4
  ], { stdio: 'inherit', shell: true });

  // Cleanup temp frames
  fs.rmSync(tempFramesDir, { recursive: true, force: true });
  console.log(`✅ Video saved successfully: ${outMp4}`);
}

main().catch(err => {
  console.error('Render CLI error:', err);
  if (fs.existsSync(tempFramesDir)) fs.rmSync(tempFramesDir, { recursive: true, force: true });
  process.exit(1);
});
