/**
 * Soma Retreat Lab · temporary hero "brand film" (v3 Stage 01)
 * -------------------------------------------------------------
 * Builds a ~17s silent montage (slow push-ins + cross-dissolves) from the
 * TEMPORARY generic photos in /images-generic. These are placeholder stock
 * images, NOT photos of Soma retreats; replace with the real brand film
 * (Konstantinos' footage) as soon as it exists. Originals are only read.
 *
 * Needs: ffmpeg-static, sharp      Run: node tools/make-hero-film.cjs
 * Output: public/assets/media/hero-film-1920.mp4, hero-film-1280.mp4,
 *         hero-film-poster-{960,1920}.{webp,avif}
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ffmpeg = require('ffmpeg-static');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'images-generic');
const OUT = path.join(ROOT, 'public/assets/media');

// Place → Movement → Place → Movement → Movement → People → Details → Place
const SHOTS = [
  "Section 05 - Places We've Been_01-Σλοβενία.jpg",       // lake with island church (place)
  'Concept A-05.jpg',                                       // yoga on rocks by the sea (movement)
  'Photography & Video Direction_01-The Place.jpg',         // coastline from above (place)
  'Concept A-01.jpg',                                       // surfer running into the waves (movement)
  'Section 07 - Real Moments_05.jpg',                       // SUP circle from above (movement)
  '04-connect.jpg',                                         // long table, friends (people)
  'Photography & Video Direction_03-The Details.jpg',       // bare feet on warm sand (details)
  'Concept C-01.jpg',                                       // volcano above the clouds (place)
];
const FPS = 25, SHOT = 2.8, FADE = 0.7;
const FRAMES = Math.round(SHOT * FPS);

const args = ['-y', '-v', 'error'];
SHOTS.forEach(f => args.push('-loop', '1', '-framerate', String(FPS), '-t', String(SHOT), '-i', path.join(SRC, f)));
const parts = [];
SHOTS.forEach((_, i) => {
  // alternate push-in / pull-out for a breathing rhythm
  const zin = i % 2 === 0;
  const z = zin ? `min(1+0.0012*on,1.09)` : `max(1.09-0.0012*on,1)`;
  parts.push(`[${i}:v]scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,` +
    `zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${FRAMES}:s=1920x1080:fps=${FPS},` +
    `setsar=1,format=yuv420p,trim=duration=${SHOT}[v${i}]`);
});
let prev = 'v0';
for (let i = 1; i < SHOTS.length; i++) {
  const off = (i * (SHOT - FADE)).toFixed(2);
  const out = i === SHOTS.length - 1 ? 'vout' : `x${i}`;
  parts.push(`[${prev}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${off}[${out}]`);
  prev = out;
}
const master = path.join(OUT, '_hero-master.mp4');
execFileSync(ffmpeg, [...args, '-filter_complex', parts.join(';'), '-map', '[vout]', '-an',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', master], { stdio: 'inherit' });

for (const [w, crf] of [[1920, 31], [1280, 31]]) {
  const out = path.join(OUT, `hero-film-${w}.mp4`);
  execFileSync(ffmpeg, ['-y', '-v', 'error', '-i', master, '-vf', `scale=${w}:-2`, '-an', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
  console.log(`hero-film-${w}.mp4 ${Math.round(fs.statSync(out).size / 1024)} KB`);
}
const png = path.join(OUT, '_poster.png');
execFileSync(ffmpeg, ['-y', '-v', 'error', '-ss', '0.4', '-i', master, '-frames:v', '1', png]);
(async () => {
  for (const w of [960, 1920]) {
    await sharp(png).resize({ width: w }).webp({ quality: 72 }).toFile(path.join(OUT, `hero-film-poster-${w}.webp`));
    await sharp(png).resize({ width: w }).avif({ quality: 50 }).toFile(path.join(OUT, `hero-film-poster-${w}.avif`));
  }
  const lqip = await sharp(png).resize({ width: 24 }).blur(1).webp({ quality: 40 }).toBuffer();
  fs.writeFileSync(path.join(OUT, 'hero-film.json'), JSON.stringify({
    duration: +(SHOTS.length * SHOT - (SHOTS.length - 1) * FADE).toFixed(1),
    shots: SHOTS, note: 'Temporary montage from generic placeholder photos (images-generic). Not Soma retreat footage.',
    lqip: 'data:image/webp;base64,' + lqip.toString('base64'),
  }, null, 2));
  fs.unlinkSync(png); fs.unlinkSync(master);
  console.log('posters done');
})();
