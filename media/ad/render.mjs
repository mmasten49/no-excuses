// Renders an animation page to an H.264 MP4 with its soundtrack, frame by frame from window.seek(t),
// with real motion blur: each output frame averages N subframes across a 180-degree shutter.
// Run from a folder where `playwright` and `ffmpeg-static` are installed:
//   node render.mjs <page.html> <soundtrack.wav> <out.mp4> [seconds=30] [blurSamples=6] [fps=60]
// 30 s ad:    node render.mjs media/ad/ad.html media/ad/audio/ad-mix.wav media/ad/no-excuses-ad.mp4 30
// vertical:   FMT=v node render.mjs media/ad/ad.html ... (CUT=12 for the loop)
// 12 s loop:  node render.mjs media/ad-short/ad-short.html media/ad-short/audio/ad-short-mix.wav media/ad-short/no-excuses-12s-loop.mp4 12
// blurSamples=1 turns motion blur off (fast draft).
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import ffmpeg from 'ffmpeg-static';

const [html, wav, outFile, durArg, nArg, fpsArg] = process.argv.slice(2);
const DUR = Number(durArg || 30), N = Math.max(1, Number(nArg || 6)), FPS = Number(fpsArg || 60);
const FRAMES = Math.round(FPS * DUR), SHUTTER = 0.5 / FPS;     // 180 degrees = half the frame interval

// N subframes per frame go in at FPS*N; tmix averages each group of N, select keeps the last of each group.
const vf = N > 1
  ? `tmix=frames=${N},select='not(mod(n+1\\,${N}))',setpts=N/(${FPS}*TB)`
  : 'null';
const ff = spawn(ffmpeg, ['-y', '-v', 'error',
  '-f', 'image2pipe', '-framerate', String(FPS * N), '-c:v', 'mjpeg', '-i', '-', '-i', wav,
  '-vf', vf, '-r', String(FPS),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-t', String(DUR), '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
await page.goto(pathToFileURL(html).href + '?render=1' + (process.env.CUT ? '&cut=' + process.env.CUT : '') + (process.env.FMT ? '&fmt=' + process.env.FMT : ''));
await page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
await page.setViewportSize({ width: 1080, height: await page.evaluate(() => window.STAGE_H || 1080) });
if (!(await page.evaluate(() => window.__fontsOk))) throw new Error('Inter did not load. Check the network, then rerun.');

const t0 = Date.now();
// Frames 0 .. FRAMES-1. Subframes are centered on the frame time. Pages that loop wrap t themselves.
for (let f = 0; f < FRAMES; f++) {
  for (let k = 0; k < N; k++) {
    const t = f / FPS + (N > 1 ? (k / (N - 1) - 0.5) * SHUTTER : 0);
    await page.evaluate(t => window.seek(t), t);
    const jpg = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(jpg)) await new Promise(r => ff.stdin.once('drain', r));
  }
  if (f % 300 === 0) console.log(`frame ${f}/${FRAMES}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
await browser.close();
ff.stdin.end();
await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exited ' + c))));
console.log(`done: ${outFile}  in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
