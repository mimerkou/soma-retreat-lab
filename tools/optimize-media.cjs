/**
 * Soma Retreat Lab: media optimizer
 * ---------------------------------
 * Makes web copies of the original photos/videos (which stay untouched in
 * /images and /videos) and writes public/assets/media/manifest.json, which
 * build.mjs uses to print <picture> elements with srcset + blur placeholder
 * (the same job wp_get_attachment_image() will do in WordPress).
 *
 * Needs: sharp, ffmpeg-static   (npm i -D sharp ffmpeg-static)
 * Run:   node tools/optimize-media.cjs
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'assets', 'media');
const WIDTHS = [480, 960, 1600];

// slug: [source file, alt text (Greek), optional crop {top,bottom} as fractions]
const IMAGES = {
  'morocco-sunset-quad':   ['images/snapgram.io_download-file-9346a9ug.jpg', 'Βόλτα με γουρούνα στην παραλία της Εσαουίρα στο ηλιοβασίλεμα'],
  'morocco-beach-quads':   ['images/snapgram.io_790etz9pjbl2.jpg', 'Η ομάδα με γουρούνες στην αμμουδιά του Ατλαντικού στο Μαρόκο'],
  'morocco-horses':        ['images/snapgram.io_ggizheldgofl.jpg', 'Ιππασία στην παραλία της Εσαουίρα'],
  'morocco-horses-beach':  ['images/snapgram.io_al2bleyr9cdl.jpg', 'Άλογα και καμήλες στην ακτή της Εσαουίρα'],
  'morocco-surf-crew':     ['images/snapgram.io_abk6xjy5olps.jpg', 'Η ομάδα με στολές surf στην παραλία, έτοιμη για μάθημα'],
  'morocco-wetsuits':      ['images/snapgram.io_download-file-jbbvzhc2.jpg', 'Συμμετέχοντες με στολές surf πριν βγουν στο νερό'],
  'garden-mats':           ['images/1795814268733.publer.com.jpg', 'Στρωματάκια pilates στο γρασίδι ανάμεσα σε φοίνικες'],
  'mavrovouni-sup':        ['images/snapgram.io_download-file-0xf8d7us.jpg', 'SUP yoga από ψηλά: σανίδες σε σχήμα λουλουδιού στη θάλασσα της Φοινικούντας', { bottom: 0.1 }],
  'slovenia-gorge':        ['images/1795814709459.publer.com.jpg', 'Τα τιρκουάζ νερά του φαραγγιού Vintgar στη Σλοβενία'],
  'slovenia-vintgar':      ['images/1795814712220.publer.com.jpg', 'Ξύλινο μονοπάτι πάνω από το ποτάμι στο Vintgar'],
  'slovenia-river':        ['images/1795813853260.publer.com.jpg', 'Καθαρό ποτάμι μέσα σε καταπράσινο φαράγγι'],
  'slovenia-alps':         ['images/1795813861267.publer.com.jpg', 'Η ομάδα περπατά σε δασικό μονοπάτι'],
  'slovenia-lake':         ['images/1795813945413.publer.com.jpg', 'Η λίμνη Bled ένα συννεφιασμένο πρωινό'],
  'slovenia-pilates':      ['images/1795814015223.publer.com.jpg', 'Pilates στο λιβάδι δίπλα στη λίμνη Bled'],
  'slovenia-pilates-sun':  ['images/1795813868270.publer.com.jpg', 'Pilates κάτω από τον ήλιο στη Σλοβενία'],
  'slovenia-walk':         ['images/1795813860272.publer.com.jpg', 'Το βουνό και το δάσος μέσα από ένα κρύσταλλο'], // Stage 03: alt texts of walk/lens/alps corrected to match the photos
  'slovenia-lens':         ['images/1795813859271.publer.com.jpg', 'Ψηλά δέντρα και βουνό στις Ιουλιανές Άλπεις'],
  'slovenia-savasana':     ['images/1795814018264.publer.com.jpg', 'Χαλάρωση στο γρασίδι μετά το pilates'],
  'slovenia-swans':        ['images/1795813953229.publer.com.jpg', 'Κύκνοι στην όχθη της λίμνης τη νύχτα'],
  'slovenia-dinner':       ['images/1795814021241.publer.com.jpg', 'Δείπνο της ομάδας με γέλια και τοπικό κρασί'],
  'slovenia-bridge':       ['images/1795813851276.publer.com.jpg', 'Ελευθερία στη γέφυρα πάνω από το ποτάμι'],
  'slovenia-pizza':        ['images/1795814022223.publer.com.jpg', 'Η παρέα γύρω από το τραπέζι'],
  'tenerife-gigantes':     ['@frame:videos/snapgram.io_download-file-ivr7o277.mp4@4', 'Οι βράχοι Los Gigantes πάνω από τον Ατλαντικό στην Τενερίφη', { top: 0.34 }],
  'tenerife-teresitas':    ['@frame:videos/snapgram.io_download-file-ivr7o277.mp4@12', 'Η χρυσή παραλία Las Teresitas στην Τενερίφη', { top: 0.36 }],
  'tenerife-palms':        ['@frame:videos/snapgram.io_mu25iatgfzxv.mp4@1', 'Φοίνικες και ζεστή αμμουδιά στην Τενερίφη', { top: 0.27 }],
  'mavrovouni-flower':     ['@frame:videos/snapgram.io_cvviojlsme2p.mp4@1', 'Σανίδες SUP σε κύκλο πάνω στο νερό, από ψηλά', { top: 0.3 }],
  'slovenia-forest':       ['images/1795813858277.publer.com.jpg', 'Δάσος και ποτάμι στη Σλοβενία'],
  'slovenia-meadow':       ['images/1795813870271.publer.com.jpg', 'Η ομάδα στο λιβάδι πριν την πρακτική'],
  'slovenia-crew':         ['images/1795814019220.publer.com.jpg', 'Selfie της ομάδας στη Σλοβενία'],
  // v3 · Stage 02. TEMPORARY creative assets from /images-generic (unknown provenance,
  // not Soma retreats): to be replaced by real Soma photography before launch.
  'tenerife-teide-cover':  ['images-generic/Concept C-04.jpg', 'Το ηφαίστειο Teide πάνω από τα πευκοδάση της Τενερίφης, κάτω από δραματικό ουρανό', { widths: [640, 1024, 1600, 2048] }],
  // Stage 05: Retreat archive (featured upcoming). TEMPORARY, origin unknown (images-generic, added 28/11), but shows the real destination: Roques de García and Teide.
  'tenerife-teide-roques': ['images-generic/Retreat-Tenerife-01_Teide-National-Park.jpg', 'Οι βραχώδεις σχηματισμοί Roques de García μπροστά στο ηφαίστειο Teide, στο Εθνικό Πάρκο της Τενερίφης', { widths: [640, 1024, 1600, 2048] }],
  'phil-friends-meadow':   ['images-generic/Section 02 - The Soma Experience.jpg', 'Φίλες αγκαλιάζονται και γελούν καθισμένες στο γρασίδι ενός λιβαδιού', { top: 0.22, bottom: 0.336, widths: [640, 1024, 1280] }],
  'chapter-move':          ['images-generic/Concept A-02.jpg', 'Γυναίκα σε διάταση πάνω σε βράχια δίπλα στη θάλασσα, στο ηλιοβασίλεμα', { widths: [640, 1024, 1600, 2048] }],
  'chapter-explore':       ['images-generic/Concept C-08.jpg', 'Δύο πεζοπόροι σε κορυφογραμμή ανάμεσα σε ψηλά βουνά, με τον ήλιο απέναντί τους', { widths: [640, 1024, 1600, 1800] }],
  'chapter-share':         ['images-generic/Photography & Video Direction_03-The People.jpg', 'Φίλοι γελούν γύρω από ένα τραπέζι στο ζεστό φως του σούρουπου', { widths: [640, 1024, 1400], right: 4 }],
};

// slug: [source, start s, duration s, height]
const VIDEOS = {
  'essaouira-beach': ['videos/snapgram.io_download-file-6fz21u39.mp4', 0.3, 8, 960],
  'vintgar-water':   ['videos/1795813857019.publer.com.mp4', 0, 5.5, 800],
};

function frame(src, t) {
  const tmp = path.join(OUT, `_frame_${path.basename(src)}_${t}.png`);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(t), '-i', path.join(ROOT, src), '-frames:v', '1', tmp]);
  return tmp;
}

async function doImage(slug, [src, alt, crop = {}]) {
  let file, tmp;
  if (src.startsWith('@frame:')) { const [v, t] = src.slice(7).split('@'); file = tmp = frame(v, t); }
  else file = path.join(ROOT, src);
  let img = sharp(file).rotate();
  const m = await img.metadata();
  const top = Math.round(m.height * (crop.top || 0));
  const h = Math.round(m.height * (1 - (crop.top || 0) - (crop.bottom || 0)));
  const left = crop.left || 0, width = m.width - left - (crop.right || 0); // px trims for edge artefacts
  img = img.extract({ left, top, width, height: h });
  const buf = await img.toBuffer();
  const widths = crop.widths ? crop.widths.filter(w => w <= width) : WIDTHS.filter(w => w < m.width);
  if (!crop.widths && m.width < WIDTHS[WIDTHS.length - 1]) widths.push(m.width);
  for (const w of widths) {
    await sharp(buf).resize({ width: w }).avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${slug}-${w}.avif`));
    await sharp(buf).resize({ width: w }).webp({ quality: 74 }).toFile(path.join(OUT, `${slug}-${w}.webp`));
  }
  const lqip = await sharp(buf).resize({ width: 16 }).blur(1).webp({ quality: 40 }).toBuffer();
  if (tmp) fs.unlinkSync(tmp);
  return { alt, width, height: h, widths, lqip: 'data:image/webp;base64,' + lqip.toString('base64') };
}

function doVideo(slug, [src, ss, dur, h]) {
  const out = path.join(OUT, `${slug}.mp4`);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(ss), '-t', String(dur), '-i', path.join(ROOT, src),
    '-an', '-vf', `scale=-2:${h},fps=25`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
  const poster = path.join(OUT, `${slug}-poster.webp`);
  const png = frame(src, ss + 0.1);
  return sharp(png).resize({ height: h }).webp({ quality: 70 }).toFile(poster).then(() => {
    fs.unlinkSync(png);
    return { src: `${slug}.mp4`, poster: `${slug}-poster.webp`, kb: Math.round(fs.statSync(out).size / 1024) };
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  // Incremental: only new slugs are processed. Use --force to redo everything.
  const mPath = path.join(OUT, 'manifest.json');
  const force = process.argv.includes('--force');
  const manifest = !force && fs.existsSync(mPath) ? JSON.parse(fs.readFileSync(mPath, 'utf8')) : { images: {}, videos: {} };
  for (const [slug, def] of Object.entries(IMAGES)) {
    if (manifest.images[slug]) { manifest.images[slug].alt = def[1]; continue; }
    manifest.images[slug] = await doImage(slug, def);
    console.log('img', slug, manifest.images[slug].widths.join(','));
  }
  for (const [slug, def] of Object.entries(VIDEOS)) {
    if (manifest.videos[slug]) continue;
    manifest.videos[slug] = await doVideo(slug, def);
    console.log('vid', slug, manifest.videos[slug].kb + 'KB');
  }
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('done');
})();
