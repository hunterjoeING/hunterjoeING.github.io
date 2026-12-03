const weak = n => Number.isFinite(n) && n > 0 && n <= 4;
export function modelQuality(hardware = {}) {
  const low = weak(hardware.hardwareConcurrency) || weak(hardware.deviceMemory);
  const cores = hardware.hardwareConcurrency;
  const medium = !low && Number.isFinite(cores) && cores > 4 && cores <= 8;
  return { low, radial: low ? 32 : 56, shadowSize: low ? 768 : medium ? 1536 : 2048,
    pixelRatio: low ? 1.25 : medium ? 1.5 : 2, sceneScale: low ? .80 : medium ? .93 : 1 };
}
export const quality = modelQuality(globalThis.navigator);

export const aaModes = ['off', 'fxaa', 'ssaa'];
export const defaultAA = 'fxaa';

export function antialiasBuffer(mode, width, height, pixelRatio, profile) {
  const scale = mode === 'ssaa' ? (width <= 660 || height <= 480 ? 1.25 : 1.5) : profile.sceneScale;
  return { width: Math.round(width * pixelRatio * scale), height: Math.round(height * pixelRatio * scale) };
}
