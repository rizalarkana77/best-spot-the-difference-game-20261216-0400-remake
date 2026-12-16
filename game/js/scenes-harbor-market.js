'use strict';
/* Scenes 3-4: the sky harbor at dawn and the winter night market. */

/* ---------- 3 · The Sky Harbor ---------- */
function drawHarbor(c, v) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#1d3557'], [0.42, '#457b9d'], [0.72, '#e8a87c'], [1, '#f7d08a']]);
  c.fillRect(0, 0, W, H);
  sparkles(c, 21, 80, 0, 0, W, 190, '#ffffff', 1.8);
  // rising sun + birds
  const g = c.createRadialGradient(300, 348, 6, 300, 348, 150);
  g.addColorStop(0, 'rgba(255,224,150,.95)'); g.addColorStop(1, 'rgba(255,224,150,0)');
  c.fillStyle = g; circ(c, 300, 348, 150); c.fill();
  circ(c, 300, 348, 46, '#ffe3a0');
  c.strokeStyle = 'rgba(30,40,60,.8)'; c.lineWidth = 2.6; c.lineCap = 'round';
  for (const [bx, by, bs] of [[120, 92, 1], [168, 72, 0.8], [452, 84, 0.9], [498, 110, 0.7], [84, 140, 0.7]]) {
    c.beginPath(); c.arc(bx - 9 * bs, by, 9 * bs, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.beginPath(); c.arc(bx + 9 * bs, by, 9 * bs, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  // the great balloon — difference 0: its flag
  balloon(c, 168, 168, 1.5, '#c22f4a', { stripe: '#fdf6e3', pilot: '#14635d',
          flag: v === 0 ? '#f5c95c' : null });
  // small balloon — difference 1: its envelope colour
  balloon(c, 462, 128, 0.95, v === 0 ? '#2a9d8f' : '#9b5de5', { stripe: '#ffeec0', pilot: '#a63d50' });
  balloon(c, 548, 252, 0.62, '#f4a261', { stripe: '#fdf6e3' });
  balloon(c, 66, 292, 0.55, '#457b9d', { stripe: '#ffeec0' });
  // clouds, layered
  cloud(c, 92, 210, 1.05, 'rgba(255,240,225,.92)');
  cloud(c, 330, 120, 0.85, 'rgba(255,240,225,.85)');
  cloud(c, 520, 196, 0.95, 'rgba(255,232,210,.9)');
  cloud(c, 238, 268, 0.8, 'rgba(255,240,225,.8)');
  // floating island left with lighthouse — difference 2: its light
  poly(c, [[28, 356], [196, 356], [150, 424], [104, 442], [64, 408]], '#6d4c3a');
  poly(c, [[28, 356], [196, 356], [176, 382], [48, 382]], '#7a5a42');
  ell(c, 112, 356, 86, 16, '#3d8a54');
  ell(c, 112, 351, 78, 13, '#4da563');
  // lighthouse
  poly(c, [[92, 352], [98, 252], [126, 252], [132, 352]], '#fdf6e3');
  poly(c, [[95, 318], [129, 318], [127, 292], [97, 292]], '#c22f4a');
  poly(c, [[98, 268], [126, 268], [125, 252], [99, 252]], '#c22f4a');
  rr(c, 104, 322, 16, 30, 7); c.fillStyle = '#4a3220'; c.fill();
  rr(c, 96, 226, 32, 28, 4); c.fillStyle = v === 0 ? '#ffd678' : '#7d8a96'; c.fill();
  c.strokeStyle = '#33302e'; c.lineWidth = 3; c.stroke();
  if (v === 0) {
    poly(c, [[128, 232], [238, 206], [238, 262], [128, 248]], 'rgba(255,230,160,.34)');
    const lg = c.createRadialGradient(112, 240, 2, 112, 240, 44);
    lg.addColorStop(0, 'rgba(255,230,160,.9)'); lg.addColorStop(1, 'rgba(255,230,160,0)');
    c.fillStyle = lg; circ(c, 112, 240, 44); c.fill();
  }
  poly(c, [[90, 226], [134, 226], [112, 202]], '#33302e');
  pine(c, 56, 356, 0.85, '#1f6b4a'); pine(c, 168, 358, 0.7, '#2e7d4f');
  flower(c, 76, 352, 0.8, '#ff8fab'); flower(c, 148, 348, 0.8, '#ffd166');
  // floating island right with cottage — difference 3: chimney smoke hearts
  poly(c, [[404, 368], [578, 368], [532, 430], [486, 448], [440, 414]], '#6d4c3a');
  ell(c, 491, 368, 89, 16, '#3d8a54'); ell(c, 491, 363, 80, 13, '#4da563');
  rr(c, 446, 300, 92, 64, 6); c.fillStyle = '#fdf0d8'; c.fill();
  c.strokeStyle = '#c9a86a'; c.lineWidth = 2; c.stroke();
  poly(c, [[436, 302], [548, 302], [492, 258]], '#a63d50');
  rr(c, 512, 262, 18, 34, 3); c.fillStyle = '#9e5a44'; c.fill();
  if (v === 0) { heart(c, 521, 240, 9, 'rgba(255,180,200,.9)'); heart(c, 536, 216, 7, 'rgba(255,180,200,.7)');
                 heart(c, 516, 196, 5.5, 'rgba(255,180,200,.55)'); }
  else { ell(c, 521, 242, 11, 8, 'rgba(240,240,245,.85)'); ell(c, 536, 220, 14, 10, 'rgba(240,240,245,.7)');
         ell(c, 520, 198, 10, 7, 'rgba(240,240,245,.55)'); }
  rr(c, 480, 322, 24, 42, 10); c.fillStyle = '#14635d'; c.fill();
  circ(c, 498, 344, 3, '#f5c95c');
  for (const wx of [458, 518]) {
    rr(c, wx, 316, 20, 20, 3); c.fillStyle = '#ffd678'; c.fill();
    c.strokeStyle = '#8a5f3a'; c.lineWidth = 2.5; c.stroke();
    line(c, wx + 10, 316, wx + 10, 336, '#8a5f3a', 2);
  }
  // difference 4: the cottage window boxes bloom or bare
  if (v === 0) { flower(c, 462, 342, 0.75, '#ff8fab'); flower(c, 474, 344, 0.7, '#ffd166');
                 flower(c, 522, 342, 0.75, '#ff8fab'); flower(c, 534, 344, 0.7, '#ffffff'); }
  pine(c, 424, 368, 0.8, '#1f6b4a'); pine(c, 562, 370, 0.65, '#2e7d4f');
  // rope bridge between islands, with a walker — difference 5: her umbrella
  c.strokeStyle = '#8a5f3a'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(196, 360); c.quadraticCurveTo(300, 398, 404, 368); c.stroke();
  c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(196, 338); c.quadraticCurveTo(300, 374, 404, 346); c.stroke();
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, x = (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 300 + t * t * 404;
    const y = (1 - t) * (1 - t) * 360 + 2 * (1 - t) * t * 398 + t * t * 368;
    line(c, x, y - 22, x, y, '#8a5f3a', 2);
    rr(c, x - 9, y - 2, 18, 5, 2); c.fillStyle = '#a06a3e'; c.fill();
  }
  person(c, 300, 340, 0.95, '#f2c49b', '#e76f51', 'bun', { hatCol: '#3a2415', armUp: true });
  if (v === 0) {
    c.beginPath(); c.arc(322, 316, 30, Math.PI, 0); c.closePath();
    c.fillStyle = '#f5c95c'; c.fill();
    for (let i = 0; i < 4; i++) { const a = Math.PI + (i / 3) * Math.PI;
      line(c, 322, 316, 322 + Math.cos(a) * 30, 316 + Math.sin(a) * 30, '#d9a441', 2); }
    line(c, 322, 316, 322, 348, '#6d4c2f', 3);
  }
  // harbor signpost — difference 6: where it points
  line(c, 238, 448, 238, 396, '#5a3a22', 7);
  poly(c, v === 0 ? [[208, 402], [268, 402], [280, 412], [268, 422], [208, 422]]
                  : [[268, 402], [208, 402], [196, 412], [208, 422], [268, 422]], '#8a5f3a');
  text(c, 'SKY PORT', 238, 412, 12, '#ffeec0');
  // crates, barrels, lantern string — difference 7: a crate's star
  rr(c, 316, 410, 44, 38, 4); c.fillStyle = '#a06a3e'; c.fill();
  c.strokeStyle = '#6d4c2f'; c.lineWidth = 3; c.stroke();
  line(c, 316, 410, 360, 448, '#6d4c2f', 3); line(c, 360, 410, 316, 448, '#6d4c2f', 3);
  if (v === 0) star(c, 338, 429, 11, '#f5c95c');
  rr(c, 366, 420, 34, 28, 4); c.fillStyle = '#8a5f3a'; c.fill();
  c.strokeStyle = '#6d4c2f'; c.stroke();
  ell(c, 284, 434, 17, 15, '#7a4a2e'); line(c, 268, 428, 300, 428, '#5a3a22', 3);
  line(c, 268, 440, 300, 440, '#5a3a22', 3);
  stringLights(c, 130, 356, 470, 366, 46, 13);
  // difference 8: a kite in the dawn sky
  if (v === 0) {
    poly(c, [[372, 66], [396, 92], [372, 126], [348, 92]], '#f15bb5');
    poly(c, [[372, 66], [396, 92], [372, 92]], '#ffd166');
    poly(c, [[372, 92], [348, 92], [372, 126]], '#4a7fc9');
    c.beginPath(); c.moveTo(372, 126); c.quadraticCurveTo(356, 158, 376, 186);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.stroke();
    for (const [tx, ty] of [[364, 146], [368, 166]]) {
      poly(c, [[tx - 8, ty], [tx + 8, ty], [tx, ty + 9]], '#f5c95c');
    }
  }
  // difference 9: the harbor cat rides the great balloon, or not
  if (v === 0) cat(c, 196, 222, 0.62, '#3a3a44', { eyesOpen: true, collar: '#f5c95c' });
  // cloud sea at the bottom
  cloud(c, 70, 448, 1.5, 'rgba(255,244,230,.95)');
  cloud(c, 300, 462, 1.7, 'rgba(255,244,230,.95)');
  cloud(c, 530, 448, 1.5, 'rgba(255,244,230,.95)');
}

/* ---------- 4 · The Winter Night Market ---------- */
function drawMarket(c, v) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#141c3a'], [0.55, '#2a3560'], [1, '#46538a']]);
  c.fillRect(0, 0, W, H);
  sparkles(c, 63, 110, 0, 0, W, 260, '#ffffff', 1.9);
  circ(c, 74, 64, 26, '#f4f0e0'); circ(c, 66, 56, 5, '#ddd6c2'); circ(c, 84, 74, 4, '#ddd6c2');
  // rooftops silhouette
  c.fillStyle = '#1e2748';
  for (const [x, w, h] of [[-8, 110, 120], [96, 84, 88], [420, 92, 104], [506, 102, 132]]) {
    c.fillRect(x, 330 - h, w, h + 40);
    poly(c, [[x - 5, 330 - h], [x + w + 5, 330 - h], [x + w / 2, 298 - h]], '#232f56');
    ell(c, x + w / 2, 302 - h, w * 0.34, 7, 'rgba(240,246,255,.85)');
  }
  sparkles(c, 64, 30, 0, 210, W, 320, '#ffd678', 1.7);
  // ferris wheel — difference 0: the top cabin's colour
  const fx = 300, fy = 178, frad = 118;
  line(c, fx - 62, 392, fx, fy, '#39466e', 9); line(c, fx + 62, 392, fx, fy, '#39466e', 9);
  c.beginPath(); c.arc(fx, fy, frad, 0, 7); c.strokeStyle = '#8fa3d9'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(fx, fy, frad * 0.62, 0, 7); c.strokeStyle = 'rgba(143,163,217,.6)'; c.lineWidth = 3; c.stroke();
  const cabinCols = ['#c22f4a', '#f5c95c', '#2a9d8f', '#f4a261', '#9b5de5', '#4a7fc9', '#ef6f9c', '#57b06a'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const cx = fx + Math.cos(a) * frad, cy = fy + Math.sin(a) * frad;
    line(c, fx, fy, cx, cy, 'rgba(143,163,217,.75)', 3);
    const col = i === 0 ? (v === 0 ? '#c22f4a' : '#2a9d8f') : cabinCols[i];
    rr(c, cx - 17, cy - 4, 34, 30, 8); c.fillStyle = col; c.fill();
    rr(c, cx - 12, cy + 2, 24, 13, 4); c.fillStyle = '#ffe9a8'; c.fill();
    circ(c, cx, cy - 8, 4, '#ffd678');
  }
  circ(c, fx, fy, 15, '#f5c95c'); star(c, fx, fy, 10, '#fff3d6');
  sparkles(c, 65, 40, fx - frad, fy - frad, fx + frad, fy + frad, '#ffd678', 1.6);
  // snow ground
  c.fillStyle = grad(c, 0, 356, 0, H, [[0, '#e8eefc'], [1, '#c3d2f2']]);
  c.fillRect(0, 356, W, H - 356);
  ell(c, 300, 358, 340, 24, '#f2f6ff');
  sparkles(c, 66, 60, 0, 366, W, H, '#ffffff', 1.8);
  // market stalls
  const stall = (x, awning, sign) => {
    rr(c, x, 300, 150, 92, 6); c.fillStyle = '#6d4c2f'; c.fill();
    rr(c, x + 8, 332, 134, 52, 5); c.fillStyle = '#54382a'; c.fill();
    for (let i = 0; i < 6; i++) {
      poly(c, [[x - 8 + i * 28, 302], [x + 20 + i * 28, 302], [x + 14 + i * 28, 268], [x - 2 + i * 28, 268]],
           i % 2 ? '#fdf6e3' : awning);
      circ(c, x + 6 + i * 28, 304, 9, i % 2 ? '#fdf6e3' : awning);
    }
    rr(c, x + 28, 238, 94, 26, 6); c.fillStyle = '#3d2a1e'; c.fill();
    text(c, sign, x + 75, 251, 15, '#ffeec0');
    line(c, x + 6, 392, x + 6, 268, '#4a3220', 7); line(c, x + 144, 392, x + 144, 268, '#4a3220', 7);
  };
  stall(24, '#c22f4a', 'COCOA');
  stall(426, '#14635d', 'TOYS');
  // cocoa stall: mugs + steam — difference 1: the steam heart
  for (const [mx, col] of [[56, '#c22f4a'], [92, '#2a9d8f'], [128, '#f5c95c']]) {
    rr(c, mx - 13, 306, 26, 22, 5); c.fillStyle = col; c.fill();
    c.beginPath(); c.arc(mx + 16, 317, 8, -1.2, 1.2); c.strokeStyle = col; c.lineWidth = 4; c.stroke();
    ell(c, mx, 308, 12, 4, '#6d3a22');
  }
  if (v === 0) heart(c, 92, 286, 10, 'rgba(255,255,255,.92)');
  else { ell(c, 92, 288, 9, 6, 'rgba(255,255,255,.8)'); ell(c, 100, 276, 7, 5, 'rgba(255,255,255,.6)'); }
  // difference 2: cocoa seller's bobble hat colour
  person(c, 99, 330, 1.0, '#f2c49b', '#a63d50', 'bobble',
         { hatCol: v === 0 ? '#c22f4a' : '#2a9d8f', scarf: '#f5c95c' });
  // toy stall: teddy + train — difference 3: the teddy's bow
  const tx = 472, ty = 312;
  circ(c, tx - 14, ty - 26, 9, '#b07a4a'); circ(c, tx + 14, ty - 26, 9, '#b07a4a');
  circ(c, tx - 14, ty - 26, 4.5, '#e8c9a0'); circ(c, tx + 14, ty - 26, 4.5, '#e8c9a0');
  circ(c, tx, ty - 16, 17, '#c98f5a'); ell(c, tx, ty + 12, 17, 15, '#c98f5a');
  ell(c, tx, ty + 13, 10, 9, '#e8c9a0'); ell(c, tx, ty - 9, 8, 6, '#e8c9a0');
  circ(c, tx - 6, ty - 19, 2.2, '#241a12'); circ(c, tx + 6, ty - 19, 2.2, '#241a12');
  ell(c, tx, ty - 11, 3.4, 2.6, '#6d4c2f');
  if (v === 0) { poly(c, [[tx, ty + 2], [tx - 13, ty - 5], [tx - 13, ty + 9]], '#c22f4a');
                 poly(c, [[tx, ty + 2], [tx + 13, ty - 5], [tx + 13, ty + 9]], '#c22f4a');
                 circ(c, tx, ty + 2, 4, '#a63d50'); }
  // toy train
  rr(c, 512, 308, 44, 20, 4); c.fillStyle = '#c22f4a'; c.fill();
  rr(c, 540, 292, 18, 18, 3); c.fillStyle = '#14635d'; c.fill();
  rr(c, 516, 294, 10, 16, 3); c.fillStyle = '#33302e'; c.fill();
  circ(c, 524, 332, 8, '#33302e'); circ(c, 548, 332, 8, '#33302e');
  circ(c, 524, 332, 3.4, '#f5c95c'); circ(c, 548, 332, 3.4, '#f5c95c');
  // difference 4: toy seller waves, or doesn't
  person(c, 501, 356, 0.95, '#8a5a3a', '#14635d', 'bobble',
         { hatCol: '#f5c95c', scarf: '#c22f4a', armUp: v === 0 });
  // great pine with ornaments — difference 5: the star on top
  pine(c, 214, 402, 1.9, '#1f5c40', '#eaf2ff');
  const orns = [[196, 330, '#c22f4a'], [228, 344, '#f5c95c'], [206, 368, '#4a7fc9'],
                [234, 380, '#ef6f9c'], [188, 384, '#f5c95c'], [216, 306, '#2a9d8f']];
  for (const [ox, oy, col] of orns) { circ(c, ox, oy, 6, col); circ(c, ox - 2, oy - 2, 2, 'rgba(255,255,255,.8)'); }
  stringLights(c, 182, 322, 246, 338, 16, 6);
  if (v === 0) star(c, 214, 252, 15, '#ffd678');
  else circ(c, 214, 254, 10, '#c22f4a');
  // snowman — difference 6: carrot nose direction / scarf
  circ(c, 392, 396, 30, '#f7faff'); circ(c, 392, 352, 21, '#f7faff'); circ(c, 392, 320, 15, '#ffffff');
  circ(c, 387, 317, 2.4, '#241a12'); circ(c, 397, 317, 2.4, '#241a12');
  poly(c, v === 0 ? [[392, 322], [416, 326], [392, 330]] : [[392, 322], [368, 326], [392, 330]], '#f2762e');
  for (let i = 0; i < 3; i++) circ(c, 392, 344 + i * 13, 3, '#33302e');
  rr(c, 374, 330, 36, 9, 4); c.fillStyle = '#c22f4a'; c.fill();
  rr(c, 402, 336, 10, 26, 4); c.fillStyle = '#c22f4a'; c.fill();
  line(c, 374, 356, 344, 336, '#6d4c2f', 4); line(c, 410, 356, 438, 340, '#6d4c2f', 4);
  rr(c, 378, 292, 28, 8, 3); c.fillStyle = '#33302e'; c.fill();
  rr(c, 383, 268, 18, 26, 3); c.fillStyle = '#33302e'; c.fill();
  rr(c, 383, 286, 18, 6, 2); c.fillStyle = '#c22f4a'; c.fill();
  // lamp posts — difference 7: the left lamp lit or dark
  lampPost(c, 158, 428, 1.0, v === 0);
  lampPost(c, 448, 428, 1.0, true);
  // child with sled — difference 8: the sled's colour
  person(c, 282, 388, 0.85, '#c98a5e', '#4a7fc9', 'bobble', { hatCol: '#f4a261', scarf: '#fdf6e3' });
  const sledCol = v === 0 ? '#c22f4a' : '#2a9d8f';
  rr(c, 306, 416, 58, 9, 4); c.fillStyle = sledCol; c.fill();
  line(c, 310, 432, 368, 432, '#8a97a5', 4);
  line(c, 316, 425, 316, 432, '#8a97a5', 4); line(c, 356, 425, 356, 432, '#8a97a5', 4);
  c.beginPath(); c.arc(368, 426, 8, Math.PI * 0.5, Math.PI * 1.6); c.strokeStyle = '#8a97a5'; c.lineWidth = 4; c.stroke();
  line(c, 306, 420, 292, 404, '#6d4c2f', 2.5);
  // falling snow, seeded — difference 9: a big snowflake by the moon
  const sr = rng(2024);
  c.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 130; i++) circ(c, sr() * W, sr() * H, 1 + sr() * 2.2, 'rgba(255,255,255,.85)');
  if (v === 0) {
    const bx = 140, by = 96;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(c, bx, by, bx + Math.cos(a) * 17, by + Math.sin(a) * 17, '#ffffff', 3);
      line(c, bx + Math.cos(a) * 11, by + Math.sin(a) * 11,
           bx + Math.cos(a + 0.7) * 16, by + Math.sin(a + 0.7) * 16, '#ffffff', 2.2);
      line(c, bx + Math.cos(a) * 11, by + Math.sin(a) * 11,
           bx + Math.cos(a - 0.7) * 16, by + Math.sin(a - 0.7) * 16, '#ffffff', 2.2);
    }
    circ(c, bx, by, 3.6, '#ffffff');
  }
  stringLights(c, 30, 214, 214, 196, 34, 10);
  stringLights(c, 392, 196, 574, 214, 34, 10);
}

const SCENES_B = [
  {
    id: 'harbor', title: 'The Sky Harbor', place: 'balloons at dawn',
    draw: drawHarbor,
    diffs: [
      { x: 168, y: 96, r: 40, story: 'The great balloon lowered its golden flag.' },
      { x: 462, y: 112, r: 44, story: 'The small balloon changed from teal to violet.' },
      { x: 112, y: 240, r: 42, story: 'The lighthouse lamp went dark.' },
      { x: 528, y: 218, r: 42, story: 'Chimney smoke hearts turned to plain puffs.' },
      { x: 496, y: 336, r: 46, story: 'The cottage window boxes lost their flowers.' },
      { x: 322, y: 316, r: 42, story: 'The bridge walker folded her yellow umbrella.' },
      { x: 238, y: 412, r: 42, story: 'The SKY PORT sign swung to point the other way.' },
      { x: 338, y: 429, r: 36, story: 'The star stencilled on the crate faded away.' },
      { x: 372, y: 96, r: 42, story: 'The dawn kite drifted out of the sky.' },
      { x: 196, y: 222, r: 38, story: 'The harbor cat hopped out of the balloon basket.' },
    ],
  },
  {
    id: 'market', title: 'The Winter Night Market', place: 'cocoa, toys and snow',
    draw: drawMarket,
    diffs: [
      { x: 300, y: 74, r: 40, story: 'The top ferris cabin changed from red to teal.' },
      { x: 92, y: 286, r: 36, story: 'The cocoa steam heart melted into puffs.' },
      { x: 99, y: 300, r: 40, story: 'The cocoa seller swapped her red bobble hat for teal.' },
      { x: 472, y: 314, r: 40, story: 'The teddy bear lost its red bow.' },
      { x: 501, y: 330, r: 42, story: 'The toy seller stopped waving.' },
      { x: 214, y: 254, r: 38, story: 'The pine\u2019s golden star became a red bauble.' },
      { x: 392, y: 326, r: 40, story: 'The snowman\u2019s carrot nose flipped direction.' },
      { x: 158, y: 344, r: 42, story: 'The left market lamp went dark.' },
      { x: 335, y: 420, r: 42, story: 'The child\u2019s sled changed from red to teal.' },
      { x: 140, y: 96, r: 38, story: 'The great snowflake by the moon melted away.' },
    ],
  },
];

const SCENES = [...SCENES_A, ...SCENES_B];
