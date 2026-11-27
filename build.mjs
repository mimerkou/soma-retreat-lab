/**
 * Soma Retreat Lab: tiny static build (no dependencies)
 * -----------------------------------------------------
 * Assembles the HTML partials in /src into /public/index.html.
 *
 * The partials are named after the WordPress theme files they will become:
 *   src/partials/header.html                 -> header.php
 *   src/partials/footer.html                 -> footer.php
 *   src/templates/front-page.html            -> front-page.php
 *   src/template-parts/front/*.html          -> template-parts/front/*.php
 *   src/template-parts/retreat/*.html        -> template-parts/retreat/*.php
 *   src/data/retreats.json                   -> CPT "retreat" + custom fields
 *   src/data/site.json                       -> theme options / Customizer
 *
 * Template syntax (each maps 1:1 to a WordPress idiom):
 *   {{> path/file.html}}       include            -> get_template_part()
 *   {{#each list}}..{{/each}}  loop               -> WP_Query / have_posts()
 *   {{#if key}}..{{else}}..{{/if}}               -> if ( get_field() )
 *   {{key}}  {{a.b}}           escaped value      -> esc_html( get_field() )
 *   {{{key}}}                  raw HTML           -> wp_kses_post()
 *   {{img slug "sizes" "class" "eager"}}         -> wp_get_attachment_image()
 *   {{video slug "class"}}     muted loop video
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const PUB = path.join(ROOT, 'public');
const readJSON = p => JSON.parse(fs.readFileSync(p, 'utf8'));

const media = readJSON(path.join(PUB, 'assets/media/manifest.json'));
const site = readJSON(path.join(SRC, 'data/site.json'));
const retreats = readJSON(path.join(SRC, 'data/retreats.json'));

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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
    `loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
}

function video(slug, cls = '') {
  const v = media.videos[slug];
  return `<video class="${cls}" muted loop playsinline preload="none" data-autoplay ` +
    `poster="/assets/media/${v.poster}" aria-hidden="true"><source src="/assets/media/${v.src}" type="video/mp4"></video>`;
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

const args = s => (s.match(/"[^"]*"|\S+/g) || []).map(a => a.startsWith('"') ? a.slice(1, -1) : a);

function lookup(stack, key) {
  if (key === 'this' || key === '.') return stack[0]?.this ?? stack[0];
  if (key === '@index') return stack[0]?.['@index'];
  for (const ctx of stack) {
    const v = key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), ctx);
    if (v !== undefined) return v;
  }
  return undefined;
}

function render(nodes, stack) {
  let s = '';
  for (const n of nodes) {
    if (n.t === 'text') s += n.v;
    else if (n.t === 'include') s += renderFile(n.v, stack);
    else if (n.t === 'raw') s += lookup(stack, n.v) ?? '';
    else if (n.t === 'var') {
      const [name, ...a] = args(n.v);
      if (name === 'img') s += img(...a.map(x => lookup(stack, x) ?? x));
      else if (name === 'video') s += video(...a.map(x => lookup(stack, x) ?? x));
      else s += esc(lookup(stack, name));
    } else if (n.t === 'open' && n.kw === 'each') {
      const list = lookup(stack, n.v) || [];
      list.forEach((item, idx) => {
        const ctx = typeof item === 'object' ? { ...item, '@index': idx, '@num': String(idx + 1).padStart(2, '0') } : { this: item, '@index': idx };
        s += render(n.body, [ctx, ...stack]);
      });
    } else if (n.t === 'open' && n.kw === 'if') {
      const v = lookup(stack, n.v);
      s += render((Array.isArray(v) ? v.length : v) ? n.body : n.alt, stack);
    }
  }
  return s;
}

function renderFile(rel, stack) {
  const tpl = fs.readFileSync(path.join(SRC, rel), 'utf8');
  return render(parse(tokenize(tpl))[0], stack);
}

// ---- data shaping (what WP_Query would return) -----------------------------
const all = retreats.retreats;
const context = {
  site,
  upcoming: all.filter(r => r.status === 'upcoming'),
  next: all.find(r => r.status === 'upcoming'),
  past: all.filter(r => r.status === 'past').sort((a, b) => a.start.localeCompare(b.start)),
  gallery: retreats.gallery,
  activities: retreats.activities,
  year: new Date().getFullYear(),
};

const html = renderFile('templates/front-page.html', [context]);
fs.writeFileSync(path.join(PUB, 'index.html'), html);
console.log(`Built public/index.html (${Math.round(html.length / 1024)} KB)`);
