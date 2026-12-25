// Grumman F-14D Super Tomcat – Modular Weapons, Pylons, M61A1 Vulcan & Interactive Missile Launch
// Shared between the F-14D single-aircraft explainer (detailLevel: 'high') and USS Nimitz (detailLevel: 'low').
// CONSTRUCTION RULE: Zero pylons on swinging wings — all external stores mount strictly on the fixed
// fuselage tunnel (Stations 3–6), fixed wing-glove pylons (Stations 1A/1B, 8A/8B), and fixed intake nacelles (2, 7).

import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

export const F14_LOADOUTS = Object.freeze({
  cap222: {
    id: 'cap222',
    label: 'CAP 2-2-2 (Standard)',
    shortLabel: 'CAP 2-2-2',
    summary: '2× AIM-54C · 2× AIM-7M · 2× AIM-9M · 2× Tanks',
    tanks: true,
    glovePylons: true,
    palletsFront: true,
    palletsRear: true,
    stations: {
      st3: 'aim54', st6: 'aim54',
      st4: 'aim7',  st5: 'aim7',
      st1a: 'aim9', st8a: 'aim9',
      st1b: null,   st8b: null
    }
  },
  heavy_intercept: {
    id: 'heavy_intercept',
    label: 'Heavy Intercept (6× Phoenix)',
    shortLabel: '6× Phoenix',
    summary: '6× AIM-54C Phoenix · 2× AIM-9M · 2× Tanks',
    tanks: true,
    glovePylons: true,
    palletsFront: true,
    palletsRear: true,
    stations: {
      st3: 'aim54', st6: 'aim54',
      st4: 'aim54', st5: 'aim54',
      st1b: 'aim54', st8b: 'aim54',
      st1a: 'aim9', st8a: 'aim9'
    }
  },
  bombcat: {
    id: 'bombcat',
    label: 'Bombcat (Strike)',
    shortLabel: 'Bombcat',
    summary: '2× GBU-12/16 · LANTIRN Pod · 2× AIM-9M · 2× Tanks',
    tanks: true,
    glovePylons: true,
    palletsFront: true,
    palletsRear: false,
    stations: {
      st3: 'gbu', st6: 'gbu',
      st4: null,  st5: null,
      st1b: null, st8b: 'lantirn',
      st1a: 'aim9', st8a: 'aim9'
    }
  },
  clean: {
    id: 'clean',
    label: 'Clean (Keine Außenlasten)',
    shortLabel: 'Clean',
    summary: 'Saubere Konfiguration ohne Außenlasten',
    tanks: false,
    glovePylons: false,
    palletsFront: false,
    palletsRear: false,
    stations: {
      st3: null, st6: null, st4: null, st5: null,
      st1b: null, st8b: null, st1a: null, st8a: null
    }
  },
  // Lightweight carrier parked deck presets (USS Nimitz)
  deck_light: {
    id: 'deck_light',
    label: 'Deck Standby (2× AIM-9 + Tanks)',
    shortLabel: 'Deck Light',
    summary: '2× AIM-9M · 2× Zusatztanks',
    tanks: true,
    glovePylons: true,
    palletsFront: false,
    palletsRear: false,
    stations: {
      st3: null, st6: null, st4: null, st5: null,
      st1b: null, st8b: null, st1a: 'aim9', st8a: 'aim9'
    }
  },
  tanks_only: {
    id: 'tanks_only',
    label: 'Ferry / Deck Tanks Only',
    shortLabel: 'Tanks',
    summary: '2× Zusatztanks + leere Wing-Glove-Pylone',
    tanks: true,
    glovePylons: true,
    palletsFront: false,
    palletsRear: false,
    stations: {
      st3: null, st6: null, st4: null, st5: null,
      st1b: null, st8b: null, st1a: null, st8a: null
    }
  }
});

// Fixed airframe hardpoint coordinates (1 unit = 1 m; strictly clear of 20°–75° wing sweep & gear)
export const F14_HARDPOINTS = Object.freeze({
  st3:  { x:  0.85, y: -0.72, z: -0.48, launchType: 'drop', station: 'Station 3 (Tunnel Backbord vorne)' },
  st6:  { x:  0.85, y: -0.72, z:  0.48, launchType: 'drop', station: 'Station 6 (Tunnel Steuerbord vorne)' },
  st4:  { x: -3.55, y: -0.72, z: -0.48, launchType: 'drop', station: 'Station 4 (Tunnel Backbord hinten)' },
  st5:  { x: -3.55, y: -0.72, z:  0.48, launchType: 'drop', station: 'Station 5 (Tunnel Steuerbord hinten)' },
  st1b: { x:  0.42, y: -0.55, z: -2.18, launchType: 'drop', station: 'Station 1B (Wing-Glove Backbord)' },
  st8b: { x:  0.42, y: -0.55, z:  2.18, launchType: 'drop', station: 'Station 8B (Wing-Glove Steuerbord)' },
  st1a: { x:  0.62, y:  0.00, z: -2.46, launchType: 'rail', station: 'Station 1A (Sidewinder-Schiene Backbord)' },
  st8a: { x:  0.62, y:  0.00, z:  2.46, launchType: 'rail', station: 'Station 8A (Sidewinder-Schiene Steuerbord)' }
});

// Authentic Grumman F-14D cranked supersonic airfoil wing-glove pylon specification.
// Upper root embeds cleanly into the fixed GLB wing-glove underside (zero air gap, strictly below upper skin).
// The compact upper shoulder pylon terminates cleanly beside the Sidewinder (y = -0.07); the streamlined
// lower LAU-93 / LANTIRN adapter attaches ONLY on sides carrying a Station 1B / 8B store.
export const F14_GLOVE_PYLON_SPEC = Object.freeze({
  zRoot: 2.08,
  zBottom: 2.18,
  maxHalfWidth: 0.050,
  rootRear:  Object.freeze({ x: -0.34, y: 0.42 }),
  rootFront: Object.freeze({ x:  1.70, y: 0.53 }),
  shoulderBottomY: -0.07,
  lowerAdapterBottomY: -0.35,
  railY: 0.00
});

// Firing priority order (fires Phoenix -> Sparrow -> Sidewinder -> GBU)
const FIRE_ORDER = ['st6', 'st3', 'st8b', 'st1b', 'st5', 'st4', 'st8a', 'st1a'];

const ORDNANCE_CALLOUTS = {
  aim54: { call: 'Fox 3', name: 'AIM-54C Phoenix abgefeuert!' },
  aim7:  { call: 'Fox 1', name: 'AIM-7M Sparrow abgefeuert!' },
  aim9:  { call: 'Fox 2', name: 'AIM-9M Sidewinder abgefeuert!' },
  gbu:   { call: 'Pickle', name: 'GBU-12/16 Paveway II ausgeklinkt!' }
};

function createWeaponMaterials() {
  return {
    missileWhite:    new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.36, metalness: 0.14 }),
    radomeGrey:      new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.44, metalness: 0.18 }),
    finDark:         new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.48, metalness: 0.55, side: THREE.DoubleSide }),
    bandYellow:      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42, metalness: 0.12 }),
    bandBrown:       new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.50, metalness: 0.15 }),
    seekerDark:      new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.20, metalness: 0.85 }),
    glovePylonWhite: new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.56, metalness: 0.14 }),
    pylonGrey:       new THREE.MeshStandardMaterial({ color: 0x7f8a98, roughness: 0.58, metalness: 0.25 }),
    tankGrey:     new THREE.MeshStandardMaterial({ color: 0x939eab, roughness: 0.56, metalness: 0.18 }),
    tankStripe:   new THREE.MeshStandardMaterial({ color: 0x5c6673, roughness: 0.62, metalness: 0.20 }),
    bombOlive:    new THREE.MeshStandardMaterial({ color: 0x4b5542, roughness: 0.68, metalness: 0.22 }),
    lantirnDark:  new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.48, metalness: 0.42 }),
    gunMetal:     new THREE.MeshStandardMaterial({ color: 0x2f3640, roughness: 0.32, metalness: 0.86 }),
    ammoBrass:    new THREE.MeshStandardMaterial({ color: 0xb89146, roughness: 0.34, metalness: 0.82 }),
    ventBlack:    new THREE.MeshStandardMaterial({ color: 0x11151b, roughness: 0.90, metalness: 0.10 }),
    exhaustFlare: new THREE.MeshBasicMaterial({
      color: new THREE.Color(3.2, 2.2, 0.9),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }),
    smokePuff: new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    })
  };
}

/** Helper: crossed fin pair (X-configuration at 45°, ultra-clean in both high and low detail) */
function addCrossedFins(parent, xPos, length, span, thickness, mat, rotOffset = Math.PI / 4) {
  const finGeo = new THREE.BoxGeometry(length, span, thickness);
  const f1 = new THREE.Mesh(finGeo, mat);
  f1.position.x = xPos;
  f1.rotation.x = rotOffset;
  const f2 = new THREE.Mesh(finGeo, mat);
  f2.position.x = xPos;
  f2.rotation.x = rotOffset + Math.PI / 2;
  parent.add(f1, f2);
}

/** AIM-54C Phoenix: robust white body (3.96 m, Ø 0.38 m), grey nose, 4 long mid-fins + 4 tail fins, yellow & brown bands */
function buildAim54(wm, isHigh) {
  const g = new THREE.Group();
  g.name = 'AIM54C_Phoenix';
  const segs = isHigh ? 14 : 6;
  const bodyLen = 3.16;
  const r = 0.19;

  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyLen, segs), wm.missileWhite);
  body.rotation.z = -Math.PI / 2;
  body.position.x = -0.22;
  g.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(r, 0.82, segs), wm.radomeGrey);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = bodyLen * 0.5 - 0.22 + 0.41;
  g.add(nose);

  // 4 long cropped-delta mid-body wings + 4 short tail control fins
  addCrossedFins(g, -0.25, 1.55, 0.90, isHigh ? 0.024 : 0.02, wm.missileWhite);
  addCrossedFins(g, -1.62, 0.34, 0.86, isHigh ? 0.022 : 0.02, wm.finDark);

  if (isHigh) {
    // Yellow warhead band & brown rocket motor band
    const yBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.004, 0.10, segs), wm.bandYellow);
    yBand.rotation.z = -Math.PI / 2;
    yBand.position.x = 0.78;
    const bBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.004, 0.12, segs), wm.bandBrown);
    bBand.rotation.z = -Math.PI / 2;
    bBand.position.x = -0.75;
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.12, segs), wm.finDark);
    nozzle.rotation.z = -Math.PI / 2;
    nozzle.position.x = -1.84;
    g.add(yBand, bBand, nozzle);
  }
  return g;
}

/** AIM-7M Sparrow: slender white body (3.66 m, Ø 0.20 m), 4 delta mid-fins + 4 tail fins */
function buildAim7(wm, isHigh) {
  const g = new THREE.Group();
  g.name = 'AIM7M_Sparrow';
  const segs = isHigh ? 12 : 6;
  const bodyLen = 2.95;
  const r = 0.105;

  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyLen, segs), wm.missileWhite);
  body.rotation.z = -Math.PI / 2;
  body.position.x = -0.18;
  g.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(r, 0.72, segs), wm.radomeGrey);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = bodyLen * 0.5 - 0.18 + 0.36;
  g.add(nose);

  addCrossedFins(g, -0.05, 0.62, 0.96, isHigh ? 0.018 : 0.016, wm.finDark);
  addCrossedFins(g, -1.52, 0.34, 0.76, isHigh ? 0.018 : 0.016, wm.finDark);

  if (isHigh) {
    const yBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, 0.08, segs), wm.bandYellow);
    yBand.rotation.z = -Math.PI / 2;
    yBand.position.x = 0.55;
    const bBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, 0.09, segs), wm.bandBrown);
    bBand.rotation.z = -Math.PI / 2;
    bBand.position.x = -0.82;
    g.add(yBand, bBand);
  }
  return g;
}

/** AIM-9M Sidewinder: very slender (2.85 m, Ø 0.13 m), dark IR seeker head, 4 small front canards, 4 larger rear fins */
function buildAim9(wm, isHigh) {
  const g = new THREE.Group();
  g.name = 'AIM9M_Sidewinder';
  const segs = isHigh ? 12 : 6;
  const bodyLen = 2.65;
  const r = 0.065;

  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyLen, segs), wm.missileWhite);
  body.rotation.z = -Math.PI / 2;
  g.add(body);

  const seeker = new THREE.Mesh(new THREE.SphereGeometry(r * 0.98, segs, isHigh ? 8 : 5), wm.seekerDark);
  seeker.position.x = bodyLen * 0.5;
  g.add(seeker);

  addCrossedFins(g, 0.92, 0.24, 0.38, 0.012, wm.finDark);
  addCrossedFins(g, -1.12, 0.38, 0.62, 0.014, wm.finDark);

  if (isHigh) {
    const yBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, 0.07, segs), wm.bandYellow);
    yBand.rotation.z = -Math.PI / 2;
    yBand.position.x = 0.42;
    g.add(yBand);
  }
  return g;
}

/** GBU-12/16 Paveway II Laser-Guided Bomb (olive body, seeker nose, cruciform tail fins) */
function buildGbu(wm, isHigh) {
  const g = new THREE.Group();
  g.name = 'GBU_Paveway';
  const segs = isHigh ? 12 : 6;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 2.25, segs), wm.bombOlive);
  body.rotation.z = -Math.PI / 2;
  body.position.x = -0.10;
  g.add(body);

  const seeker = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.56, segs), wm.finDark);
  seeker.rotation.z = -Math.PI / 2;
  seeker.position.x = 1.30;
  g.add(seeker);

  const tailCone = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.15, 0.62, segs), wm.bombOlive);
  tailCone.rotation.z = -Math.PI / 2;
  tailCone.position.x = -1.52;
  g.add(tailCone);

  addCrossedFins(g, 0.95, 0.26, 0.46, 0.016, wm.finDark);
  addCrossedFins(g, -1.62, 0.52, 0.82, 0.018, wm.bombOlive);

  if (isHigh) {
    const yBand = new THREE.Mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.09, segs), wm.bandYellow);
    yBand.rotation.z = -Math.PI / 2;
    yBand.position.x = 0.68;
    g.add(yBand);
  }
  return g;
}

/** AN/AAQ-14 LANTIRN Targeting Pod (starboard wing-glove station 8B in Bombcat loadout) */
function buildLantirnPod(wm, isHigh) {
  const g = new THREE.Group();
  g.name = 'AN_AAQ14_LANTIRN';
  const segs = isHigh ? 12 : 6;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 2.20, segs), wm.lantirnDark);
  body.rotation.z = -Math.PI / 2;
  body.position.x = -0.15;
  g.add(body);

  const turret = new THREE.Mesh(new THREE.SphereGeometry(0.175, segs, isHigh ? 10 : 6), wm.seekerDark);
  turret.position.x = 0.98;
  g.add(turret);

  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, segs), wm.radomeGrey);
  lens.rotation.z = -Math.PI / 2;
  lens.position.set(1.13, -0.02, 0);
  g.add(lens);
  return g;
}

/** 267-gal Under-Intake Drop Tank (Stations 2 & 7 directly below intakes) */
function buildDropTank(wm, isHigh) {
  const g = new THREE.Group();
  const segs = isHigh ? 14 : 7;
  const r = 0.23;
  const len = 3.20;

  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, segs), wm.tankGrey);
  cyl.rotation.z = -Math.PI / 2;
  g.add(cyl);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(r, 0.88, segs), wm.tankGrey);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = len * 0.5 + 0.44;
  g.add(nose);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(r, 0.78, segs), wm.tankGrey);
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -(len * 0.5 + 0.39);
  g.add(tail);

  // Subtle pylon strut up to intake floor (y = -0.59 vs tank y = -0.94 -> 0.35 m)
  const strut = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.24, 0.10), wm.pylonGrey);
  strut.position.set(0.0, 0.26, 0);
  g.add(strut);

  if (isHigh) {
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.004, 0.22, segs), wm.tankStripe);
    stripe.rotation.z = -Math.PI / 2;
    stripe.position.x = 0.85;
    g.add(stripe);
  }
  return g;
}

/** Internal + External M61A1 Vulcan 20mm Rotary Cannon (detailLevel: 'high' only) */
function buildM61Vulcan(wm) {
  const root = new THREE.Group();
  root.name = 'm61a1Vulcan';

  // 1. External port-bow muzzle slot & 4 gas-vent gills (always visible on exterior/cutaway/xray)
  const exteriorGroup = new THREE.Group();
  const muzzleSlot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.07), wm.ventBlack);
  muzzleSlot.position.set(6.95, 0.16, -0.60);
  muzzleSlot.rotation.y = 0.14;
  exteriorGroup.add(muzzleSlot);

  for (let i = 0; i < 4; i++) {
    const gill = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.13, 0.04), wm.ventBlack);
    gill.position.set(6.48 - i * 0.12, 0.18, -0.66 - i * 0.012);
    exteriorGroup.add(gill);
  }
  root.add(exteriorGroup);

  // 2. Internal 6-barrel Gatling cluster + 675-round cylindrical ammo drum (visible in Cutaway, X-Ray, Skeleton)
  const internalGroup = new THREE.Group();
  const barrelCluster = new THREE.Group();
  barrelCluster.position.set(6.05, 0.16, -0.46);
  const barrelLen = 1.52;
  const barrelGeo = new THREE.CylinderGeometry(0.015, 0.015, barrelLen, 7);
  barrelGeo.rotateZ(-Math.PI / 2);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const barrel = new THREE.Mesh(barrelGeo, wm.gunMetal);
    barrel.position.set(0, Math.sin(ang) * 0.052, Math.cos(ang) * 0.052);
    barrelCluster.add(barrel);
  }
  for (const cx of [-0.55, 0.05, 0.62]) {
    const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.045, 12), wm.pylonGrey);
    clamp.rotation.z = -Math.PI / 2;
    clamp.position.x = cx;
    barrelCluster.add(clamp);
  }
  internalGroup.add(barrelCluster);

  const breech = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.44, 12), wm.gunMetal);
  breech.rotation.z = -Math.PI / 2;
  breech.position.set(5.12, 0.16, -0.46);
  internalGroup.add(breech);

  const ammoDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.84, 16), wm.ammoBrass);
  ammoDrum.rotation.z = -Math.PI / 2;
  ammoDrum.position.set(4.35, 0.05, -0.42);
  internalGroup.add(ammoDrum);

  const feedChute = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.10, 0.16), wm.gunMetal);
  feedChute.position.set(4.82, 0.12, -0.44);
  feedChute.rotation.z = 0.18;
  internalGroup.add(feedChute);

  root.add(internalGroup);
  return { root, exteriorGroup, internalGroup, barrelCluster };
}

function buildOrdnanceMesh(type, wm, isHigh) {
  switch (type) {
    case 'aim54': return buildAim54(wm, isHigh);
    case 'aim7':  return buildAim7(wm, isHigh);
    case 'aim9':  return buildAim9(wm, isHigh);
    case 'gbu':   return buildGbu(wm, isHigh);
    case 'lantirn': return buildLantirnPod(wm, isHigh);
    default: return null;
  }
}

/**
 * Builds the modular F-14D Weapons Assembly (pylons, LAU-93 pallets, drop tanks, missiles, M61A1 Vulcan,
 * and interactive missile launch simulation with drop/ignition/smoke trail & auto-reload).
 *
 * @param {object} options
 * @param {string} [options.loadout='cap222'] Loadout preset id
 * @param {'high'|'low'} [options.detailLevel='high'] Geometry detail level ('low' for USS Nimitz)
 * @param {function} [options.onStatus] Optional callback(message, tone) for launch/reload toasts
 */
export function buildF14WeaponsAssembly({ loadout = 'cap222', detailLevel = 'high', onStatus } = {}) {
  const isHigh = detailLevel !== 'low';
  const wm = createWeaponMaterials();

  const root = new THREE.Group();
  root.name = 'f14WeaponsAssembly';

  // Fixed structural racks (toggled per loadout)
  const palletsFrontGroup = new THREE.Group();
  const palletsRearGroup = new THREE.Group();
  const glovePylonsGroup = new THREE.Group();
  const glovePylonPort = new THREE.Group();
  glovePylonPort.name = 'glovePylonPort';
  const glovePylonStbd = new THREE.Group();
  glovePylonStbd.name = 'glovePylonStbd';
  glovePylonsGroup.add(glovePylonPort, glovePylonStbd);
  const dropTanksGroup = new THREE.Group();
  const storesGroup = new THREE.Group();
  const flightGroup = new THREE.Group(); // Active launched missiles in aircraft-local space

  root.add(palletsFrontGroup, palletsRearGroup, glovePylonsGroup, dropTanksGroup, storesGroup, flightGroup);

  // 1. Flat LAU-93 Phoenix Pallets in Fuselage Tunnel (Stations 3–6)
  // Upper faces embed flush into the GLB tunnel ceiling (front -0.28 m, rear -0.40 m) with bottom held at -0.52 m.
  for (const side of [-1, 1]) {
    const pFront = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.28, 0.44), wm.pylonGrey);
    pFront.position.set(0.85, -0.38, side * 0.48);
    palletsFrontGroup.add(pFront);

    const pRear = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.18, 0.44), wm.pylonGrey);
    pRear.position.set(-3.55, -0.43, side * 0.48);
    palletsRearGroup.add(pRear);
  }

  // 2. Fixed Wing-Glove Pylons (Stations 1A/1B Port & 8A/8B Starboard — NEVER on swinging wings!)
  // Authentic Grumman F-14D cranked supersonic airfoil shoulder pylon:
  // - Razor-tapered symmetric supersonic airfoil cross-section (sharp leading & trailing edge, max ~10 cm wide)
  // - Subtle oblique crank from zRoot (±2.08) to zBottom (±2.18), matching VF-103 matte light gull-grey belly
  // - Compact upper shoulder pylon terminates cleanly at y = -0.07 beside the Sidewinder (zero dangling slab in CAP 2-2-2)
  // - Removable lower LAU-93 / LANTIRN adapter mounts ONLY on sides actually carrying a Station 1B / 8B store!
  const gp = F14_GLOVE_PYLON_SPEC;

  function buildLoftedAirfoilPylon(slices, chordSegs = 10) {
    const ringCount = chordSegs * 2;
    const positions = [];
    const indices = [];

    // Build perimeter rings for each vertical slice: +X (nose) -> +Z (starboard) -> -X (tail) -> -Z (port)
    for (const s of slices) {
      for (let k = 0; k < ringCount; k++) {
        const isStbdSide = k <= chordSegs;
        const u = isStbdSide ? (k / chordSegs) : ((ringCount - k) / chordSegs);
        const x = s.xFront + u * (s.xRear - s.xFront);
        const y = s.yFront + u * (s.yRear - s.yFront);
        const halfW = s.maxHalfWidth * (0.08 + 0.92 * Math.sin(Math.pow(u, 0.72) * Math.PI));
        const sign = (k === 0 || k === chordSegs) ? 0 : (isStbdSide ? +1 : -1);
        positions.push(x, y, s.zCenter + sign * halfW);
      }
    }

    // Connect adjacent vertical slices with outward-facing quads
    for (let si = 0; si < slices.length - 1; si++) {
      const baseA = si * ringCount;
      const baseB = (si + 1) * ringCount;
      for (let k = 0; k < ringCount; k++) {
        const kn = (k + 1) % ringCount;
        const p00 = baseA + k;
        const p01 = baseA + kn;
        const p10 = baseB + k;
        const p11 = baseB + kn;
        indices.push(p00, p01, p11, p00, p11, p10);
      }
    }

    // Top cap (+Y normal)
    const topS = slices[0];
    const topCenterIdx = positions.length / 3;
    positions.push((topS.xFront + topS.xRear) * 0.5, (topS.yFront + topS.yRear) * 0.5, topS.zCenter);
    for (let k = 0; k < ringCount; k++) {
      const kn = (k + 1) % ringCount;
      indices.push(topCenterIdx, kn, k);
    }

    // Bottom cap (-Y normal)
    const botS = slices[slices.length - 1];
    const botBase = (slices.length - 1) * ringCount;
    const botCenterIdx = positions.length / 3;
    positions.push((botS.xFront + botS.xRear) * 0.5, (botS.yFront + botS.yRear) * 0.5, botS.zCenter);
    for (let k = 0; k < ringCount; k++) {
      const kn = (k + 1) % ringCount;
      indices.push(botCenterIdx, botBase + k, botBase + kn);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function buildSweptStubFairing(side, yCenter, zIn, zOut) {
    // Sleek swept horizontal airfoil fairing connecting the shoulder pylon to the LAU-7 rail (4.2 cm thin!)
    const segs = 8;
    const ringCount = segs * 2;
    const stations = [
      { z: side * zIn,  xFront: 1.24, xRear: -0.26, y: yCenter + 0.012, halfH: 0.024 },
      { z: side * zOut, xFront: 1.08, xRear: -0.30, y: yCenter,         halfH: 0.020 }
    ];
    // Order slices by increasing Z so ring winding stays consistently outward on both port & starboard
    if (stations[0].z > stations[1].z) stations.reverse();

    const positions = [];
    const indices = [];
    for (const st of stations) {
      for (let k = 0; k < ringCount; k++) {
        const isTop = k <= segs;
        const u = isTop ? (k / segs) : ((ringCount - k) / segs);
        const x = st.xFront + u * (st.xRear - st.xFront);
        const hh = st.halfH * (0.14 + 0.86 * Math.sin(Math.pow(u, 0.72) * Math.PI));
        const sign = (k === 0 || k === segs) ? 0 : (isTop ? +1 : -1);
        positions.push(x, st.y + sign * hh, st.z);
      }
    }

    // Ring goes +X -> +Y -> -X -> -Y (CCW viewed from +Z); sweep from low Z to high Z -> outward normals
    for (let k = 0; k < ringCount; k++) {
      const kn = (k + 1) % ringCount;
      const a0 = k, a1 = kn, b0 = ringCount + k, b1 = ringCount + kn;
      indices.push(a0, b0, b1, a0, b1, a1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  const lowerAdapterPort = new THREE.Group();
  lowerAdapterPort.name = 'gloveLowerAdapterPort';
  const lowerAdapterStbd = new THREE.Group();
  lowerAdapterStbd.name = 'gloveLowerAdapterStbd';

  const railShoeGeo = new THREE.BoxGeometry(1.82, 0.064, 0.052);
  const railNoseGeo = new THREE.ConeGeometry(0.032, 0.14, 6);
  railNoseGeo.rotateZ(-Math.PI / 2);
  const lowerRackGeo = new THREE.BoxGeometry(1.38, 0.048, 0.095);

  for (const side of [-1, 1]) {
    const sideGroup = side < 0 ? glovePylonPort : glovePylonStbd;
    const lowerGroup = side < 0 ? lowerAdapterPort : lowerAdapterStbd;
    sideGroup.add(lowerGroup);

    // 2a. Sleek upper cranked supersonic airfoil shoulder pylon (always present with glove pylons)
    const shoulderSlices = [
      { xFront: gp.rootFront.x, xRear: gp.rootRear.x, yFront: gp.rootFront.y, yRear: gp.rootRear.y, zCenter: side * gp.zRoot,         maxHalfWidth: gp.maxHalfWidth },
      { xFront: 1.50,           xRear: -0.37,         yFront: 0.24,           yRear: 0.24,          zCenter: side * (gp.zRoot + 0.05), maxHalfWidth: 0.048 },
      { xFront: 1.24,           xRear: -0.40,         yFront: 0.02,           yRear: 0.02,          zCenter: side * (gp.zBottom - 0.01), maxHalfWidth: 0.044 },
      { xFront: 1.10,           xRear: -0.42,         yFront: gp.shoulderBottomY, yRear: gp.shoulderBottomY, zCenter: side * gp.zBottom, maxHalfWidth: 0.034 }
    ];
    const mainPylon = new THREE.Mesh(buildLoftedAirfoilPylon(shoulderSlices, isHigh ? 10 : 6), wm.glovePylonWhite);
    mainPylon.name = side < 0 ? 'glovePylonBladePort' : 'glovePylonBladeStbd';
    sideGroup.add(mainPylon);

    // 2b. Swept aerodynamic LAU-7 Sidewinder stub fairing & slim dark metallic launch rail (Stations 1A / 8A)
    const stubFairing = new THREE.Mesh(
      buildSweptStubFairing(side, gp.railY, gp.zBottom - 0.04, gp.zBottom + 0.20),
      wm.glovePylonWhite
    );
    const railShoe = new THREE.Mesh(railShoeGeo, wm.finDark);
    railShoe.position.set(0.50, gp.railY, side * (gp.zBottom + 0.21));
    const railNose = new THREE.Mesh(railNoseGeo, wm.finDark);
    railNose.position.set(0.50 + 0.91 + 0.07, gp.railY, side * (gp.zBottom + 0.21));
    sideGroup.add(stubFairing, railShoe, railNose);

    // 2c. Modular lower LAU-93 / LANTIRN adapter (toggled ON only when Station 1B / 8B carries a store!)
    const lowerSlices = [
      { xFront: 1.12, xRear: -0.40, yFront: gp.shoulderBottomY + 0.02, yRear: gp.shoulderBottomY + 0.02, zCenter: side * gp.zBottom, maxHalfWidth: 0.040 },
      { xFront: 1.02, xRear: -0.41, yFront: -0.22,                     yRear: -0.22,                     zCenter: side * gp.zBottom, maxHalfWidth: 0.046 },
      { xFront: 0.92, xRear: -0.42, yFront: gp.lowerAdapterBottomY,    yRear: gp.lowerAdapterBottomY,    zCenter: side * gp.zBottom, maxHalfWidth: 0.048 }
    ];
    const lowerBlade = new THREE.Mesh(buildLoftedAirfoilPylon(lowerSlices, isHigh ? 8 : 5), wm.glovePylonWhite);
    const lowerRack = new THREE.Mesh(lowerRackGeo, wm.finDark);
    lowerRack.position.set(0.32, gp.lowerAdapterBottomY - 0.02, side * gp.zBottom);
    lowerGroup.add(lowerBlade, lowerRack);
  }

  // 3. Twin 267-gal Under-Intake Drop Tanks (Stations 2 & 7)
  for (const side of [-1, 1]) {
    const tank = buildDropTank(wm, isHigh);
    tank.position.set(0.35, -0.94, side * 1.44);
    dropTanksGroup.add(tank);
  }

  // 4. Internal + External M61A1 Vulcan (detailLevel: 'high' only)
  const vulcan = isHigh ? buildM61Vulcan(wm) : null;
  if (vulcan) root.add(vulcan.root);

  // Station state map: { id -> { type, mesh, fired, reloadTimer } }
  const stationSlots = new Map();
  const activeProjectiles = [];
  let currentLoadoutId = loadout;
  let currentViewMode = 'exterior';
  let currentDualCutaway = false;

  function isGloveStationCutAway(key) {
    if (currentViewMode !== 'cutaway') return false;
    if (key === 'st8a' || key === 'st8b') return true;
    if (currentDualCutaway && (key === 'st1a' || key === 'st1b')) return true;
    return false;
  }

  function syncVisibility() {
    const preset = F14_LOADOUTS[currentLoadoutId] || F14_LOADOUTS.cap222;
    const isSkeleton = currentViewMode === 'skeleton';
    const isCutaway = currentViewMode === 'cutaway';
    const showInternalGun = isCutaway || currentViewMode === 'xray' || isSkeleton;

    palletsFrontGroup.visible = !isSkeleton && preset.palletsFront;
    palletsRearGroup.visible = !isSkeleton && preset.palletsRear;
    glovePylonsGroup.visible = !isSkeleton && preset.glovePylons;
    glovePylonStbd.visible = !isCutaway;
    glovePylonPort.visible = !(isCutaway && currentDualCutaway);
    // Modular lower LAU-93 / LANTIRN adapter only mounted on sides carrying a 1B / 8B weapon or pod
    lowerAdapterPort.visible = Boolean(preset.stations.st1b);
    lowerAdapterStbd.visible = Boolean(preset.stations.st8b);
    dropTanksGroup.visible = !isSkeleton && preset.tanks;
    storesGroup.visible = !isSkeleton;

    for (const slot of stationSlots.values()) {
      slot.mesh.visible = !slot.fired && !isGloveStationCutAway(slot.key);
    }

    if (vulcan) {
      vulcan.exteriorGroup.visible = !isSkeleton;
      vulcan.internalGroup.visible = showInternalGun;
    }
  }

  function clearProjectiles() {
    while (activeProjectiles.length > 0) {
      const proj = activeProjectiles.pop();
      flightGroup.remove(proj.group);
      if (proj.glowSprite) proj.glowSprite.material.dispose();
      if (proj.ignitionFlash) proj.ignitionFlash.material.dispose();
    }
  }

  function rebuildStores(loadoutId) {
    const preset = F14_LOADOUTS[loadoutId] || F14_LOADOUTS.cap222;
    currentLoadoutId = preset.id;

    clearProjectiles();
    while (storesGroup.children.length > 0) {
      storesGroup.remove(storesGroup.children[0]);
    }
    stationSlots.clear();

    for (const [key, hp] of Object.entries(F14_HARDPOINTS)) {
      const weaponType = preset.stations[key];
      if (!weaponType) continue;
      const mesh = buildOrdnanceMesh(weaponType, wm, isHigh);
      if (!mesh) continue;
      mesh.position.set(hp.x, hp.y, hp.z);
      storesGroup.add(mesh);
      stationSlots.set(key, {
        key,
        type: weaponType,
        hp,
        mesh,
        fired: false,
        reloadTimer: 0
      });
    }

    syncVisibility();
  }

  function getRemainingFireableCount() {
    let n = 0;
    for (const key of FIRE_ORDER) {
      const slot = stationSlots.get(key);
      if (slot && !slot.fired && slot.type !== 'lantirn' && !isGloveStationCutAway(key)) n++;
    }
    return n;
  }

  // =========================================================================
  // SOFT PROCEDURAL BILLBOARD SMOKE & IGNITION GLOW POOL (HIGH-DETAIL ONLY)
  // =========================================================================
  const MAX_SMOKE_PUFFS = 240;
  let smokeTex = null;
  let glowTex = null;
  let smokePool = null;
  const smokeParticles = [];
  let smokeCursor = 0;

  if (isHigh && typeof document !== 'undefined') {
    // 1. Soft multi-lobe organic rocket smoke billboard texture
    const sc = document.createElement('canvas');
    sc.width = 128;
    sc.height = 128;
    const sctx = sc.getContext('2d');
    const lobes = [
      [64, 64, 50, 0.44],
      [48, 56, 36, 0.34],
      [80, 60, 35, 0.32],
      [58, 78, 34, 0.30],
      [70, 48, 32, 0.28],
      [44, 72, 26, 0.22],
      [80, 74, 26, 0.22]
    ];
    for (const [px, py, r, a] of lobes) {
      const g = sctx.createRadialGradient(px, py, r * 0.05, px, py, r);
      g.addColorStop(0, `rgba(255,255,255,${a})`);
      g.addColorStop(0.45, `rgba(255,255,255,${(a * 0.50).toFixed(3)})`);
      g.addColorStop(0.80, `rgba(255,255,255,${(a * 0.14).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.fillStyle = g;
      sctx.beginPath();
      sctx.arc(px, py, r, 0, Math.PI * 2);
      sctx.fill();
    }
    smokeTex = canvasToSafeDataTexture(THREE, sc, { colorSpace: THREE.SRGBColorSpace });

    // 2. Radial incandescent glow halo for ignition flash & rocket plume
    const gc = document.createElement('canvas');
    gc.width = 128;
    gc.height = 128;
    const gctx = gc.getContext('2d');
    const gg = gctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    gg.addColorStop(0, 'rgba(255,255,245,1.0)');
    gg.addColorStop(0.24, 'rgba(255,215,120,0.86)');
    gg.addColorStop(0.56, 'rgba(255,125,35,0.34)');
    gg.addColorStop(1, 'rgba(255,60,0,0)');
    gctx.fillStyle = gg;
    gctx.fillRect(0, 0, 128, 128);
    glowTex = canvasToSafeDataTexture(THREE, gc, { colorSpace: THREE.SRGBColorSpace });

    // 3. Rotating camera-facing billboard Points pool
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(MAX_SMOKE_PUFFS * 3);
    const sizes = new Float32Array(MAX_SMOKE_PUFFS);
    const colors = new Float32Array(MAX_SMOKE_PUFFS * 3);
    const alphas = new Float32Array(MAX_SMOKE_PUFFS);
    const rotations = new Float32Array(MAX_SMOKE_PUFFS);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aRot', new THREE.BufferAttribute(rotations, 1).setUsage(THREE.DynamicDrawUsage));

    const mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: smokeTex } },
      vertexShader: `
        attribute float aSize;
        attribute vec3 aColor;
        attribute float aAlpha;
        attribute float aRot;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vRot;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vRot = aRot;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = max(1.0, -mvPosition.z);
          gl_PointSize = aAlpha > 0.002 ? clamp(aSize * (520.0 / dist), 2.0, 220.0) : 0.0;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vRot;
        void main() {
          if (vAlpha <= 0.002) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float c = cos(vRot);
          float s = sin(vRot);
          vec2 ruv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + 0.5;
          vec4 tex = texture2D(uMap, ruv);
          float outAlpha = tex.a * vAlpha;
          if (outAlpha <= 0.003) discard;
          gl_FragColor = vec4(vColor * tex.rgb, outAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.renderOrder = 10;
    flightGroup.add(points);

    smokePool = { points, geo, positions, sizes, colors, alphas, rotations };
    for (let i = 0; i < MAX_SMOKE_PUFFS; i++) {
      smokeParticles.push({
        active: false,
        x: 0, y: 0, z: 0,
        vx: 0, vy: 0, vz: 0,
        age: 0, maxAge: 2.8,
        startSize: 0.45, endSize: 4.2,
        baseAlpha: 0.65,
        rot: 0, rotSpeed: 0,
        r0: 0.96, g0: 0.95, b0: 0.93,
        r1: 0.72, g1: 0.76, b1: 0.82
      });
    }
  }

  function spawnSmokePuff(x, y, z, vx, vy, vz, startSize, endSize, maxAge, baseAlpha, warmTint = 0) {
    if (!smokePool) return;
    const pf = smokeParticles[smokeCursor];
    smokeCursor = (smokeCursor + 1) % MAX_SMOKE_PUFFS;
    pf.active = true;
    pf.x = x; pf.y = y; pf.z = z;
    pf.vx = vx; pf.vy = vy; pf.vz = vz;
    pf.age = 0;
    pf.maxAge = maxAge;
    pf.startSize = startSize;
    pf.endSize = endSize;
    pf.baseAlpha = baseAlpha;
    pf.rot = Math.random() * Math.PI * 2;
    pf.rotSpeed = (Math.random() - 0.5) * 1.4;
    // Slight warm orange-white tint right at ignition, cooling to crisp light-grey/white vapor
    pf.r0 = 0.98;
    pf.g0 = 0.95 - warmTint * 0.14;
    pf.b0 = 0.92 - warmTint * 0.34;
    pf.r1 = 0.74;
    pf.g1 = 0.78;
    pf.b1 = 0.84;
  }

  const innerFlameMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.5, 4.0, 2.8),
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });

  /**
   * Fires the next available missile/bomb from the current loadout.
   * If currently on 'clean', switches to 'cap222' automatically so the button is always rewarding!
   */
  function fireNextMissile() {
    if (currentLoadoutId === 'clean') {
      rebuildStores('cap222');
    }

    // Find next ready fireable station (skip targeting pods & stations hidden by cutaway)
    let targetSlot = null;
    for (const key of FIRE_ORDER) {
      const slot = stationSlots.get(key);
      if (slot && !slot.fired && slot.type !== 'lantirn' && !isGloveStationCutAway(key)) {
        targetSlot = slot;
        break;
      }
    }

    // If all stations are empty, immediately reload & fire first
    if (!targetSlot) {
      reloadAll(false);
      for (const key of FIRE_ORDER) {
        const slot = stationSlots.get(key);
        if (slot && !slot.fired && slot.type !== 'lantirn' && !isGloveStationCutAway(key)) {
          targetSlot = slot;
          break;
        }
      }
    }
    if (!targetSlot) return null;

    targetSlot.fired = true;
    targetSlot.reloadTimer = 5.2;
    targetSlot.mesh.visible = false;

    const projGroup = new THREE.Group();
    const missileMesh = buildOrdnanceMesh(targetSlot.type, wm, isHigh);
    projGroup.add(missileMesh);
    projGroup.position.set(targetSlot.hp.x, targetSlot.hp.y, targetSlot.hp.z);

    // Multi-layered dynamic orange-white exhaust plume (outer orange-gold cone + inner white-hot core + radial glow halo)
    const plumeGroup = new THREE.Group();
    plumeGroup.position.set(-1.95, 0, 0);
    plumeGroup.visible = false;

    const outerFlare = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.6, 10, 1, true), wm.exhaustFlare);
    outerFlare.rotation.z = Math.PI / 2;
    outerFlare.position.x = -1.25;
    plumeGroup.add(outerFlare);

    const innerFlare = new THREE.Mesh(new THREE.ConeGeometry(0.11, 1.45, 8, 1, true), innerFlameMat);
    innerFlare.rotation.z = Math.PI / 2;
    innerFlare.position.x = -0.68;
    plumeGroup.add(innerFlare);

    let glowSprite = null;
    let ignitionFlash = null;
    let ignitionLight = null;
    if (glowTex) {
      glowSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: new THREE.Color(3.6, 1.9, 0.55),
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      }));
      glowSprite.scale.set(1.9, 1.9, 1);
      glowSprite.position.x = -0.25;
      plumeGroup.add(glowSprite);

      ignitionFlash = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: new THREE.Color(4.8, 3.2, 1.2),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      }));
      ignitionFlash.scale.set(4.2, 4.2, 1);
      ignitionFlash.position.x = -0.35;
      plumeGroup.add(ignitionFlash);

      // Brief dynamic PointLight illuminating the F-14's belly & wings at motor ignition!
      ignitionLight = new THREE.PointLight(0xffa43c, 0, 18, 1.6);
      ignitionLight.position.set(-0.5, 0.1, 0);
      plumeGroup.add(ignitionLight);
    }

    projGroup.add(plumeGroup);
    flightGroup.add(projGroup);

    const isBomb = targetSlot.type === 'gbu';
    const isDrop = targetSlot.hp.launchType === 'drop';
    const proj = {
      slot: targetSlot,
      group: projGroup,
      plumeGroup,
      outerFlare,
      innerFlare,
      glowSprite,
      ignitionFlash,
      ignitionLight,
      ignited: false,
      isBomb,
      isDrop,
      age: 0,
      maxAge: 3.6,
      igniteDelay: isBomb ? 99 : (isDrop ? 0.24 : 0.0),
      vx: 0,
      vy: isDrop ? -3.4 : 0,
      vz: 0,
      smokeAcc: 0
    };
    activeProjectiles.push(proj);

    const info = ORDNANCE_CALLOUTS[targetSlot.type] || { call: 'Launch', name: 'Waffe abgefeuert!' };
    onStatus?.(`${info.call} – ${info.name}`, targetSlot.type);
    return { key: targetSlot.key, type: targetSlot.type, loadoutId: currentLoadoutId, remaining: getRemainingFireableCount() };
  }

  function reloadAll(notify = false) {
    for (const slot of stationSlots.values()) {
      slot.fired = false;
      slot.reloadTimer = 0;
      slot.mesh.visible = !isGloveStationCutAway(slot.key);
    }
    if (notify) onStatus?.('Waffenstationen nachgeladen', 'reload');
  }

  function setLoadout(loadoutId) {
    rebuildStores(loadoutId);
    return currentLoadoutId;
  }

  function setViewMode(mode, dualCutaway = false) {
    currentViewMode = mode;
    currentDualCutaway = Boolean(dualCutaway);
    syncVisibility();
  }

  function update(dt) {
    const safeDt = Math.min(0.05, Math.max(0, dt || 0));
    if (safeDt <= 0) return;

    // 1. Auto-reload fired stations after ~5.2 s
    for (const slot of stationSlots.values()) {
      if (slot.fired && slot.reloadTimer > 0) {
        slot.reloadTimer -= safeDt;
        if (slot.reloadTimer <= 0) {
          slot.fired = false;
          slot.reloadTimer = 0;
          slot.mesh.visible = !isGloveStationCutAway(slot.key);
        }
      }
    }

    // 2. Step launched missiles / bombs + multi-stage rocket smoke trails
    for (let i = activeProjectiles.length - 1; i >= 0; i--) {
      const p = activeProjectiles[i];
      p.age += safeDt;

      if (p.isBomb) {
        // Ballistic laser-guided drop
        p.vy -= 9.81 * safeDt;
        p.vx -= 1.8 * safeDt;
        p.group.position.x += p.vx * safeDt;
        p.group.position.y += p.vy * safeDt;
        p.group.rotation.z = Math.max(-0.55, p.group.rotation.z - safeDt * 0.28);
      } else if (p.age < p.igniteDelay) {
        // Vertical ejection drop (~0.24 s) clear of fuselage tunnel before rocket motor ignites
        p.vy -= 4.2 * safeDt;
        p.group.position.y += p.vy * safeDt;
        p.plumeGroup.visible = false;
      } else {
        const burnAge = p.age - p.igniteDelay;
        if (!p.ignited) {
          p.ignited = true;
          // Initial ignition smoke burst right at motor start
          for (let k = 0; k < 6; k++) {
            spawnSmokePuff(
              p.group.position.x - 1.9 - Math.random() * 0.4,
              p.group.position.y + (Math.random() - 0.5) * 0.25,
              p.group.position.z + (Math.random() - 0.5) * 0.25,
              -14 - Math.random() * 6,
              (Math.random() - 0.5) * 2.2,
              (Math.random() - 0.5) * 2.2,
              0.75, 4.8, 2.8 + Math.random() * 0.7,
              0.68, 0.75
            );
          }
        }

        // Dynamic multi-layer exhaust plume + brief blinding ignition flash & fuselage PointLight
        p.plumeGroup.visible = true;
        const flicker = 0.86 + 0.28 * Math.sin(p.age * 88.0) + 0.12 * Math.cos(p.age * 137.0);
        p.outerFlare.scale.set(flicker, 0.92 + 0.16 * flicker, 0.92 + 0.16 * flicker);
        p.innerFlare.scale.set(0.9 + 0.25 * flicker, 0.95, 0.95);
        if (p.glowSprite) {
          const gs = 1.65 + 0.45 * flicker;
          p.glowSprite.scale.set(gs, gs, 1);
        }
        if (p.ignitionFlash) {
          const flashFade = Math.max(0, 1 - burnAge / 0.26);
          p.ignitionFlash.material.opacity = flashFade * flashFade * 0.95;
          const fs = 2.6 + (1 - flashFade) * 3.4;
          p.ignitionFlash.scale.set(fs, fs, 1);
        }
        if (p.ignitionLight) {
          const lightFade = Math.max(0, 1 - burnAge / 0.55);
          p.ignitionLight.intensity = lightFade * (18 + 8 * flicker);
        }

        // Rocket acceleration
        p.vx += 66.0 * safeDt;
        p.vy *= Math.max(0, 1 - safeDt * 5.2);
        p.group.position.x += p.vx * safeDt;
        p.group.position.y += p.vy * safeDt;

        // Dense, narrow bright core smoke right behind nozzle expanding into lingering turbulent trail
        p.smokeAcc += safeDt;
        const emitInterval = 0.014;
        while (p.smokeAcc >= emitInterval) {
          p.smokeAcc -= emitInterval;
          const nozzleX = p.group.position.x - 2.05;
          const nozzleY = p.group.position.y;
          const nozzleZ = p.group.position.z;
          spawnSmokePuff(
            nozzleX + (Math.random() - 0.5) * 0.15,
            nozzleY + (Math.random() - 0.5) * 0.10,
            nozzleZ + (Math.random() - 0.5) * 0.10,
            -16.0 - Math.random() * 4.5,
            (Math.random() - 0.5) * 1.45,
            (Math.random() - 0.5) * 1.45,
            0.48 + Math.random() * 0.18,
            4.2 + Math.random() * 1.8,
            2.4 + Math.random() * 0.9,
            0.62,
            burnAge < 0.25 ? 0.55 : 0.12
          );
        }
      }

      if (p.age >= p.maxAge) {
        flightGroup.remove(p.group);
        if (p.glowSprite) p.glowSprite.material.dispose();
        if (p.ignitionFlash) p.ignitionFlash.material.dispose();
        activeProjectiles.splice(i, 1);
      }
    }

    // 3. Step soft procedural billboard smoke particles (lingering & fading smoothly!)
    if (smokePool) {
      let anyUpdated = false;
      for (let i = 0; i < MAX_SMOKE_PUFFS; i++) {
        const pf = smokeParticles[i];
        if (!pf.active) {
          if (smokePool.alphas[i] !== 0) {
            smokePool.alphas[i] = 0;
            anyUpdated = true;
          }
          continue;
        }
        anyUpdated = true;
        pf.age += safeDt;
        if (pf.age >= pf.maxAge) {
          pf.active = false;
          smokePool.alphas[i] = 0;
          continue;
        }
        const u = pf.age / pf.maxAge;
        // Aerodynamic drag slows turbulent lateral drift while freestream sweeps vapor aft
        const drag = Math.max(0, 1 - safeDt * 1.4);
        pf.vy *= drag;
        pf.vz *= drag;
        pf.x += pf.vx * safeDt;
        pf.y += pf.vy * safeDt;
        pf.z += pf.vz * safeDt;
        pf.rot += pf.rotSpeed * safeDt;

        const i3 = i * 3;
        smokePool.positions[i3] = pf.x;
        smokePool.positions[i3 + 1] = pf.y;
        smokePool.positions[i3 + 2] = pf.z;

        // Smooth expansion: narrow tight core -> wide billowing vapor
        const expand = Math.pow(u, 0.62);
        smokePool.sizes[i] = pf.startSize + (pf.endSize - pf.startSize) * expand;
        smokePool.rotations[i] = pf.rot;

        // Soft fade-in over first 5% and silky fade-out over the remaining lifetime
        const fadeIn = Math.min(1, u / 0.05);
        const fadeOut = Math.pow(1 - u, 1.55);
        smokePool.alphas[i] = pf.baseAlpha * fadeIn * fadeOut;

        // Cool from bright warm-white core to soft light-grey vapor
        smokePool.colors[i3] = pf.r0 + (pf.r1 - pf.r0) * u;
        smokePool.colors[i3 + 1] = pf.g0 + (pf.g1 - pf.g0) * u;
        smokePool.colors[i3 + 2] = pf.b0 + (pf.b1 - pf.b0) * u;
      }
      if (anyUpdated) {
        smokePool.geo.attributes.position.needsUpdate = true;
        smokePool.geo.attributes.aSize.needsUpdate = true;
        smokePool.geo.attributes.aColor.needsUpdate = true;
        smokePool.geo.attributes.aAlpha.needsUpdate = true;
        smokePool.geo.attributes.aRot.needsUpdate = true;
      }
    }
  }

  rebuildStores(loadout);
  setViewMode(currentViewMode);

  return {
    group: root,
    getLoadout: () => currentLoadoutId,
    setLoadout,
    fireNextMissile,
    reloadAll,
    getRemainingFireableCount,
    setViewMode,
    update
  };
}
