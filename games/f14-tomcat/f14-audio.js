// Grumman F-14D Super Tomcat – Procedural WebAudio GE F110-GE-400 Turbine & Afterburner Synth
// Muted by default; activates cleanly on user toggle.

export function createF14Audio() {
  let ctx = null;
  let enabled = false;
  let masterGain = null;
  let n1Osc = null;
  let n2Osc = null;
  let turbineGain = null;
  let roarFilter = null;
  let roarGain = null;
  let abFilter = null;
  let abGain = null;

  function initGraph() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    // N1 fan whine + N2 compressor harmonic
    turbineGain = ctx.createGain();
    turbineGain.gain.value = 0.04;
    turbineGain.connect(masterGain);

    n1Osc = ctx.createOscillator();
    n1Osc.type = 'sine';
    n1Osc.frequency.value = 320;
    n1Osc.connect(turbineGain);

    n2Osc = ctx.createOscillator();
    n2Osc.type = 'triangle';
    n2Osc.frequency.value = 780;
    const n2Sub = ctx.createGain();
    n2Sub.gain.value = 0.35;
    n2Osc.connect(n2Sub);
    n2Sub.connect(turbineGain);

    // Filtered white noise for jet exhaust roar + deep afterburner crackle rumble
    const bufSize = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    roarFilter = ctx.createBiquadFilter();
    roarFilter.type = 'bandpass';
    roarFilter.frequency.value = 320;
    roarFilter.Q.value = 0.65;
    roarGain = ctx.createGain();
    roarGain.gain.value = 0.14;
    noiseSrc.connect(roarFilter);
    roarFilter.connect(roarGain);
    roarGain.connect(masterGain);

    abFilter = ctx.createBiquadFilter();
    abFilter.type = 'lowpass';
    abFilter.frequency.value = 140;
    abGain = ctx.createGain();
    abGain.gain.value = 0.0;
    noiseSrc.connect(abFilter);
    abFilter.connect(abGain);
    abGain.connect(masterGain);

    n1Osc.start();
    n2Osc.start();
    noiseSrc.start();
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (enabled) {
      initGraph();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(enabled ? 0.22 : 0.0, ctx.currentTime, 0.08);
    }
  }

  function update(telemetry) {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    if (telemetry.engineOff) {
      turbineGain.gain.setTargetAtTime(0.0, now, 0.15);
      roarGain.gain.setTargetAtTime(0.0, now, 0.15);
      abGain.gain.setTargetAtTime(0.0, now, 0.15);
      return;
    }

    const dry = telemetry.dryFraction;
    const ab = telemetry.abFraction;
    n1Osc.frequency.setTargetAtTime(190 + (telemetry.n1Pct / 100) * 520, now, 0.08);
    n2Osc.frequency.setTargetAtTime(480 + (telemetry.n2Pct / 100) * 1150, now, 0.08);
    turbineGain.gain.setTargetAtTime(0.018 + 0.032 * dry, now, 0.1);

    roarFilter.frequency.setTargetAtTime(200 + dry * 480 + ab * 340, now, 0.08);
    roarGain.gain.setTargetAtTime(0.05 + 0.22 * dry + 0.18 * ab, now, 0.1);

    abFilter.frequency.setTargetAtTime(95 + ab * 190, now, 0.08);
    abGain.gain.setTargetAtTime(ab * 0.42, now, 0.1);
  }

  return {
    setEnabled,
    isEnabled: () => enabled,
    update
  };
}
