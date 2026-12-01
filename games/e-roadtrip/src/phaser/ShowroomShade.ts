import { SHOWROOM_CAMERA, type ShowroomPoint } from './ShowroomGeometry';

type RGB = readonly [number, number, number];

/**
 * Surfaces that the turntable relights for every yaw. The world (ceiling lamps,
 * window wall, floor) stays put while the car turns, so the reflections slide
 * across the paint instead of being baked into the mesh.
 */
export type ShowroomFinish = 'paint' | 'gloss' | 'glass' | 'matte' | 'metal';

export interface ShowroomLighting {
  finish: ShowroomFinish;
  normal: ShowroomPoint; // outward unit facet normal, car space (culling)
  smooth?: ShowroomPoint; // surface normal for the shading, when the facet only approximates it
  centre: ShowroomPoint;
  base: RGB; // the face colour this lighting belongs to
}

type Vec = [number, number, number];
const unit = (v: Vec): Vec => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
// World directions as [screen right, up, toward camera].
const KEY = unit([-.42, .80, .43]);
const FILL = unit([.75, .25, .35]);
const LAMP = unit([.05, 1, -.18]);

export interface ShowroomLightRig {
  camera: Vec;
  view: Vec;
  key: Vec;
  fill: Vec;
  lamp: Vec;
  right: Vec;
  toward: Vec;
}

/** Light directions and the camera position in car space for one pose. */
export function showroomLightRig(yaw: number, reflect: boolean): ShowroomLightRig {
  const { distance, pitch } = SHOWROOM_CAMERA;
  const s = Math.sin(yaw), c = Math.cos(yaw);
  const right: Vec = [c, 0, s], toward: Vec = [-s, 0, c];
  const world = ([r, u, a]: Vec): Vec => [r * right[0] + a * toward[0], u, r * right[2] + a * toward[2]];
  const back = distance * Math.cos(pitch), up = distance * Math.sin(pitch);
  return {
    camera: [toward[0] * back, reflect ? -up : up, toward[2] * back],
    view: unit([toward[0] * back, (reflect ? -up : up) - .8, toward[2] * back]),
    key: world(KEY), fill: world(FILL), lamp: world(LAMP), right, toward
  };
}

/** True when the face turns away from the camera. */
export function showroomBackface(rig: ShowroomLightRig, lit: ShowroomLighting): boolean {
  const [nx, ny, nz] = lit.normal, [px, py, pz] = lit.centre, [cx, cy, cz] = rig.camera;
  return (cx - px) * nx + (cy - py) * ny + (cz - pz) * nz <= 0;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Shaded RGB of one face: a few hard bands keep the pixel-art look. */
export function showroomShade(rig: ShowroomLightRig, lit: ShowroomLighting): RGB {
  const [nx, ny, nz] = lit.smooth ?? lit.normal;
  // One view direction for the whole car keeps flat doors free of perspective stripes.
  const [vx, vy, vz] = rig.view;
  const nv = nx * vx + ny * vy + nz * vz;
  // Direction the mirrored view ray leaves the surface.
  const rx = 2 * nv * nx - vx, ry = 2 * nv * ny - vy, rz = 2 * nv * nz - vz;
  const dot = (a: Vec, x: number, y: number, z: number) => a[0] * x + a[1] * y + a[2] * z;
  const key = Math.max(0, dot(rig.key, nx, ny, nz));
  const fill = Math.max(0, dot(rig.fill, nx, ny, nz));
  const sky = Math.max(0, ny);
  const light = Math.min(1.04, .64 + .28 * key + .08 * fill + .08 * sky);

  // Showroom seen in the paint: ceiling, the bright window wall behind the car,
  // the darker room behind the camera and the floor.
  const along = dot(rig.toward, rx, 0, rz);
  const wall: Vec = along < 0 ? [.78, .89, .97] : [.58, .65, .71];
  const low: Vec = along < 0 ? [.52, .62, .66] : [.40, .47, .52];
  const blend = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const env = blend(blend(blend([.34, .40, .44], low, smooth(-.16, -.06, ry)), wall, smooth(.0, .1, ry)), [.96, .97, 1], smooth(.26, .42, ry));
  const glint = dot(rig.lamp, rx, ry, rz) > .985 || dot(rig.key, rx, ry, rz) > .992 ? 1 : 0;
  const fresnel = Math.pow(1 - Math.min(1, Math.abs(nv)), 2);
  const [br, bg, bb] = lit.base;
  const out = (mix: (base: number, env: number, channel: number) => number): RGB =>
    [0, 1, 2].map(i => Math.max(0, Math.min(255, Math.round(mix([br, bg, bb][i], env[i] * 255, i))))) as unknown as RGB;
  switch (lit.finish) {
    case 'paint': {
      // Cool shadow side, warm key, and a soft room reflection on the clear coat.
      const tint = [1 - .06 * (1 - light), 1 - .03 * (1 - light), 1 + .04 * (1 - light)];
      const gloss = .08 + .20 * fresnel;
      return out((b, e, i) => b * light * tint[i] * (1 - gloss) + e * gloss * (light + .1) + glint * 60);
    }
    case 'gloss':
      return out((b, e) => b * light * .9 + e * (.06 + .36 * fresnel) + glint * 120);
    case 'glass':
      return out((b, e) => b * (.7 + .3 * light) + e * Math.min(.24, .04 + .30 * fresnel) + glint * 110);
    case 'metal':
      return out((b, e) => b * (.45 + .55 * light) + e * .22 + glint * 70);
    default:
      return out(b => b * (.62 + .45 * (light - .5)));
  }
}
