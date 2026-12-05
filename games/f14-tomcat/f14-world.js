// Grumman F-14D Super Tomcat – Endless Floating-Origin 3D World
// 7-Level GPU Geometry Clipmap Terrain, Animated Fjord Water, Atmospheric Sky Dome,
// Instanced Procedural Clouds & Dynamic Wingtip Contrails (60 FPS WebGL2/GLSL).

import * as THREE from 'three';
import { computeWingKinematics } from './f14-specs.js';
import { BIOME_PRESETS, getBiomePreset } from './f14-terrain-math.js';

// =========================================================================
// SHARED GLSL NOISE, TOPOGRAPHY & HEIGHT-FOG (Mirrors f14-terrain-math.js)
// =========================================================================
const GLSL_TERRAIN_COMMON = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uFogHeightFalloff;
uniform float uHeightScale;
uniform float uCorridorWidthScale;
uniform float uTerraceStrength;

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

float fbm4(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    val += amp * noise2D(p);
    p = rot * p * 2.02 + vec2(13.7, -7.3);
    amp *= 0.5;
  }
  return val;
}

float ridged4(vec2 p) {
  float sum = 0.0;
  float amp = 0.54;
  float weight = 1.0;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise2D(p) * 2.0 - 1.0);
    n = n * n * weight;
    weight = clamp(n * 1.65, 0.15, 1.0);
    sum += n * amp;
    p = rot * p * 2.07 + vec2(19.3, 11.1);
    amp *= 0.48;
  }
  return sum;
}

float corridorCenterZ(float x) {
  return 480.0 * sin(x * 0.00042)
       + 210.0 * sin(x * 0.00105 + 1.35)
       +  85.0 * cos(x * 0.00205 - 0.65);
}

float corridorHalfWidth(float x) {
  float base = 185.0 + 58.0 * sin(x * 0.00073 + 0.8) + 28.0 * cos(x * 0.0016 - 0.4);
  return base * uCorridorWidthScale;
}

float sampleTerrainHeight(vec2 xz) {
  vec2 w = xz * 0.00055;
  float warpX = (fbm4(w + vec2(3.1, 1.7)) - 0.5) * 1.15;
  float warpZ = (fbm4(w + vec2(-4.3, 6.2)) - 0.5) * 1.15;

  float ridges = ridged4(w * 1.35 + vec2(warpX, warpZ) * 0.45);
  float baseFbm = fbm4(w * 0.85 + vec2(-warpZ, warpX) * 0.3);
  float crags = ridged4(xz * 0.0024) * 42.0;

  float rawH = (ridges * ridges * 760.0 + baseFbm * 210.0 + crags - 38.0) * uHeightScale;

  if (uTerraceStrength > 0.001 && rawH > 12.0) {
    float stepH = 46.0;
    float t = rawH / stepH;
    float ft = floor(t);
    float fr = fract(t);
    float terraced = (ft + smoothstep(0.18, 0.82, fr)) * stepH;
    rawH = mix(rawH, terraced, uTerraceStrength);
  }

  float centerZ = corridorCenterZ(xz.x);
  float halfW = corridorHalfWidth(xz.x);
  float dist = abs(xz.y - centerZ);

  float wallMask = smoothstep(halfW * 0.46, halfW * 1.95, dist);
  float shoulderBoost = smoothstep(halfW * 0.72, halfW * 1.45, dist)
                      * (1.0 - smoothstep(halfW * 2.1, halfW * 4.5, dist));

  float fjordFloor = -24.0;
  float h = fjordFloor + (rawH + shoulderBoost * 155.0 * uHeightScale - fjordFloor) * wallMask;

  if (dist > halfW * 0.35 && dist < halfW * 0.75) {
    float shoreRough = (noise2D(xz * 0.008) - 0.5) * 14.0;
    h += shoreRough * smoothstep(halfW * 0.35, halfW * 0.68, dist);
  }
  return h;
}

vec3 evalSkyColor(vec3 dir) {
  vec3 d = normalize(dir);
  float elev = clamp(d.y, -0.08, 1.0);
  float horizonT = pow(1.0 - max(elev, 0.0), 3.2);
  vec3 col = mix(uSkyZenith, uSkyHorizon, horizonT);

  float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
  float mieGlow = pow(sunDot, 5.0) * 0.45 + pow(sunDot, 36.0) * 0.65;
  col += uSkyGlow * mieGlow * (0.45 + 0.55 * horizonT);
  return col;
}

vec3 applyAtmosphericFog(vec3 color, float dist, float worldY, vec3 viewDir) {
  float heightAtten = exp(-max(0.0, worldY) * uFogHeightFalloff);
  float valleyFog = 1.0 - exp(-dist * uFogDensity * (0.38 + 0.92 * heightAtten));
  float horizonFade = smoothstep(4200.0, 11400.0, dist);
  float fogAmt = clamp(max(valleyFog, horizonFade), 0.0, 1.0);

  float sunAmt = max(dot(viewDir, normalize(uSunDir)), 0.0);
  vec3 scatterCol = mix(uFogColor, uSkyGlow, pow(sunAmt, 4.0) * 0.55);
  vec3 horizonCol = evalSkyColor(vec3(viewDir.x, max(0.015, viewDir.y), viewDir.z));
  vec3 targetFog = mix(scatterCol, horizonCol, horizonFade * 0.85);
  return mix(color, targetFog, fogAmt);
}
`;

// =========================================================================
// 1. CLIPMAP GEOMETRY BUILDER (Center Tile + Hollow Concentric LOD Rings)
// =========================================================================
function buildClipmapRingGeometry(gridN, cellSize, isHollow) {
  const half = gridN / 2;
  // Shrink inner cutout by 2 cells so snapped child ring ALWAYS overlaps parent ring (zero gaps!)
  const innerHalf = Math.max(0, gridN / 4 - 2);
  const positions = [];
  const uvs = [];
  const indices = [];

  const vertMap = new Int32Array((gridN + 1) * (gridN + 1)).fill(-1);
  let nextIdx = 0;

  function getOrAddVertex(ix, iz) {
    const key = iz * (gridN + 1) + ix;
    if (vertMap[key] !== -1) return vertMap[key];
    const x = (ix - half) * cellSize;
    const z = (iz - half) * cellSize;
    positions.push(x, 0, z);
    uvs.push(ix / gridN, iz / gridN);
    vertMap[key] = nextIdx;
    return nextIdx++;
  }

  for (let iz = 0; iz < gridN; iz++) {
    for (let ix = 0; ix < gridN; ix++) {
      if (
        isHollow &&
        ix >= half - innerHalf &&
        ix < half + innerHalf &&
        iz >= half - innerHalf &&
        iz < half + innerHalf
      ) {
        continue;
      }
      const a = getOrAddVertex(ix, iz);
      const b = getOrAddVertex(ix + 1, iz);
      const c = getOrAddVertex(ix, iz + 1);
      const d = getOrAddVertex(ix + 1, iz + 1);
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  // Generous bounding sphere so frustum culling never clips displaced peaks
  const maxR = half * cellSize * 1.55 + 1400;
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 300, 0), maxR);
  return geo;
}

// =========================================================================
// 2. TERRAIN CLIPMAP SHADERS (GPU Vertex Displacement + Slope/Height Splat)
// =========================================================================
const TERRAIN_VERT = /* glsl */ `
${GLSL_TERRAIN_COMMON}

uniform vec2 uRingWorldOffset;
uniform float uCellSize;
uniform float uRingHalfExtent;
uniform float uIsOuterRing;

varying vec2 vWorldXZ;
varying float vWorldY;
varying vec3 vNormal;
varying vec3 vViewVec;
varying float vDist;

void main() {
  vec2 localXZ = position.xz;

  // Smoothly morph odd vertices near outer ring border onto coarser neighbor grid to eliminate T-junction cracks
  float edgeDist = max(abs(localXZ.x), abs(localXZ.y)) / max(1.0, uRingHalfExtent);
  float morph = smoothstep(0.76, 0.99, edgeDist) * uIsOuterRing;
  vec2 coarseXZ = floor(localXZ / (uCellSize * 2.0) + 0.5) * (uCellSize * 2.0);
  vec2 morphedLocalXZ = mix(localXZ, coarseXZ, morph);

  vec2 worldXZ = morphedLocalXZ + uRingWorldOffset;
  float h = sampleTerrainHeight(worldXZ);

  // Finite-difference terrain normal in world space
  float eps = max(3.2, uCellSize * 0.65);
  float hL = sampleTerrainHeight(worldXZ - vec2(eps, 0.0));
  float hR = sampleTerrainHeight(worldXZ + vec2(eps, 0.0));
  float hD = sampleTerrainHeight(worldXZ - vec2(0.0, eps));
  float hU = sampleTerrainHeight(worldXZ + vec2(0.0, eps));
  vec3 worldNorm = normalize(vec3(hL - hR, 2.0 * eps, hD - hU));

  vec3 displaced = vec3(morphedLocalXZ.x, h, morphedLocalXZ.y);
  vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
  vec4 worldScenePos = modelMatrix * vec4(displaced, 1.0);

  vWorldXZ = worldXZ;
  vWorldY = h;
  vNormal = normalize(mat3(modelMatrix) * worldNorm);
  vViewVec = worldScenePos.xyz - cameraPosition;
  vDist = length(vViewVec);

  gl_Position = projectionMatrix * mvPos;
}
`;

const TERRAIN_FRAG = /* glsl */ `
${GLSL_TERRAIN_COMMON}

uniform float uSnowLine;
uniform float uForestLine;
uniform vec3 uColShore;
uniform vec3 uColGrass;
uniform vec3 uColForest;
uniform vec3 uColRock;
uniform vec3 uColRockAccent;
uniform vec3 uColSnow;

varying vec2 vWorldXZ;
varying float vWorldY;
varying vec3 vNormal;
varying vec3 vViewVec;
varying float vDist;

void main() {
  vec3 N = normalize(vNormal);
  float fragDist = length(vViewVec);
  vec3 viewDir = vViewVec / max(0.001, fragDist);
  vec3 L = normalize(uSunDir);

  // Distance-faded procedural micro-detail noise so terrain stays razor-sharp in low-level flight
  float microFade = 1.0 - smoothstep(180.0, 2200.0, fragDist);
  float micro1 = noise2D(vWorldXZ * 0.095);
  float micro2 = noise2D(vWorldXZ * 0.32 + vec2(17.3, -9.1));
  float microDetail = (micro1 * 0.65 + micro2 * 0.35) - 0.5;

  // Perturb normal slightly with micro-detail & geological strata
  float strataWave = sin(vWorldY * 0.24 + micro1 * 4.5 + fbm4(vWorldXZ * 0.004) * 9.0);
  vec3 detailN = normalize(N + vec3(microDetail * 0.24, strataWave * 0.08, (micro2 - 0.5) * 0.24) * microFade);

  float slope = 1.0 - clamp(detailN.y, 0.0, 1.0);
  float h = vWorldY;

  // 1. Stratified Granite / Sandstone Rock Base
  float strataBand = 0.5 + 0.5 * strataWave;
  vec3 rockCol = mix(uColRock, uColRockAccent, strataBand * 0.58 + micro1 * 0.25);
  rockCol *= 0.84 + 0.32 * microDetail * microFade;

  // 2. Valley Forest & Alpine Meadows (flat/moderate slopes below forest line)
  float vegNoise = fbm4(vWorldXZ * 0.0065);
  vec3 vegCol = mix(uColForest, uColGrass, smoothstep(0.30, 0.72, vegNoise + microDetail * 0.25));
  float vegMask = smoothstep(4.0, 24.0, h)
                * (1.0 - smoothstep(uForestLine - 40.0, uForestLine + 70.0, h + (vegNoise - 0.5) * 60.0))
                * (1.0 - smoothstep(0.18, 0.46, slope));

  vec3 albedo = mix(rockCol, vegCol, vegMask);

  // 3. Sunlit Snowfields on High Peaks & Ridges
  float snowNoise = (vegNoise - 0.5) * 70.0 + microDetail * 24.0;
  float snowMask = smoothstep(uSnowLine - 35.0, uSnowLine + 50.0, h + snowNoise)
                 * (1.0 - smoothstep(0.36, 0.64, slope));
  albedo = mix(albedo, uColSnow, snowMask);

  // 4. Wet Shoreline / Rocky Coastal Strip near y = 0
  float shoreMask = 1.0 - smoothstep(1.5, 13.0 + micro1 * 6.0, h);
  albedo = mix(albedo, uColShore, shoreMask * 0.84);

  // Lighting: Golden-Hour Direct Sun + Cool Sky Hemisphere + Valley AO + Wet/Snow Specular
  float ndl = max(dot(detailN, L), 0.0);
  float skyFill = 0.5 + 0.5 * detailN.y;
  float valleyAO = clamp(0.40 + 0.60 * smoothstep(-10.0, 190.0, h), 0.40, 1.0);

  vec3 directLight = uSunColor * (ndl * 1.65);
  vec3 ambientLight = mix(uSkyZenith * 0.65, uSkyHorizon * 0.32, 0.30) * (0.42 + 0.58 * skyFill);
  vec3 lit = albedo * (directLight + ambientLight * 1.05) * valleyAO;

  // Specular highlight on wet coastal rock & crisp sunlit snow
  vec3 H = normalize(L - viewDir);
  float specPow = mix(18.0, 72.0, shoreMask);
  float specAmt = (shoreMask * 0.42 + snowMask * 0.20) * pow(max(dot(detailN, H), 0.0), specPow);
  lit += uSunColor * specAmt * ndl;

  // Height-dependent atmospheric distance fog (seamlessly blends into sky horizon)
  vec3 finalCol = applyAtmosphericFog(lit, fragDist, h, viewDir);

  gl_FragColor = vec4(finalCol, 1.0);
}
`;

// =========================================================================
// 3. ANIMATED FJORD WATER SHADERS (Fresnel + Sun Sparkle + Shoreline Foam)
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
${GLSL_TERRAIN_COMMON}

uniform float uTime;
uniform vec3 uWaterDeep;
uniform vec3 uWaterShallow;
uniform vec3 uWaterFoam;

varying vec2 vWorldXZ;
varying vec3 vViewVec;

void main() {
  float fragDist = length(vViewVec);
  vec3 viewDir = vViewVec / max(0.001, fragDist);
  vec3 L = normalize(uSunDir);

  // Multi-directional world-space animated ripples (distance-faded to avoid moire)
  float rippleFade = 1.0 - smoothstep(220.0, 4800.0, fragDist);
  vec2 p1 = vWorldXZ * 0.065 + vec2(uTime * 0.48, uTime * 0.22);
  vec2 p2 = vWorldXZ * 0.155 - vec2(uTime * 0.34, -uTime * 0.38);
  vec2 p3 = vWorldXZ * 0.36 + vec2(-uTime * 0.58, uTime * 0.46);

  float w1 = noise2D(p1) - 0.5;
  float w2 = noise2D(p2) - 0.5;
  float w3 = noise2D(p3) - 0.5;

  float nx = (w1 * 0.55 + w2 * 0.30 + w3 * 0.15) * 0.22 * rippleFade;
  float nz = (noise2D(p1 + 7.1) - 0.5) * 0.14 * rippleFade + (w2 - w3) * 0.08 * rippleFade;
  vec3 N = normalize(vec3(nx, 1.0, nz));

  // Sample exact terrain depth underneath for shallow turquoise tint + coastal foam/gischt
  float terrainH = sampleTerrainHeight(vWorldXZ);
  float waterDepth = max(0.0, -terrainH);
  float shallowT = exp(-waterDepth * 0.095);

  // Fresnel sky reflection
  float ndv = max(dot(N, -viewDir), 0.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 4.2);

  vec3 reflDir = reflect(viewDir, N);
  reflDir.y = max(0.02, reflDir.y);
  vec3 skyRefl = evalSkyColor(reflDir);

  vec3 baseWater = mix(uWaterDeep, uWaterShallow, shallowT * 0.80);
  vec3 col = mix(baseWater, skyRefl, clamp(fresnel * 0.86, 0.08, 0.88));

  // Dual-lobe sun specular sparkle across ripples
  vec3 H = normalize(L - viewDir);
  float ndh = max(dot(N, H), 0.0);
  float specTight = pow(ndh, 360.0) * 3.2;
  float specBroad = pow(ndh, 42.0) * 0.36;
  col += uSunColor * (specTight + specBroad);

  // Animated shoreline foam / gischt hugging fjord cliffs & islets
  float foamNoise = noise2D(vWorldXZ * 0.18 + vec2(uTime * 0.35, -uTime * 0.25));
  float shoreWave = 0.5 + 0.5 * sin(waterDepth * 1.15 - uTime * 2.4 + foamNoise * 5.0);
  float foamBand = (1.0 - smoothstep(0.0, 10.5, waterDepth)) * (0.45 + 0.55 * shoreWave * foamNoise);
  float surfEdge = 1.0 - smoothstep(0.0, 2.6, waterDepth);
  float foamAmt = clamp((foamBand * 0.82 + surfEdge * 0.72) * (1.0 - smoothstep(1400.0, 5200.0, fragDist)), 0.0, 0.92);
  col = mix(col, uWaterFoam * (0.76 + 0.24 * max(L.y, 0.2)), foamAmt);

  // Atmospheric height-fog at sea level (y = 0)
  vec3 finalCol = applyAtmosphericFog(col, fragDist, 0.0, viewDir);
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
  float horizonT = pow(1.0 - max(elev, 0.0), 3.0);
  vec3 col = mix(uSkyZenith, uSkyHorizon, horizonT);

  // Subtle below-horizon mist band
  if (d.y < 0.0) {
    col = mix(uSkyHorizon, uSkyHorizon * 0.65, smoothstep(0.0, -0.18, d.y));
  }

  // Mie scattering halo & crisp solar disc
  float sunDot = max(dot(d, L), 0.0);
  float wideGlow = pow(sunDot, 5.0) * 0.42;
  float tightHalo = pow(sunDot, 42.0) * 0.72;
  float sunDisc = smoothstep(0.9991, 0.9997, sunDot) * 1.45;
  col += uSkyGlow * (wideGlow + tightHalo) + uSunColor * sunDisc;

  // Faint high-altitude cirrus wisps
  if (d.y > 0.03) {
    vec2 skyUV = d.xz / (d.y + 0.18) * 1.35 + vec2(uTime * 0.004, 0.0);
    float cirrus = noise2D(skyUV * 2.2) * 0.6 + noise2D(skyUV * 5.4) * 0.4;
    float cirrusMask = smoothstep(0.62, 0.86, cirrus) * smoothstep(0.03, 0.25, d.y) * (1.0 - smoothstep(0.55, 0.92, d.y));
    vec3 cirrusCol = mix(uSkyHorizon, uSkyGlow, 0.55 + 0.45 * pow(sunDot, 3.0));
    col = mix(col, cirrusCol, cirrusMask * 0.24);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

// =========================================================================
// 5. INSTANCED PROCEDURAL CLOUD BILLBOARD SHADERS (Soft-Fade, Zero Pop-in)
// =========================================================================
const CLOUD_VERT = /* glsl */ `
attribute vec4 aCloudOffset; // xyz = base torus offset, w = scale
attribute float aCloudSeed;

uniform vec2 uWorldOrigin;
uniform float uJetAltitude;
uniform float uWrapSize;

varying vec2 vUv;
varying float vSeed;
varying float vDist;
varying float vWorldY;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vSeed = aCloudSeed;

  // Endless world-space torus wrapping around the jet so clouds stream smoothly past
  float halfWrap = uWrapSize * 0.5;
  vec2 relXZ = mod(aCloudOffset.xz - uWorldOrigin + halfWrap, uWrapSize) - halfWrap;
  float localY = aCloudOffset.y - uJetAltitude;

  vec3 centerLocal = vec3(relXZ.x, localY, relXZ.y);
  vec4 centerWorld = modelMatrix * vec4(centerLocal, 1.0);

  // Camera-facing billboard in world space
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float sc = aCloudOffset.w;
  vec3 billboardPos = centerWorld.xyz
    + camRight * position.x * sc * 1.65
    + camUp * position.y * sc * 0.82;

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
uniform vec3 uFogColor;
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
  float r = length(p * vec2(0.95, 1.15));
  if (r > 1.0) discard;

  // Soft multi-lobe cumulus puff silhouette
  vec2 np = vUv * 3.4 + vec2(vSeed * 17.3, vSeed * 9.1);
  float n = noise2D(np) * 0.62 + noise2D(np * 2.15 + 4.2) * 0.38;
  float shape = smoothstep(0.98, 0.22, r + (0.5 - n) * 0.42);
  if (shape < 0.01) discard;

  // Soft top-lit & sun silver-lining shading
  float sunAlign = max(dot(vViewDir, normalize(uSunDir)), 0.0);
  float topLit = smoothstep(-0.65, 0.65, p.y + (n - 0.5) * 0.35);
  vec3 col = mix(uCloudShadow, uCloudLit, topLit);
  col += uSkyGlow * pow(sunAlign, 4.0) * (0.28 + 0.35 * (1.0 - shape));

  // Smooth distance fade at wrap boundary & near-camera depth fade (zero popping)
  float halfWrap = uWrapSize * 0.5;
  float farFade = 1.0 - smoothstep(halfWrap * 0.45, halfWrap * 0.92, vDist);
  float nearFade = smoothstep(42.0, 155.0, vDist);
  float fogMix = smoothstep(900.0, halfWrap * 0.95, vDist);
  col = mix(col, uFogColor, fogMix * 0.55);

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
      uIntensity: { value: 0.38 }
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

      // Shift trail points backward along -X with subtle turbulent expansion
      for (let i = segments - 1; i > 0; i--) {
        points[i].copy(points[i - 1]);
        points[i].x -= advectX * dt;
      }
      points[0].copy(tipWorldPos);

      // Build ribbon quad strip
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

  // Shared uniform factory (cloned per ring so each ring has its own snapped offset)
  const sharedUniforms = {
    uSunDir: { value: new THREE.Vector3(...currentBiome.sunDir).normalize() },
    uSunColor: { value: new THREE.Vector3(...currentBiome.sunColor) },
    uSkyZenith: { value: new THREE.Vector3(...currentBiome.skyZenith) },
    uSkyHorizon: { value: new THREE.Vector3(...currentBiome.skyHorizon) },
    uSkyGlow: { value: new THREE.Vector3(...currentBiome.skyGlow) },
    uFogColor: { value: new THREE.Vector3(...currentBiome.fogColor) },
    uFogDensity: { value: currentBiome.fogDensity },
    uFogHeightFalloff: { value: currentBiome.fogHeightFalloff },
    uHeightScale: { value: currentBiome.heightScale },
    uCorridorWidthScale: { value: currentBiome.corridorWidthScale },
    uTerraceStrength: { value: currentBiome.terraceStrength },
    uSnowLine: { value: currentBiome.snowLine },
    uForestLine: { value: currentBiome.forestLine },
    uColShore: { value: new THREE.Vector3(...currentBiome.colShore) },
    uColGrass: { value: new THREE.Vector3(...currentBiome.colGrass) },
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
    uJetAltitude: { value: 115.0 }
  };

  // -------------------------------------------------------------------------
  // A. Atmospheric Sky Dome
  // -------------------------------------------------------------------------
  const skyGeo = new THREE.SphereGeometry(14800, 32, 20);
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
  // B. 7-Level Grid-Snapped GPU Clipmap Terrain (24.6 km × 24.6 km, ~24k verts)
  // -------------------------------------------------------------------------
  const GRID_N = 64;
  const CLIPMAP_LEVELS = 7;
  const BASE_CELL = 6.0;
  const terrainRings = [];

  for (let lvl = 0; lvl < CLIPMAP_LEVELS; lvl++) {
    const cellSize = BASE_CELL * Math.pow(2, lvl);
    const halfExtent = (GRID_N / 2) * cellSize;
    const isHollow = lvl > 0;
    const geo = buildClipmapRingGeometry(GRID_N, cellSize, isHollow);

    const ringOffsetUniform = { value: new THREE.Vector2(0, 0) };
    const mat = new THREE.ShaderMaterial({
      polygonOffset: lvl > 0,
      polygonOffsetFactor: lvl * 1.5,
      polygonOffsetUnits: lvl * 2.0,
      uniforms: {
        ...sharedUniforms,
        uRingWorldOffset: ringOffsetUniform,
        uCellSize: { value: cellSize },
        uRingHalfExtent: { value: halfExtent },
        uIsOuterRing: { value: lvl < CLIPMAP_LEVELS - 1 ? 1.0 : 0.0 }
      },
      vertexShader: TERRAIN_VERT,
      fragmentShader: TERRAIN_FRAG
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    worldRoot.add(mesh);
    terrainRings.push({ mesh, cellSize, snapStep: cellSize * 2.0, ringOffsetUniform });
  }

  // -------------------------------------------------------------------------
  // C. Animated Water Plane at Sea Level (y = 0)
  // -------------------------------------------------------------------------
  const waterGeo = new THREE.PlaneGeometry(26000, 26000, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms
    },
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.frustumCulled = false;
  worldRoot.add(waterMesh);

  // -------------------------------------------------------------------------
  // D. Instanced Procedural Cloud Layer (Soft-Shaded Billboards, Torus-Wrapped)
  // -------------------------------------------------------------------------
  const CLOUD_WRAP = 5600.0;
  const CLUSTER_COUNT = 28;
  const PUFFS_PER_CLUSTER = 6;
  const TOTAL_CLOUDS = CLUSTER_COUNT * PUFFS_PER_CLUSTER;

  const baseQuad = new THREE.PlaneGeometry(1, 1);
  const cloudGeo = new THREE.InstancedBufferGeometry();
  cloudGeo.index = baseQuad.index;
  cloudGeo.attributes.position = baseQuad.attributes.position;
  cloudGeo.attributes.uv = baseQuad.attributes.uv;

  const cloudOffsets = new Float32Array(TOTAL_CLOUDS * 4);
  const cloudSeeds = new Float32Array(TOTAL_CLOUDS);

  // Deterministic pseudo-random layout for cloud clusters
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let cIdx = 0;
  for (let c = 0; c < CLUSTER_COUNT; c++) {
    const cx = (rand() - 0.5) * CLOUD_WRAP;
    const cz = (rand() - 0.5) * CLOUD_WRAP;
    const cy = 270 + rand() * 390;
    const clusterRadius = 110 + rand() * 140;
    for (let p = 0; p < PUFFS_PER_CLUSTER; p++) {
      const ang = rand() * Math.PI * 2;
      const rad = Math.sqrt(rand()) * clusterRadius;
      cloudOffsets[cIdx * 4 + 0] = cx + Math.cos(ang) * rad;
      cloudOffsets[cIdx * 4 + 1] = cy + (rand() - 0.5) * 48;
      cloudOffsets[cIdx * 4 + 2] = cz + Math.sin(ang) * rad;
      cloudOffsets[cIdx * 4 + 3] = 140 + rand() * 160;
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
      uFogColor: sharedUniforms.uFogColor,
      uSkyGlow: sharedUniforms.uSkyGlow,
      uCloudOpacity: sharedUniforms.uCloudOpacity,
      uWorldOrigin: sharedUniforms.uWorldOrigin,
      uJetAltitude: sharedUniforms.uJetAltitude,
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
  const baseSunDir = new THREE.Vector3(...currentBiome.sunDir).normalize();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function setBiome(biomeId) {
    currentBiome = getBiomePreset(biomeId);
    baseSunDir.set(...currentBiome.sunDir).normalize();
    sharedUniforms.uSunDir.value.copy(baseSunDir);
    sharedUniforms.uSunColor.value.set(...currentBiome.sunColor);
    sharedUniforms.uSkyZenith.value.set(...currentBiome.skyZenith);
    sharedUniforms.uSkyHorizon.value.set(...currentBiome.skyHorizon);
    sharedUniforms.uSkyGlow.value.set(...currentBiome.skyGlow);
    sharedUniforms.uFogColor.value.set(...currentBiome.fogColor);
    sharedUniforms.uFogDensity.value = currentBiome.fogDensity;
    sharedUniforms.uFogHeightFalloff.value = currentBiome.fogHeightFalloff;
    sharedUniforms.uHeightScale.value = currentBiome.heightScale;
    sharedUniforms.uCorridorWidthScale.value = currentBiome.corridorWidthScale;
    sharedUniforms.uTerraceStrength.value = currentBiome.terraceStrength;
    sharedUniforms.uSnowLine.value = currentBiome.snowLine;
    sharedUniforms.uForestLine.value = currentBiome.forestLine;
    sharedUniforms.uColShore.value.set(...currentBiome.colShore);
    sharedUniforms.uColGrass.value.set(...currentBiome.colGrass);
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

    // Rotate the endless world around Y by flight heading so the F-14 nose (+X)
    // always tracks cleanly down the winding fjord corridor, and keep sun aligned
    worldRoot.rotation.y = flightState.heading;
    sharedUniforms.uSunDir.value.copy(baseSunDir).applyAxisAngle(upAxis, flightState.heading);

    // Snap each clipmap ring to its own integer world grid multiple (zero vertex swimming!)
    for (let i = 0; i < terrainRings.length; i++) {
      const r = terrainRings[i];
      const snapX = Math.floor(wx / r.snapStep) * r.snapStep;
      const snapZ = Math.floor(wz / r.snapStep) * r.snapStep;
      r.ringOffsetUniform.value.set(snapX, snapZ);
      r.mesh.position.set(snapX - wx, -alt, snapZ - wz);
    }

    // Water stays at exact sea level y = 0 in world coordinates
    waterMesh.position.set(0, -alt, 0);

    // Update dynamic wingtip contrails locked to the live swept wingtips
    const sweepDeg = telemetry.sweepDeg;
    const wingL = computeWingKinematics(-1, sweepDeg);
    const wingR = computeWingKinematics(+1, sweepDeg);
    const tipSpan = 7.05; // Outer wingtip along wing span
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
    const bankBoost = Math.min(0.45, Math.abs(flightState.rollRad) * 0.95);
    const contrailIntensity = telemetry.mach < 0.15 ? 0 : (0.16 + 0.28 * speedFactor + bankBoost);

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
    update,
    BIOME_PRESETS
  };
}
