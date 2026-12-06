// Grumman F-14D Super Tomcat – Procedural PBR Material & Texture Factory
// Works both in Browser (full Canvas PBR maps) and Node.js geometry tests (fallback flat PBR).

import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d') };
}

function makeTex(canvas, { rx = 1, ry = 1, srgb = false } = {}) {
  return canvasToSafeDataTexture(THREE, canvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    repeat: [rx, ry],
    anisotropy: 6,
    colorSpace: srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace,
    isDataMap: !srgb
  });
}

/**
 * Procedural US Navy Tactical Ghost Grey (FS 36320 / 36375) aircraft skin
 * with authentic recessed panel lines, access hatches, subtle weathering & rivets.
 */
function createNavySkinMaps() {
  const S = 512;
  const bundle = makeCanvas(S, S);
  if (!bundle) return {};
  const rgh = makeCanvas(S, S);
  const bmp = makeCanvas(S, S);
  const rand = mulberry32(141401);

  const gC = bundle.ctx;
  const gR = rgh.ctx;
  const gB = bmp.ctx;

  // Base US Navy Tactical Ghost Grey
  gC.fillStyle = '#7e8894';
  gC.fillRect(0, 0, S, S);
  gR.fillStyle = '#b4b4b4'; // ~0.70 matte tactical finish
  gR.fillRect(0, 0, S, S);
  gB.fillStyle = '#808080';
  gB.fillRect(0, 0, S, S);

  // Subtle salt-air carrier weathering patches
  for (let i = 0; i < 650; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const w = 12 + rand() * 44;
    const h = 4 + rand() * 14;
    const shade = 116 + Math.floor(rand() * 24);
    gC.fillStyle = `rgba(${shade}, ${shade + 7}, ${shade + 14}, 0.14)`;
    gC.fillRect(x, y, w, h);
    const rv = 148 + Math.floor(rand() * 55);
    gR.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.22)`;
    gR.fillRect(x, y, w, h);
  }

  // Aircraft panel grid (longitudinal & transverse seams)
  const stepX = 128;
  const stepY = 128;
  for (let x = 0; x < S; x += stepX) {
    gC.fillStyle = 'rgba(35, 42, 52, 0.52)';
    gC.fillRect(x, 0, 2, S);
    gC.fillStyle = 'rgba(182, 194, 208, 0.22)';
    gC.fillRect(x + 2, 0, 1.5, S);
    gB.fillStyle = '#383838';
    gB.fillRect(x, 0, 2, S);
    // Rivet rows beside vertical seams
    for (let y = 10; y < S; y += 16) {
      gB.fillStyle = '#585858';
      gB.fillRect(x + 5, y, 2, 2);
      gB.fillRect((x - 6 + S) % S, y, 2, 2);
    }
  }
  for (let y = 0; y < S; y += stepY) {
    gC.fillStyle = 'rgba(35, 42, 52, 0.46)';
    gC.fillRect(0, y, S, 2);
    gB.fillStyle = '#3c3c3c';
    gB.fillRect(0, y, S, 2);
    for (let x = 10; x < S; x += 16) {
      gB.fillStyle = '#5c5c5c';
      gB.fillRect(x, y + 5, 2, 2);
    }
  }

  // Maintenance inspection hatches
  for (let i = 0; i < 6; i++) {
    const hx = 22 + Math.floor(rand() * 3) * 128;
    const hy = 22 + Math.floor(rand() * 3) * 128;
    gC.strokeStyle = 'rgba(40, 48, 60, 0.45)';
    gC.lineWidth = 1.5;
    gC.strokeRect(hx, hy, 42, 26);
    gB.strokeStyle = '#484848';
    gB.strokeRect(hx, hy, 42, 26);
  }

  return {
    map: makeTex(bundle.canvas, { rx: 3, ry: 3, srgb: true }),
    roughnessMap: makeTex(rgh.canvas, { rx: 3, ry: 3 }),
    bumpMap: makeTex(bmp.canvas, { rx: 3, ry: 3 })
  };
}

/**
 * Procedural Milled Raw Titanium (Ti-6Al-4V Wing Box) with CNC milling grain & welds.
 */
function createTitaniumMaps() {
  const S = 256;
  const col = makeCanvas(S, S);
  if (!col) return {};
  const rgh = makeCanvas(S, S);
  const rand = mulberry32(141402);

  const gC = col.ctx;
  const gR = rgh.ctx;
  gC.fillStyle = '#9aa1a8';
  gC.fillRect(0, 0, S, S);
  gR.fillStyle = '#686868';
  gR.fillRect(0, 0, S, S);

  // Brushed directional CNC milling marks
  for (let i = 0; i < 1200; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const len = 16 + rand() * 58;
    const v = 136 + Math.floor(rand() * 38);
    gC.fillStyle = `rgba(${v + 4}, ${v + 2}, ${v - 2}, 0.18)`;
    gC.fillRect(x, y, len, 1.3);
    const rv = 70 + Math.floor(rand() * 64);
    gR.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.25)`;
    gR.fillRect(x, y, len, 1.5);
  }

  return {
    map: makeTex(col.canvas, { rx: 2, ry: 2, srgb: true }),
    roughnessMap: makeTex(rgh.canvas, { rx: 2, ry: 2 })
  };
}

/**
 * Procedural Heat-Annealed Titanium / Inconel (blued-bronze temper bands on nozzle petals).
 */
function createHeatAnnealedMaps() {
  const S = 256;
  const col = makeCanvas(S, S);
  if (!col) return {};
  const rgh = makeCanvas(S, S);
  const gC = col.ctx;
  const gR = rgh.ctx;

  // Longitudinal thermal temper gradient: dark steel → bronze-gold → heat-blued violet-slate → soot edge
  const grad = gC.createLinearGradient(0, 0, S, 0);
  grad.addColorStop(0.00, '#4d535c');
  grad.addColorStop(0.28, '#665b50');
  grad.addColorStop(0.55, '#595568');
  grad.addColorStop(0.80, '#444b5e');
  grad.addColorStop(1.00, '#2c2f36');
  gC.fillStyle = grad;
  gC.fillRect(0, 0, S, S);

  // Subtle brushed axial streaks
  const rand = mulberry32(141403);
  for (let i = 0; i < 600; i++) {
    const x = rand() * S;
    const y = rand() * S;
    gC.fillStyle = `rgba(210, 195, 175, ${0.04 + rand() * 0.08})`;
    gC.fillRect(x, y, 22 + rand() * 44, 1.4);
  }

  const rGrad = gR.createLinearGradient(0, 0, S, 0);
  rGrad.addColorStop(0.0, '#626262');
  rGrad.addColorStop(0.6, '#505050');
  rGrad.addColorStop(1.0, '#888888');
  gR.fillStyle = rGrad;
  gR.fillRect(0, 0, S, S);

  return {
    map: makeTex(col.canvas, { rx: 1, ry: 1, srgb: true }),
    roughnessMap: makeTex(rgh.canvas, { rx: 1, ry: 1 })
  };
}

/**
 * Creates the full curated PBR material library for the F-14D Super Tomcat.
 */
export function createF14Materials() {
  const navyMaps = createNavySkinMaps();
  const tiMaps = createTitaniumMaps();
  const heatMaps = createHeatAnnealedMaps();

  const mats = {
    // Primary US Navy Low-Vis Ghost Grey exterior skin
    navyGreyUpper: new THREE.MeshStandardMaterial({
      color: 0x8d97a4,
      roughness: 0.62,
      metalness: 0.16,
      bumpScale: 0.008,
      ...navyMaps
    }),
    navyGreyLower: new THREE.MeshStandardMaterial({
      color: 0xa6b0bc,
      roughness: 0.66,
      metalness: 0.12,
      bumpScale: 0.006,
      ...navyMaps
    }),
    // Anti-glare cockpit nose panel & dark tactical accents
    antiGlareBlack: new THREE.MeshStandardMaterial({
      color: 0x222730,
      roughness: 0.82,
      metalness: 0.10
    }),
    // Radome dielectric fiberglass tip
    radomeTan: new THREE.MeshStandardMaterial({
      color: 0x6f747b,
      roughness: 0.54,
      metalness: 0.08
    }),
    // VF-31 Tomcatters-inspired crimson accent stripe on twin vertical fins
    squadronRed: new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      roughness: 0.44,
      metalness: 0.15
    }),
    // Milled Ti-6Al-4V Titanium Wing Box (raw warm metallic titanium!)
    titaniumBox: new THREE.MeshStandardMaterial({
      color: 0xb8bec6,
      roughness: 0.34,
      metalness: 0.84,
      ...tiMaps
    }),
    // Forged dark titanium lugs & structural bulkheads
    titaniumDark: new THREE.MeshStandardMaterial({
      color: 0x67707c,
      roughness: 0.38,
      metalness: 0.82
    }),
    // Hardened chrome / hydraulic screw-jack rods & pivot pins
    chromeRod: new THREE.MeshStandardMaterial({
      color: 0xe6edf5,
      roughness: 0.12,
      metalness: 0.96
    }),
    // Hydraulic cylinder housing (anodized aerospace steel/blue-gold hardware)
    hydraulicHousing: new THREE.MeshStandardMaterial({
      color: 0x3b6ea5,
      roughness: 0.32,
      metalness: 0.78
    }),
    // Brass/bronze bearings & actuator clevis bushings
    bronzeBearing: new THREE.MeshStandardMaterial({
      color: 0xc29248,
      roughness: 0.28,
      metalness: 0.88
    }),
    // Inflatable wing-glove seal bags (matte heavy neoprene rubber)
    sealBagRubber: new THREE.MeshStandardMaterial({
      color: 0x282c33,
      roughness: 0.88,
      metalness: 0.06
    }),
    // Intake interior dark anthracite duct lining (light-tight, DoubleSide)
    intakeInterior: new THREE.MeshStandardMaterial({
      color: 0x262c36,
      roughness: 0.82,
      metalness: 0.18,
      side: THREE.DoubleSide
    }),
    // Deep matte anthracite liner for light-tight exterior intake interior & bleed shafts
    intakeDarkLiner: new THREE.MeshStandardMaterial({
      color: 0x1a1f27,
      roughness: 0.88,
      metalness: 0.12,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1
    }),
    // Flush exterior upper intake door skin calibrated to GLB F14_Livery_topbottom1 white/light-grey tactical paint
    intakeTopSkin: new THREE.MeshStandardMaterial({
      color: new THREE.Color()
        .setRGB(170 / 255, 170 / 255, 180 / 255, THREE.SRGBColorSpace)
        .multiply(new THREE.Color(0.80, 0.84, 0.88)),
      roughness: 0.60,
      metalness: 0.16,
      envMapIntensity: 0.85,
      side: THREE.FrontSide
    }),
    // Dark slightly metallic F110 compressor/fan face backing disc inside intake duct
    intakeFanDisc: new THREE.MeshStandardMaterial({
      color: 0x2a323e,
      roughness: 0.42,
      metalness: 0.72,
      side: THREE.DoubleSide
    }),
    // Supersonic AICS intake ramps (lighter machined grey-titanium so clearly visible in shadow)
    intakeRamp: new THREE.MeshStandardMaterial({
      color: 0x8692a2,
      roughness: 0.36,
      metalness: 0.70,
      side: THREE.DoubleSide
    }),
    // F110 Engine cold fan blades & titanium compressor rotors
    fanTitanium: new THREE.MeshStandardMaterial({
      color: 0x9aa5b4,
      roughness: 0.26,
      metalness: 0.90
    }),
    // Engine outer casing / nacelle titanium shell
    engineCasing: new THREE.MeshStandardMaterial({
      color: 0x6c7582,
      roughness: 0.38,
      metalness: 0.80,
      side: THREE.DoubleSide
    }),
    // High-pressure compressor stators & core casing (steel/nickel alloy)
    hpcAlloy: new THREE.MeshStandardMaterial({
      color: 0x868c94,
      roughness: 0.32,
      metalness: 0.86,
      side: THREE.DoubleSide
    }),
    // Concentric shafts (N1 inner steel vs N2 outer gold-tinted titanium sleeve for instant visual distinction!)
    shaftN1: new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      roughness: 0.22,
      metalness: 0.88
    }),
    shaftN2: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.26,
      metalness: 0.86,
      side: THREE.DoubleSide
    }),
    // Hot Inconel turbine blades, combustor liner & flameholders
    inconelHot: new THREE.MeshStandardMaterial({
      color: 0x564b47,
      roughness: 0.42,
      metalness: 0.82,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0.0,
      side: THREE.DoubleSide
    }),
    // Heat-blued/bronze annealed variable nozzle petals ("Turkey Feathers")
    nozzlePetal: new THREE.MeshStandardMaterial({
      color: 0x8e8b95,
      roughness: 0.34,
      metalness: 0.88,
      ...heatMaps
    }),
    // Cutaway engineering section rim (high-contrast aviation red-orange section edge)
    cutawayRim: new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.48,
      metalness: 0.25
    }),
    // Cockpit canopy glass (clear tinted gold-green aerospace acrylic, fast clearcoat reflection)
    canopyGlass: new THREE.MeshPhysicalMaterial({
      color: 0x8ec5dd,
      roughness: 0.05,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    }),
    // HUD green combiner glow
    hudGlass: new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    // AN/APG-71 Planar Array Radar Dish (metallic gold-copper slotted waveguide)
    radarDish: new THREE.MeshStandardMaterial({
      color: 0xd4a44a,
      roughness: 0.28,
      metalness: 0.90
    }),
    // Arrestor hook hazard stripes (black/white steel)
    hookSteel: new THREE.MeshStandardMaterial({
      color: 0x333a44,
      roughness: 0.46,
      metalness: 0.72
    }),
    // X-Ray translucent smoke-slate shell material (fallback standard physical)
    xrayShell: new THREE.MeshPhysicalMaterial({
      color: 0x7a8ca3,
      roughness: 0.28,
      metalness: 0.15,
      transparent: true,
      opacity: 0.20,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    // Fresnel-enhanced Technical X-Ray Ghost Shader for GLB outer hull (crisp grazing-angle blueprint rim)
    xrayShellFresnel: new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uBaseColor: { value: new THREE.Color(0x6482a3) },
        uRimColor: { value: new THREE.Color(0x93d5ff) },
        uBaseOpacity: { value: 0.10 },
        uRimOpacity: { value: 0.56 },
        uRimPower: { value: 2.1 }
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uBaseColor;
        uniform vec3 uRimColor;
        uniform float uBaseOpacity;
        uniform float uRimOpacity;
        uniform float uRimPower;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec3 n = normalize(vNormalView);
          vec3 v = normalize(vViewPos);
          float ndotv = abs(dot(n, v));
          float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), uRimPower);
          vec3 col = mix(uBaseColor, uRimColor, fresnel);
          float alpha = mix(uBaseOpacity, uRimOpacity, fresnel);
          gl_FragColor = vec4(col, alpha);
        }
      `
    }),
    xrayWire: new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.22
    }),
    // Glowing combustor & afterburner hardware emitters (HDR > 1.0 for selective bloom!)
    combustorGlow: new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 0.92, 0.18),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    }),
    flameholderGlow: new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.6, 1.35, 0.42),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    })
  };

  return mats;
}
