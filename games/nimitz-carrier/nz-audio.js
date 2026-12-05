// USS Nimitz (CVN-68) – Procedural Web Audio Synthesizer (Jet, Steam Catapult & Mk 15 Phalanx CIWS)

export function createNimitzAudio() {
  let ctx = null;
  let masterGain = null;
  let jetGain = null;
  let jetFilter = null;
  let steamGain = null;
  let noiseBuf = null;

  // Phalanx CIWS continuous synth nodes
  let ciwsBuzzGain = null;
  let ciwsNoiseGain = null;
  let ciwsBuzzOsc = null;
  let ciwsSubOsc = null;
  let ciwsMotorGain = null;
  let ciwsMotorOsc = null;

  let enabled = false;

  function init() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    // Filtered white noise buffer for jet exhaust, steam hiss, gunfire & explosions
    const bufSize = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    // F110 Jet Roar Channel
    const jetSrc = ctx.createBufferSource();
    jetSrc.buffer = noiseBuf;
    jetSrc.loop = true;
    jetFilter = ctx.createBiquadFilter();
    jetFilter.type = 'lowpass';
    jetFilter.frequency.value = 420;
    jetGain = ctx.createGain();
    jetGain.gain.value = 0.08;
    jetSrc.connect(jetFilter);
    jetFilter.connect(jetGain);
    jetGain.connect(masterGain);
    jetSrc.start();

    // C-13 Steam Hiss Channel
    const steamSrc = ctx.createBufferSource();
    steamSrc.buffer = noiseBuf;
    steamSrc.loop = true;
    const steamFilter = ctx.createBiquadFilter();
    steamFilter.type = 'bandpass';
    steamFilter.frequency.value = 1850;
    steamFilter.Q.value = 0.8;
    steamGain = ctx.createGain();
    steamGain.gain.value = 0.0;
    steamSrc.connect(steamFilter);
    steamFilter.connect(steamGain);
    steamGain.connect(masterGain);
    steamSrc.start();

    // Phalanx CIWS "BRRRRRRT" (~75 Hz M61A1 Vulcan 4,500 rpm saw/pulse + muzzle crack noise)
    ciwsBuzzOsc = ctx.createOscillator();
    ciwsBuzzOsc.type = 'sawtooth';
    ciwsBuzzOsc.frequency.value = 75;

    ciwsSubOsc = ctx.createOscillator();
    ciwsSubOsc.type = 'square';
    ciwsSubOsc.frequency.value = 37.5;

    const buzzFilter = ctx.createBiquadFilter();
    buzzFilter.type = 'bandpass';
    buzzFilter.frequency.value = 260;
    buzzFilter.Q.value = 1.4;

    ciwsBuzzGain = ctx.createGain();
    ciwsBuzzGain.gain.value = 0.0;

    ciwsBuzzOsc.connect(buzzFilter);
    ciwsSubOsc.connect(buzzFilter);
    buzzFilter.connect(ciwsBuzzGain);
    ciwsBuzzGain.connect(masterGain);
    ciwsBuzzOsc.start();
    ciwsSubOsc.start();

    // High-energy gunfire crackle layer modulated by ~75 Hz LFO
    const gunNoiseSrc = ctx.createBufferSource();
    gunNoiseSrc.buffer = noiseBuf;
    gunNoiseSrc.loop = true;
    const gunFilter = ctx.createBiquadFilter();
    gunFilter.type = 'bandpass';
    gunFilter.frequency.value = 920;
    gunFilter.Q.value = 0.7;

    ciwsNoiseGain = ctx.createGain();
    ciwsNoiseGain.gain.value = 0.0;

    gunNoiseSrc.connect(gunFilter);
    gunFilter.connect(ciwsNoiseGain);
    ciwsNoiseGain.connect(masterGain);
    gunNoiseSrc.start();

    // Vulcan electric barrel drive spin-up / spin-down whine
    ciwsMotorOsc = ctx.createOscillator();
    ciwsMotorOsc.type = 'triangle';
    ciwsMotorOsc.frequency.value = 180;
    ciwsMotorGain = ctx.createGain();
    ciwsMotorGain.gain.value = 0.0;
    ciwsMotorOsc.connect(ciwsMotorGain);
    ciwsMotorGain.connect(masterGain);
    ciwsMotorOsc.start();
  }

  function toggle() {
    if (!ctx) init();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume();
    enabled = !enabled;
    masterGain.gain.setTargetAtTime(enabled ? 0.28 : 0.0, ctx.currentTime, 0.06);
    return enabled;
  }

  function update(throttle = 0.2, afterburner = 0, steamIntensity = 0) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const jetVol = 0.05 + throttle * 0.22 + afterburner * 0.38;
    const jetFreq = 260 + throttle * 450 + afterburner * 720;
    jetGain.gain.setTargetAtTime(jetVol, now, 0.08);
    jetFilter.frequency.setTargetAtTime(jetFreq, now, 0.08);
    steamGain.gain.setTargetAtTime(steamIntensity * 0.22, now, 0.08);
  }

  /**
   * Updates continuous Phalanx M61A1 Vulcan BRRRRRRT & barrel motor whine.
   * @param {boolean} firing - True while actively firing rounds
   * @param {number} spinNorm - Normalized barrel rotation speed (0..1)
   * @param {boolean} mutedAmbient - True in CIWS mode to keep jet/steam low
   */
  function updateCiws(firing, spinNorm = 0, mutedAmbient = true) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    if (mutedAmbient) {
      jetGain.gain.setTargetAtTime(0.035, now, 0.12);
      jetFilter.frequency.setTargetAtTime(220, now, 0.12);
      steamGain.gain.setTargetAtTime(0.0, now, 0.1);
    }
    const fireLevel = firing ? 1.0 : 0.0;
    // Slight pitch jitter gives organic rotary-cannon texture
    const baseHz = 73 + spinNorm * 4 + (firing ? (Math.random() - 0.5) * 3.5 : 0);
    ciwsBuzzOsc.frequency.setTargetAtTime(baseHz, now, 0.02);
    ciwsSubOsc.frequency.setTargetAtTime(baseHz * 0.5, now, 0.02);
    ciwsBuzzGain.gain.setTargetAtTime(fireLevel * 0.55, now, firing ? 0.015 : 0.05);
    ciwsNoiseGain.gain.setTargetAtTime(fireLevel * 0.42, now, firing ? 0.015 : 0.06);

    // Barrel spin-up / spin-down electric whine
    const motorFreq = 160 + spinNorm * 520;
    const motorVol = spinNorm > 0.04 ? (firing ? 0.045 : spinNorm * 0.09) : 0.0;
    ciwsMotorOsc.frequency.setTargetAtTime(motorFreq, now, 0.04);
    ciwsMotorGain.gain.setTargetAtTime(motorVol, now, 0.04);
  }

  function playRadarLock() {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.setValueAtTime(1980, now + 0.065);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playExplosion(distanceM = 400) {
    if (!ctx || !enabled || !noiseBuf) return;
    const now = ctx.currentTime;
    const atten = Math.max(0.22, Math.min(1.0, 620 / Math.max(120, distanceM)));

    // Sub-bass punch
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.42);
    subG.gain.setValueAtTime(0.55 * atten, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    sub.connect(subG);
    subG.connect(masterGain);
    sub.start(now);
    sub.stop(now + 0.58);

    // Crackle & blast roar
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(950, now);
    flt.frequency.exponentialRampToValueAtTime(140, now + 0.65);
    const nG = ctx.createGain();
    nG.gain.setValueAtTime(0.5 * atten, now);
    nG.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    src.connect(flt);
    flt.connect(nG);
    nG.connect(masterGain);
    src.start(now);
    src.stop(now + 0.75);
  }

  function playShipHit() {
    if (!ctx || !enabled) return;
    playExplosion(120);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(320, now + 0.16);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  return {
    toggle,
    isEnabled: () => enabled,
    update,
    updateCiws,
    playRadarLock,
    playExplosion,
    playShipHit
  };
}

