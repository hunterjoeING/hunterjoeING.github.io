// USS Nimitz (CVN-68) – High-Detail Procedural 333 m Carrier (Haze Gray Flared Hull, Catwalks, CIWS, Hangar Bays,
// High-Res Non-Skid Flight Deck + Bump Map, Detailed Island + Lattice Mast + Tilly Crane, Dynamic Wires & X-Ray Machinery)

import * as THREE from 'three';
import { NIMITZ_SPECS, angledToWorld } from './nz-data.js';

// Authentic CVN-68 asymmetric flight deck polygon in world (x, z)
const DECK_POLY_XZ = [
  [166.4, 15.0],   // Bow starboard corner
  [166.4, -13.0],  // Bow port corner
  [124.0, -24.0],  // Port bow flare
  [84.0, -39.5],   // Angled deck forward port corner
  [-116.0, -38.5], // Port waist / IFLOLS sponson
  [-166.4, -22.0], // Stern port corner
  [-166.4, 24.5],  // Stern starboard corner
  [-110.0, 35.5],  // Starboard aft sponson
  [78.0, 35.5],    // Starboard forward sponson
  [128.0, 23.0]    // Starboard bow taper
];

const DECK_X_MIN = -168;
const DECK_X_MAX = 168;
const DECK_Z_MIN = -42;
const DECK_Z_MAX = 42;

function worldToCanvas(x, z, w, h) {
  const u = (x - DECK_X_MIN) / (DECK_X_MAX - DECK_X_MIN);
  const v = (z - DECK_Z_MIN) / (DECK_Z_MAX - DECK_Z_MIN);
  return [u * w, v * h];
}

/**
 * Generates high-resolution Albedo (2048×1024) + Bump/Non-Skid (1024×512) textures for the flight deck:
 * coarse non-skid grain, steel plate seams, heavy touchdown tire skid marks, JBD exhaust soot, and razor-sharp markings.
 */
function createFlightDeckTextures() {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // 1. Weathered dark non-skid deck base (slightly lighter than pure black so shadows & skid marks pop!)
  ctx.fillStyle = '#3c434d';
  ctx.fillRect(0, 0, w, h);

  // Subtle steel deck plate grid seams
  ctx.strokeStyle = 'rgba(22, 26, 32, 0.24)';
  ctx.lineWidth = 1.5;
  for (let gx = 0; gx < w; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Coarse multi-scale non-skid asphalt speckles & weathering patches
  for (let i = 0; i < 12000; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    const shade = 46 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgba(${shade},${shade + 4},${shade + 9},0.32)`;
    ctx.fillRect(gx, gy, 2 + Math.random() * 7, 2 + Math.random() * 4);
  }

  // Subtle deck-edge white border along polygon
  ctx.save();
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  DECK_POLY_XZ.forEach(([x, z], idx) => {
    const [cx, cy] = worldToCanvas(x, z, w, h);
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // 2. 9° Angled Landing Deck + Heavy Rubber Tire Skid Marks
  const { lengthM, widthM, wiresS } = NIMITZ_SPECS.angledDeck;
  const halfW = widthM * 0.5;

  const p0 = angledToWorld(0, -halfW);
  const p1 = angledToWorld(lengthM, -halfW);
  const p2 = angledToWorld(lengthM, halfW);
  const p3 = angledToWorld(0, halfW);
  ctx.save();
  ctx.fillStyle = 'rgba(24, 28, 34, 0.28)';
  ctx.beginPath();
  [p0, p1, p2, p3].forEach((p, i) => {
    const [cx, cy] = worldToCanvas(p.x, p.z, w, h);
    if (i === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Heavy black rubber tire skid marks in the Wire 1–4 touchdown zone!
  ctx.save();
  for (let i = 0; i < 95; i++) {
    const s = 26 + Math.random() * 68;
    const lat = (Math.random() - 0.5) * 11.5;
    const len = 10 + Math.random() * 22;
    const a = angledToWorld(s, lat);
    const b = angledToWorld(s + len, lat + (Math.random() - 0.5) * 0.6);
    const [ax, ay] = worldToCanvas(a.x, a.z, w, h);
    const [bx, by] = worldToCanvas(b.x, b.z, w, h);
    ctx.strokeStyle = `rgba(11, 13, 17, ${(0.22 + Math.random() * 0.34).toFixed(2)})`;
    ctx.lineWidth = 2.5 + Math.random() * 4.5;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
  ctx.restore();

  // Exhaust soot / blast scorch behind each Catapult JBD
  for (const cat of NIMITZ_SPECS.catapults) {
    const [jx, jy] = worldToCanvas(cat.jbdX - 5, cat.jbdZ, w, h);
    const grad = ctx.createRadialGradient(jx, jy, 4, jx, jy, 52);
    grad.addColorStop(0, 'rgba(12, 14, 18, 0.58)');
    grad.addColorStop(0.55, 'rgba(18, 22, 27, 0.28)');
    grad.addColorStop(1, 'rgba(18, 22, 27, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(jx, jy, 52, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawAngledLine(s0, lat0, s1, lat1, color, lineWidth, dash = []) {
    const a = angledToWorld(s0, lat0);
    const b = angledToWorld(s1, lat1);
    const [ax, ay] = worldToCanvas(a.x, a.z, w, h);
    const [bx, by] = worldToCanvas(b.x, b.z, w, h);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.restore();
  }

  // Crisp angled deck white/red foul lines & centerline
  drawAngledLine(2, -halfW, lengthM, -halfW, '#f8fafc', 7.5);
  drawAngledLine(2, halfW, lengthM, halfW, '#f8fafc', 7.5);
  drawAngledLine(4, -halfW + 1.6, lengthM - 2, -halfW + 1.6, '#ef4444', 4.5, [24, 18]);
  drawAngledLine(4, halfW - 1.6, lengthM - 2, halfW - 1.6, '#ef4444', 4.5, [24, 18]);

  drawAngledLine(6, 0, lengthM - 6, 0, '#f8fafc', 6.5, [34, 24]);
  drawAngledLine(6, 0, lengthM - 6, 0, '#facc15', 2.5, [34, 24]);

  // Stern ramp threshold chevrons
  for (let lat = -10; lat <= 10; lat += 4) {
    drawAngledLine(4, lat, 13, lat, '#f8fafc', 5.5);
  }

  // Wire 1–4 deck reference markings
  wiresS.forEach((ws, idx) => {
    drawAngledLine(ws, -13.5, ws, 13.5, idx === 2 ? 'rgba(250, 204, 21, 0.65)' : 'rgba(226, 232, 240, 0.42)', 3.2);
  });

  // 3. Catapult Tracks (Cat 1–4)
  for (const cat of NIMITZ_SPECS.catapults) {
    const dx = Math.cos(cat.headingRad);
    const dz = -Math.sin(cat.headingRad);
    const [ax, ay] = worldToCanvas(cat.startX, cat.z, w, h);
    const [bx, by] = worldToCanvas(cat.startX + dx * cat.strokeM, cat.z + dz * cat.strokeM, w, h);

    ctx.save();
    ctx.strokeStyle = '#141921';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();

    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.8;
    ctx.setLineDash([18, 12]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Crisp Bow Hull Number "68"
  const [n68x, n68y] = worldToCanvas(151, 1.0, w, h);
  ctx.save();
  ctx.translate(n68x, n68y);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '900 112px "Outfit", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#0f172a';
  ctx.strokeText('68', 0, 0);
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('68', 0, 0);
  ctx.restore();

  const colorTex = new THREE.CanvasTexture(canvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 8;

  // 5. Procedural Non-Skid Bump/Roughness Map (1024×512)
  const bw = 1024;
  const bh = 512;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = bw;
  bCanvas.height = bh;
  const bctx = bCanvas.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, bw, bh);
  for (let i = 0; i < 16000; i++) {
    const v = 90 + Math.floor(Math.random() * 85);
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(Math.random() * bw, Math.random() * bh, 2, 2);
  }
  const bumpTex = new THREE.CanvasTexture(bCanvas);
  bumpTex.anisotropy = 4;

  return { colorTex, bumpTex };
}

function createDeckGeometry() {
  const shape = new THREE.Shape();
  DECK_POLY_XZ.forEach(([x, z], idx) => {
    if (idx === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: NIMITZ_SPECS.hull.deckThickness,
    bevelEnabled: false
  });
  geo.rotateX(Math.PI / 2);

  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uvs[i * 2] = (x - DECK_X_MIN) / (DECK_X_MAX - DECK_X_MIN);
    uvs[i * 2 + 1] = 1 - (z - DECK_Z_MIN) / (DECK_Z_MAX - DECK_Z_MIN);
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper: builds a reusable Phalanx CIWS mount (iconic white R2-D2 dome + gun barrel).
 */
function buildPhalanxCIWS(matWhite, matDark, matHull) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 1.2, 10), matHull);
  base.position.y = 0.6;
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 2.2, 12), matWhite);
  dome.position.y = 2.2;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8), matWhite);
  cap.position.y = 3.3;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 2.3, 8), matDark);
  barrel.rotation.z = Math.PI / 2 - 0.35;
  barrel.position.set(1.0, 2.2, 0);
  g.add(base, dome, cap, barrel);
  return g;
}

/**
 * Helper: builds the iconic yellow carrier crash crane ("Tilly") parked beside the Island.
 */
function buildTillyCrane(matYellow, matDark, matGlass) {
  const g = new THREE.Group();
  // Chassis & wheels
  const body = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.1, 3.2), matYellow);
  body.position.set(0, 1.55, 0);
  body.castShadow = true;
  g.add(body);

  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 3.1), matDark);
  counter.position.set(-2.7, 2.2, 0);
  g.add(counter);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.8, 1.5), matYellow);
  cab.position.set(1.4, 3.2, 0.75);
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.56), matGlass);
  cabGlass.position.set(1.6, 3.35, 0.75);
  g.add(cab, cabGlass);

  for (const wx of [-2.3, 2.3]) {
    for (const wz of [-1.55, 1.55]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.45, 12), matDark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.75, wz);
      g.add(wheel);
    }
  }

  // Angled heavy crane boom
  const boom = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.85, 0.95), matYellow);
  boom.position.set(3.2, 5.6, -0.35);
  boom.rotation.z = 0.46;
  boom.castShadow = true;
  g.add(boom);

  return g;
}

/**
 * Helper: builds a compact yellow US Navy flight-deck tractor ("Mule") for human/jet scale.
 */
function buildDeckTractor(matYellow, matDark) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.95, 1.7), matYellow);
  body.position.y = 0.72;
  body.castShadow = true;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 1.1), matDark);
  seat.position.set(-0.4, 1.3, 0);
  g.add(body, seat);
  for (const wx of [-1.05, 1.05]) {
    for (const wz of [-0.82, 0.82]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.25, 10), matDark);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.35, wz);
      g.add(w);
    }
  }
  return g;
}

export function buildNimitzCarrier(scene) {
  const root = new THREE.Group();
  root.name = 'ussNimitzCVN68';

  const deckY = NIMITZ_SPECS.hull.deckY;

  // Authentic US Navy Haze Gray & Naval PBR Materials (balanced lightness so details & shadows read clearly!)
  const matHazeGray = new THREE.MeshStandardMaterial({
    color: 0x7b8693,
    roughness: 0.66,
    metalness: 0.14
  });
  const matHazeMid = new THREE.MeshStandardMaterial({
    color: 0x67727f,
    roughness: 0.72,
    metalness: 0.16
  });
  const matHazeLight = new THREE.MeshStandardMaterial({
    color: 0x8f9aa6,
    roughness: 0.60,
    metalness: 0.14
  });
  const matDarkSteel = new THREE.MeshStandardMaterial({
    color: 0x363e48,
    roughness: 0.68,
    metalness: 0.35
  });
  const matAntiFouling = new THREE.MeshStandardMaterial({
    color: 0x8c2525, // Crisp US Navy dark red anti-fouling hull paint at waterline!
    roughness: 0.62,
    metalness: 0.08
  });
  const matBootTop = new THREE.MeshStandardMaterial({
    color: 0x1c2128,
    roughness: 0.70,
    metalness: 0.14
  });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x0c1e30,
    roughness: 0.10,
    metalness: 0.90,
    emissive: 0x0d3b54,
    emissiveIntensity: 0.38
  });
  const matYellow = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.42,
    metalness: 0.22
  });
  const matWhite = new THREE.MeshStandardMaterial({
    color: 0xedf2f7,
    roughness: 0.38,
    metalness: 0.06
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0xa6b2bf,
    roughness: 0.34,
    metalness: 0.72
  });
  const matHangarGlow = new THREE.MeshStandardMaterial({
    color: 0x26221e,
    roughness: 0.85,
    emissive: 0xd97706,
    emissiveIntensity: 0.65
  });

  // =========================================================================
  // 1. AUTHENTIC FLARED HULL (Anti-Fouling Waterline + Tapered Bow + Buttresses)
  // =========================================================================
  const waterlineShape = new THREE.Shape();
  waterlineShape.moveTo(164.5, 0);
  waterlineShape.lineTo(132.0, 10.5);
  waterlineShape.lineTo(74.0, 20.0);
  waterlineShape.lineTo(-140.0, 20.0);
  waterlineShape.lineTo(-165.0, 14.8);
  waterlineShape.lineTo(-165.0, -14.8);
  waterlineShape.lineTo(-140.0, -20.0);
  waterlineShape.lineTo(74.0, -20.0);
  waterlineShape.lineTo(132.0, -10.5);
  waterlineShape.closePath();

  // Flared upper-hull silhouette (wider bow flare & aft sponsons meeting flight deck)
  const flaredShape = new THREE.Shape();
  flaredShape.moveTo(166.0, 0);
  flaredShape.lineTo(144.0, 13.5);
  flaredShape.lineTo(86.0, 24.5);
  flaredShape.lineTo(-136.0, 24.5);
  flaredShape.lineTo(-165.8, 17.5);
  flaredShape.lineTo(-165.8, -17.5);
  flaredShape.lineTo(-136.0, -25.5);
  flaredShape.lineTo(84.0, -26.5);
  flaredShape.lineTo(144.0, -13.0);
  flaredShape.closePath();

  // Visible dark-red anti-fouling lower hull right at the waterline (y = -10.5 .. +1.7)
  const lowerHullGeo = new THREE.ExtrudeGeometry(waterlineShape, { depth: 12.2, bevelEnabled: false });
  lowerHullGeo.rotateX(Math.PI / 2);
  const lowerHull = new THREE.Mesh(lowerHullGeo, matAntiFouling);
  lowerHull.position.y = 1.7;
  root.add(lowerHull);

  // Crisp black boot-top stripe (y = +1.7 .. +2.7)
  const bootGeo = new THREE.ExtrudeGeometry(waterlineShape, { depth: 1.05, bevelEnabled: false });
  bootGeo.rotateX(Math.PI / 2);
  const bootMesh = new THREE.Mesh(bootGeo, matBootTop);
  bootMesh.position.y = 2.75;
  bootMesh.scale.set(1.002, 1, 1.004);
  root.add(bootMesh);

  // Mid Haze-Gray hull (y = +2.7 .. +12.4) & Flared Upper Hull (y = +12.4 .. +19.35)
  // Both use matUpperHull so X-Ray mode fades them cleanly to reveal under-deck C-13 & Mk 7!
  const matUpperHull = matHazeGray.clone();
  const midHullGeo = new THREE.ExtrudeGeometry(waterlineShape, { depth: 9.8, bevelEnabled: false });
  midHullGeo.rotateX(Math.PI / 2);
  const midHull = new THREE.Mesh(midHullGeo, matUpperHull);
  midHull.position.y = 12.5;
  midHull.castShadow = true;
  midHull.receiveShadow = true;
  root.add(midHull);

  const upperHullGeo = new THREE.ExtrudeGeometry(flaredShape, { depth: 6.95, bevelEnabled: false });
  upperHullGeo.rotateX(Math.PI / 2);
  const upperHull = new THREE.Mesh(upperHullGeo, matUpperHull);
  upperHull.position.y = 19.35;
  upperHull.castShadow = true;
  upperHull.receiveShadow = true;
  root.add(upperHull);

  // Structural Under-Deck Overhang Sponson + Angled Steel Buttress Struts
  const sponsonGroup = new THREE.Group();
  const sponsonCore = new THREE.Mesh(new THREE.BoxGeometry(225, 3.6, 56), matHazeMid);
  sponsonCore.position.set(-16, 17.5, -1.2);
  sponsonCore.receiveShadow = true;
  sponsonGroup.add(sponsonCore);

  // Angled structural buttress struts under starboard & port deck overhangs
  for (let bx = -135; bx <= 105; bx += 22) {
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.8, 1.2), matHazeMid);
      strut.position.set(bx, 15.2, side * 26.8);
      strut.rotation.x = side * 0.56;
      strut.castShadow = true;
      sponsonGroup.add(strut);
    }
  }
  root.add(sponsonGroup);

  // =========================================================================
  // 2. HULL SIDE DETAILS: Catwalks, Hangar Bay Doors, CIWS Sponsons & Life Rafts
  // =========================================================================
  const hullDetails = new THREE.Group();

  // Wrap-around Catwalks recessed below flight deck edge (starboard + port)
  const stbdCatwalk = new THREE.Mesh(new THREE.BoxGeometry(200, 0.45, 2.2), matHazeLight);
  stbdCatwalk.position.set(-12, deckY - 1.35, 35.8);
  const stbdRail = new THREE.Mesh(new THREE.BoxGeometry(200, 0.9, 0.16), matHazeLight);
  stbdRail.position.set(-12, deckY - 0.75, 36.85);
  const portCatwalk = new THREE.Mesh(new THREE.BoxGeometry(196, 0.45, 2.2), matHazeLight);
  portCatwalk.position.set(-18, deckY - 1.35, -39.0);
  const portRail = new THREE.Mesh(new THREE.BoxGeometry(196, 0.9, 0.16), matHazeLight);
  portRail.position.set(-18, deckY - 0.75, -40.05);
  hullDetails.add(stbdCatwalk, stbdRail, portCatwalk, portRail);

  // White cylindrical life-raft canisters mounted in racks along both catwalks
  for (let rx = -100; rx <= 70; rx += 28) {
    for (const zPos of [36.5, -39.6]) {
      for (let k = 0; k < 3; k++) {
        const raft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.15, 8), matWhite);
        raft.rotation.z = Math.PI / 2;
        raft.position.set(rx + k * 1.4, deckY - 0.95, zPos);
        hullDetails.add(raft);
      }
    }
  }

  // Recessed Warm-Lit Hangar Bay Door Openings behind the 4 Aircraft Elevators
  for (const el of NIMITZ_SPECS.elevators) {
    const hangarOpening = new THREE.Mesh(new THREE.BoxGeometry(19.5, 7.6, 1.4), matHangarGlow);
    hangarOpening.position.set(el.x, 10.6, el.side * 20.1);
    hullDetails.add(hangarOpening);

    // Dark recessed door frame header
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.9, 2.2), matDarkSteel);
    frameTop.position.set(el.x, 14.6, el.side * 20.4);
    hullDetails.add(frameTop);
  }

  // 3 Phalanx CIWS Sponsons (bow starboard, stern port, stern starboard)
  const ciwsPositions = [
    [116, 15.6, 23.5, 0],
    [-156, 15.2, -23.5, Math.PI],
    [-156, 15.2, 25.5, Math.PI]
  ];
  for (const [cx, cy, cz, rotY] of ciwsPositions) {
    const spon = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.4, 5.2), matHazeMid);
    spon.position.set(cx, cy - 1.2, cz);
    hullDetails.add(spon);
    const ciws = buildPhalanxCIWS(matWhite, matDarkSteel, matHazeGray);
    ciws.position.set(cx, cy, cz);
    ciws.rotation.y = rotY;
    hullDetails.add(ciws);
  }

  root.add(hullDetails);

  // =========================================================================
  // 3. FLIGHT DECK (High-Res Non-Skid + Bump Map + Smooth X-Ray Transparency)
  // =========================================================================
  const { colorTex, bumpTex } = createFlightDeckTextures();
  const deckMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.12,
    roughness: 0.86,
    metalness: 0.08,
    transparent: false,
    opacity: 1.0,
    side: THREE.DoubleSide
  });
  const deckGeo = createDeckGeometry();
  const deckMesh = new THREE.Mesh(deckGeo, deckMat);
  deckMesh.position.y = deckY;
  deckMesh.receiveShadow = true;
  root.add(deckMesh);

  // =========================================================================
  // 4. DETAILED ISLAND SUPERSTRUCTURE + LATTICE MAST + 3 RADARS + "TILLY" CRANE
  // =========================================================================
  const islandGroup = new THREE.Group();
  islandGroup.position.set(NIMITZ_SPECS.island.centerX, deckY, NIMITZ_SPECS.island.centerZ);

  // Tier 1: Lower Flight-Deck Ops & Ready Rooms
  const islBase = new THREE.Mesh(new THREE.BoxGeometry(36, 10.5, 10.4), matHazeGray);
  islBase.position.set(0, 5.25, 0);
  islBase.castShadow = true;
  islBase.receiveShadow = true;
  islandGroup.add(islBase);

  // Tier 2: Navigation Bridge & Flag Bridge
  const islMid = new THREE.Mesh(new THREE.BoxGeometry(27, 9.2, 9.4), matHazeGray);
  islMid.position.set(2.2, 15.1, 0);
  islMid.castShadow = true;
  islMid.receiveShadow = true;
  islandGroup.add(islMid);

  // Wrap-around Observation Balconies & Railings on Bridge & Flag Bridge
  for (const by of [10.6, 14.8, 19.6]) {
    const balc = new THREE.Mesh(new THREE.BoxGeometry(29.2, 0.35, 11.4), matHazeLight);
    balc.position.set(2.2, by, 0);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(29.4, 0.75, 11.6), matHazeMid);
    rail.position.set(2.2, by + 0.52, 0);
    islandGroup.add(balc, rail);
  }

  // Pri-Fly Control Tower overhanging flight deck (-Z side)
  const priFly = new THREE.Mesh(new THREE.BoxGeometry(14.5, 4.4, 11.8), matHazeMid);
  priFly.position.set(-2.2, 16.0, -1.3);
  priFly.castShadow = true;
  islandGroup.add(priFly);

  // Crisp Dark Reflective Window Bands (Bridge + Flag Bridge + Pri-Fly)
  const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(25.8, 2.0, 9.8), matGlass);
  bridgeWin.position.set(2.6, 17.6, 0);
  const flagWin = new THREE.Mesh(new THREE.BoxGeometry(23.5, 1.5, 9.8), matGlass);
  flagWin.position.set(2.8, 13.1, 0);
  const priFlyWin = new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.2, 12.2), matGlass);
  priFlyWin.position.set(-2.2, 16.3, -1.3);
  islandGroup.add(bridgeWin, flagWin, priFlyWin);

  // Tier 3: Upper Communications Deck
  const islTop = new THREE.Mesh(new THREE.BoxGeometry(17, 4.2, 7.6), matHazeGray);
  islTop.position.set(1.2, 21.8, 0);
  islTop.castShadow = true;
  islandGroup.add(islTop);

  // Open 4-Leg Steel Lattice Mast + Platforms
  const mastGroup = new THREE.Group();
  mastGroup.position.set(4.5, 23.8, 0);
  for (const [lx, lz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 21, 6), matHazeMid);
    leg.position.set(lx * 0.65, 10.5, lz * 0.65);
    leg.rotation.z = lx * 0.045;
    leg.rotation.x = -lz * 0.045;
    mastGroup.add(leg);
  }
  for (const py of [5.5, 11.5, 17.5]) {
    const plat = new THREE.Mesh(new THREE.BoxGeometry(3.6 - py * 0.07, 0.3, 3.6 - py * 0.07), matHazeLight);
    plat.position.y = py;
    mastGroup.add(plat);
  }
  const mastSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 8, 6), matDarkSteel);
  mastSpire.position.y = 24.5;
  mastGroup.add(mastSpire);
  islandGroup.add(mastGroup);

  // Secondary Aft Radar Mast
  const aftMast = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.88, 13.5, 8), matHazeMid);
  aftMast.position.set(-10.2, 22.0, 0);
  islandGroup.add(aftMast);

  // 3 Slowly Rotating Radars (AN/SPS-48E 3D, AN/SPS-49 Search, SPN-43 Navigation)
  const radar48 = new THREE.Group();
  radar48.position.set(4.5, 36.8, 0);
  const dish48 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 4.6, 5.2), matSteel);
  dish48.rotation.z = -0.22;
  radar48.add(dish48);
  islandGroup.add(radar48);

  const radar49 = new THREE.Group();
  radar49.position.set(-10.2, 29.5, 0);
  const dish49 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.0, 7.6), matSteel);
  radar49.add(dish49);
  islandGroup.add(radar49);

  const radarNav = new THREE.Group();
  radarNav.position.set(4.5, 41.8, 0);
  const dishNav = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.75, 4.2), matWhite);
  radarNav.add(dishNav);
  islandGroup.add(radarNav);

  // White Spherical SATCOM Radomes + Thin Whip Antennas
  const radomeSpots = [[12.2, 21.6, 1.8, 1.65], [-5.2, 25.0, 0, 1.35], [12.5, 11.8, -3.2, 1.05]];
  for (const [rx, ry, rz, rr] of radomeSpots) {
    const rd = new THREE.Mesh(new THREE.SphereGeometry(rr, 14, 10), matWhite);
    rd.position.set(rx, ry, rz);
    islandGroup.add(rd);
  }
  for (const [wx, wz] of [[15.5, 4.2], [15.5, -4.2], [-15.5, 4.2], [-15.5, -4.2]]) {
    const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 13.5, 5), matDarkSteel);
    whip.position.set(wx, 17.5, wz);
    whip.rotation.x = wz > 0 ? 0.16 : -0.16;
    islandGroup.add(whip);
  }

  // Crisp Large White "68" Boards on BOTH Starboard & Port sides + Bow Face of Island
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256;
  numCanvas.height = 128;
  const nctx = numCanvas.getContext('2d');
  nctx.fillStyle = '#6f7a87';
  nctx.fillRect(0, 0, 256, 128);
  nctx.font = '900 102px "Outfit", "Arial Black", sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.lineWidth = 6;
  nctx.strokeStyle = '#1e293b';
  nctx.strokeText('68', 128, 68);
  nctx.fillStyle = '#ffffff';
  nctx.fillText('68', 128, 68);
  const numTex = new THREE.CanvasTexture(numCanvas);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const numMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.55 });

  const numBow = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 4.5), numMat);
  numBow.position.set(18.08, 6.2, 0);
  numBow.rotation.y = Math.PI / 2;
  const numStbd = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 5.8), numMat);
  numStbd.position.set(2.0, 6.2, 5.26);
  const numPort = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 5.8), numMat);
  numPort.position.set(2.0, 6.2, -5.26);
  numPort.rotation.y = Math.PI;
  islandGroup.add(numBow, numStbd, numPort);

  root.add(islandGroup);

  // Iconic Yellow Crash Crane ("Tilly") parked beside Island + 3 Deck Tractors
  const tilly = buildTillyCrane(matYellow, matDarkSteel, matGlass);
  tilly.position.set(-14.5, deckY, 27.5);
  tilly.rotation.y = -0.25;
  root.add(tilly);

  const tractorSpots = [
    [-64, 29.5, 0.3],
    [16, 29.8, -0.5],
    [-2, 28.5, 1.4]
  ];
  for (const [tx, tz, trot] of tractorSpots) {
    const mule = buildDeckTractor(matYellow, matDarkSteel);
    mule.position.set(tx, deckY, tz);
    mule.rotation.y = trot;
    root.add(mule);
  }

  // =========================================================================
  // 5. FOUR STRUCTURALLY SUPPORTED DECK-EDGE AIRCRAFT ELEVATORS
  // =========================================================================
  for (const el of NIMITZ_SPECS.elevators) {
    const ez = el.z + el.side * 3.2;
    // Main platform
    const plat = new THREE.Mesh(new THREE.BoxGeometry(21.0, 1.15, 15.2), matDarkSteel);
    plat.position.set(el.x, deckY - 0.58, ez);
    plat.castShadow = true;
    plat.receiveShadow = true;
    root.add(plat);

    // Visible under-platform steel truss & angled support beams (no floating plates!)
    const underFrame = new THREE.Mesh(new THREE.BoxGeometry(19.2, 1.4, 13.4), matHazeMid);
    underFrame.position.set(el.x, deckY - 1.75, ez - el.side * 0.8);
    root.add(underFrame);

    for (const dx of [-8.2, 8.2]) {
      // Diagonal hydraulic lift truss back to hull
      const brace = new THREE.Mesh(new THREE.BoxGeometry(1.1, 10.5, 1.2), matHazeMid);
      brace.position.set(el.x + dx, deckY - 5.2, ez - el.side * 5.8);
      brace.rotation.x = el.side * 0.72;
      root.add(brace);

      // Vertical hull guide rails
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.85, 12.5, 0.95), matDarkSteel);
      rail.position.set(el.x + dx, deckY - 6.8, el.side * 24.4);
      root.add(rail);
    }

    // Yellow safety border bar
    const bar = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.24, 0.48), matYellow);
    bar.position.set(el.x, deckY + 0.1, ez + el.side * 7.45);
    root.add(bar);
  }

  // =========================================================================
  // 6. IFLOLS ("MEATBALL") OPTICAL LANDING SYSTEM (Port Sponson)
  // =========================================================================
  const iflolsGroup = new THREE.Group();
  iflolsGroup.position.set(NIMITZ_SPECS.iflols.x, NIMITZ_SPECS.iflols.y, NIMITZ_SPECS.iflols.z);
  iflolsGroup.rotation.y = NIMITZ_SPECS.angledDeck.angleRad;

  const iflolsHood = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.8, 4.6), matBootTop);
  iflolsGroup.add(iflolsHood);

  const matDatumGreen = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 2.2, 0.5) });
  const datumLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.35, 1.5), matDatumGreen);
  datumLeft.position.set(-0.75, 0, -1.6);
  const datumRight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.35, 1.5), matDatumGreen);
  datumRight.position.set(-0.75, 0, 1.6);
  iflolsGroup.add(datumLeft, datumRight);

  const matMeatball = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.5, 0.15) });
  const meatballMesh = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), matMeatball);
  meatballMesh.position.set(-0.82, 0, 0);
  iflolsGroup.add(meatballMesh);

  root.add(iflolsGroup);

  // =========================================================================
  // 7. FOUR FOLDABLE JET BLAST DEFLECTORS (JBDs) + CAT 1 SHUTTLE
  // =========================================================================
  const jbdPivots = [];
  for (const cat of NIMITZ_SPECS.catapults) {
    const pivot = new THREE.Group();
    pivot.position.set(cat.jbdX, deckY + 0.05, cat.jbdZ);
    pivot.rotation.y = cat.headingRad;

    const panel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.32, cat.jbdWidth), matDarkSteel);
    panel.position.set(-2.2, 0.14, 0);
    panel.castShadow = true;
    pivot.add(panel);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.36, cat.jbdWidth - 0.4), matYellow);
    stripe.position.set(-4.1, 0.14, 0);
    pivot.add(stripe);

    root.add(pivot);
    jbdPivots.push(pivot);
  }

  const cat1 = NIMITZ_SPECS.catapults[0];
  const catShuttle = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.35, 1.1), matYellow);
  catShuttle.position.set(cat1.startX, deckY + 0.18, cat1.z);
  root.add(catShuttle);

  // =========================================================================
  // 8. FOUR DYNAMIC ARRESTING WIRES (Wire 1–4 with V-Deflection)
  // =========================================================================
  const wireEntries = [];
  const wireMat = new THREE.LineBasicMaterial({ color: 0xf8fafc, linewidth: 2 });
  const wireCaughtMat = new THREE.LineBasicMaterial({ color: 0xfacc15, linewidth: 2 });
  const { wiresS, wireSpanHalfM } = NIMITZ_SPECS.angledDeck;

  for (let i = 0; i < wiresS.length; i++) {
    const leftAnchor = angledToWorld(wiresS[i], -wireSpanHalfM, 0.16);
    const midRest = angledToWorld(wiresS[i], 0, 0.16);
    const rightAnchor = angledToWorld(wiresS[i], wireSpanHalfM, 0.16);

    const positions = new Float32Array([
      leftAnchor.x, leftAnchor.y, leftAnchor.z,
      midRest.x, midRest.y, midRest.z,
      rightAnchor.x, rightAnchor.y, rightAnchor.z
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const line = new THREE.Line(geo, wireMat);
    line.frustumCulled = false;
    root.add(line);

    const sheaveL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.4, 10), matYellow);
    sheaveL.position.set(leftAnchor.x, deckY + 0.12, leftAnchor.z);
    const sheaveR = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.4, 10), matYellow);
    sheaveR.position.set(rightAnchor.x, deckY + 0.12, rightAnchor.z);
    root.add(sheaveL, sheaveR);

    wireEntries.push({ line, geo, leftAnchor, midRest, rightAnchor });
  }

  // =========================================================================
  // 9. UNDER-DECK X-RAY MACHINERY (C-13 Steam Catapult + Mk 7 Arresting Gear)
  // =========================================================================
  const machineryGroup = new THREE.Group();
  machineryGroup.name = 'underDeckMachinery';

  const matCylMetal = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.35,
    metalness: 0.8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.18
  });
  const matSteamCore = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.35, 1.55, 2.1),
    transparent: true,
    opacity: 0.85
  });
  const matHydraulicBody = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.38,
    metalness: 0.62,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.22
  });
  const matChrome = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.18,
    metalness: 0.92
  });

  // 9A. C-13 Twin Steam Catapult Cylinders (under Cat 1)
  const { catCylinderY, catCylinderSpacingZ, catCylinderRadius } = NIMITZ_SPECS.machinery;
  const catCenterX = (cat1.startX + cat1.endX) * 0.5;

  for (const side of [-1, 1]) {
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(catCylinderRadius, catCylinderRadius, cat1.strokeM, 12),
      matCylMetal
    );
    cyl.rotation.z = Math.PI / 2;
    cyl.position.set(catCenterX, catCylinderY, cat1.z + side * catCylinderSpacingZ);
    machineryGroup.add(cyl);
  }

  const steamStreamMeshes = [];
  for (const side of [-1, 1]) {
    const sGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.0, 10);
    sGeo.rotateZ(Math.PI / 2);
    const sMesh = new THREE.Mesh(sGeo, matSteamCore);
    sMesh.position.set(cat1.startX, catCylinderY, cat1.z + side * catCylinderSpacingZ);
    machineryGroup.add(sMesh);
    steamStreamMeshes.push(sMesh);
  }

  const catPistonBlock = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.8), matYellow);
  catPistonBlock.position.set(cat1.startX, catCylinderY + 0.4, cat1.z);
  machineryGroup.add(catPistonBlock);

  const receiverTank = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 11.5, 16), matCylMetal);
  receiverTank.rotation.z = Math.PI / 2;
  receiverTank.position.set(cat1.startX - 8.5, catCylinderY - 1.2, cat1.z);
  machineryGroup.add(receiverTank);

  // 9B. Mk 7 Mod 3 Arresting Gear Hydraulic Engine Room (4 Cylinders + Sheaves + Rams)
  const { arrestingEngineY } = NIMITZ_SPECS.machinery;
  const arrestingRams = [];

  for (let i = 0; i < 4; i++) {
    const wPos = angledToWorld(wiresS[i], 0, 0);
    const engZ = wPos.z + 15.0;
    const engX = wPos.x;

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 16.0, 12), matHydraulicBody);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(engX, arrestingEngineY, engZ);
    machineryGroup.add(barrel);

    const ramGroup = new THREE.Group();
    ramGroup.position.set(engX + 8.0, arrestingEngineY, engZ);

    const ramRod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 12.0, 10), matChrome);
    ramRod.rotation.z = Math.PI / 2;
    ramRod.position.x = 4.0;
    ramGroup.add(ramRod);

    const sheave = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.45, 16), matYellow);
    sheave.position.x = 10.2;
    ramGroup.add(sheave);

    machineryGroup.add(ramGroup);
    arrestingRams.push({ group: ramGroup, baseX: engX + 8.0 });

    const guidePts = [
      new THREE.Vector3(wPos.x, deckY - 0.4, wPos.z - 12),
      new THREE.Vector3(wPos.x, arrestingEngineY + 1.8, wPos.z + 12),
      new THREE.Vector3(engX + 12, arrestingEngineY, engZ)
    ];
    const guideLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(guidePts),
      new THREE.LineBasicMaterial({ color: 0xf59e0b })
    );
    machineryGroup.add(guideLine);
  }

  root.add(machineryGroup);
  scene.add(root);

  // =========================================================================
  // API: X-Ray Transparency & Dynamic Machinery Update
  // =========================================================================
  function setXray(amount) {
    const a = Math.max(0, Math.min(1, amount));
    if (a <= 0.02) {
      deckMat.transparent = false;
      deckMat.opacity = 1.0;
      deckMat.depthWrite = true;
      matUpperHull.transparent = false;
      matUpperHull.opacity = 1.0;
      matUpperHull.depthWrite = true;
      sponsonGroup.visible = true;
    } else {
      deckMat.transparent = true;
      deckMat.opacity = 1.0 - a * 0.80;
      deckMat.depthWrite = a < 0.2;
      matUpperHull.transparent = true;
      matUpperHull.opacity = 1.0 - a * 0.86;
      matUpperHull.depthWrite = false;
      sponsonGroup.visible = a < 0.22;
    }
    deckMat.needsUpdate = true;
    matUpperHull.needsUpdate = true;
  }

  function update(machinery, elapsedTime, ballNorm = 0) {
    // 3 Slowly Rotating Radars
    radar48.rotation.y = elapsedTime * 1.15;
    radar49.rotation.y = -elapsedTime * 0.78;
    radarNav.rotation.y = elapsedTime * 2.1;

    meatballMesh.position.y = Math.max(-0.95, Math.min(0.95, ballNorm * 0.95));
    if (ballNorm < -0.72) {
      matMeatball.color.setRGB(2.6, 0.25, 0.15);
    } else {
      matMeatball.color.setRGB(2.4, 1.55, 0.18);
    }

    if (!machinery) return;

    if (jbdPivots[0]) {
      jbdPivots[0].rotation.z = -(machinery.jbdAngleRad || 0);
    }

    const shuttleX = machinery.catShuttleX ?? cat1.startX;
    catShuttle.position.x = shuttleX;
    catPistonBlock.position.x = shuttleX;

    const pistonLen = Math.max(0.5, shuttleX - cat1.startX);
    const steamOp = Math.min(0.95, (machinery.steamIntensity || 0) * 0.9 + (pistonLen > 1 ? 0.35 : 0.08));
    matSteamCore.opacity = steamOp;
    for (const sm of steamStreamMeshes) {
      sm.scale.x = pistonLen;
      sm.position.x = cat1.startX + pistonLen * 0.5;
      sm.visible = pistonLen > 0.6 || (machinery.steamIntensity || 0) > 0.15;
    }

    const caughtIdx = machinery.caughtWireIndex ?? -1;
    const tip = machinery.wireTipWorld;
    const hStroke = machinery.hydraulicStroke || 0;

    for (let i = 0; i < wireEntries.length; i++) {
      const we = wireEntries[i];
      const posAttr = we.geo.attributes.position;
      if (i === caughtIdx && tip) {
        posAttr.setXYZ(1, tip.x, tip.y, tip.z);
        we.line.material = wireCaughtMat;
      } else {
        posAttr.setXYZ(1, we.midRest.x, we.midRest.y, we.midRest.z);
        we.line.material = wireMat;
      }
      posAttr.needsUpdate = true;

      const ram = arrestingRams[i];
      if (ram) {
        const strokeOffset = i === caughtIdx ? hStroke * 9.5 : 0;
        ram.group.position.x = ram.baseX - strokeOffset;
      }
    }
  }

  return {
    group: root,
    setXray,
    update
  };
}
