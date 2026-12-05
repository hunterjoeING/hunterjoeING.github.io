// USS Nimitz (CVN-68) – Procedural 333 m Carrier Hull, 9° Angled Flight Deck, Island, Elevators,
// IFLOLS Meatball, Foldable JBDs, Dynamic V-Deflection Arresting Wires & Under-Deck X-Ray Machinery (C-13 + Mk 7)

import * as THREE from 'three';
import { NIMITZ_SPECS, angledToWorld } from './nz-data.js';

// Flight deck polygon in world (x, z) coordinates — authentic CVN-68 asymmetric silhouette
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
 * Generates a crisp 2048×1024 Flight Deck texture with 9° angled deck markings,
 * "68" bow hull number, catapult tracks, foul lines, and touchdown tire marks.
 */
function createFlightDeckTexture() {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // 1. Dark weathered non-skid asphalt/steel deck base
  ctx.fillStyle = '#2d333b';
  ctx.fillRect(0, 0, w, h);

  // Subtle non-skid deck plate grain
  for (let i = 0; i < 6500; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    const shade = 38 + Math.floor(Math.random() * 20);
    ctx.fillStyle = `rgba(${shade},${shade + 4},${shade + 9},0.28)`;
    ctx.fillRect(gx, gy, 3 + Math.random() * 8, 2 + Math.random() * 3);
  }

  // Subtle deck-edge white border along polygon
  ctx.save();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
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

  // 2. 9° Angled Landing Deck markings
  const { lengthM, widthM, wiresS } = NIMITZ_SPECS.angledDeck;
  const halfW = widthM * 0.5;

  // Darker rubberized landing zone tint
  const p0 = angledToWorld(0, -halfW);
  const p1 = angledToWorld(lengthM, -halfW);
  const p2 = angledToWorld(lengthM, halfW);
  const p3 = angledToWorld(0, halfW);
  ctx.save();
  ctx.fillStyle = 'rgba(20, 24, 30, 0.34)';
  ctx.beginPath();
  [p0, p1, p2, p3].forEach((p, i) => {
    const [cx, cy] = worldToCanvas(p.x, p.z, w, h);
    if (i === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Touchdown rubber tire skid marks around Wire 1–4
  ctx.save();
  for (let i = 0; i < 42; i++) {
    const s = 32 + Math.random() * 58;
    const lat = (Math.random() - 0.5) * 9.5;
    const a = angledToWorld(s, lat);
    const b = angledToWorld(s + 8 + Math.random() * 14, lat);
    const [ax, ay] = worldToCanvas(a.x, a.z, w, h);
    const [bx, by] = worldToCanvas(b.x, b.z, w, h);
    ctx.strokeStyle = 'rgba(10, 12, 16, 0.32)';
    ctx.lineWidth = 2 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
  ctx.restore();

  // Helper to draw a line in angled-deck coordinates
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

  // Outer white/red foul lines of angled deck
  drawAngledLine(2, -halfW, lengthM, -halfW, '#f8fafc', 7);
  drawAngledLine(2, halfW, lengthM, halfW, '#f8fafc', 7);
  drawAngledLine(4, -halfW + 1.5, lengthM - 2, -halfW + 1.5, '#ef4444', 4, [24, 18]);
  drawAngledLine(4, halfW - 1.5, lengthM - 2, halfW - 1.5, '#ef4444', 4, [24, 18]);

  // Dashed white/yellow centerline of angled deck
  drawAngledLine(6, 0, lengthM - 6, 0, '#f8fafc', 6, [34, 24]);
  drawAngledLine(6, 0, lengthM - 6, 0, '#facc15', 2, [34, 24]);

  // Stern ramp threshold chevrons
  for (let lat = -10; lat <= 10; lat += 4) {
    drawAngledLine(4, lat, 13, lat, '#f8fafc', 5);
  }

  // Arresting wire painted deck markers (Wire 1–4)
  wiresS.forEach((ws, idx) => {
    drawAngledLine(ws, -13.5, ws, 13.5, idx === 2 ? 'rgba(250, 204, 21, 0.55)' : 'rgba(226, 232, 240, 0.35)', 3);
  });

  // 3. Catapult Tracks (Cat 1–4)
  for (const cat of NIMITZ_SPECS.catapults) {
    const dx = Math.cos(cat.headingRad);
    const dz = -Math.sin(cat.headingRad);
    const sx = cat.startX;
    const sz = cat.z;
    const ex = cat.startX + dx * cat.strokeM;
    const ez = cat.z + dz * cat.strokeM;

    const [ax, ay] = worldToCanvas(sx, sz, w, h);
    const [bx, by] = worldToCanvas(ex, ez, w, h);

    // Dark recessed track groove
    ctx.save();
    ctx.strokeStyle = '#11151c';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Crisp yellow/white center track edge
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.5;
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
  ctx.font = '900 108px "Outfit", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#0f172a';
  ctx.strokeText('68', 0, 0);
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('68', 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Helper to create the flight deck ShapeGeometry with world-aligned UVs.
 */
function createDeckGeometry() {
  const shape = new THREE.Shape();
  // Shape is in XY; after rotateX(Math.PI / 2), shape (x, y) maps to world (x, 0, y)
  DECK_POLY_XZ.forEach(([x, z], idx) => {
    if (idx === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: NIMITZ_SPECS.hull.deckThickness,
    bevelEnabled: false
  });
  // Rotate so shape X -> world X, shape Y -> world Z, extrude depth -> world -Y
  geo.rotateX(Math.PI / 2);

  // Assign planar top-down UVs matching createFlightDeckTexture()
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
 * Builds the procedural 333 m USS Nimitz (CVN-68) carrier + under-deck X-Ray machinery.
 */
export function buildNimitzCarrier(scene) {
  const root = new THREE.Group();
  root.name = 'ussNimitzCVN68';

  const deckY = NIMITZ_SPECS.hull.deckY;

  // Shared naval PBR materials
  const matHullGray = new THREE.MeshStandardMaterial({
    color: 0x6b7785,
    roughness: 0.72,
    metalness: 0.22
  });
  const matHullDark = new THREE.MeshStandardMaterial({
    color: 0x3b4450,
    roughness: 0.78,
    metalness: 0.25
  });
  const matAntiFouling = new THREE.MeshStandardMaterial({
    color: 0x7c2424,
    roughness: 0.65,
    metalness: 0.12
  });
  const matBootTop = new THREE.MeshStandardMaterial({
    color: 0x161a20,
    roughness: 0.7,
    metalness: 0.15
  });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x0f2438,
    roughness: 0.12,
    metalness: 0.85,
    emissive: 0x0b3a53,
    emissiveIntensity: 0.35
  });
  const matYellow = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.45,
    metalness: 0.25
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.35,
    metalness: 0.78
  });

  // =========================================================================
  // 1. HULL & SPONSONS (Waterline -> Hangar -> Flight Deck)
  // =========================================================================
  const hullShape = new THREE.Shape();
  hullShape.moveTo(165.0, 0);
  hullShape.lineTo(138.0, 12.5);
  hullShape.lineTo(80.0, 20.4);
  hullShape.lineTo(-142.0, 20.4);
  hullShape.lineTo(-165.0, 15.5);
  hullShape.lineTo(-165.0, -15.5);
  hullShape.lineTo(-142.0, -20.4);
  hullShape.lineTo(80.0, -20.4);
  hullShape.lineTo(138.0, -12.5);
  hullShape.closePath();

  // Underwater red anti-fouling hull
  const lowerHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 11.0, bevelEnabled: false });
  lowerHullGeo.rotateX(Math.PI / 2);
  const lowerHull = new THREE.Mesh(lowerHullGeo, matAntiFouling);
  lowerHull.position.y = -0.5;
  root.add(lowerHull);

  // Black waterline boot-top stripe
  const bootGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 2.8, bevelEnabled: false });
  bootGeo.rotateX(Math.PI / 2);
  const bootMesh = new THREE.Mesh(bootGeo, matBootTop);
  bootMesh.position.y = 2.2;
  bootMesh.scale.set(1.003, 1, 1.005);
  root.add(bootMesh);

  // Main Haze-Gray upper hull (y = 2.2 -> 19.3; fades cleanly in X-Ray mode to reveal C-13 & Mk 7!)
  const matUpperHull = matHullGray.clone();
  const upperHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 17.2, bevelEnabled: false });
  upperHullGeo.rotateX(Math.PI / 2);
  const upperHull = new THREE.Mesh(upperHullGeo, matUpperHull);
  upperHull.position.y = 19.35;
  upperHull.castShadow = true;
  upperHull.receiveShadow = true;
  root.add(upperHull);

  // Flared under-deck sponsons supporting the wider flight deck overhangs
  const sponsonGeo = new THREE.BoxGeometry(245, 5.5, 62);
  const sponsonMesh = new THREE.Mesh(sponsonGeo, matHullDark);
  sponsonMesh.position.set(-18, 16.4, -1.5);
  sponsonMesh.castShadow = true;
  sponsonMesh.receiveShadow = true;
  root.add(sponsonMesh);

  // =========================================================================
  // 2. FLIGHT DECK (Supports Smooth X-Ray Transparency 0% -> 100%)
  // =========================================================================
  const deckTex = createFlightDeckTexture();
  const deckMat = new THREE.MeshStandardMaterial({
    map: deckTex,
    roughness: 0.84,
    metalness: 0.12,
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
  // 3. ISLAND SUPERSTRUCTURE (Starboard +Z) + ROTATING RADARS
  // =========================================================================
  const islandGroup = new THREE.Group();
  islandGroup.position.set(NIMITZ_SPECS.island.centerX, deckY, NIMITZ_SPECS.island.centerZ);

  // Main lower island block
  const islBase = new THREE.Mesh(new THREE.BoxGeometry(36, 11, 10.2), matHullGray);
  islBase.position.set(0, 5.5, 0);
  islBase.castShadow = true;
  islBase.receiveShadow = true;
  islandGroup.add(islBase);

  // Mid superstructure (Bridge & Flag Bridge)
  const islMid = new THREE.Mesh(new THREE.BoxGeometry(26, 9, 9.2), matHullGray);
  islMid.position.set(2.5, 15.5, 0);
  islMid.castShadow = true;
  islandGroup.add(islMid);

  // Pri-Fly Control Tower (overhanging flight deck on port side of island)
  const priFly = new THREE.Mesh(new THREE.BoxGeometry(14, 4.2, 11.4), matHullDark);
  priFly.position.set(-2, 16.2, -1.2);
  priFly.castShadow = true;
  islandGroup.add(priFly);

  // Bridge & Pri-Fly tinted panoramic windows
  const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(24.5, 2.2, 9.6), matGlass);
  bridgeWin.position.set(2.8, 17.5, 0);
  islandGroup.add(bridgeWin);

  const priFlyWin = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.1, 11.8), matGlass);
  priFlyWin.position.set(-2, 16.4, -1.2);
  islandGroup.add(priFlyWin);

  // Upper communications & radar deck
  const islTop = new THREE.Mesh(new THREE.BoxGeometry(16, 4.5, 7.2), matHullGray);
  islTop.position.set(1, 22.2, 0);
  islandGroup.add(islTop);

  // Main Lattice Mast + Secondary Aft Mast
  const mainMast = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.35, 22, 8), matHullDark);
  mainMast.position.set(4.5, 34, 0);
  islandGroup.add(mainMast);

  const aftMast = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.9, 14, 8), matHullDark);
  aftMast.position.set(-10, 22, 0);
  islandGroup.add(aftMast);

  // Rotating AN/SPS-48E 3D Radar (planar array)
  const radar48 = new THREE.Group();
  radar48.position.set(4.5, 36.5, 0);
  const dish48 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.8, 5.2), matSteel);
  dish48.rotation.z = -0.22;
  radar48.add(dish48);
  islandGroup.add(radar48);

  // Rotating AN/SPS-49 Long-Range Air Search Radar (curved bar)
  const radar49 = new THREE.Group();
  radar49.position.set(-10, 29.8, 0);
  const dish49 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.2, 7.4), matSteel);
  radar49.add(dish49);
  islandGroup.add(radar49);

  // Satellite communication radomes
  const radomeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4, metalness: 0.05 });
  const radome1 = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 10), radomeMat);
  radome1.position.set(11.5, 21.5, 1.5);
  islandGroup.add(radome1);
  const radome2 = new THREE.Mesh(new THREE.SphereGeometry(1.3, 14, 10), radomeMat);
  radome2.position.set(-5.5, 25.2, 0);
  islandGroup.add(radome2);

  // Glowing "68" Island Board
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256;
  numCanvas.height = 128;
  const nctx = numCanvas.getContext('2d');
  nctx.fillStyle = '#53606e';
  nctx.fillRect(0, 0, 256, 128);
  nctx.font = '900 96px "Outfit", sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillStyle = '#ffffff';
  nctx.fillText('68', 128, 68);
  const numTex = new THREE.CanvasTexture(numCanvas);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const numBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 5.5),
    new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.6 })
  );
  numBoard.position.set(18.1, 15.2, 0);
  numBoard.rotation.y = Math.PI / 2;
  islandGroup.add(numBoard);

  root.add(islandGroup);

  // =========================================================================
  // 4. FOUR DECK-EDGE AIRCRAFT ELEVATORS
  // =========================================================================
  for (const el of NIMITZ_SPECS.elevators) {
    const plat = new THREE.Mesh(new THREE.BoxGeometry(21.0, 1.2, 15.2), matHullDark);
    plat.position.set(el.x, deckY - 0.62, el.z + el.side * 3.5);
    plat.receiveShadow = true;
    root.add(plat);

    // Yellow safety border bar
    const bar = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.22, 0.45), matYellow);
    bar.position.set(el.x, deckY + 0.08, el.z + el.side * 10.9);
    root.add(bar);
  }

  // =========================================================================
  // 5. IFLOLS ("MEATBALL") OPTICAL LANDING SYSTEM (Port Sponson)
  // =========================================================================
  const iflolsGroup = new THREE.Group();
  iflolsGroup.position.set(NIMITZ_SPECS.iflols.x, NIMITZ_SPECS.iflols.y, NIMITZ_SPECS.iflols.z);
  iflolsGroup.rotation.y = NIMITZ_SPECS.angledDeck.angleRad;

  const iflolsHood = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.8, 4.6), matBootTop);
  iflolsGroup.add(iflolsHood);

  // Horizontal green datum lights (facing aft -X toward approaching pilots!)
  const matDatumGreen = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 2.2, 0.5) }); // HDR glow!
  const datumLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.35, 1.5), matDatumGreen);
  datumLeft.position.set(-0.75, 0, -1.6);
  const datumRight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.35, 1.5), matDatumGreen);
  datumRight.position.set(-0.75, 0, 1.6);
  iflolsGroup.add(datumLeft, datumRight);

  // Amber/Red vertical meatball lens (moves vertically with glideslope!)
  const matMeatball = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.5, 0.15) });
  const meatballMesh = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), matMeatball);
  meatballMesh.position.set(-0.82, 0, 0);
  iflolsGroup.add(meatballMesh);

  root.add(iflolsGroup);

  // =========================================================================
  // 6. FOUR FOLDABLE JET BLAST DEFLECTORS (JBDs)
  // =========================================================================
  const jbdPivots = [];
  for (const cat of NIMITZ_SPECS.catapults) {
    const pivot = new THREE.Group();
    pivot.position.set(cat.jbdX, deckY + 0.05, cat.jbdZ);
    pivot.rotation.y = cat.headingRad;

    const panel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.32, cat.jbdWidth), matHullDark);
    panel.position.set(-2.2, 0.14, 0); // Hinged at forward edge (+X), lifts aft edge up!
    panel.castShadow = true;
    pivot.add(panel);

    // Warning stripe along top edge
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.36, cat.jbdWidth - 0.4), matYellow);
    stripe.position.set(-4.1, 0.14, 0);
    pivot.add(stripe);

    root.add(pivot);
    jbdPivots.push(pivot);
  }

  // Catapult 1 Shuttle on deck
  const cat1 = NIMITZ_SPECS.catapults[0];
  const catShuttle = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.35, 1.1), matYellow);
  catShuttle.position.set(cat1.startX, deckY + 0.18, cat1.z);
  root.add(catShuttle);

  // =========================================================================
  // 7. FOUR DYNAMIC ARRESTING WIRES (Wire 1–4 with V-Deflection!)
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

    // Deck-edge sheave housings (where wire dives below deck)
    const sheaveL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.4, 10), matYellow);
    sheaveL.position.set(leftAnchor.x, deckY + 0.12, leftAnchor.z);
    const sheaveR = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.4, 10), matYellow);
    sheaveR.position.set(rightAnchor.x, deckY + 0.12, rightAnchor.z);
    root.add(sheaveL, sheaveR);

    wireEntries.push({ line, geo, leftAnchor, midRest, rightAnchor });
  }

  // =========================================================================
  // 8. UNDER-DECK X-RAY MACHINERY (C-13 Steam Catapult + Mk 7 Arresting Gear)
  // =========================================================================
  const machineryGroup = new THREE.Group();
  machineryGroup.name = 'underDeckMachinery';

  const matCylMetal = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.35,
    metalness: 0.8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.14
  });
  const matSteamCore = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.35, 1.55, 2.1), // Crisp HDR cyan-white pressurized steam!
    transparent: true,
    opacity: 0.85
  });
  const matHydraulicBody = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.38,
    metalness: 0.62,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.18
  });
  const matChrome = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.18,
    metalness: 0.92
  });

  // 8A. C-13 Twin Steam Catapult Cylinders (under Cat 1, length 94.5 m)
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

  // Animated pressurized steam stream inside twin C-13 cylinders
  const steamStreamMeshes = [];
  for (const side of [-1, 1]) {
    const sGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.0, 10);
    sGeo.rotateZ(Math.PI / 2);
    const sMesh = new THREE.Mesh(sGeo, matSteamCore);
    sMesh.position.set(cat1.startX, catCylinderY, cat1.z + side * catCylinderSpacingZ);
    machineryGroup.add(sMesh);
    steamStreamMeshes.push(sMesh);
  }

  // Moving C-13 Piston & Coupling Block
  const catPistonBlock = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.8), matYellow);
  catPistonBlock.position.set(cat1.startX, catCylinderY + 0.4, cat1.z);
  machineryGroup.add(catPistonBlock);

  // High-pressure Steam Receiver Tank (aft of Cat 1 start)
  const receiverTank = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 11.5, 16), matCylMetal);
  receiverTank.rotation.z = Math.PI / 2;
  receiverTank.position.set(cat1.startX - 8.5, catCylinderY - 1.2, cat1.z);
  machineryGroup.add(receiverTank);

  // 8B. Mk 7 Mod 3 Arresting Gear Hydraulic Engine Room (4 Cylinders + Sheaves + Rams)
  const { arrestingEngineY } = NIMITZ_SPECS.machinery;
  const arrestingRams = [];

  for (let i = 0; i < 4; i++) {
    const wPos = angledToWorld(wiresS[i], 0, 0);
    const engZ = wPos.z + 15.0; // Starboard-side arresting engine gallery below deck
    const engX = wPos.x;

    // Main hydraulic cylinder barrel (16 m long)
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 16.0, 12), matHydraulicBody);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(engX, arrestingEngineY, engZ);
    machineryGroup.add(barrel);

    // Crosshead ram + multi-sheave pulley block (moves inward during wire pull!)
    const ramGroup = new THREE.Group();
    ramGroup.position.set(engX + 8.0, arrestingEngineY, engZ);

    const ramRod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 12.0, 10), matChrome);
    ramRod.rotation.z = Math.PI / 2;
    ramRod.position.x = 4.0;
    ramGroup.add(ramRod);

    // Sheave pulley wheel
    const sheave = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.45, 16), matYellow);
    sheave.position.x = 10.2;
    ramGroup.add(sheave);

    machineryGroup.add(ramGroup);
    arrestingRams.push({ group: ramGroup, baseX: engX + 8.0 });

    // Under-deck purchase cable guide line connecting deck sheave to hydraulic engine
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
      sponsonMesh.visible = true;
    } else {
      deckMat.transparent = true;
      deckMat.opacity = 1.0 - a * 0.80; // Down to 20% opacity so markings stay readable!
      deckMat.depthWrite = a < 0.2;
      matUpperHull.transparent = true;
      matUpperHull.opacity = 1.0 - a * 0.86;
      matUpperHull.depthWrite = false;
      sponsonMesh.visible = a < 0.25;
    }
    deckMat.needsUpdate = true;
    matUpperHull.needsUpdate = true;
  }

  function update(machinery, elapsedTime, ballNorm = 0) {
    // Rotate SPS-48E and SPS-49 radars continuously
    radar48.rotation.y = elapsedTime * 1.45;
    radar49.rotation.y = -elapsedTime * 0.95;

    // Update IFLOLS Meatball vertical position (-0.9m..+0.9m) & wave-off red color
    meatballMesh.position.y = Math.max(-0.95, Math.min(0.95, ballNorm * 0.95));
    if (ballNorm < -0.72) {
      matMeatball.color.setRGB(2.6, 0.25, 0.15); // Red wave-off warning!
    } else {
      matMeatball.color.setRGB(2.4, 1.55, 0.18); // Amber meatball
    }

    if (!machinery) return;

    // 1. Catapult 1 JBD angle (hinged at +X edge, positive Z rotation lifts aft panel UP!)
    if (jbdPivots[0]) {
      jbdPivots[0].rotation.z = -(machinery.jbdAngleRad || 0);
    }

    // 2. Catapult Shuttle & Under-Deck C-13 Piston + Steam Core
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

    // 3. Arresting Wires 1–4 dynamic V-deflection + Under-Deck Mk 7 Hydraulic Rams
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

      // Stroke corresponding Mk 7 hydraulic ram under deck!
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
