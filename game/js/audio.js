/* ROOTBOUND audio: locally synthesized WebAudio SFX + ambient pad.
   No audio files, no network. Starts on first user gesture. */
'use strict';
const GameAudio = (() => {
  let ctx = null, master = null, muted = false, ambientOn = false;
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
      startAmbient();
      return true;
    } catch (e) { return false; }
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!ctx) return;
    const t = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
    g.gain.setValueAtTime(vol || 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(master); osc.start(t); osc.stop(t + dur + 0.02);
  }
  function noise(dur, vol, freq) {
    if (!ctx) return;
    const n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const filter = ctx.createBiquadFilter(); filter.type = 'bandpass';
    filter.frequency.value = freq || 900;
    const g = ctx.createGain(); g.gain.value = vol || 0.12;
    src.connect(filter); filter.connect(g); g.connect(master); src.start();
  }
  function startAmbient() {
    if (ambientOn || !ctx) return; ambientOn = true;
    const g = ctx.createGain(); g.gain.value = 0.035; g.connect(master);
    [110, 164.8, 220, 277.2].forEach((f, i) => {
      const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = f;
      const og = ctx.createGain(); og.gain.value = 0.5 / (i + 1);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07 + i * 0.045;
      const lg = ctx.createGain(); lg.gain.value = 0.22 / (i + 1);
      lfo.connect(lg); lg.connect(og.gain);
      osc.connect(og); og.connect(g); osc.start(); lfo.start();
    });
  }
  const SFX = {
    select: () => tone(660, 0.09, 'triangle', 0.10, 880),
    play: () => { tone(392, 0.14, 'triangle', 0.14, 587); noise(0.08, 0.05, 2400); },
    attack: () => { noise(0.16, 0.16, 700); tone(180, 0.18, 'sawtooth', 0.10, 70); },
    block: () => { tone(240, 0.16, 'square', 0.07, 180); noise(0.1, 0.06, 500); },
    plant: () => { tone(262, 0.22, 'sine', 0.15, 523); tone(523, 0.3, 'sine', 0.1, 784, 0.09); },
    grow: () => tone(523, 0.2, 'triangle', 0.11, 880),
    harvest: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, 'triangle', 0.13, null, i * 0.07)),
    enemyHit: () => { noise(0.14, 0.14, 480); tone(140, 0.2, 'sawtooth', 0.11, 60); },
    hurt: () => { tone(220, 0.26, 'sawtooth', 0.13, 110); noise(0.18, 0.1, 380); },
    poison: () => tone(880, 0.3, 'sine', 0.09, 440),
    reward: () => [659, 784, 988].forEach((f, i) => tone(f, 0.26, 'triangle', 0.12, null, i * 0.08)),
    victory: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'triangle', 0.14, null, i * 0.13)),
    defeat: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.55, 'sine', 0.14, null, i * 0.17)),
    invalid: () => tone(160, 0.16, 'square', 0.08, 130),
  };
  return {
    unlock: ensure,
    play(name) { if (ensure() && SFX[name]) SFX[name](); },
    toggleMute() {
      muted = !muted;
      if (master) master.gain.value = muted ? 0 : 0.5;
      return muted;
    },
    get muted() { return muted; },
  };
})();
