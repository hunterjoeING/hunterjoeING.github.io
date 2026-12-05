// Seamless High-Resolution Alpine Terrain (Height & Slope Shader + Corduroy Piste + Snow Sparkle),
// 360° Jagged Tyrolean Mountain Skyline, Multi-Tiered Instanced Alpine Spruces & Piste Safety Details

import * as THREE from 'three';
import { GS_SPECS } from './specs.js';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic seeded PRNG for trees, ridges & rocks
function makeRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Winding groomed ski piste centerline Z(x) descending from Bergstation past Tower 2 & Tower 1 to valley
export function evalPisteCenterZ(x) {
  const t = clamp((x - 16) / 58, 0, 1);
  return 13.8 + Math.sin(t * Math.PI * 1.35 + 0.35) * 4.6 - t * 2.8;
}

// Continuous, seamless alpine mountain terrain elevation Y(x, z)
// - Flat cleared valley forecourt around Talstation (X ∈ [-14, 17], Z ∈ [-12, 12]) -> Y = -0.05
// - Rises smoothly through Tower 1 (X=36, Y≈5.4) & Tower 2 (X=53.5, Y≈13.8)
// - Levels naturally into the Galzig summit shoulder under the Bergstation (X ∈ [62, 79], Y≈22.2)
// - Flanks rise into craggy alpine valley walls & distant ridges with zero plate edges!
export function evalTerrainY(x, z) {
  const { stationMaxX } = GS_SPECS.floors;
  const { tower1X, tower1GroundY, tower2X, tower2GroundY } = GS_SPECS.track;

  // 1. Longitudinal spine elevation along the cableway (+X)
  let spineY = -0.05;
  const xStart = stationMaxX + 1.4; // 16.6 m
  if (x > xStart) {
    if (x <= tower1X) {
      const u = (x - xStart) / (tower1X - xStart);
      spineY = -0.05 + (tower1GroundY + 0.05) * (u * u * (1.75 - 0.75 * u));
    } else if (x <= tower2X) {
      const u = (x - tower1X) / (tower2X - tower1X);
      spineY = tower1GroundY + (tower2GroundY - tower1GroundY) * (u * (0.85 + 0.15 * u));
    } else if (x <= 72.0) {
      const u = (x - tower2X) / (72.0 - tower2X);
      // Smoothly crests onto summit shoulder at Y = 22.3 m under Bergstation (platform at Y = 23.7 m)
      spineY = tower2GroundY + (22.3 - tower2GroundY) * (1 - (1 - u) * (1 - u) * 0.78 - (1 - u) * 0.22);
    } else if (x <= 86.0) {
      // Summit ridge plateau behind Bergstation
      const u = (x - 72.0) / 14.0;
      spineY = 22.3 + Math.sin(u * Math.PI * 0.5) * 1.45;
    } else {
      // High-alpine back-ridge rising into distant massif
      const dx = x - 86.0;
      spineY = 23.75 + dx * 0.38 + Math.sin(dx * 0.055) * 3.2;
    }
  } else if (x < -16.0) {
    // Behind Talstation: gentle alpine valley floor rising into rear mountain walls
    const back = -16.0 - x;
    spineY = -0.05 + back * back * 0.0042 + Math.sin(x * 0.04) * 0.6;
  }

  // 2. Natural valley cross-section & steep rocky alpine side flanks
  const absZ = Math.abs(z);
  const valleyHalfW = x < 18 ? 13.5 : 10.5 + smoothstep(18, 70, x) * 4.5;
  const sideDist = Math.max(0, absZ - valleyHalfW);
  const sideRise =
    sideDist * 0.24 +
    Math.pow(sideDist, 1.48) * 0.032 * (0.75 + 0.35 * Math.sin(x * 0.045 + (z > 0 ? 1.1 : -0.7)));

  // 3. Multi-octave alpine ridge undulation (suppressed on flat station plaza & groomed piste)
  const undul =
    Math.sin(x * 0.075 + z * 0.042) * Math.cos(z * 0.068 - x * 0.03) * 0.85 +
    Math.sin(x * 0.17 - z * 0.14) * 0.28 +
    Math.cos(x * 0.032 + z * 0.028) * 1.45 * smoothstep(28, 95, Math.hypot(x - 20, z));

  // Keep Talstation forecourt & footprint dead flat at Y = -0.05
  const plazaMaskX = smoothstep(-15.0, -11.5, x) * (1 - smoothstep(16.2, 20.5, x));
  const plazaMaskZ = 1 - smoothstep(10.8, 15.2, absZ);
  const plazaFlat = plazaMaskX * plazaMaskZ;

  // Flatten groomed ski piste slightly for crisp corduroy look
  const pisteZ = evalPisteCenterZ(x);
  const pisteMask =
    smoothstep(16.0, 22.0, x) *
    (1 - smoothstep(70.0, 78.0, x)) *
    (1 - smoothstep(4.2, 7.6, Math.abs(z - pisteZ)));

  // Keep summit ridge under Bergstation (X ∈ [62, 79], |Z| < 8.5) clean and supportive
  const bergMask =
    smoothstep(60.0, 64.0, x) *
    (1 - smoothstep(77.0, 84.0, x)) *
    (1 - smoothstep(6.5, 11.5, absZ));

  // Subtle snow-plow berms framing the cleared Talstation forecourt
  const bermDist = Math.abs(absZ - 12.2);
  const bermMask =
    smoothstep(-11.0, -7.0, x) *
    (1 - smoothstep(15.5, 18.5, x)) *
    Math.exp(-(bermDist * bermDist) / 2.2);
  const snowBerm = bermMask * 0.72;

  const rawY = spineY + sideRise * (1 - plazaFlat) + undul * (1 - plazaFlat) * (1 - pisteMask * 0.72) * (1 - bergMask * 0.85) + snowBerm;
  return rawY * (1 - plazaFlat) + -0.05 * plazaFlat;
}

// =========================================================================
// 1. HEIGHT- & SLOPE-BASED ALPINE TERRAIN SHADER (SNOW, ROCK, CORDUROY & SPARKLE)
// =========================================================================
function createAlpineTerrainMaterial(mats) {
  const uniforms = {
    uSunDir: { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() },
    uSparkleStrength: { value: 0.55 },
    uNightFactor: { value: 1.0 }
  };

  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: mats.textures.snowMap,
    bumpMap: mats.textures.snowBump,
    bumpScale: 0.042,
    roughness: 0.68,
    metalness: 0.04
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSunDir = uniforms.uSunDir;
    shader.uniforms.uSparkleStrength = uniforms.uSparkleStrength;
    shader.uniforms.uNightFactor = uniforms.uNightFactor;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 gsWp = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = gsWp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir;
        uniform float uSparkleStrength;
        uniform float uNightFactor;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;

        float gsHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float gsNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(gsHash(i), gsHash(i + vec2(1.0, 0.0)), f.x),
            mix(gsHash(i + vec2(0.0, 1.0)), gsHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float gsFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * gsNoise(p);
            p *= 2.07;
            a *= 0.5;
          }
          return v;
        }
        float gsPisteCenterZ(float x) {
          float t = clamp((x - 16.0) / 58.0, 0.0, 1.0);
          return 13.8 + sin(t * 3.14159265 * 1.35 + 0.35) * 4.6 - t * 2.8;
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 wn = normalize(vWorldNorm);
        float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

        // Multi-scale alpine rock strata & micro detail
        float strata = gsFbm(vec2(vWorldPos.x * 0.14 + vWorldPos.z * 0.09, vWorldPos.y * 0.42));
        float rockDetail = gsFbm(vWorldPos.xz * 0.55);
        float snowNoise = gsFbm(vWorldPos.xz * 0.18);

        // Exposed craggy alpine gneiss on steep slopes (> 26°) and high rocky flanks
        float rockThreshold = 0.19 + snowNoise * 0.10 - smoothstep(18.0, 52.0, vWorldPos.y) * 0.05;
        float rockMask = smoothstep(rockThreshold, rockThreshold + 0.14, slope);

        // Cool-tinted fresh alpine snow vs sunlit snow
        vec3 snowFresh = mix(vec3(0.84, 0.90, 0.97), vec3(0.96, 0.98, 1.0), smoothstep(0.25, 0.80, snowNoise));
        vec3 snowShadowTint = mix(vec3(0.76, 0.85, 0.95), vec3(0.68, 0.78, 0.92), uNightFactor);
        vec3 snowCol = mix(snowShadowTint, snowFresh, clamp(wn.y * 0.7 + 0.35, 0.0, 1.0));

        // Dark alpine slate/granite rock with lighter quartz bands
        vec3 rockDark = vec3(0.14, 0.17, 0.22);
        vec3 rockMid  = vec3(0.27, 0.31, 0.37);
        vec3 rockCol  = mix(rockDark, rockMid, smoothstep(0.25, 0.78, strata * 0.65 + rockDetail * 0.35));

        // Groomed Ski Piste (Corduroy-Optik!) winding beside the cableway
        float pCenter = gsPisteCenterZ(vWorldPos.x);
        float pDist = abs(vWorldPos.z - pCenter);
        float pisteRangeX = smoothstep(14.0, 20.0, vWorldPos.x) * (1.0 - smoothstep(71.0, 77.0, vWorldPos.x));
        float pisteMask = pisteRangeX * (1.0 - smoothstep(4.6, 6.2, pDist)) * (1.0 - rockMask);
        float corduroy = sin((vWorldPos.z - pCenter) * 15.0 + sin(vWorldPos.x * 0.12) * 2.0) * 0.5 + 0.5;
        vec3 pisteSnow = mix(vec3(0.79, 0.88, 0.97), vec3(0.94, 0.97, 1.0), 0.35 + corduroy * 0.42);

        vec3 baseTerrain = mix(snowCol, pisteSnow, pisteMask * 0.78);
        baseTerrain = mix(baseTerrain, rockCol, rockMask);

        diffuseColor.rgb *= baseTerrain;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        // Rock is rough matte; groomed piste is slightly compacted; fresh snow has soft sheen
        float gsSlopeR = 1.0 - clamp(normalize(vWorldNorm).y, 0.0, 1.0);
        float gsRockR = smoothstep(0.20, 0.36, gsSlopeR);
        roughnessFactor = mix(0.62, 0.94, gsRockR);`
      )
      .replace(
        '#include <dithering_fragment>',
        `// Subtle crystalline snow specular sparkle on flat snow surfaces
        vec3 gsViewDir = normalize(cameraPosition - vWorldPos);
        vec3 gsN = normalize(vWorldNorm);
        float gsFlatSnow = smoothstep(0.76, 0.94, gsN.y);
        float gsDistFade = 1.0 - smoothstep(12.0, 88.0, length(cameraPosition - vWorldPos));
        vec2 gsCell = floor(vWorldPos.xz * 7.5 + gsViewDir.xz * 1.4);
        float gsSpark = pow(gsHash(gsCell), 22.0);
        float gsSunAlign = pow(max(0.0, dot(reflect(-uSunDir, gsN), gsViewDir)), 6.0) * 0.65 + 0.35;
        gl_FragColor.rgb += vec3(0.85, 0.94, 1.0) * gsSpark * gsFlatSnow * gsDistFade * gsSunAlign * uSparkleStrength;
        #include <dithering_fragment>`
      );
  };

  mat.userData.terrainUniforms = uniforms;
  return mat;
}

// =========================================================================
// 2. 360° JAGGED ALPINE MOUNTAIN SKYLINE (MULTI-RIDGED MASSIFS)
// =========================================================================
function createJaggedPeakGeometry(radius, height, seed) {
  const rand = makeRand(seed);
  const segR = 24;
  const segH = 12;
  const geo = new THREE.ConeGeometry(radius, height, segR, segH, true);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  // Random ridge azimuths for sharp alpine arêtes
  const ridgeAngles = [
    rand() * Math.PI * 2,
    rand() * Math.PI * 2,
    rand() * Math.PI * 2
  ];
  const ridgeWeights = [0.18 + rand() * 0.14, 0.14 + rand() * 0.12, 0.11 + rand() * 0.10];

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const hNorm = clamp((y + height * 0.5) / height, 0, 1); // 0 at base, 1 at summit
    const ang = Math.atan2(z, x);

    // Sharp alpine ridge displacement (stronger mid-slope, tapering to jagged summit)
    let ridgeMod = 1.0;
    for (let r = 0; r < ridgeAngles.length; r++) {
      const da = Math.cos(ang - ridgeAngles[r]);
      ridgeMod += Math.pow(Math.max(0, da), 3.0) * ridgeWeights[r] * (1.0 - hNorm * 0.35);
    }
    const crag =
      Math.sin(ang * 5.0 + seed * 0.1) * 0.08 +
      Math.cos(ang * 9.0 - hNorm * 6.0 + seed * 0.3) * 0.055;
    const radialScale = ridgeMod + crag * (1.0 - hNorm * 0.55);

    x *= radialScale;
    z *= radialScale;
    // Slight summit offset so peaks feel asymmetric & natural
    x += hNorm * hNorm * (rand() - 0.5) * radius * 0.04;
    y += Math.sin(ang * 3.0 + seed) * (1 - hNorm) * height * 0.05;
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  const norm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const hNorm = clamp((y + height * 0.5) / height, 0, 1);
    const ny = norm.getY(i);
    const snowAmt = smoothstep(0.28, 0.68, hNorm * 0.55 + ny * 0.65);
    const r = THREE.MathUtils.lerp(0.20, 0.88, snowAmt);
    const g = THREE.MathUtils.lerp(0.25, 0.93, snowAmt);
    const b = THREE.MathUtils.lerp(0.33, 0.99, snowAmt);
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function buildAlpineSkyline() {
  const peakGroup = new THREE.Group();
  peakGroup.name = 'AlpinePanoramaSkyline';

  const peakMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.03
  });

  // 18 dramatic jagged Tyrolean peaks forming a full 360° alpine valley amphitheater
  const peakCount = 18;
  const rand = makeRand(31415);
  for (let i = 0; i < peakCount; i++) {
    const angle = (i / peakCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
    const dist = 175 + rand() * 85;
    const px = 28 + Math.cos(angle) * dist;
    const pz = Math.sin(angle) * dist;
    // Taller dramatic peaks behind the Bergstation (+X)
    const mountainBias = Math.max(0, Math.cos(angle)) * 38;
    const radius = 58 + rand() * 44;
    const height = 74 + rand() * 54 + mountainBias;

    const geo = createJaggedPeakGeometry(radius, height, 1000 + i * 73);
    const mesh = new THREE.Mesh(geo, peakMat);
    mesh.position.set(px, height * 0.40 - 12, pz);
    mesh.rotation.y = rand() * Math.PI * 2;
    peakGroup.add(mesh);
  }

  // Secondary closer rocky shoulders framing the valley sides
  const shoulderDefs = [
    { x: 112, z: -78, r: 44, h: 66, s: 201 },
    { x: 126, z: 74, r: 46, h: 68, s: 202 },
    { x: 138, z: -8, r: 52, h: 82, s: 203 },
    { x: 46, z: -98, r: 42, h: 52, s: 204 },
    { x: 42, z: 98, r: 44, h: 54, s: 205 }
  ];
  for (const p of shoulderDefs) {
    const geo = createJaggedPeakGeometry(p.r, p.h, p.s * 37);
    const mesh = new THREE.Mesh(geo, peakMat);
    mesh.position.set(p.x, p.h * 0.42 - 8, p.z);
    peakGroup.add(mesh);
  }

  return peakGroup;
}

// =========================================================================
// 3. MULTI-TIERED ORGANIC ALPINE SPRUCES (INSTANCEDMESH)
// =========================================================================
function mergeSimpleGeos(geos) {
  let totalVerts = 0;
  let totalIdx = 0;
  for (const g of geos) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
  }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const indices = new Uint32Array(totalIdx);

  let vOffset = 0;
  let iOffset = 0;
  for (const g of geos) {
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      positions[(vOffset + i) * 3] = pos.getX(i);
      positions[(vOffset + i) * 3 + 1] = pos.getY(i);
      positions[(vOffset + i) * 3 + 2] = pos.getZ(i);
      normals[(vOffset + i) * 3] = norm.getX(i);
      normals[(vOffset + i) * 3 + 1] = norm.getY(i);
      normals[(vOffset + i) * 3 + 2] = norm.getZ(i);
    }
    if (g.index) {
      for (let i = 0; i < g.index.count; i++) {
        indices[iOffset + i] = g.index.getX(i) + vOffset;
      }
      iOffset += g.index.count;
    } else {
      for (let i = 0; i < pos.count; i++) {
        indices[iOffset + i] = vOffset + i;
      }
      iOffset += pos.count;
    }
    vOffset += pos.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

function createOrganicWhorlGeo(radius, height, yBase, seed, isSnowCap = false) {
  const radialSegs = 12;
  const g = new THREE.ConeGeometry(radius, height, radialSegs, 2, false);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.01) {
      const ang = Math.atan2(z, x);
      // Irregular organic spruce branch tips & slight gravity droop under snow weight
      const lobe = 1.0 + Math.sin(ang * 5.0 + seed) * 0.16 + Math.cos(ang * 3.0 - seed * 1.7) * 0.11;
      const droop = (r / radius) * (isSnowCap ? 0.14 : 0.24);
      x *= lobe;
      z *= lobe;
      y -= droop;
    }
    pos.setXYZ(i, x, y + yBase, z);
  }
  g.computeVertexNormals();
  return g;
}

function buildAlpineSpruceForest() {
  const forestGroup = new THREE.Group();
  forestGroup.name = 'AlpineSpruceForest';

  // 1. Trunk geometry
  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.24, 3.2, 7);
  trunkGeo.translate(0, 1.55, 0);

  // 2. 6 staggered organic spruce bough whorls + matching snow-laden caps
  const foliageGeos = [];
  const snowCapGeos = [];
  const tiers = [
    { y: 2.15, r: 1.72, h: 1.95 },
    { y: 3.15, r: 1.48, h: 1.85 },
    { y: 4.10, r: 1.24, h: 1.72 },
    { y: 4.95, r: 0.98, h: 1.55 },
    { y: 5.70, r: 0.72, h: 1.35 },
    { y: 6.32, r: 0.46, h: 1.15 }
  ];
  tiers.forEach((t, idx) => {
    foliageGeos.push(createOrganicWhorlGeo(t.r, t.h, t.y, idx * 2.17 + 0.5, false));
    snowCapGeos.push(createOrganicWhorlGeo(t.r * 0.88, t.h * 0.56, t.y + t.h * 0.24, idx * 2.17 + 0.5, true));
  });

  const foliageGeo = mergeSimpleGeos(foliageGeos);
  const snowCapGeo = mergeSimpleGeos(snowCapGeos);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.94, metalness: 0.02 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x1b3a2b, roughness: 0.88, metalness: 0.03 });
  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xeaf2fc, roughness: 0.68, metalness: 0.04 });

  // 3. Distribute ~165 spruces organically along valley sides & treeline (strictly outside piste & cableway!)
  const rand = makeRand(90210);
  const placements = [];

  for (let attempt = 0; attempt < 950 && placements.length < 168; attempt++) {
    const px = -46 + rand() * 112; // X ∈ [-46, +66]
    const pz = (rand() - 0.5) * 124; // Z ∈ [-62, +62]

    // Exclude Talstation forecourt & building footprint
    if (px > -16.5 && px < 20.0 && Math.abs(pz) < 15.0) continue;
    // Exclude default hero camera foreground sightline (camera at [27.5, 13.0, 25.5] -> [7.6, 6.2, 0])
    if (px > 10.0 && px < 32.0 && pz > 11.0 && pz < 28.0) continue;
    // Exclude Funitel cableway corridor
    if (px >= 12.0 && px <= 78.0 && Math.abs(pz) < 10.6) continue;
    // Exclude groomed ski piste corridor!
    if (px >= 13.0 && px <= 76.0) {
      const pisteZ = evalPisteCenterZ(px);
      if (Math.abs(pz - pisteZ) < 8.4) continue;
    }

    const py = evalTerrainY(px, pz);
    // Natural alpine treeline cutoff (spruces grow below ~16.5 m elevation)
    if (py > 16.5 || py < -1.5) continue;

    // Reject overly steep cliff faces
    const dyX = evalTerrainY(px + 1.0, pz) - py;
    const dyZ = evalTerrainY(px, pz + 1.0) - py;
    if (Math.hypot(dyX, dyZ) > 0.72) continue;

    // Avoid overlapping neighboring trees
    let tooClose = false;
    for (const o of placements) {
      if (Math.hypot(px - o.x, pz - o.z) < 2.8) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    const treelineFade = 1.0 - smoothstep(11.5, 16.5, py) * 0.38;
    const scale = (0.72 + rand() * 0.78) * treelineFade;
    placements.push({
      x: px,
      y: py - 0.15,
      z: pz,
      scale,
      rotY: rand() * Math.PI * 2,
      leanX: (rand() - 0.5) * 0.07,
      leanZ: (rand() - 0.5) * 0.07
    });
  }

  const count = placements.length;
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const foliageInst = new THREE.InstancedMesh(foliageGeo, foliageMat, count);
  const snowInst = new THREE.InstancedMesh(snowCapGeo, snowCapMat, count);

  trunkInst.castShadow = true;
  foliageInst.castShadow = true;
  foliageInst.receiveShadow = true;
  snowInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const p = placements[i];
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(p.leanX, p.rotY, p.leanZ);
    dummy.scale.set(p.scale, p.scale * (0.92 + (i % 5) * 0.04), p.scale);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);
    foliageInst.setMatrixAt(i, dummy.matrix);
    snowInst.setMatrixAt(i, dummy.matrix);
  }
  trunkInst.instanceMatrix.needsUpdate = true;
  foliageInst.instanceMatrix.needsUpdate = true;
  snowInst.instanceMatrix.needsUpdate = true;

  forestGroup.add(trunkInst, foliageInst, snowInst);
  return forestGroup;
}

// =========================================================================
// 4. PISTE MARKER POLES (BLUE/RED) & ORANGE SAFETY CATCH NETS (FANGNETZE)
// =========================================================================
function buildPisteFurniture(mats) {
  const group = new THREE.Group();
  group.name = 'PisteMarkersAndNets';

  // Blue & Red Alpine Piste Marker Poles lining both edges of the groomed ski piste
  const poleGeo = new THREE.CylinderGeometry(0.032, 0.036, 2.15, 7);
  const sleeveGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.45, 7);
  const ringMat = mats.steelAnthracite;

  for (let x = 20; x <= 68; x += 6.0) {
    const cz = evalPisteCenterZ(x);
    const isRedSection = x > 44;
    const poleMat = isRedSection ? mats.pistePoleRed : mats.pistePoleBlue;

    for (const side of [-1, 1]) {
      const pz = cz + side * 5.6;
      const py = evalTerrainY(x, pz);
      const poleGrp = new THREE.Group();
      poleGrp.position.set(x, py - 0.1, pz);
      // Slight downhill tilt
      poleGrp.rotation.z = -0.05;

      const shaft = new THREE.Mesh(poleGeo, poleMat);
      shaft.position.y = 1.05;
      const topBand = new THREE.Mesh(sleeveGeo, ringMat);
      topBand.position.y = 1.65;
      poleGrp.add(shaft, topBand);
      group.add(poleGrp);
    }
  }

  // Orange B-Net Safety Catch Fences (Fangnetze) near Talstation forecourt & Bergstation exit curve
  const buildSafetyNetRun = (pts) => {
    const postGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.55, 6);
    for (let i = 0; i < pts.length; i++) {
      const [px, pz] = pts[i];
      const py = evalTerrainY(px, pz);
      const post = new THREE.Mesh(postGeo, mats.pistePoleRed);
      post.position.set(px, py + 0.72, pz);
      group.add(post);

      if (i < pts.length - 1) {
        const [nx, nz] = pts[i + 1];
        const ny = evalTerrainY(nx, nz);
        const len = Math.hypot(nx - px, nz - pz);
        const midX = 0.5 * (px + nx);
        const midY = 0.5 * (py + ny) + 0.74;
        const midZ = 0.5 * (pz + nz);
        const ang = Math.atan2(nz - pz, nx - px);
        const net = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.15), mats.orangeNet);
        net.position.set(midX, midY, midZ);
        net.rotation.y = -ang;
        group.add(net);
      }
    }
  };

  // Talstation piste runout catch fence (right flank)
  buildSafetyNetRun([
    [16.5, 10.6],
    [19.5, 10.2],
    [22.5, 9.6],
    [25.5, 9.2],
    [28.5, 9.4]
  ]);

  // Bergstation upper piste outer safety fence
  buildSafetyNetRun([
    [60.5, 19.2],
    [63.5, 18.4],
    [66.5, 17.3],
    [69.5, 16.0],
    [72.5, 14.5]
  ]);

  return group;
}

// =========================================================================
// 5. MAIN ENTRY: BUILD COMPLETE SEAMLESS ALPINE WORLD
// =========================================================================
export function buildSeamlessAlpineWorld(mats) {
  const group = new THREE.Group();
  group.name = 'SeamlessAlpineWorld';

  // High-resolution seamless terrain (380 x 320 m, 180 x 140 segments) — zero visible plate edges!
  const terrainGeo = new THREE.PlaneGeometry(380, 320, 180, 140);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + 42; // Spans X ∈ [-148, +232], Z ∈ [-160, +160]
    const z = pos.getZ(i);
    pos.setX(i, x);
    pos.setY(i, evalTerrainY(x, z));
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = createAlpineTerrainMaterial(mats);
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // 360° Jagged Alpine Skyline
  group.add(buildAlpineSkyline());

  // Multi-tiered Instanced Alpine Spruces
  group.add(buildAlpineSpruceForest());

  // Piste Markers & Orange Catch Nets
  group.add(buildPisteFurniture(mats));

  return {
    group,
    terrainMat
  };
}
