// Grumman F-14D Super Tomcat – Deterministic Endless Terrain Math, Biome Presets & Panoramic Autopilot
// Pure JS module (zero WebGL dependency) – mirrored in f14-world.js GLSL water depth & shading.

export const CHUNK_CONFIG = Object.freeze({
  gridCount: 9,        // 9x9 static world-space chunks around the jet (radius 4)
  chunkSize: 2800.0,   // 2.8 km per chunk -> 25.2 km x 25.2 km total coverage (>= 11.2 km to nearest outer edge)
  segments: 48,        // 49x49 vertices per chunk (~58.3 m grid spacing) + 4-edge skirts
  skirtDepth: 32.0,    // Subtle vertical skirt along chunk borders to prevent grazing-angle cracks
  maxBuildsPerFrame: 2 // Staggered chunk recycling during flight for stutter-free 60 FPS
});

export const BIOME_PRESETS = Object.freeze({
  alpine: {
    id: 'alpine',
    label: 'Alpen-Fjord',
    subtitle: 'Golden Hour',
    // Sun & Atmosphere (Warm low Golden Hour sun ahead-right)
    sunDir: [0.76, 0.24, -0.60],
    sunColor: [1.0, 0.82, 0.54],
    sunIntensity: 3.1,
    hemiSkyColor: 0x82bdf5,
    hemiGroundColor: 0x2b251e,
    hemiIntensity: 0.98,
    rimColor: 0xffb05c,
    rimIntensity: 1.85,
    bellyColor: 0x7fb5db,
    bellyIntensity: 0.56,
    skyZenith: [0.06, 0.19, 0.46],
    skyHorizon: [0.92, 0.64, 0.40],
    skyGlow: [1.0, 0.78, 0.46],
    // Two-stage fog: bright misty valley fog + cool bluish atmospheric distance haze
    valleyFogColor: [0.86, 0.82, 0.76],
    valleyFogDensity: 0.00010,
    valleyFogHeight: 140.0,
    hazeColor: [0.50, 0.64, 0.82],
    fogStart: 3800.0,
    fogEnd: 10500.0,
    exposure: 1.05,
    // Topography (wide glacial fjord basins + lofty snow-capped alpine ranges)
    heightScale: 1.18,
    corridorWidthScale: 1.0,
    terraceStrength: 0.0,
    islandStrength: 1.15,
    snowLine: 285.0,
    forestLine: 195.0,
    // Terrain Palette (rich linear RGB for ACES tone mapping)
    colShore: [0.10, 0.105, 0.115],
    colMeadow: [0.12, 0.22, 0.085],
    colForest: [0.025, 0.088, 0.044],
    colRock: [0.15, 0.165, 0.195],
    colRockAccent: [0.33, 0.30, 0.28],
    colSnow: [0.95, 0.97, 1.0],
    // Water & Clouds
    waterDeep: [0.01, 0.052, 0.135],
    waterShallow: [0.03, 0.21, 0.28],
    waterFoam: [0.94, 0.97, 1.0],
    cloudLit: [1.0, 0.92, 0.82],
    cloudShadow: [0.32, 0.42, 0.56],
    cloudOpacity: 0.74,
    cloudShadowStrength: 0.50
  },
  canyon: {
    id: 'canyon',
    label: 'Desert Canyon',
    subtitle: 'Sunset',
    // Dramatic crimson-gold sunset over sweeping red-rock mesas & river basins
    sunDir: [0.80, 0.19, -0.57],
    sunColor: [1.0, 0.60, 0.30],
    sunIntensity: 3.25,
    hemiSkyColor: 0xf4a86e,
    hemiGroundColor: 0x452216,
    hemiIntensity: 0.92,
    rimColor: 0xff7e3a,
    rimIntensity: 2.05,
    bellyColor: 0xd98558,
    bellyIntensity: 0.62,
    skyZenith: [0.09, 0.13, 0.34],
    skyHorizon: [0.96, 0.46, 0.22],
    skyGlow: [1.0, 0.66, 0.30],
    // Two-stage fog: warm canyon dust mist + violet-amber far haze
    valleyFogColor: [0.90, 0.56, 0.34],
    valleyFogDensity: 0.00009,
    valleyFogHeight: 130.0,
    hazeColor: [0.76, 0.48, 0.38],
    fogStart: 4000.0,
    fogEnd: 10600.0,
    exposure: 1.04,
    // Topography (grand terraced sandstone mesas + wide river valley)
    heightScale: 1.05,
    corridorWidthScale: 0.88,
    terraceStrength: 0.76,
    islandStrength: 0.65,
    snowLine: 1600.0, // No snow on desert mesas
    forestLine: 75.0,
    // Terrain Palette (ochre, terracotta, stratified red sandstone)
    colShore: [0.22, 0.13, 0.08],
    colMeadow: [0.36, 0.23, 0.11],
    colForest: [0.26, 0.17, 0.085],
    colRock: [0.48, 0.17, 0.085],
    colRockAccent: [0.78, 0.41, 0.19],
    colSnow: [0.86, 0.66, 0.48],
    // Water & Clouds
    waterDeep: [0.022, 0.082, 0.125],
    waterShallow: [0.11, 0.195, 0.16],
    waterFoam: [0.96, 0.87, 0.77],
    cloudLit: [1.0, 0.74, 0.48],
    cloudShadow: [0.36, 0.24, 0.36],
    cloudOpacity: 0.62,
    cloudShadowStrength: 0.44
  },
  nordic: {
    id: 'nordic',
    label: 'Nordmeer',
    subtitle: 'Morgendunst',
    // Crisp silver-blue northern morning mist with open sea archipelagos
    sunDir: [0.64, 0.26, 0.72],
    sunColor: [0.93, 0.96, 1.0],
    sunIntensity: 2.7,
    hemiSkyColor: 0xb8d4ee,
    hemiGroundColor: 0x1e2a35,
    hemiIntensity: 1.12,
    rimColor: 0xb8dcff,
    rimIntensity: 1.65,
    bellyColor: 0x7fa6c4,
    bellyIntensity: 0.60,
    skyZenith: [0.15, 0.27, 0.44],
    skyHorizon: [0.72, 0.82, 0.90],
    skyGlow: [0.96, 0.95, 0.89],
    // Two-stage fog: bright coastal morning mist + slate-blue far haze
    valleyFogColor: [0.80, 0.87, 0.93],
    valleyFogDensity: 0.00014,
    valleyFogHeight: 165.0,
    hazeColor: [0.56, 0.69, 0.82],
    fogStart: 3400.0,
    fogEnd: 10000.0,
    exposure: 1.03,
    // Topography (expansive sea basins, rocky islands, basalt coastal massifs)
    heightScale: 0.96,
    corridorWidthScale: 1.32,
    terraceStrength: 0.08,
    islandStrength: 1.45,
    snowLine: 215.0,
    forestLine: 130.0,
    // Terrain Palette (dark basalt, mossy tundra, bright arctic snow)
    colShore: [0.075, 0.09, 0.11],
    colMeadow: [0.11, 0.175, 0.11],
    colForest: [0.045, 0.10, 0.08],
    colRock: [0.11, 0.135, 0.17],
    colRockAccent: [0.24, 0.28, 0.33],
    colSnow: [0.93, 0.96, 1.0],
    // Water & Clouds
    waterDeep: [0.01, 0.048, 0.105],
    waterShallow: [0.035, 0.155, 0.215],
    waterFoam: [0.93, 0.97, 1.0],
    cloudLit: [0.97, 0.98, 1.0],
    cloudShadow: [0.42, 0.51, 0.62],
    cloudOpacity: 0.78,
    cloudShadowStrength: 0.48
  }
});

export function getBiomePreset(id) {
  return BIOME_PRESETS[id] || BIOME_PRESETS.alpine;
}

// =========================================================================
// DETERMINISTIC 2D HASH, QUINTIC VALUE NOISE, FBM & SMOOTH RIDGED NOISE
// (Mirrored identically in f14-world.js GLSL)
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

function fbm3(x, z) {
  let val = 0.0;
  let amp = 0.52;
  let px = x;
  let pz = z;
  for (let i = 0; i < 3; i++) {
    val += amp * noise2D(px, pz);
    const nx = (0.8 * px - 0.6 * pz) * 2.02 + 13.7;
    const nz = (0.6 * px + 0.8 * pz) * 2.02 - 7.3;
    px = nx;
    pz = nz;
    amp *= 0.48;
  }
  return val;
}

function ridged3(x, z) {
  let sum = 0.0;
  let amp = 0.56;
  let weight = 1.0;
  let px = x;
  let pz = z;
  for (let i = 0; i < 3; i++) {
    // Softly rounded ridge crest (sqrt(d^2 + eps)) avoids sharp vertex needles
    const raw = noise2D(px, pz) * 2.0 - 1.0;
    let n = 1.0 - Math.sqrt(raw * raw + 0.018);
    n = Math.max(0.0, n);
    n = n * n * weight;
    weight = Math.max(0.22, Math.min(1.0, n * 1.45));
    sum += n * amp;
    const nx = (0.8 * px - 0.6 * pz) * 2.04 + 19.3;
    const nz = (0.6 * px + 0.8 * pz) * 2.04 + 11.1;
    px = nx;
    pz = nz;
    amp *= 0.46;
  }
  return sum;
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0.0, Math.min(1.0, (x - e0) / (e1 - e0)));
  return t * t * (3.0 - 2.0 * t);
}

// =========================================================================
// SWEEPING WIDE-SCALE FJORD / GLACIAL VALLEY CORRIDOR ALONG +X
// =========================================================================
export function corridorCenterZ(x) {
  return (
    1450.0 * Math.sin(x * 0.000145) +
    620.0 * Math.sin(x * 0.00033 + 1.25) +
    240.0 * Math.cos(x * 0.00068 - 0.55)
  );
}

export function corridorHalfWidth(x, biomeId = 'alpine') {
  const b = getBiomePreset(biomeId);
  // Broad fjord basins (1.0 - 1.6 km wide) alternating with dramatic glacial straits
  const base = 580.0 + 210.0 * Math.sin(x * 0.00026 + 0.7) + 115.0 * Math.cos(x * 0.00058 - 0.4);
  return base * b.corridorWidthScale;
}

/**
 * Exact deterministic macro-scale terrain height (meters above sea level y = 0) at world (x, z).
 * Deliberately free of high-frequency vertex spikes so static 58 m chunks remain geologically smooth;
 * fine rock/forest micro-detail is applied distance-attenuated in the fragment shader.
 */
export function sampleTerrainHeight(x, z, biomeId = 'alpine') {
  const b = getBiomePreset(biomeId);

  // Macro domain warp for sweeping glacial valleys, side fjords & layered mountain chains
  const wx = x * 0.00022;
  const wz = z * 0.00022;
  const warpX = (fbm3(wx + 3.1, wz + 1.7) - 0.5) * 1.25;
  const warpZ = (fbm3(wx - 4.3, wz + 6.2) - 0.5) * 1.25;

  // Continental massif envelope creates alternating broad valleys, high plateaus & tiered ranges
  const massifEnv = smoothstep(0.18, 0.82, fbm3(wx * 0.72 + warpX * 0.25, wz * 0.72 + warpZ * 0.25));

  // Primary smooth alpine ridges + broad foothills / high plateaus
  const ridges = ridged3(wx * 1.45 + warpX * 0.45, wz * 1.45 + warpZ * 0.45);
  const ridgeLift = Math.pow(Math.max(0.0, ridges), 1.32);
  const foothills = fbm3(wx * 1.05 - warpZ * 0.28, wz * 1.05 + warpX * 0.28);

  // Grand glacial relief (peaks 500-950 m, broad foothills 120-280 m)
  let rawH = (
    ridgeLift * (480.0 + 540.0 * massifEnv) +
    foothills * (185.0 + 140.0 * massifEnv) -
    55.0
  ) * b.heightScale;

  // Optional sandstone mesa terracing (Desert Canyon)
  if (b.terraceStrength > 0.001 && rawH > 18.0) {
    const step = 64.0;
    const t = rawH / step;
    const ft = Math.floor(t);
    const fr = t - ft;
    const terraced = (ft + smoothstep(0.20, 0.80, fr)) * step;
    rawH = rawH + (terraced - rawH) * b.terraceStrength;
  }

  // Carve the wide winding fjord basin with organic bays & headlands (coastWarp)
  const centerZ = corridorCenterZ(x);
  const halfW = corridorHalfWidth(x, biomeId);
  const coastWarp = (fbm3(x * 0.00032 + 1.9, z * 0.00032 - 3.4) - 0.5) * 440.0;
  const rawDist = Math.abs(z - centerZ);
  // Keep exact centerline guaranteed open water, warp outer shorelines into coves/peninsulas
  const dist = Math.max(0.0, rawDist + coastWarp * smoothstep(halfW * 0.18, halfW * 0.65, rawDist));

  // Wide navigable water basin -> sculpted headlands -> dramatic mountain ranges
  const wallMask = smoothstep(halfW * 0.44, halfW * 1.65, dist);
  const rangeBoost = smoothstep(halfW * 0.78, halfW * 1.75, dist) * (1.0 - smoothstep(halfW * 2.8, halfW * 5.8, dist));

  const fjordFloor = -30.0;
  let h = fjordFloor + (rawH + rangeBoost * 210.0 * b.heightScale - fjordFloor) * wallMask;

  // Scenic coastal islands & skerries inside wide fjord basins (never blocking centerline)
  if (b.islandStrength > 0.01 && rawDist > halfW * 0.22 && rawDist < halfW * 0.82) {
    const islandNoise = noise2D(x * 0.00078 + 5.4, z * 0.00078 - 2.9);
    const islandShape = smoothstep(0.57, 0.84, islandNoise);
    const basinBand = smoothstep(halfW * 0.22, halfW * 0.40, rawDist) * (1.0 - smoothstep(halfW * 0.62, halfW * 0.82, rawDist));
    h += islandShape * basinBand * 135.0 * b.islandStrength * b.heightScale;
  }

  return h;
}

/**
 * Continuous world-space terrain normal via central finite differences.
 */
export function sampleTerrainNormal(x, z, biomeId = 'alpine', eps = 58.3333333333) {
  const hL = sampleTerrainHeight(x - eps, z, biomeId);
  const hR = sampleTerrainHeight(x + eps, z, biomeId);
  const hD = sampleTerrainHeight(x, z - eps, biomeId);
  const hU = sampleTerrainHeight(x, z + eps, biomeId);
  const nx = hL - hR;
  const ny = 2.0 * eps;
  const nz = hD - hU;
  const invLen = 1.0 / Math.hypot(nx, ny, nz);
  return [nx * invLen, ny * invLen, nz * invLen];
}

// =========================================================================
// CALM, PANORAMIC AUTOPILOT (Wide-Arc Corridor Tracking + Gentle Banking)
// =========================================================================
export function computeAutopilotStep(flight, mach, dt) {
  const speedMs = Math.max(0, mach * 310.0); // Visual flight speed (m/s)
  if (dt <= 0 || speedMs < 1.0) {
    const damp = Math.min(1, Math.max(0, dt) * 2.8);
    flight.rollRad += (0 - flight.rollRad) * damp;
    flight.pitchRad += (0 - flight.pitchRad) * damp;
    return { speedMs, groundHeight: Math.max(0.0, sampleTerrainHeight(flight.worldX, flight.worldZ, flight.biomeId)) };
  }

  const biomeId = flight.biomeId || 'alpine';
  // Generous lookahead so the Tomcat flies sweeping panoramic arcs instead of hectic slalom
  const lookAheadDist = Math.max(420.0, Math.min(1450.0, speedMs * 2.15));

  if (flight.autopilot) {
    const targetX = flight.worldX + lookAheadDist;
    const targetZ = corridorCenterZ(targetX);
    const desiredHeading = Math.atan2(targetZ - flight.worldZ, lookAheadDist);

    const clampedDesired = Math.max(-0.68, Math.min(0.68, desiredHeading));
    const headingErr = clampedDesired - flight.heading;
    const maxTurnRate = 0.26; // Calm, wide-radius fighter cruise turns (rad/s)
    const turnRate = Math.max(-maxTurnRate, Math.min(maxTurnRate, headingErr * 0.85));
    flight.heading += turnRate * dt;

    // Dignified, smooth banking into sweeping turns (max ~20 deg)
    const desiredRoll = Math.max(-0.35, Math.min(0.35, turnRate * 1.25));
    flight.rollRad += (desiredRoll - flight.rollRad) * Math.min(1, dt * 2.2);
  } else {
    flight.rollRad += (0 - flight.rollRad) * Math.min(1, dt * 2.4);
  }

  // Advance floating-origin world coordinates
  const vx = Math.cos(flight.heading) * speedMs;
  const vz = Math.sin(flight.heading) * speedMs;
  flight.worldX += vx * dt;
  flight.worldZ += vz * dt;

  // Multi-point terrain clearance lookahead so jet NEVER clips peaks or water
  const hNow = sampleTerrainHeight(flight.worldX, flight.worldZ, biomeId);
  const hNear = sampleTerrainHeight(
    flight.worldX + Math.cos(flight.heading) * lookAheadDist * 0.35,
    flight.worldZ + Math.sin(flight.heading) * lookAheadDist * 0.35,
    biomeId
  );
  const hMid = sampleTerrainHeight(
    flight.worldX + Math.cos(flight.heading) * lookAheadDist * 0.70,
    flight.worldZ + Math.sin(flight.heading) * lookAheadDist * 0.70,
    biomeId
  );
  const hFar = sampleTerrainHeight(
    flight.worldX + Math.cos(flight.heading) * lookAheadDist,
    flight.worldZ + Math.sin(flight.heading) * lookAheadDist,
    biomeId
  );

  const maxGroundAhead = Math.max(0.0, hNow, hNear, hMid, hFar);
  const minClearance = 55.0;
  const desiredAlt = flight.autopilot
    ? Math.max(flight.targetAltitude, maxGroundAhead + minClearance)
    : Math.max(flight.targetAltitude, Math.max(0.0, hNow) + 35.0);

  const prevAlt = flight.altitude;
  const climbBlend = Math.min(1, dt * (desiredAlt > flight.altitude ? 1.85 : 1.05));
  flight.altitude += (desiredAlt - flight.altitude) * climbBlend;

  // Hard safety floor
  const absoluteFloor = Math.max(25.0, hNow + 28.0);
  if (flight.altitude < absoluteFloor) {
    flight.altitude = absoluteFloor;
  }

  // Gentle, realistic pitch response
  const climbRate = (flight.altitude - prevAlt) / Math.max(0.001, dt);
  const desiredPitch = Math.max(-0.16, Math.min(0.18, Math.atan2(climbRate, Math.max(90.0, speedMs)) * 1.15));
  flight.pitchRad += (desiredPitch - flight.pitchRad) * Math.min(1, dt * 2.6);

  return {
    speedMs,
    groundHeight: Math.max(0.0, hNow)
  };
}
