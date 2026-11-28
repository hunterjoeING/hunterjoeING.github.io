export function weakHardware(hardware) {
  const low = n => Number.isFinite(n) && n > 0 && n <= 4;
  return low(hardware.hardwareConcurrency) || low(hardware.deviceMemory);
}

export function grassEnabled(preference, lowQuality) { return preference ?? !lowQuality; }

// Two consecutive complete one-second windows. Visibility changes discard
// incomplete windows and the first interval (which includes background time).
export function createFrameMeter() {
  let elapsed = 0, frames = 0, slow = 0, skip = false;
  return {
    reset() { elapsed = frames = slow = 0; skip = true; },
    sample(dt) {
      if (skip) { skip = false; return false; }
      elapsed += dt;
      frames++;
      if (elapsed < 1) return false;
      slow = frames / elapsed < 40 ? slow + 1 : 0;
      elapsed = frames = 0;
      return slow >= 2;
    }
  };
}
