/**
 * Soma Retreat Lab: short ambient loops for the Memory Wall (v3 · Stage 03)
 * ------------------------------------------------------------------------
 * Real Soma Instagram clips only (originals in /videos stay untouched).
 * Each loop: crop (no captions), seamless cross-fade of the last FADE seconds
 * into the first, H.264 faststart, poster from the first frame.
 *
 * Run: node tools/make-moment-loops.cjs   (needs sharp, ffmpeg-static)
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'assets', 'media');

// slug: { src, start (s), loop (s), crop (ffmpeg crop=w:h:x:y), w, h }
const LOOPS = {
  // Vintgar gorge, Slovenia retreat: walking the wooden path along the river (no caption in this part)
  'moment-vintgar': { src: 'videos/1795813857019.publer.com.mp4', start: 4, loop: 6, crop: '720:900:0:30', w: 576, h: 720 },
};
const FADE = 0.6;

(async () => {
  const mPath = path.join(OUT, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  for (const [slug, o] of Object.entries(LOOPS)) {
    const out = path.join(OUT, `${slug}.mp4`);
    const filter =
      `[0:v]crop=${o.crop},scale=${o.w}:${o.h},fps=25,setpts=PTS-STARTPTS,split[s1][s2];` +
      `[s1]trim=start=${FADE}:end=${FADE + o.loop},setpts=PTS-STARTPTS[a];` +
      `[s2]trim=start=0:end=${FADE},setpts=PTS-STARTPTS[b];` +
      `[a][b]xfade=transition=fade:duration=${FADE}:offset=${o.loop - FADE},format=yuv420p[v]`;
    execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(o.start), '-t', String(o.loop + FADE + 1), '-i', path.join(ROOT, o.src),
      '-filter_complex', filter, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '31',
      '-movflags', '+faststart', out]);
    const png = path.join(OUT, `_${slug}.png`);
    execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', out, '-frames:v', '1', png]);
    await sharp(png).webp({ quality: 72 }).toFile(path.join(OUT, `${slug}-poster.webp`));
    fs.unlinkSync(png);
    manifest.videos[slug] = { src: `${slug}.mp4`, poster: `${slug}-poster.webp`, width: o.w, height: o.h, kb: Math.round(fs.statSync(out).size / 1024) };
    console.log(slug, manifest.videos[slug].kb + 'KB');
  }
  fs.writeFileSync(mPath, JSON.stringify(manifest, null, 2));
})();
