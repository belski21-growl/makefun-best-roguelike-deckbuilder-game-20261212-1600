/* ROOTBOUND audio: locally synthesized WebAudio SFX + generative music.
   No audio files, no network. Starts on first user gesture. The music is a
   slow botanical-fantasy loop: warm pad chords, harp-like pluck melody,
   soft bass, water droplets and spore chimes. Menu/map stays calm, combat
   adds pulse and arpeggio, the boss turns minor and urgent. */
'use strict';
const GameAudio = (() => {
  let ctx = null, master = null, musicGain = null, muted = false;
  let mode = 'menu', scheduler = null, nextBarTime = 0, barCount = 0;
  let melodyStep = 3;
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);
  /* Chord voicings as midi notes. Calm: Dm9 - Bbmaj7 - Fmaj7 - A7sus.
     Boss: Dm - Bb - Gm - A, darker and lower. */
  const PROGRESSIONS = {
    calm: [[50, 57, 60, 64], [46, 53, 57, 62], [53, 57, 60, 64], [45, 52, 55, 62]],
    boss: [[50, 53, 57, 60], [46, 50, 53, 57], [43, 50, 53, 58], [45, 49, 52, 57]],
  };
  const SCALE = [62, 64, 65, 69, 72, 74, 76, 79]; // D dorian-ish pluck range
  const TEMPO = { menu: 66, map: 72, combat: 86, boss: 98 };

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
      musicGain = ctx.createGain(); musicGain.gain.value = 0.62;
      const verb = ctx.createConvolver();
      verb.buffer = impulse(2.4, 2.6);
      const verbGain = ctx.createGain(); verbGain.gain.value = 0.34;
      musicGain.connect(master);
      musicGain.connect(verb); verb.connect(verbGain); verbGain.connect(master);
      nextBarTime = ctx.currentTime + 0.12;
      scheduler = setInterval(schedule, 180);
      return true;
    } catch (e) { return false; }
  }
  function impulse(dur, decay) {
    const rate = ctx.sampleRate, len = Math.floor(rate * dur);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++)
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }
  function tone(freq, dur, type, vol, slideTo, delay, dest) {
    if (!ctx) return;
    const t = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
    g.gain.setValueAtTime(vol || 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(dest || master); osc.start(t); osc.stop(t + dur + 0.02);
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

  /* ----- generative music ----- */
  function padChord(notes, t, barDur) {
    notes.forEach((m, i) => {
      [-4, 4].forEach(detune => {
        const osc = ctx.createOscillator();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = midi(m); osc.detune.value = detune;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.frequency.value = mode === 'boss' ? 720 : 980;
        const g = ctx.createGain();
        const peak = (i === 0 ? 0.075 : 0.042);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + barDur * 0.32);
        g.gain.setValueAtTime(peak, t + barDur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0001, t + barDur * 1.08);
        osc.connect(filter); filter.connect(g); g.connect(musicGain);
        osc.start(t); osc.stop(t + barDur * 1.12);
      });
    });
  }
  function pluck(m, t, vol) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = 'triangle'; osc.frequency.value = midi(m);
    const harm = ctx.createOscillator(), hg = ctx.createGain();
    harm.type = 'sine'; harm.frequency.value = midi(m) * 2;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    hg.gain.setValueAtTime(vol * 0.32, t);
    hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(g); harm.connect(hg);
    g.connect(musicGain); hg.connect(musicGain);
    osc.start(t); osc.stop(t + 1.6);
    harm.start(t); harm.stop(t + 0.6);
  }
  function bassNote(m, t, dur, vol) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = midi(m - 12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(musicGain);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  function droplet(t) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    const f = 900 + Math.random() * 700;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 0.42, t + 0.16);
    g.gain.setValueAtTime(0.045, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    osc.connect(g); g.connect(musicGain);
    osc.start(t); osc.stop(t + 0.34);
  }
  function scheduleBar(t) {
    const tempo = TEMPO[mode] || 72;
    const beat = 60 / tempo, barDur = beat * 4;
    const prog = PROGRESSIONS[mode === 'boss' ? 'boss' : 'calm'];
    const chord = prog[barCount % prog.length];
    padChord(chord, t, barDur);
    bassNote(chord[0], t, beat * 1.8, 0.11);
    if (mode === 'combat' || mode === 'boss') {
      bassNote(chord[0], t + beat * 2, beat * 0.9, 0.085);
      bassNote(chord[0] + 7, t + beat * 3, beat * 0.8, 0.06);
    }
    /* Harp melody: gentle random walk on the scale, rests included. */
    const density = mode === 'menu' || mode === 'map' ? 0.42
      : mode === 'boss' ? 0.66 : 0.58;
    for (let step = 0; step < 8; step++) {
      if (Math.random() > density) continue;
      melodyStep += [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
      melodyStep = Math.max(0, Math.min(SCALE.length - 1, melodyStep));
      pluck(SCALE[melodyStep], t + step * beat * 0.5 + (Math.random() * 0.02),
        mode === 'boss' ? 0.085 : 0.075);
    }
    /* Combat arpeggio: quiet chord tones between the melody. */
    if (mode === 'combat' || mode === 'boss') {
      for (let step = 0; step < 8; step += 2) {
        const note = chord[1 + (step / 2) % (chord.length - 1)] + 12;
        pluck(note, t + step * beat * 0.5 + beat * 0.25, 0.032);
      }
    }
    if (Math.random() < 0.55) droplet(t + Math.random() * barDur);
    if (Math.random() < 0.3)
      pluck(SCALE[SCALE.length - 1] + 12, t + Math.random() * barDur, 0.028);
    barCount++;
    return barDur;
  }
  function schedule() {
    if (!ctx || muted) { if (ctx) nextBarTime = Math.max(nextBarTime, ctx.currentTime + 0.1); return; }
    while (nextBarTime < ctx.currentTime + 0.55) {
      nextBarTime += scheduleBar(nextBarTime);
    }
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
    setMode(next) { if (TEMPO[next]) mode = next; },
    toggleMute() {
      muted = !muted;
      if (master) master.gain.value = muted ? 0 : 0.5;
      if (!muted) ensure();
      return muted;
    },
    state() {
      return { ctxState: ctx ? ctx.state : 'none', mode, muted,
        musicOn: !!scheduler && !muted, barsScheduled: barCount };
    },
    get muted() { return muted; },
  };
})();
