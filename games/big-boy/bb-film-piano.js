// Original score for this film. A decaying harmonic table approximates a
// struck steel string; the second string beats a few cents above the first.
const chords = [
  [45, 52, 60],
  [41, 48, 57],
  [43, 50, 59],
  [40, 47, 56],
  [45, 52, 60],
  [41, 48, 59],
  [44, 50, 59],
  [40, 47, 56]
];
const coda = [
  [0, 45],
  [0.8, 64],
  [2, 60],
  [3.6, 59],
  [5.3, 52],
  [7, 41],
  [8.5, 57],
  [10, 55],
  [12, 52],
  [14, 40],
  [16, 47],
  [18, 56]
];
export function filmPiano(audio) {
  let bus,
    table,
    beat = -1,
    phase = '',
    lastNote = -1;
  const voices = new Set();
  function stop() {
    for (const o of voices) {
      o.onended = null;
      o.stop();
      o.disconnect();
    }
    voices.clear();
    bus?.disconnect();
    bus = null;
    beat = lastNote = -1;
    phase = '';
  }
  function strike(midi, level, length, delay = 0) {
    const c = audio.ctx,
      t = c.currentTime + delay;
    const env = c.createGain();
    env.connect(bus);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(level, t + 0.009);
    env.gain.exponentialRampToValueAtTime(level * 0.28, t + Math.min(0.19, length * 0.6));
    env.gain.exponentialRampToValueAtTime(0.0001, t + length);
    let remaining = 2;
    for (const cents of [-1.4, 1.4]) {
      const o = c.createOscillator();
      o.setPeriodicWave(table);
      o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
      o.detune.value = cents;
      o.connect(env);
      voices.add(o);
      o.onended = () => {
        voices.delete(o);
        o.disconnect();
        if (--remaining === 0) env.disconnect();
      };
      o.start(t);
      o.stop(t + length + 0.02);
    }
  }
  function tick(t) {
    if (!audio.enabled || !audio.ctx) {
      if (bus) stop();
      return;
    }
    const next = t < 25 ? 'alarm' : t >= 51 ? 'coda' : '';
    if (next !== phase) stop();
    if (!next) return;
    phase = next;
    if (!bus) {
      const ctx = audio.ctx;
      bus = ctx.createGain();
      bus.gain.value = 0.65;
      bus.connect(audio.masterGain);
      table ??= ctx.createPeriodicWave(
        new Float32Array(9),
        new Float32Array([0, 1, 0.48, 0.26, 0.12, 0.08, 0.048, 0.03, 0.016])
      );
    }
    if (next === 'alarm') {
      const n = Math.floor(0.5 * t + 0.041 * t * t);
      if (n === beat) return;
      beat = n;
      const chord = chords[Math.floor(n / 2) % chords.length],
        level = 0.025 + 0.105 * (t / 25) ** 2;
      chord.forEach((note, i) => strike(note, level / (1 + i * 0.36), Math.min(1.7, 25 - t + 0.02), 0.014 * i));
    } else {
      const cycle = Math.floor((t - 51) / 21),
        within = (t - 51) % 21;
      const i = coda.findLastIndex(([at]) => at <= within),
        key = cycle * coda.length + i;
      if (key === lastNote) return;
      lastNote = key;
      strike(coda[i][1], i % 4 === 0 ? 0.04 : 0.025, 2.7);
    }
  }
  return { tick, stop };
}
