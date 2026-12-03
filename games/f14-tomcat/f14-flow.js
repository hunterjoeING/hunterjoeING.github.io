// Grumman F-14D Super Tomcat – Duct-Bounded Thermodynamic Gas Flow,
// Volumetric Afterburner Plasma & Pulsating Supersonic Mach Diamonds (Shock Diamonds)

import * as THREE from 'three';
import {
  F14_SPECS,
  intakeCeilingYAt,
  engineChannelBoundsAt
} from './f14-specs.js';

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

const C_COLD_AIR = new THREE.Color(0x38bdf8);   // Cold intake air (cyan-blue)
const C_SHOCK_AIR = new THREE.Color(0x22d3ee);  // Oblique-shock compressed air
const C_BYPASS = new THREE.Color(0x2dd4bf);     // Cool bypass stream (teal)
const C_HPC_MID = new THREE.Color(0xa3e635);    // Mid-HPC compression (green-yellow)
const C_HPC_HOT = new THREE.Color(0xf59e0b);    // HPC exit ~550°C (amber-gold)
const C_COMBUST = new THREE.Color(0xff4d12);    // Combustor ignition ~1550°C (vivid orange-red)
const C_TURBINE = new THREE.Color(0xff8c24);    // Turbine expansion (bright orange)
const C_AB_WHITE = new THREE.Color(0xfff5d6);   // Afterburner incandescent core (white-gold)
const C_AB_VIOLET = new THREE.Color(0x818cf8);  // Supersonic shock-diamond violet-blue

/**
 * Creates a volumetric custom GLSL supersonic afterburner plume with pulsating Mach Diamonds.
 */
function createPlumeMesh(isInternalAugmentor = false) {
  const geo = isInternalAugmentor
    ? new THREE.CylinderGeometry(0.42, 0.34, 1.0, 28, 12, true)
    : new THREE.CylinderGeometry(0.18, 0.48, 1.0, 32, 24, true);

  // Cylinder axis +Y -> rotateZ(+PI/2) puts top (+0.5) at -X (aft) and bottom (-0.5) at +X (front)!
  geo.rotateZ(Math.PI / 2);
  // Shift so x = 0 is the front attachment plane and plume extends from x = 0 to x = -1.0!
  geo.translate(-0.5, 0, 0);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    uniforms: {
      uTime: { value: 0 },
      uAB: { value: 0 },
      uDry: { value: 0.5 },
      uMach: { value: 0.85 },
      uInternal: { value: isInternalAugmentor ? 1.0 : 0.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      uniform float uTime;
      uniform float uAB;
      uniform float uInternal;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Subtle supersonic pressure-cell radial expansion/contraction along plume!
        if (uInternal < 0.5) {
          float cells = 5.0 + uAB * 2.5;
          float pulse = sin(uv.y * 3.14159 * 2.0 * cells - uTime * 22.0);
          float swell = 1.0 + 0.085 * pulse * (0.4 + 0.6 * uAB) * smoothstep(0.0, 0.15, uv.y) * smoothstep(1.0, 0.2, uv.y);
          pos.yz *= swell;
        }
        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }`,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      uniform float uTime;
      uniform float uAB;
      uniform float uDry;
      uniform float uMach;
      uniform float uInternal;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // vUv.y = 0 at nozzle exit (front), 1 at plume tip (aft)
        float axial = vUv.y;
        float fresnel = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.65);

        if (uInternal > 0.5) {
          // Internal augmentor tube roaring flame behind V-gutter flameholders
          float turb = noise(vec2(vUv.x * 16.0, axial * 10.0 - uTime * 24.0));
          float env = smoothstep(0.0, 0.18, axial) * smoothstep(1.0, 0.85, axial);
          vec3 col = mix(vec3(1.6, 0.45, 0.05), vec3(2.8, 1.85, 0.72), turb * uAB);
          float alpha = env * (0.35 + 0.55 * turb) * uAB * 0.78 * (0.45 + 0.55 * fresnel);
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // External supersonic exhaust plume + pulsating Mach Diamonds!
        float turb = 0.65 * noise(vec2(vUv.x * 14.0, axial * 12.0 - uTime * 34.0))
                   + 0.35 * noise(vec2(vUv.x * 28.0, axial * 24.0 - uTime * 48.0));

        float fadeStart = smoothstep(0.0, 0.04, axial);
        float fadeEnd = smoothstep(1.0, 0.12, axial);

        // Standing periodic shock-diamond wave cells along the exhaust jet
        float cellFreq = 5.5 + uAB * 2.0;
        float cellWave = 0.5 + 0.5 * cos(axial * 6.28318 * cellFreq - 0.5 - sin(uTime * 19.0) * 0.25);
        float diamondCore = pow(cellWave, 5.5) * smoothstep(0.92, 0.04, axial);
        float shockRim = pow(cellWave, 2.2) * smoothstep(0.95, 0.08, axial);

        // Dry military heat plume vs. roaring Afterburner Mach-Diamond plume
        vec3 dryCol = mix(vec3(1.15, 0.42, 0.08), vec3(0.55, 0.28, 0.15), axial);
        vec3 abOuter = mix(vec3(2.2, 0.82, 0.16), vec3(0.52, 0.48, 1.85), shockRim * 0.65 + axial * 0.35);
        vec3 abCore = vec3(3.1, 2.55, 1.55) * diamondCore * 1.35;

        vec3 col = mix(dryCol, abOuter + abCore, smoothstep(0.02, 0.25, uAB));

        float intensity = mix(uDry * 0.24, 0.42 + 0.62 * uAB, smoothstep(0.0, 0.15, uAB));
        float alpha = fadeStart * fadeEnd * (0.35 + 0.65 * fresnel) * (0.62 + 0.38 * turb + diamondCore * 0.85 * uAB) * intensity;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }`
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 5;
  return { mesh, material: mat };
}

/**
 * Creates glowing inner Mach-Diamond diamond-octahedron shock nodes inside the exhaust plume.
 */
function createMachDiamondNodes(count = 6) {
  const group = new THREE.Group();
  const nodes = [];
  const geo = new THREE.OctahedronGeometry(0.18, 1);
  // Stretch slightly along X (flow axis) for sharp aerodynamic shock-diamond silhouette
  geo.scale(1.85, 0.82, 0.82);

  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.9, 2.25, 1.35),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    });
    const m = new THREE.Mesh(geo, mat);
    m.renderOrder = 6;
    group.add(m);
    nodes.push({ mesh: m, mat, index: i });
  }
  return { group, nodes };
}

/**
 * Evaluates the exact 3D position and thermodynamic RGB color for a single flow particle.
 * Exported so Node.js geometry tests can verify 100% duct containment across all flight states!
 */
export function evaluateFlowParticle(p, telemetry, elapsedTime, outPos, outCol) {
  const inc = F14_SPECS.intake;
  const eng = F14_SPECS.engine;
  const st = eng.stations;
  const ramps = telemetry.ramps;
  const nozzle = telemetry.nozzle;
  const abFrac = telemetry.abFraction;
  const dryFrac = telemetry.dryFraction;

  // Longitudinal extent depends on Afterburner length
  const xStart = 5.45;
  const xExhaustEnd = st.nozzleExitX - (2.4 + 4.8 * abFrac);
  const totalLen = xStart - xExhaustEnd;
  const x = xStart - p.s * totalLen;

  const nacelleZ = p.side * inc.nacelleZ;
  let y = inc.centerY;
  let z = nacelleZ;

  if (x > inc.rampStartX) {
    // Zone 0: Free-stream intake approach (slightly converges toward intake opening)
    const f = Math.min(1, (x - inc.rampStartX) / (xStart - inc.rampStartX));
    const halfH = inc.ductHeight * 0.44 * (1 + 0.14 * f);
    const halfW = inc.ductWidth * 0.44 * (1 + 0.12 * f);
    y = inc.centerY + p.uY * halfH;
    z = nacelleZ + p.uZ * halfW;
    outCol.copy(C_COLD_AIR);
  } else if (x >= inc.rampEndX) {
    // Zone 1: Supersonic Ramp Bay – strictly bounded between floorY and moving ramp ceiling!
    const ceilY = intakeCeilingYAt(x, ramps) - 0.04;
    const floorY = inc.floorY + 0.04;
    const uNorm = p.uY * 0.5 + 0.5; // [0..1]
    y = floorY + uNorm * Math.max(0.12, ceilY - floorY);
    z = nacelleZ + p.uZ * (inc.ductWidth * 0.43);

    // Subtle shift to electric cyan after crossing oblique shockwaves
    const shockMix = telemetry.mach > 1.0 ? Math.min(1, (inc.rampStartX - x) / 1.8) * ramps.supFactor : 0;
    outCol.copy(C_COLD_AIR).lerp(C_SHOCK_AIR, shockMix);
  } else if (x >= inc.diffuserEndX) {
    // Zone 2: Subsonic Diffuser (smooth blend from rectangular ramp exit to circular fan face)
    const f = (inc.diffuserStartX - x) / (inc.diffuserStartX - inc.diffuserEndX);
    const blend = f * f * (3 - 2 * f);

    const rectY = inc.centerY + p.uY * (inc.ductHeight * 0.42);
    const rectZ = p.uZ * (inc.ductWidth * 0.42);

    const bounds = engineChannelBoundsAt(st.fanStartX, p.isBypass, nozzle);
    const r = bounds.rMin + p.uR * (bounds.rMax - bounds.rMin);
    const circY = inc.centerY + Math.sin(p.theta) * r;
    const circZ = Math.cos(p.theta) * r;

    y = rectY + (circY - rectY) * blend;
    z = nacelleZ + (rectZ + (circZ - rectZ) * blend);
    outCol.copy(C_COLD_AIR).lerp(C_SHOCK_AIR, ramps.supFactor * 0.65);
  } else if (x >= st.nozzleExitX) {
    // Zone 3: Inside F110-GE-400 Engine (Fan -> Bypass / HPC -> Combustor -> HPT/LPT -> Augmentor -> Nozzle)
    const bounds = engineChannelBoundsAt(x, p.isBypass, nozzle);
    const r = bounds.rMin + p.uR * (bounds.rMax - bounds.rMin);

    // Helical rotor swirl driven by fan & compressor stages
    const swirlDir = p.side;
    const swirlRate = p.isBypass ? 1.8 : 4.2;
    const swirl = swirlDir * (st.fanStartX - x) * swirlRate * (0.25 + 0.75 * dryFrac);
    const ang = p.theta + swirl;

    y = eng.centerY + Math.sin(ang) * r;
    z = nacelleZ + Math.cos(ang) * r;

    // Thermodynamic color mapping along exact F110 stations!
    if (x >= st.fanEndX) {
      outCol.copy(C_COLD_AIR).lerp(C_BYPASS, p.isBypass ? 0.55 : 0.25);
    } else if (p.isBypass && x >= st.lptEndX) {
      // Cool bypass annular stream stays cool cyan-teal along outer duct
      outCol.copy(C_COLD_AIR).lerp(C_BYPASS, 0.85);
    } else if (x >= st.hpcEndX) {
      // HPC compression: Cyan -> Green-Yellow -> Amber-Gold as pressure rises 30:1
      const fHpc = (st.hpcStartX - x) / (st.hpcStartX - st.hpcEndX);
      if (fHpc < 0.5) {
        outCol.copy(C_BYPASS).lerp(C_HPC_MID, fHpc * 2.0);
      } else {
        outCol.copy(C_HPC_MID).lerp(C_HPC_HOT, (fHpc - 0.5) * 2.0);
      }
    } else if (x >= st.combustorEndX) {
      // Annular Combustor ignition: Amber -> Vivid Orange-Red (~1,550 °C)
      const fComb = (st.combustorStartX - x) / (st.combustorStartX - st.combustorEndX);
      outCol.copy(C_HPC_HOT).lerp(C_COMBUST, Math.min(1, fComb * 1.4));
    } else if (x >= st.lptEndX) {
      // HPT & LPT hot expansion
      const fTurb = (st.hptStartX - x) / (st.hptStartX - st.lptEndX);
      outCol.copy(C_COMBUST).lerp(C_TURBINE, fTurb * 0.7);
    } else if (x >= st.flameholderX) {
      // Mixer zone ahead of afterburner flameholders
      outCol.copy(p.isBypass ? C_BYPASS : C_TURBINE).lerp(C_TURBINE, 0.55);
    } else {
      // Afterburner & Nozzle interior
      if (abFrac > 0.02) {
        const fAb = Math.min(1, (st.flameholderX - x) / (st.flameholderX - st.nozzleExitX));
        outCol.copy(C_COMBUST).lerp(C_AB_WHITE, fAb * (0.45 + 0.55 * abFrac));
      } else {
        outCol.copy(C_TURBINE).lerp(C_HPC_HOT, 0.35);
      }
    }
  } else {
    // Zone 4: Supersonic Exhaust Plume & Mach Diamond Shock Cells behind Nozzle
    const dist = st.nozzleExitX - x;
    const maxDist = Math.max(0.5, st.nozzleExitX - xExhaustEnd);
    const fPlume = Math.min(1, dist / maxDist);

    // Shock-cell radial pulsation
    const cellPitch = 0.62 + 0.34 * abFrac;
    const shockWave = 0.5 + 0.5 * Math.cos((dist / cellPitch) * Math.PI * 2 - Math.sin(elapsedTime * 16) * 0.2);
    const plumeR = nozzle.exitRadius * (0.92 - 0.58 * fPlume) * (1 + 0.14 * abFrac * (shockWave - 0.5));
    const r = Math.max(0.02, p.uR * plumeR);

    y = eng.centerY + Math.sin(p.theta) * r;
    z = nacelleZ + Math.cos(p.theta) * r;

    if (abFrac > 0.02) {
      // White-gold shock diamond nodes alternating with orange & blue-violet supersonic shear!
      if (shockWave > 0.65 && p.uR < 0.65) {
        outCol.copy(C_TURBINE).lerp(C_AB_WHITE, (shockWave - 0.65) / 0.35 * abFrac);
      } else {
        outCol.copy(C_TURBINE).lerp(C_AB_VIOLET, Math.min(1, fPlume * 0.72 + (1 - shockWave) * 0.35 * abFrac));
      }
    } else {
      outCol.copy(C_TURBINE).lerp(C_HPC_HOT, fPlume * 0.6);
    }
  }

  outPos.set(x, y, z);
}

/**
 * Builds the complete thermodynamic particle flow system + dual volumetric afterburner plumes & Mach diamonds.
 */
export function buildFlowAssembly(particleCount = 3200) {
  const root = new THREE.Group();
  root.name = 'gasFlowAssembly';

  const eng = F14_SPECS.engine;
  const st = eng.stations;
  const rand = mulberry32(14400);

  // Allocate particle metadata & GPU buffers
  const particles = new Array(particleCount);
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    // F110 bypass ratio 0.76:1 -> ~43% bypass, 57% core
    const isBypass = rand() < 0.43;
    const uY = rand() * 2 - 1;
    const uZ = rand() * 2 - 1;
    // Map uniform disk/ring sample cleanly
    const theta = Math.atan2(uY, uZ);
    const uR = Math.sqrt(rand());

    particles[i] = {
      side,
      isBypass,
      uY,
      uZ,
      theta,
      uR,
      s: rand(),
      speedJitter: 0.88 + rand() * 0.24
    };
  }

  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  colAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);
  geo.setAttribute('color', colAttr);

  // Soft shaded glowing spherical gas-parcel point shader (inspired by Verbrennungsmotor ce-tracers.js!)
  const pointMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
  pointMat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      vec2 cxy = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(cxy, cxy);
      if (r2 > 1.0) discard;
      float soft = exp(-2.8 * r2);
      diffuseColor.rgb *= (0.85 + 0.55 * soft);
      diffuseColor.a *= soft;
      `
    );
  };

  const pointsMesh = new THREE.Points(geo, pointMat);
  pointsMesh.frustumCulled = false;
  pointsMesh.renderOrder = 4;
  root.add(pointsMesh);

  // Dual Volumetric Exhaust Plumes, Internal Augmentor Flames & Mach Diamond Shock Nodes
  const plumes = {};
  for (const side of [-1, 1]) {
    const key = side > 0 ? 'right' : 'left';
    const nacelleZ = side * eng.nacelleZ;

    const extPlume = createPlumeMesh(false);
    extPlume.mesh.position.set(st.nozzleExitX + 0.04, eng.centerY, nacelleZ);
    root.add(extPlume.mesh);

    const intFlame = createPlumeMesh(true);
    intFlame.mesh.position.set(st.flameholderX - 0.06, eng.centerY, nacelleZ);
    intFlame.mesh.scale.set(Math.abs(st.flameholderX - st.nozzleExitX), 1, 1);
    root.add(intFlame.mesh);

    const diamonds = createMachDiamondNodes(6);
    diamonds.group.position.set(st.nozzleExitX, eng.centerY, nacelleZ);
    root.add(diamonds.group);

    plumes[key] = { extPlume, intFlame, diamonds };
  }

  let flowVisible = true;
  const tmpPos = new THREE.Vector3();
  const tmpCol = new THREE.Color();

  function update(telemetry, dt, elapsedTime) {
    const engineOff = telemetry.engineOff;
    const abFrac = telemetry.abFraction;
    const dryFrac = telemetry.dryFraction;

    pointsMesh.visible = flowVisible && !engineOff;

    if (pointsMesh.visible) {
      // Base advection rate scales immediately with Mach, N1 throttle, and Afterburner boost!
      const baseRate = (0.16 + 0.24 * dryFrac + 0.14 * Math.min(2.34, telemetry.mach) * 0.4 + 0.22 * abFrac);

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        // Local velocity boost in combustor / turbine / supersonic exhaust!
        let localBoost = 1.0;
        if (p.s > 0.62) localBoost = 1.6 + 1.4 * abFrac;
        else if (p.s > 0.42) localBoost = 1.25;

        p.s += dt * baseRate * localBoost * p.speedJitter;
        if (p.s >= 1.0) p.s -= 1.0;

        evaluateFlowParticle(p, telemetry, elapsedTime, tmpPos, tmpCol);
        const i3 = i * 3;
        positions[i3] = tmpPos.x;
        positions[i3 + 1] = tmpPos.y;
        positions[i3 + 2] = tmpPos.z;
        colors[i3] = tmpCol.r;
        colors[i3 + 1] = tmpCol.g;
        colors[i3 + 2] = tmpCol.b;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    // Update volumetric plumes & pulsating Mach diamonds (active even if particle toggle is off, unless engineOff)
    const plumeScaleLen = 1.6 + dryFrac * 1.4 + abFrac * 5.2;
    const exitR = telemetry.nozzle.exitRadius;
    const rScale = (exitR / 0.48) * 0.96;

    for (const key of ['right', 'left']) {
      const pl = plumes[key];
      const showExt = !engineOff && (dryFrac > 0.12 || abFrac > 0.01);
      pl.extPlume.mesh.visible = showExt;
      pl.extPlume.mesh.scale.set(plumeScaleLen, rScale, rScale);
      pl.extPlume.material.uniforms.uTime.value = elapsedTime;
      pl.extPlume.material.uniforms.uAB.value = abFrac;
      pl.extPlume.material.uniforms.uDry.value = dryFrac;
      pl.extPlume.material.uniforms.uMach.value = telemetry.mach;

      pl.intFlame.mesh.visible = !engineOff && abFrac > 0.02;
      pl.intFlame.material.uniforms.uTime.value = elapsedTime;
      pl.intFlame.material.uniforms.uAB.value = abFrac;

      // Pulsating Mach Diamond shock-cell cores (visible whenever Afterburner Zone 1..5 is lit!)
      const showDiamonds = !engineOff && abFrac > 0.05;
      pl.diamonds.group.visible = showDiamonds;
      if (showDiamonds) {
        const cellSpacing = 0.62 + 0.36 * abFrac;
        for (const node of pl.diamonds.nodes) {
          const idx = node.index;
          const dist = 0.48 + idx * cellSpacing;
          const fade = Math.max(0, 1 - idx / (2.5 + abFrac * 4.2));
          const flicker = 0.84 + 0.16 * Math.sin(elapsedTime * 32.0 - idx * 1.7);
          const s = (0.75 + 0.45 * abFrac) * (1 - idx * 0.12) * rScale;
          node.mesh.position.set(-dist, 0, 0);
          node.mesh.scale.set(s * (0.9 + 0.35 * abFrac), s, s);
          node.mat.opacity = fade * abFrac * flicker * 0.78;
          // Shift inner shock nodes slightly cooler violet-white further aft
          node.mat.color.setRGB(
            2.9 - idx * 0.25,
            2.25 - idx * 0.28,
            1.35 + idx * 0.18
          );
        }
      }
    }
  }

  function setFlowVisible(visible) {
    flowVisible = Boolean(visible);
  }

  return {
    group: root,
    particles,
    plumes,
    update,
    setFlowVisible
  };
}
