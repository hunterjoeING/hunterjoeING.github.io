import type { ShowroomFace } from './ShowroomRaster';
import type { ShowroomPoint, ShowroomProfile } from './ShowroomGeometry';
import { packedRGB, TRIM_WIDTH, TRIM_HEIGHT, type TrimUV } from './ShowroomTrim';

type Pane = NonNullable<ShowroomFace['glass']>;
type View = 'windscreen' | 'side' | 'backlight' | 'roof';

// A few hard value steps suggest the showroom windows reflected in tinted glass.
// The headrests and dashboard sit behind the windscreen's bright upper reflection.
function paintGlass(view: View) {
  const pixels = new Uint32Array(TRIM_WIDTH * TRIM_HEIGHT);
  for (let y = 0; y < TRIM_HEIGHT; y++) {
    for (let x = 0; x < TRIM_WIDTH; x++) {
      const u = x / TRIM_WIDTH, v = y / TRIM_HEIGHT;
      const diagonal = u + .26 * v;
      const headrest = Math.min(Math.abs(u - .29), Math.abs(u - .71));
      let hex: number;
      if (view === 'windscreen') {
        hex = v < .19 ? 0x66818c : v < .54 + .10*u ? 0x566e7b : 0x435b69;
        if (v > .43 && v < .80 && headrest < .058 - .09 * Math.max(0, .54 - v)) hex = 0x384d5b;
        if (v > .75 + .09 * Math.sin(Math.PI * u)) hex = 0x304551;
      } else if (view === 'roof') {
        hex = diagonal < .38 ? 0x35434d : 0x293b46;
      } else if (view === 'side') {
        hex = u < .50 ? 0x30434f : 0x405661;
        if (v < .43 - .08*u) hex = u < .50 ? 0x405662 : 0x526a75;
      } else {
        hex = v < .55 + .12*u ? 0x405966 : 0x334955;
      }
      const gleam = diagonal > .23 && diagonal < .40 ? 14 : diagonal > .42 && diagonal < .44 ? 8 : 0;
      pixels[y * TRIM_WIDTH + x] = packedRGB((hex >> 16) + gleam, (hex >> 8 & 255) + gleam, (hex & 255) + gleam);
    }
  }
  return pixels;
}
const panes: Partial<Record<View, Uint32Array>> = {};

export function showroomGlass(p: ShowroomProfile) {
  const a = p.canopy[p.headers[0]][0], b = p.canopy[p.headers[1]][0];
  const near = p.canopy[p.canopy.length - 1][0], far = p.canopy[0][0];
  const pin = (t: number, extent: number) => Math.max(.1, Math.min(extent - .1, t * extent));
  return (pane: Pane, points: ShowroomPoint[]) => {
    const view = pane === 'left' || pane === 'right' ? 'side' : pane;
    const uv = points.map(([x, h, z]): TrimUV => {
      const t = z / p.halfLength;
      const u = view === 'side' ? (t - far) / (near - far) : .5 + x / (1.8 * p.halfWidth);
      const v = view === 'side' ? (1 - h / p.roof) * 2.8 : view === 'roof' ? (t - a) / (b - a)
        : view === 'windscreen' ? (t - b) / (near - b) : (a - t) / (a - far);
      return [pin(u, TRIM_WIDTH), pin(v, TRIM_HEIGHT)];
    });
    return { pixels: panes[view] ??= paintGlass(view), uv };
  };
}
