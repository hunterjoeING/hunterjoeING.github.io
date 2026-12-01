import type { VehicleSpec } from '../types';
import { showroomProfile, type ShowroomPoint } from './ShowroomGeometry';
import type { ShowroomFace } from './ShowroomRaster';
import type { ShowroomFinish } from './ShowroomShade';

/*
 * The 2025 Model Y (Juniper) as one implicit body. Side, plan and section
 * curves describe the paint surface; rays from a spine with two end caps sample
 * it into a quad grid; analytic regions then cut that grid into glass, lamps,
 * trim and shut lines, so every edge follows the shape at any resolution.
 * Coordinates are [x across, height, z along] in metres, +z toward the nose.
 */

type P = [number, number, number];
type RGB = [number, number, number];
type Field = (p: P) => number;

/** Monotone cubic through sorted knots; flat outside them. */
function curve(knots: readonly (readonly [number, number])[]) {
  const n = knots.length, xs = knots.map(k => k[0]), ys = knots.map(k => k[1]);
  const d = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i]));
  const m = xs.map((_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2]
    : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] > x) hi = mid; else lo = mid; }
    const h = xs[hi] - xs[lo], t = (x - xs[lo]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[lo] + (t3 - 2 * t2 + t) * h * m[lo]
      + (3 * t2 - 2 * t3) * ys[hi] + (t3 - t2) * h * m[hi];
  };
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const smax = (a: number, b: number, r: number) => {
  const k = Math.max(r - Math.abs(a - b), 0) / r;
  return Math.max(a, b) + k * k * r * .25;
};

// ---- Paint surface -------------------------------------------------------
const W = .9605;
// Centreline: bonnet, steep screen, roof peak behind the B-pillar, one long
// fastback rake and the ducktail lip over the tail.
const roofline = curve([[-2.6, 1.08], [-2.395, 1.150], [-2.33, 1.163], [-2.25, 1.172], [-2.15, 1.222],
  [-2.0, 1.30], [-1.80, 1.385], [-1.55, 1.47], [-1.25, 1.545], [-.95, 1.59], [-.60, 1.616], [-.25, 1.624], [0, 1.603], [.20, 1.545],
  [.46, 1.420], [.78, 1.245], [1.05, 1.115], [1.20, 1.068], [1.30, 1.048], [1.52, 1.012], [1.88, .946], [2.12, .89],
  [2.30, .822], [2.6, .70]]);
const crown = curve([[-2.5, .06], [-2.2, .08], [-1.6, .11], [-.3, .085], [.2, .10], [1.10, .12], [1.36, .05], [2.4, .05]]);
// The front wings stand proud of the bonnet and run out at the light bar.
const wing = curve([[1.22, 0], [1.42, .022], [1.65, .04], [2.0, .042], [2.28, .022], [2.45, 0]]);
const top = (z: number, x: number) => roofline(z) - crown(z) * (x / W) ** 2 + wing(z) * Math.exp(-(((x - .72) / .17) ** 2));
const floor = curve([[-2.45, .30], [-2.32, .27], [-2.05, .205], [-1.82, .175], [1.92, .175], [2.18, .205], [2.34, .25], [2.45, .30]]);
// Side-view outline of the nose and tail faces at the centreline.
const noseTip = curve([[.16, 2.20], [.22, 2.30], [.32, 2.366], [.45, 2.391], [.58, 2.395], [.70, 2.382],
  [.77, 2.352], [.83, 2.29], [.98, 2.2]]);
const tailTip = curve([[.18, 2.20], [.26, 2.30], [.40, 2.37], [.55, 2.384], [.85, 2.38], [1.0, 2.37],
  [1.04, 2.362], [1.12, 2.366], [1.136, 2.388], [1.15, 2.395], [1.18, 2.34], [1.32, 2.2]]);
// Mid section half-width by height: rocker tuck, full door, shoulder, tumblehome.
const flank = curve([[.12, .74], [.17, .83], [.22, .895], [.30, .93], [.45, .952], [.62, .9605], [.80, .953],
  [.92, .93], [1.00, .898], [1.06, .866], [1.10, .848], [1.30, .768], [1.50, .688], [1.65, .628], [1.85, .55]]);
const span = curve([[-2.4, .975], [-1.62, .996], [-1.38, 1], [-1.0, .992], [-.3, .985], [.5, .982], [1.2, .978], [2.0, .97]]);
const cabinTaper = curve([[-2.3, .12], [-1.7, .075], [-1.1, .025], [-.3, 0], [.5, .006], [1.0, .03]]);
// Window sill: level along the doors, then it sweeps up into the quarter glass point.
const sill = curve([[-1.70, 1.44], [-1.62, 1.34], [-1.52, 1.235], [-1.40, 1.178], [-1.15, 1.145], [-.6, 1.12],
  [0, 1.104], [.6, 1.09], [1.0, 1.084], [1.15, 1.082]]);
const edgeRound = curve([[-2.5, .012], [-2.25, .018], [-1.95, .03], [1.15, .03], [1.4, .05], [2.0, .07], [2.5, .085]]);

// Half-width of the rear window between the body-coloured C-pillars.
const backlight = curve([[-2.26, .52], [-1.6, .585], [-1.1, .60], [-.9, .62]]);
const NOSE_START = 1.55, TAIL_START = 1.55;

function halfWidth(z: number, h: number): number {
  const lift = (sill(z) - 1.05) * smooth(.75, 1.0, h);
  const e = h - lift;
  const haunch = .014 * Math.exp(-(((z + 1.38) / .5) ** 2)) * Math.exp(-(((h - .84) / .2) ** 2))
    + .008 * Math.exp(-(((z - 1.51) / .4) ** 2)) * Math.exp(-(((h - .82) / .14) ** 2));
  return flank(e) * span(z) + haunch - cabinTaper(z) * smooth(1.02, 1.35, e);
}

/** Approximate signed distance to the flanks and the rounded nose and tail in plan. */
function sideDistance(x: number, h: number, z: number): number {
  const w = halfWidth(z, h);
  const nose = z > 0, start = nose ? NOSE_START : TAIL_START, az = Math.abs(z);
  if (az <= start) return x - w;
  const n = nose ? 2.6 : 2.8;
  const depth = (nose ? noseTip(h) : tailTip(h)) - start;
  const a = x / w, b = (az - start) / depth;
  const f = Math.pow(a ** n + b ** n, 1 / n);
  if (f < .05) return -Math.min(w, depth);
  const k = Math.pow(f, 1 - n);
  const gx = Math.pow(a, n - 1) * k / w, gz = Math.pow(b, n - 1) * k / depth;
  return Math.max(-1, (f - 1) / Math.max(1e-6, Math.hypot(gx, gz)));
}

function body([x, h, z]: P): number {
  const ax = Math.abs(x);
  const outer = smax(sideDistance(ax, h, z), h - top(z, ax), edgeRound(z));
  return smax(outer, floor(z) - h, .035);
}

// ---- Sampling ------------------------------------------------------------
const SPINE_H = .62;
const BOTTOM_STEPS = 8, SIDE_STEPS = 26, TOP_STEPS = 16;

/** Ray directions of one half section, bottom centre to roof centre. */
function sectionRays(): [number, number][] {
  const rays: [number, number][] = [];
  const box = (t: number): [number, number] => {
    if (t <= BOTTOM_STEPS) return [1.05 * t / BOTTOM_STEPS, .10];
    if (t <= BOTTOM_STEPS + SIDE_STEPS) return [1.05, .10 + 1.6 * (t - BOTTOM_STEPS) / SIDE_STEPS];
    return [1.05 * (1 - (t - BOTTOM_STEPS - SIDE_STEPS) / TOP_STEPS), 1.70];
  };
  for (let t = 0; t <= BOTTOM_STEPS + SIDE_STEPS + TOP_STEPS; t++) {
    const [x, h] = box(t);
    const l = Math.hypot(x, h - SPINE_H);
    rays.push([x / l, (h - SPINE_H) / l]);
  }
  return rays;
}

function march(origin: P, dir: P, guess: number): number {
  const at = (t: number): P => [origin[0] + dir[0] * t, origin[1] + dir[1] * t, origin[2] + dir[2] * t];
  let t = Math.max(0, guess - .12);
  while (t > 0 && body(at(t)) > 0) t = Math.max(0, t - .12);
  let next = t + .02;
  while (body(at(next)) < 0 && next < 3) { t = next; next += .02; }
  for (let i = 0; i < 18; i++) {
    const mid = (t + next) / 2;
    if (body(at(mid)) < 0) t = mid; else next = mid;
  }
  return (t + next) / 2;
}

function sampleSurface(): { grid: P[][]; origins: P[] } {
  const rays = sectionRays();
  const rings: { origin: P; dirs: P[] }[] = [];
  const CAP = 14;
  for (let i = CAP; i >= 1; i--) {
    const a = i * Math.PI / 2 / CAP, c = Math.cos(a), s = Math.sin(a);
    rings.push({ origin: [0, SPINE_H, -TAIL_START], dirs: rays.map(([x, h]) => [x * c, h * c, -s]) });
  }
  const stations = Math.round((NOSE_START + TAIL_START) / .05);
  for (let i = 0; i <= stations; i++) {
    const z = -TAIL_START + i * (NOSE_START + TAIL_START) / stations;
    rings.push({ origin: [0, SPINE_H, z], dirs: rays.map(([x, h]) => [x, h, 0]) });
  }
  for (let i = 1; i <= CAP; i++) {
    const a = i * Math.PI / 2 / CAP, c = Math.cos(a), s = Math.sin(a);
    rings.push({ origin: [0, SPINE_H, NOSE_START], dirs: rays.map(([x, h]) => [x * c, h * c, s]) });
  }
  let guesses = rays.map(() => .8);
  const grid = rings.map(({ origin, dirs }) => {
    const row = dirs.map((dir, j) => {
      const t = march(origin, dir, guesses[j]);
      guesses[j] = t;
      const x = dir[0] === 0 || Math.abs(dir[0] * t) < 1e-9 ? 0 : origin[0] + dir[0] * t;
      return [x, origin[1] + dir[1] * t, origin[2] + dir[2] * t] as P;
    });
    return row;
  });
  return { grid, origins: rings.map(r => r.origin) };
}

// ---- Regions ------------------------------------------------------------
type Mat = 'paint' | 'seam' | 'black' | 'glass' | 'screen' | 'roof' | 'plastic' | 'lens' | 'lightF' | 'lightR' | 'reflector' | 'cut';
type Pane = NonNullable<ShowroomFace['glass']>;
interface Piece { pts: P[]; mat: Mat; pane?: Pane; out: P }

function cut(a: P, b: P, fa: number, fb: number): P {
  // Same arithmetic from either neighbour, so shared edges stay watertight.
  if (a[0] > b[0] || (a[0] === b[0] && (a[1] > b[1] || (a[1] === b[1] && a[2] > b[2])))) {
    [a, b] = [b, a]; [fa, fb] = [fb, fa];
  }
  const t = fa / (fa - fb);
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])];
}

function split(pts: P[], f: Field): [P[] | null, P[] | null] {
  const v = pts.map(f);
  if (v.every(x => x > 0)) return [pts, null];
  if (v.every(x => x <= 0)) return [null, pts];
  const inside: P[] = [], outside: P[] = [];
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length, a = pts[i], b = pts[j];
    (v[i] > 0 ? inside : outside).push(a);
    if ((v[i] > 0) !== (v[j] > 0)) {
      const q = cut(a, b, v[i], v[j]);
      inside.push(q); outside.push(q);
    }
  }
  return [inside.length >= 3 ? inside : null, outside.length >= 3 ? outside : null];
}

const gapCache = new Map<P, [number, number]>();
/** [distance below the top surface, distance inside the flank] at a surface point. */
function gaps(p: P): [number, number] {
  let g = gapCache.get(p);
  if (!g) {
    const ax = Math.abs(p[0]);
    g = [top(p[2], ax) - p[1], -sideDistance(ax, p[1], p[2])];
    gapCache.set(p, g);
  }
  return g;
}
const topGap: Field = p => gaps(p)[0];
const sideGap: Field = p => gaps(p)[1];
const X = (p: P) => Math.abs(p[0]);

/** Signed distance in the side plane (z, h) to a polyline; positive on its left. */
function lineSide(line: readonly (readonly [number, number])[]): Field {
  return p => {
    let best = Infinity, sign = 1;
    for (let i = 1; i < line.length; i++) {
      const [az, ah] = line[i - 1], [bz, bh] = line[i];
      const dz = bz - az, dh = bh - ah, len = dz * dz + dh * dh;
      const t = Math.max(0, Math.min(1, ((p[2] - az) * dz + (p[1] - ah) * dh) / len));
      const d = Math.hypot(p[2] - az - t * dz, p[1] - ah - t * dh);
      if (d < best) { best = d; sign = dz * (p[1] - ah) - dh * (p[2] - az) >= 0 ? 1 : -1; }
    }
    return best * sign;
  };
}
function band(field: Field, width: number): Field[] {
  return [p => field(p) + width / 2, p => width / 2 - field(p)];
}

// ---- Faces --------------------------------------------------------------
const FINISH: Record<Mat, [ShowroomFinish | null, number]> = {
  paint: ['paint', -1], seam: ['paint', -2], black: ['gloss', 0x1d242a], glass: ['glass', 0x1b2730], screen: ['glass', 0x33465a],
  roof: ['glass', 0x18222a], plastic: ['matte', 0x2b3137], lens: ['gloss', 0x1f2a33],
  lightF: [null, 0xecfffb], lightR: [null, 0xff555b], reflector: ['gloss', 0x8c2a33], cut: [null, 0]
};
const rgb = (hex: number): RGB => [hex >> 16 & 255, hex >> 8 & 255, hex & 255];

function newell(pts: readonly P[]): P {
  let nx = 0, ny = 0, nz = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    nx += (a[1] - b[1]) * (a[2] + b[2]);
    ny += (a[2] - b[2]) * (a[0] + b[0]);
    nz += (a[0] - b[0]) * (a[1] + b[1]);
  }
  const l = Math.hypot(nx, ny, nz);
  return l < 1e-12 ? [0, 0, 0] : [nx / l, ny / l, nz / l];
}
const centre = (pts: readonly P[]): P => {
  const c: P = [0, 0, 0];
  for (const p of pts) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }
  return [c[0] / pts.length, c[1] / pts.length, c[2] / pts.length];
};
function dedupe(pts: P[]): P[] {
  const out: P[] = [];
  for (const p of pts) {
    const q = out[out.length - 1];
    if (!q || q[0] !== p[0] || q[1] !== p[1] || q[2] !== p[2]) out.push(p);
  }
  while (out.length > 1 && out[0].every((v, i) => v === out[out.length - 1][i])) out.pop();
  return out;
}

class Builder {
  readonly faces: ShowroomFace[] = [];
  private readonly colors = new Map<string, RGB>();
  constructor(private readonly paint: number) {}

  color(hex: number): RGB {
    const key = String(hex);
    let c = this.colors.get(key);
    if (!c) { c = rgb(hex); this.colors.set(key, c); }
    return c;
  }

  /** Adds a face wound counter-clockwise around `out`, the side it shows. */
  add(points: P[], finish: ShowroomFinish | null, hex: number, out: P, glass?: Pane, mirror = true, smooth?: P): void {
    let pts = dedupe(points);
    if (pts.length < 3) return;
    let normal = newell(pts);
    if (normal[0] === 0 && normal[1] === 0 && normal[2] === 0) return;
    if (normal[0] * out[0] + normal[1] * out[1] + normal[2] * out[2] < 0) {
      pts = pts.slice().reverse();
      normal = [-normal[0], -normal[1], -normal[2]];
    }
    const color = this.color(hex);
    const push = (p: P[], n: P, pane?: Pane, s?: P) => this.faces.push({
      color, points: p as ShowroomPoint[], ...(pane ? { glass: pane } : {}),
      ...(finish ? { lit: { finish, normal: n, centre: centre(p), base: color, ...(s ? { smooth: s } : {}) } } : {})
    });
    push(pts, normal, glass === 'left' || glass === 'right' ? 'right' : glass, smooth);
    if (mirror) {
      const flipped = pts.map(([x, h, z]) => [x === 0 ? 0 : -x, h, z] as P).reverse();
      push(flipped, [-normal[0], normal[1], normal[2]], glass === 'left' || glass === 'right' ? 'left' : glass,
        smooth && [-smooth[0], smooth[1], smooth[2]]);
    }
  }

  piece({ pts, mat, pane, out }: Piece): void {
    const [finish, hex] = FINISH[mat];
    if (mat === 'cut') return;
    const shade = hex === -1 ? this.paint : hex === -2 ? darken(this.paint, .58) : hex;
    this.add(pts, finish, shade, out, pane, true, finish ? gradient(centre(pts)) : undefined);
  }
}
function darken(hex: number, k: number): number {
  const [r, g, b] = rgb(hex);
  return Math.round(r * k) << 16 | Math.round(g * k) << 8 | Math.round(b * k);
}

/** Unit outward normal of the paint surface near p. */
function gradient([x, h, z]: P): P {
  const e = .004;
  const g: P = [body([x + e, h, z]) - body([x - e, h, z]), body([x, h + e, z]) - body([x, h - e, z]),
    body([x, h, z + e]) - body([x, h, z - e])];
  const l = Math.hypot(...g) || 1;
  return [g[0] / l, g[1] / l, g[2] / l];
}

/** Finds the paint surface along +x at a given height and station. */
function surfaceX(h: number, z: number): number {
  let lo = 0, hi = 1.2;
  if (body([lo, h, z]) >= 0) return 0;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (body([m, h, z]) < 0) lo = m; else hi = m; }
  return lo;
}
function surfaceZ(x: number, h: number, sign: number): number {
  let lo = 0, hi = 2.6;
  for (let i = 0; i < 32; i++) { const m = (lo + hi) / 2; if (body([x, h, sign * m]) < 0) lo = m; else hi = m; }
  return sign * lo;
}

export function createJuniper(vehicle: VehicleSpec): ShowroomFace[] {
  const p = showroomProfile(vehicle);
  const build = new Builder(vehicle.primaryColor);
  const { grid, origins } = sampleSurface();

  // Grid quads, right half (x >= 0); each remembers its outward direction.
  let pieces: Piece[] = [];
  for (let r = 1; r < grid.length; r++) {
    for (let j = 1; j < grid[r].length; j++) {
      const pts = dedupe([grid[r - 1][j - 1], grid[r - 1][j], grid[r][j], grid[r][j - 1]]);
      if (pts.length < 3) continue;
      const c = centre(pts), o = origins[r];
      pieces.push({ pts, mat: 'paint', out: [c[0] - o[0], c[1] - o[1], c[2] - o[2]] });
    }
  }
  const zone = (pts: P[], axis: number) => {
    let lo = Infinity, hi = -Infinity;
    for (const q of pts) { const v = axis === 0 ? Math.abs(q[0]) : q[axis]; if (v < lo) lo = v; if (v > hi) hi = v; }
    return [lo, hi];
  };
  interface Box { x?: [number, number]; h?: [number, number]; z?: [number, number] }
  function region(mat: Mat, over: readonly Mat[], box: Box, fields: Field[], pane?: (pts: P[]) => Pane | undefined) {
    const next: Piece[] = [];
    for (const piece of pieces) {
      if (!over.includes(piece.mat) || (['x', 'h', 'z'] as const).some((k, axis) => {
        const range = box[k];
        if (!range) return false;
        const [lo, hi] = zone(piece.pts, axis);
        return hi < range[0] || lo > range[1];
      })) { next.push(piece); continue; }
      let inside: P[] | null = piece.pts;
      for (const f of fields) {
        const [a, b] = split(inside, f);
        if (b) next.push({ ...piece, pts: b });
        inside = a;
        if (!inside) break;
      }
      if (inside) next.push({ ...piece, pts: inside, mat, pane: pane?.(inside) });
    }
    pieces = next;
  }
  const PAINTED: Mat[] = ['paint'];
  const arch = p.tire + .045, well = .585;
  const axles = [p.rearAxle, p.frontAxle];

  // Wheel openings: the paint and floor give way to the wells.
  for (const axle of axles) {
    region('cut', ['paint'], { z: [axle - arch, axle + arch], h: [0, p.tire + arch] },
      [q => arch - Math.hypot(q[1] - p.tire, q[2] - axle), q => X(q) - well]);
  }
  // Underside, rocker strip and the black lower bumpers.
  region('plastic', PAINTED, { h: [0, .30] }, [q => .214 - q[1]]);
  region('plastic', PAINTED, { z: [1.84, 3] }, [q => q[2] - 1.86, q => .385 - .04 * smooth(.6, .95, X(q)) - q[1]]);
  region('plastic', PAINTED, { z: [-3, -1.76] }, [q => -1.78 - q[2], q => .555 - .07 * smooth(.35, .92, X(q)) - q[1]]);

  // Glasshouse: black surround, side glass, pillars.
  region('black', PAINTED, { h: [.95, 1.7] }, [q => q[1] - sill(q[2]) + .02, q => topGap(q) - .03]);
  region('glass', ['black'], { h: [1.0, 1.7] }, [q => q[1] - sill(q[2]), q => topGap(q) - .052], () => 'right');
  region('black', ['glass'], { z: [-.25, .1] }, band(q => q[2] - (-.065 + .10 * (q[1] - 1.06)), .095));
  region('black', ['glass'], { z: [-1.5, -1.1] }, band(q => q[2] - (-1.31 - .14 * (q[1] - 1.1)), .018));
  // Screen, black glass roof and rear window, framed by the body-coloured A- and C-pillars.
  region('roof', PAINTED, { z: [-2.3, 1.32], h: [1.0, 1.7] },
    [q => q[2] < -.9 ? backlight(q[2]) - X(q) : sideGap(q) - .07, q => 1.29 - .12 * (X(q) / .8) ** 2 - q[2], q => q[2] + 2.25],
    pts => {
      const [lo, hi] = zone(pts, 2);
      if (lo > .14) return 'windscreen';
      if (hi < -.92) return 'backlight';
      return undefined;
    });
  // Tint follows the whole opening, but only the lower screen and backlight carry the
  // glass flag: their upper rims stay solid so the body outline frames all glazing.
  for (const piece of pieces) if (piece.mat === 'roof' && piece.pane && piece.pane !== 'roof') {
    const [lo, hi] = zone(piece.pts, 2);
    piece.mat = piece.pane === 'windscreen' ? 'screen' : 'glass';
    const [xl, xh] = zone(piece.pts, 0);
    if (piece.pane === 'windscreen' ? lo < .40 || xl < .3 || xh > .62 : hi > -1.85 || xh > .12) piece.pane = undefined;
  }
  // The tinted roof is glass from screen to tailgate; a patch inside the solid crown keeps the glass flag.
  region('roof', ['roof'], { z: [-.4, -.15], h: [1.5, 1.7] },
    [q => X(q) - .372, q => .422 - X(q), q => q[2] + .295, q => -.255 - q[2]], () => 'roof');
  region('black', PAINTED, { z: [-1.05, .25], h: [1.3, 1.7] }, [q => q[1] - 1.3, q => q[2] + 1.0, q => .22 - q[2]]);

  // Shut lines: bonnet, cowl, doors and tailgate.
  region('seam', PAINTED, { z: [1.28, 2.33], h: [.7, 1.1] },
    [...band(q => sideGap(q) - .105, .009), q => q[2] - 1.32, q => sideGap(q) - topGap(q), q => X(q) - .5]);
  region('seam', PAINTED, { z: [1.28, 1.33], h: [.8, 1.1] }, [...band(q => q[2] - 1.305, .008), q => sideGap(q) - .1, q => q[1] - .6]);
  for (const line of [
    [[1.07, 1.075], [1.095, .86], [1.085, .62], [1.045, .36], [1.035, .22]],
    [[-.015, 1.07], [-.03, .64], [-.05, .22]],
    [[-1.20, 1.115], [-1.07, .86], [-.985, .64], [-.935, .44], [-.925, .22]]
  ] as const) {
    region('seam', PAINTED, { h: [.2, 1.1] }, [...band(lineSide(line), .009), q => sideGap(q) < .05 ? 1 : -1]);
  }
  // Flush handles at the trailing edge of each door.
  for (const [z0, z1, h0, h1] of [[.07, .21, .962, .99], [-.985, -.86, .992, 1.02]]) {
    region('seam', PAINTED, { z: [z0 - .01, z1 + .01] }, [q => q[2] - z0, q => z1 - q[2], q => q[1] - h0, q => h1 - q[1]]);
  }
  region('seam', PAINTED, { z: [-2.5, -2.0], h: [.6, 1.0] }, [...band(q => X(q) - .655, .008), q => q[1] - .615, q => 1.02 - q[1], q => -2.0 - q[2]]);
  region('seam', PAINTED, { z: [-2.5, -2.0], h: [.6, .64] }, [...band(q => q[1] - .619, .008), q => .659 - X(q), q => -2.0 - q[2]]);

  // Nose: light bar along the bonnet edge, slim lamps under it at the corners.
  region('lens', PAINTED, { z: [1.95, 3] }, [q => q[2] - 1.97, q => X(q) - .47,
    q => q[1] - (.652 + .022 * smooth(.5, .9, X(q))), q => .728 - q[1]]);
  region('black', ['paint', 'lens'], { z: [1.98, 3] }, [q => q[2] - 2.0, q => .92 - X(q), q => q[1] - .752, q => .792 - q[1]]);
  region('lightF', ['black'], { z: [2.0, 3] }, [q => q[2] - 2.02, q => .905 - X(q), q => q[1] - .761, q => .783 - q[1]]);
  region('lightF', ['lens'], { z: [1.95, 3] }, [q => X(q) - .58, q => .885 - X(q), q => q[1] - .703, q => .714 - q[1]]);

  // Tail: black bar under the ducktail, red line and C-shaped ends.
  region('black', PAINTED, { z: [-3, -2.05] }, [q => -2.08 - q[2], q => .935 - X(q), q => q[1] - 1.03, q => 1.128 - q[1]]);
  region('black', PAINTED, { z: [-3, -1.95] }, [q => -2.0 - q[2], q => X(q) - .68, q => q[1] - .975, q => 1.128 - q[1]]);
  region('lightR', ['black'], { z: [-3, -2.05] }, [q => -2.08 - q[2], q => .90 - X(q), q => q[1] - 1.066, q => 1.088 - q[1]]);
  region('lightR', ['black'], { z: [-3, -1.95] }, [q => -2.0 - q[2], q => X(q) - .865, q => q[1] - .99, q => 1.088 - q[1]]);
  region('lightR', ['black'], { z: [-3, -1.95] }, [q => -2.0 - q[2], q => X(q) - .70, q => q[1] - .99, q => 1.009 - q[1]]);
  region('reflector', ['plastic'], { z: [-3, -2.0] }, [q => -2.05 - q[2], q => X(q) - .70, q => .86 - X(q), q => q[1] - .33, q => .352 - q[1]]);

  for (const piece of pieces) build.piece(piece);

  // Wheel wells: a liner along the opening and the inner wall.
  for (const axle of axles) {
    const steps = 22, low = Math.acos((.20 - p.tire) / arch);
    const rim: P[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = -low + 2 * low * i / steps;
      const h = p.tire + arch * Math.cos(a), z = axle + arch * Math.sin(a);
      rim.push([surfaceX(h, z) + .002, h, z]);
    }
    for (let i = 1; i < rim.length; i++) {
      const a = rim[i - 1], b = rim[i];
      const mid = [(a[1] + b[1]) / 2 - p.tire, (a[2] + b[2]) / 2 - axle];
      build.add([a, b, [well, b[1], b[2]], [well, a[1], a[2]]], 'matte', 0x1c2126, [0, -mid[0], -mid[1]]);
    }
    build.add([...rim.map(([, h, z]) => [well, h, z] as P)], 'matte', 0x20262b, [1, 0, 0]);
  }

  // Mirrors on the doors at the lower front corner of the side glass: a short black stalk from
  // the belt carries a body-coloured cap that reaches the 2,129 mm mirror width, glass facing back.
  {
    const zs = .77, xs = surfaceX(1.055, zs), x0 = xs + .035, w = 1.064 - x0, hc = 1.135;
    const ring = (z: number, k: number): P[] => [[0, -.045], [.06, -.058], [.17, -.054], [.205, -.02], [.20, .035],
      [.16, .06], [.06, .06], [0, .04]].map(([dx, dh]) => [x0 + dx / .205 * w * k + (1 - k) * w * .5, hc + dh * 1.15 * k, z] as P);
    const front = ring(zs + .027, .8), mid = ring(zs + .003, 1), back = ring(zs - .043, 1);
    const hub: P = [x0 + w * .5, hc, zs + .043];
    for (let i = 0; i < front.length; i++) {
      const j = (i + 1) % front.length;
      build.add([front[i], front[j], hub], 'paint', vehicle.primaryColor, [front[i][0] - hub[0], front[i][1] - hc, .6]);
      build.add([mid[i], mid[j], front[j], front[i]], 'paint', vehicle.primaryColor, [mid[i][0] - hub[0], mid[i][1] - hc, .3]);
      build.add([back[i], back[j], mid[j], mid[i]], 'paint', vehicle.primaryColor, [back[i][0] - hub[0], back[i][1] - hc, 0]);
    }
    build.add(back, 'gloss', 0x1d242a, [0, 0, -1]);
    build.add(back.map(([x, h]) => [x0 + (x - x0) * .9 + w * .05, hc + (h - hc) * .82, zs - .047] as P), 'glass', 0x2a3a46, [0, 0, -1]);
    // Stalk: from inside the door skin out and slightly up into the cap.
    const a0: P[] = [[xs - .015, 1.038, zs + .02], [xs - .015, 1.068, zs + .02], [xs - .015, 1.068, zs - .02], [xs - .015, 1.038, zs - .02]];
    const a1: P[] = [[x0 + .03, 1.088, zs + .017], [x0 + .03, 1.108, zs + .017], [x0 + .03, 1.108, zs - .017], [x0 + .03, 1.088, zs - .017]];
    const outs: P[] = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const o = i === 0 ? outs[3] : i === 1 ? outs[1] : i === 2 ? outs[2] : outs[0];
      build.add([a0[i], a0[j], a1[j], a1[i]], 'gloss', 0x1d242a, o);
    }
  }

  // EU plates: front on the bumper, rear in the black lower bumper.
  for (const [sign, h0] of [[1, .415], [-1, .425]] as const) {
    const zc = surfaceZ(0, h0 + .055, sign) + sign * .007;
    const plate = (x0: number, x1: number, a: number, b: number, d: number): P[] =>
      [[x0, a, zc + sign * d], [x1, a, zc + sign * d], [x1, b, zc + sign * d], [x0, b, zc + sign * d]];
    const out: P = [0, 0, sign];
    build.add([...plate(-.272, .272, h0 - .012, h0 + .122, 0)], 'gloss', 0x1d242a, out, undefined, false);
    build.add([...plate(-.26, .26, h0, h0 + .11, .002)], 'matte', 0xdfe4e6, out, undefined, false);
    build.add([...plate(-.26, -.215, h0 + .006, h0 + .104, .004)], 'gloss', 0x2b4ba3, out, undefined, false);
    const glyphs = [-.19, -.135, -.065, -.01, .045, .1, .155, .21];
    glyphs.forEach((g, i) => {
      if (i === 2) return;
      const gx = sign > 0 ? g : -g - .04;
      build.add([...plate(gx, gx + .035, h0 + .024, h0 + .086, .004)], 'matte', 0x2a3138, out, undefined, false);
    });
  }

  // Wheels: tyre, a dark 19-inch aero rim with slim twisted spokes and a cap.
  for (const side of [-1, 1]) {
    for (const axle of axles) {
      const outer = p.halfTrack + .105, inner = p.halfTrack - .105, N = 28;
      const at = (r: number, a: number, x: number): P => [side * x, p.tire + Math.cos(a) * r, axle + Math.sin(a) * r];
      const disc = (r: number, x: number) => Array.from({ length: N }, (_, i) => at(r, i * 2 * Math.PI / N, x));
      const add = (pts: P[], finish: ShowroomFinish, hex: number, out: P) => build.add(pts, finish, hex, out, undefined, false);
      const radial = (a: number): P => [0, Math.cos(a), Math.sin(a)];
      for (let i = 0; i < N; i++) {
        const a0 = i * 2 * Math.PI / N, a1 = (i + 1) * 2 * Math.PI / N, am = (a0 + a1) / 2;
        add([at(p.tire, a0, outer - .035), at(p.tire, a1, outer - .035), at(p.tire, a1, inner + .02), at(p.tire, a0, inner + .02)],
          'matte', 0x262e35, radial(am));
        const r = radial(am);
        add([at(p.tire * .96, a0, outer), at(p.tire * .96, a1, outer), at(p.tire, a1, outer - .035), at(p.tire, a0, outer - .035)],
          'matte', 0x2a333a, [side * .7, r[1], r[2]]);
      }
      add(disc(p.tire * .96, inner + .02), 'matte', 0x20282e, [-side, 0, 0]);
      add(disc(p.tire * .96, outer), 'matte', 0x1c252c, [side, 0, 0]);
      add(disc(p.rim, outer + .004), 'metal', 0x8d989e, [side, 0, 0]);
      add(disc(p.rim * .93, outer + .008), 'metal', 0x323b42, [side, 0, 0]);
      const spokes = 14;
      for (let i = 0; i < spokes; i++) {
        const a = i * 2 * Math.PI / spokes + (axle > 0 ? .1 : 0), w = .085, x = outer + .012;
        const sweep = side * .16;
        add([at(.07, a, x), at(.15, a + sweep, x), at(p.rim * .92, a + 2.2 * sweep, x),
          at(p.rim * .92, a + 2.2 * sweep + w, x), at(.15, a + sweep + w * .8, x), at(.07, a + w * .7, x)],
        'metal', 0x6f7a81, [side, 0, 0]);
      }
      add(disc(.072, outer + .016), 'metal', 0x2a3137, [side, 0, 0]);
      add(disc(.03, outer + .02), 'metal', 0x9aa5ab, [side, 0, 0]);
    }
  }
  gapCache.clear();
  return build.faces;
}
