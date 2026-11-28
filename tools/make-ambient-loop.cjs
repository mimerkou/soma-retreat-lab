/**
 * Soma Retreat Lab: ambient water loop for "More Than a Journey" (v3 · Stage 02)
 * ------------------------------------------------------------------------------
 * Source: a real Soma Instagram clip from the Slovenia retreat: the group walking
 * together and laughing on a forest road (videos/1795814020415.publer.com.mp4,
 * 360×480, no caption). The original stays untouched. We crop it to 4:5 and
 * make a seamless 6 s loop: the last second cross-fades into the first.
 * (Stage 02.1 replaced the earlier Lake Bled water loop: less sea, more people.)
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
const SRC = path.join(ROOT, 'videos', '1795814020415.publer.com.mp4');
const SLUG = 'ambient-together';
const CROP = 'crop=360:450:0:14'; // 4:5, native resolution (no upscaling)
const LOOP = 6;                       // seconds
const FADE = 0.6;

const out = path.join(OUT, `${SLUG}.mp4`);
// [a] = 1 … 1+LOOP, [b] = 0 … FADE. xfade a→b at the end: the final frame equals t=1,
// which is the first frame of [a] → seamless.
const filter =
  `[0:v]${CROP},fps=25,setpts=PTS-STARTPTS,split[s1][s2];` +
  `[s1]trim=start=${1}:end=${1 + LOOP},setpts=PTS-STARTPTS[a];` +
  `[s2]trim=start=0:end=${FADE},setpts=PTS-STARTPTS[b];` +
  `[a][b]xfade=transition=fade:duration=${FADE}:offset=${LOOP - FADE},format=yuv420p[v]`;
execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', '0.4', '-t', String(LOOP + 2), '-i', SRC,
  '-filter_complex', filter, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24',
  '-movflags', '+faststart', out]);

const png = path.join(OUT, `_${SLUG}.png`);
execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', out, '-frames:v', '1', png]);
(async () => {
  await sharp(png).webp({ quality: 72 }).toFile(path.join(OUT, `${SLUG}-poster.webp`));
  fs.unlinkSync(png);
  const mPath = path.join(OUT, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  manifest.videos[SLUG] = { src: `${SLUG}.mp4`, poster: `${SLUG}-poster.webp`, width: 360, height: 450,
    kb: Math.round(fs.statSync(out).size / 1024) };
  fs.writeFileSync(mPath, JSON.stringify(manifest, null, 2));
  console.log(SLUG, manifest.videos[SLUG].kb + 'KB');
})();
