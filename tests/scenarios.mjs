// QA only (Stage 04). Builds the homepage against isolated retreat fixtures A–G.
// Nothing here touches src/data/retreats.json or public/: every scenario is written to
// tests/.out/<id>/ (git-ignored) and is never deployed (Netlify publishes public/ only).
//
//   node tests/scenarios.mjs            -> builds every scenario
//   node tests/scenarios.mjs D E        -> builds only those
//
// Each scenario has a fixture (a modified copy of the real data), a build clock
// (SOMA_NOW) and a visitor clock (`view`), used by the browser test to fake Date.now.
// `view` can differ from the build clock on purpose: that is how a stale build is tested.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'tests/.out');
const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/retreats.json'), 'utf8'));
const clone = o => JSON.parse(JSON.stringify(o));
const bySlug = (d, s) => d.retreats.find(r => r.slug === s);

// A test-only retreat derived from Tenerife (same media, clearly labelled title).
const fake = (d, slug, title, start, end, extra = {}) => {
  const r = { ...clone(bySlug(d, 'tenerife-2026')), slug, title, start, end, dates: 'ΔΟΚΙΜΗ · ' + start.slice(0, 10), ...extra };
  d.retreats.push(r); return r;
};

// Stage 05.1: n completed retreats, one per month back from Nov 2026 (so 13+ span two years)
const IMGS = ['morocco-horses-beach', 'mavrovouni-sup', 'slovenia-lake', 'morocco-surf-crew', 'slovenia-river', 'morocco-sunset-quad', 'slovenia-bridge', 'slovenia-dinner'];
const LOCS = ['Εσαουίρα & Μαρακές', 'Παραλία Μαυροβούνι · Μεσσηνία', 'Λίμνη Bled & Λιουμπλιάνα', undefined];
const library = n => d => {
  d.retreats = d.retreats.filter(r => r.slug === 'tenerife-2026');
  for (let i = 0; i < n; i++) {
    const m = new Date(Date.UTC(2026, 9 - i, 3)), e = new Date(m.getTime() + 4 * 864e5);
    const nn = String(i + 1).padStart(2, '0');
    fake(d, 'test-lib-' + nn, 'ΔΟΚΙΜΗ ' + nn, m.toISOString().slice(0, 10), e.toISOString().slice(0, 10) + 'T23:59:00+02:00',
      { status: 'past', cover: undefined, subtitle: undefined, highlights: undefined, archiveImage: IMGS[i % IMGS.length], location: LOCS[i % LOCS.length], chapter: nn });
  }
  return d;
};
const NOW = '2026-11-28T12:00:00+02:00';
const scenarios = {
  A: { title: 'Ένα επερχόμενο δημοσιευμένο retreat', now: NOW, view: NOW, data: d => d },
  B: { title: 'Πολλαπλά επερχόμενα retreats', now: NOW, view: NOW, data: d => {
    fake(d, 'test-b2', 'ΔΟΚΙΜΗ B2', '2027-03-05T08:00:00+02:00', '2027-03-10T23:59:00+02:00');
    fake(d, 'test-b3', 'ΔΟΚΙΜΗ B3', '2027-02-01T08:00:00+02:00', '2027-02-06T23:59:00+02:00');
    return d; } },
  // Stale build: built before Tenerife starts, viewed after it has started -> next one in line.
  B2: { title: 'Πολλαπλά επερχόμενα, παλιό build μετά την αναχώρηση του πρώτου', now: NOW, view: '2026-12-11T12:00:00+02:00', data: d => scenarios.B.data(d) },
  U2: { title: 'Δύο επερχόμενα retreats (σελίδα Ταξίδια)', now: NOW, view: NOW, data: d => {
    fake(d, 'test-u2', 'ΔΟΚΙΜΗ ΔΕΥΤΕΡΟ', '2027-04-10T08:00:00+03:00', '2027-04-14T23:59:00+03:00', { subtitle: 'Δοκιμαστικός υπότιτλος.', archiveImage: 'morocco-surf-crew', highlights: undefined });
    return d; } },
  H: { title: 'Κανένα ολοκληρωμένο retreat', now: NOW, view: NOW, data: d => {
    d.retreats = d.retreats.filter(r => r.slug === 'tenerife-2026'); return d; } },
  CH: { title: 'Κανένα επερχόμενο και κανένα ολοκληρωμένο (μόνο σε εξέλιξη)', now: NOW, view: '2026-12-12T12:00:00+00:00', data: d => {
    d.retreats = d.retreats.filter(r => r.slug === 'tenerife-2026'); return d; } },
  L0: { title: 'Βιβλιοθήκη: 0 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(0) },
  L1: { title: 'Βιβλιοθήκη: 1 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(1) },
  L2: { title: 'Βιβλιοθήκη: 2 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(2) },
  L3: { title: 'Βιβλιοθήκη: 3 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(3) },
  L6: { title: 'Βιβλιοθήκη: 6 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(6) },
  L9: { title: 'Βιβλιοθήκη: 9 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(9) },
  L10: { title: 'Βιβλιοθήκη: 10 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(10) },
  L20: { title: 'Βιβλιοθήκη: 20 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(20) },
  L50: { title: 'Βιβλιοθήκη: 50 ολοκληρωμένα retreats', now: NOW, view: NOW, data: library(50) },
  C: { title: 'Κανένα επερχόμενο retreat', now: NOW, view: NOW, data: d => {
    d.retreats = d.retreats.filter(r => r.slug !== 'tenerife-2026'); return d; } },
  D: { title: 'Retreat σε εξέλιξη (παλιό build)', now: NOW, view: '2026-12-12T12:00:00+00:00', data: d => {
    bySlug(d, 'tenerife-2026').collectionImage = 'tenerife-teresitas'; return d; } },
  D2: { title: 'Retreat σε εξέλιξη (νέο build)', now: '2026-12-12T12:00:00+00:00', view: '2026-12-12T12:00:00+00:00', data: d => scenarios.D.data(d) },
  E: { title: 'Retreat που ολοκληρώθηκε', now: '2026-12-20T12:00:00+02:00', view: '2026-12-20T12:00:00+02:00', data: d => scenarios.D.data(d) },
  F: { title: 'Draft, ακυρωμένο και μη δημοσιευμένο retreat', now: NOW, view: NOW, data: d => {
    fake(d, 'test-cancelled', 'ΔΟΚΙΜΗ ΑΚΥΡΩΜΕΝΟ', '2026-12-05T08:00:00+02:00', '2026-12-08T23:59:00+02:00', { status: 'cancelled' });
    fake(d, 'test-draft', 'ΔΟΚΙΜΗ DRAFT', '2026-12-01T08:00:00+02:00', '2026-12-03T23:59:00+02:00', { status: 'draft' });
    fake(d, 'test-unpublished', 'ΔΟΚΙΜΗ ΜΗ ΔΗΜΟΣΙΕΥΜΕΝΟ', '2026-12-02T08:00:00+02:00', '2026-12-04T23:59:00+02:00', { published: false });
    fake(d, 'test-draft-past', 'ΔΟΚΙΜΗ DRAFT ΠΑΡΕΛΘΟΝ', '2026-11-01', '2026-11-05T23:59:00+02:00', { status: 'draft', cover: undefined, collectionImage: 'tenerife-palms' });
    fake(d, 'test-cancelled-past', 'ΔΟΚΙΜΗ ΑΚΥΡΩΜΕΝΟ ΠΑΡΕΛΘΟΝ', '2026-11-10', '2026-11-12T23:59:00+02:00', { status: 'cancelled', cover: undefined, collectionImage: 'tenerife-gigantes' });
    return d; } },
  G: { title: 'Πέντε ολοκληρωμένα retreats (μέγιστο 4, νεότερο πρώτο)', now: NOW, view: NOW, data: d => {
    fake(d, 'test-g-old', 'ΔΟΚΙΜΗ ΠΑΛΙΟ', '2025-09-01', '2025-09-05T23:59:00+03:00', { status: 'past', cover: undefined, collectionImage: 'tenerife-palms' });
    fake(d, 'test-g-new', 'ΔΟΚΙΜΗ ΝΕΟ', '2026-11-20', '2026-11-24T23:59:00+02:00', { status: 'past', cover: undefined, collectionImage: 'tenerife-gigantes' });
    return d; } },
};

const pick = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const index = {};
for (const [id, sc] of Object.entries(scenarios)) {
  if (pick.length && !pick.includes(id)) continue;
  const dir = path.join(OUT, id);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const fixture = path.join(OUT, `${id}.retreats.json`);
  fs.writeFileSync(fixture, JSON.stringify(sc.data(clone(real)), null, 1));
  execFileSync(process.execPath, [path.join(ROOT, 'build.mjs')], {
    env: { ...process.env, SOMA_RETREATS: fixture, SOMA_OUT: dir, SOMA_NOW: sc.now }, stdio: 'ignore',
  });
  index[id] = { title: sc.title, now: sc.now, view: sc.view };
  console.log(`${id.padEnd(3)} ${sc.title}`);
}
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 1));
