import type { VehicleSpec } from '../types';

export type ShowroomPoint = readonly [x: number, height: number, z: number];

export const SHOWROOM_WIDTH = 352;
export const SHOWROOM_HEIGHT = 256;
export const SHOWROOM_CAMERA = {
  x: SHOWROOM_WIDTH / 2, y: 170, scale: 36,
  pitch: Math.PI * 14 / 180, distance: 6.6, platformRadius: 3.14
};

// Shared panel breaks. Lamp polygons are split on these creases before they are mapped.
export const SHOWROOM_RIBS = [-1, -.9, -.72, -.42, 0, .42, .72, .9, 1] as const;

// Stations run from the rear (-1) to the nose (+1), in fractions of half-length.
// The deck carries the window sill and bonnet. The canopy traces the glass and roof above it.
type DeckStation = readonly [position: number, halfBreadth: number, deckMetres: number];
// A zero canopy height terminates the windscreen or rear window on the local deck surface.
type CanopyStation = readonly [position: number, fractionOfHeight: number, halfBreadth: number];
export type ShowroomWheel = 'five' | 'turbine' | 'aero' | 'blade' | 'star';

// Cross-section character. The crest is the fender peak, as a fraction of half-width.
interface BodyShape {
  crest: number;
  crown: number; // metres of centreline dome above the deck station
  wrap: number; // how far the corners trail the centre of the nose and tail
  taper: number; // |z| fraction where that wrap begins
  round: number; // 0 taut, 1 rounded flank
  cladding: number; // dark rocker height in metres
  shoulder: number; // inward tuck of the flank, metres per metre of drop
}

interface Model {
  dimensions: readonly [length: number, width: number, height: number, wheelbase: number];
  frontOverhang: number; // mm, positions both axles relative to the bumpers
  wheels: readonly [trackMm: number, tireRadiusMm: number, rimInches: number, spokes: number, bladeWidth: number];
  wheel: ShowroomWheel;
  deck: readonly DeckStation[];
  canopy: readonly CanopyStation[];
  // Indices of the rear and front roof headers, and the extent of the side glazing.
  headers: readonly [rear: number, front: number];
  sideGlass: readonly [rearEnd: number, quarterPillar: number | null, bPillar: number, frontEnd: number];
  glassRoof: boolean;
  fenderRise: number;
  shape: BodyShape;
}

const MODELS: Record<string, Model> = {
  // Sharp compact hatch: split lamps, kicked shoulder, split roof wing.
  mg4_standard: {
    dimensions: [4287, 1836, 1504, 2705], frontOverhang: 830, wheels: [1550, 327, 17, 5, .48], wheel: 'five',
    deck: [[-1, .84, .96], [-.78, .99, 1.05], [-.48, 1, 1.02], [-.05, .99, .96], [.28, .98, .90], [.55, .97, .80], [.82, .90, .68], [1, .78, .58]],
    canopy: [[-.94, 0, .82], [-.78, .88, .78], [-.64, .97, .74], [-.32, 1, .74], [.02, .995, .73], [.20, .94, .72], [.40, .62, .78], [.56, 0, .84]],
    headers: [2, 5], sideGlass: [-.68, -.46, -.06, .50], glassRoof: false, fenderRise: .11,
    shape: { crest: .90, crown: .02, wrap: .9, taper: .80, round: .22, cladding: .055, shoulder: .07 }
  },
  // 2015 liftback: long bonnet, oval nose, fastback and a panoramic roof.
  tesla_model_s_2015: {
    dimensions: [4970, 1964, 1445, 2960], frontOverhang: 950, wheels: [1660, 351, 19, 10, .28], wheel: 'turbine',
    deck: [[-1, .78, .82], [-.82, .97, .92], [-.55, 1, .96], [-.12, .96, .92], [.22, .98, .90], [.52, .99, .84], [.78, .94, .70], [1, .76, .56]],
    canopy: [[-.86, 0, .80], [-.68, .72, .74], [-.50, .90, .70], [-.22, .985, .68], [.02, 1, .67], [.18, .94, .68], [.34, .55, .76], [.50, 0, .84]],
    headers: [2, 5], sideGlass: [-.72, -.46, -.08, .44], glassRoof: true, fenderRise: .085,
    shape: { crest: .84, crown: .045, wrap: 1.25, taper: .78, round: .72, cladding: 0, shoulder: .065 }
  },
  // ID. Polo, not an ID.3: short bonnet, round nose, upright hatch, wide C-pillar.
  vw_id3_pro: {
    dimensions: [4053, 1816, 1530, 2592], frontOverhang: 740, wheels: [1535, 326, 18, 5, .55], wheel: 'five',
    deck: [[-1, .90, 1.04], [-.80, 1, 1.06], [-.42, .99, 1.01], [.05, .98, .98], [.38, .99, .94], [.62, 1, .88], [.84, .96, .80], [1, .88, .74]],
    canopy: [[-.98, 0, .88], [-.90, .86, .84], [-.80, .975, .80], [-.46, 1, .79], [.04, .995, .78], [.26, .95, .76], [.46, .55, .82], [.64, 0, .86]],
    headers: [2, 5], sideGlass: [-.62, null, -.02, .58], glassRoof: false, fenderRise: .045,
    shape: { crest: .82, crown: .05, wrap: 1.2, taper: .76, round: .88, cladding: .05, shoulder: .055 }
  },
  // Highland: low aero nose, thin blades, fastback and an open-C tail.
  tesla_model_3_highland: {
    dimensions: [4720, 1850, 1441, 2875], frontOverhang: 875, wheels: [1580, 334, 18, 7, .72], wheel: 'aero',
    deck: [[-1, .82, .86], [-.80, .98, .94], [-.52, 1, .93], [-.08, .97, .88], [.28, .98, .86], [.55, .99, .80], [.80, .92, .64], [1, .74, .52]],
    canopy: [[-.84, 0, .82], [-.66, .74, .76], [-.46, .92, .70], [-.18, .99, .69], [.02, 1, .68], [.20, .94, .69], [.38, .5, .78], [.54, 0, .84]],
    headers: [2, 5], sideGlass: [-.68, -.48, -.12, .48], glassRoof: true, fenderRise: .065,
    shape: { crest: .88, crown: .018, wrap: 1.05, taper: .84, round: .4, cladding: 0, shoulder: .06 }
  },
  // Juniper: taller belt than the Model 3, flat nose, light bar and a high liftgate.
  tesla_model_y_lr: {
    dimensions: [4790, 1921, 1624, 2890], frontOverhang: 885, wheels: [1640, 359, 19, 7, .78], wheel: 'aero',
    deck: [[-1, .90, 1.08], [-.84, .99, 1.16], [-.58, 1, 1.12], [-.16, .99, 1.06], [.22, 1, 1.02], [.50, 1, .94], [.78, .96, .80], [1, .86, .70]],
    canopy: [[-.96, 0, .86], [-.86, .84, .82], [-.68, .95, .76], [-.36, .99, .74], [-.04, 1, .73], [.18, .96, .73], [.42, .5, .80], [.66, 0, .86]],
    headers: [2, 5], sideGlass: [-.80, -.52, -.08, .58], glassRoof: true, fenderRise: .07,
    shape: { crest: .91, crown: .02, wrap: .62, taper: .88, round: .28, cladding: .065, shoulder: .08 }
  },
  // Coupe-SUV: high roof that falls toward a full-width blade lamp.
  xpeng_g6_lr: {
    dimensions: [4753, 1920, 1650, 2890], frontOverhang: 890, wheels: [1635, 365, 20, 5, .5], wheel: 'five',
    deck: [[-1, .86, 1.02], [-.82, .99, 1.10], [-.50, 1, 1.05], [-.05, .99, .99], [.32, 1, .96], [.58, 1, .90], [.82, .95, .80], [1, .84, .72]],
    canopy: [[-.92, 0, .84], [-.76, .78, .80], [-.58, .93, .76], [-.28, .985, .74], [.06, 1, .74], [.22, .95, .73], [.44, .48, .80], [.66, 0, .84]],
    headers: [2, 5], sideGlass: [-.78, -.52, -.12, .56], glassRoof: true, fenderRise: .05,
    shape: { crest: .88, crown: .03, wrap: .95, taper: .82, round: .48, cladding: .05, shoulder: .065 }
  },
  // GT-line: rising belt, sharp haunch, tiger-face lamps and a blade that runs down the quarter.
  kia_ev6_gtline: {
    dimensions: [4680, 1880, 1550, 2900], frontOverhang: 830, wheels: [1620, 365, 20, 5, .36], wheel: 'star',
    deck: [[-1, .86, 1.06], [-.84, 1, 1.14], [-.52, 1, 1.04], [-.10, .98, .95], [.32, .99, .90], [.58, 1, .84], [.82, .94, .74], [1, .78, .62]],
    canopy: [[-.94, 0, .84], [-.78, .82, .78], [-.60, .96, .73], [-.32, .995, .73], [.04, 1, .74], [.22, .95, .73], [.44, .5, .80], [.62, 0, .84]],
    headers: [2, 5], sideGlass: [-.76, -.50, -.06, .56], glassRoof: false, fenderRise: .13,
    shape: { crest: .93, crown: .012, wrap: .7, taper: .78, round: .16, cladding: .035, shoulder: .085 }
  },
  // Estate: roof held high to an upright tail, cargo quarter and roof rails.
  vw_id7_tourer: {
    dimensions: [4961, 1862, 1551, 2966], frontOverhang: 965, wheels: [1575, 350, 19, 10, .34], wheel: 'turbine',
    deck: [[-1, .86, .98], [-.84, .99, 1.02], [-.48, 1, 1.00], [-.05, .985, .97], [.30, .99, .92], [.55, 1, .84], [.80, .94, .72], [1, .78, .60]],
    canopy: [[-.985, 0, .84], [-.93, .84, .80], [-.86, .96, .76], [-.55, .995, .75], [-.08, 1, .75], [.16, .96, .73], [.36, .52, .80], [.56, 0, .84]],
    headers: [2, 5], sideGlass: [-.90, -.70, -.02, .48], glassRoof: true, fenderRise: .055,
    shape: { crest: .86, crown: .03, wrap: .85, taper: .82, round: .45, cladding: .04, shoulder: .06 }
  },
  // 2020 Turbo: lowest roof, long nose, wide haunches, four-point lamps.
  porsche_taycan: {
    dimensions: [4963, 1966, 1379, 2900], frontOverhang: 990, wheels: [1670, 357, 21, 5, .3], wheel: 'blade',
    deck: [[-1, .84, .78], [-.82, .99, .90], [-.56, 1, .93], [-.16, .90, .82], [.20, .94, .78], [.48, .98, .72], [.72, 1, .64], [.90, .96, .56], [1, .86, .48]],
    canopy: [[-.80, 0, .78], [-.64, .74, .70], [-.48, .93, .64], [-.24, .99, .63], [-.02, 1, .62], [.10, .94, .64], [.26, .45, .74], [.42, 0, .82]],
    headers: [2, 5], sideGlass: [-.62, -.46, -.14, .34], glassRoof: true, fenderRise: .24,
    shape: { crest: .95, crown: .04, wrap: .85, taper: .74, round: .18, cladding: 0, shoulder: .09 }
  }
};

export function showroomProfile(vehicle: Pick<VehicleSpec, 'id'>) {
  const model = MODELS[vehicle.id];
  if (!model) throw new Error(`Missing showroom model for ${vehicle.id}`);
  const [length, width, height, wheelbase] = model.dimensions;
  const [track, radius, rimInches, spokes, bladeWidth] = model.wheels;
  const frontAxle = (length / 2 - model.frontOverhang) / 1000;
  return {
    ...model, halfLength: length / 2000, halfWidth: width / 2000, roof: height / 1000,
    frontAxle, rearAxle: frontAxle - wheelbase / 1000, halfTrack: track / 2000, tire: radius / 1000,
    rim: rimInches * .0254 / 2, spokes, bladeWidth
  };
}

export type ShowroomProfile = ReturnType<typeof showroomProfile>;

export function showroomProjection(yaw: number, heightSign = 1) {
  const { x, y, scale, pitch, distance } = SHOWROOM_CAMERA;
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  return ([width, height, length]: ShowroomPoint) => {
    const along = length * cosYaw - width * sinYaw;
    const z = height * heightSign;
    // Reciprocal camera distance is affine in screen space, including in the mirror.
    const depth = distance / (distance - along * cosPitch - z * sinPitch);
    return {
      x: x + scale * depth * (width * cosYaw + length * sinYaw),
      y: y + scale * depth * (along * sinPitch - z * cosPitch),
      depth
    };
  };
}

/** Exact screen ellipse of the ground circle under the showroom projection. */
export function showroomDeck() {
  const { x, y, scale, pitch, distance, platformRadius } = SHOWROOM_CAMERA;
  const k = platformRadius * Math.cos(pitch) / distance;
  const ry = scale * platformRadius * Math.sin(pitch) / (1 - k * k);
  return { x, y: y + k * ry, rx: scale * platformRadius / Math.sqrt(1 - k * k), ry };
}

export function wheelContacts(profile: ShowroomProfile): ShowroomPoint[] {
  return [-1, 1].flatMap(side => [profile.rearAxle, profile.frontAxle].map(z => [side * profile.halfTrack, 0, z] as const));
}
