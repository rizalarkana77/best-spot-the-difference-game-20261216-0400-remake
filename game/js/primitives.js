'use strict';
/* The Double Print — shared drawing primitives.
   Every scene is drawn twice from the same code with variant 0 (Print A)
   or 1 (Print B). Seeded detail (stars, snow, crumbs, sparkles) uses a
   fixed seed so both prints share it pixel for pixel; only the ten
   story differences per scene ever change. Canvas is 600x450. */
const W = 600, H = 450;

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } }
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, col, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function text(c, s, x, y, size, col, align = 'center', font = 'Georgia, serif', weight = 'bold') {
  c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = col; c.fillText(s, x, y);
}
function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = rot + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
  c.fillStyle = fill; c.fill();
}
function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 15 * s, fill); ell(c, x - 26 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ell(c, x + 27 * s, y + 5 * s, 26 * s, 13 * s, fill); ell(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}
function sparkles(c, seed, n, x0, y0, x1, y1, col, maxR = 2.2) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), rad = 0.7 + r() * maxR;
    c.globalAlpha = 0.35 + r() * 0.6; circ(c, x, y, rad, col);
  }
  c.globalAlpha = 1;
}
function bird(c, x, y, s, body, wing, opts = {}) {
  const flip = opts.flip ? -1 : 1;
  ell(c, x, y, 17 * s, 12 * s, body, flip * -0.25);                       // body
  circ(c, x + flip * 14 * s, y - 10 * s, 9 * s, body);                    // head
  ell(c, x + flip * 11 * s, y - 5 * s, 6 * s, 4.5 * s, opts.cheek || '#f6c9a0'); // cheek
  circ(c, x + flip * 17 * s, y - 12 * s, 1.9 * s, '#241a12');             // eye
  poly(c, [[x + flip * 22 * s, y - 10 * s], [x + flip * 31 * s, y - 7 * s],
           [x + flip * 22 * s, y - 5 * s]], opts.beak || '#e8912d');      // beak
  ell(c, x - flip * 3 * s, y - 1 * s, 11 * s, 7 * s, wing, flip * -0.5);  // wing
  poly(c, [[x - flip * 15 * s, y + 2 * s], [x - flip * 30 * s, y - 4 * s],
           [x - flip * 28 * s, y + 8 * s]], wing);                        // tail
  if (opts.crest) {                                                       // crest feathers
    line(c, x + flip * 12 * s, y - 18 * s, x + flip * 8 * s, y - 28 * s, opts.crest, 3 * s);
    line(c, x + flip * 15 * s, y - 18 * s, x + flip * 15 * s, y - 29 * s, opts.crest, 3 * s);
    circ(c, x + flip * 8 * s, y - 29 * s, 3 * s, opts.crest);
    circ(c, x + flip * 15 * s, y - 30 * s, 3 * s, opts.crest);
  }
  if (opts.hat) {                                                         // tiny party hat
    poly(c, [[x + flip * 6 * s, y - 17 * s], [x + flip * 21 * s, y - 17 * s],
             [x + flip * 14 * s, y - 34 * s]], opts.hat);
    circ(c, x + flip * 14 * s, y - 35 * s, 3.4 * s, '#fff3d6');
  }
  if (opts.scarf) {
    ell(c, x + flip * 11 * s, y - 2 * s, 8 * s, 4 * s, opts.scarf, flip * 0.4);
    rr(c, x + flip * 4 * s - 3 * s, y, 6 * s, 15 * s, 3 * s); c.fillStyle = opts.scarf; c.fill();
  }
  line(c, x - 4 * s, y + 11 * s, x - 4 * s, y + 17 * s, '#8a5a2b', 2 * s); // feet
  line(c, x + 5 * s, y + 11 * s, x + 5 * s, y + 17 * s, '#8a5a2b', 2 * s);
}
function person(c, x, y, s, skin, coat, hat, opts = {}) {
  ell(c, x, y + 34 * s, 15 * s, 5 * s, 'rgba(0,0,0,.18)');                // shadow
  poly(c, [[x - 11 * s, y + 34 * s], [x - 8 * s, y + 2 * s], [x + 8 * s, y + 2 * s],
           [x + 11 * s, y + 34 * s]], coat);                              // coat
  line(c, x - 8 * s, y + 8 * s, x - (opts.armUp ? 20 : 16) * s,
       y + (opts.armUp ? -12 : 22) * s, coat, 6 * s);                     // arms
  line(c, x + 8 * s, y + 8 * s, x + 16 * s, y + 22 * s, coat, 6 * s);
  circ(c, x, y - 8 * s, 10 * s, skin);                                    // head
  circ(c, x - 3.5 * s, y - 9 * s, 1.4 * s, '#241a12');
  circ(c, x + 3.5 * s, y - 9 * s, 1.4 * s, '#241a12');
  c.beginPath(); c.arc(x, y - 5 * s, 4.5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#8a4b2b'; c.lineWidth = 1.6 * s; c.stroke();           // smile
  ell(c, x - 7 * s, y - 4 * s, 3 * s, 2 * s, 'rgba(240,140,120,.55)');
  ell(c, x + 7 * s, y - 4 * s, 3 * s, 2 * s, 'rgba(240,140,120,.55)');
  if (hat === 'bobble') {
    c.beginPath(); c.arc(x, y - 12 * s, 10.5 * s, Math.PI, 0); c.fillStyle = opts.hatCol || '#a63d50'; c.fill();
    rr(c, x - 11 * s, y - 14 * s, 22 * s, 5 * s, 2.5 * s); c.fillStyle = opts.hatCol || '#a63d50'; c.fill();
    circ(c, x, y - 24 * s, 4 * s, '#fff3d6');
  } else if (hat === 'cap') {
    c.beginPath(); c.arc(x, y - 12 * s, 10.5 * s, Math.PI, 0); c.fillStyle = opts.hatCol || '#14635d'; c.fill();
    ell(c, x + 12 * s, y - 12 * s, 9 * s, 3 * s, opts.hatCol || '#14635d');
  } else if (hat === 'chef') {
    rr(c, x - 9 * s, y - 30 * s, 18 * s, 16 * s, 5 * s); c.fillStyle = '#fffaf0'; c.fill();
    circ(c, x - 6 * s, y - 30 * s, 6 * s, '#fffaf0'); circ(c, x + 6 * s, y - 30 * s, 6 * s, '#fffaf0');
    circ(c, x, y - 34 * s, 7 * s, '#fffaf0');
    rr(c, x - 10 * s, y - 17 * s, 20 * s, 5 * s, 2 * s); c.fillStyle = '#efe3cb'; c.fill();
  } else if (hat === 'bun') {
    circ(c, x, y - 19 * s, 6 * s, opts.hatCol || '#5a3a22');
    c.beginPath(); c.arc(x, y - 11 * s, 10.5 * s, Math.PI * 1.05, Math.PI * 1.95);
    c.fillStyle = opts.hatCol || '#5a3a22'; c.fill();
  }
  if (opts.scarf) { rr(c, x - 9 * s, y - 1 * s, 18 * s, 6 * s, 3 * s); c.fillStyle = opts.scarf; c.fill(); }
}
function cat(c, x, y, s, fur, opts = {}) {
  ell(c, x, y + 12 * s, 20 * s, 6 * s, 'rgba(0,0,0,.15)');
  ell(c, x, y, 19 * s, 12 * s, fur);                                      // body loaf
  circ(c, x + 16 * s, y - 9 * s, 10 * s, fur);                            // head
  poly(c, [[x + 8 * s, y - 16 * s], [x + 11 * s, y - 26 * s], [x + 16 * s, y - 17 * s]], fur);
  poly(c, [[x + 18 * s, y - 17 * s], [x + 24 * s, y - 26 * s], [x + 26 * s, y - 15 * s]], fur);
  poly(c, [[x + 10.5 * s, y - 18 * s], [x + 11.5 * s, y - 23 * s], [x + 14 * s, y - 18 * s]], '#f2a7b8');
  if (opts.eyesOpen) {
    circ(c, x + 13 * s, y - 10 * s, 1.8 * s, '#241a12');
    circ(c, x + 21 * s, y - 10 * s, 1.8 * s, '#241a12');
  } else {
    line(c, x + 10 * s, y - 10 * s, x + 16 * s, y - 10 * s, '#4a3423', 1.8 * s);
    line(c, x + 19 * s, y - 10 * s, x + 25 * s, y - 10 * s, '#4a3423', 1.8 * s);
  }
  poly(c, [[x + 16 * s, y - 6 * s], [x + 19 * s, y - 6 * s], [x + 17.5 * s, y - 3.5 * s]], '#d96a84');
  // tail curled around, striped
  c.beginPath(); c.arc(x - 14 * s, y + 4 * s, 13 * s, Math.PI * 0.7, Math.PI * 1.9);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke();
  if (opts.stripes) for (let i = 0; i < 3; i++)
    line(c, x - 8 * s + i * 8 * s, y - 11 * s, x - 6 * s + i * 8 * s, y - 4 * s, opts.stripes, 3 * s);
  if (opts.collar) { ell(c, x + 15 * s, y - 1 * s, 8 * s, 3.5 * s, opts.collar, 0.5); circ(c, x + 20 * s, y + 2 * s, 3 * s, '#f5c95c'); }
}
function pine(c, x, y, s, col, snowCol) {
  rr(c, x - 4 * s, y - 8 * s, 8 * s, 16 * s, 2 * s); c.fillStyle = '#5a3a22'; c.fill();
  for (let i = 0; i < 3; i++) {
    const wdt = (46 - i * 11) * s, top = y - (34 + i * 26) * s;
    poly(c, [[x - wdt / 2, y - 6 * s - i * 24 * s], [x + wdt / 2, y - 6 * s - i * 24 * s], [x, top]], col);
    if (snowCol) ell(c, x, top + 7 * s, wdt * 0.22, 4 * s, snowCol);
  }
}
function lampPost(c, x, y, s, glow) {
  line(c, x, y, x, y - 74 * s, '#33302e', 5 * s);
  line(c, x - 12 * s, y, x + 12 * s, y, '#33302e', 5 * s);
  if (glow) { const g = c.createRadialGradient(x, y - 84 * s, 2, x, y - 84 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,214,120,.75)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; circ(c, x, y - 84 * s, 34 * s); c.fill(); }
  rr(c, x - 9 * s, y - 96 * s, 18 * s, 24 * s, 4 * s); c.fillStyle = glow ? '#ffd678' : '#9aa5a8'; c.fill();
  c.strokeStyle = '#33302e'; c.lineWidth = 2.5 * s; c.stroke();
  poly(c, [[x - 12 * s, y - 96 * s], [x + 12 * s, y - 96 * s], [x, y - 108 * s]], '#33302e');
}
function bunting(c, x1, y1, x2, y2, sag, cols, n = 9, flag = 13) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(60,40,20,.65)'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(c, [[px - flag / 2, py], [px + flag / 2, py], [px, py + flag * 1.25]], cols[i % cols.length]);
  }
}
function stringLights(c, x1, y1, x2, y2, sag, n = 11) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(40,30,20,.7)'; c.lineWidth = 1.8; c.stroke();
  const cols = ['#ffd678', '#ff9d76', '#8fe3c0', '#9dc8ff', '#ffb3c8'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const g = c.createRadialGradient(px, py + 6, 1, px, py + 6, 13);
    g.addColorStop(0, 'rgba(255,220,150,.8)'); g.addColorStop(1, 'rgba(255,220,150,0)');
    c.fillStyle = g; circ(c, px, py + 6, 13); c.fill();
    circ(c, px, py + 6, 3.6, cols[i % cols.length]);
  }
}
function gear(c, x, y, r, teeth, col, holeCol) {
  c.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, step = Math.PI / teeth;
    const pts = [[a, r * 0.82], [a + step * 0.4, r * 0.82], [a + step * 0.55, r],
                 [a + step * 1.05, r], [a + step * 1.2, r * 0.82]];
    for (const [ang, rad] of pts) {
      const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
      (i === 0 && ang === a) ? c.moveTo(px, py) : c.lineTo(px, py);
    }
  }
  c.closePath(); c.fillStyle = col; c.fill();
  circ(c, x, y, r * 0.34, holeCol); circ(c, x, y, r * 0.14, col);
}
function flower(c, x, y, s, petal, center = '#f5c95c') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(c, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.5 * s, 4 * s, petal, a);
  }
  circ(c, x, y, 3.6 * s, center);
}
function balloon(c, x, y, s, col, opts = {}) {
  // hot-air balloon: striped envelope, ropes, basket
  c.beginPath();
  c.moveTo(x, y - 52 * s);
  c.bezierCurveTo(x + 40 * s, y - 52 * s, x + 44 * s, y - 6 * s, x + 17 * s, y + 22 * s);
  c.lineTo(x - 17 * s, y + 22 * s);
  c.bezierCurveTo(x - 44 * s, y - 6 * s, x - 40 * s, y - 52 * s, x, y - 52 * s);
  c.fillStyle = col; c.fill();
  c.save(); c.clip();
  for (const off of [-26, -9, 9, 26]) {
    c.beginPath(); c.ellipse(x + off * s, y - 14 * s, 8 * s, 40 * s, 0, 0, 7);
    c.fillStyle = opts.stripe || 'rgba(255,248,232,.85)'; c.fill();
  }
  ell(c, x - 18 * s, y - 34 * s, 12 * s, 18 * s, 'rgba(255,255,255,.28)', -0.4);
  c.restore();
  line(c, x - 15 * s, y + 22 * s, x - 11 * s, y + 40 * s, '#6d4c2f', 2 * s);
  line(c, x + 15 * s, y + 22 * s, x + 11 * s, y + 40 * s, '#6d4c2f', 2 * s);
  rr(c, x - 14 * s, y + 40 * s, 28 * s, 20 * s, 3 * s); c.fillStyle = '#9a6a38'; c.fill();
  line(c, x - 14 * s, y + 47 * s, x + 14 * s, y + 47 * s, '#7a5228', 2.5 * s);
  line(c, x - 14 * s, y + 54 * s, x + 14 * s, y + 54 * s, '#7a5228', 2.5 * s);
  if (opts.flag) { poly(c, [[x, y - 52 * s], [x + 22 * s, y - 46 * s], [x, y - 40 * s]], opts.flag); }
  if (opts.pilot) { circ(c, x, y + 34 * s, 7 * s, '#f2c49b'); c.beginPath();
    c.arc(x, y + 32 * s, 7.5 * s, Math.PI, 0); c.fillStyle = opts.pilot; c.fill(); }
}
function cake(c, x, y, s, icing, opts = {}) {
  ell(c, x, y + 4 * s, 30 * s, 6 * s, '#e8e2d4');                          // plate
  rr(c, x - 24 * s, y - 20 * s, 48 * s, 24 * s, 4 * s); c.fillStyle = opts.sponge || '#f3d9a4'; c.fill();
  rr(c, x - 24 * s, y - 20 * s, 48 * s, 10 * s, 4 * s); c.fillStyle = icing; c.fill();
  for (let i = 0; i < 5; i++) circ(c, x - 18 * s + i * 9 * s, y - 9 * s, 4 * s, icing); // drips
  if (opts.cherries !== false) for (let i = 0; i < 3; i++) {
    circ(c, x - 14 * s + i * 14 * s, y - 24 * s, 5 * s, '#c22f4a');
    line(c, x - 14 * s + i * 14 * s, y - 28 * s, x - 11 * s + i * 14 * s, y - 34 * s, '#4a7a3a', 1.8 * s);
  }
  if (opts.candle) {
    rr(c, x - 2.5 * s, y - 44 * s, 5 * s, 20 * s, 2 * s); c.fillStyle = '#fdf6e3'; c.fill();
    ell(c, x, y - 50 * s, 4 * s, 7 * s, '#ffb340'); ell(c, x, y - 48 * s, 2 * s, 4 * s, '#ffe9a8');
  }
}
