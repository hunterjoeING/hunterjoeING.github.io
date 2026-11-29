import { SHOWROOM_RIBS, type ShowroomPoint } from './ShowroomGeometry';
import type { VehicleSpec } from '../types';

type UV = readonly [number, number];
type Surface = (u: number, v: number, lift: number) => ShowroomPoint;
type Flank = (side: number, t: number, z: number, lift: number) => ShowroomPoint;
type Paint = (color: number, ...points: ShowroomPoint[]) => void;

// Clip the lamp artwork at creases in its supporting panel before mapping it to 3D.
// A single flat polygon across a wing crest would sink into the paint or float above it.
function splitPolygons(polygons: UV[][], axis: 0 | 1, cut: number): UV[][] {
  return polygons.flatMap(poly => {
    if (poly.length < 3) return [];
    if (!poly.some(v => v[axis] < cut) || !poly.some(v => v[axis] > cut)) return [poly];
    const left: UV[] = [], right: UV[] = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if (a[axis] <= cut) left.push(a);
      if (a[axis] >= cut) right.push(a);
      if ((a[axis] - cut) * (b[axis] - cut) < 0) {
        const t = (cut - a[axis]) / (b[axis] - a[axis]);
        const cross: UV = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
        left.push(cross);
        right.push(cross);
      }
    }
    return [left, right].filter(part => part.length >= 3);
  });
}

export function showroomLamps(
  vehicle: VehicleSpec, end: number, fascia: Surface, deck: Surface,
  deckCuts: readonly number[], fill: Paint, flank: Flank
): void {
  const id = vehicle.id;
  const ink = 0x1a242c, white = 0xecfffb, red = 0xff555b, ruby = 0x9d2637;
  const amber = 0xff9a2a, glass = 0x9fd0dc, cool = 0xb7d4dc, chrome = 0xc5ced2;
  // Fender returns sit one channel off the counted lens colour so an edge-on
  // pixel cannot split a head-on cluster, and they still read as the same lamp.
  const sideWhite = 0xdff8f4, sideRed = 0xff6369;
  const paint = (surface: Surface, color: number, outline: UV[], lift = 0) => {
    let polygons = [outline];
    for (const cut of SHOWROOM_RIBS.slice(1, -1)) polygons = splitPolygons(polygons, 0, cut);
    if (surface !== fascia) {
      for (const cut of deckCuts) polygons = splitPolygons(polygons, 1, cut);
    }
    for (const polygon of polygons) fill(color, ...polygon.map(([u, v]) => surface(u, v, lift)));
  };
  const plate = (surface: Surface, color: number, left: number, right: number, bottom: number, top: number, lift = 0) =>
    paint(surface, color, [[left, bottom], [right, bottom], [right, top], [left, top]], lift);
  const band = (color: number, inner: number, outer: number, a: number, b: number, thickness: number, lift = 0) => {
    for (const side of [-1, 1]) {
      paint(fascia, color, [[side * inner, a], [side * outer, b],
        [side * outer, b - thickness], [side * inner, a - thickness]], lift);
    }
  };
  // The outer lens has to be readable in the three-quarter view, not only head-on.
  const wrap = (color: number, side: number, z0: number, z1: number, t0: number, t1: number, lift = .02) => {
    fill(color, flank(side, t1, z0, lift), flank(side, t1, z1, lift), flank(side, t0, z1, lift), flank(side, t0, z0, lift));
  };
  const both = (draw: (side: number, lamp: Surface) => void) => {
    for (const side of [-1, 1]) draw(side, (u, v, lift) => fascia(side * u, v, lift));
  };
  const badge = (y: number, r: number, ring: number, face: number) => {
    const poly = (rad: number, lift: number) => paint(fascia, lift === 0 ? ring : face,
      Array.from({ length: 8 }, (_, i) => {
        const a = i * Math.PI / 4;
        return [Math.cos(a) * rad, y + Math.sin(a) * rad * .85] as UV;
      }), .03 + lift);
    poly(r, 0);
    poly(r * .58, .012);
  };

  if (end > 0) paintFront();
  else paintRear();
  plate(fascia, 0xd6dfda, -.2, .2, .30, .46);
  plate(fascia, 0x3d6d82, -.2, -.145, .30, .46, .02);

  function paintFront(): void {
    if (id === 'mg4_standard') {
      // Slim upper squint, then the vertical fibre lamps and the tilted indicators below.
      both((side, lamp) => {
        paint(lamp, ink, [[.22, .78], [.55, .86], [.98, .98], [.98, .86], [.52, .74], [.22, .70]]);
        paint(lamp, white, [[.28, .80], [.58, .86], [.96, .95], [.94, .88], [.54, .80], [.28, .74]], .028);
        paint(lamp, ink, [[.36, .30], [.78, .36], [.86, .64], [.48, .58]]);
        for (const x of [.44, .56, .68]) plate(lamp, cool, x, x + .07, .38, .58, .03);
        paint(lamp, amber, [[.82, .34], [.98, .48], [.96, .66], [.80, .50]], .02);
        wrap(sideWhite, side, .9, .78, .78, .92);
        wrap(amber, side, .9, .8, .4, .58, .01);
      });
      plate(fascia, ink, -.32, .32, .08, .24);
    } else if (id === 'tesla_model_s_2015') {
      // Almond lamps sit outside the black nose cone of the pre-facelift car.
      paint(fascia, chrome, [[-.46, .78], [.46, .78], [.40, .34], [.22, .22], [-.22, .22], [-.40, .34]]);
      paint(fascia, ink, [[-.40, .72], [.40, .72], [.34, .38], [.18, .28], [-.18, .28], [-.34, .38]], .02);
      both((side, lamp) => {
        paint(lamp, ink, [[.46, .58], [.62, .86], [.98, .94], [.98, .62], [.70, .48]]);
        paint(lamp, white, [[.50, .62], [.66, .82], [.94, .88], [.94, .68], [.68, .54]], .03);
        paint(lamp, cool, [[.72, .66], [.88, .78], [.90, .70], [.74, .60]], .042);
        wrap(sideWhite, side, .92, .76, .62, .86);
      });
      plate(fascia, ink, -.55, .55, .08, .2);
    } else if (id === 'vw_id3_pro') {
      // Pupil lamps and a glass bar that stops at the roundel, so the strips stay paired.
      plate(fascia, ink, -.78, .78, .7, .98);
      plate(fascia, glass, -.16, .16, .78, .9, .02);
      both((side, lamp) => {
        paint(lamp, white, [[.18, .76], [.48, .82], [.9, .94], [.86, .84], [.46, .74], [.18, .7]], .03);
        plate(lamp, ink, .7, .84, .22, .5);
        wrap(sideWhite, side, .92, .78, .8, .92);
      });
      badge(.84, .09, chrome, 0x163a66);
      // Upturned intake: the Polo's smile, with an air-curtain dimple at each end.
      plate(fascia, ink, -.62, .62, .06, .18);
      both((_, lamp) => paint(lamp, ink, [[.5, .18], [.7, .28], [.78, .16], [.58, .08]]));
    } else if (id === 'tesla_model_3_highland') {
      both((side, lamp) => {
        paint(lamp, ink, [[.2, .74], [.52, .84], [.99, .94], [.99, .76], [.48, .68], [.2, .66]]);
        paint(lamp, white, [[.24, .78], [.56, .86], [.97, .92], [.95, .82], [.5, .76], [.24, .72]], .03);
        paint(lamp, cool, [[.7, .82], [.88, .855], [.86, .825], [.68, .795]], .042);
        wrap(sideWhite, side, .94, .8, .78, .88);
        plate(lamp, ink, .62, .78, .16, .32);
      });
      plate(fascia, ink, -.48, .48, .08, .2);
    } else if (id === 'tesla_model_y_lr') {
      // One dark slot so the light bar still reads on the white nose. Projectors stay off that white.
      band(ink, 0, 1, .98, .98, .18);
      plate(fascia, white, -.98, .98, .86, .94, .03);
      both((side, lamp) => {
        paint(lamp, ink, [[.58, .58], [.96, .64], [.92, .4], [.66, .42]]);
        plate(lamp, cool, .74, .9, .46, .56, .02);
        plate(lamp, ink, .78, .96, .14, .32);
        wrap(0xd7f3ee, side, .96, .82, .84, .94);
      });
    } else if (id === 'xpeng_g6_lr') {
      // Star-blade: one unbroken bar, thicker at the lamps on the corners.
      band(ink, 0, 1, .95, .99, .22);
      plate(fascia, white, -.97, .97, .84, .93, .03);
      both((side, lamp) => {
        plate(lamp, cool, .78, .92, .48, .58, .02);
        plate(lamp, ink, .55, .9, .16, .36);
        wrap(sideWhite, side, .96, .82, .82, .94);
      });
    } else if (id === 'kia_ev6_gtline') {
      // Tiger face: the slit kicks up at the outside over a black nose panel.
      plate(fascia, ink, -.42, .42, .52, .8);
      both((side, lamp) => {
        paint(lamp, ink, [[.4, .7], [.62, .8], [.98, .96], [.98, .78], [.58, .64], [.36, .62]]);
        paint(lamp, white, [[.44, .74], [.66, .82], [.96, .92], [.94, .84], [.6, .74], [.44, .68]], .03);
        paint(lamp, cool, [[.78, .8], [.9, .86], [.88, .8], [.74, .76]], .042);
        paint(lamp, ink, [[.4, .14], [.78, .22], [.86, .42], [.5, .34]]);
        wrap(sideWhite, side, .94, .78, .76, .9);
      });
      plate(fascia, 0xb9aaa2, -.36, .36, .46, .5, .02);
    } else if (id === 'vw_id7_tourer') {
      // IQ.Light slit with a hooked outer lamp, and the GTX's deeper corner intakes.
      band(ink, 0, 1, .94, .98, .16);
      plate(fascia, white, -.96, .96, .86, .93, .03);
      both((side, lamp) => {
        paint(lamp, white, [[.55, .84], [.82, .9], [.98, .96], [.96, .86], [.7, .8]], .04);
        paint(lamp, ink, [[.48, .16], [.86, .24], [.8, .48], [.46, .38]]);
        wrap(sideWhite, side, .94, .8, .82, .94);
      });
      badge(.84, .075, chrome, 0x163a66);
    } else if (id === 'porsche_taycan') {
      // Four separated LEDs in each housing. The air curtains drop below them.
      both((side, lamp) => {
        const hood: Surface = (u, z, lift) => deck(side * u, z, lift);
        paint(hood, ink, [[.5, .8], [.66, .98], [.98, .96], [.99, .78], [.7, .74]]);
        for (const x of [.62, .82]) for (const z of [.84, .92]) plate(hood, white, x, x + .09, z, z + .04, .03);
        paint(lamp, ink, [[.55, .78], [.98, .86], [.9, .18], [.62, .22]]);
        paint(lamp, 0x10161c, [[.6, .7], [.86, .76], [.78, .24], [.58, .28]], .02);
        wrap(0xd7f3ee, side, .9, .74, .7, .86);
      });
      plate(fascia, ink, -.42, .42, .06, .22);
      const crest: Surface = (u, z, lift) => deck(u, z, lift);
      paint(crest, 0xc6a15a, [[0, .74], [-.06, .7], [-.055, .64], [0, .61], [.055, .64], [.06, .7]], .04);
      paint(crest, 0x6e1420, [[0, .71], [-.03, .68], [0, .65], [.03, .68]], .05);
    }
  }

  function paintRear(): void {
    if (id === 'mg4_standard') {
      // Full-width constellation bar, broken by the octagon, with the Y dropping to the corners.
      band(ink, 0, 1, .96, .9, .28);
      band(ruby, .12, 1, .9, .86, .16, .02);
      band(red, .16, .96, .88, .84, .07, .034);
      both((side, lamp) => {
        paint(lamp, red, [[.55, .86], [.9, .9], [.98, .7], [.78, .74]], .04);
        wrap(sideRed, side, -.9, -.76, .7, .88);
      });
      badge(.78, .08, chrome, ink);
      plate(fascia, red, -.06, .06, .16, .26, .03);
    } else if (id === 'tesla_model_s_2015') {
      // Separate clusters. The chrome strip between them is the 2012–2016 trunk, not a light bar.
      plate(fascia, chrome, -.42, .42, .7, .8, .02);
      both((side, lamp) => {
        paint(lamp, ink, [[.4, .62], [.58, .9], [.98, .96], [.98, .66], [.62, .56]]);
        paint(lamp, ruby, [[.46, .66], [.62, .86], [.94, .9], [.94, .7], [.64, .62]], .02);
        paint(lamp, red, [[.52, .7], [.66, .82], [.88, .84], [.86, .72], [.64, .66]], .036);
        wrap(sideRed, side, -.92, -.76, .66, .86);
      });
    } else if (id === 'vw_id3_pro') {
      // Glass crossbar in a darker red, plus two rectangular LEDs at each end.
      band(ink, 0, 1, .96, .9, .34);
      plate(fascia, 0x7a2430, -.4, .4, .7, .8, .02);
      both((side, lamp) => {
        for (const x of [.46, .72]) {
          plate(lamp, ruby, x, x + .18, .66, .88, .02);
          plate(lamp, red, x + .03, x + .15, .7, .84, .036);
        }
        wrap(ruby, side, -.92, -.78, .68, .84);
      });
      badge(.9, .07, chrome, 0x163a66);
    } else if (id === 'tesla_model_3_highland') {
      // Thin bar across the deck lid. Each end is an open C that hooks inward.
      band(ink, 0, 1, .94, .88, .16);
      band(red, 0, .98, .9, .86, .07, .03);
      both((side, lamp) => {
        paint(lamp, ink, [[.62, .86], [.98, .9], [.98, .4], [.78, .4], [.84, .7], [.62, .74]]);
        paint(lamp, red, [[.7, .84], [.94, .86], [.94, .48], [.84, .48], [.88, .72], [.72, .74]], .03);
        wrap(sideRed, side, -.9, -.76, .5, .84);
      });
    } else if (id === 'tesla_model_y_lr') {
      // The lamp is hidden. One reflected red band sits under the dark lip of the hatch.
      band(ink, 0, 1, .98, .94, .3);
      band(ruby, 0, .98, .86, .82, .16, .02);
      band(red, 0, .96, .82, .78, .07, .036);
      both((side) => wrap(ruby, side, -.94, -.8, .7, .84));
      plate(fascia, ink, -.7, .7, .16, .28);
    } else if (id === 'xpeng_g6_lr') {
      band(ink, 0, 1, .94, .88, .2);
      plate(fascia, red, -.96, .96, .74, .84, .03);
      both((side, lamp) => {
        paint(lamp, red, [[.6, .74], [.96, .84], [.98, .62], [.72, .6]], .04);
        wrap(sideRed, side, -.92, -.76, .64, .84);
      });
    } else if (id === 'kia_ev6_gtline') {
      // The bar is the start of the blade that continues down the rear haunch.
      band(ink, 0, 1, .96, .99, .18);
      band(red, 0, .98, .93, .97, .07, .03);
      both((side, lamp) => {
        paint(lamp, red, [[.7, .9], [.98, .98], [.98, .7], [.82, .78]], .04);
        wrap(sideRed, side, -.96, -.7, .55, .92);
      });
      plate(fascia, 0xb9aaa2, -.7, .7, .34, .4, .02);
      plate(fascia, ink, -.55, .55, .1, .28);
    } else if (id === 'vw_id7_tourer') {
      band(ink, 0, 1, .9, .84, .16);
      plate(fascia, red, -.97, .97, .74, .82, .03);
      both((side, lamp) => {
        paint(lamp, red, [[.62, .74], [.96, .82], [.94, .6], [.7, .58]], .04);
        wrap(sideRed, side, -.94, -.8, .62, .8);
      });
      plate(fascia, chrome, -.6, .6, .16, .22, .02);
      badge(.86, .07, chrome, 0x163a66);
    } else if (id === 'porsche_taycan') {
      // Dark glass panel, a thin bar, and a low diffuser between the haunches.
      band(ink, 0, 1, .86, .8, .2);
      plate(fascia, red, -.9, -.14, .7, .76, .03);
      plate(fascia, red, .14, .9, .7, .76, .03);
      plate(fascia, chrome, -.12, .12, .7, .76, .034);
      both((side, lamp) => {
        wrap(sideRed, side, -.9, -.74, .62, .78);
        paint(lamp, ink, [[.35, .16], [.42, .42], [.5, .42], [.46, .16]], .02);
      });
      plate(fascia, ink, -.7, .7, .06, .2);
    }
  }
}
