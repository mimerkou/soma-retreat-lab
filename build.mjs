/**
 * Soma Retreat Lab: tiny static build (no dependencies)
 * -----------------------------------------------------
 * Assembles the HTML partials in /src into the pages of /public.
 *
 * File names = the WordPress theme files they will become:
 *   src/partials/header.html                  -> header.php
 *   src/partials/footer.html                  -> footer.php
 *   src/templates/front-page.html             -> front-page.php
 *   src/templates/archive-retreat.html        -> archive-retreat.php   (/retreats/)
 *   src/templates/single-retreat.html         -> single-retreat.php    (/retreats/<slug>/)
 *   src/templates/page-omada.html             -> page-omada.php        (/omada/)
 *   src/templates/page-epikoinonia.html       -> page-epikoinonia.php  (/epikoinonia/)
 *   src/templates/page.html                   -> page.php              (legal pages)
 *   src/templates/404.html                    -> 404.php
 *   src/template-parts/**                     -> template-parts/**     (get_template_part)
 *   src/data/retreats.json                    -> CPT "retreat" + custom fields (no paid plugin)
 *   src/data/site.json                        -> Customizer settings
 *
 * Template syntax (each maps 1:1 to a WordPress idiom):
 *   {{> path/file.html}}       include            -> get_template_part()
 *   {{#each list}}..{{/each}}  loop               -> WP_Query / have_posts()
 *   {{#if key}}..{{else}}..{{/if}}               -> if ( get_post_meta() )
 *   {{key}}  {{a.b}}           escaped value      -> esc_html()
 *   {{{key}}}                  raw HTML           -> wp_kses_post()
 *   {{img slug "sizes" "class" "eager"}}         -> wp_get_attachment_image()
 *   {{video slug "class"}}     muted loop video
 *   {{logo "class" "draw"}}    the official logo SVG, inlined unchanged
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const PUB = path.join(ROOT, 'public');
// QA only (Stage 04): SOMA_RETREATS swaps in a test fixture, SOMA_OUT writes the HTML to a
// directory OUTSIDE public/ and SOMA_NOW fixes the build clock. Netlify sets none of them,
// so production always builds from src/data/retreats.json into public/. See tests/scenarios.mjs.
const OUT = process.env.SOMA_OUT ? path.resolve(process.env.SOMA_OUT) : PUB;
if (OUT !== PUB && (OUT + path.sep).startsWith(PUB + path.sep)) throw new Error('SOMA_OUT must be outside public/');
const readJSON = p => JSON.parse(fs.readFileSync(p, 'utf8'));

const media = readJSON(path.join(PUB, 'assets/media/manifest.json'));
const site = readJSON(path.join(SRC, 'data/site.json'));
const data = readJSON(process.env.SOMA_RETREATS ? path.resolve(process.env.SOMA_RETREATS) : path.join(SRC, 'data/retreats.json'));

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---- helpers ------------------------------------------------------------
function img(slug, sizes = '100vw', cls = '', loading = 'lazy') {
  const m = media.images[slug];
  if (!m) throw new Error(`Unknown image "${slug}"`);
  const set = ext => m.widths.map(w => `/assets/media/${slug}-${w}.${ext} ${w}w`).join(', ');
  const fallback = `/assets/media/${slug}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`;
  const eager = loading === 'eager';
  return `<picture class="media ${cls}" style="--lqip:url(${m.lqip});aspect-ratio:${m.width}/${m.height}">` +
    `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
    `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
    `<img src="${fallback}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" ` +
    `loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}` +
    ` data-full="/assets/media/${slug}-${m.widths[m.widths.length - 1]}.webp"></picture>`;
}

// Ambient loop: lazy (preload none), poster, explicit size; playback is driven by JS
// (only while visible, respects a manual pause and reduced motion).
function ambient(slug, cls = '', label = '') {
  const v = media.videos[slug];
  if (!v) throw new Error(`Unknown video "${slug}"`);
  return `<video class="${cls}" muted loop playsinline preload="none" width="${v.width}" height="${v.height}" ` +
    `poster="/assets/media/${v.poster}" aria-label="${esc(label)}" data-ambient-video>` +
    `<source src="/assets/media/${v.src}" type="video/mp4"></video>`;
}

function video(slug, cls = '') {
  const v = media.videos[slug];
  return `<video class="${cls}" muted loop playsinline preload="none" data-autoplay ` +
    `poster="/assets/media/${v.poster}" aria-hidden="true"><source src="/assets/media/${v.src}" type="video/mp4"></video>`;
}

// The official logo, read from the client's SVG and inlined WITHOUT touching the path.
// "draw" mode only adds a temporary reveal mask (removed by JS when the animation ends),
// so the final result is the client's logo, pixel for pixel.
const LOGO_SRC = fs.readFileSync(path.join(PUB, 'assets/img/soma-logo.svg'), 'utf8');
const LOGO_VIEWBOX = LOGO_SRC.match(/viewBox="([^"]+)"/)[1];
const LOGO_PATH = LOGO_SRC.match(/<path\b[^>]*\bd="([^"]+)"/)[1];
const LOGO_RULE = (LOGO_SRC.match(/fill-rule="([^"]+)"/) || [, 'nonzero'])[1];
// Same path data, served once as a cached sprite so pages stay light (the path is ~90 KB).
const LOGO_SPRITE = '/assets/img/soma-logo-sprite.svg';
fs.writeFileSync(path.join(PUB, LOGO_SPRITE),
  `<svg xmlns="http://www.w3.org/2000/svg"><!-- Generated by build.mjs from soma-logo.svg: path data copied unchanged --><defs><path id="soma" fill-rule="${LOGO_RULE}" d="${LOGO_PATH}"/></defs></svg>\n`);
let logoId = 0;
function logo(cls = '', mode = '') {
  const id = `soma-reveal-${++logoId}`;
  const draw = mode === 'draw';
  const mask = draw
    ? `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="880" height="880">` +
      `<g fill="none" stroke="#fff" stroke-width="46" stroke-linecap="round" stroke-linejoin="round">` +
      `<path pathLength="1" d="M356 148C300 170 246 205 241 252C237 294 276 313 311 335C347 358 354 400 331 426C316 446 297 462 280 480"/>` +
      `<path pathLength="1" d="M198 262C204 300 238 330 251 370C263 411 238 441 214 469C187 501 181 546 195 586C210 627 240 652 247 696"/>` +
      `<path pathLength="1" d="M312 446C319 520 313 590 291 651C279 686 262 722 249 752"/></g>` +
      `<rect class="logo__oma" x="360" y="318" width="345" height="125" fill="#fff"/></mask></defs>`
    : '';
  return `<svg class="logo ${cls}" viewBox="${LOGO_VIEWBOX}" role="img" aria-label="Soma"${draw ? ' data-logo-draw data-journey-from="249,752"' : ''}>` +
    `${mask}<use class="logo__path" href="${LOGO_SPRITE}#soma" fill="#000"${draw ? ` mask="url(#${id})"` : ''}/></svg>`;
}

// ---- mini template engine -------------------------------------------------
function tokenize(tpl) {
  const re = /\{\{\{\s*([^}]+?)\s*\}\}\}|\{\{\s*([#/>]?)\s*([^}]*?)\s*\}\}/g;
  const out = []; let last = 0, m;
  while ((m = re.exec(tpl))) {
    if (m.index > last) out.push({ t: 'text', v: tpl.slice(last, m.index) });
    if (m[1]) out.push({ t: 'raw', v: m[1] });
    else if (m[2] === '#') { const [kw, ...rest] = m[3].split(/\s+/); out.push({ t: 'open', kw, v: rest.join(' ') }); }
    else if (m[2] === '/') out.push({ t: 'close', kw: m[3] });
    else if (m[2] === '>') out.push({ t: 'include', v: m[3] });
    else if (m[3] === 'else') out.push({ t: 'else' });
    else out.push({ t: 'var', v: m[3] });
    last = re.lastIndex;
  }
  if (last < tpl.length) out.push({ t: 'text', v: tpl.slice(last) });
  return out;
}

function parse(tokens, i = 0, closeKw = null) {
  const nodes = [];
  while (i < tokens.length) {
    const tk = tokens[i];
    if (tk.t === 'close') { if (tk.kw !== closeKw) throw new Error(`Unexpected {{/${tk.kw}}}`); return [nodes, i + 1]; }
    if (tk.t === 'else') return [nodes, i, true];
    if (tk.t === 'open') {
      const [body, j, hasElse] = parse(tokens, i + 1, tk.kw);
      let alt = [], k = j;
      if (hasElse) [alt, k] = parse(tokens, j + 1, tk.kw);
      nodes.push({ ...tk, body, alt }); i = k; continue;
    }
    nodes.push(tk); i++;
  }
  if (closeKw) throw new Error(`Missing {{/${closeKw}}}`);
  return [nodes, i];
}

const args = s => (s.match(/"[^"]*"|\S+/g) || []).map(a => a.startsWith('"') ? { lit: a.slice(1, -1) } : a);

function lookup(stack, key) {
  if (key === 'this' || key === '.') return stack[0]?.this ?? stack[0];
  for (const ctx of stack) {
    const v = key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), ctx);
    if (v !== undefined) return v;
  }
  return undefined;
}
const val = (stack, a) => (typeof a === 'object' ? a.lit : lookup(stack, a) ?? a);

function render(nodes, stack) {
  let s = '';
  for (const n of nodes) {
    if (n.t === 'text') s += n.v;
    else if (n.t === 'include') s += renderFile(n.v, stack);
    else if (n.t === 'raw') s += lookup(stack, n.v) ?? '';
    else if (n.t === 'var') {
      const [name, ...a] = args(n.v);
      const vals = a.map(x => val(stack, x));
      if (name === 'img') s += img(...vals);
      else if (name === 'video') s += video(...vals);
      else if (name === 'ambient') s += ambient(...vals);
      else if (name === 'logo') s += logo(...vals);
      else s += esc(lookup(stack, name));
    } else if (n.t === 'open' && n.kw === 'each') {
      const list = lookup(stack, n.v) || [];
      list.forEach((item, idx) => {
        const meta = { '@index': idx, '@num': String(idx + 1).padStart(2, '0'), '@first': idx === 0 };
        const ctx = typeof item === 'object' ? { ...item, ...meta } : { this: item, ...meta };
        s += render(n.body, [ctx, ...stack]);
      });
    } else if (n.t === 'open' && n.kw === 'if') {
      const v = lookup(stack, n.v);
      s += render((Array.isArray(v) ? v.length : v) ? n.body : n.alt, stack);
    } else if (n.t === 'open' && n.kw === 'with') {
      const v = lookup(stack, n.v);
      if (v) s += render(n.body, [v, ...stack]);
    } else if (n.t === 'open' && n.kw === 'unless') {
      const v = lookup(stack, n.v);
      s += render((Array.isArray(v) ? v.length : v) ? n.alt : n.body, stack);
    }
  }
  return s;
}

function renderFile(rel, stack) {
  const tpl = fs.readFileSync(path.join(SRC, rel), 'utf8');
  return render(parse(tokenize(tpl))[0], stack);
}

// ---- data shaping (what WP_Query would return) -----------------------------
const labels = Object.fromEntries(data.activityTypes.map(a => [a.key, a.label]));
// Only public retreats exist for the site (WP_Query with post_status=publish): a retreat
// with published:false or status draft/cancelled gets no page and appears nowhere.
// (Stage 04 fix: scenario F showed a future draft/cancelled retreat in the Destination
// Takeover and the invitation CTA.)
const isPublic = r => r.published !== false && !['draft', 'cancelled'].includes(r.status);
const all = data.retreats.filter(isPublic).map(r => ({
  ...r,
  url: `/retreats/${r.slug}/`,
  isUpcoming: r.status === 'upcoming',
  statusLabel: r.status === 'upcoming' ? 'Επερχόμενο' : 'Ολοκληρώθηκε',
  year: r.start.slice(0, 4),
  activityKeys: (r.activities || []).join(' '),
  activityLabels: (r.activities || []).map(k => labels[k]),
  galleryItems: (r.gallery || r.images).map(slug => ({ slug })),
}));
const byDateDesc = [...all].sort((a, b) => b.start.localeCompare(a.start));
const upcoming = all.filter(r => r.isUpcoming).sort((a, b) => a.start.localeCompare(b.start));
const past = byDateDesc.filter(r => !r.isUpcoming);
const next = upcoming[0];

const ordered = [...all].sort((a, b) => a.start.localeCompare(b.start));
// Destination Takeover: every published retreat with a cover that has not started yet,
// soonest first (by real instant: `start` carries its UTC offset). The page re-checks
// this list against the visitor's clock (inline script in destination.html), so an old
// build never shows a retreat that has already begun.
const BUILT_AT = process.env.SOMA_NOW ? Date.parse(process.env.SOMA_NOW) : Date.now();
const nextCovers = ordered
  .filter(r => r.published !== false && r.cover && Date.parse(r.start) > BUILT_AT)
  .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
  .map(r => ({ ...r, startsAt: new Date(Date.parse(r.start)).toISOString() }));
// Travel Collection: completed retreats, newest first. Every published, non-draft,
// non-cancelled retreat with an end date and a collection photo is rendered; the inline
// script in travel-collection.html keeps only those that have really ended (visitor's
// clock), at most site.home.collection.max, and removes the section if none.
const collection = [...all]
  .filter(r => r.published !== false && !['draft', 'cancelled'].includes(r.status) && r.end && r.collectionImage)
  .sort((a, b) => Date.parse(b.end) - Date.parse(a.end))
  .map(r => ({ ...r, endsAt: new Date(Date.parse(r.end)).toISOString() }));
// Stage 05 · Retreat archive (/retreats/). One source (retreats.json), one date-state rule
// for the whole site: upcoming = start > now · in progress = start <= now <= end ·
// completed = end < now. The build renders every CANDIDATE for each state and the inline
// script in archive-retreat.html keeps the right ones with the visitor's clock (time only
// moves forward, so the candidates at build time are a superset of the truth later).
const iso = d => new Date(Date.parse(d)).toISOString();
const endOf = r => r.end || r.start;
const arc = r => ({ ...r, startsAt: iso(r.start), endsAt: iso(endOf(r)), archiveImage: r.archiveImage || (r.cover && r.cover.image) || r.images[0] });
const archive = {
  upcoming: all.filter(r => Date.parse(r.start) > BUILT_AT)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start)).map(arc),
  ongoing: all.filter(r => Date.parse(endOf(r)) > BUILT_AT)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start)).map(arc),
  past: [...all].sort((a, b) => Date.parse(endOf(b)) - Date.parse(endOf(a))).map(arc),
};

const base = {
  site, upcoming, next, past, nextCovers, collection,
  latest: past.slice(0, 3),
  retreats: [...upcoming, ...past],
  // hero photo strip: one photo per retreat, in travel order
  strip: ordered.map(r => ({ image: r.images[0], title: r.title, when: r.dates, url: r.url })),
  stats: {
    retreats: all.length,
    countries: new Set(all.map(r => r.country)).size,
  },
  heroFilm: readJSON(path.join(PUB, 'assets/media/hero-film.json')),
  activityTypes: data.activityTypes,
  activities: data.activities,
  gallery: data.gallery,
  faq: data.faq,
  year: new Date().getFullYear(),
};

function page(tpl, out, pageCtx, extra = {}) {
  const nav = site.nav.map(n => ({ ...n, active: n.key === pageCtx.nav }));
  const cta = { ...site.cta, active: site.cta.key === pageCtx.nav };
  const ctx = { ...base, ...extra, nav, cta, page: pageCtx };
  logoId = 0;
  let html = renderFile(tpl, [ctx]);
  // Stage 05.2 · Client Preview Mode (site.json → preview): on the demo pages, every internal
  // link to an unfinished page keeps its look and its real address (data-preview-href), but
  // gets href="#" + aria-disabled; main.js stops the jump. Disable: preview.enabled = false.
  const pv = site.preview;
  if (pv && pv.enabled && (pv.pages.includes(pageCtx.url) || pageCtx.url.startsWith('/retreats/page/'))) {
    const live = h => /^(#|https?:|mailto:|tel:)/.test(h) || pv.live.includes(h.replace(/[?#].*$/, '')) || pv.livePrefix.some(p => h.startsWith(p));
    html = html.replace(/<a\b([^>]*?)\shref="([^"'<>+]*)"/g, (m, pre, h) => live(h) ? m
      : `<a${pre} href="#" data-preview-href="${h}" aria-disabled="true"`);
  }
  const file = path.join(OUT, out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`  ${out.padEnd(40)} ${Math.round(html.length / 1024)} KB`);
}

console.log('Building pages:');
page('templates/front-page.html', 'index.html',
  { title: `${site.name} · Wellness retreats`, description: site.description, nav: 'home', isHome: true, url: '/' });
// Stage 05.1 · The Editorial Travel Library: 9 completed retreats per page, crawlable
// paginated URLs (/retreats/page/N/, like WordPress), each page a complete static file.
// archive.js re-applies the same rule with the visitor's clock (+ ?year=) and swaps
// pages in place with history.pushState; netlify.toml rewrites unknown /retreats/page/*
// to /retreats/ so a page that only exists at visit time still opens.
// Stage 05.2 · «The World of Soma»: every public retreat with geo {lat, lon} becomes a map
// point, projected with the same Lambert conformal conic as tools/make-world-map.cjs
// (src/data/map.json). Retreats at the same place share one marker. Points outside the
// frame stay in the selector (offMap). Status is decided in the browser (shared date rule).
const MAP = readJSON(path.join(SRC, 'data/map.json'));
const mapPoint = (lat, lon) => {
  const r = d => d * Math.PI / 180, { lon0, lat0, lat1, lat2 } = MAP.proj;
  const p1 = r(lat1), p2 = r(lat2), p0 = r(lat0);
  const n = Math.log(Math.cos(p1) / Math.cos(p2)) / Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
  const F = Math.cos(p1) * Math.pow(Math.tan(Math.PI / 4 + p1 / 2), n) / n;
  const rho0 = F / Math.pow(Math.tan(Math.PI / 4 + p0 / 2), n), rho = F / Math.pow(Math.tan(Math.PI / 4 + r(lat) / 2), n);
  const t = n * (r(lon) - r(lon0));
  const x = (rho * Math.sin(t) - MAP.minX) * MAP.scale, y = (MAP.maxY - (rho0 - rho * Math.cos(t))) * MAP.scale;
  return { x: +(x / MAP.width * 100).toFixed(2), y: +(y / MAP.height * 100).toFixed(2), off: x < 8 || y < 8 || x > MAP.width - 8 || y > MAP.height - 8 };
};
const worldStops = all.filter(r => r.geo && isFinite(r.geo.lat) && isFinite(r.geo.lon))
  .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
  .map((r, i) => ({ ...arc(r), ...mapPoint(r.geo.lat, r.geo.lon), place: r.geo.lat.toFixed(1) + ',' + r.geo.lon.toFixed(1), order: i + 1, indicative: r.geo.precision === 'region' }));
const worldMarkers = [];
worldStops.forEach(st => { let m = worldMarkers.find(k => k.place === st.place); if (!m) { m = { place: st.place, x: st.x, y: st.y, off: st.off, label: st.title, slugs: [], side: st.x < 22 ? 'r' : (st.x > 78 ? 'l' : '') }; worldMarkers.push(m); } m.slugs.push(st.slug); });
worldMarkers.forEach(m => { m.slugList = m.slugs.join(' '); });
const world = worldStops.length ? { stops: worldStops, markers: worldMarkers.filter(m => !m.off), route: worldStops.filter(st => !st.off).map(st => (st.x * MAP.width / 100).toFixed(1) + ',' + (st.y * MAP.height / 100).toFixed(1)).join(' '), width: MAP.width, height: MAP.height } : null;

const PER_PAGE = 9;
const pastNow = archive.past.filter(r => Date.parse(r.endsAt) < BUILT_AT);
const pastPages = Math.max(1, Math.ceil(pastNow.length / PER_PAGE));
const pageUrl = n => (n === 1 ? '/retreats/' : `/retreats/page/${n}/`);
function pager(cur, total) {
  if (total < 2) return null;
  const nums = new Set([1, total, cur - 1, cur, cur + 1].filter(n => n >= 1 && n <= total));
  const list = [...nums].sort((a, b) => a - b);
  const items = [];
  list.forEach((n, i) => {
    if (i && n - list[i - 1] > 1) items.push({ ellipsis: true });
    items.push({ num: n, url: pageUrl(n) + '#proigoumena', current: n === cur });
  });
  return {
    items, total, cur,
    prev: cur > 1 ? pageUrl(cur - 1) + '#proigoumena' : null,
    next: cur < total ? pageUrl(cur + 1) + '#proigoumena' : null,
  };
}
const years = [...new Set(pastNow.map(r => r.start.slice(0, 4)))].sort((a, b) => b - a);
for (let n = 1; n <= pastPages; n++) {
  const shown = new Set(pastNow.slice((n - 1) * PER_PAGE, n * PER_PAGE).map(r => r.slug));
  const past = archive.past.map(r => ({ ...r, year: r.start.slice(0, 4), pgHidden: !shown.has(r.slug) }));
  page('templates/archive-retreat.html', n === 1 ? 'retreats/index.html' : `retreats/page/${n}/index.html`,
    { title: n === 1 ? `Ταξίδια · ${site.name}` : `Ταξίδια · Σελίδα ${n} · ${site.name}`,
      description: 'Τα retreats του Soma Retreat Lab: τα επόμενα ταξίδια κίνησης, εξερεύνησης και ευεξίας, και όσα έχουμε ήδη ζήσει μαζί.',
      nav: 'retreats', url: pageUrl(n), isArchive: true },
    { archive: { ...archive, past }, world, arcPager: pager(n, pastPages), arcYears: years.length > 1 ? years : null,
      arcCount: pastNow.length, arcPerPage: PER_PAGE, arcPageNum: n });
}
ordered.forEach((r, i) => {
  page('templates/single-retreat.html', `retreats/${r.slug}/index.html`,
    { title: `${r.title} · ${r.dates} · ${site.name}`, description: r.lead, nav: 'retreats', url: r.url },
    { retreat: r, prev: ordered[i - 1], nextChapter: ordered[i + 1] });
});
page('templates/page-omada.html', 'omada/index.html',
  { title: `Η ομάδα · ${site.name}`, description: 'Ποιοι είμαστε, τι πιστεύουμε και πώς ταξιδεύουμε.', nav: 'team', url: '/omada/' });
page('templates/page-praktika.html', 'praktika/index.html',
  { title: `Πρακτικά · ${site.name}`, description: 'Τι περιλαμβάνεται, πώς γίνεται η κράτηση και η πληρωμή, συχνές ερωτήσεις.', nav: 'practical', url: '/praktika/' });
page('templates/page-epikoinonia.html', 'epikoinonia/index.html',
  { title: `Επικοινωνία · ${site.name}`, description: 'Δήλωσε ενδιαφέρον για το επόμενο retreat ή ρώτησέ μας ό,τι θέλεις.', nav: 'contact', url: '/epikoinonia/' });
for (const [slug, title] of [['politiki-aporritou', 'Πολιτική απορρήτου'], ['oroi-symmetochis', 'Όροι συμμετοχής']]) {
  page('templates/page.html', `${slug}/index.html`,
    { title: `${title} · ${site.name}`, description: title, nav: slug, url: `/${slug}/`, heading: title },
    { content: fs.readFileSync(path.join(SRC, `content/${slug}.html`), 'utf8') });
}
page('templates/404.html', '404.html', { title: `Η σελίδα δεν βρέθηκε · ${site.name}`, description: site.description, nav: '', url: '/404' });
console.log('Done.');