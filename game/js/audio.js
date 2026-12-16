'use strict';
/* The Double Print — tiny WebAudio synth. No audio files: every sound is
   an oscillator with an envelope, created lazily on the first gesture so
   the page stays silent until the player touches it. */
const Sound = (() => {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type = 'sine', gain = 0.16, when = 0, slideTo = null) {
    if (muted) return;
    const ac = ensure(); if (!ac) return;
    const t = ac.currentTime + when;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  return {
    get muted() { return muted; },
    toggle() { muted = !muted; return muted; },
    /* found: a chime that climbs with the streak */
    found(streak) {
      const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
      tone(base, 0.22, 'sine', 0.18);
      tone(base * 1.5, 0.3, 'sine', 0.12, 0.07);
      tone(base * 2, 0.38, 'triangle', 0.08, 0.14);
    },
    miss() { tone(196, 0.24, 'triangle', 0.14, 0, 130); },
    hint() { tone(880, 0.16, 'sine', 0.1); tone(1174.66, 0.22, 'sine', 0.1, 0.11); },
    tick() { tone(1046.5, 0.07, 'square', 0.035); },
    win() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.42, 'triangle', 0.15, i * 0.13)); },
    lose() { [392, 329.63, 261.63].forEach((f, i) => tone(f, 0.4, 'triangle', 0.13, i * 0.18)); },
    click() { tone(740, 0.06, 'sine', 0.06); },
  };
})();
