const weak = n => Number.isFinite(n) && n > 0 && n <= 4;
export function modelQuality(hardware = {}) {
  const low = weak(hardware.hardwareConcurrency) || weak(hardware.deviceMemory);
  return { low, radial: low ? 32 : 56, shadowSize: low ? 1024 : 2048, pixelRatio: low ? 1.25 : 2, sceneScale: low ? .90 : 1 };
}
export const quality = modelQuality(globalThis.navigator);
