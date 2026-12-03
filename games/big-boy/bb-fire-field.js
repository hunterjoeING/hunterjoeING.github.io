// Seamless three-dimensional octave field. Bake fine eddies into the tile:
// each trilinear lookup also interpolates two independent warp coordinates.
import { Data3DTexture, LinearFilter, RepeatWrapping } from 'three';
let tile;
export function combustionNoise() {
  if (tile) return tile;
  const n = 64, pixels = new Uint8Array(n ** 3 * 4);
  let seed = 4014;
  const lattice = Uint8Array.from({ length: 32 ** 3 }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed >>> 24;
  });
  const fade = u => u * u * (3 - 2 * u);
  function octave(x, y, z, period, offset) {
    x *= period / n; y *= period / n; z *= period / n;
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
    const a = fade(x - i), b = fade(y - j), c = fade(z - k), mask = period - 1;
    let v = 0;
    for (let dz = 0; dz < 2; dz++) for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const index = ((i + dx) & mask) + 32 * ((j + dy) & mask) + 1024 * ((k + dz) & mask);
      v += lattice[(index + offset) & 32767] * (dx ? a : 1 - a) * (dy ? b : 1 - b) * (dz ? c : 1 - c);
    }
    return v;
  }
  for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
    pixels[i] = .52 * octave(x,y,z,4,0) + .27 * octave(x,y,z,8,293) +
      .14 * octave(x,y,z,16,1347) + .07 * octave(x,y,z,32,815);
    pixels[i+1] = octave(x,y,z,4,807);
    pixels[i+2] = octave(x,y,z,4,4932);
    pixels[i+3] = octave(x,y,z,16,7273);
  }
  tile = new Data3DTexture(pixels,n,n,n);
  tile.wrapS = tile.wrapT = tile.wrapR = RepeatWrapping;
  tile.minFilter = tile.magFilter = LinearFilter;
  tile.needsUpdate = true;
  return tile;
}
