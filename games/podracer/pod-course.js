export const LENGTH = 3960;
export const POD_RADIUS = 1.9;
export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export const wrap = s => ((s % LENGTH) + LENGTH) % LENGTH;
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export const SECTIONS = [
  { name: 'Offener Canyon', type: 'open', s0: 0, s1: 720, width: 19, height: 12, overhang: 0 },
  { name: 'Nadelklamm', type: 'slot', s0: 720, s1: 1320, width: 8, height: 36, overhang: 5.4 },
  { name: 'Bogen-Allee', type: 'arches', s0: 1320, s1: 1920, width: 15, height: 18, overhang: 1 },
  { name: 'Bernsteinhöhle', type: 'cave', s0: 1920, s1: 2460, width: 12, height: 24, overhang: 3 },
  { name: 'Adlersprung', type: 'jump', s0: 2460, s1: 3000, width: 16, height: 10, overhang: 0 },
  { name: 'Geteilter Tafelberg', type: 'fork', s0: 3000, s1: 3660, width: 24, height: 15, overhang: 1 },
  { name: 'Zielgerade', type: 'finish', s0: 3660, s1: LENGTH, width: 18, height: 9, overhang: 0 }
];
function sectionIndex(s) {
  for (let i = 0; i < SECTIONS.length - 1; i++)
    if (s < SECTIONS[i].s1)
      return i;
  return SECTIONS.length - 1;
}

export const sectionAt = s => SECTIONS[sectionIndex(wrap(s))];
function profile(s, key) {
  s = wrap(s);
  const i = sectionIndex(s), a = SECTIONS[i], b = SECTIONS[(i + 1) % SECTIONS.length];
  return a[key] + (b[key] - a[key]) * smooth(a.s1 - 80, a.s1, s);
}

export const halfWidth = s => profile(s, 'width');
export const wallHeight = s => profile(s, 'height');
export const overhang = s => profile(s, 'overhang');
export const caveShade = s => smooth(1910, 1970, s) * (1 - smooth(2400, 2460, s));
export const JUMP = Object.freeze({ lip: 2700, end: 2766, lift: 11, gravity: 22, minSpeed: 66 });
export const deckHeight = s => 5 * smooth(JUMP.lip - 45, JUMP.lip, s) * (1 - smooth(JUMP.end + 20, JUMP.end + 90, s));
export const inGap = s => s > JUMP.lip && s < JUMP.end;

export function sandHeight(s, u) {
  const radius = Math.abs(u), edge = halfWidth(s) + 2;
  const slope = smooth(.8, 1, radius / edge), shoulder = Math.max(0, radius - edge) / 33;
  const grit = noise(u * .15, wrap(s) * .05);
  return slope * (.58 + grit * .55) + shoulder * (13 + grit * 4);
}
export const forkShape = s => smooth(3050, 3190, s) * (1 - smooth(3480, 3610, s));
export const islandCenter = s => 3.2 * forkShape(s);
export const islandRadius = s => 8 * forkShape(s);
export function constrainLane(s, u, branch = 0) {
  const edge = halfWidth(s) - POD_RADIUS;
  const radius = islandRadius(s);
  u = clamp(u, -edge, edge);
  if (radius <= 0)
    return u;
  const mid = islandCenter(s);
  return (branch || (u > mid ? 1 : -1)) > 0
    ? Math.max(mid + radius + POD_RADIUS, u) : Math.min(mid - radius - POD_RADIUS, u);
}
// The reserved ribbon divides before the first rock and rejoins after the island.
export function racingLine(s, side = -1) {
  s = wrap(s);
  const split = smooth(2920, 3110, s) * (1 - smooth(3560, 3710, s));
  const bend = Math.sin(s * Math.PI * 12 / LENGTH) * (halfWidth(s) * 0.21);
  return bend * (1 - split) + (side > 0 ? 17 : -13.5) * split;
}

export function elevation(s) {
  const a = wrap(s) * 2 * Math.PI / LENGTH;
  return 13 * Math.sin(3 * a) + 5 * Math.cos(7 * a) + 3.5 * Math.sin(10 * a);
}

export function random01(n) {
  let x = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

export function fbm(x, z, seed) {
  return (noise(x, z, seed) + .5 * noise(x * 2.05, z * 2.05, seed + 71) +
    .25 * noise(x * 4.17, z * 4.17, seed + 137)) / 1.75;
}
// Seeded, smooth value noise in world metres. Independent of mesh chunk boundaries.
export function noise(x, z, seed = 13) {
  const a = Math.floor(x), b = Math.floor(z), t = smooth(0, 1, x - a), u = smooth(0, 1, z - b);
  const k = Math.imul(a, 374761393) + Math.imul(b, 668265263) + seed;
  const p = random01(k), q = random01(k + 374761393);
  const r = random01(k + 668265263), v = random01(k + 1043026656);
  return (p + (q - p) * t) * (1 - u) + (r + (v - r) * t) * u;
}
