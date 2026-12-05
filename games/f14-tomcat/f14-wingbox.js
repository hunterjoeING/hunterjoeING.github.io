// Grumman F-14D Super Tomcat – Ti-6Al-4V Wing Box, Synchronized Hydraulic Screw Jacks & Variable-Sweep Wings

import * as THREE from 'three';
import { F14_SPECS, DEG2RAD } from './f14-specs.js';

const Z_AXIS = new THREE.Vector3(0, 0, 1);

/**
 * Generates a realistic cambered supersonic NACA 64A209-like airfoil lofted wing BufferGeometry.
 * Leading edge sits at local x = rootLeadX..tipLeadX, trailing edge extends toward -X.
 * Span extends along local z = side * [sStart .. sEnd].
 */
function createAirfoilWingGeometry(side) {
  const w = F14_SPECS.wing;
  const spanSegs = 14;
  const profilePts = 24; // Closed airfoil loop (top TE -> LE -> bottom TE)

  // Normalized airfoil contour (u from 0 = LE to 1 = TE, y = thickness/camber)
  const contour = [];
  for (let i = 0; i <= profilePts; i++) {
    const theta = (i / profilePts) * Math.PI * 2;
    // Cosine spacing for sharp LE resolution
    const u = 0.5 * (1 + Math.cos(theta)); // 1 at TE -> 0 at LE -> 1 at TE
    const yt = 5 * 0.095 * (
      0.2969 * Math.sqrt(Math.max(0, u)) -
      0.1260 * u -
      0.3516 * u * u +
      0.2843 * u * u * u -
      0.1015 * u * u * u * u
    );
    const yc = 0.018 * Math.sin(Math.PI * u); // Subtle supercritical camber
    const isUpper = theta <= Math.PI;
    contour.push({ u, y: yc + (isUpper ? yt : -yt) });
  }

  const sStart = 0.24;
  const sEnd = w.spanFromPivot;
  const ringStride = profilePts + 1;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let si = 0; si <= spanSegs; si++) {
    const f = si / spanSegs;
    const s = sStart + (sEnd - sStart) * f;
    const chord = w.rootChord + (w.tipChord - w.rootChord) * f;
    const leadX = w.rootLeadX + (w.tipLeadX - w.rootLeadX) * f;
    const thickScale = (w.rootThickness + (w.tipThickness - w.rootThickness) * f) / (chord * 0.095);
    const yDihedral = s * Math.sin(w.dihedralRad);
    const z = side * s;

    for (let pi = 0; pi < ringStride; pi++) {
      const pt = contour[pi];
      const x = leadX - pt.u * chord;
      const y = yDihedral + pt.y * chord * thickScale;
      positions.push(x, y, z);
      uvs.push(pt.u * 2.0, f * 3.0);
    }
  }

  for (let si = 0; si < spanSegs; si++) {
    for (let pi = 0; pi < profilePts; pi++) {
      const a = si * ringStride + pi;
      const b = a + 1;
      const c = (si + 1) * ringStride + pi;
      const d = c + 1;
      if (side > 0) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  // Tip cap & root cap
  const tipCenterIdx = positions.length / 3;
  const tipLead = w.tipLeadX;
  const tipY = sEnd * Math.sin(w.dihedralRad);
  positions.push(tipLead - w.tipChord * 0.45, tipY, side * sEnd);
  uvs.push(0.5, 1.0);
  const tipRingBase = spanSegs * ringStride;
  for (let pi = 0; pi < profilePts; pi++) {
    if (side > 0) {
      indices.push(tipRingBase + pi, tipCenterIdx, tipRingBase + pi + 1);
    } else {
      indices.push(tipRingBase + pi, tipRingBase + pi + 1, tipCenterIdx);
    }
  }

  const rootCenterIdx = positions.length / 3;
  positions.push(w.rootLeadX - w.rootChord * 0.45, sStart * Math.sin(w.dihedralRad), side * sStart);
  uvs.push(0.5, 0.0);
  for (let pi = 0; pi < profilePts; pi++) {
    if (side > 0) {
      indices.push(pi, pi + 1, rootCenterIdx);
    } else {
      indices.push(pi, rootCenterIdx, pi + 1);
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
 * Builds the Ti-6Al-4V Titanium Carry-Through Wing Box, twin main pivot clevises,
 * synchronized hydraulic screw jacks, inflatable wing-glove seal bags, and both wings.
 */
export function buildWingBoxAssembly(mats) {
  const root = new THREE.Group();
  root.name = 'wingBoxAssembly';

  const wb = F14_SPECS.wingBox;
  const w = F14_SPECS.wing;
  const boxLen = wb.xFront - wb.xRear;
  const boxCenterX = (wb.xFront + wb.xRear) * 0.5;
  const boxH = wb.yTop - wb.yBottom;
  const innerSpan = wb.clevisInnerZ * 2;

  const wingBoxGroup = new THREE.Group();
  wingBoxGroup.name = 'titaniumWingBox';
  wingBoxGroup.userData.partId = 'wingbox';
  root.add(wingBoxGroup);

  // 1. Heavy Ti-6Al-4V lower carry-through plate (spans across both engine tunnels)
  const lowerPlate = new THREE.Mesh(
    new THREE.BoxGeometry(boxLen, 0.065, innerSpan),
    mats.titaniumBox
  );
  lowerPlate.position.set(boxCenterX, wb.yBottom + 0.0325, 0);
  lowerPlate.castShadow = true;
  lowerPlate.receiveShadow = true;
  wingBoxGroup.add(lowerPlate);

  // 2. Front & rear machined titanium main spars
  const frontSpar = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, boxH, innerSpan),
    mats.titaniumBox
  );
  frontSpar.position.set(wb.xFront - 0.0425, wb.yCenter, 0);
  frontSpar.castShadow = true;
  wingBoxGroup.add(frontSpar);

  const rearSpar = new THREE.Mesh(
    new THREE.BoxGeometry(0.095, boxH, innerSpan),
    mats.titaniumBox
  );
  rearSpar.position.set(wb.xRear + 0.0475, wb.yCenter, 0);
  rearSpar.castShadow = true;
  wingBoxGroup.add(rearSpar);

  // 3. Rear-half top titanium cover deck (leaves front screw-jack bay cleanly open for visual clarity!)
  const rearDeckLen = 0.88;
  const rearDeck = new THREE.Mesh(
    new THREE.BoxGeometry(rearDeckLen, 0.055, innerSpan),
    mats.titaniumBox
  );
  rearDeck.position.set(wb.xRear + rearDeckLen * 0.5, wb.yTop - 0.0275, 0);
  rearDeck.castShadow = true;
  wingBoxGroup.add(rearDeck);

  // 4. Internal machined titanium stiffening ribs (7 ribs across the span)
  const ribZPositions = [-1.52, -1.04, -0.56, 0, 0.56, 1.04, 1.52];
  for (const rz of ribZPositions) {
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(boxLen - 0.18, boxH - 0.14, 0.045),
      mats.titaniumDark
    );
    // Keep front screw-jack channel (x > 0.94) lowered so jacks travel completely unobstructed!
    rib.position.set(boxCenterX - 0.24, wb.yCenter - 0.05, rz);
    rib.scale.set(0.72, 0.78, 1);
    wingBoxGroup.add(rib);

    // Structural tie-down gussets connecting wing box bottom solidly to fuselage/nacelle bulkheads
    if (Math.abs(rz) > 0.4) {
      const gusset = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.08, 0.08),
        mats.titaniumDark
      );
      gusset.position.set(boxCenterX, wb.yBottom - 0.03, rz);
      wingBoxGroup.add(gusset);
    }
  }

  // 5. Central Synchronizer Hydraulic Drive Gearbox (couples left & right screw jacks symmetrically)
  const gearboxGroup = new THREE.Group();
  gearboxGroup.position.set(wb.jackAnchorX, wb.jackAnchorY, 0);
  const gbHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 0.24, 0.36),
    mats.titaniumDark
  );
  gbHousing.castShadow = true;
  gearboxGroup.add(gbHousing);

  // Dual hydraulic drive motors mounted on top/aft of synchronizer gearbox
  for (const mz of [-0.10, 0.10]) {
    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16),
      mats.hydraulicHousing
    );
    motor.rotation.z = Math.PI / 2;
    motor.position.set(-0.20, 0.04, mz);
    gearboxGroup.add(motor);
  }
  // Bronze torque synchronizer shaft through the gearbox
  const syncShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.44, 14),
    mats.bronzeBearing
  );
  syncShaft.rotation.x = Math.PI / 2;
  gearboxGroup.add(syncShaft);
  wingBoxGroup.add(gearboxGroup);

  // 6. Build Left (-1) and Right (+1) Pivot Clevises, Screw Jacks, Seal Bags & Variable-Sweep Wings
  const sides = {};
  const wingSkinMeshes = [];

  for (const side of [-1, 1]) {
    const key = side > 0 ? 'right' : 'left';
    const pivotZ = side * wb.halfSpan;

    // --- Massive Forged Titanium Pivot Clevis Fork (Top + Bottom arms around wing root) ---
    const clevisLenZ = wb.clevisOuterZ - wb.clevisInnerZ;
    const clevisMidZ = side * (wb.clevisInnerZ + clevisLenZ * 0.5);
    for (const armY of [wb.yTop - 0.06, wb.yBottom + 0.06]) {
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.11, clevisLenZ + 0.06),
        mats.titaniumBox
      );
      arm.position.set(wb.pivotX, armY, clevisMidZ);
      arm.castShadow = true;
      wingBoxGroup.add(arm);

      // Rounded lug boss around the pivot pin
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.115, 24),
        mats.titaniumBox
      );
      boss.position.set(wb.pivotX, armY, pivotZ);
      wingBoxGroup.add(boss);
    }

    // Main Wing Pivot Pin (Ø 34 cm hardened chrome-steel bolt + bronze bearing collars)
    const pinMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(wb.pivotPinRadius, wb.pivotPinRadius, wb.pivotPinHeight, 24),
      mats.chromeRod
    );
    pinMesh.position.set(wb.pivotX, wb.yCenter, pivotZ);
    pinMesh.castShadow = true;
    wingBoxGroup.add(pinMesh);

    const topNut = new THREE.Mesh(
      new THREE.CylinderGeometry(wb.pivotPinRadius * 1.18, wb.pivotPinRadius * 1.18, 0.06, 6),
      mats.bronzeBearing
    );
    topNut.position.set(wb.pivotX, wb.yTop + 0.03, pivotZ);
    wingBoxGroup.add(topNut);

    for (const wy of [wb.yCenter + 0.125, wb.yCenter - 0.125]) {
      const washer = new THREE.Mesh(
        new THREE.CylinderGeometry(wb.pivotPinRadius * 1.32, wb.pivotPinRadius * 1.32, 0.028, 24),
        mats.bronzeBearing
      );
      washer.position.set(wb.pivotX, wy, pivotZ);
      wingBoxGroup.add(washer);
    }

    // --- Fixed Trunnion Bracket for Screw Jack on Gearbox ---
    const trunnion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.18, 14),
      mats.bronzeBearing
    );
    trunnion.position.set(wb.jackAnchorX, wb.jackAnchorY, side * wb.jackAnchorZ);
    wingBoxGroup.add(trunnion);

    // --- Coupled Telescoping Hydraulic Screw Jack (Barrel + Chrome Ball-Screw Rod) ---
    // Barrel anchored at fixed fuselage trunnion, local +Z points at moving wing horn
    const barrelGroup = new THREE.Group();
    barrelGroup.name = `screwJackBarrel_${key}`;
    barrelGroup.position.set(wb.jackAnchorX, wb.jackAnchorY, side * wb.jackAnchorZ);

    const barrelGeo = new THREE.CylinderGeometry(0.062, 0.068, wb.jackBarrelLength, 18);
    barrelGeo.rotateX(Math.PI / 2);
    barrelGeo.translate(0, 0, wb.jackBarrelLength * 0.5);
    const barrelMesh = new THREE.Mesh(barrelGeo, mats.hydraulicHousing);
    barrelMesh.castShadow = true;
    barrelGroup.add(barrelMesh);

    // Hydraulic collar gland seal at barrel mouth
    const collarGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.10, 18);
    collarGeo.rotateX(Math.PI / 2);
    collarGeo.translate(0, 0, wb.jackBarrelLength - 0.04);
    barrelGroup.add(new THREE.Mesh(collarGeo, mats.bronzeBearing));
    root.add(barrelGroup);

    // Chrome Ball-Screw Rod anchored at moving wing crank horn, local +Z points back into barrel
    const rodGroup = new THREE.Group();
    rodGroup.name = `screwJackRod_${key}`;
    const rodGeo = new THREE.CylinderGeometry(0.040, 0.040, wb.jackRodLength, 16);
    rodGeo.rotateX(Math.PI / 2);
    rodGeo.translate(0, 0, wb.jackRodLength * 0.5);
    const rodMesh = new THREE.Mesh(rodGeo, mats.chromeRod);
    rodMesh.castShadow = true;
    rodGroup.add(rodMesh);

    // Clevis fork eye at horn attachment
    const eyeMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.066, 0.13, 16),
      mats.bronzeBearing
    );
    rodGroup.add(eyeMesh);
    root.add(rodGroup);

    // --- Inflatable Wing-Glove Seal Bag (Rumpf-Dichtkissen) ---
    const sealLen = w.sealBagXFront - w.sealBagXRear;
    const sealWidth = w.sealBagZOuter - w.sealBagZInner;
    const sealBagGroup = new THREE.Group();
    sealBagGroup.position.set(
      (w.sealBagXFront + w.sealBagXRear) * 0.5,
      wb.yCenter,
      side * w.sealBagZInner
    );
    const sealGeo = new THREE.BoxGeometry(sealLen, 0.24, sealWidth);
    sealGeo.translate(0, 0, side * sealWidth * 0.5);
    const sealBagMesh = new THREE.Mesh(sealGeo, mats.sealBagRubber);
    sealBagGroup.add(sealBagMesh);
    root.add(sealBagGroup);

    // --- Pivoting Wing Group (EXACTLY centered at wing pivot pin!) ---
    const wingPivot = new THREE.Group();
    wingPivot.name = `wingPivot_${key}`;
    wingPivot.userData.partId = 'pivot';
    wingPivot.position.set(wb.pivotX, wb.yCenter, pivotZ);

    // Forged titanium root bearing tongue (fits flush inside the clevis fork y ∈ [-0.11, +0.11])
    const rootTongue = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.21, 24),
      mats.titaniumDark
    );
    wingPivot.add(rootTongue);

    // Forged titanium Crank Horn (Schwenkhebel) connecting pivot hub rigidly to hornLocal!
    const hornX = wb.hornLocalX;
    const hornZ = -side * wb.hornLocalInboardZ;
    const hornLen = Math.hypot(hornX, hornZ);
    const hornArm = new THREE.Mesh(
      new THREE.BoxGeometry(hornLen, 0.13, 0.16),
      mats.titaniumBox
    );
    hornArm.position.set(hornX * 0.5, 0, hornZ * 0.5);
    hornArm.rotation.y = -Math.atan2(hornZ, hornX);
    wingPivot.add(hornArm);

    const hornPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.20, 14),
      mats.chromeRod
    );
    hornPin.position.set(hornX, 0, hornZ);
    wingPivot.add(hornPin);

    // Internal structural titanium main wing spar (clearly visible in X-Ray & Skeleton!)
    const sparLen = w.spanFromPivot - 0.35;
    const sparMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.10, sparLen),
      mats.titaniumDark
    );
    sparMesh.position.set(
      0.04,
      (sparLen * 0.5) * Math.sin(w.dihedralRad),
      side * (0.20 + sparLen * 0.5)
    );
    sparMesh.rotation.x = -side * w.dihedralRad;
    wingPivot.add(sparMesh);

    // Aerodynamic NACA-profile Wing Skin Mesh
    const wingMesh = new THREE.Mesh(createAirfoilWingGeometry(side), mats.navyGreyUpper);
    wingMesh.castShadow = true;
    wingMesh.receiveShadow = true;
    wingSkinMeshes.push(wingMesh);
    wingPivot.add(wingMesh);

    // Leading-Edge Slats (child group, translates forward & droops in Landing mode)
    const slatLen = 5.45;
    const slatGroup = new THREE.Group();
    const slatMidS = 3.95;
    const slatF = (slatMidS - 0.24) / (w.spanFromPivot - 0.24);
    const slatLeadX = w.rootLeadX + (w.tipLeadX - w.rootLeadX) * slatF;
    const slatY = slatMidS * Math.sin(w.dihedralRad);
    slatGroup.position.set(slatLeadX + 0.01, slatY - 0.01, side * slatMidS);
    const sweepLE = Math.atan2(w.rootLeadX - w.tipLeadX, w.spanFromPivot - 0.24);
    slatGroup.rotation.y = side * sweepLE;

    const slatMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.055, slatLen),
      mats.navyGreyLower
    );
    slatMesh.position.set(-0.08, 0, 0);
    slatGroup.add(slatMesh);
    wingPivot.add(slatGroup);

    // Trailing-Edge Fowler Flaps (translates aft & deflects downward in Landing mode)
    const flapLen = 4.45;
    const flapGroup = new THREE.Group();
    const flapMidS = 3.15;
    const flapF = (flapMidS - 0.24) / (w.spanFromPivot - 0.24);
    const flapChord = w.rootChord + (w.tipChord - w.rootChord) * flapF;
    const flapLeadX = w.rootLeadX + (w.tipLeadX - w.rootLeadX) * flapF;
    const flapTrailX = flapLeadX - flapChord;
    const flapY = flapMidS * Math.sin(w.dihedralRad);
    flapGroup.position.set(flapTrailX + 0.14, flapY - 0.02, side * flapMidS);
    const rootTE = w.rootLeadX - w.rootChord;
    const tipTE = w.tipLeadX - w.tipChord;
    const sweepTE = Math.atan2(rootTE - tipTE, w.spanFromPivot - 0.24);
    flapGroup.rotation.y = side * sweepTE;

    const flapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.048, flapLen),
      mats.navyGreyLower
    );
    flapMesh.position.set(-0.16, 0, 0);
    flapGroup.add(flapMesh);
    wingPivot.add(flapGroup);

    // Wingtip Navigation Light Fairing (Red on Port -1, Green on Starboard +1)
    const navLight = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshBasicMaterial({ color: side > 0 ? 0x22c55e : 0xef4444 })
    );
    navLight.position.set(w.tipLeadX - 0.18, w.spanFromPivot * Math.sin(w.dihedralRad), side * (w.spanFromPivot + 0.02));
    wingPivot.add(navLight);

    root.add(wingPivot);

    sides[key] = {
      side,
      wingPivot,
      wingMesh,
      sparMesh,
      navLight,
      barrelGroup,
      rodGroup,
      sealBagMesh,
      sealBagGroup,
      slatGroup,
      slatBasePos: slatGroup.position.clone(),
      flapGroup,
      flapBasePos: flapGroup.position.clone(),
      hornLocal: new THREE.Vector3(hornX, 0, hornZ)
    };
  }

  let externalHullActive = false;
  let lastViewMode = 'cutaway';

  function setViewMode(mode) {
    lastViewMode = mode;
    if (externalHullActive) {
      // In exterior mode the titanium wing box & spars are completely enclosed inside the GLB airframe
      root.visible = mode !== 'exterior';
      for (const s of [sides.right, sides.left]) {
        s.wingMesh.visible = false;
        s.slatGroup.visible = false;
        s.flapGroup.visible = false;
        s.navLight.visible = false;
        s.sealBagGroup.visible = mode !== 'exterior';
        // Show internal titanium wing spar in X-Ray and Skeleton modes (keep hidden in Cutaway so it doesn't poke solid GLB wing!)
        s.sparMesh.visible = mode === 'xray' || mode === 'skeleton';
      }
      return;
    }

    root.visible = true;
    for (const s of [sides.right, sides.left]) {
      s.slatGroup.visible = mode !== 'skeleton';
      s.flapGroup.visible = mode !== 'skeleton';
      s.navLight.visible = mode !== 'skeleton';
      s.sealBagGroup.visible = true;
      s.sparMesh.visible = true;
      if (mode === 'skeleton') {
        s.wingMesh.visible = false;
      } else if (mode === 'xray') {
        s.wingMesh.visible = true;
        s.wingMesh.material = mats.xrayShell;
      } else {
        s.wingMesh.visible = true;
        s.wingMesh.material = mats.navyGreyUpper;
      }
    }
  }

  function setExternalHullActive(active) {
    externalHullActive = Boolean(active);
    setViewMode(lastViewMode);
  }

  const tmpDir = new THREE.Vector3();
  const tmpNegDir = new THREE.Vector3();

  function update(telemetry) {
    const pairs = [
      [sides.right, telemetry.wingRight],
      [sides.left, telemetry.wingLeft]
    ];

    for (const [s, kin] of pairs) {
      // 1. Rotate wing pivot around exact Y axis
      s.wingPivot.rotation.y = kin.rotY;

      // 2. Exact vector coupling for hydraulic screw jack barrel & rod
      tmpDir.set(kin.dir.x, kin.dir.y, kin.dir.z);
      tmpNegDir.copy(tmpDir).negate();

      s.barrelGroup.position.set(kin.anchor.x, kin.anchor.y, kin.anchor.z);
      s.barrelGroup.quaternion.setFromUnitVectors(Z_AXIS, tmpDir);

      s.rodGroup.position.set(kin.horn.x, kin.horn.y, kin.horn.z);
      s.rodGroup.quaternion.setFromUnitVectors(Z_AXIS, tmpNegDir);

      // 3. Inflatable seal bag compresses cleanly as wing sweeps back into wing glove
      const bagScaleZ = 1.0 - 0.62 * kin.sealCompression;
      s.sealBagMesh.scale.set(1, 1 - 0.22 * kin.sealCompression, bagScaleZ);

      // 4. Leading-edge slats & trailing-edge Fowler flaps (Landing mode)
      const f = telemetry.flaps;
      s.slatGroup.position.set(
        s.slatBasePos.x + f * 0.16,
        s.slatBasePos.y - f * 0.05,
        s.slatBasePos.z
      );
      s.slatGroup.rotation.z = f * 18 * DEG2RAD;

      s.flapGroup.position.set(
        s.flapBasePos.x - f * 0.22,
        s.flapBasePos.y - f * 0.08,
        s.flapBasePos.z
      );
      s.flapGroup.rotation.z = -f * 34 * DEG2RAD;
    }
  }

  return {
    group: root,
    sides,
    wingSkinMeshes,
    update,
    setViewMode,
    setExternalHullActive
  };
}
