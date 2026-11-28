/**
 * Soma Retreat Lab · «The World of Soma» base map (Stage 05.2)
 * ------------------------------------------------------------
 * Source: Natural Earth 1:50m (public domain) via the world-atlas@2.0.2 TopoJSON
 * (tools/data/land-50m.json, countries-50m.json). No mapping library: the TopoJSON is
 * decoded here and projected with a Lambert conformal conic projection tuned for
 * Europe, the Mediterranean, North Africa and the Canary Islands.
 *
 * Writes:
 *   public/assets/img/world-of-soma.svg  (land + country borders, static, cached)
 *   src/data/map.json                    (projection + frame, used by build.mjs to place
 *                                         every retreat with geo {lat, lon} on the map)
 * To change the frame (e.g. a future destination outside it), edit FRAME and re-run:
 *   node tools/make-world-map.cjs
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const PROJ = { lon0: 4, lat0: 38, lat1: 30, lat2: 46 };   // Lambert conformal conic (degrees)
const FRAME = { west: -22, east: 30, south: 25.5, north: 50.5 }; // what the map must show
const WIDTH = 1000;                                          // viewBox width (height follows)

const rad = d => d * Math.PI / 180;
const p1 = rad(PROJ.lat1), p2 = rad(PROJ.lat2), p0 = rad(PROJ.lat0), l0 = rad(PROJ.lon0);
const n = Math.log(Math.cos(p1) / Math.cos(p2)) / Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
const F = Math.cos(p1) * Math.pow(Math.tan(Math.PI / 4 + p1 / 2), n) / n;
const rho0 = F / Math.pow(Math.tan(Math.PI / 4 + p0 / 2), n);
const lcc = (lon, lat) => {
  const rho = F / Math.pow(Math.tan(Math.PI / 4 + rad(lat) / 2), n);
  const t = n * (rad(lon) - l0);
  return [rho * Math.sin(t), rho0 - rho * Math.cos(t)];
};
// frame extents in projected units (sample the frame border)
let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
for (let i = 0; i <= 100; i++) {
  for (const [lo, la] of [[FRAME.west + (FRAME.east - FRAME.west) * i / 100, FRAME.south], [FRAME.west + (FRAME.east - FRAME.west) * i / 100, FRAME.north],
    [FRAME.west, FRAME.south + (FRAME.north - FRAME.south) * i / 100], [FRAME.east, FRAME.south + (FRAME.north - FRAME.south) * i / 100]]) {
    const [x, y] = lcc(lo, la); minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
}
// crop the conic «fan» a little so the rectangle is fully covered by land/sea
const padX = (maxX - minX) * 0.04, padTop = (maxY - minY) * 0.06;
minX += padX; maxX -= padX; maxY -= padTop;
const scale = WIDTH / (maxX - minX);
const HEIGHT = Math.round((maxY - minY) * scale);
const project = (lon, lat) => { const [x, y] = lcc(lon, lat); return [(x - minX) * scale, (maxY - y) * scale]; };

function decode(topo, objName) {
  const { scale: [sx, sy], translate: [tx, ty] } = topo.transform;
  const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
  const ring = idx => { const out = []; idx.forEach((i, k) => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; a.forEach((pt, j) => { if (k && !j) return; out.push(pt); }); }); return out; };
  const polys = [];
  for (const g of topo.objects[objName].geometries) {
    if (g.type === 'Polygon') polys.push(g.arcs.map(ring));
    else if (g.type === 'MultiPolygon') g.arcs.forEach(p => polys.push(p.map(ring)));
  }
  return polys;
}
function toPath(polys) {
  let d = '';
  for (const poly of polys) for (const r of poly) {
    // clamp to a margin around the frame: everything outside the viewBox collapses onto its edge (invisible, much lighter)
    const C = (v, hi) => Math.min(hi + 30, Math.max(-30, v));
    const pts = r.map(([lo, la]) => project(lo, la)).map(([x, y]) => [C(x, WIDTH), C(y, HEIGHT)]);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    if (Math.max(...xs) < -20 || Math.min(...xs) > WIDTH + 20 || Math.max(...ys) < -20 || Math.min(...ys) > HEIGHT + 20) continue;
    const kept = [pts[0]];
    for (const p of pts.slice(1)) { const q = kept[kept.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.1) kept.push(p); }
    if (kept.length < 3) continue;
    d += 'M' + kept.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
  }
  return d;
}
const land = toPath(decode(JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/data/land-50m.json'), 'utf8')), 'land'));
const countries = toPath(decode(JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/data/countries-50m.json'), 'utf8')), 'countries'));
// Soma palette only: land Soft Stone, borders Linen (hairline), no sea fill (section background shows)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Natural Earth 1:50m (public domain) via world-atlas@2.0.2 · Lambert conformal conic (lon0 ${PROJ.lon0}, parallels ${PROJ.lat1}/${PROJ.lat2}) · tools/make-world-map.cjs -->
<path d="${land}" fill="#D1D1C4"/>
<path d="${countries}" fill="none" stroke="#F5F3EC" stroke-width="0.9" stroke-linejoin="round"/>
</svg>
`;
fs.writeFileSync(path.join(ROOT, 'public/assets/img/world-of-soma.svg'), svg);
fs.writeFileSync(path.join(ROOT, 'src/data/map.json'), JSON.stringify({
  _comment: 'Generated by tools/make-world-map.cjs (Stage 05.2). build.mjs projects retreats.json → geo {lat, lon} with these values.',
  width: WIDTH, height: HEIGHT, proj: PROJ, frame: FRAME, minX, maxY, scale,
}, null, 1));
console.log('map', WIDTH, 'x', HEIGHT, Math.round(svg.length / 1024), 'KB');
