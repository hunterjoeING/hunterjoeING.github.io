// USS Nimitz (CVN-68) – Custom GLSL Ocean (Gerstner + FBM + Fresnel + Sun Glitter + Bow/Hull Foam + 1.1 km Wake) & Seamless Sky-Dome

import * as THREE from 'three';
import { DEG2RAD, KT_TO_MS, NIMITZ_SPECS, WEATHER_PRESETS } from './nz-data.js';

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

  // Fast procedural value noise & 4-octave FBM for fine water ripples & foam
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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

    // Crisp dual-lobe sun specular glitter on wave facets
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float specSharp = pow(NdotH, 420.0) * 3.1;
    float specBroad = pow(NdotH, 42.0) * 0.28;
    col += uSunColor * (specSharp + specBroad) * (0.42 + 0.58 * detailFade);

    // =========================================================================
    // ORGANIC SHIP HYDRODYNAMICS: Frothy Bow Wave, Hull Wash & Churning Prop-Wash
    // =========================================================================
    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float absZ = abs(z);
    float foamMask = 0.0;
    float turquoiseTint = 0.0;

    // Multi-scale turbulent foam noises scrolling aft with ship speed
    float foamFbm1 = fbm(vec2(flowXZ.x * 0.08, z * 0.14));
    float foamFbm2 = fbm(vec2(flowXZ.x * 0.22, z * 0.28) + vec2(foamFbm1 * 1.4, -foamFbm1 * 0.9));

    // 1. Tight organic waterline hull wash (hugs tapered bow -> midship -> stern)
    float bowTaper = 1.0 - smoothstep(78.0, 166.5, x);
    float sternTaper = smoothstep(-166.5, -135.0, x);
    float hullHalfW = 20.4 * mix(0.06, 1.0, pow(bowTaper, 0.85)) * mix(0.76, 1.0, sternTaper);
    if (x > -168.0 && x < 170.0) {
      float distFromHull = absZ - hullHalfW;
      float band = exp(-pow(max(0.0, distFromHull) / (3.8 + foamFbm1 * 4.5), 1.6)) * step(-2.5, distFromHull);
      float xMask = smoothstep(-168.0, -152.0, x) * (1.0 - smoothstep(163.0, 170.0, x));
      float lacyWash = smoothstep(0.32, 0.72, foamFbm2 + band * 0.55) * band * xMask;
      foamMask = max(foamMask, lacyWash * 0.85);
      turquoiseTint = max(turquoiseTint, band * xMask * 0.45);
    }

    // 2. Breaking Bow Wave (starts right at bow tip x = +166 m, breaks outward & dissolves organically)
    if (x < 170.0 && x > 55.0) {
      float dxBow = 166.5 - x;
      float bowSpread = 1.8 + dxBow * 0.26 + (foamFbm1 - 0.5) * 6.0;
      float dCrest = abs(absZ - bowSpread);
      float crestW = 2.6 + dxBow * 0.06;
      float bowFade = exp(-dxBow * 0.018) * smoothstep(0.0, 10.0, dxBow);
      float bowBreak = exp(-(dCrest * dCrest) / (crestW * crestW)) * bowFade;
      float frothyBow = smoothstep(0.28, 0.72, foamFbm2 + bowBreak * 0.65) * bowBreak;
      foamMask = max(foamMask, frothyBow * 0.92);
    }

    // 3. Churning Stern Prop-Wash Wake (originates cleanly behind transom x = -163 m, widens & fades softly)
    if (x < -158.0 && x > -1250.0) {
      float dxStern = -162.0 - x;
      float wakeHalfW = 15.5 + dxStern * 0.044 + (foamFbm1 - 0.5) * (6.0 + dxStern * 0.018);
      float edgeMask = 1.0 - smoothstep(wakeHalfW * 0.42, wakeHalfW * 1.08, absZ);
      float sternFade = exp(-dxStern * 0.0021) * smoothstep(-158.0, -168.0, x);

      // Churning twin-screw turbulent plumes & aerated turquoise trail
      float streakA = fbm(vec2(flowXZ.x * 0.032, z * 0.11 + sin(x * 0.015) * 0.35));
      float streakB = fbm(vec2(flowXZ.x * 0.095, z * 0.24) + vec2(streakA * 1.6, 0.0));
      float centerChurn = smoothstep(0.34, 0.76, streakA * 0.6 + streakB * 0.55) * edgeMask * sternFade;

      // Soft feathered turbulent outer wake borders (organic, never sharp straight lines)
      float borderDist = abs(absZ - wakeHalfW * 0.78);
      float borderBand = exp(-pow(borderDist / (4.5 + dxStern * 0.02), 2.0)) * sternFade;
      float borderFoam = smoothstep(0.42, 0.78, streakB + borderBand * 0.45) * borderBand * 0.55;

      foamMask = max(foamMask, clamp(centerChurn * 0.88 + borderFoam, 0.0, 0.94));
      turquoiseTint = max(turquoiseTint, edgeMask * sternFade * (0.55 + 0.35 * streakA));
    }

    // 4. Natural wind whitecaps on steep swell crests
    float whitecap = smoothstep(0.58, 1.25, vCrest * uWaveChop + nDetail * 0.5 - 0.34) * 0.44 * detailFade;
    foamMask = clamp(max(foamMask, whitecap), 0.0, 1.0);

    // Aerated turquoise prop-wash tint & realistic sunlit sea foam
    vec3 aeratedWater = vec3(0.11, 0.46, 0.58) * (0.48 + 0.52 * sunWrap);
    col = mix(col, aeratedWater, turquoiseTint * 0.58);

    vec3 foamColor = mix(vec3(0.74, 0.83, 0.90), vec3(0.98, 0.99, 1.0), sunWrap);
    foamColor *= mix(vec3(1.0), uSunColor, 0.28);
    col = mix(col, foamColor, clamp(foamMask * 0.9, 0.0, 0.94));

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

export function createNimitzOcean(scene) {
  const group = new THREE.Group();
  group.name = 'oceanEnvironment';

  const sunDir = new THREE.Vector3(0.5, 0.6, 0.5).normalize();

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

  // 2. High-Performance Multi-Layer Ocean Surface
  const oceanGeo = new THREE.PlaneGeometry(11500, 11500, 136, 136);
  oceanGeo.rotateX(-Math.PI / 2);

  const oceanMat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
      uShipSpeed: { value: NIMITZ_SPECS.identity.cruiseSpeedKt * KT_TO_MS },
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
  oceanMesh.frustumCulled = false;
  group.add(oceanMesh);

  scene.add(group);

  function setXray(amount) {
    const a = Math.max(0, Math.min(1, amount));
    oceanMat.uniforms.uXray.value = a;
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
    // Keep sky dome centered on camera so horizon is always infinitely seamless
    if (cameraPos) {
      skyDome.position.set(cameraPos.x, 0, cameraPos.z);
    }
  }

  return {
    group,
    applyWeather,
    setXray,
    update
  };
}
