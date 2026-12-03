import * as T from 'three';

// One repeating 3 m board sample for clapboards and decking. The last row
// is white so metal, glazing frames and plain painted trim share this draw.
export function paintedBoards() {
  const w = 256,
    h = 128,
    data = new Uint8Array(w * h * 4);
  let seed = 127;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const a = (2 * Math.PI * x) / w,
        plank = Math.floor(y / 16),
        v = y % 16;
      const lines = Math.sin(y * 2.7 + 0.66 * Math.sin(a * 2 + plank) + 0.28 * Math.sin(a * 9));
      const grain = (seed >>> 28) + 8 * lines + 7 * Math.cos(plank * 17.4) + 4 * Math.sin(a * 4 + plank);
      let value = v === 0 ? 119 : v === 1 ? 184 : v === 15 ? 248 : 221 + grain;
      if ((x + plank * 47) % 128 === 0) value *= 0.74;
      if (y >= 126) value = 255;
      data.set([value, value, value, 255], 4 * (x + y * w));
    }
  const map = new T.DataTexture(data, w, h);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return new T.MeshLambertMaterial({ vertexColors: true, map });
}
