// Seamless High-Resolution Alpine Terrain (Height & Slope Shader + Corduroy Piste + Snow Sparkle),
// 360° Jagged Tyrolean Mountain Skyline, Procedural Alpha-Cutout Alpine Spruces (Zero Cones!)
// & Grounded Alpine Piste Marker Poles

import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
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

// Winding groomed ski piste centerline Z(x) descending from high alpine ridge (X=160)
// past Tower 3, Tower 2 & Tower 1 into the valley runout beside the Talstation forecourt (X=16)
export function evalPisteCenterZ(x) {
  const t = clamp((x - 16) / 144, 0, 1);
  return 19.2 + Math.sin(t * Math.PI * 2.1 + 0.35) * 4.2 + (1 - t) * 1.4;
}

// Continuous, seamless alpine mountain terrain elevation Y(x, z)
// - Flat cleared valley forecourt & queue plaza around Talstation (X ∈ [-15, 25.5], Z ∈ [-12, 12]) -> Y = -0.05
// - Rises steeply through Tower 1 (X=36, Y=5.4), Tower 2 (X=80, Y=22.0), Tower 3 (X=130, Y=43.2)
// - Crests over a snowy alpine ridge at X=170 (Y≈61.8) that completely hides the far turnaround at X≈226
// - Flanks rise into craggy alpine valley walls & distant ridges with zero plate edges!
export function evalTerrainY(x, z) {
  const {
    tower1X,
    tower1GroundY,
    tower2X,
    tower2GroundY,
    tower3X,
    tower3GroundY,
    ridgeCrestX
  } = GS_SPECS.track;

  // 1. Longitudinal spine elevation along the long cableway (+X)
  let spineY = -0.05;
  const xStart = 25.0; // Forecourt ends cleanly at X=25.0 before mountain slope begins
  if (x > xStart) {
    if (x <= tower1X) {
      const u = (x - xStart) / (tower1X - xStart);
      spineY = -0.05 + (tower1GroundY + 0.05) * (u * u * (2.0 - u));
    } else if (x <= tower2X) {
      const u = (x - tower1X) / (tower2X - tower1X);
      spineY = tower1GroundY + (tower2GroundY - tower1GroundY) * (u * (0.90 + 0.10 * u));
    } else if (x <= tower3X) {
      const u = (x - tower2X) / (tower3X - tower2X);
      spineY = tower2GroundY + (tower3GroundY - tower2GroundY) * (u * (0.95 + 0.05 * u));
    } else if (x <= ridgeCrestX) {
      const u = (x - tower3X) / (ridgeCrestX - tower3X);
      // Steep climb up to the snowy ridge crest (Y = 61.8 m, safely clearing ropes at 66.5 m)
      const crestY = 61.8;
      spineY = tower3GroundY + (crestY - tower3GroundY) * (1 - (1 - u) * (1 - u) * 0.72 - (1 - u) * 0.28);
    } else if (x <= 245.0) {
      // Gentle dip into hidden high-alpine bowl behind the ridge crest (occludes turnaround!)
      const u = (x - ridgeCrestX) / (245.0 - ridgeCrestX);
      spineY = 61.8 - Math.sin(u * Math.PI) * 8.2;
    } else {
      // High-alpine back-ridge rising into distant glacier peaks
      const dx = x - 245.0;
      spineY = 61.8 + dx * 0.34 + Math.sin(dx * 0.045) * 3.5;
    }
  } else if (x < -16.0) {
    // Behind Talstation: gentle alpine valley floor rising into rear mountain walls
    const back = -16.0 - x;
    spineY = -0.05 + back * back * 0.0036 + Math.sin(x * 0.04) * 0.6;
  }

  // 2. Natural valley cross-section & steep rocky alpine side flanks
  const absZ = Math.abs(z);
  const valleyHalfW = x < 26 ? 15.5 : 14.5 + smoothstep(26, 150, x) * 14.0;
  const sideDist = Math.max(0, absZ - valleyHalfW);
  const sideRise =
    sideDist * 0.22 +
    Math.pow(sideDist, 1.44) * 0.024 * (0.78 + 0.32 * Math.sin(x * 0.032 + (z > 0 ? 1.1 : -0.7)));

  // High flanking shoulders around the ridge crest (X ≈ 170) creating a dramatic alpine col/saddle
  const crestShoulderMask =
    Math.exp(-Math.pow((x - ridgeCrestX) / 36.0, 2)) * smoothstep(10.0, 42.0, absZ);
  const crestShoulder = crestShoulderMask * 18.0;

  // 3. Multi-octave alpine ridge undulation (suppressed on flat station plaza & groomed piste)
  const undul =
    Math.sin(x * 0.055 + z * 0.038) * Math.cos(z * 0.058 - x * 0.025) * 0.95 +
    Math.sin(x * 0.14 - z * 0.12) * 0.30 +
    Math.cos(x * 0.026 + z * 0.024) * 1.65 * smoothstep(32, 130, Math.hypot(x - 20, z));

  // Keep Talstation footprint & enlarged forecourt queue plaza dead flat at Y = -0.05
  const plazaMaskX = smoothstep(-15.5, -11.5, x) * (1 - smoothstep(24.5, 29.0, x));
  const plazaMaskZ = 1 - smoothstep(11.2, 16.5, absZ);
  const plazaFlat = plazaMaskX * plazaMaskZ;

  // Smooth groomed ski piste corridor for crisp corduroy look and clean carving skiers
  const pisteZ = evalPisteCenterZ(x);
  const pisteMask =
    smoothstep(14.0, 22.0, x) *
    (1 - smoothstep(152.0, 166.0, x)) *
    (1 - smoothstep(5.0, 9.2, Math.abs(z - pisteZ)));

  // Keep cableway corridor under towers & ridge crest free of random bumps
  const trackCorridorMask =
    smoothstep(24.0, 32.0, x) *
    (1 - smoothstep(172.0, 190.0, x)) *
    (1 - smoothstep(5.5, 11.0, absZ));

  // Subtle snow-plow berms framing the cleared Talstation forecourt on the -Z side
  const bermDist = Math.abs(z + 12.6);
  const bermMask =
    smoothstep(-10.0, -6.0, x) *
    (1 - smoothstep(22.0, 26.0, x)) *
    Math.exp(-(bermDist * bermDist) / 2.4);
  const snowBerm = bermMask * 0.65;

  const rawY =
    spineY +
    sideRise * (1 - plazaFlat) * (1 - pisteMask * 0.55) +
    crestShoulder +
    undul * (1 - plazaFlat) * (1 - pisteMask * 0.82) * (1 - trackCorridorMask * 0.75) +
    snowBerm;

  return rawY * (1 - plazaFlat) + -0.05 * plazaFlat;
}

// Convenience alias for terrain height queries
export const getTerrainHeight = evalTerrainY;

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
          float t = clamp((x - 16.0) / 144.0, 0.0, 1.0);
          return 19.2 + sin(t * 3.14159265 * 2.1 + 0.35) * 4.2 + (1.0 - t) * 1.4;
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 wn = normalize(vWorldNorm);
        float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

        // Multi-scale alpine rock strata & micro detail
        float strata = gsFbm(vec2(vWorldPos.x * 0.12 + vWorldPos.z * 0.08, vWorldPos.y * 0.38));
        float rockDetail = gsFbm(vWorldPos.xz * 0.50);
        float snowNoise = gsFbm(vWorldPos.xz * 0.16);

        // Exposed craggy alpine gneiss on steep slopes and high rocky flanks
        float rockThreshold = 0.21 + snowNoise * 0.10 - smoothstep(32.0, 78.0, vWorldPos.y) * 0.05;
        float rockMask = smoothstep(rockThreshold, rockThreshold + 0.14, slope);

        // Cool-tinted fresh alpine snow vs sunlit snow
        vec3 snowFresh = mix(vec3(0.84, 0.90, 0.97), vec3(0.96, 0.98, 1.0), smoothstep(0.25, 0.80, snowNoise));
        vec3 snowShadowTint = mix(vec3(0.76, 0.85, 0.95), vec3(0.68, 0.78, 0.92), uNightFactor);
        vec3 snowCol = mix(snowShadowTint, snowFresh, clamp(wn.y * 0.7 + 0.35, 0.0, 1.0));

        // Dark alpine slate/granite rock with lighter quartz bands
        vec3 rockDark = vec3(0.14, 0.17, 0.22);
        vec3 rockMid  = vec3(0.27, 0.31, 0.37);
        vec3 rockCol  = mix(rockDark, rockMid, smoothstep(0.25, 0.78, strata * 0.65 + rockDetail * 0.35));

        // Groomed Ski Piste (Corduroy-Optik!) winding beside the cableway down to the valley runout
        float pCenter = gsPisteCenterZ(vWorldPos.x);
        float pDist = abs(vWorldPos.z - pCenter);
        float pisteRangeX = smoothstep(10.0, 18.0, vWorldPos.x) * (1.0 - smoothstep(154.0, 166.0, vWorldPos.x));
        float pisteMask = pisteRangeX * (1.0 - smoothstep(5.4, 7.4, pDist)) * (1.0 - rockMask);
        float corduroy = sin((vWorldPos.z - pCenter) * 14.0 + sin(vWorldPos.x * 0.08) * 1.8) * 0.5 + 0.5;
        vec3 pisteSnow = mix(vec3(0.77, 0.87, 0.97), vec3(0.95, 0.98, 1.0), 0.32 + corduroy * 0.46);

        vec3 baseTerrain = mix(snowCol, pisteSnow, pisteMask * 0.84);
        baseTerrain = mix(baseTerrain, rockCol, rockMask);

        diffuseColor.rgb *= baseTerrain;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        float gsSlopeR = 1.0 - clamp(normalize(vWorldNorm).y, 0.0, 1.0);
        float gsRockR = smoothstep(0.22, 0.38, gsSlopeR);
        roughnessFactor = mix(0.62, 0.94, gsRockR);`
      )
      .replace(
        '#include <dithering_fragment>',
        `// Subtle crystalline snow specular sparkle on sunlit snow surfaces
        vec3 gsViewDir = normalize(cameraPosition - vWorldPos);
        vec3 gsN = normalize(vWorldNorm);
        float gsFlatSnow = smoothstep(0.76, 0.94, gsN.y);
        float gsDistFade = 1.0 - smoothstep(14.0, 110.0, length(cameraPosition - vWorldPos));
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
// 2. 360° JAGGED ALPINE MOUNTAIN SKYLINE (DISTANT HIGH-ALPINE MASSIFS)
// =========================================================================
function createJaggedPeakGeometry(radius, height, seed) {
  const rand = makeRand(seed);
  const segR = 24;
  const segH = 12;
  const geo = new THREE.ConeGeometry(radius, height, segR, segH, true);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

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
    const hNorm = clamp((y + height * 0.5) / height, 0, 1);
    const ang = Math.atan2(z, x);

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
    // Asymmetric multi-peak ridge profile (no sharp artificial pyramid tip!)
    const crestWave = Math.sin(ang * 2.0 + seed) * 0.14 + Math.cos(ang * 3.0 - seed * 0.7) * 0.09;
    const ridgeFlatten = hNorm > 0.76 ? (hNorm - 0.76) / 0.24 : 0;
    x += hNorm * Math.cos(seed) * radius * 0.12;
    z += hNorm * Math.sin(seed) * radius * 0.12;
    y += crestWave * (1 - hNorm * 0.35) * height * 0.22 - ridgeFlatten * ridgeFlatten * height * 0.09;
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  const norm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const hNorm = clamp((y + height * 0.5) / height, 0, 1);
    const ny = norm.getY(i);
    const snowAmt = smoothstep(0.32, 0.74, hNorm * 0.42 + ny * 0.75);
    colors[i * 3] = THREE.MathUtils.lerp(0.18, 0.88, snowAmt);
    colors[i * 3 + 1] = THREE.MathUtils.lerp(0.22, 0.93, snowAmt);
    colors[i * 3 + 2] = THREE.MathUtils.lerp(0.30, 0.99, snowAmt);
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

  // 20 dramatic jagged Tyrolean peaks forming a vast 360° high-alpine amphitheater
  const peakCount = 20;
  const rand = makeRand(31415);
  for (let i = 0; i < peakCount; i++) {
    const angle = (i / peakCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
    const dist = 250 + rand() * 105;
    const px = 85 + Math.cos(angle) * dist;
    const pz = Math.sin(angle) * dist;
    const mountainBias = Math.max(0, Math.cos(angle)) * 68;
    const radius = 78 + rand() * 54;
    const height = 105 + rand() * 72 + mountainBias;

    const geo = createJaggedPeakGeometry(radius, height, 1000 + i * 73);
    const mesh = new THREE.Mesh(geo, peakMat);
    mesh.position.set(px, height * 0.38 - 10, pz);
    mesh.rotation.y = rand() * Math.PI * 2;
    peakGroup.add(mesh);
  }

  // Secondary high-alpine glacier ridges framing the upper cableway crest (+X)
  const shoulderDefs = [
    { x: 245, z: -118, r: 68, h: 128, s: 201 },
    { x: 258, z: 112, r: 72, h: 132, s: 202 },
    { x: 295, z: -14, r: 84, h: 158, s: 203 },
    { x: 118, z: -145, r: 58, h: 86, s: 204 },
    { x: 112, z: 148, r: 62, h: 90, s: 205 }
  ];
  for (const p of shoulderDefs) {
    const geo = createJaggedPeakGeometry(p.r, p.h, p.s * 37);
    const mesh = new THREE.Mesh(geo, peakMat);
    mesh.position.set(p.x, p.h * 0.42 - 6, p.z);
    peakGroup.add(mesh);
  }

  return peakGroup;
}

// =========================================================================
// 3. REALISTIC ALPINE SPRUCES — ALPHA-CUTOUT BRANCH CARDS (ZERO CONES!)
// =========================================================================
function createSpruceBranchTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const rand = makeRand(424242);

  // Helper: draw fine frayed spruce needles along a twig segment
  const drawNeedleShoot = (x0, y0, x1, y1, needleLen, density, isSecondary) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);

    // Woody twig spine
    ctx.strokeStyle = isSecondary ? '#2e2015' : '#3a2719';
    ctx.lineWidth = isSecondary ? 2.4 : 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // Dense radiating dark-evergreen needles with subtle color variation & alpha gaps
    const steps = Math.max(8, Math.floor(len * density));
    const palette = ['#0f2519', '#153122', '#1c3e2b', '#234a34', '#183625', '#2b533b'];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bx = x0 + dx * t;
      const by = y0 + dy * t;
      const taper = 0.45 + 0.55 * (1 - t * 0.65);

      for (const side of [-1, 1]) {
        if (rand() < 0.14) continue; // Natural transparent gaps between needles!
        const spread = side * (0.48 + rand() * 0.52);
        const nAng = ang + spread + (rand() - 0.5) * 0.18;
        const nLen = needleLen * taper * (0.68 + rand() * 0.58);

        ctx.strokeStyle = palette[Math.floor(rand() * palette.length)];
        ctx.lineWidth = 1.3 + rand() * 1.4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(nAng) * nLen, by + Math.sin(nAng) * nLen);
        ctx.stroke();
      }
    }
  };

  // Helper: draw soft organic snow pillow resting on top of branch needles
  const drawSnowPillow = (x0, y0, x1, y1, width) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = 12;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x0 + dx * t + (rand() - 0.5) * 6;
      const sy = y0 + dy * t - 2.5 + (rand() - 0.5) * 4;
      const r = width * (0.55 + 0.55 * Math.sin(t * Math.PI)) * (0.7 + rand() * 0.5);

      // Subtle cool shadow under-edge
      ctx.fillStyle = 'rgba(154, 180, 206, 0.55)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + r * 0.25, r * 1.15, r * 0.65, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Soft sunlit alpine snow cap (no harsh pure white)
      const snowTones = [
        'rgba(222, 234, 246, 0.88)',
        'rgba(234, 242, 250, 0.92)',
        'rgba(208, 224, 240, 0.84)'
      ];
      ctx.fillStyle = snowTones[Math.floor(rand() * snowTones.length)];
      ctx.beginPath();
      ctx.ellipse(sx, sy - r * 0.1, r * 1.05, r * 0.62, (rand() - 0.5) * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // Build an organic, splayed spruce bough anchored at top-center (256, 36) fanning downward/outward
  const rootX = 256;
  const rootY = 38;
  const tipX = 256 + (rand() - 0.5) * 14;
  const tipY = 472;

  // Main central shoot
  drawNeedleShoot(rootX, rootY, tipX, tipY, 34, 0.42, false);

  // 16 lateral secondary boughs fanning out naturally (wider in middle, tapering toward tip)
  const lateralBranches = [];
  for (let i = 0; i < 16; i++) {
    const t = 0.08 + (i / 15) * 0.80;
    const side = i % 2 === 0 ? -1 : 1;
    const bx = rootX + (tipX - rootX) * t;
    const by = rootY + (tipY - rootY) * t;
    const envelope = Math.sin(clamp(t * 1.12, 0.1, 0.98) * Math.PI);
    const branchLen = (82 + envelope * 135) * (0.82 + rand() * 0.34);
    const angle = Math.PI * 0.5 + side * (0.48 + (1 - t) * 0.46 + (rand() - 0.5) * 0.14);
    const ex = bx + Math.cos(angle) * branchLen;
    const ey = by + Math.sin(angle) * branchLen;

    drawNeedleShoot(bx, by, ex, ey, 24 + envelope * 10, 0.38, true);
    lateralBranches.push({ bx, by, ex, ey, envelope });

    // Tertiary feathery side-twigs for ragged organic edges
    for (let k = 0; k < 2; k++) {
      const kt = 0.35 + k * 0.34;
      const tx0 = bx + (ex - bx) * kt;
      const ty0 = by + (ey - by) * kt;
      const tAng = angle + (k === 0 ? 1 : -1) * side * (0.42 + rand() * 0.22);
      const tLen = branchLen * (0.34 + rand() * 0.18);
      drawNeedleShoot(tx0, ty0, tx0 + Math.cos(tAng) * tLen, ty0 + Math.sin(tAng) * tLen, 16, 0.34, true);
    }
  }

  // Paint soft, irregular snow accumulations on upper bough surfaces
  for (const b of lateralBranches) {
    if (rand() > 0.18) {
      drawSnowPillow(
        b.bx + (b.ex - b.bx) * 0.15,
        b.by + (b.ey - b.by) * 0.15,
        b.bx + (b.ex - b.bx) * 0.86,
        b.by + (b.ey - b.by) * 0.86,
        10 + b.envelope * 11
      );
    }
  }
  drawSnowPillow(rootX, rootY + 34, tipX, tipY - 36, 15);

  return canvasToSafeDataTexture(THREE, canvas, {
    colorSpace: THREE.SRGBColorSpace,
    anisotropy: 4
  });
}

function mergeIndexedGeometriesWithUV(geos) {
  let totalVerts = 0;
  let totalIdx = 0;
  for (const g of geos) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = new Uint32Array(totalIdx);

  let vOffset = 0;
  let iOffset = 0;

  for (const g of geos) {
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      positions[(vOffset + i) * 3] = pos.getX(i);
      positions[(vOffset + i) * 3 + 1] = pos.getY(i);
      positions[(vOffset + i) * 3 + 2] = pos.getZ(i);
      normals[(vOffset + i) * 3] = norm.getX(i);
      normals[(vOffset + i) * 3 + 1] = norm.getY(i);
      normals[(vOffset + i) * 3 + 2] = norm.getZ(i);
      uvs[(vOffset + i) * 2] = uv.getX(i);
      uvs[(vOffset + i) * 2 + 1] = uv.getY(i);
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
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

// Build a single realistic spruce foliage geometry from 34 drooping, arched branch planes
// with soft radial-upward normals (ZERO ConeGeometry!)
function createSpruceFoliageGeometry() {
  const rand = makeRand(778899);
  const cardGeos = [];
  const treeTopY = 6.7;

  // 7 vertical whorl tiers from broad lower boughs up to slender crown shoots (26 radial cards + 2 crown spire cards = 28 cards!)
  const tiers = [
    { y: 1.25, count: 5, w: 2.45, len: 2.20, droop: 0.62 },
    { y: 2.12, count: 5, w: 2.15, len: 1.95, droop: 0.58 },
    { y: 2.95, count: 4, w: 1.85, len: 1.70, droop: 0.54 },
    { y: 3.72, count: 4, w: 1.52, len: 1.44, droop: 0.48 },
    { y: 4.44, count: 3, w: 1.22, len: 1.16, droop: 0.44 },
    { y: 5.12, count: 3, w: 0.90, len: 0.88, droop: 0.38 },
    { y: 5.75, count: 2, w: 0.62, len: 0.62, droop: 0.30 }
  ];

  const vPos = new THREE.Vector3();
  const nDir = new THREE.Vector3();

  tiers.forEach((tier, tIdx) => {
    const baseAngle = tIdx * 1.17 + rand() * 0.5;
    for (let k = 0; k < tier.count; k++) {
      const yaw = baseAngle + (k / tier.count) * Math.PI * 2 + (rand() - 0.5) * 0.34;
      const w = tier.w * (0.86 + rand() * 0.28);
      const len = tier.len * (0.86 + rand() * 0.28);
      const droopAngle = tier.droop + (rand() - 0.5) * 0.16;
      const roll = (rand() - 0.5) * 0.24;
      const yAnchor = tier.y + (rand() - 0.5) * 0.22;

      // Arched & cupped 2x2 subdivided plane anchored at the trunk (v=1 at top of texture -> stem)
      const plane = new THREE.PlaneGeometry(w, len, 2, 2);
      // Shift so local Y=0 is the stem attachment (top of texture) and extends down to -len
      plane.translate(0, -len * 0.5, 0);

      const pos = plane.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const ly = pos.getY(i); // 0 at stem, -len at branch tip
        const frac = clamp(-ly / len, 0, 1);

        // Outward extension (+Z) & gravity droop (-Y) with slight organic arch + lateral cup
        const archDroop = Math.sin(droopAngle) * frac * len + frac * frac * 0.28;
        const outward = Math.cos(droopAngle) * frac * len + 0.08;
        const cup = -Math.abs(lx) * 0.16;

        // Apply slight roll around outward axis
        const rx = lx * Math.cos(roll) - cup * Math.sin(roll);
        const ry = -archDroop + lx * Math.sin(roll) + cup * Math.cos(roll);
        const rz = outward;

        // Rotate around tree trunk by yaw
        const wx = rx * Math.cos(yaw) + rz * Math.sin(yaw);
        const wz = -rx * Math.sin(yaw) + rz * Math.cos(yaw);
        const wy = yAnchor + ry;
        pos.setXYZ(i, wx, wy, wz);
      }

      // Soft blended crown normals (prevents harsh flat card shading!)
      const norm = plane.attributes.normal;
      for (let i = 0; i < pos.count; i++) {
        vPos.fromBufferAttribute(pos, i);
        const radial = Math.hypot(vPos.x, vPos.z) || 1;
        nDir.set(vPos.x / radial * 0.62, 0.72 + (vPos.y / treeTopY) * 0.25, vPos.z / radial * 0.62).normalize();
        norm.setXYZ(i, nDir.x, nDir.y, nDir.z);
      }

      cardGeos.push(plane);
    }
  });

  // 2 crossed vertical crown spire cards at the top of the spruce (total = 34 branch cards!)
  for (let c = 0; c < 2; c++) {
    const spire = new THREE.PlaneGeometry(0.68, 1.15, 1, 2);
    spire.rotateY(c * Math.PI * 0.5 + 0.35);
    spire.translate(0, 6.28, 0);
    const pos = spire.attributes.position;
    const norm = spire.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      vPos.fromBufferAttribute(pos, i);
      nDir.set(vPos.x * 0.4, 0.92, vPos.z * 0.4).normalize();
      norm.setXYZ(i, nDir.x, nDir.y, nDir.z);
    }
    cardGeos.push(spire);
  }

  return mergeIndexedGeometriesWithUV(cardGeos);
}

function buildAlpineSpruceForest() {
  const forestGroup = new THREE.Group();
  forestGroup.name = 'AlpineSpruceForest';

  const branchTex = createSpruceBranchTexture();

  // 1. Gently tapered dark-brown spruce trunk
  const trunkGeo = new THREE.CylinderGeometry(0.045, 0.23, 6.0, 7);
  trunkGeo.translate(0, 2.95, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x3f2d20,
    roughness: 0.94,
    metalness: 0.02
  });

  // 2. 34-card alpha-cutout branch foliage geometry
  const foliageGeo = createSpruceFoliageGeometry();
  const foliageMat = new THREE.MeshStandardMaterial({
    map: branchTex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    roughness: 0.84,
    metalness: 0.02
  });
  const foliageDepthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: branchTex,
    alphaTest: 0.45
  });

  // 3. Distribute ~210 realistic spruces in natural groups along forest edges & mountain slope
  //    STRICTLY keeping the forecourt, queue plaza & foreground sightline 100% tree-free!
  const rand = makeRand(90210);
  const placements = [];

  for (let attempt = 0; attempt < 1800 && placements.length < 210; attempt++) {
    const px = -48 + rand() * 168; // X ∈ [-48, +120] up to alpine treeline
    const pz = (rand() - 0.5) * 164; // Z ∈ [-82, +82]

    // Strictly exclude Talstation, enlarged forecourt & queue plaza!
    if (px > -18.5 && px < 32.0 && pz > -18.0 && pz < 26.0) continue;
    // Strictly exclude hero foreground camera sightline (camera at [27.5, 13.0, 25.5] -> [7.6, 6.2, 0])
    if (px > -6.0 && px < 42.0 && pz > 8.0 && pz < 38.0) continue;
    // Exclude Funitel cableway corridor
    if (px >= 12.0 && px <= 175.0 && Math.abs(pz) < 11.5) continue;
    // Exclude groomed ski piste corridor (keep clean forest edges flanking left & right of piste!)
    if (px >= 10.0 && px <= 165.0) {
      const pisteZ = evalPisteCenterZ(px);
      if (Math.abs(pz - pisteZ) < 8.8) continue;
    }

    const py = evalTerrainY(px, pz);
    // Natural alpine treeline cutoff (spruces grow up to ~35 m elevation)
    if (py > 35.0 || py < -1.5) continue;

    // Reject overly steep cliff faces
    const dyX = evalTerrainY(px + 1.0, pz) - py;
    const dyZ = evalTerrainY(px, pz + 1.0) - py;
    if (Math.hypot(dyX, dyZ) > 0.72) continue;

    // Natural clumping bias: prefer forest edges near the piste & valley sides
    const pisteEdgeDist = Math.abs(Math.abs(pz - evalPisteCenterZ(px)) - 13.0);
    const edgeBonus = pisteEdgeDist < 8.0 ? 0.85 : 0.52;
    if (rand() > edgeBonus) continue;

    // Avoid overlapping neighboring trunks
    let tooClose = false;
    for (const o of placements) {
      if (Math.hypot(px - o.x, pz - o.z) < 3.1) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    const treelineFade = 1.0 - smoothstep(22.0, 35.0, py) * 0.42;
    const scale = (0.78 + rand() * 0.76) * treelineFade;
    placements.push({
      x: px,
      y: py - 0.18,
      z: pz,
      scale,
      rotY: rand() * Math.PI * 2,
      leanX: (rand() - 0.5) * 0.075,
      leanZ: (rand() - 0.5) * 0.075
    });
  }

  const count = placements.length;
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const foliageInst = new THREE.InstancedMesh(foliageGeo, foliageMat, count);

  trunkInst.castShadow = true;
  foliageInst.castShadow = false;
  foliageInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const p = placements[i];
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(p.leanX, p.rotY, p.leanZ);
    dummy.scale.set(p.scale, p.scale * (0.90 + (i % 5) * 0.05), p.scale);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);
    foliageInst.setMatrixAt(i, dummy.matrix);
  }
  trunkInst.instanceMatrix.needsUpdate = true;
  foliageInst.instanceMatrix.needsUpdate = true;

  forestGroup.add(trunkInst, foliageInst);
  return forestGroup;
}

// =========================================================================
// 4. GROUNDED PISTE MARKER POLES (BLUE LOWER / RED UPPER — ZERO FLOATING NETS!)
// =========================================================================
function buildPisteFurniture(mats) {
  const group = new THREE.Group();
  group.name = 'PisteMarkers';

  const poleGeo = new THREE.CylinderGeometry(0.036, 0.042, 2.25, 7);
  const sleeveGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.42, 7);
  const ringMat = mats.steelAnthracite;

  for (let x = 22; x <= 156; x += 8.0) {
    const cz = evalPisteCenterZ(x);
    const isRedSection = x > 74;
    const poleMat = isRedSection ? mats.pistePoleRed : mats.pistePoleBlue;

    for (const side of [-1, 1]) {
      const pz = cz + side * 6.2;
      const py = evalTerrainY(x, pz);
      const poleGrp = new THREE.Group();
      poleGrp.position.set(x, py - 0.14, pz);
      poleGrp.rotation.z = -0.04;

      const shaft = new THREE.Mesh(poleGeo, poleMat);
      shaft.position.y = 1.08;
      const topBand = new THREE.Mesh(sleeveGeo, ringMat);
      topBand.position.y = 1.72;
      poleGrp.add(shaft, topBand);
      group.add(poleGrp);
    }
  }

  return group;
}

// =========================================================================
// 5. MAIN ENTRY: BUILD COMPLETE SEAMLESS ALPINE WORLD
// =========================================================================
export function buildSeamlessAlpineWorld(mats) {
  const group = new THREE.Group();
  group.name = 'SeamlessAlpineWorld';

  // High-resolution seamless terrain (520 x 380 m, 168 x 128 segments) spanning X ∈ [-170, +350]
  const terrainGeo = new THREE.PlaneGeometry(520, 380, 168, 128);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + 90;
    const z = pos.getZ(i);
    pos.setX(i, x);
    pos.setY(i, evalTerrainY(x, z));
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = createAlpineTerrainMaterial(mats);
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // 360° distant jagged Tyrolean mountain peaks
  group.add(buildAlpineSkyline());

  // Realistic procedural alpha-cutout alpine spruce forest (zero cones!)
  group.add(buildAlpineSpruceForest());

  // Clean blue & red alpine piste edge poles
  group.add(buildPisteFurniture(mats));

  return {
    group,
    terrainMat
  };
}
