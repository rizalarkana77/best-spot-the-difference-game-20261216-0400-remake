'use strict';
/* Scenes 1-2. draw(c, v): v=0 Print A, v=1 Print B. Each scene lists its
   ten differences with the exact spot a click must land near and the
   story line the journal tells when it is found. */

/* ---------- 1 · The Clockwork Aviary ---------- */
function drawAviary(c, v) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#2e4a7a'], [0.45, '#7a6aa8'], [0.75, '#e88ca0'], [1, '#f7c873']]);
  c.fillRect(0, 0, W, H);
  sparkles(c, 41, 70, 0, 0, W, 240, '#ffeec0', 1.8);
  // the sun, low over the dome — difference 0: its rays
  const sx = 502, sy = 78;
  const glow = c.createRadialGradient(sx, sy, 4, sx, sy, 90);
  glow.addColorStop(0, 'rgba(255,220,140,.85)'); glow.addColorStop(1, 'rgba(255,220,140,0)');
  c.fillStyle = glow; circ(c, sx, sy, 90); c.fill();
  if (v === 0) for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, sx + Math.cos(a) * 40, sy + Math.sin(a) * 40,
         sx + Math.cos(a) * 56, sy + Math.sin(a) * 56, '#ffd678', 5);
  }
  circ(c, sx, sy, 34, '#ffdf8a'); circ(c, sx, sy, 28, '#ffeec0');
  cloud(c, 110, 66, 0.9, 'rgba(255,214,220,.85)');
  cloud(c, 330, 44, 0.7, 'rgba(255,226,200,.8)');
  cloud(c, 452, 150, 0.62, 'rgba(255,214,220,.7)');
  // distant rooftops
  c.fillStyle = '#4a3a63';
  for (const [x, w, h] of [[-10, 90, 70], [70, 70, 96], [440, 80, 84], [520, 90, 64]]) {
    c.fillRect(x, 330 - h, w, h + 60);
    poly(c, [[x - 4, 330 - h], [x + w + 4, 330 - h], [x + w / 2, 300 - h]], '#3a2d52');
  }
  sparkles(c, 42, 26, 0, 240, W, 320, '#ffd678', 1.6);
  // glass dome ribs
  c.strokeStyle = 'rgba(220,240,255,.5)'; c.lineWidth = 3;
  for (const r of [150, 230, 310]) { c.beginPath(); c.arc(300, 470, r, Math.PI, 0); c.stroke(); }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(c, 300, 470, 300 + Math.cos(a) * 330, 470 + Math.sin(a) * 330, 'rgba(220,240,255,.32)', 2.5);
  }
  // brass gears in the dome — difference 2: the big gear's metal
  gear(c, 88, 92, 40, 9, v === 0 ? '#d9a441' : '#2a9d8f', '#7a6aa8');
  gear(c, 150, 58, 24, 8, '#b07d2b', '#5a5a9a');
  gear(c, 52, 168, 26, 8, '#c98f3a', '#8a6a9a');
  // dome clock — difference 7: the hour it tells
  circ(c, 300, 108, 37, '#fdf6e3');
  c.beginPath(); c.arc(300, 108, 37, 0, 7); c.strokeStyle = '#8a5f14'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 300 + Math.cos(a) * 29, 108 + Math.sin(a) * 29,
         300 + Math.cos(a) * 33, 108 + Math.sin(a) * 33, '#6d4c2f', 2.5);
  }
  const hourA = (v === 0 ? 5 : 8) / 12 * Math.PI * 2 - Math.PI / 2;
  line(c, 300, 108, 300 + Math.cos(hourA) * 19, 108 + Math.sin(hourA) * 19, '#2b2118', 5);
  line(c, 300, 108, 300, 108 - 27, '#2b2118', 3.5);
  circ(c, 300, 108, 4, '#a63d50');
  // hanging lanterns — difference 3: the middle one lit or dark
  for (const [lx, lit] of [[196, true], [404, true]]) {
    line(c, lx, 0, lx, 52, 'rgba(40,30,20,.7)', 2);
    const g = c.createRadialGradient(lx, 72, 2, lx, 72, 40);
    g.addColorStop(0, 'rgba(255,214,120,.8)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; circ(c, lx, 72, 40); c.fill();
    rr(c, lx - 13, 52, 26, 38, 9); c.fillStyle = '#ffb85c'; c.fill();
    c.strokeStyle = '#8a5f14'; c.lineWidth = 2; c.stroke();
    line(c, lx - 13, 65, lx + 13, 65, '#c97e2c', 2); line(c, lx - 13, 78, lx + 13, 78, '#c97e2c', 2);
  }
  line(c, 300, 0, 300, 34, 'rgba(40,30,20,.7)', 2);
  if (v === 0) {
    const g = c.createRadialGradient(300, 54, 2, 300, 54, 42);
    g.addColorStop(0, 'rgba(255,214,120,.85)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; circ(c, 300, 54, 42); c.fill();
  }
  rr(c, 286, 34, 28, 40, 10); c.fillStyle = v === 0 ? '#ffb85c' : '#7d8a96'; c.fill();
  c.strokeStyle = '#8a5f14'; c.lineWidth = 2; c.stroke();
  line(c, 286, 48, 314, 48, v === 0 ? '#c97e2c' : '#5d6a76', 2);
  line(c, 286, 62, 314, 62, v === 0 ? '#c97e2c' : '#5d6a76', 2);
  // great branches
  c.strokeStyle = '#5a3a22'; c.lineCap = 'round';
  c.lineWidth = 17; c.beginPath(); c.moveTo(-10, 300);
  c.bezierCurveTo(120, 250, 200, 210, 330, 196); c.stroke();
  c.lineWidth = 13; c.beginPath(); c.moveTo(610, 316);
  c.bezierCurveTo(500, 268, 440, 240, 356, 232); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(120, 252);
  c.bezierCurveTo(160, 210, 190, 190, 240, 172); c.stroke();
  // leaves, seeded identically
  const lr = rng(77);
  for (let i = 0; i < 90; i++) {
    const t = lr(), x = t * 360 - 10, y = 292 - t * 96 + (lr() - 0.5) * 56;
    ell(c, x, y, 13, 6, ['#2e7d4f', '#3da35d', '#57b06a', '#1f6b4a'][i % 4], lr() * 3);
  }
  for (let i = 0; i < 60; i++) {
    const t = lr(), x = 610 - t * 260, y = 308 - t * 74 + (lr() - 0.5) * 50;
    ell(c, x, y, 12, 6, ['#2e7d4f', '#3da35d', '#57b06a'][i % 3], lr() * 3);
  }
  // birds — difference 1: the parrot's crest becomes a party hat
  bird(c, 148, 196, 1.35, '#2a9d8f', '#14635d',
       v === 0 ? { crest: '#f5c95c' } : { hat: '#a63d50' });
  bird(c, 238, 158, 0.95, '#e76f51', '#c24e33', { flip: true });
  bird(c, 66, 262, 1.05, '#f4a261', '#e07b39', {});
  // difference 6: the bluebird's scarf
  bird(c, 452, 212, 1.25, '#4a7fc9', '#2f5aa0',
       v === 0 ? { scarf: '#c22f4a', flip: true } : { flip: true });
  bird(c, 540, 262, 0.95, '#9b5de5', '#7440b8', { flip: true, crest: '#f15bb5' });
  bird(c, 356, 206, 0.8, '#fee440', '#e8b93a', {});
  bird(c, 300, 330, 0.85, '#ef6f9c', '#c94a78', { flip: true });   // on the fountain rim
  // difference 8: a butterfly visits, or doesn't
  if (v === 0) {
    const bx = 212, by = 286;
    ell(c, bx - 11, by - 7, 13, 8, '#f15bb5', -0.6); ell(c, bx + 11, by - 7, 13, 8, '#f15bb5', 0.6);
    ell(c, bx - 9, by + 7, 10, 6, '#9b5de5', 0.5); ell(c, bx + 9, by + 7, 10, 6, '#9b5de5', -0.5);
    ell(c, bx, by, 3.5, 12, '#3a2d52');
    line(c, bx, by - 10, bx - 9, by - 20, '#3a2d52', 2);
    line(c, bx, by - 10, bx + 9, by - 20, '#3a2d52', 2);
    circ(c, bx - 10, by - 21, 2.6, '#f5c95c'); circ(c, bx + 10, by - 21, 2.6, '#f5c95c');
  }
  // ground + flower beds — difference 5: the left bed's flower colour
  c.fillStyle = grad(c, 0, 372, 0, H, [[0, '#3d7a4a'], [1, '#26543a']]);
  c.fillRect(0, 372, W, H - 372);
  ell(c, 300, 374, 330, 26, '#478a54');
  const fr = rng(99);
  for (let i = 0; i < 26; i++) {
    const x = 18 + fr() * 170, y = 396 + fr() * 42;
    flower(c, x, y, 0.85, v === 0 ? '#ff8fab' : '#b388eb');
  }
  for (let i = 0; i < 26; i++) {
    const x = 412 + fr() * 170, y = 396 + fr() * 42;
    flower(c, x, y, 0.85, ['#ffd166', '#ff8fab', '#ffffff'][i % 3]);
  }
  // fountain — difference 4: the goldfish
  ell(c, 300, 424, 96, 20, '#8a97a5');
  ell(c, 300, 416, 92, 19, '#b8c4cf');
  ell(c, 300, 414, 80, 15, '#57b8d6');
  ell(c, 268, 410, 26, 5, 'rgba(255,255,255,.55)');
  if (v === 0) {
    ell(c, 330, 415, 15, 6.5, '#f28c28', -0.15);
    poly(c, [[316, 415], [306, 407], [307, 423]], '#e07b1f');
    circ(c, 340, 413, 2.2, '#241a12');
  }
  rr(c, 290, 352, 20, 58, 6); c.fillStyle = '#9fb0bd'; c.fill();
  ell(c, 300, 352, 44, 11, '#b8c4cf'); ell(c, 300, 349, 37, 8, '#57b8d6');
  c.strokeStyle = 'rgba(190,235,255,.9)'; c.lineWidth = 3.5;
  for (const dx of [-30, -14, 0, 14, 30]) {
    c.beginPath(); c.moveTo(300, 322);
    c.quadraticCurveTo(300 + dx * 1.7, 336, 300 + dx * 2.1, 404); c.stroke();
  }
  circ(c, 300, 318, 9, '#d9a441'); star(c, 300, 318, 6, '#fff3d6');
  // keeper's sign — difference 9: open or closed
  rr(c, 492, 330, 92, 52, 8); c.fillStyle = '#6d4c2f'; c.fill();
  c.strokeStyle = '#4a3220'; c.lineWidth = 3; c.stroke();
  text(c, 'AVIARY', 538, 346, 15, '#ffeec0');
  text(c, v === 0 ? '· OPEN ·' : '· SHUT ·', 538, 368, 16, v === 0 ? '#8fe3c0' : '#ff9d9d');
  line(c, 508, 382, 508, 414, '#4a3220', 6); line(c, 568, 382, 568, 414, '#4a3220', 6);
  // keeper with a seed tray
  person(c, 96, 348, 1.05, '#c98a5e', '#14635d', 'cap', { hatCol: '#d9a441', armUp: true });
  ell(c, 74, 322, 20, 6, '#b8c4cf');
  sparkles(c, 55, 14, 58, 314, 90, 322, '#f5c95c', 2);
}

/* ---------- 2 · The Midnight Bakery ---------- */
function drawBakery(c, v) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#4a3226'], [0.6, '#6d4a33'], [1, '#54382a']]);
  c.fillRect(0, 0, W, H);
  // wallpaper diamonds + wainscot
  c.strokeStyle = 'rgba(255,226,180,.09)'; c.lineWidth = 2;
  for (let x = -H; x < W; x += 44) { line(c, x, 0, x + H, H, 'rgba(255,226,180,.07)', 2); line(c, x + H, 0, x, H, 'rgba(255,226,180,.07)', 2); }
  c.fillStyle = '#3d2a1e'; c.fillRect(0, 392, W, 58);
  c.fillStyle = '#8a5f3a'; c.fillRect(0, 388, W, 6);
  const fr = rng(31);
  for (let i = 0; i < 12; i++) line(c, i * 52 + 10, 398, i * 52 + 40, 398 + fr() * 40, 'rgba(217,164,65,.25)', 2);
  bunting(c, 8, 26, 300, 14, 40, ['#c22f4a', '#f5c95c', '#2a9d8f', '#f4a261'], 10, 15);
  bunting(c, 300, 14, 592, 26, 40, ['#2a9d8f', '#f4a261', '#c22f4a', '#f5c95c'], 10, 15);
  // arched window, night outside — difference 0: the moon's shape
  rr(c, 34, 52, 148, 196, 12); c.fillStyle = '#2b2118'; c.fill();
  c.save(); rr(c, 42, 60, 132, 180, 9); c.clip();
  c.fillStyle = grad(c, 0, 60, 0, 240, [[0, '#16264d'], [1, '#3a4a7a']]); c.fillRect(42, 60, 132, 180);
  sparkles(c, 12, 46, 46, 64, 170, 200, '#ffffff', 1.7);
  if (v === 0) { circ(c, 128, 104, 24, '#ffeec0'); circ(c, 120, 96, 5, '#ecd9ac'); circ(c, 136, 112, 4, '#ecd9ac'); }
  else { circ(c, 128, 104, 24, '#ffeec0'); circ(c, 142, 96, 21, '#22355f'); }
  poly(c, [[42, 240], [42, 196], [84, 172], [120, 196], [148, 180], [174, 200], [174, 240]], '#1d2b4a');
  for (const [wx, wy] of [[66, 208], [104, 216], [150, 208]]) { rr(c, wx, wy, 10, 13, 2); c.fillStyle = '#ffd678'; c.fill(); }
  c.restore();
  line(c, 108, 60, 108, 240, '#2b2118', 7); line(c, 42, 150, 174, 150, '#2b2118', 7);
  rr(c, 28, 244, 160, 12, 4); c.fillStyle = '#8a5f3a'; c.fill();
  // plant + jar on the sill
  rr(c, 56, 218, 26, 26, 4); c.fillStyle = '#b5563c'; c.fill();
  for (let i = 0; i < 6; i++) ell(c, 69 + Math.cos(i) * 13, 208 - Math.abs(Math.sin(i)) * 12, 11, 5, '#3da35d', i);
  // wall clock — difference 6: closing time moves
  circ(c, 262, 96, 34, '#fdf6e3');
  c.beginPath(); c.arc(262, 96, 34, 0, 7); c.strokeStyle = '#8a5f14'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2;
    line(c, 262 + Math.cos(a) * 26, 96 + Math.sin(a) * 26, 262 + Math.cos(a) * 30, 96 + Math.sin(a) * 30, '#6d4c2f', 2.5); }
  const ha = (v === 0 ? 11 : 12) / 12 * Math.PI * 2 - Math.PI / 2;
  line(c, 262, 96, 262 + Math.cos(ha) * 17, 96 + Math.sin(ha) * 17, '#2b2118', 5);
  line(c, 262, 96, 262 + 22, 96, '#2b2118', 3.5); circ(c, 262, 96, 4, '#a63d50');
  text(c, 'BAKERY', 262, 146, 17, '#ffeec0');
  // menu board — difference 1: today's special
  rr(c, 404, 44, 168, 104, 8); c.fillStyle = '#22352e'; c.fill();
  c.strokeStyle = '#8a5f3a'; c.lineWidth = 5; c.stroke();
  text(c, '— MENU —', 488, 66, 16, '#ffeec0');
  text(c, v === 0 ? 'plum tart' : 'pear tart', 488, 92, 19, '#ffd678', 'center', 'Georgia, serif', 'italic bold');
  text(c, 'rye · brioche', 488, 114, 14, '#e8f2ee');
  text(c, 'cocoa  ·  tea', 488, 133, 14, '#e8f2ee');
  // hanging lamps — difference 8: the right lamp lit or dark
  for (const [lx, lit] of [[330, true], [452, v === 0]]) {
    line(c, lx, 0, lx, 44, '#2b2118', 3);
    if (lit) { const g = c.createRadialGradient(lx, 74, 3, lx, 74, 62);
      g.addColorStop(0, 'rgba(255,214,120,.75)'); g.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = g; circ(c, lx, 74, 62); c.fill(); }
    poly(c, [[lx - 26, 76], [lx + 26, 76], [lx + 10, 44], [lx - 10, 44]], lit ? '#c22f4a' : '#6d6d6d');
    circ(c, lx, 80, 8, lit ? '#ffe9a8' : '#9aa5a8');
  }
  // shelves of bread and jars — difference 4: a loaf goes missing
  for (const sy of [196, 262]) {
    rr(c, 396, sy, 182, 10, 3); c.fillStyle = '#8a5f3a'; c.fill();
    line(c, 410, sy + 10, 410, sy + 24, '#6d4c2f', 5); line(c, 564, sy + 10, 564, sy + 24, '#6d4c2f', 5);
  }
  const loaf = (x, y, col) => { ell(c, x, y, 25, 14, col);
    for (let i = -1; i <= 1; i++) line(c, x + i * 11 - 4, y - 10, x + i * 11 + 4, y - 4, 'rgba(120,72,30,.6)', 2.5); };
  loaf(428, 182, '#d99a4e'); loaf(482, 182, '#c9853e');
  if (v === 0) loaf(536, 182, '#e0aa5e');
  loaf(430, 248, '#c9853e'); loaf(486, 248, '#d99a4e');
  // jars — difference 5: the jam jar's colour
  const jar = (x, y, col, label) => {
    rr(c, x - 14, y - 34, 28, 34, 6); c.fillStyle = col; c.fill();
    rr(c, x - 15, y - 42, 30, 10, 4); c.fillStyle = '#b07d2b'; c.fill();
    rr(c, x - 10, y - 24, 20, 14, 3); c.fillStyle = '#fdf6e3'; c.fill();
    text(c, label, x, y - 17, 9, '#6d4c2f');
  };
  jar(544, 262, v === 0 ? '#c22f4a' : '#7a4a9e', 'JAM');
  jar(408, 330, '#e8912d', 'HON'); jar(452, 330, '#8a5a2b', 'COC');
  // brick oven — difference 7: the fire
  rr(c, 36, 282, 150, 128, 14); c.fillStyle = '#9e5a44'; c.fill();
  c.strokeStyle = 'rgba(70,35,25,.5)'; c.lineWidth = 2;
  for (let y = 302; y < 406; y += 18) line(c, 40, y, 182, y, 'rgba(70,35,25,.45)', 2);
  for (let x = 66; x < 182; x += 34) line(c, x, 286, x, 406, 'rgba(70,35,25,.35)', 2);
  c.beginPath(); c.arc(111, 366, 44, Math.PI, 0); c.lineTo(155, 398); c.lineTo(67, 398); c.closePath();
  c.fillStyle = '#2b1a12'; c.fill();
  if (v === 0) {
    const g = c.createRadialGradient(111, 378, 4, 111, 378, 56);
    g.addColorStop(0, 'rgba(255,170,60,.9)'); g.addColorStop(1, 'rgba(255,120,40,0)');
    c.fillStyle = g; circ(c, 111, 378, 56); c.fill();
    for (const [fx, fh, col] of [[88, 34, '#f2762e'], [111, 48, '#f59a2e'], [134, 32, '#f2762e'], [111, 30, '#ffd678']]) {
      c.beginPath(); c.moveTo(fx - 13, 396);
      c.quadraticCurveTo(fx - 12, 396 - fh * 0.6, fx, 396 - fh);
      c.quadraticCurveTo(fx + 12, 396 - fh * 0.6, fx + 13, 396); c.closePath();
      c.fillStyle = col; c.fill();
    }
    rr(c, 80, 392, 62, 9, 4); c.fillStyle = '#5a3a22'; c.fill();
  } else {
    sparkles(c, 8, 12, 76, 376, 146, 396, '#8a97a5', 2.4);
    rr(c, 80, 392, 62, 9, 4); c.fillStyle = '#4a4a4a'; c.fill();
  }
  text(c, 'OVEN', 111, 300, 14, '#ffe0c0');
  // baker behind the counter — difference 3: chef hat or cap
  person(c, 308, 262, 1.5, '#8a5a3a', '#fdf6e3', v === 0 ? 'chef' : 'cap',
         { hatCol: '#14635d', scarf: '#c22f4a' });
  rr(c, 292, 286, 32, 40, 6); c.fillStyle = '#e8dcc2'; c.fill();          // apron
  // counter with cakes
  rr(c, 206, 330, 282, 82, 8); c.fillStyle = '#7a4a2e'; c.fill();
  rr(c, 196, 318, 302, 16, 6); c.fillStyle = '#a06a3e'; c.fill();
  for (let i = 0; i < 4; i++) { rr(c, 222 + i * 68, 346, 54, 52, 6);
    c.strokeStyle = 'rgba(60,35,18,.55)'; c.lineWidth = 2.5; c.stroke(); }
  // glass dome cake — difference 2: cherries or a lit candle
  cake(c, 262, 312, 0.92, '#f28bab', v === 0 ? {} : { cherries: false, candle: true });
  c.beginPath(); c.arc(262, 316, 40, Math.PI, 0); c.closePath();
  c.fillStyle = 'rgba(210,240,255,.20)'; c.fill();
  c.strokeStyle = 'rgba(220,245,255,.65)'; c.lineWidth = 2.5; c.stroke();
  circ(c, 262, 272, 5, '#d9a441');
  cake(c, 356, 314, 0.8, '#8a5a2b', {});
  cake(c, 438, 314, 0.8, '#fdf6e3', { sponge: '#c9853e' });
  // croissants on a tray
  ell(c, 500, 322, 42, 9, '#e8e2d4');
  for (const dx of [-22, 0, 22]) {
    c.beginPath(); c.arc(500 + dx, 314, 13, Math.PI * 0.15, Math.PI * 0.85, true);
    c.strokeStyle = '#d99a4e'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke();
  }
  // cat asleep by the counter — difference 9: eyes and bell
  cat(c, 528, 398, 1.05, '#e8e2d4', { stripes: '#c9b8a0', eyesOpen: v === 1,
      collar: v === 1 ? '#c22f4a' : null });
  ell(c, 462, 416, 30, 8, '#a63d50');                                     // rug
  ell(c, 462, 416, 20, 5, '#c95a72');
  // flour sacks + rolling pin
  rr(c, 196, 384, 40, 30, 9); c.fillStyle = '#e8dcc2'; c.fill();
  text(c, 'FLOUR', 216, 400, 10, '#8a6a44');
  line(c, 128, 428, 196, 428, '#c99a5e', 11);
  line(c, 118, 428, 132, 428, '#8a5f3a', 6); line(c, 192, 428, 206, 428, '#8a5f3a', 6);
}

const SCENES_A = [
  {
    id: 'aviary', title: 'The Clockwork Aviary', place: 'a glass dome at dusk',
    draw: drawAviary,
    diffs: [
      { x: 502, y: 78, r: 44, story: 'The sun folded away its rays for the evening.' },
      { x: 148, y: 172, r: 40, story: 'The parrot swapped its golden crest for a party hat.' },
      { x: 88, y: 92, r: 42, story: 'The great dome gear was re-cast in teal brass.' },
      { x: 300, y: 54, r: 34, story: 'The middle lantern went dark.' },
      { x: 330, y: 415, r: 34, story: 'The goldfish slipped away from the fountain.' },
      { x: 100, y: 416, r: 46, story: 'The left flower bed blushed from pink to violet.' },
      { x: 452, y: 212, r: 40, story: 'The bluebird left its red scarf on a branch.' },
      { x: 300, y: 108, r: 40, story: 'The dome clock jumped from five to eight.' },
      { x: 212, y: 286, r: 36, story: 'The butterfly fluttered off to another dome.' },
      { x: 538, y: 356, r: 44, story: 'The keeper flipped the sign from OPEN to SHUT.' },
    ],
  },
  {
    id: 'bakery', title: 'The Midnight Bakery', place: 'warm bread at midnight',
    draw: drawBakery,
    diffs: [
      { x: 128, y: 104, r: 38, story: 'The full moon slimmed into a crescent.' },
      { x: 488, y: 92, r: 48, story: 'Today\u2019s special changed from plum to pear tart.' },
      { x: 262, y: 296, r: 42, story: 'The cherries made way for a birthday candle.' },
      { x: 308, y: 222, r: 42, story: 'The baker traded the chef hat for a teal cap.' },
      { x: 536, y: 182, r: 38, story: 'One loaf vanished from the top shelf.' },
      { x: 544, y: 244, r: 34, story: 'The jam jar turned from berry red to plum purple.' },
      { x: 262, y: 96, r: 38, story: 'Closing time crept from eleven to midnight.' },
      { x: 111, y: 372, r: 46, story: 'The oven fire died down to grey ash.' },
      { x: 452, y: 66, r: 40, story: 'The right hanging lamp went out.' },
      { x: 528, y: 392, r: 42, story: 'The cat woke up, wearing a bell collar.' },
    ],
  },
];
