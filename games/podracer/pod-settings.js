export const SETTINGS_KEY = 'podracer_settings';
export const QUALITY = [
  { dpr: 1, particles: 48, cloudParticles: 80, scenery: 0.4 },
  { dpr: 1.5, particles: 96, cloudParticles: 180, scenery: 0.7 },
  { dpr: 2, particles: 160, cloudParticles: 320, scenery: 1 }
];
function level(x, max) { return Number.isInteger(x) && x >= 0 && x <= max ? x : null; }
export function loadSettings(storage) {
  let v;
  try {
    v = JSON.parse(storage.getItem(SETTINGS_KEY));
  }
  catch { /* Keep defaults. */ }
  return { quality: level(v?.quality, 2), ao: level(v?.ao, 3), shadows: v?.shadows !== false,
    ghost: v?.ghost !== false, fps: v?.fps === true };
}

export function saveSettings(storage, settings) {
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }
  catch { /* Session settings still apply. */ }
}

export class GraphicsPolicy {
  constructor(settings, width, hw, aoParam, capable) {
    this.settings = settings;
    this.weak = width <= 768 && (hw.hardwareConcurrency <= 4 || hw.deviceMemory <= 4);
    this.capable = capable;
    this.forced = aoParam === '0' ? 0 : aoParam === '1' ? 2 : null;
    this.drops = 0;
    this.resetMeter();
  }

  resetMeter() { this.frames = this.seconds = this.slow = 0; this.fps = 0; }
  get quality() { return this.settings.quality ?? Math.max(0, (this.weak ? 0 : 2) - this.drops); }
  get ao() { return this.capable ? this.forced ?? this.settings.ao ?? Math.max(0, (this.weak ? 0 : 2) - this.drops) : 0; }
  frame(dt) {
    this.frames++;
    this.seconds += dt;
    if (this.seconds < 1)
      return false;
    this.fps = Math.round(this.frames / this.seconds);
    this.slow = this.frames / this.seconds < 40 ? this.slow + 1 : 0;
    this.frames = this.seconds = 0;
    const autoQuality = this.settings.quality === null && this.quality > 0;
    const autoAO = this.settings.ao === null && this.forced === null && this.ao > 0;
    if ((!autoQuality && !autoAO) || this.slow < 2 || this.drops >= 2)
      return false;
    this.slow = 0;
    const quality = this.quality, ao = this.ao;
    this.drops++;
    return quality !== this.quality || ao !== this.ao;
  }
}
