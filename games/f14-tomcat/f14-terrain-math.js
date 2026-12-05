// Grumman F-14D Super Tomcat – Deterministic Endless Terrain Math, Biome Presets & Terrain-Following Autopilot
// Pure JS module (zero WebGL dependency) – mirrored identically in f14-world.js GLSL shaders.

export const BIOME_PRESETS = Object.freeze({
  alpine: {
    id: 'alpine',
    label: 'Alpen-Fjord',
    subtitle: 'Golden Hour',
    // Sun & Atmosphere (Low warm Golden Hour sun ahead-right)
    sunDir: [0.78, 0.21, -0.59],
    sunColor: [1.0, 0.78, 0.46],
    sunIntensity: 3.15,
    hemiSkyColor: 0x7ab8f5,
    hemiGroundColor: 0x2f261e,
    hemiIntensity: 0.95,
    rimColor: 0xffa94d,
    rimIntensity: 1.95,
    bellyColor: 0x7fb5db,
    bellyIntensity: 0.58,
    skyZenith: [0.06, 0.19, 0.44],
    skyHorizon: [0.96, 0.58, 0.30],
    skyGlow: [1.0, 0.76, 0.40],
    fogColor: [0.80, 0.60, 0.44],
    fogDensity: 0.000135,
    fogHeightFalloff: 0.0048,
    exposure: 1.04,
    // Topography
    heightScale: 1.08,
    corridorWidthScale: 1.0,
    terraceStrength: 0.0,
    snowLine: 205.0,
    forestLine: 155.0,
    // Terrain Palette (rich linear RGB for ACES tone mapping)
    colShore: [0.09, 0.10, 0.11],
    colGrass: [0.10, 0.22, 0.08],
    colForest: [0.03, 0.10, 0.05],
    colRock: [0.18, 0.19, 0.22],
    colRockAccent: [0.34, 0.31, 0.29],
    colSnow: [0.92, 0.94, 0.99],
    // Water & Clouds
    waterDeep: [0.01, 0.06, 0.14],
    waterShallow: [0.03, 0.21, 0.28],
    waterFoam: [0.94, 0.96, 0.98],
    cloudLit: [1.0, 0.85, 0.68],
    cloudShadow: [0.28, 0.36, 0.50],
    cloudOpacity: 0.66
  },
  canyon: {
    id: 'canyon',
    label: 'Desert Canyon',
    subtitle: 'Sunset',
    // Dramatic crimson-gold sunset low over the canyon
    sunDir: [0.82, 0.16, -0.55],
    sunColor: [1.0, 0.56, 0.26],
    sunIntensity: 3.3,
    hemiSkyColor: 0xf4a261,
    hemiGroundColor: 0x452014,
    hemiIntensity: 0.92,
    rimColor: 0xff7530,
    rimIntensity: 2.15,
    bellyColor: 0xd98052,
    bellyIntensity: 0.65,
    skyZenith: [0.10, 0.12, 0.32],
    skyHorizon: [0.98, 0.42, 0.18],
    skyGlow: [1.0, 0.64, 0.26],
    fogColor: [0.88, 0.46, 0.26],
    fogDensity: 0.000155,
    fogHeightFalloff: 0.0044,
    exposure: 1.03,
    // Topography (terraced sandstone mesas + steep winding canyon)
    heightScale: 0.98,
    corridorWidthScale: 0.86,
    terraceStrength: 0.68,
    snowLine: 980.0, // No snow on desert mesas
    forestLine: 55.0,
    // Terrain Palette (rich ochre, terracotta, red sandstone)
    colShore: [0.22, 0.13, 0.08],
    colGrass: [0.38, 0.24, 0.12],
    colForest: [0.28, 0.18, 0.09],
    colRock: [0.48, 0.18, 0.09],
    colRockAccent: [0.74, 0.39, 0.20],
    colSnow: [0.84, 0.64, 0.46],
    // Water & Clouds (deep canyon river reflecting sunset)
    waterDeep: [0.03, 0.09, 0.12],
    waterShallow: [0.12, 0.20, 0.16],
    waterFoam: [0.96, 0.86, 0.76],
    cloudLit: [1.0, 0.64, 0.38],
    cloudShadow: [0.32, 0.20, 0.32],
    cloudOpacity: 0.54
  },
  nordic: {
    id: 'nordic',
    label: 'Nordmeer',
    subtitle: 'Morgendunst',
    // Crisp silver-blue northern morning mist with pale golden low sun
    sunDir: [0.64, 0.25, 0.72],
    sunColor: [0.92, 0.96, 1.0],
    sunIntensity: 2.6,
    hemiSkyColor: 0xb8d4ee,
    hemiGroundColor: 0x1e2a35,
    hemiIntensity: 1.12,
    rimColor: 0xb8dcff,
    rimIntensity: 1.7,
    bellyColor: 0x7fa6c4,
    bellyIntensity: 0.62,
    skyZenith: [0.16, 0.28, 0.44],
    skyHorizon: [0.72, 0.82, 0.90],
    skyGlow: [0.96, 0.95, 0.88],
    fogColor: [0.66, 0.76, 0.85],
    fogDensity: 0.00021,
    fogHeightFalloff: 0.0055,
    exposure: 1.02,
    // Topography (wider sea channels, basalt sea cliffs, mossy tundra)
    heightScale: 0.82,
    corridorWidthScale: 1.38,
    terraceStrength: 0.08,
    snowLine: 155.0,
    forestLine: 95.0,
    // Terrain Palette (dark basalt, lichen tundra, bright ice)
    colShore: [0.07, 0.09, 0.11],
    colGrass: [0.12, 0.19, 0.12],
    colForest: [0.06, 0.12, 0.10],
    colRock: [0.12, 0.15, 0.18],
    colRockAccent: [0.24, 0.28, 0.32],
    colSnow: [0.90, 0.94, 0.99],
    // Water & Clouds (deep icy North Sea)
    waterDeep: [0.01, 0.05, 0.11],
    waterShallow: [0.04, 0.16, 0.22],
    waterFoam: [0.93, 0.97, 1.0],
    cloudLit: [0.95, 0.97, 1.0],
    cloudShadow: [0.40, 0.49, 0.60],
    cloudOpacity: 0.76
  }
});

export function getBiomePreset(id) {
  return BIOME_PRESETS[id] || BIOME_PRESETS.alpine;
}

// =========================================================================
// DETERMINISTIC 2D HASH, QUINTIC VALUE NOISE, FBM & RIDGED MULTIFRACTAL
// (Mirrored 1:1 in f14-world.js GLSL)
// =========================================================================
function fract(v) {
  return v - Math.floor(v);
}

function hash2(ix, iz) {
  let p3x = fract(ix * 0.1031);
  let p3y = fract(iz * 0.1031);
  let p3z = p3x;
  const d = p3x * (p3y + 33.33) + p3y * (p3z + 33.33) + p3z * (p3x + 33.33);
  p3x += d;
  p3y += d;
  p3z += d;
  return fract((p3x + p3y) * p3z);
}

export function noise2D(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * fx * (fx * (fx * 6.0 - 15.0) + 10.0);
  const uz = fz * fz * fz * (fz * (fz * 6.0 - 15.0) + 10.0);

  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm4(x, z) {
  let val = 0.0;
  let amp = 0.5;
  let px = x;
  let pz = z;
  for (let i = 0; i < 4; i++) {
    val += amp * noise2D(px, pz);
    // Rotate by 36.87 deg (0.8, -0.6 / 0.6, 0.8) and double frequency
    const nx = (0.8 * px - 0.6 * pz) * 2.02 + 13.7;
    const nz = (0.6 * px + 0.8 * pz) * 2.02 - 7.3;
    px = nx;
    pz = nz;
    amp *= 0.5;
  }
  return val;
}

function ridged4(x, z) {
  let sum = 0.0;
  let amp = 0.54;
  let weight = 1.0;
  let px = x;
  let pz = z;
  for (let i = 0; i < 4; i++) {
    let n = 1.0 - Math.abs(noise2D(px, pz) * 2.0 - 1.0);
    n = n * n * weight;
    weight = Math.max(0.15, Math.min(1.0, n * 1.65));
    sum += n * amp;
    const nx = (0.8 * px - 0.6 * pz) * 2.07 + 19.3;
    const nz = (0.6 * px + 0.8 * pz) * 2.07 + 11.1;
    px = nx;
    pz = nz;
    amp *= 0.48;
  }
  return sum;
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0.0, Math.min(1.0, (x - e0) / (e1 - e0)));
  return t * t * (3.0 - 2.0 * t);
}

// =========================================================================
// WINDING FJORD / CANYON CORRIDOR SPLINE ALONG +X
// =========================================================================
export function corridorCenterZ(x) {
  return (
    480.0 * Math.sin(x * 0.00042) +
    210.0 * Math.sin(x * 0.00105 + 1.35) +
    85.0 * Math.cos(x * 0.00205 - 0.65)
  );
}

export function corridorHalfWidth(x, biomeId = 'alpine') {
  const b = getBiomePreset(biomeId);
  const base = 185.0 + 58.0 * Math.sin(x * 0.00073 + 0.8) + 28.0 * Math.cos(x * 0.0016 - 0.4);
  return base * b.corridorWidthScale;
}

/**
 * Exact deterministic terrain height (meters above sea level y = 0) at world (x, z).
 * Matches the GPU vertex shader in f14-world.js.
 */
export function sampleTerrainHeight(x, z, biomeId = 'alpine') {
  const b = getBiomePreset(biomeId);

  // Domain warp for organic glacial ridges & side valleys
  const wx = x * 0.00055;
  const wz = z * 0.00055;
  const warpX = (fbm4(wx + 3.1, wz + 1.7) - 0.5) * 1.15;
  const warpZ = (fbm4(wx - 4.3, wz + 6.2) - 0.5) * 1.15;

  // Primary ridged alpine peaks + secondary fBm valleys
  const ridges = ridged4(wx * 1.35 + warpX * 0.45, wz * 1.35 + warpZ * 0.45);
  const baseFbm = fbm4(wx * 0.85 - warpZ * 0.3, wz * 0.85 + warpX * 0.3);
  const crags = ridged4(x * 0.0024, z * 0.0024) * 42.0;

  let rawH = (ridges * ridges * 760.0 + baseFbm * 210.0 + crags - 38.0) * b.heightScale;

  // Optional sandstone mesa terracing (Desert Canyon)
  if (b.terraceStrength > 0.001 && rawH > 12.0) {
    const step = 46.0;
    const t = rawH / step;
    const ft = Math.floor(t);
    const fr = t - ft;
    const terraced = (ft + smoothstep(0.18, 0.82, fr)) * step;
    rawH = rawH + (terraced - rawH) * b.terraceStrength;
  }

  // Carve the endless winding fjord / canyon corridor down to sea level (y < 0)
  const centerZ = corridorCenterZ(x);
  const halfW = corridorHalfWidth(x, biomeId);
  const dist = Math.abs(z - centerZ);

  // Inner channel (water) -> steep walls -> high mountain shoulders
  const wallMask = smoothstep(halfW * 0.46, halfW * 1.95, dist);
  const shoulderBoost = smoothstep(halfW * 0.72, halfW * 1.45, dist) * (1.0 - smoothstep(halfW * 2.1, halfW * 4.5, dist));

  const fjordFloor = -24.0;
  let h = fjordFloor + (rawH + shoulderBoost * 155.0 * b.heightScale - fjordFloor) * wallMask;

  // Occasional small rocky islets / coastal banks near corridor edge
  if (dist > halfW * 0.35 && dist < halfW * 0.75) {
    const shoreRough = (noise2D(x * 0.008, z * 0.008) - 0.5) * 14.0;
    h += shoreRough * smoothstep(halfW * 0.35, halfW * 0.68, dist);
  }

  return h;
}

// =========================================================================
// TERRAIN-FOLLOWING AUTOPILOT (Corridor Tracking + Banking + Clearance)
// =========================================================================
export function computeAutopilotStep(flight, mach, dt) {
  const speedMs = Math.max(0, mach * 310.0); // Visual flight speed (m/s)
  if (dt <= 0 || speedMs < 1.0) {
    // Gently level wings when parked or paused
    const damp = Math.min(1, Math.max(0, dt) * 3.5);
    flight.rollRad += (0 - flight.rollRad) * damp;
    flight.pitchRad += (0 - flight.pitchRad) * damp;
    return { speedMs, groundHeight: sampleTerrainHeight(flight.worldX, flight.worldZ, flight.biomeId) };
  }

  const biomeId = flight.biomeId || 'alpine';
  const lookAheadDist = Math.max(110.0, Math.min(480.0, speedMs * 0.85));

  if (flight.autopilot) {
    // Steer smoothly along the winding fjord centerline
    const targetX = flight.worldX + lookAheadDist;
    const targetZ = corridorCenterZ(targetX);
    const desiredHeading = Math.atan2(targetZ - flight.worldZ, lookAheadDist);

    // Clamp heading angle so jet always progresses forward along +X corridor
    const clampedDesired = Math.max(-0.85, Math.min(0.85, desiredHeading));
    let headingErr = clampedDesired - flight.heading;
    const maxTurnRate = 0.58; // rad/s
    const turnRate = Math.max(-maxTurnRate, Math.min(maxTurnRate, headingErr * 1.45));
    flight.heading += turnRate * dt;

    // Realistic banking into the turn (positive heading turn toward +Z -> right wing down = positive roll around +X)
    const desiredRoll = Math.max(-0.56, Math.min(0.56, turnRate * 1.18));
    flight.rollRad += (desiredRoll - flight.rollRad) * Math.min(1, dt * 3.6);
  } else {
    // Manual straight flight: smoothly level roll
    flight.rollRad += (0 - flight.rollRad) * Math.min(1, dt * 3.0);
  }

  // Advance floating-origin world coordinates
  const vx = Math.cos(flight.heading) * speedMs;
  const vz = Math.sin(flight.heading) * speedMs;
  flight.worldX += vx * dt;
  flight.worldZ += vz * dt;

  // Multi-point terrain-clearance lookahead so jet NEVER clips a mountain or water
  const hNow = sampleTerrainHeight(flight.worldX, flight.worldZ, biomeId);
  const hMid = sampleTerrainHeight(
    flight.worldX + Math.cos(flight.heading) * lookAheadDist * 0.45,
    flight.worldZ + Math.sin(flight.heading) * lookAheadDist * 0.45,
    biomeId
  );
  const hFar = sampleTerrainHeight(
    flight.worldX + Math.cos(flight.heading) * lookAheadDist,
    flight.worldZ + Math.sin(flight.heading) * lookAheadDist,
    biomeId
  );

  const maxGroundAhead = Math.max(0.0, hNow, hMid, hFar);
  const minClearance = 32.0;
  const desiredAlt = flight.autopilot
    ? Math.max(flight.targetAltitude, maxGroundAhead + minClearance)
    : Math.max(flight.targetAltitude, Math.max(0.0, hNow) + 22.0);

  const prevAlt = flight.altitude;
  const climbBlend = Math.min(1, dt * (desiredAlt > flight.altitude ? 2.6 : 1.5));
  flight.altitude += (desiredAlt - flight.altitude) * climbBlend;

  // Hard safety floor
  const absoluteFloor = Math.max(18.0, hNow + 22.0);
  if (flight.altitude < absoluteFloor) {
    flight.altitude = absoluteFloor;
  }

  // Smooth pitch proportional to vertical climb rate
  const climbRate = (flight.altitude - prevAlt) / Math.max(0.001, dt);
  const desiredPitch = Math.max(-0.24, Math.min(0.28, Math.atan2(climbRate, Math.max(60.0, speedMs)) * 1.45));
  flight.pitchRad += (desiredPitch - flight.pitchRad) * Math.min(1, dt * 4.0);

  return {
    speedMs,
    groundHeight: Math.max(0.0, hNow)
  };
}
