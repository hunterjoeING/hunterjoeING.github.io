// USS Nimitz (CVN-68) – Lightweight Procedural Web Audio Synthesizer (Jet, Steam Catapult & Ocean Wind)

export function createNimitzAudio() {
  let ctx = null;
  let masterGain = null;
  let jetGain = null;
  let jetFilter = null;
  let steamGain = null;
  let enabled = false;

  function init() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    // Filtered white noise buffer for jet exhaust + steam hiss
    const bufSize = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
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
  }

  function toggle() {
    if (!ctx) init();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume();
    enabled = !enabled;
    masterGain.gain.setTargetAtTime(enabled ? 0.24 : 0.0, ctx.currentTime, 0.08);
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

  return {
    toggle,
    isEnabled: () => enabled,
    update
  };
}
