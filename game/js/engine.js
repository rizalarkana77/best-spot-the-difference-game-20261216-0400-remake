'use strict';
/* The Double Print — engine.
   Two prints of the same place, ten story differences each, four pairs.
   The lens mirrors onto both prints at once (solid where you point,
   dashed on its twin) so your eye never has to jump. Found differences
   ring green with a check on BOTH prints, the counter and pips track
   what still hides, streaks pay bonus points, a miss costs 5 seconds,
   hints ring gold, Zen mode drops the clock, and every find writes a
   line in the story journal. Keyboard lens, pause, pace settings,
   best scores, confetti, synth sound, reduced-motion respect, and a
   shareable link state (?scene=&found=&hint=&lensx=&lensy=&zen=)
   round it out. Everything runs offline from static files. */
(() => {
  const $ = (id) => document.getElementById(id);
  const canvasA = $('canvasA'), canvasB = $('canvasB');
  const ctxA = canvasA.getContext('2d'), ctxB = canvasB.getContext('2d');
  const confetti = $('confetti'), ctxC = confetti.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PACES = {
    relaxed: { seconds: 300, pad: 26, label: 'Relaxed' },
    classic: { seconds: 180, pad: 16, label: 'Classic' },
    expert:  { seconds: 105, pad: 8,  label: 'Expert' },
  };

  const state = {
    scene: 0, found: new Set(), hintIdx: -1, hintsLeft: 3,
    score: 0, streak: 0, bestStreak: 0, clicks: 0, hits: 0,
    seconds: PACES.classic.seconds, zen: false, paused: false,
    over: false, pace: 'classic',
    lens: { x: 300, y: 225, on: false, side: 0 },
    missMark: null, pulse: null, toastTimer: 0,
  };
  const doneScenes = new Set(JSON.parse(localStorage.getItem('double-print-done') || '[]'));
  let best = JSON.parse(localStorage.getItem('double-print-best') || '{}');

  /* ---------- shareable link state (also drives the screenshots) ---------- */
  const params = new URLSearchParams(location.search);
  function applyParams() {
    const scene = parseInt(params.get('scene') || '0', 10);
    if (scene >= 0 && scene < SCENES.length) state.scene = scene;
    if (params.get('pace') && PACES[params.get('pace')]) state.pace = params.get('pace');
    state.seconds = PACES[state.pace].seconds;
    if (params.get('time')) state.seconds = Math.max(0, parseInt(params.get('time'), 10) || state.seconds);
    if (params.get('zen') === '1') state.zen = true;
    if (params.get('score')) state.score = parseInt(params.get('score'), 10) || 0;
    if (params.get('streak')) { state.streak = parseInt(params.get('streak'), 10) || 0; state.bestStreak = state.streak; }
    if (params.get('found')) {
      for (const part of params.get('found').split(',')) {
        const i = parseInt(part, 10);
        if (i >= 0 && i < 10) state.found.add(i);
      }
      state.hits = state.found.size; state.clicks = state.found.size;
    }
    if (params.get('hint') !== null && params.get('hint') !== '') {
      const h = parseInt(params.get('hint'), 10);
      if (h >= 0 && h < 10 && !state.found.has(h)) { state.hintIdx = h; state.hintsLeft = 2; }
    }
    if (params.get('lensx') && params.get('lensy')) {
      state.lens.x = +params.get('lensx'); state.lens.y = +params.get('lensy');
      state.lens.on = true; state.lens.side = params.get('side') === '1' ? 1 : 0;
    }
    $('difficulty').value = state.pace;
  }
  function shareUrl() {
    const p = new URLSearchParams();
    p.set('scene', state.scene);
    if (state.found.size) p.set('found', [...state.found].sort((a, b) => a - b).join(','));
    if (state.zen) p.set('zen', '1');
    history.replaceState(null, '', `${location.pathname}?${p}`);
  }

  /* ---------- drawing ---------- */
  function drawPrint(c, variant, side) {
    const scene = SCENES[state.scene];
    scene.draw(c, variant);
    // vignette so the print feels printed, not pasted
    const vg = c.createRadialGradient(300, 225, 240, 300, 225, 430);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,18,8,.20)');
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    // hint ring: gold, dashed, double
    if (state.hintIdx >= 0 && !state.found.has(state.hintIdx)) {
      const d = scene.diffs[state.hintIdx];
      c.save(); c.setLineDash([9, 7]);
      c.beginPath(); c.arc(d.x, d.y, d.r + 12, 0, 7);
      c.strokeStyle = '#f5c95c'; c.lineWidth = 5; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, d.r + 22, 0, 7);
      c.strokeStyle = 'rgba(245,201,92,.65)'; c.lineWidth = 3; c.stroke();
      c.restore();
      star(c, d.x, d.y - d.r - 30, 11, '#f5c95c');
    }
    // found rings: green with a check badge, on both prints
    for (const i of state.found) {
      const d = scene.diffs[i];
      c.beginPath(); c.arc(d.x, d.y, d.r + 6, 0, 7);
      c.strokeStyle = 'rgba(20,90,50,.55)'; c.lineWidth = 9; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, d.r + 6, 0, 7);
      c.strokeStyle = '#2e9e5b'; c.lineWidth = 5; c.stroke();
      const bx = d.x + (d.r + 6) * 0.72, by = d.y - (d.r + 6) * 0.72;
      circ(c, bx, by, 13, '#2e9e5b');
      c.beginPath(); c.arc(bx, by, 13, 0, 7); c.strokeStyle = '#eafff2'; c.lineWidth = 3; c.stroke();
      line(c, bx - 6, by, bx - 2, by + 5, '#ffffff', 3.5);
      line(c, bx - 2, by + 5, bx + 7, by - 5, '#ffffff', 3.5);
    }
    // fresh-find pulse
    if (state.pulse && !reduced) {
      const t = (performance.now() - state.pulse.t0) / 650;
      if (t < 1) {
        const d = scene.diffs[state.pulse.idx];
        c.beginPath(); c.arc(d.x, d.y, (d.r + 8) * (1 + t * 0.9), 0, 7);
        c.strokeStyle = `rgba(46,158,91,${0.75 * (1 - t)})`; c.lineWidth = 6; c.stroke();
      } else state.pulse = null;
    }
    // miss X
    if (state.missMark && state.missMark.side === side) {
      const { x, y } = state.missMark, s = 15;
      line(c, x - s, y - s, x + s, y + s, '#e23b3b', 6);
      line(c, x + s, y - s, x - s, y + s, '#e23b3b', 6);
      c.beginPath(); c.arc(x, y, 24, 0, 7); c.strokeStyle = 'rgba(226,59,59,.7)'; c.lineWidth = 4; c.stroke();
    }
    // mirrored lens: solid on the pointed print, dashed on its twin
    if (state.lens.on && !state.over) {
      const { x, y } = state.lens, active = state.lens.side === side;
      c.save();
      if (!active) c.setLineDash([7, 6]);
      c.beginPath(); c.arc(x, y, 30, 0, 7);
      c.strokeStyle = active ? '#ffffff' : 'rgba(255,255,255,.75)';
      c.lineWidth = active ? 4 : 3; c.stroke();
      c.beginPath(); c.arc(x, y, 34, 0, 7);
      c.strokeStyle = active ? 'rgba(43,33,24,.85)' : 'rgba(43,33,24,.5)';
      c.lineWidth = 2; c.stroke();
      c.restore();
      line(c, x - 10, y, x + 10, y, active ? '#ffffff' : 'rgba(255,255,255,.7)', 2.5);
      line(c, x, y - 10, x, y + 10, active ? '#ffffff' : 'rgba(255,255,255,.7)', 2.5);
      circ(c, x, y, 3, active ? '#f5c95c' : 'rgba(245,201,92,.7)');
      if (active) line(c, x + 22, y + 22, x + 40, y + 40, '#ffffff', 6); // lens handle
    }
    if (state.paused) {
      c.fillStyle = 'rgba(24,16,10,.62)'; c.fillRect(0, 0, W, H);
      text(c, 'Paused', 300, 212, 44, '#f7ecd7');
      text(c, 'press P to keep looking', 300, 252, 18, '#e8d5ae', 'center', 'Georgia, serif', 'italic');
    }
  }
  function draw() { drawPrint(ctxA, 0, 0); drawPrint(ctxB, 1, 1); }

  /* ---------- HUD / journal / tabs ---------- */
  function fmtClock(s) {
    if (state.zen) return '∞';
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  function refreshHud() {
    const remain = 10 - state.found.size;
    $('score').textContent = state.score;
    $('streak').textContent = `×${state.streak}`;
    $('clock').textContent = fmtClock(state.seconds);
    $('remain').textContent = remain;
    $('spineRing').textContent = remain;
    document.querySelector('.hud-cell:nth-child(3)')
      .classList.toggle('low-time', !state.zen && state.seconds <= 20 && !state.over);
    $('pips').innerHTML = Array.from({ length: 10 }, (_, i) =>
      `<i class="${state.found.has(i) ? 'found' : ''}"></i>`).join('');
    $('hintCount').textContent = `(${state.hintsLeft})`;
    $('hintBtn').disabled = state.hintsLeft <= 0 || state.over;
    $('zenBtn').setAttribute('aria-pressed', state.zen);
    $('pauseBtn').setAttribute('aria-pressed', state.paused);
    $('pauseBtn').textContent = state.paused ? 'Resume' : 'Pause';
    const b = best[SCENES[state.scene].id];
    $('bestLine').textContent = b ? `Best on this pair: ${b} points` : '';
  }
  function refreshJournal() {
    const scene = SCENES[state.scene];
    const items = [...state.found].sort((a, b) => a - b);
    $('journal').innerHTML = items.map((i) => `<li>${scene.diffs[i].story}</li>`).join('');
    $('journalHint').textContent = items.length === 0
      ? 'Every difference you find tells a tiny story. Find one to begin.'
      : items.length === 10
        ? 'The whole story, told. Both prints agree at last.'
        : `${10 - items.length} ${10 - items.length === 1 ? 'story' : 'stories'} still hiding between the prints…`;
  }
  function refreshTabs() {
    $('sceneTabs').innerHTML = SCENES.map((s, i) =>
      `<button type="button" data-scene="${i}" class="${i === state.scene ? 'active' : ''}">
         ${i + 1}. ${s.title}${doneScenes.has(s.id) ? ' <span class="done">✓</span>' : ''}
       </button>`).join('');
    for (const btn of $('sceneTabs').querySelectorAll('button'))
      btn.addEventListener('click', () => { Sound.click(); loadScene(+btn.dataset.scene); });
    const scene = SCENES[state.scene];
    $('nameA').textContent = `${scene.title} — ${scene.place}`;
    $('nameB').textContent = 'the same, a moment later';
  }
  function toast(msg) {
    $('toast').textContent = msg;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => { $('toast').textContent = ''; }, 2600);
  }

  /* ---------- game flow ---------- */
  function loadScene(i, keepScore = false) {
    state.scene = i;
    state.found = new Set(); state.hintIdx = -1; state.hintsLeft = 3;
    state.streak = 0; state.bestStreak = 0; state.clicks = 0; state.hits = 0;
    state.seconds = PACES[state.pace].seconds;
    state.paused = false; state.over = false; state.missMark = null; state.pulse = null;
    if (!keepScore) state.score = 0;
    $('overlay').hidden = true;
    refreshTabs(); refreshHud(); refreshJournal(); draw(); shareUrl();
  }
  function mark(x, y, side) {
    if (state.over || state.paused) return;
    const scene = SCENES[state.scene];
    const pad = PACES[state.pace].pad;
    state.clicks++;
    let hit = -1, bestDist = Infinity;
    scene.diffs.forEach((d, i) => {
      if (state.found.has(i)) return;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r + pad && dist < bestDist) { hit = i; bestDist = dist; }
    });
    if (hit >= 0) {
      state.found.add(hit); state.hits++;
      state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
      const gained = 100 + (state.streak - 1) * 25;
      state.score += gained;
      if (state.hintIdx === hit) state.hintIdx = -1;
      state.pulse = { idx: hit, t0: performance.now() };
      Sound.found(state.streak);
      toast(`Found! +${gained}${state.streak > 1 ? ` · streak ×${state.streak}` : ''}`);
      if (state.found.size === 10) return finish(true);
    } else {
      state.streak = 0;
      state.missMark = { x, y, side };
      Sound.miss();
      if (!state.zen) {
        state.seconds = Math.max(0, state.seconds - 5);
        toast('Not there — minus 5 seconds.');
        if (state.seconds === 0) { refreshHud(); draw(); return finish(false); }
      } else toast('Not there. Take your time.');
      setTimeout(() => { state.missMark = null; draw(); }, 900);
    }
    refreshHud(); refreshJournal(); draw(); shareUrl();
    if (state.pulse && !reduced) {
      const step = () => { if (state.pulse) { draw(); requestAnimationFrame(step); } };
      requestAnimationFrame(step);
    }
  }
  function finish(won) {
    state.over = true;
    const scene = SCENES[state.scene];
    let bonus = 0;
    if (won) {
      bonus = state.zen ? 0 : state.seconds * 5;
      state.score += bonus;
      doneScenes.add(scene.id);
      localStorage.setItem('double-print-done', JSON.stringify([...doneScenes]));
      if (!best[scene.id] || state.score > best[scene.id]) {
        best[scene.id] = state.score;
        localStorage.setItem('double-print-best', JSON.stringify(best));
      }
      Sound.win(); launchConfetti();
    } else Sound.lose();
    const acc = state.clicks ? Math.round((state.hits / state.clicks) * 100) : 100;
    $('overlayTitle').textContent = won ? 'Both prints agree!' : 'The ink ran dry…';
    $('overlayText').textContent = won
      ? `All ten stories found in ${scene.title}.`
      : `${10 - state.found.size} differences were still hiding in ${scene.title}.`;
    $('overlayStats').innerHTML = [
      ['Score', state.score], ['Found', `${state.found.size}/10`],
      ['Best streak', `×${state.bestStreak}`], ['Accuracy', `${acc}%`],
      ...(won && bonus ? [['Time bonus', `+${bonus}`]] : []),
    ].map(([l, v2]) => `<div><label>${l}</label><strong>${v2}</strong></div>`).join('');
    $('overlayNext').textContent = state.scene < SCENES.length - 1 ? 'Next print pair →' : 'Back to the first pair ↺';
    $('overlay').hidden = false;
    refreshHud(); refreshJournal(); refreshTabs(); draw();
  }
  function useHint() {
    if (state.over || state.paused || state.hintsLeft <= 0) return;
    const left = SCENES[state.scene].diffs
      .map((_, i) => i).filter((i) => !state.found.has(i));
    if (!left.length) return;
    state.hintIdx = left[Math.floor(Math.random() * left.length)];
    state.hintsLeft--;
    state.score = Math.max(0, state.score - 40);
    Sound.hint(); toast('A gold ring marks the neighbourhood (−40).');
    refreshHud(); draw();
  }

  /* ---------- confetti ---------- */
  let confettiParts = [], confettiRunning = false;
  function launchConfetti() {
    if (reduced) return;
    const stage = $('stage');
    confetti.width = stage.clientWidth; confetti.height = stage.clientHeight;
    const cols = ['#f5c95c', '#2e9e5b', '#ef6f9c', '#4a7fc9', '#f4a261', '#fdf6e3'];
    confettiParts = Array.from({ length: 170 }, () => ({
      x: Math.random() * confetti.width, y: -20 - Math.random() * confetti.height * 0.5,
      vx: (Math.random() - 0.5) * 2.4, vy: 2 + Math.random() * 3.4,
      w: 6 + Math.random() * 7, h: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.24,
      col: cols[Math.floor(Math.random() * cols.length)],
    }));
    if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(confettiStep); }
  }
  function confettiStep() {
    ctxC.clearRect(0, 0, confetti.width, confetti.height);
    confettiParts = confettiParts.filter((p) => p.y < confetti.height + 30);
    for (const p of confettiParts) {
      p.x += p.vx + Math.sin(p.y / 34) * 0.9; p.y += p.vy; p.rot += p.vr;
      ctxC.save(); ctxC.translate(p.x, p.y); ctxC.rotate(p.rot);
      ctxC.fillStyle = p.col; ctxC.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctxC.restore();
    }
    if (confettiParts.length) requestAnimationFrame(confettiStep);
    else { confettiRunning = false; ctxC.clearRect(0, 0, confetti.width, confetti.height); }
  }

  /* ---------- input ---------- */
  function toPrint(e, canvas) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (W / r.width),
      y: (e.clientY - r.top) * (H / r.height),
    };
  }
  for (const [canvas, side] of [[canvasA, 0], [canvasB, 1]]) {
    canvas.addEventListener('mousemove', (e) => {
      const p = toPrint(e, canvas);
      state.lens = { x: p.x, y: p.y, on: true, side };
      draw();
    });
    canvas.addEventListener('mouseleave', () => { state.lens.on = false; draw(); });
    canvas.addEventListener('click', (e) => {
      const p = toPrint(e, canvas);
      state.lens = { x: p.x, y: p.y, on: true, side };
      mark(p.x, p.y, side);
    });
    canvas.addEventListener('focus', () => { state.lens.on = true; state.lens.side = side; draw(); });
  }
  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    const step = e.shiftKey ? 26 : 10;
    if (k.startsWith('arrow')) {
      e.preventDefault();
      state.lens.on = true;
      if (k === 'arrowleft') state.lens.x = Math.max(0, state.lens.x - step);
      if (k === 'arrowright') state.lens.x = Math.min(W, state.lens.x + step);
      if (k === 'arrowup') state.lens.y = Math.max(0, state.lens.y - step);
      if (k === 'arrowdown') state.lens.y = Math.min(H, state.lens.y + step);
      draw();
    } else if (k === 'enter' || k === ' ') {
      if (document.activeElement === canvasA || document.activeElement === canvasB) {
        e.preventDefault(); mark(state.lens.x, state.lens.y, state.lens.side);
      }
    } else if (k >= '1' && k <= '4') loadScene(+k - 1);
    else if (k === 'h') useHint();
    else if (k === 'z') toggleZen();
    else if (k === 'p') togglePause();
    else if (k === 'r') loadScene(state.scene);
    else if (k === 'm') toggleSound();
  });
  function toggleZen() {
    state.zen = !state.zen; Sound.click();
    toast(state.zen ? 'Zen mode — no clock, just looking.' : 'The clock is back.');
    refreshHud(); draw(); shareUrl();
  }
  function togglePause() {
    if (state.over) return;
    state.paused = !state.paused; Sound.click(); refreshHud(); draw();
  }
  function toggleSound() {
    const muted = Sound.toggle();
    $('soundBtn').textContent = muted ? 'Sound off' : 'Sound on';
    $('soundBtn').setAttribute('aria-pressed', !muted);
  }
  $('hintBtn').addEventListener('click', useHint);
  $('zenBtn').addEventListener('click', toggleZen);
  $('pauseBtn').addEventListener('click', togglePause);
  $('restartBtn').addEventListener('click', () => loadScene(state.scene));
  $('soundBtn').addEventListener('click', toggleSound);
  $('difficulty').addEventListener('change', (e) => {
    state.pace = e.target.value; loadScene(state.scene);
  });
  $('overlayNext').addEventListener('click', () =>
    loadScene((state.scene + 1) % SCENES.length));
  $('overlayAgain').addEventListener('click', () => loadScene(state.scene));

  /* ---------- clock ---------- */
  setInterval(() => {
    if (state.over || state.paused || state.zen) return;
    if (params.get('time')) return; // screenshot / shared-link freeze
    state.seconds = Math.max(0, state.seconds - 1);
    if (state.seconds <= 10 && state.seconds > 0) Sound.tick();
    refreshHud();
    if (state.seconds === 0) finish(false);
  }, 1000);

  /* ---------- boot ---------- */
  applyParams();
  refreshTabs(); refreshHud(); refreshJournal(); draw();
  // expose a tiny hook for the screenshot / pixel-diff harness
  window.__doublePrint = { SCENES, state, draw, loadScene };
})();
