// Forecourt Queue Infrastructure (Zigzag Corrals & Pistenplan Info-Board),
// 32 Animated Queue Skiers & Snowboarders, 9 Indoor EG Waiting Passengers,
// and 10 Animated Carving Piste Skiers/Snowboarders with Carving Snow Spray

import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
import { evalTerrainY, evalPisteCenterZ } from './gs-alpine-world.js';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function makeRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Realistic alpine ski jacket, pants, helmet & ski/board color palettes
const JACKET_COLORS = [
  0xc82820, // Alpine Red
  0x1d5cc2, // Royal Blue
  0xe2a80b, // Signal Yellow
  0x0f766e, // Petrol Teal
  0x1e2532, // Matte Charcoal/Black
  0xe9eff6, // Snow White
  0xd95816, // Alpine Orange
  0x2563eb, // Cobalt Blue
  0x882d68  // Berry Plum
];

const PANTS_COLORS = [0x1c2432, 0x262933, 0x1e3554, 0x333c36, 0x5c5852];
const HELMET_COLORS = [0x141923, 0xeef3f8, 0x203b66, 0x8f1d1d, 0x2e3542];
const BOARD_COLORS = [0xef4444, 0x0ea5e9, 0xf59e0b, 0x10b981, 0x8b5cf6, 0xf43f5e];

// =========================================================================
// 1. PROCEDURAL PISTENPLAN / INFO-BOARD TEXTURE & SNOW SPRAY SPRITE
// =========================================================================
function createPistenplanTexture() {
  const w = 512;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep alpine navy header + snowy mountain panorama map
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0f274a');
  bg.addColorStop(0.24, '#1b477e');
  bg.addColorStop(0.42, '#9ec9f2');
  bg.addColorStop(1, '#e6f0fa');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Header bar
  ctx.fillStyle = '#09182e';
  ctx.fillRect(0, 0, w, 48);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('GALZIGBAHN · PISTENPANORAMA', 18, 30);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('1.319 m – 2.185 m', 376, 30);

  // Stylized snowy peaks
  ctx.fillStyle = '#d4e4f5';
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(85, 108);
  ctx.lineTo(175, 165);
  ctx.lineTo(275, 86);
  ctx.lineTo(375, 148);
  ctx.lineTo(455, 96);
  ctx.lineTo(512, 170);
  ctx.lineTo(512, 275);
  ctx.lineTo(0, 275);
  ctx.closePath();
  ctx.fill();

  // Mountain shading facets
  ctx.fillStyle = '#a9c3df';
  ctx.beginPath();
  ctx.moveTo(275, 86);
  ctx.lineTo(318, 175);
  ctx.lineTo(375, 148);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(85, 108);
  ctx.lineTo(122, 195);
  ctx.lineTo(175, 165);
  ctx.closePath();
  ctx.fill();

  // Blue, Red & Black ski runs on the map
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#1d4ed8'; // Blue run 50
  ctx.beginPath();
  ctx.moveTo(275, 96);
  ctx.bezierCurveTo(340, 145, 300, 195, 225, 252);
  ctx.stroke();

  ctx.strokeStyle = '#dc2626'; // Red run 55
  ctx.beginPath();
  ctx.moveTo(270, 96);
  ctx.bezierCurveTo(210, 140, 245, 195, 195, 250);
  ctx.stroke();

  ctx.strokeStyle = '#1e293b'; // Black run
  ctx.beginPath();
  ctx.moveTo(450, 106);
  ctx.bezierCurveTo(410, 165, 360, 200, 285, 252);
  ctx.stroke();

  // Funitel cableway line (bright orange-red dashed with station dots)
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.moveTo(195, 252);
  ctx.lineTo(275, 94);
  ctx.stroke();
  ctx.setLineDash([]);

  for (const [cx, cy] of [[195, 252], [275, 94]]) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Bottom status bar with green OPEN indicator
  ctx.fillStyle = '#0b1c36';
  ctx.fillRect(0, 274, w, 46);
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(26, 297, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('FUNITEL OFFEN · 6,0 m/s · TALABFAHRT 50 PRÄPARIERT · -4 °C', 42, 302);

  return canvasToSafeDataTexture(THREE, canvas, {
    colorSpace: THREE.SRGBColorSpace,
    anisotropy: 4
  });
}

function createSnowSprayTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(245, 250, 255, 0.92)');
  g.addColorStop(0.45, 'rgba(225, 238, 252, 0.52)');
  g.addColorStop(1, 'rgba(210, 230, 250, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return canvasToSafeDataTexture(THREE, canvas, {
    colorSpace: THREE.SRGBColorSpace
  });
}

// =========================================================================
// 2. SHARED STYLIZED 3D SKIER & SNOWBOARDER BUILDER
// =========================================================================
function createFigureAssetPool() {
  const geos = {
    boot: new THREE.BoxGeometry(0.11, 0.14, 0.24),
    leg: new THREE.CylinderGeometry(0.068, 0.056, 0.68, 7),
    torso: new THREE.BoxGeometry(0.38, 0.54, 0.23),
    arm: new THREE.CylinderGeometry(0.052, 0.044, 0.50, 6),
    glove: new THREE.SphereGeometry(0.054, 7, 6),
    head: new THREE.SphereGeometry(0.125, 10, 8),
    helmet: new THREE.SphereGeometry(0.138, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62),
    goggles: new THREE.BoxGeometry(0.19, 0.072, 0.08),
    ski: new THREE.BoxGeometry(0.09, 0.022, 1.66),
    skiTip: new THREE.BoxGeometry(0.088, 0.022, 0.16),
    pole: new THREE.CylinderGeometry(0.011, 0.009, 1.18, 5),
    poleBasket: new THREE.CylinderGeometry(0.045, 0.045, 0.012, 6),
    board: new THREE.BoxGeometry(0.28, 0.026, 1.54)
  };

  const jacketMats = JACKET_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.68, metalness: 0.04 }));
  const pantsMats = PANTS_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, metalness: 0.03 }));
  const helmetMats = HELMET_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.36, metalness: 0.12 }));
  const boardMats = BOARD_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34, metalness: 0.16 }));

  const sharedMats = {
    boot: new THREE.MeshStandardMaterial({ color: 0x181e28, roughness: 0.55, metalness: 0.15 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.80 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.72 }),
    goggles: new THREE.MeshStandardMaterial({ color: 0x1a3a5c, emissive: 0x0c243d, emissiveIntensity: 0.35, roughness: 0.12, metalness: 0.85 }),
    pole: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.72 })
  };

  return { geos, jacketMats, pantsMats, helmetMats, boardMats, sharedMats };
}

function buildWinterFigure(pool, rand, mode) {
  // mode: 'queue_ski_shoulder' | 'queue_ski_stand' | 'queue_board' | 'carve_ski' | 'carve_board'
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const jacketMat = pool.jacketMats[Math.floor(rand() * pool.jacketMats.length)];
  const pantsMat = pool.pantsMats[Math.floor(rand() * pool.pantsMats.length)];
  const helmetMat = pool.helmetMats[Math.floor(rand() * pool.helmetMats.length)];
  const gearMat = pool.boardMats[Math.floor(rand() * pool.boardMats.length)];
  const { geos, sharedMats } = pool;

  const isCarving = mode === 'carve_ski' || mode === 'carve_board';
  const isBoarder = mode === 'queue_board' || mode === 'carve_board';

  // Slight realistic height variation (1.62 m .. 1.84 m)
  const heightScale = 0.94 + rand() * 0.13;
  body.scale.setScalar(heightScale);

  // Legs + Boots
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  legL.position.set(-0.105, 0.76, 0);
  legR.position.set(0.105, 0.76, 0);

  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    const legMesh = new THREE.Mesh(geos.leg, pantsMat);
    legMesh.position.y = -0.34;
    legMesh.castShadow = true;
    const boot = new THREE.Mesh(geos.boot, sharedMats.boot);
    boot.position.set(0, -0.69, 0.04);
    leg.add(legMesh, boot);
    if (isCarving) {
      leg.rotation.x = -0.26; // Athletic knee bend!
      leg.position.y = 0.71;
    }
    body.add(leg);
    void side;
  }

  // Torso (padded ski jacket)
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, isCarving ? 0.74 : 0.78, 0);
  if (isCarving) torsoPivot.rotation.x = 0.28; // Forward athletic skiing lean
  body.add(torsoPivot);

  const torsoMesh = new THREE.Mesh(geos.torso, jacketMat);
  torsoMesh.position.y = 0.28;
  torsoMesh.castShadow = true;
  torsoPivot.add(torsoMesh);

  // Head + Helmet + Goggles
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.66, 0.02);
  if (isCarving) headGroup.rotation.x = -0.20; // Look downhill ahead!
  const face = new THREE.Mesh(geos.head, sharedMats.skin);
  const helmet = new THREE.Mesh(geos.helmet, helmetMat);
  helmet.position.y = 0.02;
  const goggles = new THREE.Mesh(geos.goggles, sharedMats.goggles);
  goggles.position.set(0, 0.02, 0.105);
  headGroup.add(face, helmet, goggles);
  torsoPivot.add(headGroup);

  // Arms
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  armL.position.set(-0.23, 0.50, 0);
  armR.position.set(0.23, 0.50, 0);
  for (const arm of [armL, armR]) {
    const armMesh = new THREE.Mesh(geos.arm, jacketMat);
    armMesh.position.y = -0.22;
    const glove = new THREE.Mesh(geos.glove, sharedMats.glove);
    glove.position.y = -0.47;
    arm.add(armMesh, glove);
    torsoPivot.add(arm);
  }

  // Pose & Equipment
  if (mode === 'queue_ski_shoulder') {
    armR.rotation.set(-0.78, 0, -0.16);
    armL.rotation.set(-0.35, 0, 0.14);
    // Pair of skis resting cleanly diagonally over right shoulder
    for (const dx of [-0.04, 0.04]) {
      const ski = new THREE.Mesh(geos.ski, gearMat);
      ski.scale.set(1, 1, 0.88);
      ski.position.set(0.22 + dx, 0.56, -0.06);
      ski.rotation.set(0.76, 0.05, 0.08);
      torsoPivot.add(ski);
    }
    // Poles held in left hand
    const pole = new THREE.Mesh(geos.pole, sharedMats.pole);
    pole.position.set(-0.28, -0.18, 0.20);
    pole.rotation.x = 0.12;
    torsoPivot.add(pole);
  } else if (mode === 'queue_ski_stand') {
    armR.rotation.set(-0.45, 0, -0.12);
    armL.rotation.set(-0.35, 0, 0.12);
    // Skis standing upright beside right hand
    for (const dz of [-0.04, 0.04]) {
      const ski = new THREE.Mesh(geos.ski, gearMat);
      ski.rotation.x = Math.PI / 2 - 0.06;
      ski.position.set(0.32, 0.82, 0.16 + dz);
      body.add(ski);
    }
    const poleL = new THREE.Mesh(geos.pole, sharedMats.pole);
    poleL.position.set(-0.28, 0.59, 0.14);
    body.add(poleL);
  } else if (mode === 'queue_board') {
    armR.rotation.set(-0.48, 0, -0.15);
    armL.rotation.set(0.06, 0, 0.12);
    const board = new THREE.Mesh(geos.board, gearMat);
    board.rotation.x = Math.PI / 2 - 0.08;
    board.rotation.z = 0.12;
    board.position.set(0.34, 0.78, 0.12);
    body.add(board);
  } else if (mode === 'carve_ski') {
    // Athletic carving stance: arms forward & out, ski poles angled back, parallel skis under boots
    armL.rotation.set(-0.68, 0, 0.44);
    armR.rotation.set(-0.68, 0, -0.44);
    for (const [arm, side] of [[armL, -1], [armR, 1]]) {
      const pole = new THREE.Mesh(geos.pole, sharedMats.pole);
      pole.position.set(side * 0.04, -0.42, -0.42);
      pole.rotation.x = 1.05;
      const basket = new THREE.Mesh(geos.poleBasket, sharedMats.boot);
      basket.position.set(side * 0.04, -0.68, -0.92);
      basket.rotation.x = 1.05;
      arm.add(pole, basket);
    }
    for (const sx of [-0.115, 0.115]) {
      const ski = new THREE.Mesh(geos.ski, gearMat);
      ski.position.set(sx, 0.015, 0.06);
      const tip = new THREE.Mesh(geos.skiTip, gearMat);
      tip.position.set(sx, 0.045, 0.92);
      tip.rotation.x = -0.35;
      body.add(ski, tip);
    }
  } else if (mode === 'carve_board') {
    // Sideways snowboarder stance: board aligned with +Z, torso/legs rotated sideways ~68°
    const board = new THREE.Mesh(geos.board, gearMat);
    board.position.set(0, 0.018, 0);
    root.add(board);
    body.rotation.y = rand() > 0.5 ? 1.18 : -1.18;
    armL.rotation.set(-0.22, 0, 0.82);
    armR.rotation.set(-0.22, 0, -0.82);
  }

  return { root, body, headGroup, legL, legR, isBoarder };
}

// =========================================================================
// 3. FORECOURT QUEUE CORRALS, PISTENPLAN SIGN & ANIMATED QUEUE
// =========================================================================
function buildQueueCorralsAndSign(mats) {
  const group = new THREE.Group();
  group.name = 'ForecourtQueueInfrastructure';

  const postGeo = new THREE.CylinderGeometry(0.032, 0.038, 1.02, 8);
  const baseGeo = new THREE.CylinderGeometry(0.14, 0.15, 0.04, 10);
  const ribbonRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.62, side: THREE.DoubleSide });
  const ribbonBlue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.62, side: THREE.DoubleSide });

  const addBarrierLine = (pts, ribbonMat) => {
    for (let i = 0; i < pts.length; i++) {
      const [px, pz] = pts[i];
      const post = new THREE.Mesh(postGeo, mats.steelAnthracite);
      post.position.set(px, 0.51, pz);
      post.castShadow = true;
      const base = new THREE.Mesh(baseGeo, mats.steelAnthracite);
      base.position.set(px, 0.02, pz);
      group.add(post, base);

      if (i < pts.length - 1) {
        const [nx, nz] = pts[i + 1];
        const len = Math.hypot(nx - px, nz - pz);
        const ang = Math.atan2(nz - pz, nx - px);
        for (const ry of [0.88, 0.48]) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(len, 0.065, 0.018), ribbonMat);
          band.position.set(0.5 * (px + nx), ry, 0.5 * (pz + nz));
          band.rotation.y = -ang;
          group.add(band);
        }
      }
    }
  };

  // Outer perimeter of zigzag corral (X ∈ [18.0, 24.8], Z ∈ [-4.8, +4.8])
  addBarrierLine([[18.0, -4.8], [21.4, -4.8], [24.8, -4.8], [24.8, -1.6], [24.8, 1.8]], ribbonBlue);
  addBarrierLine([[18.0, 4.8], [21.4, 4.8], [24.0, 4.8]], ribbonBlue);

  // Two inner zigzag divider rails creating 3 crisp S-lanes feeding the RFID turnstiles!
  addBarrierLine([[22.6, 4.8], [22.6, 1.5], [22.6, -2.6]], ribbonRed);
  addBarrierLine([[20.4, -4.8], [20.4, -1.2], [20.4, 2.8]], ribbonRed);

  // Entry arch posts at back of queue (X = 24.8, Z = +3.6 .. +5.0)
  addBarrierLine([[18.0, -4.8], [18.0, -3.0]], ribbonBlue);
  addBarrierLine([[18.0, 4.8], [18.0, 3.0]], ribbonBlue);

  // --- Pistenplan / Info-Board on the Forecourt (-Z flank, clearly visible!) ---
  const signGrp = new THREE.Group();
  signGrp.position.set(24.5, 0, -7.2);
  signGrp.rotation.y = -Math.PI * 0.28;

  for (const sx of [-1.25, 1.25]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.85, 8), mats.steelGalvanized);
    leg.position.set(sx, 1.42, 0);
    leg.castShadow = true;
    signGrp.add(leg);
  }
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.74, 1.72, 0.12), mats.steelAnthracite);
  boardFrame.position.set(0, 1.92, 0);
  boardFrame.castShadow = true;
  signGrp.add(boardFrame);

  const mapTex = createPistenplanTexture();
  const mapMat = new THREE.MeshStandardMaterial({
    map: mapTex,
    emissiveMap: mapTex,
    emissive: 0xffffff,
    emissiveIntensity: 0.42,
    roughness: 0.36,
    metalness: 0.1
  });
  for (const sgn of [-1, 1]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.58, 1.58), mapMat);
    face.position.set(0, 1.92, sgn * 0.065);
    face.rotation.y = sgn > 0 ? 0 : Math.PI;
    signGrp.add(face);
  }

  // Small angled alpine timber/metal snow canopy above the info board
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.10, 0.72), mats.steelAnthracite);
  canopy.position.set(0, 2.86, 0);
  canopy.rotation.x = 0.18;
  signGrp.add(canopy);

  group.add(signGrp);
  return { group, mapMat };
}

function buildQueuePolyline() {
  // Smooth S-shaped zigzag path from rear entry (X=25.6, Z=+3.8) through 3 corral lanes to RFID turnstiles (X=16.7)
  const waypoints = [
    new THREE.Vector3(26.0, 0, 4.0),
    new THREE.Vector3(23.7, 0, 3.8),
    new THREE.Vector3(23.7, 0, -3.5),
    new THREE.Vector3(22.6, 0, -3.9),
    new THREE.Vector3(21.5, 0, -3.5),
    new THREE.Vector3(21.5, 0, 3.6),
    new THREE.Vector3(20.4, 0, 4.0),
    new THREE.Vector3(19.3, 0, 3.6),
    new THREE.Vector3(19.3, 0, -1.8),
    new THREE.Vector3(18.0, 0, -0.9),
    new THREE.Vector3(16.7, 0, -0.9), // Through middle RFID turnstile
    new THREE.Vector3(14.5, 0, 0.6)   // Into EG entrance hall
  ];

  const curve = new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.35);
  const samples = curve.getSpacedPoints(180);
  const totalLen = curve.getLength();

  const sampleAt = (sRaw) => {
    const s = ((sRaw % totalLen) + totalLen) % totalLen;
    const u = (s / totalLen) * (samples.length - 1);
    const i0 = Math.floor(u);
    const i1 = Math.min(samples.length - 1, i0 + 1);
    const f = u - i0;
    const p0 = samples[i0];
    const p1 = samples[i1];
    const x = p0.x + (p1.x - p0.x) * f;
    const z = p0.z + (p1.z - p0.z) * f;
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    const yaw = Math.atan2(dx, dz);
    return { x, z, yaw };
  };

  return { totalLen, sampleAt };
}

// =========================================================================
// 4. MAIN ENTRY: BUILD QUEUE, INDOOR PASSENGERS & CARVING PISTE SKIERS
// =========================================================================
export function buildAlpineCrowdAndSkiers(mats) {
  const root = new THREE.Group();
  root.name = 'AlpineCrowdAndSkiers';

  const rand = makeRand(20261205);
  const pool = createFigureAssetPool();

  // --- A. Forecourt Queue Corrals & Pistenplan Info-Board ---
  const infra = buildQueueCorralsAndSign(mats);
  root.add(infra.group);

  // --- B. 32 Animated Queue Skiers & Snowboarders ---
  const queuePath = buildQueuePolyline();
  const queueCount = 32;
  const queueSpacing = queuePath.totalLen / queueCount;
  const queuePeople = [];

  for (let i = 0; i < queueCount; i++) {
    const r = rand();
    const mode = r < 0.42 ? 'queue_ski_shoulder' : (r < 0.76 ? 'queue_ski_stand' : 'queue_board');
    const fig = buildWinterFigure(pool, rand, mode);
    root.add(fig.root);
    queuePeople.push({
      fig,
      baseS: i * queueSpacing,
      lateralOffset: (rand() - 0.5) * 0.34,
      bobPhase: rand() * Math.PI * 2,
      headPhase: rand() * Math.PI * 2,
      headSpeed: 0.45 + rand() * 0.55
    });
  }

  // --- C. 9 Visible Waiting Passengers Inside Warmly Lit EG Boarding Hall ---
  const indoorPeople = [];
  const indoorCoords = [
    [-1.4, 5.55], [-0.4, 5.85], [0.4, 5.50],
    [1.3, 5.90],  [2.1, 5.55],  [2.9, 5.85],
    [3.8, 5.55],  [4.6, 5.30],  [10.2, 4.4]
  ];
  for (let i = 0; i < indoorCoords.length; i++) {
    const [ix, iz] = indoorCoords[i];
    const mode = i % 3 === 0 ? 'queue_board' : (i % 2 === 0 ? 'queue_ski_stand' : 'queue_ski_shoulder');
    const fig = buildWinterFigure(pool, rand, mode);
    fig.root.position.set(ix, 0.02, iz);
    // Face the arriving 24er cabins (-Z direction)
    fig.root.rotation.y = Math.PI + (rand() - 0.5) * 0.45;
    root.add(fig.root);
    indoorPeople.push({
      fig,
      baseYaw: fig.root.rotation.y,
      phase: rand() * Math.PI * 2,
      speed: 0.6 + rand() * 0.5
    });
  }

  // --- D. 10 Animated Carving Skiers & Snowboarders on the Groomed Ski Piste ---
  const skierCount = 10;
  const pisteStartX = 152.0;
  const pisteEndX = 11.0;
  const pisteSpanX = pisteStartX - pisteEndX;
  const pisteSkiers = [];

  for (let i = 0; i < skierCount; i++) {
    const isBoarder = i % 3 === 1;
    const fig = buildWinterFigure(pool, rand, isBoarder ? 'carve_board' : 'carve_ski');
    root.add(fig.root);
    pisteSkiers.push({
      fig,
      isBoarder,
      x: pisteStartX - (i / skierCount) * pisteSpanX - rand() * 6.0,
      baseSpeedX: 5.8 + rand() * 3.4, // ~6.5..10.5 m/s along slope
      carveFreq: 0.14 + rand() * 0.075, // Spatial S-turn frequency along X
      carveAmp: 2.3 + rand() * 1.9,
      carvePhase: rand() * Math.PI * 2,
      laneBias: (rand() - 0.5) * 1.6,
      sprayTimer: rand() * 0.08
    });
  }

  // --- E. Pooled Snow Spray Particle System (Schneestaub beim Carven) ---
  const maxParticles = 220;
  const sprayPos = new Float32Array(maxParticles * 3);
  const sprayVel = new Float32Array(maxParticles * 3);
  const sprayLife = new Float32Array(maxParticles); // 0 = dead, >0 = remaining seconds
  const sprayMaxLife = new Float32Array(maxParticles);
  const sprayColors = new Float32Array(maxParticles * 3);
  for (let i = 0; i < maxParticles; i++) {
    sprayPos[i * 3 + 1] = -500;
    sprayLife[i] = 0;
  }

  const sprayGeo = new THREE.BufferGeometry();
  sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
  sprayGeo.setAttribute('color', new THREE.BufferAttribute(sprayColors, 3));

  const sprayMat = new THREE.PointsMaterial({
    size: 0.96,
    map: createSnowSprayTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    sizeAttenuation: true
  });
  const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
  sprayPoints.frustumCulled = false;
  root.add(sprayPoints);

  let sprayCursor = 0;
  const spawnSpray = (x, y, z, vx, vy, vz) => {
    const idx = sprayCursor;
    sprayCursor = (sprayCursor + 1) % maxParticles;
    sprayPos[idx * 3] = x;
    sprayPos[idx * 3 + 1] = y;
    sprayPos[idx * 3 + 2] = z;
    sprayVel[idx * 3] = vx;
    sprayVel[idx * 3 + 1] = vy;
    sprayVel[idx * 3 + 2] = vz;
    const life = 0.42 + rand() * 0.24;
    sprayLife[idx] = life;
    sprayMaxLife[idx] = life;
    sprayColors[idx * 3] = 0.92;
    sprayColors[idx * 3 + 1] = 0.96;
    sprayColors[idx * 3 + 2] = 1.0;
  };

  // --- F. Real-Time Update Loop ---
  let elapsed = 0;
  let queueAdvanceDist = 0;

  function update(dt, isNight) {
    if (dt <= 0) return;
    elapsed += dt;

    // Update info-board glow subtly between Blue Hour & Alpine Day
    infra.mapMat.emissiveIntensity = isNight ? 0.56 : 0.16;

    // 1. Step-wise realistic queue advancement (shuffle forward for 1.6 s, pause 2.4 s!)
    const cycleT = elapsed % 4.0;
    const isShuffling = cycleT < 1.6;
    const shuffleVel = isShuffling ? Math.sin((cycleT / 1.6) * Math.PI) * 0.78 : 0;
    queueAdvanceDist += shuffleVel * dt;

    for (let i = 0; i < queuePeople.length; i++) {
      const p = queuePeople[i];
      const s = p.baseS + queueAdvanceDist;
      const pt = queuePath.sampleAt(s);
      const nx = Math.cos(pt.yaw);
      const nz = -Math.sin(pt.yaw);
      const px = pt.x + nx * p.lateralOffset;
      const pz = pt.z + nz * p.lateralOffset;

      // Subtle walking bob while shuffling, gentle weight shift while waiting
      const walkBob = isShuffling ? Math.abs(Math.sin(elapsed * 7.2 + p.bobPhase)) * 0.045 : 0;
      const idleSway = Math.sin(elapsed * 1.4 + p.bobPhase) * 0.025;

      p.fig.root.position.set(px, 0.02 + walkBob, pz);
      p.fig.root.rotation.y = pt.yaw;
      p.fig.body.rotation.z = idleSway;
      p.fig.headGroup.rotation.y = Math.sin(elapsed * p.headSpeed + p.headPhase) * 0.32;

      if (isShuffling) {
        const stride = Math.sin(elapsed * 7.2 + p.bobPhase) * 0.16;
        p.fig.legL.rotation.x = stride;
        p.fig.legR.rotation.x = -stride;
      } else {
        p.fig.legL.rotation.x *= 0.85;
        p.fig.legR.rotation.x *= 0.85;
      }
    }

    // 2. Indoor EG waiting passengers subtle idle animation
    for (const p of indoorPeople) {
      p.fig.body.rotation.z = Math.sin(elapsed * 1.2 + p.phase) * 0.028;
      p.fig.headGroup.rotation.y = Math.sin(elapsed * p.speed + p.phase) * 0.36;
    }

    // 3. Carving Skiers & Snowboarders descending the groomed ski piste
    for (const sk of pisteSkiers) {
      // Smoothly decelerate in the valley runout near the Talstation forecourt (X < 25)
      const runoutFactor = clamp((sk.x - 10.5) / 16.0, 0.28, 1.0);
      const vx = -sk.baseSpeedX * runoutFactor;
      sk.x += vx * dt;

      if (sk.x < pisteEndX) {
        sk.x = pisteStartX - rand() * 4.0;
      }

      const ampScale = clamp((sk.x - 13.0) / 18.0, 0.18, 1.0);
      const phase = sk.x * sk.carveFreq + sk.carvePhase;
      const pisteZ = evalPisteCenterZ(sk.x);
      const carveOffset = Math.sin(phase) * sk.carveAmp * ampScale + sk.laneBias * ampScale;
      // Gently steer away from the forecourt at the very bottom runout
      const exitDrift = sk.x < 22.0 ? (22.0 - sk.x) * 0.32 : 0;
      const z = pisteZ + carveOffset + exitDrift;

      // Exact derivative along piste for heading & carving banking!
      const dxSample = 0.6;
      const xAhead = sk.x - dxSample;
      const phaseAhead = xAhead * sk.carveFreq + sk.carvePhase;
      const zAhead = evalPisteCenterZ(xAhead) + Math.sin(phaseAhead) * sk.carveAmp * ampScale + sk.laneBias * ampScale + (xAhead < 22.0 ? (22.0 - xAhead) * 0.32 : 0);

      const dzDx = (zAhead - z) / (-dxSample);
      const vz = dzDx * vx;
      const yaw = Math.atan2(vx, vz);

      // Exact terrain height & local slope pitch
      const y = evalTerrainY(sk.x, z);
      const yAhead = evalTerrainY(xAhead, zAhead);
      const horizDist = Math.hypot(dxSample, zAhead - z) || 1;
      const pitch = Math.atan2(y - yAhead, horizDist); // Positive pitches nose downhill (+Z local is forward!)

      // Carving bank angle proportional to lateral curvature (second derivative of sin(phase) -> -sin(phase))
      const curvature = -Math.sin(phase) * sk.carveAmp * ampScale * sk.carveFreq;
      const bankAngle = clamp(curvature * 1.45, -0.56, 0.56);

      sk.fig.root.position.set(sk.x, y + 0.02, z);
      sk.fig.root.rotation.order = 'YXZ';
      sk.fig.root.rotation.y = yaw;
      sk.fig.root.rotation.x = pitch;
      sk.fig.root.rotation.z = bankAngle;

      // Emit subtle white snow spray behind ski/board edge during active carving!
      sk.sprayTimer -= dt;
      if (sk.sprayTimer <= 0 && Math.abs(bankAngle) > 0.14 && sk.x > 20.0) {
        sk.sprayTimer = 0.045 + rand() * 0.035;
        const kickSign = bankAngle > 0 ? -1 : 1;
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);
        spawnSpray(
          sk.x - Math.sin(yaw) * 0.55 + rightX * kickSign * 0.18,
          y + 0.14,
          z - Math.cos(yaw) * 0.55 + rightZ * kickSign * 0.18,
          rightX * kickSign * (1.2 + rand() * 1.1) - vx * 0.12,
          0.65 + rand() * 0.85,
          rightZ * kickSign * (1.2 + rand() * 1.1) - vz * 0.12
        );
      }
    }

    // 4. Advance snow spray particles
    const posAttr = sprayGeo.attributes.position;
    const colAttr = sprayGeo.attributes.color;
    const bright = isNight ? 0.68 : 1.0;

    for (let i = 0; i < maxParticles; i++) {
      if (sprayLife[i] <= 0) continue;
      sprayLife[i] -= dt;
      if (sprayLife[i] <= 0) {
        sprayPos[i * 3 + 1] = -500;
        continue;
      }
      sprayVel[i * 3] *= 0.94;
      sprayVel[i * 3 + 1] -= 2.8 * dt;
      sprayVel[i * 3 + 2] *= 0.94;
      sprayPos[i * 3] += sprayVel[i * 3] * dt;
      sprayPos[i * 3 + 1] += sprayVel[i * 3 + 1] * dt;
      sprayPos[i * 3 + 2] += sprayVel[i * 3 + 2] * dt;

      const fade = clamp(sprayLife[i] / sprayMaxLife[i], 0, 1) * bright;
      sprayColors[i * 3] = 0.86 * fade;
      sprayColors[i * 3 + 1] = 0.93 * fade;
      sprayColors[i * 3 + 2] = 1.0 * fade;
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  return { root, update };
}
