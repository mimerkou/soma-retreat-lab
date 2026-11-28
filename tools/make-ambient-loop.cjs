/**
 * Soma Retreat Lab: ambient water loop for "More Than a Journey" (v3 · Stage 02)
 * ------------------------------------------------------------------------------
 * Source: a real Soma Instagram clip from the Slovenia retreat (Lake Bled,
 * videos/1795813269786.publer.com.mp4). The original stays untouched.
 * We keep only the lower part of the vertical frame (pure lake water, no
 * Instagram caption), crop it to 4:5 and make a seamless 6 s loop: the last
 * second cross-fades into the first, so the loop has no visible jump.
 *
 * Run: node tools/make-ambient-loop.cjs   (needs sharp, ffmpeg-static)
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'assets', 'media');
const SRC = path.join(ROOT, 'videos', '1795813269786.publer.com.mp4');
const SLUG = 'ambient-water';
const CROP = 'crop=576:720:72:560'; // 4:5, water only (caption sits above y≈330)
const LOOP = 6;                       // seconds
const FADE = 1;

const out = path.join(OUT, `${SLUG}.mp4`);
// [a] = 1 … 1+LOOP, [b] = 0 … FADE. xfade a→b at the end: the final frame equals t=1,
// which is the first frame of [a] → seamless.
const filter =
  `[0:v]${CROP},fps=25,setpts=PTS-STARTPTS,split[s1][s2];` +
  `[s1]trim=start=${1}:end=${1 + LOOP},setpts=PTS-STARTPTS[a];` +
  `[s2]trim=start=0:end=${FADE},setpts=PTS-STARTPTS[b];` +
  `[a][b]xfade=transition=fade:duration=${FADE}:offset=${LOOP - FADE},format=yuv420p[v]`;
execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', '0.4', '-t', String(LOOP + 2), '-i', SRC,
  '-filter_complex', filter, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '31',
  '-movflags', '+faststart', out]);

const png = path.join(OUT, `_${SLUG}.png`);
execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', out, '-frames:v', '1', png]);
(async () => {
  await sharp(png).webp({ quality: 72 }).toFile(path.join(OUT, `${SLUG}-poster.webp`));
  fs.unlinkSync(png);
  const mPath = path.join(OUT, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  manifest.videos[SLUG] = { src: `${SLUG}.mp4`, poster: `${SLUG}-poster.webp`, width: 576, height: 720,
    kb: Math.round(fs.statSync(out).size / 1024) };
  fs.writeFileSync(mPath, JSON.stringify(manifest, null, 2));
  console.log(SLUG, manifest.videos[SLUG].kb + 'KB');
})();
