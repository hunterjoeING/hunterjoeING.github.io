// Multi-Part PBR 3D Tower & Enemy Models with Distinct Silhouettes, Branching L3 Visuals & Contact AO
// Zero per-frame allocations: upgrade branches & status visuals are pre-built and toggled.

import * as THREE from 'three';
import { getTDTextures } from './td-textures.js';

let assets = null;

function stdMat(color, metalness = 0.55, roughness = 0.38, extra = {}) {
  const tex = getTDTextures();
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    map: extra.noTex ? null : tex.metalAlbedo,
    ...extra
  });
}

function emissiveMat(color, emissiveHex, intensity = 1.6) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: emissiveHex,
    emissiveIntensity: intensity,
    metalness: 0.25,
    roughness: 0.25,
    toneMapped: false
  });
}

export function getSharedModelAssets() {
  if (assets) return assets;
  const tex = getTDTextures();

  const g = {
    triBase: new THREE.CylinderGeometry(0.36, 0.44, 0.14, 3),
    hexBase: new THREE.CylinderGeometry(0.37, 0.43, 0.14, 6),
    sqBase: new THREE.BoxGeometry(0.76, 0.14, 0.76),
    rectBase: new THREE.BoxGeometry(0.82, 0.13, 0.62),
    octBase: new THREE.CylinderGeometry(0.36, 0.42, 0.14, 8),
    collarCyl: new THREE.CylinderGeometry(0.28, 0.32, 0.08, 10),
    trimRing: new THREE.TorusGeometry(0.34, 0.020, 8, 24),
    pip: new THREE.SphereGeometry(0.036, 8, 8),
    box1: new THREE.BoxGeometry(1, 1, 1),
    cyl1: new THREE.CylinderGeometry(1, 1, 1, 12),
    cone1: new THREE.ConeGeometry(1, 1, 10),
    sphere1: new THREE.SphereGeometry(1, 14, 12),
    octa1: new THREE.OctahedronGeometry(1, 0),
    torusThin: new THREE.TorusGeometry(1, 0.085, 8, 24),
    hex1: new THREE.CylinderGeometry(1, 1, 1, 6),
    shieldSphere: new THREE.IcosahedronGeometry(0.42, 1),
    // Slimmer, cleaner status rings (less visual clutter!)
    auraRing: new THREE.RingGeometry(0.32, 0.365, 22),
    aoPlane: new THREE.PlaneGeometry(1.06, 1.06),
    barPlane: new THREE.PlaneGeometry(1, 1)
  };

  const m = {
    gunmetal: stdMat(0x1e293b, 0.72, 0.34),
    darkSteel: stdMat(0x0f172a, 0.78, 0.40),
    slateArmor: stdMat(0x475569, 0.62, 0.38),
    chrome: stdMat(0xcbd5e1, 0.85, 0.22),
    goldTrim: stdMat(0xf59e0b, 0.84, 0.24, { emissive: 0x78350f, emissiveIntensity: 0.28 }),
    copperTrim: stdMat(0xd97706, 0.82, 0.26),
    emeraldTrim: emissiveMat(0x4ade80, 0x22c55e, 1.35),
    pulseCore: emissiveMat(0x7dd3fc, 0x38bdf8, 1.8),
    pulseBody: stdMat(0x1d4ed8, 0.62, 0.32),
    breakerGlow: emissiveMat(0xfde047, 0xf59e0b, 1.85),
    frostBody: stdMat(0x0e7490, 0.55, 0.26),
    frostCrystal: new THREE.MeshStandardMaterial({
      color: 0xa5f3fc,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.45,
      metalness: 0.2,
      roughness: 0.12,
      transparent: true,
      opacity: 0.92,
      toneMapped: false
    }),
    mortarBody: stdMat(0x7c2d12, 0.60, 0.38),
    mortarCore: emissiveMat(0xfdba74, 0xf97316, 1.85),
    napalmCore: emissiveMat(0xfca5a5, 0xef4444, 1.95),
    railBody: stdMat(0x701a75, 0.68, 0.30),
    railCore: emissiveMat(0xf9a8d4, 0xec4899, 1.9),
    genBody: stdMat(0x065f46, 0.58, 0.30),
    genCore: emissiveMat(0x6ee7b7, 0x10b981, 1.95),
    overdriveGlow: emissiveMat(0xfef08a, 0xfacc15, 2.2),

    contactAo: new THREE.MeshBasicMaterial({
      map: tex.contactAo,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    }),

    previewValid: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.48,
      roughness: 0.3
    }),
    previewInvalid: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.48,
      roughness: 0.3
    }),

    // Enemy materials
    enNormal: stdMat(0xe11d48, 0.52, 0.36),
    enFast: stdMat(0x9333ea, 0.58, 0.30),
    enSwarm: stdMat(0x65a30d, 0.45, 0.40),
    enTank: stdMat(0xd97706, 0.68, 0.34),
    enThermo: stdMat(0xea580c, 0.55, 0.32, { emissive: 0x9a3412, emissiveIntensity: 0.45 }),
    enSplitter: stdMat(0xa21caf, 0.52, 0.28),
    enShield: stdMat(0x0284c7, 0.64, 0.30),
    enFlying: stdMat(0x0284c7, 0.66, 0.24),
    enArmored: stdMat(0x94a3b8, 0.84, 0.28),
    enStealthCloaked: new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.26,
      roughness: 0.2,
      metalness: 0.4
    }),
    enStealthRevealed: stdMat(0x8b5cf6, 0.55, 0.28, { emissive: 0x7c3aed, emissiveIntensity: 0.75 }),
    enBoss: stdMat(0x9f1239, 0.72, 0.30),

    visorCyan: emissiveMat(0x67e8f9, 0x22d3ee, 1.65),
    flameOrange: emissiveMat(0xfde047, 0xf97316, 1.8),
    flameViolet: emissiveMat(0xf0abfc, 0xc084fc, 1.6),
    bossCore: emissiveMat(0xfef08a, 0xfbbf24, 1.9),
    bossPhase2Core: emissiveMat(0x67e8f9, 0x22d3ee, 2.0),
    bossEnrageCore: emissiveMat(0xfda4af, 0xf43f5e, 2.3),

    shieldBubble: new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.24,
      wireframe: true
    }),
    rootCrystal: new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 1.2,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15
    }),
    frostAura: new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.54,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    thawAura: new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.54,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    rendAura: new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    markAura: new THREE.MeshBasicMaterial({
      color: 0xf472b6,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    stunAura: new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    mineGlow: emissiveMat(0xfde047, 0xf97316, 2.1),
    mineRing: new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false
    }),

    barBg: new THREE.MeshBasicMaterial({ color: 0x090f1e, transparent: true, opacity: 0.85, depthTest: false }),
    barHp: new THREE.MeshBasicMaterial({ color: 0x4ade80, depthTest: false }),
    barHpBoss: new THREE.MeshBasicMaterial({ color: 0xfbbf24, depthTest: false }),
    barShield: new THREE.MeshBasicMaterial({ color: 0x22d3ee, depthTest: false })
  };

  assets = { g, m };
  return assets;
}

function makePart(geo, mat, sx = 1, sy = 1, sz = 1, px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, shadow = true) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(px, py, pz);
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = shadow;
  mesh.receiveShadow = shadow;
  return mesh;
}

export function createTowerMesh(typeId, preview = false) {
  const { g, m } = getSharedModelAssets();
  const root = new THREE.Group();

  // Contact AO shadow disc (toggled via settings)
  let aoDisc = null;
  if (!preview) {
    aoDisc = makePart(g.aoPlane, m.contactAo, 1, 1, 1, 0, 0.008, 0, -Math.PI * 0.5, 0, 0, false);
    root.add(aoDisc);
  }

  // Distinct pedestal per tower type!
  let baseMesh;
  if (typeId === 'frost') {
    baseMesh = makePart(g.hexBase, preview ? m.previewValid : m.frostBody, 1, 1, 1, 0, 0.07, 0);
  } else if (typeId === 'mortar') {
    baseMesh = makePart(g.sqBase, preview ? m.previewValid : m.gunmetal, 1, 1, 1, 0, 0.07, 0);
    // 4 heavy artillery stabilizer feet
    if (!preview) {
      for (const [fx, fz] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]]) {
        root.add(makePart(g.box1, m.darkSteel, 0.14, 0.11, 0.14, fx, 0.055, fz));
      }
    }
  } else if (typeId === 'rail') {
    baseMesh = makePart(g.rectBase, preview ? m.previewValid : m.darkSteel, 1, 1, 1, 0, 0.065, 0);
  } else if (typeId === 'generator') {
    baseMesh = makePart(g.octBase, preview ? m.previewValid : m.genBody, 1, 1, 1, 0, 0.075, 0);
  } else {
    // Pulse: sleek triangular-chamfered cyber base + side stabilizer pods
    baseMesh = makePart(g.triBase, preview ? m.previewValid : m.gunmetal, 1, 1, 1, 0, 0.07, 0, 0, Math.PI / 6, 0);
  }
  const collarMesh = makePart(g.collarCyl, preview ? m.previewValid : m.darkSteel, 1, 1, 1, 0, 0.155, 0);
  const trimRing = makePart(g.trimRing, preview ? m.previewValid : m.chrome, 1, 1, 1, 0, 0.145, 0, Math.PI * 0.5, 0, 0, false);
  root.add(baseMesh, collarMesh, trimRing);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.24, 0);
  root.add(headGroup);

  const recoilGroup = new THREE.Group();
  headGroup.add(recoilGroup);

  const lvl2Group = new THREE.Group();
  const branchAGroup = new THREE.Group();
  const branchBGroup = new THREE.Group();
  lvl2Group.visible = false;
  branchAGroup.visible = false;
  branchBGroup.visible = false;
  recoilGroup.add(lvl2Group, branchAGroup, branchBGroup);

  const pips = [];
  if (!preview) {
    for (let i = 0; i < 3; i++) {
      const pip = makePart(g.pip, m.goldTrim, 1, 1, 1, (i - 1) * 0.11, 0.08, 0.39, 0, 0, 0, false);
      pip.visible = i === 0;
      root.add(pip);
      pips.push(pip);
    }
  }

  let spinGroup = null;

  if (typeId === 'frost') {
    const ped = makePart(g.hex1, m.frostBody, 0.24, 0.14, 0.24, 0, 0.03, 0);
    const crystal = makePart(g.octa1, m.frostCrystal, 0.18, 0.34, 0.18, 0, 0.30, 0);
    spinGroup = new THREE.Group();
    spinGroup.position.set(0, 0.30, 0);
    const ringA = makePart(g.torusThin, m.frostCrystal, 0.26, 0.26, 0.26, 0, 0, 0, Math.PI * 0.35, 0, 0, false);
    const ringB = makePart(g.torusThin, m.chrome, 0.31, 0.31, 0.31, 0, 0, 0, -Math.PI * 0.35, Math.PI * 0.25, 0, false);
    spinGroup.add(ringA, ringB);
    recoilGroup.add(ped, crystal, spinGroup);

    // Lvl 2: 3 cryo cooling fins
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      lvl2Group.add(makePart(g.box1, m.frostBody, 0.06, 0.26, 0.12, Math.cos(a) * 0.25, 0.15, Math.sin(a) * 0.25, 0, -a, -0.25));
    }
    // Branch A (Tiefen-Wurzel): Tall ice-lance spire + 4 jagged ice spikes around base
    branchAGroup.add(makePart(g.cone1, m.frostCrystal, 0.12, 0.42, 0.12, 0, 0.62, 0));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      branchAGroup.add(makePart(g.cone1, m.pulseCore, 0.06, 0.28, 0.06, Math.cos(a) * 0.30, 0.16, Math.sin(a) * 0.30, 0, -a, -0.45));
    }
    // Branch B (Kryo-Aura): Wide triple orbiting halo rings + glowing crown orb
    branchBGroup.add(
      makePart(g.torusThin, m.frostCrystal, 0.44, 0.44, 0.44, 0, 0.20, 0, Math.PI * 0.5, 0, 0, false),
      makePart(g.torusThin, m.goldTrim, 0.34, 0.34, 0.34, 0, 0.48, 0, Math.PI * 0.5, 0, 0, false),
      makePart(g.sphere1, m.visorCyan, 0.10, 0.10, 0.10, 0, 0.64, 0, 0, 0, 0, false)
    );
  } else if (typeId === 'mortar') {
    const hull = makePart(g.box1, m.mortarBody, 0.46, 0.22, 0.42, -0.02, 0.09, 0);
    const barrel = makePart(g.cyl1, m.slateArmor, 0.14, 0.46, 0.14, 0.18, 0.26, 0, 0, 0, -Math.PI * 0.32);
    const muzzle = makePart(g.cyl1, m.darkSteel, 0.17, 0.10, 0.17, 0.35, 0.36, 0, 0, 0, -Math.PI * 0.32);
    const chamber = makePart(g.sphere1, m.mortarCore, 0.14, 0.14, 0.14, -0.09, 0.21, 0);
    recoilGroup.add(hull, barrel, muzzle, chamber);

    // Lvl 2: Side cheek armor
    lvl2Group.add(
      makePart(g.box1, m.chrome, 0.36, 0.15, 0.07, -0.02, 0.11, 0.25),
      makePart(g.box1, m.chrome, 0.36, 0.15, 0.07, -0.02, 0.11, -0.25)
    );
    // Branch A (Streu-Salve): Triple cluster mortar pods + gold collar
    branchAGroup.add(
      makePart(g.torusThin, m.goldTrim, 0.17, 0.17, 0.17, 0.31, 0.33, 0, 0, Math.PI * 0.5, -Math.PI * 0.32),
      makePart(g.cyl1, m.mortarCore, 0.075, 0.32, 0.075, 0.12, 0.26, 0.26, 0, 0, -Math.PI * 0.34),
      makePart(g.cyl1, m.mortarCore, 0.075, 0.32, 0.075, 0.12, 0.26, -0.26, 0, 0, -Math.PI * 0.34)
    );
    // Branch B (Napalm-Brand): Glowing red magma fuel tanks + wide flame cowl
    branchBGroup.add(
      makePart(g.cyl1, m.napalmCore, 0.09, 0.32, 0.09, -0.14, 0.18, 0.26, 0, 0, Math.PI * 0.5),
      makePart(g.cyl1, m.napalmCore, 0.09, 0.32, 0.09, -0.14, 0.18, -0.26, 0, 0, Math.PI * 0.5),
      makePart(g.torusThin, m.napalmCore, 0.19, 0.19, 0.19, 0.37, 0.38, 0, 0, Math.PI * 0.5, -Math.PI * 0.32, false)
    );
  } else if (typeId === 'rail') {
    const body = makePart(g.box1, m.railBody, 0.44, 0.17, 0.34, -0.05, 0.08, 0);
    const railL = makePart(g.box1, m.chrome, 0.70, 0.06, 0.055, 0.25, 0.10, -0.10);
    const railR = makePart(g.box1, m.chrome, 0.70, 0.06, 0.055, 0.25, 0.10, 0.10);
    const beamCore = makePart(g.box1, m.railCore, 0.56, 0.032, 0.04, 0.24, 0.10, 0, 0, 0, 0, false);
    const rearCap = makePart(g.cyl1, m.railCore, 0.11, 0.18, 0.11, -0.20, 0.16, 0);
    recoilGroup.add(body, railL, railR, beamCore, rearCap);

    // Lvl 2: Focusing ring + cooling wings
    lvl2Group.add(
      makePart(g.torusThin, m.railCore, 0.13, 0.13, 0.13, 0.28, 0.10, 0, 0, Math.PI * 0.5, 0, false),
      makePart(g.box1, m.darkSteel, 0.28, 0.04, 0.46, -0.05, 0.08, 0)
    );
    // Branch A (Durchschlag): Extended hyper-rails + triple magenta accelerator rings
    branchAGroup.add(
      makePart(g.box1, m.chrome, 0.34, 0.045, 0.045, 0.62, 0.10, -0.095),
      makePart(g.box1, m.chrome, 0.34, 0.045, 0.045, 0.62, 0.10, 0.095),
      makePart(g.torusThin, m.railCore, 0.14, 0.14, 0.14, 0.46, 0.10, 0, 0, Math.PI * 0.5, 0, false),
      makePart(g.torusThin, m.railCore, 0.12, 0.12, 0.12, 0.66, 0.10, 0, 0, Math.PI * 0.5, 0, false)
    );
    // Branch B (Präzision): Gold dorsal sniper optics + laser sight pod + long muzzle stabilizer
    branchBGroup.add(
      makePart(g.box1, m.goldTrim, 0.56, 0.05, 0.08, 0.14, 0.20, 0),
      makePart(g.cyl1, m.breakerGlow, 0.055, 0.18, 0.055, 0.38, 0.24, 0, 0, 0, Math.PI * 0.5, false),
      makePart(g.torusThin, m.goldTrim, 0.13, 0.13, 0.13, 0.56, 0.10, 0, 0, Math.PI * 0.5, 0, false)
    );
  } else if (typeId === 'generator') {
    // Energy Generator: glowing plasma core + spinning emerald turbine rings
    const housing = makePart(g.cyl1, m.genBody, 0.24, 0.14, 0.24, 0, 0.04, 0);
    const core = makePart(g.sphere1, m.genCore, 0.17, 0.17, 0.17, 0, 0.27, 0, 0, 0, 0, false);
    const pylon1 = makePart(g.cyl1, m.darkSteel, 0.038, 0.34, 0.038, 0.20, 0.18, 0);
    const pylon2 = makePart(g.cyl1, m.darkSteel, 0.038, 0.34, 0.038, -0.20, 0.18, 0);
    spinGroup = new THREE.Group();
    spinGroup.position.set(0, 0.27, 0);
    const ringA = makePart(g.torusThin, m.genCore, 0.26, 0.26, 0.26, 0, 0, 0, Math.PI * 0.32, 0, 0, false);
    const ringB = makePart(g.torusThin, m.chrome, 0.21, 0.21, 0.21, 0, 0, 0, -Math.PI * 0.32, Math.PI * 0.5, 0, false);
    spinGroup.add(ringA, ringB);
    recoilGroup.add(housing, core, pylon1, pylon2, spinGroup);

    // Lvl 2: 4 radial capacitor fins + upper collector collar
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      lvl2Group.add(makePart(g.box1, m.genBody, 0.06, 0.28, 0.11, Math.cos(a) * 0.25, 0.16, Math.sin(a) * 0.25, 0, -a, -0.18));
    }
    lvl2Group.add(makePart(g.torusThin, m.genCore, 0.32, 0.32, 0.32, 0, 0.12, 0, Math.PI * 0.5, 0, 0, false));

    // Lvl 3 (Fusion Reactor): Golden-emerald halo crown + elevated plasma spire
    branchAGroup.add(
      makePart(g.torusThin, m.goldTrim, 0.38, 0.38, 0.38, 0, 0.32, 0, Math.PI * 0.5, 0, 0, false),
      makePart(g.cone1, m.genCore, 0.09, 0.26, 0.09, 0, 0.54, 0, 0, 0, 0, false)
    );
  } else {
    // Pulse tower
    const housing = makePart(g.box1, m.pulseBody, 0.34, 0.19, 0.34, -0.02, 0.08, 0);
    const barrelL = makePart(g.cyl1, m.chrome, 0.042, 0.40, 0.042, 0.24, 0.08, -0.095, 0, 0, Math.PI * 0.5);
    const barrelR = makePart(g.cyl1, m.chrome, 0.042, 0.40, 0.042, 0.24, 0.08, 0.095, 0, 0, Math.PI * 0.5);
    const tipL = makePart(g.cyl1, m.pulseCore, 0.048, 0.09, 0.048, 0.43, 0.08, -0.095, 0, 0, Math.PI * 0.5, false);
    const tipR = makePart(g.cyl1, m.pulseCore, 0.048, 0.09, 0.048, 0.43, 0.08, 0.095, 0, 0, Math.PI * 0.5, false);
    const dome = makePart(g.sphere1, m.pulseCore, 0.15, 0.13, 0.15, -0.02, 0.19, 0);
    recoilGroup.add(housing, barrelL, barrelR, tipL, tipR, dome);

    // Lvl 2: Armored side pauldrons
    lvl2Group.add(
      makePart(g.box1, m.slateArmor, 0.26, 0.14, 0.07, -0.02, 0.09, 0.21),
      makePart(g.box1, m.slateArmor, 0.26, 0.14, 0.07, -0.02, 0.09, -0.21)
    );
    // Branch A (Kettenblitz): Twin vertical Tesla coils + arcing blue orb crown
    branchAGroup.add(
      makePart(g.cyl1, m.copperTrim, 0.042, 0.30, 0.042, -0.04, 0.30, 0.16),
      makePart(g.cyl1, m.copperTrim, 0.042, 0.30, 0.042, -0.04, 0.30, -0.16),
      makePart(g.torusThin, m.pulseCore, 0.08, 0.08, 0.08, -0.04, 0.36, 0.16, Math.PI * 0.5, 0, 0, false),
      makePart(g.torusThin, m.pulseCore, 0.08, 0.08, 0.08, -0.04, 0.36, -0.16, Math.PI * 0.5, 0, 0, false),
      makePart(g.sphere1, m.pulseCore, 0.09, 0.09, 0.09, -0.04, 0.46, 0, 0, 0, 0, false)
    );
    // Branch B (Schildbrecher): Heavy amber EMP shroud + twin breaker prongs
    branchBGroup.add(
      makePart(g.box1, m.goldTrim, 0.36, 0.06, 0.28, 0.06, 0.24, 0),
      makePart(g.box1, m.breakerGlow, 0.34, 0.045, 0.045, 0.32, 0.14, 0.16, 0, 0, 0, false),
      makePart(g.box1, m.breakerGlow, 0.34, 0.045, 0.045, 0.32, 0.14, -0.16, 0, 0, 0, false)
    );
  }

  if (preview) {
    root.traverse((obj) => {
      if (obj.isMesh) {
        obj.material = m.previewValid;
        obj.castShadow = false;
        obj.receiveShadow = false;
      }
    });
  }

  return {
    root,
    aoDisc,
    baseMesh,
    trimRing,
    headGroup,
    recoilGroup,
    lvl2Group,
    branchAGroup,
    branchBGroup,
    pips,
    spinGroup
  };
}

export function updateTowerVisualLevel(vis, tw, overdriveActive, aoEnabled = true) {
  const { m } = getSharedModelAssets();
  const lvl = tw.lvl;
  const branchSlot = tw.branchDef?.slot || null;

  if (vis.aoDisc) vis.aoDisc.visible = !!aoEnabled;
  vis.lvl2Group.visible = lvl >= 2;
  vis.branchAGroup.visible = lvl >= 3 && branchSlot !== 'B';
  vis.branchBGroup.visible = lvl >= 3 && branchSlot === 'B';

  for (let i = 0; i < vis.pips.length; i++) {
    vis.pips[i].visible = i < lvl;
    vis.pips[i].material = lvl >= 3
      ? (branchSlot === 'B' ? m.breakerGlow : m.emeraldTrim)
      : m.goldTrim;
  }
  if (overdriveActive) {
    vis.trimRing.material = m.overdriveGlow;
  } else {
    vis.trimRing.material = lvl >= 3 ? m.goldTrim : m.chrome;
  }
}

export function createEnemyMesh(kind, bossRole = null) {
  const { g, m } = getSharedModelAssets();
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  let spinPart = null;
  let flamePart = null;
  let bossCoreMesh = null;
  let barY = 0.58;

  if (kind === 'boss') {
    const isHero = bossRole === 'endboss' || bossRole === 'midboss';
    const sc = bossRole === 'endboss' ? 1.24 : (bossRole === 'midboss' ? 1.12 : 1.0);
    barY = 1.05 * sc;
    const trackL = makePart(g.box1, m.darkSteel, 0.72, 0.18, 0.18, 0, 0.11, -0.30);
    const trackR = makePart(g.box1, m.darkSteel, 0.72, 0.18, 0.18, 0, 0.11, 0.30);
    const hull = makePart(g.box1, m.enBoss, 0.64, 0.26, 0.48, -0.02, 0.24, 0);
    const prow = makePart(g.cone1, m.goldTrim, 0.24, 0.28, 0.24, 0.38, 0.24, 0, 0, 0, -Math.PI * 0.5);
    const turret = makePart(g.octBase, m.darkSteel, 0.54, 1.0, 0.54, -0.04, 0.44, 0);
    const cannonL = makePart(g.cyl1, m.chrome, 0.048, 0.46, 0.048, 0.28, 0.38, -0.12, 0, 0, Math.PI * 0.5);
    const cannonR = makePart(g.cyl1, m.chrome, 0.048, 0.46, 0.048, 0.28, 0.38, 0.12, 0, 0, Math.PI * 0.5);
    const core = makePart(g.octa1, m.bossCore, 0.16, 0.18, 0.16, -0.04, 0.58, 0, 0, 0, 0, false);
    bodyGroup.add(trackL, trackR, hull, prow, turret, cannonL, cannonR, core);
    if (isHero) {
      // Hero Boss Crown Spires
      const hornL = makePart(g.cone1, m.goldTrim, 0.08, 0.34, 0.08, -0.16, 0.56, -0.22, -0.25, 0, 0.25);
      const hornR = makePart(g.cone1, m.goldTrim, 0.08, 0.34, 0.08, -0.16, 0.56, 0.22, 0.25, 0, 0.25);
      const halo = makePart(g.torusThin, m.goldTrim, 0.34, 0.34, 0.34, -0.04, 0.56, 0, Math.PI * 0.5, 0, 0, false);
      bodyGroup.add(hornL, hornR, halo);
    }
    bodyGroup.scale.setScalar(sc);
    spinPart = core;
    bossCoreMesh = core;
  } else if (kind === 'tank') {
    barY = 0.70;
    const tL = makePart(g.box1, m.darkSteel, 0.52, 0.12, 0.12, 0, 0.07, -0.19);
    const tR = makePart(g.box1, m.darkSteel, 0.52, 0.12, 0.12, 0, 0.07, 0.19);
    const hull = makePart(g.box1, m.enTank, 0.44, 0.18, 0.30, 0, 0.17, 0);
    const turret = makePart(g.cyl1, m.slateArmor, 0.15, 0.12, 0.15, -0.02, 0.30, 0);
    const barrel = makePart(g.cyl1, m.darkSteel, 0.04, 0.34, 0.04, 0.20, 0.30, 0, 0, 0, Math.PI * 0.5);
    const stack = makePart(g.cyl1, m.chrome, 0.04, 0.18, 0.04, -0.20, 0.24, 0.10);
    bodyGroup.add(tL, tR, hull, turret, barrel, stack);
  } else if (kind === 'shield') {
    barY = 0.72;
    const hex = makePart(g.hex1, m.enShield, 0.28, 0.18, 0.28, 0, 0.19, 0);
    const prow = makePart(g.box1, m.chrome, 0.24, 0.12, 0.32, 0.16, 0.19, 0);
    const emitter = makePart(g.octa1, m.visorCyan, 0.12, 0.16, 0.12, 0, 0.34, 0, 0, 0, 0, false);
    bodyGroup.add(hex, prow, emitter);
    spinPart = emitter;
  } else if (kind === 'thermo') {
    barY = 0.64;
    const hull = makePart(g.cone1, m.enThermo, 0.20, 0.48, 0.20, 0.04, 0.20, 0, 0, 0, -Math.PI * 0.5);
    const fin = makePart(g.box1, m.darkSteel, 0.28, 0.18, 0.05, -0.05, 0.30, 0);
    const core = makePart(g.sphere1, m.flameOrange, 0.10, 0.10, 0.10, 0.05, 0.22, 0, 0, 0, 0, false);
    const flame = makePart(g.cone1, m.flameOrange, 0.11, 0.30, 0.11, -0.28, 0.20, 0, 0, 0, Math.PI * 0.5, false);
    bodyGroup.add(hull, fin, core, flame);
    flamePart = flame;
  } else if (kind === 'splitter') {
    barY = 0.68;
    const core = makePart(g.octa1, m.enSplitter, 0.22, 0.22, 0.22, 0, 0.26, 0);
    spinPart = new THREE.Group();
    spinPart.position.set(0, 0.26, 0);
    const podA = makePart(g.sphere1, m.visorCyan, 0.075, 0.075, 0.075, 0.25, 0, 0, 0, 0, 0, false);
    const podB = makePart(g.sphere1, m.visorCyan, 0.075, 0.075, 0.075, -0.25, 0, 0, 0, 0, 0, false);
    spinPart.add(podA, podB);
    bodyGroup.add(core, spinPart);
  } else if (kind === 'swarm') {
    barY = 0.46;
    const body = makePart(g.cone1, m.enSwarm, 0.12, 0.28, 0.12, 0.02, 0.16, 0, 0, 0, -Math.PI * 0.5);
    const wing = makePart(g.box1, m.chrome, 0.09, 0.035, 0.30, -0.04, 0.16, 0);
    const eye = makePart(g.sphere1, m.flameOrange, 0.055, 0.055, 0.055, 0.08, 0.18, 0, 0, 0, 0, false);
    bodyGroup.add(body, wing, eye);
  } else if (kind === 'flying') {
    barY = 1.24;
    // Elevated sleek quad-wing interceptor + ground shadow disc so lane position & altitude are unmistakable
    const fuselage = makePart(g.cone1, m.enFlying, 0.14, 0.44, 0.14, 0.04, 0.86, 0, 0, 0, -Math.PI * 0.5);
    const wing = makePart(g.box1, m.chrome, 0.14, 0.03, 0.58, -0.04, 0.86, 0);
    const rotorL = makePart(g.torusThin, m.visorCyan, 0.11, 0.11, 0.11, -0.04, 0.90, -0.26, Math.PI * 0.5, 0, 0, false);
    const rotorR = makePart(g.torusThin, m.visorCyan, 0.11, 0.11, 0.11, -0.04, 0.90, 0.26, Math.PI * 0.5, 0, 0, false);
    const flame = makePart(g.cone1, m.visorCyan, 0.07, 0.22, 0.07, -0.24, 0.86, 0, 0, 0, Math.PI * 0.5, false);
    const groundShadow = makePart(g.aoPlane, m.contactAo, 0.65, 0.65, 1, 0, 0.015, 0, -Math.PI * 0.5, 0, 0, false);
    bodyGroup.add(fuselage, wing, rotorL, rotorR, flame, groundShadow);
    flamePart = flame;
  } else if (kind === 'stealth') {
    barY = 0.60;
    const hull = makePart(g.cone1, m.enStealthCloaked, 0.15, 0.44, 0.15, 0.04, 0.20, 0, 0, 0, -Math.PI * 0.5, false);
    const bladeL = makePart(g.box1, m.enStealthCloaked, 0.24, 0.03, 0.18, -0.06, 0.19, -0.14, 0, 0.35, 0, false);
    const bladeR = makePart(g.box1, m.enStealthCloaked, 0.24, 0.03, 0.18, -0.06, 0.19, 0.14, 0, -0.35, 0, false);
    const eye = makePart(g.octa1, m.flameViolet, 0.07, 0.07, 0.07, 0.08, 0.24, 0, 0, 0, 0, false);
    bodyGroup.add(hull, bladeL, bladeR, eye);
    bodyGroup.userData.stealthParts = [hull, bladeL, bladeR];
  } else if (kind === 'armored') {
    barY = 0.78;
    const tL = makePart(g.box1, m.darkSteel, 0.58, 0.14, 0.14, 0, 0.08, -0.22);
    const tR = makePart(g.box1, m.darkSteel, 0.58, 0.14, 0.14, 0, 0.08, 0.22);
    const hull = makePart(g.box1, m.enArmored, 0.50, 0.22, 0.36, -0.02, 0.20, 0);
    const plateL = makePart(g.box1, m.chrome, 0.44, 0.16, 0.06, 0, 0.21, -0.20, 0.25, 0, 0);
    const plateR = makePart(g.box1, m.chrome, 0.44, 0.16, 0.06, 0, 0.21, 0.20, -0.25, 0, 0);
    const ram = makePart(g.box1, m.goldTrim, 0.16, 0.18, 0.38, 0.26, 0.18, 0, 0, 0, -0.22);
    const dome = makePart(g.hex1, m.slateArmor, 0.18, 0.14, 0.18, -0.04, 0.34, 0);
    bodyGroup.add(tL, tR, hull, plateL, plateR, ram, dome);
  } else if (kind === 'fast') {
    barY = 0.58;
    const fuselage = makePart(g.cone1, m.enFast, 0.15, 0.46, 0.15, 0.04, 0.19, 0, 0, 0, -Math.PI * 0.5);
    const wing = makePart(g.box1, m.enFast, 0.18, 0.04, 0.46, -0.06, 0.18, 0);
    const visor = makePart(g.sphere1, m.visorCyan, 0.075, 0.055, 0.06, 0.09, 0.23, 0, 0, 0, 0, false);
    const flame = makePart(g.cone1, m.flameViolet, 0.08, 0.24, 0.08, -0.24, 0.19, 0, 0, 0, Math.PI * 0.5, false);
    bodyGroup.add(fuselage, wing, visor, flame);
    flamePart = flame;
  } else {
    barY = 0.58;
    const hull = makePart(g.cone1, m.enNormal, 0.17, 0.38, 0.17, 0.03, 0.19, 0, 0, 0, -Math.PI * 0.5);
    const nacL = makePart(g.box1, m.darkSteel, 0.22, 0.08, 0.08, -0.06, 0.17, -0.17);
    const nacR = makePart(g.box1, m.darkSteel, 0.22, 0.08, 0.08, -0.06, 0.17, 0.17);
    const visor = makePart(g.sphere1, m.visorCyan, 0.08, 0.06, 0.07, 0.07, 0.23, 0, 0, 0, 0, false);
    bodyGroup.add(hull, nacL, nacR, visor);
  }

  // Shield dome
  const shieldScale = kind === 'boss' ? 1.55 : (kind === 'shield' ? 0.96 : 0.80);
  const shieldMesh = makePart(g.shieldSphere, m.shieldBubble, shieldScale, shieldScale, shieldScale, 0, kind === 'flying' ? 0.86 : 0.24, 0, 0, 0, 0, false);
  shieldMesh.visible = false;
  root.add(shieldMesh);

  // Ice Root cage
  const rootMesh = makePart(g.octa1, m.rootCrystal, 0.34, 0.42, 0.34, 0, kind === 'flying' ? 0.86 : 0.22, 0, 0, 0, 0, false);
  rootMesh.visible = false;
  root.add(rootMesh);

  // Slimmer Frost / Thaw / Armor-Rend / Target-Mark / EMP-Stun rings
  const ringScale = kind === 'boss' ? 1.50 : (kind === 'swarm' ? 0.62 : 0.94);
  const ringY = kind === 'flying' ? 0.84 : 0.035;
  const frostRing = makePart(g.auraRing, m.frostAura, ringScale, ringScale, 1, 0, ringY, 0, -Math.PI * 0.5, 0, 0, false);
  frostRing.visible = false;
  const thawRing = makePart(g.auraRing, m.thawAura, ringScale, ringScale, 1, 0, ringY + 0.005, 0, -Math.PI * 0.5, 0, 0, false);
  thawRing.visible = false;
  const rendRing = makePart(g.auraRing, m.rendAura, ringScale * 1.12, ringScale * 1.12, 1, 0, ringY + 0.01, 0, -Math.PI * 0.5, 0, 0, false);
  rendRing.visible = false;
  const markRing = makePart(g.auraRing, m.markAura, ringScale * 1.24, ringScale * 1.24, 1, 0, ringY + 0.014, 0, -Math.PI * 0.5, 0, 0, false);
  markRing.visible = false;
  const stunRing = makePart(g.auraRing, m.stunAura, ringScale * 1.05, ringScale * 1.05, 1, 0, ringY + 0.018, 0, -Math.PI * 0.5, 0, 0, false);
  stunRing.visible = false;
  root.add(frostRing, thawRing, rendRing, markRing, stunRing);

  // Billboarded 3D Health + Shield Bar
  const barWidth = kind === 'boss' ? 0.98 : (kind === 'swarm' ? 0.42 : 0.58);
  const hpGroup = new THREE.Group();
  hpGroup.position.set(0, barY, 0);
  const hpBg = makePart(g.barPlane, m.barBg, barWidth + 0.04, 0.085, 1, 0, 0, 0, 0, 0, 0, false);
  const hpFill = makePart(g.barPlane, kind === 'boss' ? m.barHpBoss : m.barHp, barWidth, 0.055, 1, 0, 0, 0.004, 0, 0, 0, false);
  const shBg = makePart(g.barPlane, m.barBg, barWidth + 0.04, 0.055, 1, 0, 0.08, 0, 0, 0, 0, false);
  const shFill = makePart(g.barPlane, m.barShield, barWidth, 0.036, 1, 0, 0.08, 0.004, 0, 0, 0, false);
  hpBg.renderOrder = 20;
  hpFill.renderOrder = 21;
  shBg.renderOrder = 20;
  shFill.renderOrder = 21;
  shBg.visible = false;
  shFill.visible = false;
  hpGroup.add(hpBg, hpFill, shBg, shFill);
  root.add(hpGroup);

  return {
    root,
    bodyGroup,
    spinPart,
    flamePart,
    bossCoreMesh,
    shieldMesh,
    rootMesh,
    frostRing,
    thawRing,
    rendRing,
    markRing,
    stunRing,
    hpGroup,
    hpFill,
    shBg,
    shFill,
    barWidth,
    stealthParts: bodyGroup.userData.stealthParts || null,
    wasRevealed: false
  };
}

export function createMineMesh() {
  const { g, m } = getSharedModelAssets();
  const root = new THREE.Group();
  const base = makePart(g.octBase, m.darkSteel, 0.72, 0.55, 0.72, 0, 0.04, 0, 0, 0, 0, true);
  const core = makePart(g.sphere1, m.mineGlow, 0.14, 0.09, 0.14, 0, 0.09, 0, 0, 0, 0, false);
  const ring = makePart(g.auraRing, m.mineRing, 1.35, 1.35, 1, 0, 0.02, 0, -Math.PI * 0.5, 0, 0, false);
  root.add(base, core, ring);
  return { root, core, ring };
}
