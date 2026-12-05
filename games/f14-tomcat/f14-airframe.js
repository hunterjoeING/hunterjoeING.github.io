// Grumman F-14D Super Tomcat – Fuselage, Radome & APG-71 Radar, Tandem Cockpit,
// Pancake Center Body, Wing Gloves, Twin Canted Vertical Tails, Tailerons, Airbrakes & Arrestor Hook

import * as THREE from 'three';
import { F14_SPECS, DEG2RAD } from './f14-specs.js';

/**
 * Helper: builds a smooth lofted fuselage body from station profiles [{ x, yTop, yBot, halfW }].
 */
function createLoftedBody(stations, radialSegs = 28) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const stride = radialSegs + 1;

  for (let si = 0; si < stations.length; si++) {
    const s = stations[si];
    const f = si / (stations.length - 1);
    const yMid = (s.yTop + s.yBot) * 0.5;
    const hHalf = Math.max(0.004, (s.yTop - s.yBot) * 0.5);
    const wHalf = Math.max(0.004, s.halfW);
    const flat = s.flatness || 0; // 0 = ellipse, >0 = slightly squared chine

    for (let ri = 0; ri < stride; ri++) {
      const u = ri / radialSegs;
      const th = u * Math.PI * 2;
      const cosT = Math.cos(th);
      const sinT = Math.sin(th);
      const p = 1.0 - flat * 0.35;
      const cz = Math.sign(cosT) * Math.pow(Math.abs(cosT), p);
      const sy = Math.sign(sinT) * Math.pow(Math.abs(sinT), p);
      positions.push(s.x, yMid + sy * hHalf, cz * wHalf);
      uvs.push(f * 3.0, u * 2.0);
    }
  }

  for (let si = 0; si < stations.length - 1; si++) {
    for (let ri = 0; ri < radialSegs; ri++) {
      const a = si * stride + ri;
      const b = a + 1;
      const c = (si + 1) * stride + ri;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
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
 * Helper: builds an extruded swept fin/stabilizer with clean beveled airfoil-like edges.
 */
function createSweptSurface(pts2D, thickness) {
  const shape = new THREE.Shape();
  shape.moveTo(pts2D[0][0], pts2D[0][1]);
  for (let i = 1; i < pts2D.length; i++) shape.lineTo(pts2D[i][0], pts2D[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.32,
    bevelSize: thickness * 0.35,
    bevelSegments: 2
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

/**
 * Builds the complete F-14D Super Tomcat airframe, internal radar, cockpit, and control surfaces.
 */
export function buildAirframeAssembly(mats) {
  const root = new THREE.Group();
  root.name = 'airframeAssembly';

  const f = F14_SPECS.fuselage;
  const wb = F14_SPECS.wingBox;
  const eng = F14_SPECS.engine;
  const tail = F14_SPECS.tail;

  const skinMeshes = []; // Exterior panels converted to X-Ray or hidden in Skeleton mode
  const cutawayHatchMeshes = []; // Dorsal hatch & starboard glove top hidden in Cutaway mode
  const nacelleExterior = {}; // Port & starboard outer nacelle skins

  // =========================================================================
  // 1. FORWARD NOSE, RADOME, PITOT TUBE, CHIN IRST/TCS POD & APG-71 RADAR
  // =========================================================================
  const noseGroup = new THREE.Group();
  noseGroup.name = 'forwardFuselage';
  root.add(noseGroup);

  // Radome ogive shell (x = 9.85 -> 7.75) – switches to translucent in X-Ray!
  const radomeStations = [
    { x: f.noseTipX, yTop: -0.10, yBot: -0.11, halfW: 0.008 },
    { x: 9.45, yTop: 0.08, yBot: -0.28, halfW: 0.18 },
    { x: 8.85, yTop: 0.28, yBot: -0.44, halfW: 0.36 },
    { x: 8.25, yTop: 0.42, yBot: -0.54, halfW: 0.50 },
    { x: f.radomeBulkheadX, yTop: 0.52, yBot: -0.60, halfW: 0.60 }
  ];
  const radomeMesh = new THREE.Mesh(createLoftedBody(radomeStations, 28), mats.radomeTan);
  radomeMesh.castShadow = true;
  radomeMesh.receiveShadow = true;
  noseGroup.add(radomeMesh);
  skinMeshes.push({ mesh: radomeMesh, normalMat: mats.radomeTan, isRadome: true });

  const proceduralExteriorOnly = [];

  // Pitot nose boom (procedural fallback only when GLB is inactive)
  const pitotLen = f.pitotTipX - f.noseTipX;
  const pitot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.022, pitotLen, 10),
    mats.chromeRod
  );
  pitot.rotation.z = -Math.PI / 2;
  pitot.position.set(f.noseTipX + pitotLen * 0.5, -0.105, 0);
  noseGroup.add(pitot);
  proceduralExteriorOnly.push(pitot);

  // Internal AN/APG-71 Planar Array Radar Dish & Gimbal Bulkhead (visible in Cutaway, X-Ray & Skeleton!)
  const radarY = f.radarCenterY ?? 0.16;
  const radarBulkhead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.08, 24),
    mats.titaniumDark
  );
  radarBulkhead.rotation.z = Math.PI / 2;
  radarBulkhead.position.set(f.radomeBulkheadX + 0.04, radarY, 0);
  noseGroup.add(radarBulkhead);

  const radarGimbal = new THREE.Group();
  radarGimbal.name = 'apg71Radar';
  radarGimbal.userData.partId = 'radar';
  radarGimbal.position.set(f.radarDishX, radarY, 0);

  const radarPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.082, 0.34, 12),
    mats.titaniumBox
  );
  radarPost.rotation.z = Math.PI / 2;
  radarPost.position.x = -0.17;
  radarGimbal.add(radarPost);

  const radarPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.31, 0.04, 28),
    mats.radarDish
  );
  radarPlate.rotation.z = Math.PI / 2;
  radarGimbal.add(radarPlate);

  // Slotted waveguide grille bars on front of radar dish
  for (let i = -3; i <= 3; i++) {
    const barW = Math.sqrt(Math.max(0.03, 0.29 * 0.29 - (i * 0.075) * (i * 0.075))) * 1.9;
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.014, 0.015, barW),
      mats.titaniumDark
    );
    bar.position.set(0.025, i * 0.075, 0);
    radarGimbal.add(bar);
  }
  noseGroup.add(radarGimbal);

  // Forward cockpit fuselage body (x = 7.75 -> 2.85)
  const fwdStations = [
    { x: f.radomeBulkheadX, yTop: 0.52, yBot: -0.60, halfW: 0.60, flatness: 0.1 },
    { x: 6.75, yTop: 0.64, yBot: -0.66, halfW: 0.72, flatness: 0.25 },
    { x: 5.20, yTop: 0.66, yBot: -0.68, halfW: 0.80, flatness: 0.35 },
    { x: 3.80, yTop: 0.72, yBot: -0.66, halfW: 0.86, flatness: 0.42 },
    { x: f.cockpitRearX, yTop: 0.84, yBot: -0.58, halfW: 0.88, flatness: 0.50 }
  ];
  const fwdFuselage = new THREE.Mesh(createLoftedBody(fwdStations, 28), mats.navyGreyUpper);
  fwdFuselage.castShadow = true;
  fwdFuselage.receiveShadow = true;
  noseGroup.add(fwdFuselage);
  skinMeshes.push({ mesh: fwdFuselage, normalMat: mats.navyGreyUpper });

  // Trademark F-14D Dual Chin Sensor Pod (AN/AAS-42 IRST + TCS optics)
  const chinPod = new THREE.Group();
  chinPod.position.set(7.45, -0.68, 0);
  const chinBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.20, 0.32),
    mats.navyGreyLower
  );
  chinPod.add(chinBody);
  for (const oz of [-0.08, 0.08]) {
    const lens = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 12, 12),
      mats.antiGlareBlack
    );
    lens.position.set(0.47, -0.01, oz);
    chinPod.add(lens);
  }
  noseGroup.add(chinPod);
  skinMeshes.push({ mesh: chinBody, normalMat: mats.navyGreyLower });
  proceduralExteriorOnly.push(chinPod);

  // Anti-glare black strip ahead of windshield
  const antiGlare = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.03, 0.58),
    mats.antiGlareBlack
  );
  antiGlare.position.set(7.22, 0.60, 0);
  antiGlare.rotation.z = -0.10;
  noseGroup.add(antiGlare);
  proceduralExteriorOnly.push(antiGlare);

  // =========================================================================
  // 2. TANDEM COCKPIT (PILOT + RIO NACES SEATS, HUD, MFDS, FRAMED CANOPY)
  // =========================================================================
  const cockpitGroup = new THREE.Group();
  cockpitGroup.name = 'tandemCockpit';
  cockpitGroup.userData.partId = 'cockpit';
  root.add(cockpitGroup);

  const cBaseY = f.cockpitBaseY ?? 0.80;

  // Dark recessed cockpit tub coaming (narrowed cleanly inside GLB cockpit sills!)
  const cockpitTub = new THREE.Mesh(
    new THREE.BoxGeometry(3.05, 0.22, 0.68),
    mats.antiGlareBlack
  );
  cockpitTub.position.set((f.pilotSeatX + f.rioSeatX) * 0.5 + 0.08, cBaseY - 0.02, 0);
  cockpitGroup.add(cockpitTub);

  // Two Martin-Baker NACES Ejection Seats (Pilot front + RIO rear)
  const buildEjectionSeat = (xPos) => {
    const sg = new THREE.Group();
    sg.position.set(xPos, cBaseY + 0.02, 0);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.58, 0.36), mats.antiGlareBlack);
    back.position.set(-0.16, 0.28, 0);
    back.rotation.z = 0.22;
    const headbox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.17, 0.25), mats.titaniumDark);
    headbox.position.set(-0.23, 0.58, 0);
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.36), mats.sealBagRubber);
    cushion.position.set(0.02, 0.05, 0);
    // Yellow/black ejection pull handle on headrest
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.046, 0.011, 8, 14),
      mats.shaftN2
    );
    handle.position.set(-0.19, 0.68, 0);
    sg.add(back, headbox, cushion, handle);
    return sg;
  };
  cockpitGroup.add(buildEjectionSeat(f.pilotSeatX));
  cockpitGroup.add(buildEjectionSeat(f.rioSeatX));

  // Pilot Instrument Coaming + Glowing Green HUD Combiner Glass
  const pilotDash = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.20, 0.54), mats.antiGlareBlack);
  pilotDash.position.set(f.pilotSeatX + 0.54, cBaseY + 0.14, 0);
  cockpitGroup.add(pilotDash);

  const hudGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.20), mats.hudGlass);
  hudGlass.position.set(f.pilotSeatX + 0.48, cBaseY + 0.32, 0);
  hudGlass.rotation.y = Math.PI / 2;
  hudGlass.rotation.z = -0.42;
  cockpitGroup.add(hudGlass);

  // RIO Radar MFD Console
  const rioDash = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.52), mats.antiGlareBlack);
  rioDash.position.set(f.rioSeatX + 0.58, cBaseY + 0.18, 0);
  cockpitGroup.add(rioDash);
  const mfdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.14), mats.hudGlass);
  mfdScreen.position.set(f.rioSeatX + 0.41, cBaseY + 0.22, 0);
  mfdScreen.rotation.y = -Math.PI / 2;
  cockpitGroup.add(mfdScreen);

  // Curved Bubble Canopy Glass (procedural fallback only when GLB is inactive)
  const canopyStations = [
    { x: 6.72, yTop: 0.65, yBot: 0.64, halfW: 0.42 },
    { x: 6.20, yTop: 1.18, yBot: 0.64, halfW: 0.56 },
    { x: 5.30, yTop: 1.46, yBot: 0.66, halfW: 0.60 },
    { x: 4.25, yTop: 1.42, yBot: 0.68, halfW: 0.58 },
    { x: 3.30, yTop: 1.14, yBot: 0.74, halfW: 0.50 },
    { x: f.cockpitRearX, yTop: 0.84, yBot: 0.78, halfW: 0.42 }
  ];
  const canopyMesh = new THREE.Mesh(createLoftedBody(canopyStations, 24), mats.canopyGlass);
  canopyMesh.renderOrder = 3;
  cockpitGroup.add(canopyMesh);

  // Canopy Bow Frames (procedural fallback only)
  for (const bowX of [6.05, 4.75, 3.40]) {
    const bowR = bowX > 5.0 ? 0.56 : 0.52;
    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(bowR, 0.026, 8, 22, Math.PI),
      mats.antiGlareBlack
    );
    bow.rotation.y = Math.PI / 2;
    bow.position.set(bowX, 0.74, 0);
    cockpitGroup.add(bow);
    proceduralExteriorOnly.push(bow);
  }

  // =========================================================================
  // 3. CHARACTERISTIC "PANCAKE" CENTER FUSELAGE, DORSAL HATCH & BEAVER TAIL
  // =========================================================================
  const centerGroup = new THREE.Group();
  centerGroup.name = 'pancakeFuselage';
  root.add(centerGroup);

  // Forward dorsal spine fairing (cockpit rear x=2.85 -> wing box front x=1.48)
  const fwdSpineStations = [
    { x: f.cockpitRearX, yTop: 0.86, yBot: -0.58, halfW: 0.88, flatness: 0.55 },
    { x: wb.xFront, yTop: 0.88, yBot: -0.52, halfW: 0.88, flatness: 0.65 }
  ];
  const fwdSpine = new THREE.Mesh(createLoftedBody(fwdSpineStations, 24), mats.navyGreyUpper);
  fwdSpine.castShadow = true;
  fwdSpine.receiveShadow = true;
  centerGroup.add(fwdSpine);
  skinMeshes.push({ mesh: fwdSpine, normalMat: mats.navyGreyUpper });

  // Lower central pancake keel running continuously beneath wing box & between nacelles (x = 1.48 -> -7.15)
  const keelLen = wb.xFront - f.airbrakeHingeX;
  const keelMidX = (wb.xFront + f.airbrakeHingeX) * 0.5;
  const lowerPancake = new THREE.Mesh(
    new THREE.BoxGeometry(keelLen, 0.68, f.pancakeHalfWidth * 2),
    mats.navyGreyLower
  );
  lowerPancake.position.set(keelMidX, -0.02, 0); // Top at y = +0.32 (cleanly underneath wing box yBottom = 0.38!)
  lowerPancake.castShadow = true;
  lowerPancake.receiveShadow = true;
  centerGroup.add(lowerPancake);
  skinMeshes.push({ mesh: lowerPancake, normalMat: mats.navyGreyLower });

  // Internal Titanium Fuselage Keel Backbone (always visible -> connects radar, cockpit, wing box & tail in X-Ray/Skeleton!)
  const spineFrontLen = f.radomeBulkheadX - wb.xFront + 0.12;
  const fwdKeelBeam = new THREE.Mesh(
    new THREE.BoxGeometry(spineFrontLen, 0.18, 0.30),
    mats.titaniumDark
  );
  fwdKeelBeam.position.set((f.radomeBulkheadX + wb.xFront) * 0.5, 0.22, 0);
  centerGroup.add(fwdKeelBeam);

  // Structural vertical riser connecting radar bulkhead cleanly to forward keel beam
  const radarRiser = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.28, 0.24),
    mats.titaniumDark
  );
  radarRiser.position.set(f.radomeBulkheadX + 0.02, 0.18, 0);
  centerGroup.add(radarRiser);

  // Aft titanium keel beam connecting wing box rear spar to Beaver-Tail airbrake & arrestor hook bulkhead
  const aftKeelLen = Math.abs(wb.xRear - f.airbrakeHingeX) + 0.10;
  const aftKeelBeam = new THREE.Mesh(
    new THREE.BoxGeometry(aftKeelLen, 0.14, 0.32),
    mats.titaniumDark
  );
  aftKeelBeam.position.set((wb.xRear + f.airbrakeHingeX) * 0.5, -0.04, 0);
  centerGroup.add(aftKeelBeam);

  // Twin lateral structural cross-frames tying aft keel beam cleanly into both F110 engine mounts
  for (const fx of [-2.55, -5.20, -6.55]) {
    const crossFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.16, eng.nacelleZ * 1.92),
      mats.titaniumDark
    );
    crossFrame.position.set(fx, -0.05, 0);
    centerGroup.add(crossFrame);
  }

  // Removable Dorsal Cover Hatch over Titanium Wing Box (x = 1.48 -> -0.36)
  // Hidden in Cutaway mode so Titanium Wing Box & Screw Jacks are 100% open to view!
  const dorsalHatch = new THREE.Mesh(
    new THREE.BoxGeometry(wb.xFront - wb.xRear + 0.04, 0.06, f.pancakeHalfWidth * 2.15),
    mats.navyGreyUpper
  );
  dorsalHatch.position.set((wb.xFront + wb.xRear) * 0.5, wb.yTop + 0.03, 0);
  dorsalHatch.castShadow = true;
  centerGroup.add(dorsalHatch);
  cutawayHatchMeshes.push(dorsalHatch);
  skinMeshes.push({ mesh: dorsalHatch, normalMat: mats.navyGreyUpper, isCutHatch: true });

  // Red section-cut frame rim around the opened Wing-Box dorsal bay (visible only in Cutaway!)
  const wingBoxRimGroup = new THREE.Group();
  const wbMidX = (wb.xFront + wb.xRear) * 0.5;
  const wbLen = wb.xFront - wb.xRear;
  const wbRimZ = f.pancakeHalfWidth * 1.06;
  const rimFront = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, wbRimZ * 2), mats.cutawayRim);
  rimFront.position.set(wb.xFront, wb.yTop + 0.015, 0);
  const rimRear = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, wbRimZ * 2), mats.cutawayRim);
  rimRear.position.set(wb.xRear, wb.yTop + 0.015, 0);
  wingBoxRimGroup.add(rimFront, rimRear);
  centerGroup.add(wingBoxRimGroup);

  // Aft dorsal spine (wing box rear x=-0.36 -> airbrake hinge x=-7.15) tapering gently down into Beaver Tail
  const aftSpineStations = [
    { x: wb.xRear, yTop: 0.88, yBot: 0.30, halfW: 0.90, flatness: 0.65 },
    { x: -2.60, yTop: 0.72, yBot: 0.24, halfW: 0.88, flatness: 0.65 },
    { x: -5.20, yTop: 0.52, yBot: 0.16, halfW: 0.84, flatness: 0.65 },
    { x: f.airbrakeHingeX, yTop: 0.32, yBot: -0.26, halfW: 0.74, flatness: 0.70 }
  ];
  const aftSpine = new THREE.Mesh(createLoftedBody(aftSpineStations, 24), mats.navyGreyUpper);
  aftSpine.castShadow = true;
  aftSpine.receiveShadow = true;
  centerGroup.add(aftSpine);
  skinMeshes.push({ mesh: aftSpine, normalMat: mats.navyGreyUpper });

  // Iconic "Beaver Tail" fairing between the twin nozzles (x = -7.15 -> -8.55)
  const beaverStations = [
    { x: f.airbrakeHingeX, yTop: 0.28, yBot: -0.28, halfW: 0.72, flatness: 0.70 },
    { x: -7.90, yTop: 0.18, yBot: -0.18, halfW: 0.54, flatness: 0.70 },
    { x: f.beaverTailTipX, yTop: 0.05, yBot: -0.05, halfW: 0.30, flatness: 0.75 }
  ];
  const beaverTail = new THREE.Mesh(createLoftedBody(beaverStations, 20), mats.navyGreyUpper);
  beaverTail.castShadow = true;
  centerGroup.add(beaverTail);
  skinMeshes.push({ mesh: beaverTail, normalMat: mats.navyGreyUpper });

  // =========================================================================
  // 4. WING GLOVES (LERX) & TWIN ENGINE NACELLE OUTER SHELLS
  // =========================================================================
  for (const side of [-1, 1]) {
    const key = side > 0 ? 'right' : 'left';

    // Aerodynamic Wing Glove (swept triangular strake above the supersonic intake)
    const glovePts = [
      [f.gloveFrontX, side * 0.88],
      [1.45, side * 2.52],
      [0.10, side * 2.55],
      [f.gloveRearX, side * 1.98],
      [f.gloveRearX, side * 0.88]
    ];
    const gloveGeo = createSweptSurface(glovePts, 0.12);
    // createSweptSurface builds in XY; rotateX(+PI/2) maps +Y -> +Z and +Z -> -Y!
    gloveGeo.rotateX(Math.PI / 2);
    const gloveUpper = new THREE.Mesh(gloveGeo, mats.navyGreyUpper);
    gloveUpper.position.y = wb.yTop + 0.02;
    gloveUpper.castShadow = true;
    gloveUpper.receiveShadow = true;
    centerGroup.add(gloveUpper);

    const gloveLower = new THREE.Mesh(gloveGeo, mats.navyGreyLower);
    gloveLower.position.y = wb.yBottom - 0.02;
    centerGroup.add(gloveLower);

    if (side > 0) {
      // On Starboard (+Z), top wing-glove cover opens in Cutaway to reveal pivot & crank horn!
      cutawayHatchMeshes.push(gloveUpper);
      skinMeshes.push({ mesh: gloveUpper, normalMat: mats.navyGreyUpper, isCutHatch: true });
    } else {
      skinMeshes.push({ mesh: gloveUpper, normalMat: mats.navyGreyUpper });
    }
    skinMeshes.push({ mesh: gloveLower, normalMat: mats.navyGreyLower });

    // Outer Engine Nacelle Aerodynamic Shell wrapping the F110 engine (x = -2.20 -> -7.85)
    const nacLen = Math.abs(eng.stations.fanStartX - eng.stations.augmentorEndX);
    const nacMidX = (eng.stations.fanStartX + eng.stations.augmentorEndX) * 0.5;

    // Closed full nacelle exterior
    const nacClosedGeo = new THREE.CylinderGeometry(eng.nacelleSkinRadius, eng.nacelleSkinRadius, nacLen, 32, 1, true);
    nacClosedGeo.rotateZ(Math.PI / 2);
    const nacClosed = new THREE.Mesh(nacClosedGeo, mats.navyGreyUpper);
    nacClosed.position.set(nacMidX, eng.centerY, side * eng.nacelleZ);
    nacClosed.castShadow = true;
    nacClosed.receiveShadow = true;
    centerGroup.add(nacClosed);

    // Cutaway half-nacelle shell (keeps inboard/top/bottom intact, opens outward camera side!)
    const cutStart = side > 0 ? Math.PI * 0.44 : -Math.PI * 0.56;
    const nacCutGeo = new THREE.CylinderGeometry(eng.nacelleSkinRadius, eng.nacelleSkinRadius, nacLen, 24, 1, true, cutStart, Math.PI * 1.12);
    nacCutGeo.rotateZ(Math.PI / 2);
    const nacCut = new THREE.Mesh(nacCutGeo, mats.navyGreyUpper);
    nacCut.position.set(nacMidX, eng.centerY, side * eng.nacelleZ);
    centerGroup.add(nacCut);

    // Horizontal fairing bridge filling gap between inner nacelle and pancake center body
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(nacLen, 0.34, 0.55),
      mats.navyGreyUpper
    );
    bridge.position.set(nacMidX, 0.14, side * 1.05);
    centerGroup.add(bridge);

    nacelleExterior[key] = { side, nacClosed, nacCut };
    skinMeshes.push({ mesh: nacClosed, normalMat: mats.navyGreyUpper, isNacelle: true, side });
    skinMeshes.push({ mesh: nacCut, normalMat: mats.navyGreyUpper, isNacelle: true, side });
    skinMeshes.push({ mesh: bridge, normalMat: mats.navyGreyUpper });
  }

  // =========================================================================
  // 5. TWIN CANTED VERTICAL STABILIZERS, RUDDERS & VENTRAL STRAKES
  // =========================================================================
  const rudders = [];
  const tailerons = [];

  for (const side of [-1, 1]) {
    // --- Vertical Stabilizer anchored solidly on top of rear nacelle (y = finBaseY = 0.34) ---
    const finGroup = new THREE.Group();
    finGroup.name = `verticalFin_${side > 0 ? 'right' : 'left'}`;
    finGroup.userData.partId = 'tail';
    finGroup.position.set(0, tail.finBaseY, side * tail.finBaseZ);
    // Cant outward around X: starboard (+1) tilts toward +Z -> negative rotation.x!
    // Check: (0, +y, 0) rotated by -angle around X -> y' = y cos, z' = +y sin > 0!
    finGroup.rotation.x = -side * tail.finCantDeg * DEG2RAD;
    root.add(finGroup);

    const finPts = [
      [tail.finBaseXFront, 0],
      [tail.finBaseXRear + 0.52, 0], // Leaves exact trailing-edge bay for rudder!
      [-7.92, tail.finHeight],
      [-7.18, tail.finHeight]
    ];
    const finMesh = new THREE.Mesh(createSweptSurface(finPts, 0.10), mats.navyGreyUpper);
    finMesh.castShadow = true;
    finMesh.receiveShadow = true;
    finGroup.add(finMesh);
    skinMeshes.push({ mesh: finMesh, normalMat: mats.navyGreyUpper });

    // VF-31 Tomcatters-inspired Crimson Fin-Tip Accent Stripe
    const stripePts = [
      [-7.82, tail.finHeight - 0.34],
      [-7.10, tail.finHeight - 0.34],
      [-7.20, tail.finHeight - 0.04],
      [-7.90, tail.finHeight - 0.04]
    ];
    const stripeMesh = new THREE.Mesh(createSweptSurface(stripePts, 0.112), mats.squadronRed);
    finGroup.add(stripeMesh);
    skinMeshes.push({ mesh: stripeMesh, normalMat: mats.squadronRed });

    // Articulated Tapered Rudder mounted flush along exact trailing edge of vertical fin
    const rudderPivot = new THREE.Group();
    const rBaseX = tail.finBaseXRear + 0.52;
    rudderPivot.position.set(rBaseX, 0.04, 0);
    const hingeSweep = Math.atan2(-7.92 - rBaseX, tail.finHeight);
    rudderPivot.rotation.z = -hingeSweep;

    const rudderPts = [
      [0, 0],
      [-0.48, 0],
      [-0.26, tail.finHeight * 0.88],
      [0, tail.finHeight * 0.88]
    ];
    const rudderMesh = new THREE.Mesh(createSweptSurface(rudderPts, 0.068), mats.navyGreyLower);
    rudderMesh.castShadow = true;
    rudderPivot.add(rudderMesh);
    finGroup.add(rudderPivot);
    rudders.push(rudderPivot);
    skinMeshes.push({ mesh: rudderMesh, normalMat: mats.navyGreyLower });

    // --- Ventral Strake under each rear engine nacelle ---
    const strakePts = [
      [-5.35, 0],
      [-8.15, 0],
      [-7.85, -tail.strakeHeight],
      [-5.95, -tail.strakeHeight]
    ];
    const strake = new THREE.Mesh(createSweptSurface(strakePts, 0.06), mats.navyGreyLower);
    strake.position.set(0, tail.strakeBaseY, side * eng.nacelleZ);
    strake.rotation.x = side * 4.0 * DEG2RAD;
    root.add(strake);
    skinMeshes.push({ mesh: strake, normalMat: mats.navyGreyLower });

    // --- All-Moving Taileron (Pendel-Höhenruder) with solid titanium spindle ---
    const taileronPivot = new THREE.Group();
    taileronPivot.name = `taileron_${side > 0 ? 'right' : 'left'}`;
    taileronPivot.userData.partId = 'tail';
    taileronPivot.position.set(tail.taileronPivotX, tail.taileronPivotY, side * tail.taileronRootZ);

    // Titanium pivot shaft extending inboard into nacelle actuator bulkhead
    const spindle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.56, 14),
      mats.chromeRod
    );
    spindle.rotation.x = Math.PI / 2;
    spindle.position.z = -side * 0.22;
    taileronPivot.add(spindle);

    // Swept trapezoidal taileron stabilizer surface
    const tPts = [
      [1.15, 0],
      [-0.45, side * tail.taileronSpan],
      [-1.18, side * tail.taileronSpan],
      [-1.30, 0]
    ];
    const tGeo = createSweptSurface(tPts, 0.085);
    tGeo.rotateX(Math.PI / 2);
    const tMesh = new THREE.Mesh(tGeo, mats.navyGreyUpper);
    tMesh.castShadow = true;
    tMesh.receiveShadow = true;
    taileronPivot.add(tMesh);
    root.add(taileronPivot);
    tailerons.push(taileronPivot);
    skinMeshes.push({ mesh: tMesh, normalMat: mats.navyGreyUpper });
  }

  // =========================================================================
  // 6. UPPER & LOWER BEAVER-TAIL AIRBRAKES + CARRIER ARRESTOR HOOK
  // =========================================================================
  const airbrakeUpper = new THREE.Group();
  airbrakeUpper.position.set(f.airbrakeHingeX, 0.28, 0);
  const abUpGeo = new THREE.BoxGeometry(f.airbrakeLength, 0.05, 0.86);
  abUpGeo.translate(-f.airbrakeLength * 0.5, 0.025, 0);
  const abUpMesh = new THREE.Mesh(abUpGeo, mats.navyGreyUpper);
  const abUpInner = new THREE.Mesh(new THREE.BoxGeometry(f.airbrakeLength * 0.88, 0.02, 0.74), mats.squadronRed);
  abUpInner.position.set(-f.airbrakeLength * 0.5, -0.005, 0);
  airbrakeUpper.add(abUpMesh, abUpInner);
  root.add(airbrakeUpper);

  const airbrakeLower = new THREE.Group();
  airbrakeLower.position.set(f.airbrakeHingeX, -0.28, 0);
  const abLoGeo = new THREE.BoxGeometry(f.airbrakeLength, 0.05, 0.78);
  abLoGeo.translate(-f.airbrakeLength * 0.5, -0.025, 0);
  const abLoMesh = new THREE.Mesh(abLoGeo, mats.navyGreyLower);
  const abLoInner = new THREE.Mesh(new THREE.BoxGeometry(f.airbrakeLength * 0.88, 0.02, 0.66), mats.squadronRed);
  abLoInner.position.set(-f.airbrakeLength * 0.5, 0.005, 0);
  airbrakeLower.add(abLoMesh, abLoInner);
  root.add(airbrakeLower);

  // Carrier Arrestor Hook (Fanghaken) hinged cleanly under the Beaver Tail
  const hookPivot = new THREE.Group();
  hookPivot.name = 'arrestorHook';
  hookPivot.position.set(f.arrestorHookHingeX, f.arrestorHookHingeY, 0);
  const hookBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.038, f.arrestorHookLength, 10),
    mats.hookSteel
  );
  hookBeam.rotation.z = Math.PI / 2;
  hookBeam.position.x = -f.arrestorHookLength * 0.5;
  hookPivot.add(hookBeam);

  // Forged steel arresting catch shoe at tip
  const hookShoe = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.16, 0.11),
    mats.chromeRod
  );
  hookShoe.position.set(-f.arrestorHookLength - 0.04, -0.06, 0);
  hookPivot.add(hookShoe);
  root.add(hookPivot);

  proceduralExteriorOnly.push(airbrakeUpper, airbrakeLower, hookPivot, ...tailerons);

  let currentHookAngle = 0;
  let externalHullActive = false;
  let lastViewMode = 'cutaway';
  let lastDualCutaway = false;

  function update(telemetry, dt, elapsedTime) {
    // 1. Subtle radar dish azimuth scan inside radome
    radarGimbal.rotation.y = Math.sin(elapsedTime * 1.4) * 0.38;
    radarGimbal.rotation.z = Math.cos(elapsedTime * 0.85) * 0.12;

    // 2. All-moving taileron pitch
    for (const t of tailerons) {
      t.rotation.z = telemetry.taileronRad;
    }

    // 3. Subtle rudder deflection for visual life during flight
    const rudderAngle = telemetry.engineOff ? 0 : Math.sin(elapsedTime * 0.7) * 0.05;
    for (const r of rudders) {
      r.rotation.y = rudderAngle;
    }

    // 4. Beaver-tail upper & lower airbrakes
    const abAngle = telemetry.airbrake * 48 * DEG2RAD;
    airbrakeUpper.rotation.z = -abAngle; // Opens upward (-X rotates to +Y under negative Z rot!)
    airbrakeLower.rotation.z = abAngle;  // Opens downward

    // 5. Smooth arrestor hook deployment (0° stowed -> 38° deployed downward)
    const targetHook = telemetry.hookDown ? 38 * DEG2RAD : 0;
    currentHookAngle += (targetHook - currentHookAngle) * Math.min(1, dt * 6.0);
    hookPivot.rotation.z = currentHookAngle;
  }

  function setViewMode(mode, dualCutaway) {
    lastViewMode = mode;
    lastDualCutaway = Boolean(dualCutaway);

    const isCut = mode === 'cutaway';
    const isXray = mode === 'xray';
    const isSkeleton = mode === 'skeleton';

    // When the real GLB hull is active, hide all procedural exterior shell & control surfaces
    // while keeping internal APG-71 radar, tandem NACES cockpit/HUD, and titanium keel spine!
    if (externalHullActive) {
      wingBoxRimGroup.visible = false;
      canopyMesh.visible = false;
      for (const obj of proceduralExteriorOnly) obj.visible = false;
      for (const item of skinMeshes) item.mesh.visible = false;
      for (const key of ['right', 'left']) {
        nacelleExterior[key].nacClosed.visible = false;
        nacelleExterior[key].nacCut.visible = false;
      }
      return;
    }

    wingBoxRimGroup.visible = isCut;
    canopyMesh.visible = !isSkeleton;
    for (const obj of proceduralExteriorOnly) obj.visible = !isSkeleton;

    for (const item of skinMeshes) {
      if (item.isNacelle) continue;
      if (isSkeleton) {
        item.mesh.visible = false;
      } else if (item.isCutHatch) {
        item.mesh.visible = !isCut;
        item.mesh.material = isXray ? mats.xrayShell : item.normalMat;
      } else {
        item.mesh.visible = true;
        item.mesh.material = isXray ? mats.xrayShell : item.normalMat;
      }
    }

    for (const key of ['right', 'left']) {
      const n = nacelleExterior[key];
      const cutThisSide = isCut && (n.side > 0 || dualCutaway);
      if (isSkeleton) {
        n.nacClosed.visible = false;
        n.nacCut.visible = false;
      } else if (isXray) {
        n.nacClosed.visible = true;
        n.nacCut.visible = false;
        n.nacClosed.material = mats.xrayShell;
      } else {
        n.nacClosed.visible = !cutThisSide;
        n.nacCut.visible = cutThisSide;
        n.nacClosed.material = mats.navyGreyUpper;
        n.nacCut.material = mats.navyGreyUpper;
      }
    }
  }

  function setExternalHullActive(active) {
    externalHullActive = Boolean(active);
    setViewMode(lastViewMode, lastDualCutaway);
  }

  return {
    group: root,
    radarGimbal,
    tailerons,
    rudders,
    airbrakeUpper,
    airbrakeLower,
    hookPivot,
    update,
    setViewMode,
    setExternalHullActive
  };
}
