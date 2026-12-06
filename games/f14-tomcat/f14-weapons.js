// Grumman F-14D Super Tomcat – Modular Weapons, Pylons, M61A1 Vulcan & Interactive Missile Launch
// Shared between the F-14D single-aircraft explainer (detailLevel: 'high') and USS Nimitz (detailLevel: 'low').
// CONSTRUCTION RULE: Zero pylons on swinging wings — all external stores mount strictly on the fixed
// fuselage tunnel (Stations 3–6), fixed wing-glove pylons (Stations 1A/1B, 8A/8B), and fixed intake nacelles (2, 7).

import * as THREE from 'three';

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
  st1b: { x:  0.85, y: -0.80, z: -2.18, launchType: 'drop', station: 'Station 1B (Wing-Glove Backbord)' },
  st8b: { x:  0.85, y: -0.80, z:  2.18, launchType: 'drop', station: 'Station 8B (Wing-Glove Steuerbord)' },
  st1a: { x:  1.05, y: -0.44, z: -2.44, launchType: 'rail', station: 'Station 1A (Sidewinder-Schiene Backbord)' },
  st8a: { x:  1.05, y: -0.44, z:  2.44, launchType: 'rail', station: 'Station 8A (Sidewinder-Schiene Steuerbord)' }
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
    missileWhite: new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.36, metalness: 0.14 }),
    radomeGrey:   new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.44, metalness: 0.18 }),
    finDark:      new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.48, metalness: 0.55, side: THREE.DoubleSide }),
    bandYellow:   new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42, metalness: 0.12 }),
    bandBrown:    new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.50, metalness: 0.15 }),
    seekerDark:   new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.20, metalness: 0.85 }),
    pylonGrey:    new THREE.MeshStandardMaterial({ color: 0x7f8a98, roughness: 0.58, metalness: 0.25 }),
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
  const dropTanksGroup = new THREE.Group();
  const storesGroup = new THREE.Group();
  const flightGroup = new THREE.Group(); // Active launched missiles in aircraft-local space

  root.add(palletsFrontGroup, palletsRearGroup, glovePylonsGroup, dropTanksGroup, storesGroup, flightGroup);

  // 1. Flat LAU-93 Phoenix Pallets in Fuselage Tunnel (Stations 3–6)
  for (const side of [-1, 1]) {
    const pFront = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 0.44), wm.pylonGrey);
    pFront.position.set(0.85, -0.45, side * 0.48);
    palletsFrontGroup.add(pFront);

    const pRear = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 0.44), wm.pylonGrey);
    pRear.position.set(-3.55, -0.45, side * 0.48);
    palletsRearGroup.add(pRear);
  }

  // 2. Fixed Wing-Glove Pylons (Stations 1A/1B Port & 8A/8B Starboard — NEVER on swinging wings!)
  for (const side of [-1, 1]) {
    // Vertical aerodynamic pylon blade hanging strictly from fixed wing-glove
    const mainPylon = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.56, 0.16), wm.pylonGrey);
    mainPylon.position.set(0.95, -0.44, side * 2.18);
    glovePylonsGroup.add(mainPylon);

    // Outboard angled LAU-7 Sidewinder launch rail
    const railArm = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.24), wm.pylonGrey);
    railArm.position.set(1.05, -0.44, side * 2.31);
    const railShoe = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.09, 0.07), wm.finDark);
    railShoe.position.set(1.05, -0.44, side * 2.42);
    glovePylonsGroup.add(railArm, railShoe);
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
  let currentViewMode = 'cutaway';

  function clearProjectiles() {
    while (activeProjectiles.length > 0) {
      const proj = activeProjectiles.pop();
      flightGroup.remove(proj.group);
      for (const puff of proj.puffs) flightGroup.remove(puff.mesh);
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

    palletsFrontGroup.visible = preset.palletsFront;
    palletsRearGroup.visible = preset.palletsRear;
    glovePylonsGroup.visible = preset.glovePylons;
    dropTanksGroup.visible = preset.tanks;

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
  }

  function getRemainingFireableCount() {
    let n = 0;
    for (const key of FIRE_ORDER) {
      const slot = stationSlots.get(key);
      if (slot && !slot.fired && slot.type !== 'lantirn') n++;
    }
    return n;
  }

  /**
   * Fires the next available missile/bomb from the current loadout.
   * If currently on 'clean', switches to 'cap222' automatically so the button is always rewarding!
   */
  function fireNextMissile() {
    if (currentLoadoutId === 'clean') {
      rebuildStores('cap222');
    }

    // Find next ready fireable station (skip targeting pods)
    let targetSlot = null;
    for (const key of FIRE_ORDER) {
      const slot = stationSlots.get(key);
      if (slot && !slot.fired && slot.type !== 'lantirn') {
        targetSlot = slot;
        break;
      }
    }

    // If all stations are empty, immediately reload & fire first
    if (!targetSlot) {
      reloadAll(false);
      for (const key of FIRE_ORDER) {
        const slot = stationSlots.get(key);
        if (slot && !slot.fired && slot.type !== 'lantirn') {
          targetSlot = slot;
          break;
        }
      }
    }
    if (!targetSlot) return null;

    targetSlot.fired = true;
    targetSlot.reloadTimer = 4.6;
    targetSlot.mesh.visible = false;

    const projGroup = new THREE.Group();
    const missileMesh = buildOrdnanceMesh(targetSlot.type, wm, isHigh);
    projGroup.add(missileMesh);
    projGroup.position.set(targetSlot.hp.x, targetSlot.hp.y, targetSlot.hp.z);

    // Exhaust flare cone (hidden during initial belly drop, ignites at motor start!)
    const flare = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.85, 8, 1, true), wm.exhaustFlare);
    flare.rotation.z = Math.PI / 2;
    flare.position.x = -2.35;
    flare.visible = false;
    projGroup.add(flare);

    flightGroup.add(projGroup);

    const isBomb = targetSlot.type === 'gbu';
    const isDrop = targetSlot.hp.launchType === 'drop';
    const proj = {
      slot: targetSlot,
      group: projGroup,
      flare,
      isBomb,
      isDrop,
      age: 0,
      maxAge: 3.4,
      igniteDelay: isBomb ? 99 : (isDrop ? 0.25 : 0.0),
      vx: 0,
      vy: isDrop ? -3.4 : 0,
      vz: 0,
      puffs: [],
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
      slot.mesh.visible = true;
    }
    if (notify) onStatus?.('Waffenstationen nachgeladen', 'reload');
  }

  function setLoadout(loadoutId) {
    rebuildStores(loadoutId);
    return currentLoadoutId;
  }

  function setViewMode(mode) {
    currentViewMode = mode;
    const isSkeleton = mode === 'skeleton';
    const showInternalGun = mode === 'cutaway' || mode === 'xray' || mode === 'skeleton';

    palletsFrontGroup.visible = !isSkeleton && (F14_LOADOUTS[currentLoadoutId]?.palletsFront ?? false);
    palletsRearGroup.visible = !isSkeleton && (F14_LOADOUTS[currentLoadoutId]?.palletsRear ?? false);
    glovePylonsGroup.visible = !isSkeleton && (F14_LOADOUTS[currentLoadoutId]?.glovePylons ?? false);
    dropTanksGroup.visible = !isSkeleton && (F14_LOADOUTS[currentLoadoutId]?.tanks ?? false);
    storesGroup.visible = !isSkeleton;

    if (vulcan) {
      vulcan.exteriorGroup.visible = !isSkeleton;
      vulcan.internalGroup.visible = showInternalGun;
    }
  }

  const puffGeo = new THREE.SphereGeometry(0.16, 6, 5);

  function update(dt) {
    const safeDt = Math.min(0.05, Math.max(0, dt || 0));
    if (safeDt <= 0) return;

    // 1. Auto-reload fired stations after ~4.6 s
    for (const slot of stationSlots.values()) {
      if (slot.fired && slot.reloadTimer > 0) {
        slot.reloadTimer -= safeDt;
        if (slot.reloadTimer <= 0) {
          slot.fired = false;
          slot.reloadTimer = 0;
          slot.mesh.visible = true;
        }
      }
    }

    // 2. Step launched missiles / bombs + smoke trails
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
        // Vertical ejection drop (~0.25 s) clear of fuselage tunnel before rocket motor ignites
        p.vy -= 4.2 * safeDt;
        p.group.position.y += p.vy * safeDt;
        p.flare.visible = false;
      } else {
        // Rocket motor ignition: bright exhaust flare + rapid forward acceleration + smoke trail
        p.flare.visible = true;
        const flicker = 0.85 + 0.30 * Math.sin(p.age * 78.0);
        p.flare.scale.set(flicker, 0.9 + 0.15 * flicker, 0.9 + 0.15 * flicker);

        p.vx += 64.0 * safeDt;
        p.vy *= Math.max(0, 1 - safeDt * 5.2);
        p.group.position.x += p.vx * safeDt;
        p.group.position.y += p.vy * safeDt;

        p.smokeAcc += safeDt;
        if (p.smokeAcc >= 0.028 && p.puffs.length < 36) {
          p.smokeAcc = 0;
          const puffMat = wm.smokePuff.clone();
          const puff = new THREE.Mesh(puffGeo, puffMat);
          puff.position.set(
            p.group.position.x - 1.75,
            p.group.position.y + (Math.random() - 0.5) * 0.08,
            p.group.position.z + (Math.random() - 0.5) * 0.08
          );
          flightGroup.add(puff);
          p.puffs.push({ mesh: puff, mat: puffMat, age: 0 });
        }
      }

      // Animate & fade smoke puffs
      for (let j = p.puffs.length - 1; j >= 0; j--) {
        const pf = p.puffs[j];
        pf.age += safeDt;
        pf.mesh.position.x -= 12.0 * safeDt;
        const s = 1.0 + pf.age * 4.2;
        pf.mesh.scale.setScalar(s);
        pf.mat.opacity = Math.max(0, 0.52 * (1 - pf.age / 1.15));
        if (pf.age >= 1.15) {
          flightGroup.remove(pf.mesh);
          pf.mat.dispose();
          p.puffs.splice(j, 1);
        }
      }

      if (p.age >= p.maxAge) {
        flightGroup.remove(p.group);
        for (const pf of p.puffs) {
          flightGroup.remove(pf.mesh);
          pf.mat.dispose();
        }
        activeProjectiles.splice(i, 1);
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
