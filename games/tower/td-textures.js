// Procedural Canvas Textures for Bastion 3D Tower Defense v0.2.0
// Biome palettes (Citadel, Glacier, Foundry, Canyon), Masonry, Craters, Burn Patches & Contact AO.

import * as THREE from 'three';

let cache = null;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function addMicroNoise(ctx, w, h, alpha = 0.04, step = 4) {
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const v = Math.floor(Math.random() * 255);
      ctx.fillStyle = `rgba(${v},${v},${v},${alpha})`;
      ctx.fillRect(x, y, step, step);
    }
  }
}

function makeTileTexture(baseHex, innerHex, borderHex, boltHex, accentHex = null) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');

  ctx.fillStyle = borderHex;
  ctx.fillRect(0, 0, s, s);

  const grad = ctx.createLinearGradient(0, 0, s, s);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(1, innerHex);
  ctx.fillStyle = grad;
  ctx.fillRect(10, 10, s - 20, s - 20);

  // Subtle chamfer highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, s - 24, s - 24);

  // Inner technical recess
  ctx.strokeStyle = 'rgba(15,23,42,0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, s - 64, s - 64);

  if (accentHex) {
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(24, 24, s - 48, s - 48);
  }

  // Corner anchor bolts
  const bolts = [
    [22, 22], [s - 22, 22], [22, s - 22], [s - 22, s - 22]
  ];
  ctx.fillStyle = boltHex;
  for (const [bx, by] of bolts) {
    ctx.beginPath();
    ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  addMicroNoise(ctx, s, s, 0.032, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeTileBumpTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#888888';
  ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(12, 12, s - 24, s - 24);
  ctx.strokeStyle = '#606060';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, s - 64, s - 64);
  addMicroNoise(ctx, s, s, 0.06, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function makePathTexture(baseRGB, groutHex, trimHex) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');

  ctx.fillStyle = groutHex;
  ctx.fillRect(0, 0, s, s);

  const rows = 4;
  const cols = 4;
  const rw = s / cols;
  const rh = s / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const d = ((r * 7 + col * 13) % 18) - 8;
      const cr = Math.max(0, Math.min(255, baseRGB[0] + d));
      const cg = Math.max(0, Math.min(255, baseRGB[1] + d));
      const cb = Math.max(0, Math.min(255, baseRGB[2] + d));
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.fillRect(col * rw + 3, r * rh + 3, rw - 6, rh - 6);
      ctx.strokeStyle = trimHex;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(col * rw + 4, r * rh + 4, rw - 8, rh - 8);
    }
  }
  addMicroNoise(ctx, s, s, 0.04, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makePathBumpTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#686868';
  ctx.fillRect(0, 0, s, s);
  const rows = 4;
  const cols = 4;
  const rw = s / cols;
  const rh = s / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const val = 175 + ((r * 11 + col * 5) % 35);
      ctx.fillStyle = `rgb(${val},${val},${val})`;
      ctx.fillRect(col * rw + 4, r * rh + 4, rw - 8, rh - 8);
    }
  }
  addMicroNoise(ctx, s, s, 0.08, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeWallMasonryTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, s, s);

  const rows = 6;
  const rh = s / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 32;
    for (let x = -32; x < s; x += 64) {
      const lum = 88 + ((r * 13 + x) % 24);
      ctx.fillStyle = `rgb(${lum},${lum + 6},${lum + 14})`;
      ctx.fillRect(x + offset + 2, r * rh + 2, 60, rh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x + offset + 2, r * rh + 2, 60, 3);
    }
  }
  addMicroNoise(ctx, s, s, 0.04, 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeBrushedMetalTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#c8d1de';
  ctx.fillRect(0, 0, s, s);

  for (let y = 0; y < s; y += 2) {
    const lum = 185 + Math.floor(Math.random() * 44);
    ctx.fillStyle = `rgba(${lum},${lum + 4},${lum + 10},0.42)`;
    ctx.fillRect(0, y, s, 1);
  }

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, s - 8, s - 8);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.lineTo(s, s * 0.5);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeGlowSpriteTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.65, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeContactAoTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 6, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(2, 6, 18, 0.56)');
  g.addColorStop(0.55, 'rgba(2, 6, 18, 0.28)');
  g.addColorStop(0.85, 'rgba(2, 6, 18, 0.08)');
  g.addColorStop(1, 'rgba(2, 6, 18, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCraterTexture(burning = false) {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const cx = s / 2;
  const cy = s / 2;

  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, s * 0.48);
  if (burning) {
    g.addColorStop(0, 'rgba(254, 240, 138, 0.96)');
    g.addColorStop(0.28, 'rgba(249, 115, 22, 0.88)');
    g.addColorStop(0.60, 'rgba(185, 28, 28, 0.65)');
    g.addColorStop(0.84, 'rgba(30, 14, 10, 0.45)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    g.addColorStop(0, 'rgba(8, 12, 22, 0.88)');
    g.addColorStop(0.45, 'rgba(20, 26, 38, 0.72)');
    g.addColorStop(0.75, 'rgba(42, 48, 60, 0.35)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);

  // Radial scorch streaks
  ctx.strokeStyle = burning ? 'rgba(251, 146, 60, 0.45)' : 'rgba(12, 16, 26, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.15;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12);
    ctx.lineTo(cx + Math.cos(a) * (40 + (i % 3) * 8), cy + Math.sin(a) * (40 + (i % 3) * 8));
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeSkyTexture(topHex, midHex, horizonHex, withStars = false) {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, topHex);
  g.addColorStop(0.48, midHex);
  g.addColorStop(0.78, horizonHex);
  g.addColorStop(1, horizonHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  if (withStars) {
    // Deterministic crisp starfield in upper sky hemisphere
    let seed = 1337;
    const next = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 240; i++) {
      const sx = next() * 512;
      const sy = next() * 145;
      const r = 0.5 + next() * 1.3;
      const alpha = 0.35 + next() * 0.65;
      ctx.fillStyle = `rgba(226, 238, 255, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMoatTexture(kind) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  if (kind === 'foundry') {
    ctx.fillStyle = '#3b1008';
    ctx.fillRect(0, 0, s, s);
    // Glowing molten magma veins between dark basalt crusts
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 10;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 44 + 12);
      ctx.bezierCurveTo(85, i * 44 - 16, 170, i * 44 + 36, s, i * 44 + 12);
      ctx.stroke();
    }
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 44 + 12);
      ctx.bezierCurveTo(85, i * 44 - 16, 170, i * 44 + 36, s, i * 44 + 12);
      ctx.stroke();
    }
  } else if (kind === 'glacier') {
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 14; i++) {
      const x = (i * 47) % s;
      const y = (i * 73) % s;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 54, y + 32);
      ctx.lineTo(x + 28, y + 72);
      ctx.stroke();
    }
  } else if (kind === 'canyon') {
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.32)';
    ctx.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 34);
      ctx.quadraticCurveTo(128, i * 34 + 18, s, i * 34);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#0c2342';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= s; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
    }
  }
  addMicroNoise(ctx, s, s, 0.04, 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  return tex;
}

export function getTDTextures() {
  if (cache) return cache;
  cache = {
    biomes: {
      citadel: {
        tileLightEven: makeTileTexture('#f8fbff', '#e7eef8', '#cbd5e1', '#475569', 'rgba(56,189,248,0.18)'),
        tileLightOdd: makeTileTexture('#edf3fb', '#dde7f4', '#cbd5e1', '#475569'),
        tileDarkEven: makeTileTexture('#1f3157', '#162545', '#0d1527', '#38bdf8', 'rgba(56,189,248,0.26)'),
        tileDarkOdd: makeTileTexture('#182747', '#111d36', '#091020', '#38bdf8'),
        pathAlbedo: makePathTexture([54, 68, 92], '#1d283a', 'rgba(125,211,252,0.18)'),
        moatAlbedo: makeMoatTexture('citadel')
      },
      glacier: {
        tileLightEven: makeTileTexture('#f2faff', '#dff1fa', '#bae6fd', '#0284c7', 'rgba(14,165,233,0.20)'),
        tileLightOdd: makeTileTexture('#e4f4fc', '#d1eaf7', '#bae6fd', '#0369a1'),
        tileDarkEven: makeTileTexture('#1a3d59', '#122e45', '#081725', '#67e8f9', 'rgba(103,232,249,0.28)'),
        tileDarkOdd: makeTileTexture('#14314a', '#0e2539', '#06121d', '#38bdf8'),
        pathAlbedo: makePathTexture([64, 96, 122], '#162e42', 'rgba(165,243,252,0.24)'),
        moatAlbedo: makeMoatTexture('glacier')
      },
      foundry: {
        tileLightEven: makeTileTexture('#f4efe9', '#e5ddd4', '#c9bdb0', '#9a3412', 'rgba(249,115,22,0.22)'),
        tileLightOdd: makeTileTexture('#eae2d9', '#dad0c5', '#c2b5a8', '#7c2d12'),
        tileDarkEven: makeTileTexture('#382b38', '#2a1f2b', '#161018', '#fb923c', 'rgba(251,146,60,0.32)'),
        tileDarkOdd: makeTileTexture('#2e2230', '#231924', '#120c14', '#f97316'),
        pathAlbedo: makePathTexture([84, 62, 58], '#231414', 'rgba(251,146,60,0.24)'),
        moatAlbedo: makeMoatTexture('foundry')
      },
      canyon: {
        tileLightEven: makeTileTexture('#faf2e6', '#eddcc6', '#d6bc9c', '#b45309', 'rgba(245,158,11,0.22)'),
        tileLightOdd: makeTileTexture('#f2e6d5', '#e3cfb5', '#cfa97e', '#92400e'),
        tileDarkEven: makeTileTexture('#442d22', '#342118', '#1c110c', '#fbbf24', 'rgba(251,191,36,0.28)'),
        tileDarkOdd: makeTileTexture('#39251c', '#2b1b13', '#160d09', '#f59e0b'),
        pathAlbedo: makePathTexture([106, 76, 56], '#332015', 'rgba(251,191,36,0.22)'),
        moatAlbedo: makeMoatTexture('canyon')
      }
    },
    tileBump: makeTileBumpTexture(),
    pathBump: makePathBumpTexture(),
    wallMasonry: makeWallMasonryTexture(),
    metalAlbedo: makeBrushedMetalTexture(),
    glowSprite: makeGlowSpriteTexture(),
    contactAo: makeContactAoTexture(),
    craterScorch: makeCraterTexture(false),
    craterBurn: makeCraterTexture(true)
  };
  return cache;
}
