// USS Nimitz (CVN-68) – High-Detail Procedural 333 m Carrier (Haze Gray Flared Hull, Catwalks, CIWS, Hangar Bays,
// High-Res Non-Skid Flight Deck + Bump Map, Detailed Island + Lattice Mast + Tilly Crane, Dynamic Wires & X-Ray Machinery)

import * as THREE from 'three';
import { NIMITZ_SPECS, angledToWorld, evalNimitzBowX, evalNimitzSternX, evalNimitzHullZ } from './nz-data.js';
import { buildNimitzPropulsion } from './nz-propulsion.js';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

// Authentic CVN-68 asymmetric flight deck polygon in world (x, z)
// Includes real recessed cutouts for all 4 deck-edge aircraft elevators so every elevator sits 100% flush with the deck outline!
const DECK_POLY_XZ = [
  [166.4, 15.0],    // Bow starboard corner
  [166.4, -13.0],   // Bow port corner
  [124.0, -24.0],   // Port bow flare
  [84.0, -39.5],    // Angled deck forward port corner
  [-89.5, -38.5],   // Elev 4 forward outer corner (port)
  [-89.5, -22.55],  // Elev 4 forward inner notch
  [-114.5, -22.55], // Elev 4 aft inner notch
  [-114.5, -38.5],  // Elev 4 aft outer corner (port)
  [-116.0, -38.5],  // Port waist / stern taper corner
  [-166.4, -22.0],  // Stern port corner
  [-166.4, 24.5],   // Stern starboard corner
  [-110.0, 35.5],   // Starboard aft sponson
  [-98.5, 35.5],    // Elev 3 aft outer corner
  [-98.5, 19.55],   // Elev 3 aft inner notch
  [-73.5, 19.55],   // Elev 3 forward inner notch
  [-73.5, 35.5],    // Elev 3 forward outer corner
  [-10.5, 35.5],    // Elev 2 aft outer corner
  [-10.5, 19.55],   // Elev 2 aft inner notch
  [14.5, 19.55],    // Elev 2 forward inner notch
  [14.5, 35.5],     // Elev 2 forward outer corner
  [21.5, 35.5],     // Elev 1 aft outer corner
  [21.5, 19.55],    // Elev 1 aft inner notch
  [46.5, 19.55],    // Elev 1 forward inner notch
  [46.5, 35.5],     // Elev 1 forward outer corner
  [78.0, 35.5],     // Starboard forward sponson
  [128.0, 23.0]     // Starboard bow taper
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

  // 3. Catapult Tracks (Cat 1–4) aligned to exact shuttle & nose-gear stroke
  const noseOff = NIMITZ_SPECS.f14.noseGearOffsetX || 5.3;
  for (const cat of NIMITZ_SPECS.catapults) {
    const dx = Math.cos(cat.headingRad);
    const dz = -Math.sin(cat.headingRad);
    const trackLen = cat.strokeM + noseOff;
    const [ax, ay] = worldToCanvas(cat.startX + dx * (noseOff - 1.5), cat.z + dz * (noseOff - 1.5), w, h);
    const [bx, by] = worldToCanvas(cat.startX + dx * (trackLen + 1.0), cat.z + dz * (trackLen + 1.0), w, h);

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

  // 4. Crisp Bow Hull Number "68" (oriented upright when viewing stern-to-bow along +X!)
  const [n68x, n68y] = worldToCanvas(151, 1.0, w, h);
  ctx.save();
  ctx.translate(n68x, n68y);
  ctx.rotate(Math.PI / 2);
  ctx.font = '900 112px "Outfit", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#0f172a';
  ctx.strokeText('68', 0, 0);
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('68', 0, 0);
  ctx.restore();

  const colorTex = canvasToSafeDataTexture(THREE, canvas, {
    colorSpace: THREE.SRGBColorSpace,
    anisotropy: 8,
    maxMobileSize: 2048,
    maxDesktopSize: 2048
  });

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
  const bumpTex = canvasToSafeDataTexture(THREE, bCanvas, {
    isDataMap: true,
    anisotropy: 4,
    maxMobileSize: 1024
  });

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
  // Subtle procedural US Navy Haze Grey hull side weathering (weld seams + faint waterline salt, zero camo patches!)
  const hullTexCanvas = document.createElement('canvas');
  hullTexCanvas.width = 512;
  hullTexCanvas.height = 256;
  const hctx = hullTexCanvas.getContext('2d');
  hctx.fillStyle = '#7e8996';
  hctx.fillRect(0, 0, 512, 256);
  // Subtle horizontal strake & deck shadow bands
  const hGrad = hctx.createLinearGradient(0, 0, 0, 256);
  hGrad.addColorStop(0.0, 'rgba(30, 38, 48, 0.16)');
  hGrad.addColorStop(0.18, 'rgba(255, 255, 255, 0.04)');
  hGrad.addColorStop(0.82, 'rgba(18, 24, 32, 0.05)');
  hGrad.addColorStop(1.0, 'rgba(20, 26, 34, 0.22)');
  hctx.fillStyle = hGrad;
  hctx.fillRect(0, 0, 512, 256);
  // Subtle vertical steel plate weld seams
  hctx.strokeStyle = 'rgba(42, 50, 60, 0.11)';
  hctx.lineWidth = 1;
  for (let px = 0; px < 512; px += 32) {
    hctx.beginPath();
    hctx.moveTo(px, 0);
    hctx.lineTo(px, 256);
    hctx.stroke();
  }
  for (let py = 0; py < 256; py += 64) {
    hctx.beginPath();
    hctx.moveTo(0, py);
    hctx.lineTo(512, py);
    hctx.stroke();
  }
  // Faint waterline salt/rust streaks near bottom of Haze Grey band
  for (let i = 0; i < 65; i++) {
    const sx = Math.random() * 512;
    const sh = 18 + Math.random() * 44;
    hctx.fillStyle = `rgba(62, 68, 76, ${(0.05 + Math.random() * 0.08).toFixed(2)})`;
    hctx.fillRect(sx, 256 - sh, 1.5 + Math.random() * 2.5, sh);
  }
  const hullSideTex = canvasToSafeDataTexture(THREE, hullTexCanvas, {
    colorSpace: THREE.SRGBColorSpace,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    repeat: [5, 1]
  });

  const matHangarInterior = new THREE.MeshStandardMaterial({
    color: 0x222831,
    roughness: 0.9,
    metalness: 0.18
  });
  const matHangarStrip = new THREE.MeshBasicMaterial({
    color: 0xe6cfa8
  });

  // =========================================================================
  // 1. LOFTED HYDRODYNAMIC HULL (Clipper Bow, Bulbous Bow & Curved Upper Flare)
  // =========================================================================
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smoothstep01 = (e0, e1, v) => {
    const t = clamp01((v - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  // Use single-source-of-truth hull evaluators from nz-data.js
  const evalBowX = evalNimitzBowX;
  const evalSternX = evalNimitzSternX;

  function evalHullXZ(t, y) {
    const xStern = evalSternX(y);
    const xBow = evalBowX(y);
    const x = xStern + (xBow - xStern) * t;
    return evalNimitzHullZ(x, y);
  }

  /**
   * Builds a clean, watertight lofted hull band between yLevels[] (ascending Y),
   * with smooth outward normals, stern transom cap, and optional keel/top caps.
   */
  function buildLoftedHullBand(yLevels, { capBottom = false, capTop = false, starboardCutouts = null, portCutouts = null } = {}) {
    const baseTStops = [
      0.0, 0.04, 0.09, 0.16, 0.25, 0.36, 0.48, 0.60, 0.70, 0.78, 0.84, 0.89, 0.93, 0.96, 0.985, 1.0
    ];
    // Insert exact longitudinal t-stops for any starboard or port elevator well cutouts
    const tSet = new Set(baseTStops);
    const allCutouts = [...(starboardCutouts || []), ...(portCutouts || [])];
    if (allCutouts.length > 0) {
      const yMid = 14.5;
      const xStern = evalSternX(yMid);
      const xBow = evalBowX(yMid);
      for (const cut of allCutouts) {
        tSet.add(clamp01((cut.x0 - xStern) / (xBow - xStern)));
        tSet.add(clamp01((cut.x1 - xStern) / (xBow - xStern)));
      }
    }
    const tStops = Array.from(tSet).sort((a, b) => a - b);
    const nT = tStops.length;
    const nY = yLevels.length;
    const yMin = yLevels[0];
    const ySpan = Math.max(0.01, yLevels[nY - 1] - yMin);

    const positions = [];
    const uvs = [];
    const indices = [];

    // Helper to push a quad (a,b,c,d) as 2 CCW triangles
    const pushQuad = (a, b, c, d) => {
      indices.push(a, b, c, a, c, d);
    };

    const isQuadInCutout = (cutouts, it, yQuadMid) => {
      if (!cutouts || cutouts.length === 0) return false;
      const p0 = evalHullXZ(tStops[it], yQuadMid);
      const p1 = evalHullXZ(tStops[it + 1], yQuadMid);
      const xQuadMid = (p0.x + p1.x) * 0.5;
      for (const cut of cutouts) {
        if (xQuadMid > cut.x0 && xQuadMid < cut.x1 && yQuadMid > cut.y0 && yQuadMid < cut.y1) {
          return true;
        }
      }
      return false;
    };

    // 1. Starboard side (+Z, outward normal toward +Z)
    const stbdOffset = 0;
    for (let iy = 0; iy < nY; iy++) {
      const y = yLevels[iy];
      const v = (y - yMin) / ySpan;
      for (let it = 0; it < nT; it++) {
        const p = evalHullXZ(tStops[it], y);
        positions.push(p.x, y, p.zStbd);
        uvs.push(tStops[it], v);
      }
    }
    for (let iy = 0; iy < nY - 1; iy++) {
      const yQuadMid = (yLevels[iy] + yLevels[iy + 1]) * 0.5;
      for (let it = 0; it < nT - 1; it++) {
        if (isQuadInCutout(starboardCutouts, it, yQuadMid)) continue;
        const a = stbdOffset + iy * nT + it;
        const b = a + 1;
        const c = a + nT + 1;
        const d = a + nT;
        pushQuad(a, b, c, d);
      }
    }

    // 2. Port side (-Z, outward normal toward -Z)
    const portOffset = positions.length / 3;
    for (let iy = 0; iy < nY; iy++) {
      const y = yLevels[iy];
      const v = (y - yMin) / ySpan;
      for (let it = 0; it < nT; it++) {
        const p = evalHullXZ(tStops[it], y);
        positions.push(p.x, y, p.zPort);
        uvs.push(tStops[it], v);
      }
    }
    for (let iy = 0; iy < nY - 1; iy++) {
      const yQuadMid = (yLevels[iy] + yLevels[iy + 1]) * 0.5;
      for (let it = 0; it < nT - 1; it++) {
        if (isQuadInCutout(portCutouts, it, yQuadMid)) continue;
        const a = portOffset + iy * nT + it;
        const b = a + 1;
        const c = a + nT + 1;
        const d = a + nT;
        pushQuad(a, d, c, b);
      }
    }

    // 3. Stern transom cap (at t = 0, outward normal toward -X)
    const sternOffset = positions.length / 3;
    for (let iy = 0; iy < nY; iy++) {
      const y = yLevels[iy];
      const v = (y - yMin) / ySpan;
      const p = evalHullXZ(0, y);
      positions.push(p.x, y, p.zPort);
      uvs.push(0, v);
      positions.push(p.x, y, p.zStbd);
      uvs.push(1, v);
    }
    for (let iy = 0; iy < nY - 1; iy++) {
      const a = sternOffset + iy * 2;
      const b = a + 1;
      const c = a + 3;
      const d = a + 2;
      pushQuad(a, d, c, b);
    }

    // 4. Optional Keel bottom cap
    if (capBottom) {
      const botOffset = positions.length / 3;
      const y0 = yLevels[0];
      for (let it = 0; it < nT; it++) {
        const p = evalHullXZ(tStops[it], y0);
        positions.push(p.x, y0, p.zPort);
        uvs.push(tStops[it], 0);
        positions.push(p.x, y0, p.zStbd);
        uvs.push(tStops[it], 1);
      }
      for (let it = 0; it < nT - 1; it++) {
        const a = botOffset + it * 2;
        const b = a + 1;
        const c = a + 3;
        const d = a + 2;
        pushQuad(a, d, c, b);
      }
    }

    // 5. Optional Top cap (hull deck closure just beneath flight deck)
    if (capTop) {
      const topOffset = positions.length / 3;
      const yTop = yLevels[nY - 1];
      for (let it = 0; it < nT; it++) {
        const p = evalHullXZ(tStops[it], yTop);
        positions.push(p.x, yTop, p.zPort);
        uvs.push(tStops[it], 0);
        positions.push(p.x, yTop, p.zStbd);
        uvs.push(tStops[it], 1);
      }
      for (let it = 0; it < nT - 1; it++) {
        const a = topOffset + it * 2;
        const b = a + 1;
        const c = a + 3;
        const d = a + 2;
        pushQuad(a, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // 1A. Anti-Fouling Dark Red Lower Hull (y = -11.3 .. +1.7) + Bulbous Bow (Wulstbug)
  const matLowerHull = matAntiFouling.clone();
  const lowerHull = new THREE.Mesh(
    buildLoftedHullBand([-11.3, -8.0, -4.5, -1.5, 0.0, 1.7], { capBottom: true }),
    matLowerHull
  );
  lowerHull.receiveShadow = true;
  root.add(lowerHull);

  // Streamlined underwater Bulbous Bow (Wulstbug) fairing into the forefoot
  const bulbGeo = new THREE.SphereGeometry(1, 20, 14);
  const bulbousBow = new THREE.Mesh(bulbGeo, matLowerHull);
  bulbousBow.scale.set(9.2, 3.1, 3.5);
  bulbousBow.position.set(154.5, -5.0, 0);
  root.add(bulbousBow);

  // 1B. Crisp Black Boot-Top Waterline Stripe (y = +1.7 .. +2.7)
  const matBootHull = matBootTop.clone();
  const bootMesh = new THREE.Mesh(
    buildLoftedHullBand([1.7, 2.7]),
    matBootHull
  );
  root.add(bootMesh);

  // 1C. Clean Uniform US Navy Haze Grey Upper Hull with Curved Flare (y = +2.7 .. +19.35)
  const matUpperHull = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: hullSideTex,
    roughness: 0.68,
    metalness: 0.14
  });
  const upperHull = new THREE.Mesh(
    buildLoftedHullBand([2.7, 6.0, 11.2, 13.0, 15.0, 17.0, 18.4, 19.35], {
      capTop: false,
      starboardCutouts: [
        { x0: 21.5, x1: 46.5, y0: 11.2, y1: 19.4 },   // Starboard Elevator 1 well & Hangar Bay 1 doorway
        { x0: -10.5, x1: 14.5, y0: 11.2, y1: 19.4 },  // Starboard Elevator 2 well & Hangar Bay 2 doorway
        { x0: -98.5, x1: -73.5, y0: 11.2, y1: 19.4 }  // Starboard Elevator 3 well
      ],
      portCutouts: [
        { x0: -114.5, x1: -89.5, y0: 11.2, y1: 19.4 } // Port Elevator 4 well
      ]
    }),
    matUpperHull
  );
  upperHull.castShadow = true;
  upperHull.receiveShadow = true;
  root.add(upperHull);

  // 1D. Under-Deck Overhang Sponsons, Angled Bow Support Bulkheads (Stützschotten) & Hull-Anchored Ribs
  const sponsonGroup = new THREE.Group();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const tmpStart = new THREE.Vector3();
  const tmpEnd = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();

  function addHullAnchoredBrace(x, yLow, zLowEmbed, yHigh, zHigh, thicknessX = 0.95, thicknessZ = 1.25) {
    tmpStart.set(x, yLow, zLowEmbed);
    tmpEnd.set(x, yHigh, zHigh);
    tmpDir.subVectors(tmpEnd, tmpStart);
    const len = tmpDir.length();
    if (len < 0.5) return;
    const brace = new THREE.Mesh(new THREE.BoxGeometry(thicknessX, len, thicknessZ), matHazeMid);
    brace.position.copy(tmpStart).addScaledVector(tmpDir, 0.5);
    brace.quaternion.setFromUnitVectors(upAxis, tmpDir.normalize());
    brace.castShadow = true;
    brace.receiveShadow = true;
    sponsonGroup.add(brace);
  }

  // Exact flight deck outer Z at longitudinal bow/stern stations
  function evalBowDeckZ(x, side) {
    if (side > 0) {
      if (x >= 128.0) return 23.0 + ((x - 128.0) / (166.4 - 128.0)) * (15.0 - 23.0);
      if (x >= 78.0) return 35.5 + ((x - 78.0) / (128.0 - 78.0)) * (23.0 - 35.5);
      return 35.5;
    }
    if (x >= 124.0) return -24.0 + ((x - 124.0) / (166.4 - 124.0)) * (-13.0 - -24.0);
    if (x >= 84.0) return -39.5 + ((x - 84.0) / (124.0 - 84.0)) * (-24.0 - -39.5);
    return -38.5;
  }

  // Angled steel support bulkheads beneath overhanging bow flight deck (clear of CIWS sponsons at x=114 stbd / x=108 port!)
  const bowBulkheadXs = [130, 143, 155];
  for (const bx of bowBulkheadXs) {
    const yLow = 11.8 + ((bx - 120) / 35) * 1.6;
    const h = evalNimitzHullZ(bx, yLow);
    for (const side of [1, -1]) {
      const hullZ = side > 0 ? h.zStbd : h.zPort;
      const zLowEmbed = hullZ - side * 0.55; // Embed 0.55 m inside real hull wall
      const zHigh = evalBowDeckZ(bx, side) - side * 0.85;
      addHullAnchoredBrace(bx, yLow, zLowEmbed, deckY - 0.65, zHigh, 0.95, 1.35);
    }
  }
  // Additional clean support bulkhead behind starboard/port bow taper (x = 94) well clear of CIWS mounts
  {
    const bx = 94;
    const yLow = 11.6;
    const h = evalNimitzHullZ(bx, yLow);
    for (const side of [1, -1]) {
      const hullZ = side > 0 ? h.zStbd : h.zPort;
      addHullAnchoredBrace(bx, yLow, hullZ - side * 0.55, deckY - 0.65, evalBowDeckZ(bx, side) - side * 0.9, 0.95, 1.25);
    }
  }

  // Forward bow keel-to-deck fairing web (crisp central stem plate under bow flight deck tip)
  const bowStemPlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 6.2, 1.1), matHazeMid);
  bowStemPlate.position.set(164.2, 16.3, 0);
  bowStemPlate.rotation.z = -0.34;
  sponsonGroup.add(bowStemPlate);

  // Midship & Aft Deck Overhang Sponson Ribs (connecting flared hull cleanly to flight deck outer edges, clear of all 4 elevator wells!)
  for (let bx = -132; bx <= 72; bx += 22) {
    const nearElevStbd = (bx > 18 && bx < 50) || (bx > -14 && bx < 18) || (bx > -102 && bx < -70);
    const nearElevPort = (bx > -118 && bx < -86);
    const h = evalNimitzHullZ(bx, 11.8);

    if (!nearElevStbd) {
      const deckZ = bx < -110
        ? 35.5 + ((-110 - bx) / (166.4 - 110)) * (24.5 - 35.5)
        : 35.5;
      addHullAnchoredBrace(bx, 11.8, h.zStbd - 0.55, deckY - 0.65, deckZ - 1.1, 1.0, 1.15);
    }
    if (!nearElevPort) {
      const deckZ = bx < -116
        ? -38.5 + ((-116 - bx) / (166.4 - 116)) * (-22.0 - -38.5)
        : -38.5;
      addHullAnchoredBrace(bx, 11.8, h.zPort + 0.55, deckY - 0.65, deckZ + 1.1, 1.0, 1.15);
    }
  }

  // Side Equipment Sponsons (clean Haze Grey enclosed galleries tucked under deck overhang, 100% clear of all 4 elevator wells)
  const sponsonBoxes = [
    // Port waist sponson gallery (supports IFLOLS & port catwalk, clear of Elev 4 [-114.5..-89.5])
    { x: -58, y: 16.6, z: -32.2, w: 58, h: 3.4, d: 6.4 },
    // Port forward sponson gallery
    { x: 42, y: 16.6, z: -31.0, w: 58, h: 3.2, d: 6.0 },
    // Starboard island support sponson (between Elev 2 [-10.5..14.5] and Elev 3 [-98.5..-73.5])
    { x: -42, y: 16.4, z: 29.6, w: 56, h: 3.8, d: 7.4 },
    // Starboard stern gallery (clear of Elev 3 [-98.5..-73.5])
    { x: -134, y: 16.6, z: 24.8, w: 42, h: 3.2, d: 5.8 }
  ];
  for (const sb of sponsonBoxes) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sb.w, sb.h, sb.d), matHazeGray);
    m.position.set(sb.x, sb.y, sb.z);
    m.castShadow = true;
    m.receiveShadow = true;
    sponsonGroup.add(m);
  }
  root.add(sponsonGroup);

  // =========================================================================
  // 2. HULL SIDE DETAILS: Anchor Hawsepipes, Hangar Bay Openings, Catwalks & Rafts
  // =========================================================================
  const hullDetails = new THREE.Group();

  // 2A. Bow Anchor Hawsepipes (Ankerklüsen) & Recessed US Navy Stockless Anchors
  for (const side of [-1, 1]) {
    const anchorX = 136.5;
    const anchorY = 11.8;
    const hullP = evalNimitzHullZ(anchorX, anchorY);
    const anchorZ = side > 0 ? hullP.zStbd + 0.12 : hullP.zPort - 0.12;

    const pocket = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 0.55), matDarkSteel);
    pocket.position.set(anchorX, anchorY, anchorZ);
    pocket.rotation.y = side * 0.24;
    hullDetails.add(pocket);

    // Stockless anchor crown & twin flukes nested cleanly in hawsepipe
    const crown = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.35, 0.72), matBootTop);
    crown.position.set(anchorX, anchorY - 0.55, anchorZ + side * 0.18);
    crown.rotation.y = side * 0.24;
    hullDetails.add(crown);
  }

  // 2B. Clean Rectangular Hangar Bay Openings & Recessed Elevator Well Bulkheads
  for (const el of NIMITZ_SPECS.elevators) {
    const isOpenAnimated = el.id === 'elev1' || el.id === 'elev2';
    const wallZ = el.side > 0 ? NIMITZ_SPECS.elevatorDims.hangarWallZ : -22.4;
    const bayGroup = new THREE.Group();
    bayGroup.position.set(el.x, 14.8, wallZ);

    if (!isOpenAnimated) {
      // Solid recessed hangar wall backing for static Elev 3 & 4
      const recess = new THREE.Mesh(new THREE.BoxGeometry(24.6, 8.2, 0.55), matHangarInterior);
      bayGroup.add(recess);
    }

    // Recessed vertical side cheek bulkheads closing the lofted flare cleanly at the forward/aft ends of each elevator well
    const wellDepth = el.side > 0 ? 7.8 : 7.8;
    for (const dx of [-12.55, 12.55]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.45, 8.2, wellDepth), matHazeMid);
      cheek.position.set(dx, 0.45, el.side * (wellDepth * 0.5 - 0.4));
      bayGroup.add(cheek);
    }

    // Subtle thin recessed overhead fluorescent strip inside the hangar opening
    const strip = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.28, 0.52), matHangarStrip);
    strip.position.set(0, 3.25, el.side * 0.08);
    bayGroup.add(strip);

    // Crisp structural steel door frame (22.0 m wide × 7.4 m clear height: y = 11.2 .. 18.6)
    const header = new THREE.Mesh(new THREE.BoxGeometry(24.8, 0.95, 1.15), matDarkSteel);
    header.position.set(0, 3.95, el.side * 0.12);
    const jambL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7.6, 1.15), matHazeMid);
    jambL.position.set(-11.7, 0, el.side * 0.12);
    const jambR = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7.6, 1.15), matHazeMid);
    jambR.position.set(11.7, 0, el.side * 0.12);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(24.8, 0.45, 1.15), matDarkSteel);
    sill.position.set(0, -3.72, el.side * 0.12);
    bayGroup.add(header, jambL, jambR, sill);

    hullDetails.add(bayGroup);
  }

  // 2C. Segmented Wrap-Around Catwalks (clean gaps around all 4 flush 25 m aircraft elevator wells & flush at bow taper!)
  const catwalkSegments = [
    // Starboard catwalks (clear of Elev 1 [21.5..46.5], Elev 2 [-10.5..14.5], Elev 3 [-98.5..-73.5], ends flush at x=77.5!)
    { x0: 47.0, x1: 77.5, z: 35.6, side: 1 },
    { x0: 15.0, x1: 21.0, z: 35.6, side: 1 },
    { x0: -73.0, x1: -11.0, z: 35.6, side: 1 },
    { x0: -110.0, x1: -99.0, z: 35.6, side: 1 },
    // Port catwalks (clear of Elevator 4 at x = -102 [-114.5..-89.5])
    { x0: -89.0, x1: 83.5, z: -38.8, side: -1 },
    { x0: -158.0, x1: -124.0, z: -26.5, side: -1 }
  ];
  for (const seg of catwalkSegments) {
    const len = seg.x1 - seg.x0;
    const cx = (seg.x0 + seg.x1) * 0.5;
    const walk = new THREE.Mesh(new THREE.BoxGeometry(len, 0.42, 2.1), matHazeLight);
    walk.position.set(cx, deckY - 1.32, seg.z);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.85, 0.14), matHazeLight);
    rail.position.set(cx, deckY - 0.72, seg.z + seg.side * 1.02);
    hullDetails.add(walk, rail);
  }

  // White cylindrical life-raft canisters mounted along catwalk racks (clear of elevators)
  const raftSpots = [
    [-64, 36.3], [-42, 36.3], [-22, 36.3], [58, 36.3],
    [-82, -39.4], [-48, -39.4], [-12, -39.4], [24, -39.4], [58, -39.4]
  ];
  for (const [rx, rz] of raftSpots) {
    for (let k = 0; k < 3; k++) {
      const raft = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 1.1, 8), matWhite);
      raft.rotation.z = Math.PI / 2;
      raft.position.set(rx + k * 1.35, deckY - 0.92, rz);
      hullDetails.add(raft);
    }
  }

  // (Detailed animated Mk 15 Phalanx CIWS mounts & sponsons are built by nz-ciws.js)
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
  // 4. DETAILED ISLAND SUPERSTRUCTURE (Slimmer, Longer 1970s Functional Nimitz Profile,
  //    Cantilevered Bridge & Canted-Glass Pri-Fly, Catwalks/Vents/Sponsons, Dual Radar Masts & Bow-Face "68")
  // =========================================================================
  const islandGroup = new THREE.Group();
  islandGroup.position.set(NIMITZ_SPECS.island.centerX, deckY, NIMITZ_SPECS.island.centerZ);

  // Tier 1: Narrower, Longer Lower Flight-Deck Ops & Ready-Room Base (42 m × 10.6 m × 8.2 m)
  const islBase = new THREE.Mesh(new THREE.BoxGeometry(42.0, 10.6, 8.2), matHazeGray);
  islBase.position.set(0, 5.3, 0);
  islBase.castShadow = true;
  islBase.receiveShadow = true;
  islandGroup.add(islBase);

  // Side Sponsons, Intake/Exhaust Louver Grilles & Base Catwalk to break up flat walls
  for (const gx of [-14.0, -6.0, 4.0, 12.0]) {
    const grilleP = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 0.25), matDarkSteel);
    grilleP.position.set(gx, 4.4, -4.16);
    const grilleS = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 0.25), matDarkSteel);
    grilleS.position.set(gx, 4.4, 4.16);
    islandGroup.add(grilleP, grilleS);
  }
  const stbdSponson = new THREE.Mesh(new THREE.BoxGeometry(28.0, 2.6, 2.2), matHazeMid);
  stbdSponson.position.set(-2.0, 7.6, 4.9);
  const portWalkway = new THREE.Mesh(new THREE.BoxGeometry(42.6, 0.32, 1.35), matHazeLight);
  portWalkway.position.set(0, 10.4, -4.55);
  const portWalkRail = new THREE.Mesh(new THREE.BoxGeometry(42.6, 0.85, 0.14), matHazeMid);
  portWalkRail.position.set(0, 10.95, -5.18);
  islandGroup.add(stbdSponson, portWalkway, portWalkRail);

  // Tier 2: Cantilevered Forward Flag Bridge & Navigation Bridge overhanging narrow base
  const islMid = new THREE.Mesh(new THREE.BoxGeometry(29.0, 8.8, 9.6), matHazeGray);
  islMid.position.set(5.4, 15.0, -0.35);
  islMid.castShadow = true;
  islMid.receiveShadow = true;
  islandGroup.add(islMid);

  // Wrap-around Observation Balconies & Railings on Bridge Levels
  for (const by of [10.8, 14.8, 19.3]) {
    const balc = new THREE.Mesh(new THREE.BoxGeometry(31.2, 0.30, 11.2), matHazeLight);
    balc.position.set(5.4, by, -0.35);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(31.4, 0.72, 11.4), matHazeMid);
    rail.position.set(5.4, by + 0.48, -0.35);
    islandGroup.add(balc, rail);
  }

  // Aft-Upper Pri-Fly Control Tower (cantilevered over flight deck -Z side with outward-canted anti-glare windows!)
  const priFlyGroup = new THREE.Group();
  priFlyGroup.position.set(-8.6, 17.8, -1.75);
  const priFlyBase = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.0, 10.6), matHazeMid);
  priFlyBase.position.set(0, -1.3, 0);
  priFlyBase.castShadow = true;
  const priFlyRoof = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.55, 11.6), matHazeLight);
  priFlyRoof.position.set(0, 1.85, -0.25);
  // Outward-canted glass panels (tilted outward at top to eliminate flight-deck reflections)
  const priFlyGlassPort = new THREE.Mesh(new THREE.BoxGeometry(13.4, 2.35, 0.18), matGlass);
  priFlyGlassPort.position.set(0, 0.65, -5.45);
  priFlyGlassPort.rotation.x = 0.24;
  const priFlyGlassAft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 10.6), matGlass);
  priFlyGlassAft.position.set(-6.75, 0.65, 0);
  priFlyGlassAft.rotation.z = 0.22;
  const priFlyGlassFwd = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 10.6), matGlass);
  priFlyGlassFwd.position.set(6.75, 0.65, 0);
  priFlyGlassFwd.rotation.z = -0.22;
  const priFlyCore = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2.1, 9.6), matDarkSteel);
  priFlyCore.position.set(0, 0.65, 0);
  priFlyGroup.add(priFlyBase, priFlyRoof, priFlyCore, priFlyGlassPort, priFlyGlassAft, priFlyGlassFwd);
  islandGroup.add(priFlyGroup);

  // Crisp Dark Reflective Window Bands on Forward Navigation & Flag Bridge
  const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(27.2, 1.9, 10.0), matGlass);
  bridgeWin.position.set(6.4, 17.4, -0.35);
  const flagWin = new THREE.Mesh(new THREE.BoxGeometry(24.8, 1.45, 10.0), matGlass);
  flagWin.position.set(6.6, 13.0, -0.35);
  islandGroup.add(bridgeWin, flagWin);

  // Tier 3: Upper Signal & Communications Deck + Aft Mast Support Structure
  const islTop = new THREE.Mesh(new THREE.BoxGeometry(16.5, 4.0, 7.2), matHazeGray);
  islTop.position.set(5.2, 21.4, 0);
  islTop.castShadow = true;
  const aftDeckhouse = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.2, 6.8), matHazeGray);
  aftDeckhouse.position.set(-13.2, 13.2, 0.4);
  aftDeckhouse.castShadow = true;
  islandGroup.add(islTop, aftDeckhouse);

  // Forward Main 4-Leg Steel Lattice Mast + Platforms (carries tilted AN/SPS-48E 3D Radar)
  const mastGroup = new THREE.Group();
  mastGroup.position.set(7.6, 23.4, 0);
  for (const [lx, lz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.27, 21.5, 6), matHazeMid);
    leg.position.set(lx * 0.65, 10.75, lz * 0.65);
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
  mastSpire.position.y = 24.8;
  mastGroup.add(mastSpire);
  islandGroup.add(mastGroup);

  // Separate Distinct Aft Radar Mast Tower (4-Leg Truss carrying wide AN/SPS-49 Lattice Search Radar)
  const aftMastGroup = new THREE.Group();
  aftMastGroup.position.set(-13.6, 15.8, 0.4);
  for (const [lx, lz] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.22, 14.5, 6), matHazeMid);
    leg.position.set(lx * 0.68, 7.25, lz * 0.68);
    leg.rotation.z = lx * 0.038;
    leg.rotation.x = -lz * 0.038;
    aftMastGroup.add(leg);
  }
  const aftPlat = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 3.4), matHazeLight);
  aftPlat.position.y = 14.4;
  aftMastGroup.add(aftPlat);
  islandGroup.add(aftMastGroup);

  // 3 Slowly Rotating Radars:
  // 1) Forward Iconic Large Rectangular Tilted 3D Radar Panel (AN/SPS-48E)
  const radar48 = new THREE.Group();
  radar48.position.set(7.6, 36.6, 0);
  const dish48Back = new THREE.Mesh(new THREE.BoxGeometry(0.55, 4.9, 5.6), matSteel);
  dish48Back.rotation.z = -0.26;
  const dish48Face = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 5.1), matHazeLight);
  dish48Face.position.set(0.32, 0.08, 0);
  dish48Face.rotation.z = -0.26;
  radar48.add(dish48Back, dish48Face);
  islandGroup.add(radar48);

  // 2) Separate Aft Wide Open-Lattice Search Radar (AN/SPS-49)
  const radar49 = new THREE.Group();
  radar49.position.set(-13.6, 32.0, 0.4);
  const sps49FrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 8.6), matSteel);
  sps49FrameTop.position.y = 1.55;
  const sps49FrameBot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 8.6), matSteel);
  sps49FrameBot.position.y = -1.55;
  const sps49FrameMid = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 8.6), matHazeLight);
  radar49.add(sps49FrameTop, sps49FrameBot, sps49FrameMid);
  for (let b = -4; b <= 4; b++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.20, 3.1, 0.14), matSteel);
    bar.position.z = b * 1.05;
    radar49.add(bar);
  }
  const sps49Feed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 0.25), matDarkSteel);
  sps49Feed.position.x = 0.75;
  radar49.add(sps49Feed);
  islandGroup.add(radar49);

  // 3) SPN-43 Navigation Radar atop main mast
  const radarNav = new THREE.Group();
  radarNav.position.set(7.6, 41.8, 0);
  const dishNav = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.75, 4.4), matWhite);
  radarNav.add(dishNav);
  islandGroup.add(radarNav);

  // White Spherical SATCOM Radomes + Thin Whip Antennas
  const radomeSpots = [[14.8, 21.2, 1.4, 1.55], [-2.5, 24.4, 0.4, 1.30], [16.2, 11.4, -2.6, 1.00]];
  for (const [rx, ry, rz, rr] of radomeSpots) {
    const rd = new THREE.Mesh(new THREE.SphereGeometry(rr, 14, 10), matWhite);
    rd.position.set(rx, ry, rz);
    islandGroup.add(rd);
  }
  for (const [wx, wz] of [[18.5, 3.4], [18.5, -3.4], [-18.5, 3.4], [-18.5, -3.4]]) {
    const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 13.5, 5), matDarkSteel);
    whip.position.set(wx, 17.5, wz);
    whip.rotation.x = wz > 0 ? 0.16 : -0.16;
    islandGroup.add(whip);
  }

  // Crisp Large White "68" ONLY on the Forward Bow Face of the Island below the Bridge (never doubled on flight-deck side!)
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256;
  numCanvas.height = 128;
  const nctx = numCanvas.getContext('2d');
  nctx.fillStyle = '#6f7a87';
  nctx.fillRect(0, 0, 256, 128);
  nctx.font = '900 104px "Outfit", "Arial Black", sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.lineWidth = 6;
  nctx.strokeStyle = '#1e293b';
  nctx.strokeText('68', 128, 68);
  nctx.fillStyle = '#ffffff';
  nctx.fillText('68', 128, 68);
  const numTex = canvasToSafeDataTexture(THREE, numCanvas, {
    colorSpace: THREE.SRGBColorSpace
  });
  const numMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.55 });

  const numBow = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.2), numMat);
  numBow.position.set(21.08, 6.8, 0);
  numBow.rotation.y = Math.PI / 2;
  islandGroup.add(numBow);

  root.add(islandGroup);

  // Iconic Yellow Crash Crane ("Tilly") parked beside Island + 3 Deck Tractors (strictly clear of flush elevator wells!)
  const tilly = buildTillyCrane(matYellow, matDarkSteel, matGlass);
  tilly.position.set(-14.8, deckY, 27.2);
  tilly.rotation.y = -0.25;
  root.add(tilly);

  const tractorSpots = [
    [-64.0, 24.5, 0.3],
    [17.8, 25.5, -0.5],
    [-13.8, 22.8, 1.4]
  ];
  for (const [tx, tz, trot] of tractorSpots) {
    const mule = buildDeckTractor(matYellow, matDarkSteel);
    mule.position.set(tx, deckY, tz);
    mule.rotation.y = trot;
    root.add(mule);
  }

  // =========================================================================
  // 5. FOUR STRUCTURALLY SUPPORTED FLUSH DECK-EDGE AIRCRAFT ELEVATORS
  // =========================================================================
  const elDims = NIMITZ_SPECS.elevatorDims;
  for (const el of NIMITZ_SPECS.elevators) {
    if (el.id === 'elev1' || el.id === 'elev2') continue; // Animated Starboard Elevators 1 & 2 are built by nz-decklife.js
    const ez = el.z + el.side * (elDims.depthZ * 0.5);
    // Main platform (25.0 m × 15.8 m, recessed into deck notch & 100% flush with flight deck outer edge!)
    const plat = new THREE.Mesh(new THREE.BoxGeometry(elDims.lengthX - 0.12, 1.15, elDims.depthZ), matDarkSteel);
    plat.position.set(el.x, deckY - 0.58, ez);
    plat.castShadow = true;
    plat.receiveShadow = true;
    root.add(plat);

    // Visible under-platform steel truss
    const underFrame = new THREE.Mesh(new THREE.BoxGeometry(elDims.lengthX - 2.0, 1.35, elDims.depthZ - 2.0), matHazeMid);
    underFrame.position.set(el.x, deckY - 1.72, ez - el.side * 0.4);
    root.add(underFrame);

    const wallZ = el.side > 0 ? elDims.hangarWallZ : -22.4;
    const hLow = evalNimitzHullZ(el.x, 7.6);
    const hullLowZ = (el.side > 0 ? hLow.zStbd : hLow.zPort) - el.side * 0.45;
    for (const dx of [-11.4, 11.4]) {
      // Vector-aligned diagonal hydraulic lift brace anchored into real hull
      tmpStart.set(el.x + dx, 7.6, hullLowZ);
      tmpEnd.set(el.x + dx, deckY - 1.75, ez + el.side * 2.2);
      tmpDir.subVectors(tmpEnd, tmpStart);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(1.0, tmpDir.length(), 1.1), matHazeMid);
      brace.position.copy(tmpStart).addScaledVector(tmpDir, 0.5);
      brace.quaternion.setFromUnitVectors(upAxis, tmpDir.normalize());
      root.add(brace);

      // Vertical hull guide rails along inner well wall
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.82, 12.5, 0.90), matDarkSteel);
      rail.position.set(el.x + dx, deckY - 6.8, wallZ + el.side * 0.45);
      root.add(rail);
    }

    // Flush yellow perimeter safety stripe along outer sea edge (zero raised balcony wall)
    const bar = new THREE.Mesh(new THREE.BoxGeometry(elDims.lengthX - 0.2, 0.06, 0.44), matYellow);
    bar.position.set(el.x, deckY + 0.03, ez + el.side * (elDims.depthZ * 0.5 - 0.28));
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
  const noseGearOff = NIMITZ_SPECS.f14.noseGearOffsetX || 5.3;
  const catShuttle = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.35, 1.1), matYellow);
  catShuttle.position.set(cat1.startX + noseGearOff, deckY + 0.18, cat1.z);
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

  const propulsion = buildNimitzPropulsion();
  root.add(propulsion.group);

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
      matLowerHull.transparent = false;
      matLowerHull.opacity = 1.0;
      matLowerHull.depthWrite = true;
      matBootHull.transparent = false;
      matBootHull.opacity = 1.0;
      matBootHull.depthWrite = true;
      sponsonGroup.visible = true;
      hullDetails.visible = true;
    } else {
      deckMat.transparent = true;
      deckMat.opacity = 1.0 - a * 0.80;
      deckMat.depthWrite = a < 0.2;
      matUpperHull.transparent = true;
      matUpperHull.opacity = 1.0 - a * 0.88;
      matUpperHull.depthWrite = false;
      matLowerHull.transparent = true;
      matLowerHull.opacity = 1.0 - a * 0.86;
      matLowerHull.depthWrite = false;
      matBootHull.transparent = true;
      matBootHull.opacity = 1.0 - a * 0.86;
      matBootHull.depthWrite = false;
      sponsonGroup.visible = a < 0.22;
      hullDetails.visible = a < 0.28;
    }
    deckMat.needsUpdate = true;
    matUpperHull.needsUpdate = true;
    matLowerHull.needsUpdate = true;
    matBootHull.needsUpdate = true;
    propulsion.setXray(a);
  }

  function update(machinery, elapsedTime, ballNorm = 0) {
    // 3 Slowly Rotating Radars
    radar48.rotation.y = elapsedTime * 1.15;
    radar49.rotation.y = -elapsedTime * 0.78;
    radarNav.rotation.y = elapsedTime * 2.1;

    // Nuclear propulsion shafts, 5-blade bronze propellers & steam flow pulses
    propulsion.update(machinery, elapsedTime);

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
    catShuttle.position.x = shuttleX + noseGearOff;
    catPistonBlock.position.x = shuttleX + noseGearOff;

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
