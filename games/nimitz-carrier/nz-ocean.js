// USS Nimitz (CVN-68) – Custom GLSL Ocean (Gerstner + FBM + Cellular Foam + 19° Kelvin V-Wake + 3D Bow Wave + Bow Spray + 1.2 km Prop-Wash) & Sky-Dome

import * as THREE from 'three';
import { DEG2RAD, KT_TO_MS, NIMITZ_SPECS, WEATHER_PRESETS, evalNimitzHullZ } from './nz-data.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  varying vec3 vWorldDir;

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);
    // Smooth atmospheric Rayleigh/Mie horizon curve
    float horizonBlend = pow(1.0 - h, 3.2);
    vec3 col = mix(uTopColor, uHorizonColor, horizonBlend);

    // Subtle warm/cool Mie scattering glow around sun
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float mieGlow = pow(sunDot, 12.0) * 0.42 + pow(sunDot, 120.0) * 0.65;
    float sunDisc = smoothstep(0.9992, 0.9997, sunDot) * 2.2;
    col += uSunColor * (mieGlow + sunDisc);

    // Below horizon clamp cleanly to horizon haze color
    if (dir.y < 0.0) {
      col = mix(uHorizonColor, uTopColor * 0.45, clamp(-dir.y * 5.0, 0.0, 1.0));
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

const OCEAN_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uShipSpeed;
  uniform float uWaveHeight;
  uniform float uWaveChop;

  varying vec3 vWorldPos;
  varying vec3 vWaveNormal;
  varying float vCrest;

  // Multi-layer Gerstner-inspired swell displacement
  vec3 evalWave(vec2 p, float t, out vec2 grad, out float crest) {
    float dispY = 0.0;
    grad = vec2(0.0);
    crest = 0.0;

    // 4 directional ocean wave trains
    vec2 dirs[4];
    dirs[0] = normalize(vec2(0.82, 0.57));
    dirs[1] = normalize(vec2(0.45, -0.89));
    dirs[2] = normalize(vec2(-0.68, 0.73));
    dirs[3] = normalize(vec2(0.96, -0.28));

    float freqs[4];
    freqs[0] = 0.022;
    freqs[1] = 0.041;
    freqs[2] = 0.075;
    freqs[3] = 0.135;

    float amps[4];
    amps[0] = 0.72 * uWaveHeight;
    amps[1] = 0.42 * uWaveHeight;
    amps[2] = 0.20 * uWaveHeight * uWaveChop;
    amps[3] = 0.09 * uWaveHeight * uWaveChop;

    float speeds[4];
    speeds[0] = 1.15;
    speeds[1] = 1.65;
    speeds[2] = 2.30;
    speeds[3] = 3.10;

    for (int i = 0; i < 4; i++) {
      float phase = dot(p, dirs[i]) * freqs[i] + t * speeds[i];
      float s = sin(phase);
      float c = cos(phase);
      // Sharpen crests slightly for realistic ocean chop
      float w = s + 0.18 * uWaveChop * (s * s - 0.5);
      dispY += w * amps[i];
      float dPhase = (c + 0.36 * uWaveChop * s * c) * amps[i] * freqs[i];
      grad += dirs[i] * dPhase;
      crest += max(0.0, s) * amps[i];
    }
    return vec3(0.0, dispY, 0.0);
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Keep waves calmer very close to horizon to prevent aliasing
    float dist = length(wp.xz);
    float distFade = 1.0 - smoothstep(1400.0, 4800.0, dist);

    // Scroll ocean coordinates forward (+X) so waves stream past the moving ship (-X)
    vec2 flowXZ = wp.xz + vec2(uTime * uShipSpeed, 0.0);
    vec2 grad;
    float crest;
    vec3 disp = evalWave(flowXZ, uTime, grad, crest) * distFade;
    wp.y += disp.y;

    vWorldPos = wp.xyz;
    vWaveNormal = normalize(vec3(-grad.x * distFade, 1.0, -grad.y * distFade));
    vCrest = crest * distFade;

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const OCEAN_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uShipSpeed;
  uniform float uWaveChop;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyTop;
  uniform vec3 uHorizonColor;
  uniform vec3 uWaterDeep;
  uniform vec3 uWaterShallow;
  uniform float uFogDensity;
  uniform float uXray;

  varying vec3 vWorldPos;
  varying vec3 vWaveNormal;
  varying float vCrest;

  // Fast procedural value noise, FBM & cellular foam web noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  vec2 hash2(vec2 p) {
    return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Organic lacy cellular foam net (bright bubble ridges around darker water pockets)
  float foamCells(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float md1 = 8.0;
    float md2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash2(n + g);
        vec2 r = g + (0.15 + 0.70 * o) - f;
        float d = dot(r, r);
        if (d < md1) {
          md2 = md1;
          md1 = d;
        } else if (d < md2) {
          md2 = d;
        }
      }
    }
    float edge = sqrt(md2) - sqrt(md1);
    return 1.0 - smoothstep(0.02, 0.28, edge);
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    float dist = length(cameraPosition - vWorldPos);

    // Moving water surface coordinates (28 kt flow aft)
    vec2 flowXZ = vWorldPos.xz + vec2(uTime * uShipSpeed, 0.0);

    // Detail FBM normal perturbation (fades smoothly with distance to avoid shimmer)
    float detailFade = 1.0 - smoothstep(180.0, 1800.0, dist);
    float eps = 0.45;
    float n0 = fbm(flowXZ * 0.14 + vec2(uTime * 0.25, -uTime * 0.18));
    float nx = fbm((flowXZ + vec2(eps, 0.0)) * 0.14 + vec2(uTime * 0.25, -uTime * 0.18));
    float nz = fbm((flowXZ + vec2(0.0, eps)) * 0.14 + vec2(uTime * 0.25, -uTime * 0.18));
    float nDetail = fbm(flowXZ * 0.42 - vec2(uTime * 0.55, uTime * 0.35));

    vec3 rippleN = normalize(vec3((n0 - nx) * 1.45 * uWaveChop, 1.0, (n0 - nz) * 1.45 * uWaveChop));
    vec3 N = normalize(mix(vWaveNormal, normalize(vWaveNormal + (rippleN - vec3(0.0, 1.0, 0.0)) * 0.85), detailFade));

    // =========================================================================
    // REALISTIC SHIP HYDRODYNAMICS: Cellular Hull Wash, 19° Kelvin V-Wake & Churning Prop-Wash
    // =========================================================================
    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float absZ = abs(z);
    float foamMask = 0.0;
    float turquoiseTint = 0.0;
    float wakeRippleBump = 0.0;

    // Multi-scale domain-warped turbulent foam + fine lacy cellular foam web scrolling aft
    float foamFbm1 = fbm(vec2(flowXZ.x * 0.068, z * 0.115));
    vec2 warpUV = vec2(flowXZ.x * 0.21, z * 0.27) + vec2(foamFbm1 * 2.1, -foamFbm1 * 1.45);
    float foamFbm2 = fbm(warpUV);
    float foamFine = fbm(vec2(flowXZ.x * 0.56, z * 0.64) + vec2(foamFbm2 * 2.4, -foamFbm1 * 1.9));
    // Strongly domain-warped high-frequency cellular web so no regular Voronoi hexagons ever appear
    vec2 cellUV = vec2(flowXZ.x * 0.52, z * 0.62) + vec2(foamFbm1 * 2.8 + foamFbm2 * 1.3, -foamFbm2 * 2.4 + foamFbm1 * 1.1);
    float foamWeb = foamCells(cellUV) * smoothstep(0.25, 0.72, foamFine + 0.12);
    float organicFoam = clamp(foamFbm2 * 0.48 + foamFine * 0.34 + foamWeb * 0.32, 0.0, 1.0);

    // 1. Exact waterline hull wash (matches evalNimitzHullZ(x, 0): bow stem at x = 159.0 m)
    float bu = clamp((x - 66.0) / (159.0 - 66.0), 0.0, 1.0);
    float bowFactor = x > 66.0 ? pow(max(0.0, 1.0 - bu), 0.78) : 1.0;
    float su = clamp((-126.0 - x) / (-126.0 - (-160.2)), 0.0, 1.0);
    float sternFactor = x < -126.0 ? (1.0 - 0.28 * su * su) : 1.0;
    float hullHalfW = 20.4 * bowFactor * sternFactor;

    if (x > -164.0 && x < 164.0) {
      float distFromHull = absZ - hullHalfW;
      // Frayed multi-band aerated wash tapering organically outward
      float collarWidth = 4.6 + foamFbm1 * 6.8 + smoothstep(80.0, 159.0, x) * 2.8;
      float band = exp(-pow(max(0.0, distFromHull) / collarWidth, 1.45)) * smoothstep(-2.4, 0.4, distFromHull);
      float xMask = smoothstep(-164.0, -148.0, x) * (1.0 - smoothstep(157.5, 163.5, x));

      // Tight intense foam directly at waterline + broken lacy cellular foam further out
      float innerCore = exp(-pow(max(0.0, distFromHull) / 2.2, 1.5)) * smoothstep(-1.5, 0.2, distFromHull);
      float lacyWash = smoothstep(0.28, 0.76, organicFoam + innerCore * 0.52) * band * xMask;
      foamMask = max(foamMask, clamp(lacyWash * 0.92, 0.0, 0.95));
      turquoiseTint = max(turquoiseTint, band * xMask * (0.58 + 0.32 * foamFbm2));
    }

    // 2. Characteristic 19.47° Kelvin V-Wake (tan(19.47°) ≈ 0.354) + feathered divergent wavelets
    if (x < 161.5 && x > -760.0) {
      float dxBow = 160.5 - x;
      float kelvinEdgeZ = 1.2 + dxBow * 0.354; // True 19.5° Kelvin wedge half-width!
      float dFromArm = absZ - kelvinEdgeZ;
      float armWidth = 3.2 + dxBow * 0.036;
      float armFade = exp(-dxBow * 0.0042) * smoothstep(0.0, 12.0, dxBow);

      // Primary Kelvin arm crest + secondary inner parallel echelon wavelets
      float primaryArm = exp(-(dFromArm * dFromArm) / (armWidth * armWidth));
      float innerZone = smoothstep(kelvinEdgeZ + armWidth * 1.4, kelvinEdgeZ - armWidth * 0.6, absZ)
                      * smoothstep(max(0.0, hullHalfW - 1.0), hullHalfW + 10.0, absZ);
      float echelonPhase = (absZ * 0.46 - dxBow * 0.19) + uTime * 2.6 + foamFbm1 * 1.6;
      float echelonWave = pow(max(0.0, sin(echelonPhase)), 2.2) * innerZone * exp(-max(0.0, -dFromArm) / (18.0 + dxBow * 0.08));

      // Perturb water normal slightly along Kelvin ripples for sunlit wave facets
      wakeRippleBump += (sin(echelonPhase) * innerZone * 0.42 + cos(dFromArm * 0.35) * primaryArm * 0.55) * armFade;

      // Frothy lacy foam along the breaking bow V-arms (strongest near bow, fading naturally aft)
      float bowCrestStrength = primaryArm * exp(-dxBow * 0.0085) * smoothstep(0.0, 8.0, dxBow);
      float lacyKelvin = smoothstep(0.30, 0.78, organicFoam + bowCrestStrength * 0.62) * bowCrestStrength;
      float waveletFoam = smoothstep(0.56, 0.88, organicFoam + echelonWave * 0.45) * echelonWave * armFade * 0.42;

      foamMask = max(foamMask, clamp(lacyKelvin * 0.88 + waveletFoam, 0.0, 0.90));
      turquoiseTint = max(turquoiseTint, (primaryArm * 0.52 + echelonWave * 0.30) * armFade);
    }

    // 3. Churning Quad-Screw Stern Prop-Wash Wake (originates behind transom x = -159 m, extends >1.1 km aft)
    if (x < -156.0 && x > -1320.0) {
      float dxStern = -159.0 - x;
      float wakeHalfW = 16.5 + dxStern * 0.048 + (foamFbm1 - 0.5) * (7.5 + dxStern * 0.022);
      float edgeMask = 1.0 - smoothstep(wakeHalfW * 0.38, wakeHalfW * 1.06, absZ);
      float sternFade = exp(-dxStern * 0.0019) * smoothstep(-156.0, -166.0, x);

      // Quad-screw aerated ribbons + reticulated cellular foam webs
      float screwRibbons = 0.55 + 0.45 * cos((absZ / max(6.0, wakeHalfW * 0.34)) * 3.14159 + foamFbm1 * 2.2);
      float streakA = fbm(vec2(flowXZ.x * 0.030, z * 0.11 + sin(x * 0.014) * 0.40));
      float streakB = fbm(vec2(flowXZ.x * 0.092, z * 0.25) + vec2(streakA * 1.7, 0.0));
      float propCell = foamCells(vec2(flowXZ.x * 0.16, z * 0.24) + vec2(streakA * 1.4, -streakB));
      float centerChurn = smoothstep(0.30, 0.78, streakA * 0.45 + streakB * 0.35 + propCell * 0.42 + screwRibbons * 0.18)
                        * edgeMask * sternFade;

      // Soft feathered outer wake borders
      float borderDist = abs(absZ - wakeHalfW * 0.76);
      float borderBand = exp(-pow(borderDist / (5.2 + dxStern * 0.024), 2.0)) * sternFade;
      float borderFoam = smoothstep(0.38, 0.78, organicFoam + borderBand * 0.42) * borderBand * 0.58;

      foamMask = max(foamMask, clamp(centerChurn * 0.90 + borderFoam, 0.0, 0.94));
      turquoiseTint = max(turquoiseTint, edgeMask * sternFade * (0.68 + 0.30 * streakA));
    }

    // Apply subtle Kelvin wake normal perturbation for crisp sunlight reflections on V-ripples
    N = normalize(N + vec3(0.0, 0.0, sign(z) * wakeRippleBump * 0.24 * detailFade));

    // Schlick Fresnel reflection (richer deep-blue troughs, crisp sky reflection at grazing angles)
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    vec3 R = reflect(-V, N);
    float reflElev = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uHorizonColor, uSkyTop, pow(reflElev, 0.58));

    // Subsurface ocean scatter (deep navy-teal troughs + vivid emerald-cyan sunlit crests)
    vec3 L = normalize(uSunDir);
    float sunWrap = max(dot(N, L) * 0.5 + 0.5, 0.0);
    float crestLight = pow(clamp(vCrest * 0.85 + 0.18, 0.0, 1.0), 1.35) * sunWrap;
    vec3 waterBody = mix(uWaterDeep, uWaterShallow, crestLight * 0.78 + (1.0 - NdotV) * 0.16);

    vec3 col = mix(waterBody, skyRefl, clamp(fresnel * 0.88, 0.0, 0.92));

    // Crisp dual-lobe sun specular glitter on wave facets (damped under thick foam)
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float specSharp = pow(NdotH, 420.0) * 3.1;
    float specBroad = pow(NdotH, 42.0) * 0.28;
    col += uSunColor * (specSharp + specBroad) * (0.42 + 0.58 * detailFade) * (1.0 - foamMask * 0.75);

    // 4. Natural wind whitecaps on steep swell crests
    float whitecap = smoothstep(0.58, 1.25, vCrest * uWaveChop + nDetail * 0.5 - 0.34) * 0.44 * detailFade;
    foamMask = clamp(max(foamMask, whitecap), 0.0, 1.0);

    // Bubbly aerated turquoise/aquamarine subsurface glow beneath breaking foam
    vec3 aeratedDeep = vec3(0.07, 0.48, 0.58);
    vec3 aeratedBright = vec3(0.24, 0.78, 0.82);
    vec3 aeratedWater = mix(aeratedDeep, aeratedBright, clamp(foamFbm2 * 0.75 + 0.18, 0.0, 1.0)) * (0.52 + 0.48 * sunWrap);
    col = mix(col, aeratedWater, clamp(turquoiseTint * 0.68, 0.0, 0.78));

    // Sunlit frothy breaking sea foam with subtle turquoise shadow underside
    vec3 foamColor = mix(vec3(0.76, 0.88, 0.93), vec3(0.99, 0.995, 1.0), sunWrap);
    foamColor *= mix(vec3(1.0), uSunColor, 0.26);
    col = mix(col, foamColor, clamp(foamMask * 0.92, 0.0, 0.95));

    // Distance-delayed seamless horizon fog (crisp foreground, zero milky haze near carrier!)
    float fogDist = max(0.0, dist - 280.0);
    float fogFactor = 1.0 - exp(-pow(fogDist * uFogDensity, 1.45));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    float alpha = 1.0;
    if (uXray > 0.02) {
      float xWin = smoothstep(-178.0, -166.0, x) * (1.0 - smoothstep(154.0, 168.0, x));
      float zWin = 1.0 - smoothstep(18.0, 27.0, absZ);
      alpha = mix(1.0, 0.14, clamp(uXray * xWin * zWin, 0.0, 1.0));
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

// =========================================================================
// 3D SCULPTED BOW WAVE CREST SHADER (Port & Starboard curling bow shoulder)
// =========================================================================
const BOW_WAVE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uShipSpeed;
  uniform float uWaveHeight;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vCrestHeight;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // uv.x: 0 = bow stem tip (x≈160), 1 = aft shoulder (x≈70)
    // uv.y: 0 = hull-hugging inner root, 1 = outer ocean fade edge
    float alongBow = uv.x;
    float across = uv.y;

    // Curling 3D bow wave profile: rises sharply near stem (alongBow ~ 0.06..0.28) and rolls outward
    float longitudinalEnv = smoothstep(0.0, 0.08, alongBow) * (1.0 - smoothstep(0.22, 0.96, alongBow));
    float crossRidge = exp(-pow((across - 0.18) / 0.24, 2.0));

    // Dynamic surging motion as the clipper bow slices through oncoming swells
    float surge = 0.78 + 0.22 * sin(uTime * 2.9 - alongBow * 11.5)
                + 0.12 * cos(uTime * 4.7 - alongBow * 19.0 + across * 5.0);
    float crestY = (2.15 + 0.55 * uWaveHeight) * longitudinalEnv * crossRidge * surge;

    // Secondary curling shoulder ripple further outboard
    float shoulderRipple = 0.42 * longitudinalEnv * exp(-pow((across - 0.52) / 0.22, 2.0))
                         * (0.65 + 0.35 * sin(uTime * 3.8 - alongBow * 16.0));

    // Slight lift above base ocean level + soft roll down to 0 at outer edge
    float baseLift = (1.0 - smoothstep(0.55, 1.0, across)) * 0.26;
    pos.y += baseLift + crestY + shoulderRipple;

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vCrestHeight = clamp((crestY + shoulderRipple) / 2.2, 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const BOW_WAVE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uShipSpeed;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uXray;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vCrestHeight;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.08;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float xrayFade = 1.0 - smoothstep(0.04, 0.42, uXray);
    if (xrayFade < 0.01) discard;

    // Rapidly scrolling frothy noise streaming aft along the 3D bow shoulder
    vec2 scrollUV = vec2(vUv.x * 9.5 - uTime * (uShipSpeed * 0.115), vUv.y * 4.8 - uTime * 0.35);
    float n1 = fbm(scrollUV);
    float n2 = fbm(scrollUV * 2.4 + vec2(n1 * 1.8, -n1 * 1.1));
    float lace = smoothstep(0.26, 0.74, n1 * 0.52 + n2 * 0.62 + vCrestHeight * 0.32);

    // Soft organic edges on all 4 borders so zero hard mesh silhouette is ever visible
    float edgeLong = smoothstep(0.0, 0.06, vUv.x) * (1.0 - smoothstep(0.72, 1.0, vUv.x));
    float edgeInner = smoothstep(0.0, 0.07, vUv.y);
    float edgeOuter = 1.0 - smoothstep(0.45, 0.98, vUv.y + (n1 - 0.5) * 0.24);
    float alpha = edgeLong * edgeInner * edgeOuter * (0.28 + 0.72 * lace) * (0.55 + 0.45 * vCrestHeight) * xrayFade;
    if (alpha < 0.015) discard;

    // Color: bubbling aquamarine/turquoise base transitioning to brilliant white breaking crest foam
    float sunFactor = clamp(uSunDir.y * 1.4 + 0.35, 0.45, 1.0);
    vec3 aquaBase = vec3(0.14, 0.66, 0.75) * sunFactor;
    vec3 crestWhite = vec3(0.98, 0.995, 1.0) * mix(vec3(1.0), uSunColor, 0.25);
    float foamMix = smoothstep(0.28, 0.76, lace * 0.72 + vCrestHeight * 0.58);
    vec3 col = mix(aquaBase, crestWhite, foamMix);

    gl_FragColor = vec4(col, clamp(alpha * 0.90, 0.0, 0.92));
  }
`;

// =========================================================================
// GPU BOW SPRAY PARTICLE SHADER (Zero CanvasTexture, zero CPU uploads!)
// =========================================================================
const BOW_SPRAY_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uShipSpeed;
  uniform float uPixelRatio;
  uniform float uWaveHeight;

  attribute vec4 aSeed;   // x: phase [0..1], y: side (-1/+1), z: stemOffset [0..1], w: sizeRand [0..1]
  attribute vec3 aVel;    // x: extraBack, y: upSpeed, z: outSpeed

  varying float vAlpha;
  varying float vSeed;

  void main() {
    float lifeDur = 1.15 + aSeed.w * 0.85;
    float age = fract(uTime / lifeDur + aSeed.x);
    float t = age * lifeDur;

    // Emission strictly along the bow cutting stem (x = 158.8 .. 144.0) right outside waterline hull
    float emitX = 159.0 - aSeed.z * 14.5;
    float hullW = 0.65 + pow(aSeed.z, 0.78) * 6.2;
    float emitZ = aSeed.y * (hullW + 0.55);

    // Ballistic arc upward & outward + 28 kt relative wind sweeping spray aft (-X)
    float px = emitX - (uShipSpeed * 0.78 + aVel.x) * t;
    float py = 0.65 + aVel.y * (0.75 + 0.30 * uWaveHeight) * t - 3.6 * t * t;
    float pz = emitZ + aSeed.y * (aVel.z * t * (1.0 - 0.32 * age));

    vec4 mvPos = modelViewMatrix * vec4(px, max(0.15, py), pz, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Softly billow & expand as mist dissipates in the wind
    float worldSize = (2.6 + aSeed.w * 3.2) * (0.45 + age * 1.45);
    gl_PointSize = clamp(worldSize * uPixelRatio * (340.0 / max(8.0, -mvPos.z)), 2.0, 96.0);

    float fadeIn = smoothstep(0.0, 0.14, age);
    float fadeOut = 1.0 - smoothstep(0.32, 1.0, age);
    vAlpha = fadeIn * fadeOut * 0.42;
    vSeed = aSeed.x * 13.7 + aSeed.w * 5.3;
  }
`;

const BOW_SPRAY_FRAG = /* glsl */ `
  uniform vec3 uSunColor;
  uniform float uXray;

  varying float vAlpha;
  varying float vSeed;

  void main() {
    float xrayFade = 1.0 - smoothstep(0.04, 0.38, uXray);
    if (xrayFade < 0.01) discard;

    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Multi-lobe soft organic spray puff (zero hard circle edge!)
    float ang = atan(p.y, p.x);
    float wisp = 0.78 + 0.22 * sin(ang * 3.0 + vSeed) * cos(ang * 2.0 - vSeed * 0.7);
    float radial = pow(max(0.0, 1.0 - r / wisp), 1.85);
    float alpha = radial * vAlpha * xrayFade;
    if (alpha < 0.008) discard;

    vec3 sprayCol = mix(vec3(0.84, 0.94, 0.98), vec3(0.99, 0.995, 1.0), radial) * mix(vec3(1.0), uSunColor, 0.24);
    gl_FragColor = vec4(sprayCol, alpha);
  }
`;

/**
 * Builds port & starboard 3D bow-wave ribbon geometry conforming cleanly to evalNimitzHullZ(x, 0)
 * with a small outward offset so it never clips the red anti-fouling lower hull.
 */
function buildBowWaveGeometry() {
  const segX = 40;
  const segW = 10;
  const xStart = 159.6;
  const xEnd = 68.0;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (const side of [1, -1]) {
    const baseVert = positions.length / 3;
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0 = bow stem, 1 = aft shoulder
      const x = xStart + (xEnd - xStart) * u;
      const h = evalNimitzHullZ(Math.min(x, 158.9), 0.0);
      const hullEdgeZ = side > 0 ? h.zStbd : h.zPort;
      // Inner root sits 0.38 m outside waterline hull; outer ribbon flares smoothly along Kelvin bow cone
      const innerZ = hullEdgeZ + side * (0.38 + (1.0 - u) * 0.22);
      const ribbonWidth = 5.5 + u * 21.0;

      for (let iw = 0; iw <= segW; iw++) {
        const v = iw / segW; // 0 = hull edge, 1 = outer sea edge
        const z = innerZ + side * (v * ribbonWidth);
        positions.push(x, 0.0, z);
        uvs.push(u, v);
      }
    }

    const stride = segW + 1;
    for (let ix = 0; ix < segX; ix++) {
      for (let iw = 0; iw < segW; iw++) {
        const a = baseVert + ix * stride + iw;
        const b = a + 1;
        const c = a + stride + 1;
        const d = a + stride;
        if (side > 0) {
          indices.push(a, b, c, a, c, d);
        } else {
          indices.push(a, d, c, a, c, b);
        }
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds deterministic seeded bow-spray particle attributes (112 lightweight mist puffs).
 */
function buildBowSprayGeometry(count = 112) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const vels = new Float32Array(count * 3);

  // Deterministic LCG so spray looks consistent and never flickers across rebuilds
  let s = 13379;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    positions[i * 3] = 155;
    positions[i * 3 + 1] = 1.5;
    positions[i * 3 + 2] = 0;

    seeds[i * 4] = i / count + rand() * (1 / count); // evenly distributed life phase
    seeds[i * 4 + 1] = i % 2 === 0 ? 1 : -1;         // alternating starboard / port
    seeds[i * 4 + 2] = Math.pow(rand(), 1.35);       // denser right at bow stem tip
    seeds[i * 4 + 3] = rand();                       // size & lifetime jitter

    vels[i * 3] = 1.5 + rand() * 5.0;                // extra aft wind drift
    vels[i * 3 + 1] = 3.2 + rand() * 3.8;            // upward splash impulse
    vels[i * 3 + 2] = 4.2 + rand() * 5.8;            // outward lateral spray velocity
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aVel', new THREE.BufferAttribute(vels, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(145, 3, 0), 45);
  return geo;
}

export function createNimitzOcean(scene) {
  const group = new THREE.Group();
  group.name = 'oceanEnvironment';

  const sunDir = new THREE.Vector3(0.5, 0.6, 0.5).normalize();
  const cruiseSpeedMs = NIMITZ_SPECS.identity.cruiseSpeedKt * KT_TO_MS;

  // 1. Seamless Sky-Dome
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Vector3(0.09, 0.28, 0.58) },
      uHorizonColor: { value: new THREE.Vector3(0.64, 0.80, 0.94) },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(0xfff6e5) }
    }
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(6200, 32, 20), skyMat);
  skyDome.frustumCulled = false;
  group.add(skyDome);

  // 2. High-Performance Multi-Layer Ocean Surface (Cellular Foam + 19° Kelvin V-Wake + Prop-Wash)
  const oceanGeo = new THREE.PlaneGeometry(11500, 11500, 136, 136);
  oceanGeo.rotateX(-Math.PI / 2);

  const oceanMat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
      uShipSpeed: { value: cruiseSpeedMs },
      uWaveHeight: { value: 1.0 },
      uWaveChop: { value: 1.0 },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(0xfff6e5) },
      uSkyTop: { value: new THREE.Vector3(0.09, 0.28, 0.58) },
      uHorizonColor: { value: new THREE.Vector3(0.64, 0.80, 0.94) },
      uWaterDeep: { value: new THREE.Vector3(0.015, 0.09, 0.19) },
      uWaterShallow: { value: new THREE.Vector3(0.04, 0.22, 0.34) },
      uFogDensity: { value: 0.00055 },
      uXray: { value: 0.0 }
    }
  });

  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = 0;
  oceanMesh.renderOrder = 0;
  oceanMesh.frustumCulled = false;
  group.add(oceanMesh);

  // 3. Sculpted 3D Bow Wave Crest (Port & Starboard curling shoulders, zero Z-fighting!)
  const bowWaveMat = new THREE.ShaderMaterial({
    vertexShader: BOW_WAVE_VERT,
    fragmentShader: BOW_WAVE_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    uniforms: {
      uTime: { value: 0 },
      uShipSpeed: { value: cruiseSpeedMs },
      uWaveHeight: { value: 1.0 },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(0xfff6e5) },
      uXray: { value: 0.0 }
    }
  });
  const bowWaveMesh = new THREE.Mesh(buildBowWaveGeometry(), bowWaveMat);
  bowWaveMesh.name = 'nimitzBowWave3D';
  bowWaveMesh.position.y = 0.08;
  bowWaveMesh.renderOrder = 2;
  group.add(bowWaveMesh);

  // 4. Lightweight GPU Bow Spray Mist Particles (soft wispy spray at bow stem)
  const bowSprayMat = new THREE.ShaderMaterial({
    vertexShader: BOW_SPRAY_VERT,
    fragmentShader: BOW_SPRAY_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uShipSpeed: { value: cruiseSpeedMs },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
      uWaveHeight: { value: 1.0 },
      uSunColor: { value: new THREE.Color(0xfff6e5) },
      uXray: { value: 0.0 }
    }
  });
  const bowSprayPoints = new THREE.Points(buildBowSprayGeometry(112), bowSprayMat);
  bowSprayPoints.name = 'nimitzBowSpray';
  bowSprayPoints.renderOrder = 3;
  bowSprayPoints.frustumCulled = false;
  group.add(bowSprayPoints);

  scene.add(group);

  function setXray(amount) {
    const a = Math.max(0, Math.min(1, amount));
    oceanMat.uniforms.uXray.value = a;
    bowWaveMat.uniforms.uXray.value = a;
    bowSprayMat.uniforms.uXray.value = a;
    const needTrans = a > 0.02;
    if (oceanMat.transparent !== needTrans) {
      oceanMat.transparent = needTrans;
      oceanMat.needsUpdate = true;
    }
  }

  function applyWeather(presetId, lights = {}) {
    const p = WEATHER_PRESETS[presetId] || WEATHER_PRESETS.day;
    const elev = p.sunElevationDeg * DEG2RAD;
    const azim = p.sunAzimuthDeg * DEG2RAD;
    sunDir.set(
      Math.cos(elev) * Math.cos(azim),
      Math.sin(elev),
      Math.cos(elev) * Math.sin(azim)
    ).normalize();

    skyMat.uniforms.uTopColor.value.set(...p.skyTop);
    skyMat.uniforms.uHorizonColor.value.set(...p.skyHorizon);
    skyMat.uniforms.uSunDir.value.copy(sunDir);
    skyMat.uniforms.uSunColor.value.setHex(p.sunColor);

    oceanMat.uniforms.uSunDir.value.copy(sunDir);
    oceanMat.uniforms.uSunColor.value.setHex(p.sunColor);
    oceanMat.uniforms.uSkyTop.value.set(...p.skyTop);
    oceanMat.uniforms.uHorizonColor.value.set(...p.skyHorizon);
    oceanMat.uniforms.uWaterDeep.value.set(...p.waterDeep);
    oceanMat.uniforms.uWaterShallow.value.set(...p.waterShallow);
    oceanMat.uniforms.uWaveHeight.value = p.waveHeight;
    oceanMat.uniforms.uWaveChop.value = p.waveChop;
    oceanMat.uniforms.uFogDensity.value = p.fogDensity;

    bowWaveMat.uniforms.uWaveHeight.value = p.waveHeight;
    bowWaveMat.uniforms.uSunDir.value.copy(sunDir);
    bowWaveMat.uniforms.uSunColor.value.setHex(p.sunColor);

    bowSprayMat.uniforms.uWaveHeight.value = p.waveHeight;
    bowSprayMat.uniforms.uSunColor.value.setHex(p.sunColor);

    scene.fog = new THREE.FogExp2(p.fogColor, p.fogDensity * 0.52);

    if (lights.sunLight) {
      lights.sunLight.position.copy(sunDir).multiplyScalar(420);
      lights.sunLight.color.setHex(p.sunColor);
      lights.sunLight.intensity = p.sunIntensity;
    }
    if (lights.hemiLight) {
      lights.hemiLight.color.setHex(p.hemiSky);
      lights.hemiLight.groundColor.setHex(p.hemiGround);
      lights.hemiLight.intensity = p.hemiIntensity;
    }
    if (lights.fillLight) {
      lights.fillLight.position.set(-sunDir.x * 260, 120, -sunDir.z * 260);
      lights.fillLight.color.setHex(p.fillColor || 0x7dd3fc);
      lights.fillLight.intensity = p.fillIntensity ?? 0.55;
    }
    if (lights.renderer) {
      lights.renderer.toneMappingExposure = p.exposure;
    }
  }

  function update(elapsedTime, cameraPos) {
    oceanMat.uniforms.uTime.value = elapsedTime;
    bowWaveMat.uniforms.uTime.value = elapsedTime;
    bowSprayMat.uniforms.uTime.value = elapsedTime;
    // Keep sky dome centered on camera so horizon is always infinitely seamless
    if (cameraPos) {
      skyDome.position.set(cameraPos.x, 0, cameraPos.z);
    }
  }

  function refreshShaders() {
    skyMat.needsUpdate = true;
    oceanMat.needsUpdate = true;
    bowWaveMat.needsUpdate = true;
    bowSprayMat.needsUpdate = true;
    if (typeof window !== 'undefined') {
      bowSprayMat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    }
  }

  return {
    group,
    applyWeather,
    setXray,
    update,
    refreshShaders
  };
}
