// Grumman F-14D Super Tomcat – Twin General Electric F110-GE-400 Afterburning Turbofan Engines
// Complete technical longitudinal cutaway: 3-stage fan, bypass duct, 6-stage converging HPC,
// annular combustor with volumetric flame, HPT + 2-stage LPT, concentric coaxial N1 & N2 shafts,
// augmentor with spray rings & V-gutter flameholders, and 16-petal variable turkey-feather nozzle.

import * as THREE from 'three';
import { F14_SPECS } from './f14-specs.js';

/**
 * Helper: builds an open cylindrical shell along the X axis (x from xStart to xEnd, where xStart > xEnd).
 * thetaStart/thetaLength define the angular arc around X (0 = +Z, PI/2 = +Y, PI = -Z, 3PI/2 = -Y).
 */
function createAxialShell(xStart, xEnd, rStart, rEnd, thetaStart, thetaLength, radialSegs = 28) {
  const len = Math.abs(xStart - xEnd);
  const geo = new THREE.CylinderGeometry(rEnd, rStart, len, radialSegs, 1, true, thetaStart, thetaLength);
  // Three.js CylinderGeometry has axis along +Y (top = +len/2 = rEnd, bottom = -len/2 = rStart).
  // Rotating +PI/2 around Z maps +Y -> -X (aft) and +Z stays +Z!
  // Let's verify: (0, +y, 0) rotated +PI/2 around Z -> (-y, 0, 0).
  // So top (+len/2, radius rEnd) maps to x = -len/2 (aft = xEnd), bottom (-len/2, radius rStart) maps to x = +len/2 (front = xStart)!
  // And for CylinderGeometry theta: theta=0 is +Z, theta=PI/2 is +X (which after rotZ(+PI/2) becomes +Y!).
  geo.rotateZ(Math.PI / 2);
  geo.translate((xStart + xEnd) * 0.5, 0, 0);
  return geo;
}

/**
 * Helper: builds a single bladed rotor or stator wheel mounted cleanly on its hub at axial x.
 */
function createBladedStage(x, rHub, rTip, bladeCount, bladeChord, twistRad, bladeMat, hubMat, partialArc = false, side = 1) {
  const group = new THREE.Group();
  group.position.x = x;

  // Solid hub disk
  if (hubMat) {
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(rHub, rHub, bladeChord * 1.15, 22),
      hubMat
    );
    hub.rotation.z = Math.PI / 2;
    group.add(hub);
  }

  const bladeLen = rTip - rHub + 0.014; // Embeds 7 mm cleanly into hub so zero floating gaps!
  const bladeGeo = new THREE.BoxGeometry(bladeChord, bladeLen, Math.max(0.010, bladeChord * 0.16));
  bladeGeo.translate(0, rHub - 0.007 + bladeLen * 0.5, 0);

  const angles = [];
  for (let i = 0; i < bladeCount; i++) {
    const angle = (i / bladeCount) * Math.PI * 2;
    if (partialArc) {
      const zSign = Math.sin(angle);
      if (side > 0 && zSign > 0.15) continue;
      if (side < 0 && zSign < -0.15) continue;
    }
    angles.push(angle);
  }

  const inst = new THREE.InstancedMesh(bladeGeo, bladeMat, angles.length);
  const rotX = new THREE.Matrix4();
  const rotY = new THREE.Matrix4().makeRotationY(twistRad);
  const mat4 = new THREE.Matrix4();
  for (let i = 0; i < angles.length; i++) {
    rotX.makeRotationX(angles[i]);
    mat4.multiplyMatrices(rotX, rotY);
    inst.setMatrixAt(i, mat4);
  }
  inst.instanceMatrix.needsUpdate = true;
  group.add(inst);

  return group;
}

/**
 * Creates volumetric additive annular combustor flame shader mesh.
 */
function createCombustorFlameRing(xStart, xEnd, rInner, rOuter) {
  const len = Math.abs(xStart - xEnd);
  const rMid = (rInner + rOuter) * 0.5;
  const geo = new THREE.CylinderGeometry(rMid, rMid, len * 0.86, 32, 6, true);
  geo.rotateZ(Math.PI / 2);
  geo.translate((xStart + xEnd) * 0.5, 0, 0);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    uniforms: {
      uTime: { value: 0 },
      uHeat: { value: 0.7 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uHeat;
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
        // vUv.y runs from front (0) to aft (1) along combustor
        float swirl = noise(vec2(vUv.x * 18.0 + uTime * 3.5, vUv.y * 8.0 - uTime * 11.0));
        float fine = noise(vec2(vUv.x * 36.0 - uTime * 5.0, vUv.y * 14.0 - uTime * 18.0));
        float turb = 0.62 * swirl + 0.38 * fine;
        float envelope = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
        float core = clamp(turb * 1.25 * envelope, 0.0, 1.0);
        vec3 col = mix(vec3(1.4, 0.28, 0.02), vec3(2.8, 1.55, 0.32), core);
        float alpha = core * uHeat * 0.85;
        gl_FragColor = vec4(col, alpha);
      }`
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 4;
  return { mesh, material: mat };
}

/**
 * Builds one complete GE F110-GE-400 engine instance (port or starboard).
 */
function buildSingleF110(side, mats) {
  const e = F14_SPECS.engine;
  const st = e.stations;
  const key = side > 0 ? 'right' : 'left';

  const group = new THREE.Group();
  group.name = `f110Engine_${key}`;
  group.userData.partId = 'engine';
  group.position.set(0, e.centerY, side * e.nacelleZ);

  // Cutaway angular sector:
  // For starboard (+1), open the +Z camera-facing half: theta in [PI*0.42, PI*1.58] stays SOLID (inboard/top/bottom)!
  // For port (-1), open the -Z outward half: theta in [-PI*0.58, PI*0.58] stays SOLID!
  const cutStart = side > 0 ? Math.PI * 0.44 : -Math.PI * 0.56;
  const cutSpan = Math.PI * 1.12;

  // =========================================================================
  // 1. OUTER ENGINE CASING (Closed vs Cutaway shell + Section Cut Rims)
  // =========================================================================
  const outerClosed = new THREE.Mesh(
    createAxialShell(st.fanStartX, st.augmentorEndX, e.outerCaseRadius, e.outerCaseRadius, 0, Math.PI * 2, 32),
    mats.engineCasing
  );
  const outerCut = new THREE.Mesh(
    createAxialShell(st.fanStartX, st.augmentorEndX, e.outerCaseRadius, e.outerCaseRadius, cutStart, cutSpan, 24),
    mats.engineCasing
  );
  group.add(outerClosed, outerCut);

  // Red cutaway edge strips along upper & lower longitudinal cut lines
  const cutRimGroup = new THREE.Group();
  const caseLen = Math.abs(st.fanStartX - st.augmentorEndX);
  const caseMidX = (st.fanStartX + st.augmentorEndX) * 0.5;
  for (const rimTheta of [cutStart, cutStart + cutSpan]) {
    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(caseLen, 0.024, 0.026),
      mats.cutawayRim
    );
    rim.position.set(
      caseMidX,
      Math.sin(rimTheta) * e.outerCaseRadius,
      Math.cos(rimTheta) * e.outerCaseRadius
    );
    cutRimGroup.add(rim);
  }
  group.add(cutRimGroup);

  // =========================================================================
  // 2. INNER CORE COWL & BYPASS SPLITTER LIP (Separates Bypass from HPC)
  // =========================================================================
  const coreCowlClosed = new THREE.Mesh(
    createAxialShell(st.hpcStartX, st.hpcEndX, e.bypassInnerRadius, e.coreCasingRearR + 0.02, 0, Math.PI * 2, 26),
    mats.hpcAlloy
  );
  const coreCowlCut = new THREE.Mesh(
    createAxialShell(st.hpcStartX, st.hpcEndX, e.bypassInnerRadius, e.coreCasingRearR + 0.02, cutStart, cutSpan, 20),
    mats.hpcAlloy
  );
  group.add(coreCowlClosed, coreCowlCut);

  // Splitter ring lip at x = hpcStartX
  const splitterRing = new THREE.Mesh(
    new THREE.TorusGeometry(e.bypassInnerRadius, 0.016, 10, 28),
    mats.fanTitanium
  );
  splitterRing.rotation.y = Math.PI / 2;
  splitterRing.position.x = st.hpcStartX;
  group.add(splitterRing);

  // =========================================================================
  // 3. STATIONARY BEARING SUPPORT STRUTS & INTERLEAVED STATOR VANES
  // =========================================================================
  // Front bearing struts (connect outer casing to front N1 bearing cleanly at fan face)
  const frontStruts = new THREE.Group();
  frontStruts.position.x = st.fanStartX + 0.03;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, e.outerCaseRadius - e.fanHubFrontRadius, 0.022),
      mats.titaniumDark
    );
    strut.position.set(
      0,
      Math.cos(ang) * (e.fanHubFrontRadius + (e.outerCaseRadius - e.fanHubFrontRadius) * 0.5),
      Math.sin(ang) * (e.fanHubFrontRadius + (e.outerCaseRadius - e.fanHubFrontRadius) * 0.5)
    );
    strut.rotation.x = ang;
    frontStruts.add(strut);
  }
  group.add(frontStruts);

  // Rear bearing support struts & central tailcone behind LPT
  const rearStruts = new THREE.Group();
  rearStruts.position.x = st.lptEndX - 0.06;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, e.outerCaseRadius - 0.14, 0.026),
      mats.inconelHot
    );
    strut.position.set(
      0,
      Math.cos(ang) * (0.14 + (e.outerCaseRadius - 0.14) * 0.5),
      Math.sin(ang) * (0.14 + (e.outerCaseRadius - 0.14) * 0.5)
    );
    strut.rotation.x = ang;
    rearStruts.add(strut);
  }
  const tailCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.44, 20),
    mats.inconelHot
  );
  tailCone.rotation.z = Math.PI / 2;
  tailCone.position.x = -0.22;
  rearStruts.add(tailCone);
  group.add(rearStruts);

  // Stationary HPC Stator Rings (only intact back half so rotating rotors are crystal-clear)
  const hpcStageCount = 6;
  for (let i = 0; i < hpcStageCount - 1; i++) {
    const f = (i + 0.5) / hpcStageCount;
    const sx = st.hpcStartX + (st.hpcEndX - st.hpcStartX) * f;
    const rHub = e.coreHubFrontR + (e.coreHubRearR - e.coreHubFrontR) * f;
    const rOuter = e.coreCasingFrontR + (e.coreCasingRearR - e.coreCasingFrontR) * f;
    group.add(createBladedStage(sx, rHub + 0.008, rOuter, 26, 0.045, -0.32, mats.hpcAlloy, null, true, side));
  }

  // =========================================================================
  // 4. LP ROTOR GROUP (N1: Spinner + 3-Stage Fan + Inner LP Shaft + 2-Stage LPT)
  // =========================================================================
  const lpRotorGroup = new THREE.Group();
  lpRotorGroup.name = `lpRotorN1_${key}`;
  group.add(lpRotorGroup);

  // Continuous inner LP shaft (N1) running UNBROKEN from fan nose to LPT rear bearing!
  const lpShaftLen = Math.abs(st.fanStartX - st.lptEndX) + 0.14;
  const lpShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(e.lpShaftRadius, e.lpShaftRadius, lpShaftLen, 18),
    mats.shaftN1
  );
  lpShaft.rotation.z = Math.PI / 2;
  lpShaft.position.x = (st.fanStartX + st.lptEndX) * 0.5;
  lpRotorGroup.add(lpShaft);

  // Aerodynamic nose spinner cone + white rotation indicator stripe
  const spinnerLen = Math.abs(st.spinnerTipX - st.fanStartX);
  const spinner = new THREE.Mesh(
    new THREE.ConeGeometry(e.fanHubFrontRadius, spinnerLen, 22),
    mats.antiGlareBlack
  );
  spinner.rotation.z = -Math.PI / 2;
  spinner.position.x = st.fanStartX + spinnerLen * 0.5;
  lpRotorGroup.add(spinner);

  const spinnerStripe = new THREE.Mesh(
    new THREE.BoxGeometry(spinnerLen * 0.65, 0.025, 0.04),
    mats.chromeRod
  );
  spinnerStripe.position.set(st.fanStartX + spinnerLen * 0.42, e.fanHubFrontRadius * 0.46, 0);
  spinnerStripe.rotation.z = -0.34;
  lpRotorGroup.add(spinnerStripe);

  // 3-Stage Wide-Chord Titanium Fan
  const fanXs = [-2.33, -2.65, -2.96];
  const fanBlades = [20, 24, 28];
  for (let i = 0; i < 3; i++) {
    const f = i / 2;
    const rHub = e.fanHubFrontRadius + (e.fanHubRearRadius - e.fanHubFrontRadius) * f;
    lpRotorGroup.add(
      createBladedStage(fanXs[i], rHub, e.fanTipRadius, fanBlades[i], 0.11 - i * 0.012, 0.46 - i * 0.05, mats.fanTitanium, mats.titaniumDark)
    );
  }

  // 2-Stage Low-Pressure Turbine (LPT) mounted directly on the aft end of the N1 shaft
  const lptXs = [-5.88, -6.14];
  for (let i = 0; i < 2; i++) {
    const rOuter = e.turbineFrontOuterR + 0.04 + i * 0.05;
    lpRotorGroup.add(
      createBladedStage(lptXs[i], e.turbineHubR, rOuter, 30, 0.075, -0.44, mats.inconelHot, mats.titaniumDark)
    );
  }

  // =========================================================================
  // 5. HP ROTOR GROUP (N2: 6-Stage HPC + Coaxial Hollow HP Shaft + 1-Stage HPT)
  // =========================================================================
  const hpRotorGroup = new THREE.Group();
  hpRotorGroup.name = `hpRotorN2_${key}`;
  group.add(hpRotorGroup);

  // Outer coaxial hollow HP shaft (N2) surrounding the N1 shaft!
  // Includes an inspection slot window over the combustor so the inner N1 shaft is visible spinning inside!
  const hpShaftFront = new THREE.Mesh(
    createAxialShell(st.hpcStartX, st.hpcEndX, e.hpShaftOuterRadius, e.hpShaftOuterRadius, 0, Math.PI * 2, 18),
    mats.shaftN2
  );
  const hpShaftWindowed = new THREE.Mesh(
    createAxialShell(st.hpcEndX, st.hptEndX, e.hpShaftOuterRadius, e.hpShaftOuterRadius, Math.PI * 0.35, Math.PI * 1.30, 16),
    mats.shaftN2
  );
  hpRotorGroup.add(hpShaftFront, hpShaftWindowed);

  // 6-Stage Converging High-Pressure Compressor (HPC)
  for (let i = 0; i < hpcStageCount; i++) {
    const f = i / (hpcStageCount - 1);
    const rx = st.hpcStartX - 0.12 + (st.hpcEndX - st.hpcStartX + 0.24) * f;
    const rHub = e.coreHubFrontR + (e.coreHubRearR - e.coreHubFrontR) * f;
    const rOuter = e.coreCasingFrontR + (e.coreCasingRearR - e.coreCasingFrontR) * f - 0.008;
    hpRotorGroup.add(
      createBladedStage(rx, rHub, rOuter, 26 + i * 2, 0.062, 0.38, mats.fanTitanium, mats.shaftN2)
    );
  }

  // 1-Stage High-Pressure Turbine (HPT) directly driving the N2 shaft
  hpRotorGroup.add(
    createBladedStage(-5.58, e.turbineHubR, e.turbineFrontOuterR, 30, 0.082, -0.46, mats.inconelHot, mats.shaftN2)
  );

  // =========================================================================
  // 6. ANNULAR COMBUSTOR (Ringbrennkammer) + 12 Fuel Injectors + Volumetric Flame
  // =========================================================================
  const combOuterCut = new THREE.Mesh(
    createAxialShell(st.combustorStartX, st.combustorEndX, e.combustorOuterR, e.combustorOuterR * 0.94, cutStart, cutSpan, 24),
    mats.inconelHot
  );
  const combInner = new THREE.Mesh(
    createAxialShell(st.combustorStartX, st.combustorEndX, e.combustorInnerR, e.combustorInnerR, 0, Math.PI * 2, 20),
    mats.inconelHot
  );
  group.add(combOuterCut, combInner);

  // 12 Fuel Injector Nozzles around front dome of annular combustor
  const injectorCount = 12;
  const rInj = (e.combustorOuterR + e.combustorInnerR) * 0.5;
  for (let i = 0; i < injectorCount; i++) {
    const ang = (i / injectorCount) * Math.PI * 2;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.015, 0.14, 8),
      mats.bronzeBearing
    );
    stem.position.set(st.combustorStartX - 0.04, Math.sin(ang) * rInj, Math.cos(ang) * rInj);
    stem.rotation.x = -ang;
    group.add(stem);
  }

  // Volumetric Animated Combustor Flame Ring
  const combustorFlame = createCombustorFlameRing(st.combustorStartX, st.combustorEndX, e.combustorInnerR, e.combustorOuterR);
  group.add(combustorFlame.mesh);

  // =========================================================================
  // 7. AFTERBURNER / AUGMENTOR TUBE, SPRAY RINGS & V-GUTTER FLAMEHOLDERS
  // =========================================================================
  const augLinerCut = new THREE.Mesh(
    createAxialShell(st.augmentorStartX, st.augmentorEndX, e.augmentorInnerR, e.augmentorInnerR, cutStart, cutSpan, 26),
    mats.inconelHot
  );
  group.add(augLinerCut);

  // 3 Concentric Fuel Spray Rings + 2 V-Gutter Flameholder Rings + Radial Mounting Struts
  const sprayRadii = [0.16, 0.28, 0.40];
  const abGlowRings = [];
  for (let i = 0; i < sprayRadii.length; i++) {
    const r = sprayRadii[i];
    const sprayRing = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.014, 8, 28),
      mats.bronzeBearing
    );
    sprayRing.rotation.y = Math.PI / 2;
    sprayRing.position.x = st.flameholderX + 0.12;
    group.add(sprayRing);

    // V-Gutter Flameholder behind each spray ring
    const gutter = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.026, 4, 28),
      mats.inconelHot
    );
    gutter.rotation.y = Math.PI / 2;
    gutter.position.x = st.flameholderX;
    group.add(gutter);

    // Glowing plasma ignition ring right behind each V-gutter flameholder
    const glowMat = mats.flameholderGlow.clone();
    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.036, 10, 28),
      glowMat
    );
    glowRing.rotation.y = Math.PI / 2;
    glowRing.position.x = st.flameholderX - 0.08;
    glowRing.renderOrder = 5;
    group.add(glowRing);
    abGlowRings.push({ mesh: glowRing, mat: glowMat, threshold: i * 0.22 });
  }

  // 6 Radial fuel manifold bars anchoring spray rings & flameholders physically to augmentor wall
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, e.augmentorInnerR - 0.12, 8),
      mats.titaniumDark
    );
    bar.position.set(
      st.flameholderX + 0.06,
      Math.cos(ang) * (0.12 + (e.augmentorInnerR - 0.12) * 0.5),
      Math.sin(ang) * (0.12 + (e.augmentorInnerR - 0.12) * 0.5)
    );
    bar.rotation.x = ang;
    group.add(bar);
  }

  // =========================================================================
  // 8. VARIABLE CONVERGENT-DIVERGENT NOZZLE ("TURKEY FEATHERS", 16 PETALS)
  // =========================================================================
  const nozzleGroup = new THREE.Group();
  nozzleGroup.name = `nozzle_${key}`;
  nozzleGroup.userData.partId = 'nozzle';
  nozzleGroup.position.x = st.nozzleHingeX;
  group.add(nozzleGroup);

  // Heavy rear flange ring & actuator master ring
  const flangeRing = new THREE.Mesh(
    new THREE.TorusGeometry(e.nozzleHingeRadius + 0.02, 0.042, 12, 32),
    mats.titaniumDark
  );
  flangeRing.rotation.y = Math.PI / 2;
  nozzleGroup.add(flangeRing);

  const actuatorRing = new THREE.Mesh(
    new THREE.TorusGeometry(e.nozzleHingeRadius + 0.075, 0.022, 10, 32),
    mats.chromeRod
  );
  actuatorRing.rotation.y = Math.PI / 2;
  actuatorRing.position.x = 0.22;
  nozzleGroup.add(actuatorRing);

  // 8 Axial hydraulic nozzle actuators around the rear casing
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const act = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.42, 10),
      mats.hydraulicHousing
    );
    act.rotation.z = Math.PI / 2;
    act.position.set(0.32, Math.sin(ang) * (e.nozzleHingeRadius + 0.075), Math.cos(ang) * (e.nozzleHingeRadius + 0.075));
    nozzleGroup.add(act);
  }

  // 16 Outer & 16 Inner Synchronized Nozzle Petals (each pivoted at its exact radial hinge!)
  const petalPivots = [];
  const petalCount = e.nozzlePetalCount;
  const chordBase = (2 * Math.PI * e.nozzleHingeRadius) / petalCount;

  // Tapered trapezoidal outer petal shape (wider at hinge, narrower at nozzle exit so petals never clip!)
  const outerShape = new THREE.Shape();
  const wHinge = chordBase * 0.52;
  const wTip = chordBase * 0.34;
  outerShape.moveTo(0, -wHinge);
  outerShape.lineTo(-e.nozzleLength, -wTip);
  outerShape.lineTo(-e.nozzleLength, wTip);
  outerShape.lineTo(0, wHinge);
  outerShape.closePath();
  const outerPetalGeo = new THREE.ExtrudeGeometry(outerShape, { depth: 0.028, bevelEnabled: false });
  // ExtrudeGeometry lies in XY with thickness along +Z.
  // Rotate so petal extends along -X, width along Z, radial thickness along +Y (outward radial)!
  outerPetalGeo.rotateX(Math.PI / 2);
  outerPetalGeo.translate(0, 0.014, 0);

  const innerPetalGeo = new THREE.BoxGeometry(e.nozzleLength * 0.96, 0.016, chordBase * 0.48);
  innerPetalGeo.translate(-e.nozzleLength * 0.48, -0.024, 0);

  for (let i = 0; i < petalCount; i++) {
    const theta = (i / petalCount) * Math.PI * 2;
    // Radial frame rotated around X by theta: local +Y points radially outward at angle theta!
    const radialSlot = new THREE.Group();
    radialSlot.rotation.x = theta;

    // Hinge pivot placed at exact radial radius (0, +nozzleHingeRadius, 0)
    const hinge = new THREE.Group();
    hinge.position.set(0, e.nozzleHingeRadius, 0);

    const outerPetal = new THREE.Mesh(outerPetalGeo, mats.nozzlePetal);
    outerPetal.castShadow = true;
    hinge.add(outerPetal);

    const innerSeal = new THREE.Mesh(innerPetalGeo, mats.inconelHot);
    innerSeal.position.z = chordBase * 0.46; // Offset half-pitch to seal gap between adjacent outer petals!
    hinge.add(innerSeal);

    // Small hinge clevis lug on each petal
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.06, 8),
      mats.bronzeBearing
    );
    lug.rotation.x = Math.PI / 2;
    lug.position.set(0.01, 0.022, 0);
    hinge.add(lug);

    radialSlot.add(hinge);
    nozzleGroup.add(radialSlot);
    petalPivots.push(hinge);
  }

  return {
    side,
    group,
    outerClosed,
    outerCut,
    cutRimGroup,
    coreCowlClosed,
    coreCowlCut,
    lpRotorGroup,
    hpRotorGroup,
    combustorFlame,
    abGlowRings,
    petalPivots,
    actuatorRing
  };
}

/**
 * Builds both GE F110-GE-400 engines with synchronized animation and cutaway control.
 */
export function buildEnginesAssembly(mats) {
  const root = new THREE.Group();
  root.name = 'enginesAssembly';

  const engines = {
    right: buildSingleF110(+1, mats),
    left: buildSingleF110(-1, mats)
  };
  root.add(engines.right.group, engines.left.group);

  let n1Angle = 0;
  let n2Angle = 0;

  function update(telemetry, dt, elapsedTime) {
    // Advance coaxial shafts at realistic relative angular speeds (N2 spins ~2x faster than N1!)
    const n1Omega = (telemetry.n1Pct / 100) * 18.0; // Visual rad/s at 1x speed
    const n2Omega = (telemetry.n2Pct / 100) * 34.0;
    n1Angle += n1Omega * dt;
    n2Angle -= n2Omega * dt; // Counter-rotating visual contrast highlights independent coaxial spools!

    const combHeat = telemetry.engineOff ? 0.0 : 0.25 + 0.75 * telemetry.dryFraction;
    const abFrac = telemetry.abFraction;

    // Subtle hot metal incandescence on Inconel turbine & flameholder parts
    mats.inconelHot.emissive.setRGB(
      0.55 * combHeat + 0.45 * abFrac,
      0.16 * combHeat + 0.22 * abFrac,
      0.03 * abFrac
    );
    mats.inconelHot.emissiveIntensity = telemetry.engineOff ? 0.0 : 0.35 + 0.65 * abFrac;

    for (const eng of [engines.right, engines.left]) {
      eng.lpRotorGroup.rotation.x = n1Angle;
      eng.hpRotorGroup.rotation.x = n2Angle;

      eng.combustorFlame.material.uniforms.uTime.value = elapsedTime;
      eng.combustorFlame.material.uniforms.uHeat.value = combHeat;
      eng.combustorFlame.mesh.visible = combHeat > 0.02;

      // Progressive Afterburner Zone 1..5 spray ring ignition
      for (const ring of eng.abGlowRings) {
        const localHeat = Math.max(0, Math.min(1, (abFrac - ring.threshold) / 0.32));
        ring.mesh.visible = localHeat > 0.01;
        ring.mat.opacity = localHeat * (0.72 + 0.18 * Math.sin(elapsedTime * 28.0 + ring.threshold * 10));
      }

      // Synchronized 16-petal turkey-feather nozzle convergence/divergence
      // Since petal extends along -X and +Y is radial outward, POSITIVE rotation.z pitches -X INWARD (-Y)!
      const pitch = telemetry.nozzle.petalPitchRad;
      for (const hinge of eng.petalPivots) {
        hinge.rotation.z = pitch;
      }
      // Actuator master ring translates axially with nozzle opening
      eng.actuatorRing.position.x = 0.28 - telemetry.nozzle.opening * 0.14;
    }
  }

  function setViewMode(mode, dualCutaway) {
    for (const eng of [engines.right, engines.left]) {
      const isCut = (mode === 'cutaway' && (eng.side > 0 || dualCutaway)) ||
                    mode === 'xray' ||
                    mode === 'skeleton';
      eng.outerClosed.visible = !isCut;
      eng.outerCut.visible = isCut;
      eng.cutRimGroup.visible = mode === 'cutaway' && (eng.side > 0 || dualCutaway);
      eng.coreCowlClosed.visible = !isCut;
      eng.coreCowlCut.visible = isCut;
    }
  }

  return {
    group: root,
    engines,
    update,
    setViewMode
  };
}
