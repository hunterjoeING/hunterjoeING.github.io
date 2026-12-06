// Grumman F-14D Super Tomcat – Endless Floating-Origin 3D World
// Static Recyclable World-Space Terrain Chunks (9x9, Zero Vertex Swimming),
// High-Altitude GLSL Biome/Strata/Cloud-Shadow/Two-Stage-Fog Shaders,
// Depth-Aware Fjord Water, Summit-Level Cloud Layer & Wingtip Contrails (60 FPS).

import * as THREE from 'three';
import { computeWingKinematics } from './f14-specs.js';
import {
  BIOME_PRESETS,
  CHUNK_CONFIG,
  getBiomePreset,
  sampleTerrainHeight
} from './f14-terrain-math.js';

// =========================================================================
// SHARED GLSL NOISE, SKY, CLOUD SHADOWS & TWO-STAGE ATMOSPHERIC FOG
// =========================================================================
const GLSL_ATMOSPHERE_COMMON = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyGlow;
uniform vec3 uValleyFogColor;
uniform float uValleyFogDensity;
uniform float uValleyFogHeight;
uniform vec3 uHazeColor;
uniform float uFogStart;
uniform float uFogEnd;
uniform float uCloudShadowStrength;
uniform float uTime;

float hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash2(i);
  float b = hash2(i + vec2(1.0, 0.0));
  float c = hash2(i + vec2(0.0, 1.0));
  float d = hash2(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm3(vec2 p) {
  float val = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    val += amp * noise2D(p);
    p = rot * p * 2.02 + vec2(13.7, -7.3);
    amp *= 0.48;
  }
  return val;
}

// Smooth drifting world-space cloud shadow coverage [0..1]
float evalCloudShadow(vec2 worldXZ, float t) {
  vec2 drift = vec2(t * 14.0, t * 5.5);
  vec2 uv = (worldXZ + drift) * 0.00027;
  float n1 = noise2D(uv);
  float n2 = noise2D(uv * 2.15 + vec2(9.2, -4.7));
  float cov = n1 * 0.68 + n2 * 0.32;
  return smoothstep(0.50, 0.78, cov);
}

vec3 evalSkyColor(vec3 dir) {
  vec3 d = normalize(dir);
  float elev = clamp(d.y, -0.08, 1.0);
  float horizonT = pow(1.0 - max(elev, 0.0), 3.1);
  vec3 col = mix(uSkyZenith, uSkyHorizon, horizonT);

  float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
  float mieGlow = pow(sunDot, 5.0) * 0.42 + pow(sunDot, 36.0) * 0.62;
  col += uSkyGlow * mieGlow * (0.45 + 0.55 * horizonT);
  return col;
}

// Two-stage atmospheric fog:
// Stage 1: Bright misty valley fog pooling in fjord basins & low hollows
// Stage 2: Bluish aerial-perspective haze blending seamlessly into horizon sky
vec3 applyTwoStageFog(vec3 color, float dist, float worldY, vec3 viewDir) {
  float sunAmt = max(dot(viewDir, normalize(uSunDir)), 0.0);

  // Stage 1: Low-altitude valley mist
  float heightFactor = exp(-max(0.0, worldY) / max(30.0, uValleyFogHeight));
  float valleyMist = (1.0 - exp(-dist * uValleyFogDensity)) * heightFactor * 0.72;
  vec3 mistCol = mix(uValleyFogColor, uSkyGlow, pow(sunAmt, 4.0) * 0.35);
  vec3 col = mix(color, mistCol, clamp(valleyMist, 0.0, 0.76));

  // Stage 2: Far bluish atmospheric haze -> full horizon fade before outer chunk edge
  float farHaze = smoothstep(uFogStart * 0.45, uFogEnd, dist);
  float horizonLock = smoothstep(uFogStart, uFogEnd, dist);
  vec3 horizonSky = evalSkyColor(vec3(viewDir.x, max(0.012, viewDir.y), viewDir.z));
  vec3 aerialCol = mix(uHazeColor, horizonSky, 0.35 + 0.65 * horizonLock);
  aerialCol = mix(aerialCol, uSkyGlow, pow(sunAmt, 5.0) * 0.25 * (1.0 - horizonLock * 0.5));

  float hazeMix = clamp(max(farHaze * 0.62, horizonLock), 0.0, 1.0);
  return mix(col, aerialCol, hazeMix);
}
`;

// Exact mirror of f14-terrain-math.js sampleTerrainHeight for pixel-accurate water depth & shoreline foam
const GLSL_WATER_DEPTH_FUNC = /* glsl */ `
uniform float uHeightScale;
uniform float uCorridorWidthScale;
uniform float uTerraceStrength;
uniform float uIslandStrength;

float ridged3(vec2 p) {
  float sum = 0.0;
  float amp = 0.56;
  float weight = 1.0;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    float raw = noise2D(p) * 2.0 - 1.0;
    float n = max(0.0, 1.0 - sqrt(raw * raw + 0.018));
    n = n * n * weight;
    weight = clamp(n * 1.45, 0.22, 1.0);
    sum += n * amp;
    p = rot * p * 2.04 + vec2(19.3, 11.1);
    amp *= 0.46;
  }
  return sum;
}

float corridorCenterZ(float x) {
  return 1450.0 * sin(x * 0.000145)
       +  620.0 * sin(x * 0.00033 + 1.25)
       +  240.0 * cos(x * 0.00068 - 0.55);
}

float corridorHalfWidth(float x) {
  float base = 580.0 + 210.0 * sin(x * 0.00026 + 0.7) + 115.0 * cos(x * 0.00058 - 0.4);
  return base * uCorridorWidthScale;
}

float sampleTerrainHeight(vec2 xz) {
  vec2 w = xz * 0.00022;
  float warpX = (fbm3(w + vec2(3.1, 1.7)) - 0.5) * 1.25;
  float warpZ = (fbm3(w + vec2(-4.3, 6.2)) - 0.5) * 1.25;

  float massifEnv = smoothstep(0.18, 0.82, fbm3(w * 0.72 + vec2(warpX, warpZ) * 0.25));
  float ridges = ridged3(w * 1.45 + vec2(warpX, warpZ) * 0.45);
  float ridgeLift = pow(max(0.0, ridges), 1.32);
  float foothills = fbm3(w * 1.05 + vec2(-warpZ, warpX) * 0.28);

  float rawH = (
    ridgeLift * (480.0 + 540.0 * massifEnv) +
    foothills * (185.0 + 140.0 * massifEnv) -
    55.0
  ) * uHeightScale;

  if (uTerraceStrength > 0.001 && rawH > 18.0) {
    float stepH = 64.0;
    float t = rawH / stepH;
    float ft = floor(t);
    float fr = fract(t);
    float terraced = (ft + smoothstep(0.20, 0.80, fr)) * stepH;
    rawH = mix(rawH, terraced, uTerraceStrength);
  }

  float centerZ = corridorCenterZ(xz.x);
  float halfW = corridorHalfWidth(xz.x);
  float coastWarp = (fbm3(xz * 0.00032 + vec2(1.9, -3.4)) - 0.5) * 440.0;
  float rawDist = abs(xz.y - centerZ);
  float dist = max(0.0, rawDist + coastWarp * smoothstep(halfW * 0.18, halfW * 0.65, rawDist));

  float wallMask = smoothstep(halfW * 0.44, halfW * 1.65, dist);
  float rangeBoost = smoothstep(halfW * 0.78, halfW * 1.75, dist)
                   * (1.0 - smoothstep(halfW * 2.8, halfW * 5.8, dist));

  float fjordFloor = -30.0;
  float h = fjordFloor + (rawH + rangeBoost * 210.0 * uHeightScale - fjordFloor) * wallMask;

  if (uIslandStrength > 0.01 && rawDist > halfW * 0.22 && rawDist < halfW * 0.82) {
    float islandNoise = noise2D(xz * 0.00078 + vec2(5.4, -2.9));
    float islandShape = smoothstep(0.57, 0.84, islandNoise);
    float basinBand = smoothstep(halfW * 0.22, halfW * 0.40, rawDist)
                    * (1.0 - smoothstep(halfW * 0.62, halfW * 0.82, rawDist));
    h += islandShape * basinBand * 135.0 * uIslandStrength * uHeightScale;
  }
  return h;
}
`;

// =========================================================================
// 1. STATIC CHUNK SHARED INDEX BUFFER (Top Grid + 4-Edge Skirts)
// =========================================================================
function buildSharedChunkIndices(N) {
  const row = N + 1;
  const topVertCount = row * row;
  // Top grid triangles (N*N*2) + 4 skirt strips (4*N*2)
  const indices = new Uint16Array((N * N + 4 * N) * 6);
  let ptr = 0;

  // Top terrain surface (CCW winding -> +Y upward normal)
  for (let iz = 0; iz < N; iz++) {
    for (let ix = 0; ix < N; ix++) {
      const a = iz * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices[ptr++] = a;
      indices[ptr++] = c;
      indices[ptr++] = b;
      indices[ptr++] = b;
      indices[ptr++] = c;
      indices[ptr++] = d;
    }
  }

  // Skirt 0: North edge (iz = 0, ix = 0..N)
  const skirtN = topVertCount;
  for (let ix = 0; ix < N; ix++) {
    const a = ix;
    const b = ix + 1;
    const sa = skirtN + ix;
    const sb = skirtN + ix + 1;
    indices[ptr++] = a;
    indices[ptr++] = b;
    indices[ptr++] = sa;
    indices[ptr++] = b;
    indices[ptr++] = sb;
    indices[ptr++] = sa;
  }

  // Skirt 1: South edge (iz = N, ix = 0..N)
  const skirtS = skirtN + row;
  const southRow = N * row;
  for (let ix = 0; ix < N; ix++) {
    const a = southRow + ix;
    const b = a + 1;
    const sa = skirtS + ix;
    const sb = skirtS + ix + 1;
    indices[ptr++] = a;
    indices[ptr++] = sa;
    indices[ptr++] = b;
    indices[ptr++] = b;
    indices[ptr++] = sa;
    indices[ptr++] = sb;
  }

  // Skirt 2: West edge (ix = 0, iz = 0..N)
  const skirtW = skirtS + row;
  for (let iz = 0; iz < N; iz++) {
    const a = iz * row;
    const b = (iz + 1) * row;
    const sa = skirtW + iz;
    const sb = skirtW + iz + 1;
    indices[ptr++] = a;
    indices[ptr++] = sa;
    indices[ptr++] = b;
    indices[ptr++] = b;
    indices[ptr++] = sa;
    indices[ptr++] = sb;
  }

  // Skirt 3: East edge (ix = N, iz = 0..N)
  const skirtE = skirtW + row;
  for (let iz = 0; iz < N; iz++) {
    const a = iz * row + N;
    const b = (iz + 1) * row + N;
    const sa = skirtE + iz;
    const sb = skirtE + iz + 1;
    indices[ptr++] = a;
    indices[ptr++] = b;
    indices[ptr++] = sa;
    indices[ptr++] = b;
    indices[ptr++] = sb;
    indices[ptr++] = sa;
  }

  return new THREE.BufferAttribute(indices, 1);
}

// =========================================================================
// 2. STATIC TERRAIN CHUNK SHADERS (Zero Vertex Noise, Rich Fragment Splat)
// =========================================================================
const TERRAIN_VERT = /* glsl */ `
attribute vec2 aWorldXZ;

varying vec2 vWorldXZ;
varying float vWorldY;
varying vec3 vWorldNormal;
varying vec3 vSceneNormal;
varying vec3 vViewVec;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 worldScenePos = modelMatrix * vec4(position, 1.0);

  vWorldXZ = aWorldXZ;
  vWorldY = position.y;
  vWorldNormal = normalize(normal);
  vSceneNormal = normalize(mat3(modelMatrix) * normal);
  vViewVec = worldScenePos.xyz - cameraPosition;

  gl_Position = projectionMatrix * mvPos;
}
`;

const TERRAIN_FRAG = /* glsl */ `
${GLSL_ATMOSPHERE_COMMON}

uniform vec3 uWorldSunDir;
uniform float uSnowLine;
uniform float uForestLine;
uniform vec3 uColShore;
uniform vec3 uColMeadow;
uniform vec3 uColForest;
uniform vec3 uColRock;
uniform vec3 uColRockAccent;
uniform vec3 uColSnow;

varying vec2 vWorldXZ;
varying float vWorldY;
varying vec3 vWorldNormal;
varying vec3 vSceneNormal;
varying vec3 vViewVec;

void main() {
  vec3 N = normalize(vSceneNormal);
  vec3 WN = normalize(vWorldNormal);
  float fragDist = length(vViewVec);
  vec3 viewDir = vViewVec / max(0.001, fragDist);
  vec3 L = normalize(uSunDir);

  // Distance-attenuated micro-detail (crisp up close, zero aliasing/shimmer at high altitude & horizon)
  float microFade = 1.0 - smoothstep(450.0, 4800.0, fragDist);
  float micro1 = noise2D(vWorldXZ * 0.045);
  float micro2 = noise2D(vWorldXZ * 0.16 + vec2(17.3, -9.1));
  float microDetail = (micro1 * 0.65 + micro2 * 0.35) - 0.5;

  // Geological strata & subtle normal perturbation
  float strataNoise = fbm3(vWorldXZ * 0.0018);
  float strataWave = sin(vWorldY * 0.15 + strataNoise * 10.5 + micro1 * 2.4);
  vec3 detailN = normalize(N + vec3(microDetail * 0.18, strataWave * 0.055, (micro2 - 0.5) * 0.18) * microFade);

  float slope = 1.0 - clamp(WN.y, 0.0, 1.0);
  float detailSlope = 1.0 - clamp(detailN.y, 0.0, 1.0);
  float effSlope = mix(slope, detailSlope, 0.45 * microFade);
  float h = vWorldY;

  // 1. Stratified Granite / Sandstone Rock on Steep Flanks & High Massifs
  float strataBand = 0.5 + 0.5 * strataWave;
  float strataFine = 0.5 + 0.5 * sin(vWorldY * 0.42 + strataNoise * 18.0);
  vec3 rockCol = mix(uColRock, uColRockAccent, strataBand * 0.56 + strataFine * 0.18 + micro1 * 0.14);
  rockCol *= 0.88 + 0.24 * microDetail * microFade;

  // 2. Dark Conifer Forest on Lower-to-Mid Slopes
  float vegNoise = fbm3(vWorldXZ * 0.0024);
  float canopyGrain = (noise2D(vWorldXZ * 0.11) - 0.5) * 0.18 * microFade;
  vec3 forestCol = uColForest * (0.86 + 0.34 * vegNoise + canopyGrain);

  // 3. Alpine Meadows & Tundra Benches (above/mixed with forest on gentler terrain)
  vec3 meadowCol = uColMeadow * (0.84 + 0.32 * vegNoise + 0.16 * microDetail * microFade);
  float meadowElev = smoothstep(uForestLine - 75.0, uForestLine + 45.0, h + (vegNoise - 0.5) * 55.0);
  vec3 vegCol = mix(forestCol, meadowCol, clamp(meadowElev * 0.85 + smoothstep(0.55, 0.82, vegNoise) * 0.35, 0.0, 1.0));

  float vegMask = smoothstep(10.0, 34.0, h)
                * (1.0 - smoothstep(uForestLine + 25.0, uForestLine + 145.0, h + (vegNoise - 0.5) * 70.0))
                * (1.0 - smoothstep(0.16, 0.40, effSlope));

  vec3 albedo = mix(rockCol, vegCol, vegMask);

  // 4. Snowfields Driven by Altitude, Slope AND Sun Aspect (shaded slopes hold snow lower!)
  float sunFacing = clamp(dot(WN, normalize(uWorldSunDir)), -1.0, 1.0);
  float aspectShift = (0.32 - sunFacing) * 75.0; // Shaded/lee slopes carry snow ~75 m lower
  float snowNoise = (vegNoise - 0.5) * 85.0 + microDetail * 22.0 * microFade;
  float snowMask = smoothstep(uSnowLine - 55.0, uSnowLine + 70.0, h + aspectShift + snowNoise)
                 * (1.0 - smoothstep(0.32, 0.56, effSlope));
  albedo = mix(albedo, uColSnow, snowMask);

  // 5. Wet Shoreline / Scree & Shingle Strip near Sea Level
  float shoreMask = 1.0 - smoothstep(1.5, 16.0 + micro1 * 7.0, h);
  albedo = mix(albedo, uColShore, shoreMask * 0.86);

  // Lighting: Direct Sun + Drifting Cloud Shadows + Sky Hemisphere + Valley AO
  float ndl = max(dot(detailN, L), 0.0);
  float cloudShadow = evalCloudShadow(vWorldXZ, uTime) * uCloudShadowStrength;
  float sunVis = 1.0 - cloudShadow;
  float skyFill = 0.5 + 0.5 * detailN.y;
  float valleyAO = clamp(0.46 + 0.54 * smoothstep(-10.0, 260.0, h), 0.46, 1.0);

  vec3 directLight = uSunColor * (ndl * 1.58 * sunVis);
  vec3 ambientLight = mix(uSkyZenith * 0.68, uSkyHorizon * 0.34, 0.32) * (0.44 + 0.56 * skyFill);
  vec3 lit = albedo * (directLight + ambientLight * 1.06) * valleyAO;

  // Subtle specular sheen on wet shoreline & sunlit alpine snow
  vec3 H = normalize(L - viewDir);
  float specPow = mix(22.0, 64.0, shoreMask);
  float specAmt = (shoreMask * 0.34 + snowMask * 0.16) * pow(max(dot(detailN, H), 0.0), specPow);
  lit += uSunColor * specAmt * ndl * sunVis;

  // Two-stage atmospheric fog (valley mist + far bluish haze -> full horizon fade)
  vec3 finalCol = applyTwoStageFog(lit, fragDist, h, viewDir);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

// =========================================================================
// 3. DEPTH-AWARE FJORD WATER SHADERS (Fresnel + Calm Sun Glint + Foam)
// =========================================================================
const WATER_VERT = /* glsl */ `
uniform vec2 uWorldOrigin;
varying vec2 vWorldXZ;
varying vec3 vViewVec;

void main() {
  vec4 worldScenePos = modelMatrix * vec4(position, 1.0);
  vWorldXZ = position.xz + uWorldOrigin;
  vViewVec = worldScenePos.xyz - cameraPosition;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const WATER_FRAG = /* glsl */ `
${GLSL_ATMOSPHERE_COMMON}
${GLSL_WATER_DEPTH_FUNC}

uniform vec3 uWaterDeep;
uniform vec3 uWaterShallow;
uniform vec3 uWaterFoam;

varying vec2 vWorldXZ;
varying vec3 vViewVec;

void main() {
  float fragDist = length(vViewVec);
  vec3 viewDir = vViewVec / max(0.001, fragDist);
  vec3 L = normalize(uSunDir);

  // Calm, wide-scale world-space water ripples (smoothly distance-faded -> zero moire)
  float rippleFade = 1.0 - smoothstep(350.0, 5600.0, fragDist);
  vec2 p1 = vWorldXZ * 0.028 + vec2(uTime * 0.32, uTime * 0.16);
  vec2 p2 = vWorldXZ * 0.072 - vec2(uTime * 0.24, -uTime * 0.28);
  vec2 p3 = vWorldXZ * 0.17 + vec2(-uTime * 0.36, uTime * 0.26);

  float w1 = noise2D(p1) - 0.5;
  float w2 = noise2D(p2) - 0.5;
  float w3 = noise2D(p3) - 0.5;

  float nx = (w1 * 0.58 + w2 * 0.30 + w3 * 0.12) * 0.14 * rippleFade;
  float nz = (noise2D(p1 + 7.1) - 0.5) * 0.10 * rippleFade + (w2 - w3) * 0.06 * rippleFade;
  vec3 N = normalize(vec3(nx, 1.0, nz));

  // Exact water depth from mirrored terrain function
  float terrainH = sampleTerrainHeight(vWorldXZ);
  float waterDepth = max(0.0, -terrainH);
  float shallowT = exp(-waterDepth * 0.075);

  // Physical Fresnel sky reflection
  float ndv = max(dot(N, -viewDir), 0.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 4.5);

  vec3 reflDir = reflect(viewDir, N);
  reflDir.y = max(0.02, reflDir.y);
  vec3 skyRefl = evalSkyColor(reflDir);

  // Drifting cloud shadows subtly darken water & calm sun glint
  float cloudShadow = evalCloudShadow(vWorldXZ, uTime) * uCloudShadowStrength;
  float sunVis = 1.0 - cloudShadow * 0.85;

  vec3 baseWater = mix(uWaterDeep, uWaterShallow, shallowT * 0.82) * (0.78 + 0.22 * sunVis);
  vec3 col = mix(baseWater, skyRefl, clamp(fresnel * 0.86, 0.08, 0.88));

  // Calm dual-lobe golden sun highlights (broad sheen + crisp glints)
  vec3 H = normalize(L - viewDir);
  float ndh = max(dot(N, H), 0.0);
  float specTight = pow(ndh, 240.0) * 1.9;
  float specBroad = pow(ndh, 34.0) * 0.28;
  col += uSunColor * (specTight + specBroad) * sunVis;

  // Subtle animated shoreline foam hugging fjord coasts & islands
  float foamNoise = noise2D(vWorldXZ * 0.095 + vec2(uTime * 0.22, -uTime * 0.18));
  float shoreWave = 0.5 + 0.5 * sin(waterDepth * 0.95 - uTime * 1.8 + foamNoise * 4.5);
  float foamBand = (1.0 - smoothstep(0.0, 12.5, waterDepth)) * (0.38 + 0.62 * shoreWave * foamNoise);
  float surfEdge = 1.0 - smoothstep(0.0, 3.2, waterDepth);
  float foamDistFade = 1.0 - smoothstep(2200.0, 6800.0, fragDist);
  float foamAmt = clamp((foamBand * 0.68 + surfEdge * 0.62) * foamDistFade, 0.0, 0.82);
  col = mix(col, uWaterFoam * (0.76 + 0.24 * max(L.y, 0.2)) * (0.72 + 0.28 * sunVis), foamAmt);

  // Two-stage atmospheric fog at sea level (y = 0)
  vec3 finalCol = applyTwoStageFog(col, fragDist, 0.0, viewDir);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

// =========================================================================
// 4. ATMOSPHERIC SKY DOME SHADER (Rayleigh + Mie Glow + Crisp Sun Disc)
// =========================================================================
const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(mat3(modelMatrix) * position);
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyGlow;
uniform vec3 uSunColor;
uniform float uTime;

varying vec3 vDir;

float hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec3 d = normalize(vDir);
  vec3 L = normalize(uSunDir);

  float elev = clamp(d.y, -0.15, 1.0);
  float horizonT = pow(1.0 - max(elev, 0.0), 3.1);
  vec3 col = mix(uSkyZenith, uSkyHorizon, horizonT);

  if (d.y < 0.0) {
    col = mix(uSkyHorizon, uSkyHorizon * 0.68, smoothstep(0.0, -0.18, d.y));
  }

  // Mie scattering halo & crisp solar disc
  float sunDot = max(dot(d, L), 0.0);
  float wideGlow = pow(sunDot, 5.0) * 0.42;
  float tightHalo = pow(sunDot, 42.0) * 0.72;
  float sunDisc = smoothstep(0.9991, 0.9997, sunDot) * 1.45;
  col += uSkyGlow * (wideGlow + tightHalo) + uSunColor * sunDisc;

  // Faint high-altitude cirrus wisps
  if (d.y > 0.03) {
    vec2 skyUV = d.xz / (d.y + 0.18) * 1.35 + vec2(uTime * 0.003, 0.0);
    float cirrus = noise2D(skyUV * 2.2) * 0.6 + noise2D(skyUV * 5.4) * 0.4;
    float cirrusMask = smoothstep(0.62, 0.86, cirrus) * smoothstep(0.03, 0.25, d.y) * (1.0 - smoothstep(0.55, 0.92, d.y));
    vec3 cirrusCol = mix(uSkyHorizon, uSkyGlow, 0.55 + 0.45 * pow(sunDot, 3.0));
    col = mix(col, cirrusCol, cirrusMask * 0.22);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

// =========================================================================
// 5. SUMMIT-LEVEL PROCEDURAL CLOUD LAYER (Partially Below Flight Altitude)
// =========================================================================
const CLOUD_VERT = /* glsl */ `
attribute vec4 aCloudOffset; // xyz = base torus offset, w = scale
attribute float aCloudSeed;

uniform vec2 uWorldOrigin;
uniform float uJetAltitude;
uniform float uWrapSize;
uniform float uTime;

varying vec2 vUv;
varying float vSeed;
varying float vDist;
varying float vWorldY;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vSeed = aCloudSeed;

  // Gentle wind drift matching terrain cloud shadows + endless torus wrap
  vec2 drift = vec2(-uTime * 14.0, -uTime * 5.5);
  float halfWrap = uWrapSize * 0.5;
  vec2 relXZ = mod(aCloudOffset.xz + drift - uWorldOrigin + halfWrap, uWrapSize) - halfWrap;
  float localY = aCloudOffset.y - uJetAltitude;

  vec3 centerLocal = vec3(relXZ.x, localY, relXZ.y);
  vec4 centerWorld = modelMatrix * vec4(centerLocal, 1.0);

  // Camera-facing billboard in world space
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float sc = aCloudOffset.w;
  vec3 billboardPos = centerWorld.xyz
    + camRight * position.x * sc * 1.95
    + camUp * position.y * sc * 0.72;

  vec3 toCloud = centerWorld.xyz - cameraPosition;
  vDist = length(toCloud);
  vViewDir = normalize(toCloud);
  vWorldY = aCloudOffset.y;

  gl_Position = projectionMatrix * viewMatrix * vec4(billboardPos, 1.0);
}
`;

const CLOUD_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uCloudLit;
uniform vec3 uCloudShadow;
uniform vec3 uHazeColor;
uniform vec3 uSkyGlow;
uniform float uCloudOpacity;
uniform float uWrapSize;

varying vec2 vUv;
varying float vSeed;
varying float vDist;
varying float vWorldY;
varying vec3 vViewDir;

float hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p * vec2(0.92, 1.18));
  if (r > 1.0) discard;

  // Soft multi-lobe alpine cumulus silhouette
  vec2 np = vUv * 3.2 + vec2(vSeed * 17.3, vSeed * 9.1);
  float n = noise2D(np) * 0.62 + noise2D(np * 2.15 + 4.2) * 0.38;
  float shape = smoothstep(0.98, 0.24, r + (0.5 - n) * 0.42);
  if (shape < 0.01) discard;

  // Top-lit & warm sun silver-lining shading
  float sunAlign = max(dot(vViewDir, normalize(uSunDir)), 0.0);
  float topLit = smoothstep(-0.62, 0.62, p.y + (n - 0.5) * 0.35);
  vec3 col = mix(uCloudShadow, uCloudLit, topLit);
  col += uSkyGlow * pow(sunAlign, 4.0) * (0.26 + 0.34 * (1.0 - shape));

  // Smooth distance fade at wrap boundary & generous near-camera fade (never veils camera!)
  float halfWrap = uWrapSize * 0.5;
  float farFade = 1.0 - smoothstep(halfWrap * 0.45, halfWrap * 0.90, vDist);
  float nearFade = smoothstep(420.0, 950.0, vDist);
  float fogMix = smoothstep(2200.0, halfWrap * 0.92, vDist);
  col = mix(col, uHazeColor, fogMix * 0.55);

  float alpha = shape * uCloudOpacity * farFade * nearFade;
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

// =========================================================================
// 6. WINGTIP CONTRAIL / VAPOR RIBBON BUILDER
// =========================================================================
function createContrailRibbon(segments = 44) {
  const vertCount = segments * 2;
  const positions = new Float32Array(vertCount * 3);
  const alphas = new Float32Array(vertCount);
  const indices = [];

  for (let i = 0; i < segments - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
  geo.setIndex(indices);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(-40, 0, 0), 160);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(0xf8fafc) },
      uIntensity: { value: 0.34 }
    },
    vertexShader: /* glsl */ `
      attribute float aAlpha;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying float vAlpha;
      void main() {
        float a = vAlpha * uIntensity;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;

  const points = Array.from({ length: segments }, () => new THREE.Vector3(0, 0, 0));
  let initialized = false;

  return {
    mesh,
    mat,
    segments,
    points,
    positions,
    alphas,
    geo,
    reset(origin) {
      for (let i = 0; i < segments; i++) {
        points[i].copy(origin);
      }
      initialized = true;
    },
    update(tipWorldPos, advectX, dt, intensity) {
      if (!initialized) {
        this.reset(tipWorldPos);
      }
      mat.uniforms.uIntensity.value = intensity;
      mesh.visible = intensity > 0.015;
      if (!mesh.visible) return;

      for (let i = segments - 1; i > 0; i--) {
        points[i].copy(points[i - 1]);
        points[i].x -= advectX * dt;
      }
      points[0].copy(tipWorldPos);

      for (let i = 0; i < segments; i++) {
        const t = i / (segments - 1);
        const halfW = 0.045 + t * 0.42;
        const fade = Math.pow(1.0 - t, 1.55) * Math.min(1.0, i * 0.45);
        const p = points[i];
        const base = i * 6;
        positions[base + 0] = p.x;
        positions[base + 1] = p.y;
        positions[base + 2] = p.z - halfW;
        positions[base + 3] = p.x;
        positions[base + 4] = p.y;
        positions[base + 5] = p.z + halfW;
        alphas[i * 2] = fade;
        alphas[i * 2 + 1] = fade;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
    }
  };
}

// =========================================================================
// MAIN WORLD FACTORY
// =========================================================================
export function createF14World(scene, aircraftRoot) {
  const worldRoot = new THREE.Group();
  worldRoot.name = 'f14EndlessWorld';
  scene.add(worldRoot);

  let currentBiome = getBiomePreset('alpine');
  const baseSunDir = new THREE.Vector3(...currentBiome.sunDir).normalize();
  const upAxis = new THREE.Vector3(0, 1, 0);

  const sharedUniforms = {
    uSunDir: { value: baseSunDir.clone() },
    uWorldSunDir: { value: baseSunDir.clone() },
    uSunColor: { value: new THREE.Vector3(...currentBiome.sunColor) },
    uSkyZenith: { value: new THREE.Vector3(...currentBiome.skyZenith) },
    uSkyHorizon: { value: new THREE.Vector3(...currentBiome.skyHorizon) },
    uSkyGlow: { value: new THREE.Vector3(...currentBiome.skyGlow) },
    uValleyFogColor: { value: new THREE.Vector3(...currentBiome.valleyFogColor) },
    uValleyFogDensity: { value: currentBiome.valleyFogDensity },
    uValleyFogHeight: { value: currentBiome.valleyFogHeight },
    uHazeColor: { value: new THREE.Vector3(...currentBiome.hazeColor) },
    uFogStart: { value: currentBiome.fogStart },
    uFogEnd: { value: currentBiome.fogEnd },
    uCloudShadowStrength: { value: currentBiome.cloudShadowStrength },
    uHeightScale: { value: currentBiome.heightScale },
    uCorridorWidthScale: { value: currentBiome.corridorWidthScale },
    uTerraceStrength: { value: currentBiome.terraceStrength },
    uIslandStrength: { value: currentBiome.islandStrength },
    uSnowLine: { value: currentBiome.snowLine },
    uForestLine: { value: currentBiome.forestLine },
    uColShore: { value: new THREE.Vector3(...currentBiome.colShore) },
    uColMeadow: { value: new THREE.Vector3(...currentBiome.colMeadow) },
    uColForest: { value: new THREE.Vector3(...currentBiome.colForest) },
    uColRock: { value: new THREE.Vector3(...currentBiome.colRock) },
    uColRockAccent: { value: new THREE.Vector3(...currentBiome.colRockAccent) },
    uColSnow: { value: new THREE.Vector3(...currentBiome.colSnow) },
    uWaterDeep: { value: new THREE.Vector3(...currentBiome.waterDeep) },
    uWaterShallow: { value: new THREE.Vector3(...currentBiome.waterShallow) },
    uWaterFoam: { value: new THREE.Vector3(...currentBiome.waterFoam) },
    uCloudLit: { value: new THREE.Vector3(...currentBiome.cloudLit) },
    uCloudShadow: { value: new THREE.Vector3(...currentBiome.cloudShadow) },
    uCloudOpacity: { value: currentBiome.cloudOpacity },
    uTime: { value: 0 },
    uWorldOrigin: { value: new THREE.Vector2(0, 0) },
    uJetAltitude: { value: 380.0 }
  };

  // -------------------------------------------------------------------------
  // A. Atmospheric Sky Dome
  // -------------------------------------------------------------------------
  const skyGeo = new THREE.SphereGeometry(18200, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uSunDir: sharedUniforms.uSunDir,
      uSkyZenith: sharedUniforms.uSkyZenith,
      uSkyHorizon: sharedUniforms.uSkyHorizon,
      uSkyGlow: sharedUniforms.uSkyGlow,
      uSunColor: sharedUniforms.uSunColor,
      uTime: sharedUniforms.uTime
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -10;
  worldRoot.add(skyMesh);

  // -------------------------------------------------------------------------
  // B. Static Recyclable World-Space Terrain Chunks (9x9 Grid, Zero Wobble)
  // -------------------------------------------------------------------------
  const { gridCount, chunkSize, segments, skirtDepth, maxBuildsPerFrame } = CHUNK_CONFIG;
  const gridRadius = Math.floor(gridCount / 2); // 4 -> [-4..+4]
  const totalChunks = gridCount * gridCount;    // 81 static chunks
  const row = segments + 1;                     // 49
  const topVertCount = row * row;               // 2401
  const totalVerts = topVertCount + 4 * row;    // 2597 (top + 4 edge skirts)
  const step = chunkSize / segments;            // ~58.333 m

  const sharedIndexAttr = buildSharedChunkIndices(segments);
  const terrainMat = new THREE.ShaderMaterial({
    uniforms: { ...sharedUniforms },
    vertexShader: TERRAIN_VERT,
    fragmentShader: TERRAIN_FRAG
  });

  // Reusable halo height scratch buffer ((segments + 3) x (segments + 3)) -> zero GC per chunk build!
  const haloStride = segments + 3;
  const haloHeights = new Float32Array(haloStride * haloStride);

  const chunkGroup = new THREE.Group();
  chunkGroup.name = 'f14StaticTerrainChunks';
  worldRoot.add(chunkGroup);

  const chunkPool = [];
  const freePool = [];
  const activeChunks = new Map(); // key "cx,cz" -> chunk
  const pendingQueue = [];        // { cx, cz, key, distSq }
  const pendingKeys = new Set();

  for (let i = 0; i < totalChunks; i++) {
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const worldXZ = new Float32Array(totalVerts * 2);

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    const normAttr = new THREE.BufferAttribute(normals, 3);
    const xzAttr = new THREE.BufferAttribute(worldXZ, 2);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('normal', normAttr);
    geo.setAttribute('aWorldXZ', xzAttr);
    geo.setIndex(sharedIndexAttr);
    // Generous static bounding sphere covering chunkSize + peaks
    geo.boundingSphere = new THREE.Sphere(
      new THREE.Vector3(chunkSize * 0.5, 350, chunkSize * 0.5),
      chunkSize * 0.85 + 900
    );

    const mesh = new THREE.Mesh(geo, terrainMat);
    mesh.visible = false;
    chunkGroup.add(mesh);

    const chunk = {
      mesh,
      geo,
      positions,
      normals,
      worldXZ,
      posAttr,
      normAttr,
      xzAttr,
      cx: 0,
      cz: 0,
      originX: 0,
      originZ: 0,
      key: null,
      biomeId: null
    };
    chunkPool.push(chunk);
    freePool.push(chunk);
  }

  function populateChunkGeometry(chunk, cx, cz, biomeId) {
    const baseGridX = cx * segments;
    const baseGridZ = cz * segments;
    const originX = cx * chunkSize;
    const originZ = cz * chunkSize;

    // 1. Sample 1-cell halo so border normals match adjacent chunks bit-for-bit
    for (let hz = 0; hz < haloStride; hz++) {
      const gz = baseGridZ + (hz - 1);
      const wz = gz * step;
      const rowOff = hz * haloStride;
      for (let hx = 0; hx < haloStride; hx++) {
        const gx = baseGridX + (hx - 1);
        const wx = gx * step;
        haloHeights[rowOff + hx] = sampleTerrainHeight(wx, wz, biomeId);
      }
    }

    const pos = chunk.positions;
    const norm = chunk.normals;
    const xz = chunk.worldXZ;
    const twoStep = 2.0 * step;

    // 2. Write top surface vertices (exact shared world coordinates at chunk borders!)
    for (let iz = 0; iz <= segments; iz++) {
      const hz = iz + 1;
      const lz = iz * step;
      const wz = (baseGridZ + iz) * step;
      for (let ix = 0; ix <= segments; ix++) {
        const hx = ix + 1;
        const lx = ix * step;
        const wx = (baseGridX + ix) * step;

        const h = haloHeights[hz * haloStride + hx];
        const hL = haloHeights[hz * haloStride + (hx - 1)];
        const hR = haloHeights[hz * haloStride + (hx + 1)];
        const hD = haloHeights[(hz - 1) * haloStride + hx];
        const hU = haloHeights[(hz + 1) * haloStride + hx];

        const nx = hL - hR;
        const ny = twoStep;
        const nz = hD - hU;
        const invLen = 1.0 / Math.hypot(nx, ny, nz);

        const vIdx = iz * row + ix;
        const p3 = vIdx * 3;
        const p2 = vIdx * 2;

        pos[p3 + 0] = lx;
        pos[p3 + 1] = h;
        pos[p3 + 2] = lz;

        norm[p3 + 0] = nx * invLen;
        norm[p3 + 1] = ny * invLen;
        norm[p3 + 2] = nz * invLen;

        xz[p2 + 0] = wx;
        xz[p2 + 1] = wz;
      }
    }

    // 3. Write 4-edge skirts (copies exact border normal & worldXZ, drops Y by skirtDepth)
    function writeSkirtVertex(dstIdx, srcIdx) {
      const d3 = dstIdx * 3;
      const s3 = srcIdx * 3;
      const d2 = dstIdx * 2;
      const s2 = srcIdx * 2;
      pos[d3 + 0] = pos[s3 + 0];
      pos[d3 + 1] = pos[s3 + 1] - skirtDepth;
      pos[d3 + 2] = pos[s3 + 2];
      norm[d3 + 0] = norm[s3 + 0];
      norm[d3 + 1] = norm[s3 + 1];
      norm[d3 + 2] = norm[s3 + 2];
      xz[d2 + 0] = xz[s2 + 0];
      xz[d2 + 1] = xz[s2 + 1];
    }

    const skirtN = topVertCount;
    const skirtS = skirtN + row;
    const skirtW = skirtS + row;
    const skirtE = skirtW + row;
    for (let i = 0; i <= segments; i++) {
      writeSkirtVertex(skirtN + i, i);                   // iz = 0, ix = i
      writeSkirtVertex(skirtS + i, segments * row + i);  // iz = N, ix = i
      writeSkirtVertex(skirtW + i, i * row);             // ix = 0, iz = i
      writeSkirtVertex(skirtE + i, i * row + segments);  // ix = N, iz = i
    }

    chunk.posAttr.needsUpdate = true;
    chunk.normAttr.needsUpdate = true;
    chunk.xzAttr.needsUpdate = true;

    chunk.cx = cx;
    chunk.cz = cz;
    chunk.originX = originX;
    chunk.originZ = originZ;
    chunk.key = `${cx},${cz}`;
    chunk.biomeId = biomeId;
    chunk.mesh.visible = true;
  }

  let lastCenterCX = null;
  let lastCenterCZ = null;
  let forceRebuildAll = true;

  function syncChunkWindow(wx, wz, alt, syncImmediate = false) {
    const centerCX = Math.floor(wx / chunkSize);
    const centerCZ = Math.floor(wz / chunkSize);

    if (forceRebuildAll || centerCX !== lastCenterCX || centerCZ !== lastCenterCZ) {
      if (forceRebuildAll) {
        // Release all chunks back to freePool when switching biome or initializing
        for (const chunk of activeChunks.values()) {
          chunk.mesh.visible = false;
          chunk.key = null;
          freePool.push(chunk);
        }
        activeChunks.clear();
        pendingQueue.length = 0;
        pendingKeys.clear();
        forceRebuildAll = false;
      } else {
        // Recycle any active chunk outside the 9x9 window around (centerCX, centerCZ)
        for (const [key, chunk] of activeChunks.entries()) {
          if (
            Math.abs(chunk.cx - centerCX) > gridRadius ||
            Math.abs(chunk.cz - centerCZ) > gridRadius
          ) {
            activeChunks.delete(key);
            chunk.mesh.visible = false;
            chunk.key = null;
            freePool.push(chunk);
          }
        }
        // Drop stale pending entries that fell outside the new window
        if (pendingQueue.length > 0) {
          for (let i = pendingQueue.length - 1; i >= 0; i--) {
            const item = pendingQueue[i];
            if (
              Math.abs(item.cx - centerCX) > gridRadius ||
              Math.abs(item.cz - centerCZ) > gridRadius
            ) {
              pendingKeys.delete(item.key);
              pendingQueue.splice(i, 1);
            }
          }
        }
      }

      // Enqueue any missing chunks inside [-gridRadius .. +gridRadius]
      for (let dz = -gridRadius; dz <= gridRadius; dz++) {
        for (let dx = -gridRadius; dx <= gridRadius; dx++) {
          const cx = centerCX + dx;
          const cz = centerCZ + dz;
          const key = `${cx},${cz}`;
          if (!activeChunks.has(key) && !pendingKeys.has(key)) {
            pendingKeys.add(key);
            pendingQueue.push({ cx, cz, key, distSq: dx * dx + dz * dz });
          }
        }
      }

      // Build closest chunks first (outer ring chunks spawn completely hidden in horizon fog)
      pendingQueue.sort((a, b) => a.distSq - b.distSq);
      lastCenterCX = centerCX;
      lastCenterCZ = centerCZ;
    }

    // Staggered per-frame chunk generation (or synchronous on init / biome change)
    const budget = syncImmediate ? pendingQueue.length : maxBuildsPerFrame;
    let built = 0;
    while (built < budget && pendingQueue.length > 0 && freePool.length > 0) {
      const next = pendingQueue.shift();
      pendingKeys.delete(next.key);
      if (activeChunks.has(next.key)) continue;

      const chunk = freePool.pop();
      populateChunkGeometry(chunk, next.cx, next.cz, currentBiome.id);
      activeChunks.set(next.key, chunk);
      built++;
    }

    // Pure floating-origin translation on static chunks (ZERO vertex modification!)
    for (const chunk of activeChunks.values()) {
      chunk.mesh.position.set(chunk.originX - wx, -alt, chunk.originZ - wz);
    }
  }

  // -------------------------------------------------------------------------
  // C. Depth-Aware Animated Water Plane at Sea Level (y = 0)
  // -------------------------------------------------------------------------
  const waterGeo = new THREE.PlaneGeometry(26000, 26000, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.ShaderMaterial({
    polygonOffset: true,
    polygonOffsetFactor: 1.0,
    polygonOffsetUnits: 2.0,
    uniforms: { ...sharedUniforms },
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.frustumCulled = false;
  worldRoot.add(waterMesh);

  // -------------------------------------------------------------------------
  // D. Summit-Level Procedural Cloud Layer (Partially Below Flight Altitude!)
  // -------------------------------------------------------------------------
  const CLOUD_WRAP = 10000.0;
  const CLUSTER_COUNT = 44;
  const PUFFS_PER_CLUSTER = 6;
  const TOTAL_CLOUDS = CLUSTER_COUNT * PUFFS_PER_CLUSTER;

  const baseQuad = new THREE.PlaneGeometry(1, 1);
  const cloudGeo = new THREE.InstancedBufferGeometry();
  cloudGeo.index = baseQuad.index;
  cloudGeo.attributes.position = baseQuad.attributes.position;
  cloudGeo.attributes.uv = baseQuad.attributes.uv;

  const cloudOffsets = new Float32Array(TOTAL_CLOUDS * 4);
  const cloudSeeds = new Float32Array(TOTAL_CLOUDS);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let cIdx = 0;
  for (let c = 0; c < CLUSTER_COUNT; c++) {
    const cx = (rand() - 0.5) * CLOUD_WRAP;
    const cz = (rand() - 0.5) * CLOUD_WRAP;
    // Summit-level clouds (220 m - 500 m): scattered below & around the 380 m cruise altitude
    const cy = 220 + rand() * 280;
    const clusterRadius = 150 + rand() * 190;
    for (let p = 0; p < PUFFS_PER_CLUSTER; p++) {
      const ang = rand() * Math.PI * 2;
      const rad = Math.sqrt(rand()) * clusterRadius;
      cloudOffsets[cIdx * 4 + 0] = cx + Math.cos(ang) * rad;
      cloudOffsets[cIdx * 4 + 1] = cy + (rand() - 0.5) * 38;
      cloudOffsets[cIdx * 4 + 2] = cz + Math.sin(ang) * rad;
      cloudOffsets[cIdx * 4 + 3] = 120 + rand() * 115;
      cloudSeeds[cIdx] = rand();
      cIdx++;
    }
  }

  cloudGeo.setAttribute('aCloudOffset', new THREE.InstancedBufferAttribute(cloudOffsets, 4));
  cloudGeo.setAttribute('aCloudSeed', new THREE.InstancedBufferAttribute(cloudSeeds, 1));
  cloudGeo.instanceCount = TOTAL_CLOUDS;

  const cloudMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uSunDir: sharedUniforms.uSunDir,
      uCloudLit: sharedUniforms.uCloudLit,
      uCloudShadow: sharedUniforms.uCloudShadow,
      uHazeColor: sharedUniforms.uHazeColor,
      uSkyGlow: sharedUniforms.uSkyGlow,
      uCloudOpacity: sharedUniforms.uCloudOpacity,
      uWorldOrigin: sharedUniforms.uWorldOrigin,
      uJetAltitude: sharedUniforms.uJetAltitude,
      uTime: sharedUniforms.uTime,
      uWrapSize: { value: CLOUD_WRAP }
    },
    vertexShader: CLOUD_VERT,
    fragmentShader: CLOUD_FRAG
  });

  const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
  cloudMesh.frustumCulled = false;
  cloudMesh.renderOrder = 2;
  worldRoot.add(cloudMesh);

  // -------------------------------------------------------------------------
  // E. Dynamic Wingtip Contrails (Tracking Live Swept Wingtips!)
  // -------------------------------------------------------------------------
  const contrailLeft = createContrailRibbon(44);
  const contrailRight = createContrailRibbon(44);
  scene.add(contrailLeft.mesh, contrailRight.mesh);

  const tipLocalL = new THREE.Vector3();
  const tipLocalR = new THREE.Vector3();
  const tipWorldL = new THREE.Vector3();
  const tipWorldR = new THREE.Vector3();

  // -------------------------------------------------------------------------
  // BIOME SWITCHING
  // -------------------------------------------------------------------------
  function setBiome(biomeId) {
    const nextBiome = getBiomePreset(biomeId);
    const biomeChanged = nextBiome.id !== currentBiome.id;
    currentBiome = nextBiome;
    baseSunDir.set(...currentBiome.sunDir).normalize();
    sharedUniforms.uSunDir.value.copy(baseSunDir);
    sharedUniforms.uWorldSunDir.value.copy(baseSunDir);
    sharedUniforms.uSunColor.value.set(...currentBiome.sunColor);
    sharedUniforms.uSkyZenith.value.set(...currentBiome.skyZenith);
    sharedUniforms.uSkyHorizon.value.set(...currentBiome.skyHorizon);
    sharedUniforms.uSkyGlow.value.set(...currentBiome.skyGlow);
    sharedUniforms.uValleyFogColor.value.set(...currentBiome.valleyFogColor);
    sharedUniforms.uValleyFogDensity.value = currentBiome.valleyFogDensity;
    sharedUniforms.uValleyFogHeight.value = currentBiome.valleyFogHeight;
    sharedUniforms.uHazeColor.value.set(...currentBiome.hazeColor);
    sharedUniforms.uFogStart.value = currentBiome.fogStart;
    sharedUniforms.uFogEnd.value = currentBiome.fogEnd;
    sharedUniforms.uCloudShadowStrength.value = currentBiome.cloudShadowStrength;
    sharedUniforms.uHeightScale.value = currentBiome.heightScale;
    sharedUniforms.uCorridorWidthScale.value = currentBiome.corridorWidthScale;
    sharedUniforms.uTerraceStrength.value = currentBiome.terraceStrength;
    sharedUniforms.uIslandStrength.value = currentBiome.islandStrength;
    sharedUniforms.uSnowLine.value = currentBiome.snowLine;
    sharedUniforms.uForestLine.value = currentBiome.forestLine;
    sharedUniforms.uColShore.value.set(...currentBiome.colShore);
    sharedUniforms.uColMeadow.value.set(...currentBiome.colMeadow);
    sharedUniforms.uColForest.value.set(...currentBiome.colForest);
    sharedUniforms.uColRock.value.set(...currentBiome.colRock);
    sharedUniforms.uColRockAccent.value.set(...currentBiome.colRockAccent);
    sharedUniforms.uColSnow.value.set(...currentBiome.colSnow);
    sharedUniforms.uWaterDeep.value.set(...currentBiome.waterDeep);
    sharedUniforms.uWaterShallow.value.set(...currentBiome.waterShallow);
    sharedUniforms.uWaterFoam.value.set(...currentBiome.waterFoam);
    sharedUniforms.uCloudLit.value.set(...currentBiome.cloudLit);
    sharedUniforms.uCloudShadow.value.set(...currentBiome.cloudShadow);
    sharedUniforms.uCloudOpacity.value = currentBiome.cloudOpacity;

    if (biomeChanged || activeChunks.size === 0) {
      forceRebuildAll = true;
      const wx = sharedUniforms.uWorldOrigin.value.x;
      const wz = sharedUniforms.uWorldOrigin.value.y;
      const alt = sharedUniforms.uJetAltitude.value;
      syncChunkWindow(wx, wz, alt, true);
    }
    return currentBiome;
  }

  // -------------------------------------------------------------------------
  // PER-FRAME FLOATING-ORIGIN UPDATE
  // -------------------------------------------------------------------------
  function update(telemetry, flightState, dt, simTime) {
    const wx = flightState.worldX;
    const wz = flightState.worldZ;
    const alt = flightState.altitude;

    sharedUniforms.uTime.value = simTime;
    sharedUniforms.uWorldOrigin.value.set(wx, wz);
    sharedUniforms.uJetAltitude.value = alt;

    // Rotate endless world around Y by flight heading so F-14 nose (+X) tracks smoothly
    worldRoot.rotation.y = flightState.heading;
    sharedUniforms.uSunDir.value.copy(baseSunDir).applyAxisAngle(upAxis, flightState.heading);

    // Sync static world-space chunks (synchronous on first frame, staggered 2/frame during flight)
    syncChunkWindow(wx, wz, alt, activeChunks.size === 0);

    // Water stays at exact sea level y = 0 in world coordinates
    waterMesh.position.set(0, -alt, 0);

    // Update dynamic wingtip contrails locked to live swept wingtips
    const sweepDeg = telemetry.sweepDeg;
    const wingL = computeWingKinematics(-1, sweepDeg);
    const wingR = computeWingKinematics(+1, sweepDeg);
    const tipSpan = 7.05;
    const sweepRad = (sweepDeg * Math.PI) / 180;
    const dxTip = -Math.sin(sweepRad) * tipSpan;
    const dzTip = Math.cos(sweepRad) * tipSpan;

    tipLocalL.set(wingL.pivot[0] + dxTip, wingL.pivot[1] - 0.05, wingL.pivot[2] - dzTip);
    tipLocalR.set(wingR.pivot[0] + dxTip, wingR.pivot[1] - 0.05, wingR.pivot[2] + dzTip);

    aircraftRoot.updateMatrixWorld();
    tipWorldL.copy(tipLocalL).applyMatrix4(aircraftRoot.matrixWorld);
    tipWorldR.copy(tipLocalR).applyMatrix4(aircraftRoot.matrixWorld);

    const speedMs = Math.max(0, telemetry.mach * 310.0);
    const speedFactor = Math.max(0, Math.min(1, (telemetry.mach - 0.22) / 1.15));
    const bankBoost = Math.min(0.42, Math.abs(flightState.rollRad) * 0.85);
    const contrailIntensity = telemetry.mach < 0.15 ? 0 : (0.14 + 0.24 * speedFactor + bankBoost);

    if (dt > 0) {
      contrailLeft.update(tipWorldL, Math.max(35, speedMs * 0.42), dt, contrailIntensity);
      contrailRight.update(tipWorldR, Math.max(35, speedMs * 0.42), dt, contrailIntensity);
    }
  }

  return {
    group: worldRoot,
    setBiome,
    getBiome: () => currentBiome,
    getSunDirScene: () => sharedUniforms.uSunDir.value,
    getChunkStats: () => ({
      gridCount,
      chunkSize,
      segments,
      activeCount: activeChunks.size,
      pendingCount: pendingQueue.length,
      freeCount: freePool.length
    }),
    update,
    BIOME_PRESETS
  };
}
