// USS Nimitz (CVN-68) – Nuclear Propulsion & Catapult Steam Generation Cutaway
// 2× Westinghouse A4W PWR Reactors, Primary (Orange-Red) & Secondary (Cyan) Loops,
// 4 Steam Generators, 4 Turbines/Gearboxes, 4 Rotating Shafts & 5-Blade Bronze Propellers,
// 2 Twin Rudders, Catapult Steam Accumulators & Launch-Coupled Animated Flow Pulses.

import * as THREE from 'three';
import { NIMITZ_SPECS } from './nz-data.js';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function createPipeMesh(points, radius, material, tubularSegments = 28) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    'catmullrom',
    0.25
  );
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, 10, false);
  const mesh = new THREE.Mesh(geo, material);
  return { mesh, curve };
}

/**
 * Builds a realistic 5-blade naval bronze propeller (6.4 m diameter) with hub cone & pitched blades.
 */
function buildFiveBladePropeller(matBronze, matHub) {
  const prop = new THREE.Group();

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 1.85, 14), matHub);
  hub.rotation.z = Math.PI / 2;
  prop.add(hub);

  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 14), matBronze);
  cone.rotation.z = Math.PI / 2;
  cone.position.x = -1.55;
  prop.add(cone);

  // Sculpted 5-blade airfoil silhouette
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0.35);
  bladeShape.bezierCurveTo(0.82, 0.95, 1.15, 2.25, 0.58, 3.05);
  bladeShape.bezierCurveTo(0.22, 3.32, -0.35, 3.25, -0.68, 2.75);
  bladeShape.bezierCurveTo(-0.98, 2.15, -0.72, 1.05, 0, 0.35);

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2
  });
  bladeGeo.translate(0, 0, -0.07);

  for (let i = 0; i < 5; i++) {
    const holder = new THREE.Group();
    holder.rotation.x = (i / 5) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, matBronze);
    blade.rotation.y = 0.48; // Hydrodynamic blade pitch
    holder.add(blade);
    prop.add(holder);
  }

  return prop;
}

/**
 * Builds a complete Westinghouse A4W Pressurized Water Reactor compartment:
 * Containment shielding shell, pressure vessel, glowing core, control-rod cluster & 2 flanking steam generators.
 */
function buildReactorPlant(centerX, mats, primaryCurves, secondaryStartPoints) {
  const plant = new THREE.Group();
  plant.position.set(centerX, 0, 0);

  // Protective Containment Enclosure (cylindrical ribbed steel shielding, semi-transparent for core visibility)
  const contShell = new THREE.Mesh(
    new THREE.CylinderGeometry(4.5, 4.7, 9.4, 16, 1, true),
    mats.containment
  );
  contShell.position.y = 6.0;
  plant.add(contShell);

  for (const ry of [2.0, 6.0, 10.2]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.65, 0.24, 8, 24), mats.steelDark);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    plant.add(ring);
  }

  // Heavy deck-level reactor foundation pedestal
  const basePad = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.2, 19.0), mats.steelDark);
  basePad.position.y = 1.4;
  plant.add(basePad);

  // Reactor Pressure Vessel (RPV)
  const rpvBody = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 5.4, 20), mats.rpvSteel);
  rpvBody.position.y = 5.8;
  plant.add(rpvBody);

  const rpvTop = new THREE.Mesh(
    new THREE.SphereGeometry(2.25, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.rpvSteel
  );
  rpvTop.position.y = 8.5;
  plant.add(rpvTop);

  const rpvBot = new THREE.Mesh(
    new THREE.SphereGeometry(2.25, 20, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    mats.rpvSteel
  );
  rpvBot.position.y = 3.1;
  plant.add(rpvBot);

  // Bolted flange collar & Control Rod Drive Mechanisms (CRDM)
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 0.55, 20), mats.steelMid);
  flange.position.y = 8.45;
  plant.add(flange);

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.1, 8), mats.shaftMetal);
    rod.position.set(Math.cos(ang) * 0.95, 10.5, Math.sin(ang) * 0.95);
    plant.add(rod);
  }

  // Subtly Glowing Nuclear Core (visible cutaway bands around the RPV waist)
  const coreMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.38, 2.45, 20), mats.coreGlow);
  coreMesh.position.y = 5.6;
  plant.add(coreMesh);

  for (const cy of [4.4, 5.6, 6.8]) {
    const coreBand = new THREE.Mesh(new THREE.TorusGeometry(2.44, 0.12, 8, 24), mats.primaryGlow);
    coreBand.rotation.x = Math.PI / 2;
    coreBand.position.y = cy;
    plant.add(coreBand);
  }

  // 2 Flanking Steam Generators (Heat Exchangers) – Port (-Z) & Starboard (+Z)
  for (const side of [-1, 1]) {
    const sgZ = side * 7.4;

    // Lower heat-exchanger shell (Primary side: warm orange-tinted steel)
    const sgLower = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 3.6, 16), mats.sgLower);
    sgLower.position.set(0, 4.4, sgZ);
    plant.add(sgLower);

    // Upper steam drum (Secondary side: clean cyan-tinted steel)
    const sgUpper = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.38, 3.0, 16), mats.sgUpper);
    sgUpper.position.set(0, 7.6, sgZ);
    plant.add(sgUpper);

    const sgCap = new THREE.Mesh(
      new THREE.SphereGeometry(1.68, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      mats.sgUpper
    );
    sgCap.position.set(0, 9.1, sgZ);
    plant.add(sgCap);

    // Separating tube-sheet divider ring (visually emphasizes strict primary/secondary isolation!)
    const divider = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.14, 8, 20), mats.steelMid);
    divider.rotation.x = Math.PI / 2;
    divider.position.set(0, 6.2, sgZ);
    plant.add(divider);

    // Primary Coolant Pump (between SG bottom and RPV return)
    const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 1.8, 12), mats.primaryPipe);
    pump.position.set(side * 1.4, 2.8, side * 4.5);
    plant.add(pump);

    // Closed Primary Loop – Hot Leg (RPV upper -> SG lower coil)
    const hotLeg = createPipeMesh(
      [
        [centerX, 6.7, side * 2.2],
        [centerX - 0.8, 6.8, side * 4.7],
        [centerX, 5.6, side * 7.2]
      ],
      0.42,
      mats.primaryPipe,
      18
    );
    hotLeg.mesh.position.x -= centerX;
    plant.add(hotLeg.mesh);
    primaryCurves.push(hotLeg.curve);

    // Closed Primary Loop – Cold Leg (SG bottom -> Pump -> RPV lower)
    const coldLeg = createPipeMesh(
      [
        [centerX, 3.1, side * 7.2],
        [centerX + side * 1.4, 2.7, side * 4.5],
        [centerX, 3.8, side * 2.2]
      ],
      0.38,
      mats.primaryPipe,
      18
    );
    coldLeg.mesh.position.x -= centerX;
    plant.add(coldLeg.mesh);
    primaryCurves.push(coldLeg.curve);

    secondaryStartPoints.push([centerX, 10.6, sgZ, side]);
  }

  return { group: plant, coreMesh };
}

export function buildNimitzPropulsion() {
  const root = new THREE.Group();
  root.name = 'nuclearPropulsionPlant';

  // Internal machinery group (shown cleanly in X-Ray mode so hull interior never bleeds at xray=0)
  const internalGroup = new THREE.Group();
  internalGroup.name = 'reactorAndSteamInternals';
  internalGroup.visible = false;
  root.add(internalGroup);

  // External stern propulsion hardware (4× 5-blade bronze propellers + 2 rudders + shaft struts)
  const sternExternalGroup = new THREE.Group();
  sternExternalGroup.name = 'sternPropellersAndRudders';
  root.add(sternExternalGroup);

  // Color-Coded Engineering Materials
  // Orange-Red = Primary Loop | Cyan = Secondary Steam | Yellow/Bronze/Metal = Shafts & Gears
  const mats = {
    containment: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.65,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    rpvSteel: new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.32,
      metalness: 0.82
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.52,
      metalness: 0.68
    }),
    steelMid: new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.36,
      metalness: 0.78
    }),
    coreGlow: new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff4500,
      emissiveIntensity: 1.45,
      roughness: 0.25,
      metalness: 0.15
    }),
    primaryPipe: new THREE.MeshStandardMaterial({
      color: 0xea580c,
      emissive: 0xdc2626,
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.45
    }),
    primaryGlow: new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.0, 0.62, 0.18)
    }),
    sgLower: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0x9a3412,
      emissiveIntensity: 0.32,
      roughness: 0.42,
      metalness: 0.58
    }),
    sgUpper: new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.36,
      roughness: 0.34,
      metalness: 0.62
    }),
    steamPipe: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.48,
      roughness: 0.28,
      metalness: 0.42
    }),
    catSteamPipe: new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      roughness: 0.22,
      metalness: 0.35
    }),
    accumulatorBody: new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      roughness: 0.34,
      metalness: 0.76
    }),
    accumulatorGlow: new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.45, 1.55, 2.2)
    }),
    turbineCasing: new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x0369a1,
      emissiveIntensity: 0.18,
      roughness: 0.38,
      metalness: 0.75
    }),
    gearboxAccent: new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.36,
      metalness: 0.52
    }),
    shaftMetal: new THREE.MeshStandardMaterial({
      color: 0xd4a94e,
      roughness: 0.28,
      metalness: 0.84
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: 0xd49b42,
      roughness: 0.26,
      metalness: 0.86
    }),
    rudderSteel: new THREE.MeshStandardMaterial({
      color: 0x525d6b,
      roughness: 0.55,
      metalness: 0.42
    })
  };

  // =========================================================================
  // 1. TWO A4W PRESSURIZED WATER REACTOR COMPARTMENTS (Forward & Aft)
  // =========================================================================
  const primaryCurves = [];
  const secondaryStartPoints = [];
  const reactorCores = [];

  const reactorXs = [12.0, -46.0];
  for (const rx of reactorXs) {
    const plant = buildReactorPlant(rx, mats, primaryCurves, secondaryStartPoints);
    internalGroup.add(plant.group);
    reactorCores.push(plant.coreMesh);
  }

  // =========================================================================
  // 2. FOUR STEAM TURBINES, REDUCTION GEARBOXES, 4 ROTATING SHAFTS & PROPELLERS
  // =========================================================================
  const propSteamCurves = [];
  const shaftAssemblies = [];
  const propellerAssemblies = [];

  const turbineSpecs = [
    // Forward Reactor (#1, x=+12) feeds outboard shafts (port & starboard)
    { rx: 12.0, tx: -12.0, tz: 10.4, propX: -148.0, propZ: 10.8, propY: -4.2, dir: 1 },
    { rx: 12.0, tx: -12.0, tz: -10.4, propX: -148.0, propZ: -10.8, propY: -4.2, dir: -1 },
    // Aft Reactor (#2, x=-46) feeds inboard shafts (port & starboard)
    { rx: -46.0, tx: -74.0, tz: 4.8, propX: -159.0, propZ: 4.5, propY: -4.4, dir: -1 },
    { rx: -46.0, tx: -74.0, tz: -4.8, propX: -159.0, propZ: -4.5, propY: -4.4, dir: 1 }
  ];

  for (const ts of turbineSpecs) {
    const side = Math.sign(ts.tz);

    // Secondary steam feed line from SG top -> Main Turbine
    const pipe = createPipeMesh(
      [
        [ts.rx, 10.6, side * 7.4],
        [ts.rx - 7.0, 10.8, ts.tz],
        [ts.tx + 7.5, 6.2, ts.tz],
        [ts.tx + 2.5, 4.2, ts.tz]
      ],
      0.34,
      mats.steamPipe,
      24
    );
    internalGroup.add(pipe.mesh);
    propSteamCurves.push(pipe.curve);

    // HP/LP Steam Turbine + Reduction Gearbox Block
    const turbGroup = new THREE.Group();
    turbGroup.position.set(ts.tx, 3.0, ts.tz);

    const hpTurb = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.55, 5.2, 14), mats.turbineCasing);
    hpTurb.rotation.z = Math.PI / 2;
    hpTurb.position.set(2.4, 0.7, 0);
    turbGroup.add(hpTurb);

    const lpTurb = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.35, 5.8, 14), mats.turbineCasing);
    lpTurb.rotation.z = Math.PI / 2;
    lpTurb.position.set(-2.6, 0.6, 0);
    turbGroup.add(lpTurb);

    const gearbox = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.6, 4.2), mats.steelDark);
    gearbox.position.set(-7.2, 0.2, 0);
    turbGroup.add(gearbox);

    const gearTrim = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.45, 4.35), mats.gearboxAccent);
    gearTrim.position.set(-7.2, 1.9, 0);
    turbGroup.add(gearTrim);

    internalGroup.add(turbGroup);

    // Long Rotating Propeller Shaft (sloping down from gearbox to stern propeller)
    const startPt = new THREE.Vector3(ts.tx - 9.2, 2.4, ts.tz);
    const endPt = new THREE.Vector3(ts.propX, ts.propY, ts.propZ);
    const shaftVec = new THREE.Vector3().subVectors(endPt, startPt);
    const shaftLen = shaftVec.length();
    const midPt = new THREE.Vector3().addVectors(startPt, endPt).multiplyScalar(0.5);

    const shaftPivot = new THREE.Group();
    shaftPivot.position.copy(midPt);
    // Align local +X axis along shaftVec
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(1, 0, 0),
      shaftVec.clone().normalize()
    );
    shaftPivot.quaternion.copy(quat);

    const shaftSpin = new THREE.Group();
    const shaftCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, shaftLen, 12),
      mats.shaftMetal
    );
    shaftCyl.rotation.z = Math.PI / 2;
    shaftSpin.add(shaftCyl);

    // Visible coupling flanges & helical markers along shaft so rotation reads clearly
    const couplerCount = Math.floor(shaftLen / 16);
    for (let c = 1; c < couplerCount; c++) {
      const cx = -shaftLen * 0.5 + (c / couplerCount) * shaftLen;
      const flange = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.15, 1.15), mats.gearboxAccent);
      flange.position.x = cx;
      flange.rotation.x = c * 0.7;
      shaftSpin.add(flange);
    }

    shaftPivot.add(shaftSpin);
    internalGroup.add(shaftPivot);
    shaftAssemblies.push({ spinGroup: shaftSpin, dir: ts.dir });

    // Stern 5-Blade Bronze Propeller (mounted externally under stern)
    const propHolder = new THREE.Group();
    propHolder.position.copy(endPt);
    propHolder.quaternion.copy(quat);
    const propMesh = buildFiveBladePropeller(mats.bronze, mats.steelDark);
    propHolder.add(propMesh);
    sternExternalGroup.add(propHolder);
    propellerAssemblies.push({ spinGroup: propMesh, dir: ts.dir });

    // Hull A-Frame Shaft Strut supporting the stern bossing
    const strut = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.6, 0.45), mats.rudderSteel);
    strut.position.set(ts.propX + 2.8, ts.propY + 2.1, ts.propZ);
    strut.rotation.x = side * 0.18;
    sternExternalGroup.add(strut);
  }

  // Twin Stern Rudders behind the propeller wash
  for (const rz of [-6.4, 6.4]) {
    const rudder = new THREE.Group();
    rudder.position.set(-163.5, -4.5, rz);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(4.8, 6.2, 0.65), mats.rudderSteel);
    rudder.add(blade);
    const stock = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 4.2, 10), mats.steelMid);
    stock.position.set(0.6, 3.8, 0);
    rudder.add(stock);

    sternExternalGroup.add(rudder);
  }

  // =========================================================================
  // 3. CATAPULT STEAM RISERS & ACCUMULATORS (Dampfspeicher) -> C-13 CYLINDERS
  // =========================================================================
  const cat1 = NIMITZ_SPECS.catapults[0];
  const { catCylinderY, catCylinderSpacingZ } = NIMITZ_SPECS.machinery;

  const riserCurves = [];
  const launchFeedCurves = [];
  const accumulatorGauges = [];

  // Accumulator tanks directly beneath the flight deck (Gallery deck level y = 16.5 m)
  const accSpecs = [
    { x: 42.5, y: 16.4, z: cat1.z, len: 13.0, primaryBow: true },       // Cat 1 main accumulator
    { x: 38.0, y: 16.4, z: -6.8, len: 12.0, primaryBow: true },         // Cat 2 bow accumulator
    { x: -24.0, y: 16.4, z: -16.5, len: 11.0, primaryBow: false }       // Cat 3/4 waist accumulator
  ];

  for (const acc of accSpecs) {
    const tank = new THREE.Group();
    tank.position.set(acc.x, acc.y, acc.z);

    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, acc.len, 18), mats.accumulatorBody);
    cyl.rotation.z = Math.PI / 2;
    tank.add(cyl);

    for (const endSide of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.75, 16, 10), mats.accumulatorBody);
      cap.position.x = endSide * acc.len * 0.5;
      tank.add(cap);
    }

    // Glowing cyan pressure gauge core bands (react dynamically to catapult launch & recharge!)
    const gaugeMat = mats.accumulatorGlow.clone();
    const gaugeCore = new THREE.Mesh(
      new THREE.CylinderGeometry(1.86, 1.86, acc.len * 0.72, 18),
      gaugeMat
    );
    gaugeCore.rotation.z = Math.PI / 2;
    tank.add(gaugeCore);

    for (const bx of [-acc.len * 0.34, 0, acc.len * 0.34]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.14, 8, 22), mats.steelMid);
      band.rotation.y = Math.PI / 2;
      band.position.x = bx;
      tank.add(band);
    }

    internalGroup.add(tank);
    accumulatorGauges.push({ mesh: gaugeCore, mat: gaugeMat, baseLen: acc.len * 0.72, primaryBow: acc.primaryBow });
  }

  // Steam Risers (Steigleitungen) from Forward & Aft Steam Generators up to the Accumulators
  const riserPaths = [
    // Forward Reactor starboard SG -> Cat 1 Accumulator
    [[12.0, 10.6, 7.4], [22.0, 13.8, 8.8], [32.0, 16.4, cat1.z], [36.5, 16.4, cat1.z]],
    // Forward Reactor port SG -> Cat 2 Accumulator
    [[12.0, 10.6, -7.4], [21.0, 13.8, -7.2], [29.0, 16.4, -6.8], [32.5, 16.4, -6.8]],
    // Cross-connect header between Cat 2 & Cat 1 Accumulators
    [[38.0, 16.4, -5.0], [40.0, 16.0, 1.5], [42.5, 16.4, cat1.z - 1.5]],
    // Aft Reactor port SG -> Waist Cat 3/4 Accumulator
    [[-46.0, 10.6, -7.4], [-38.0, 13.6, -12.5], [-31.0, 16.4, -16.5], [-29.0, 16.4, -16.5]],
    // Aft Reactor starboard SG -> Forward main steam header reinforcement
    [[-46.0, 10.6, 7.4], [-22.0, 11.4, 8.2], [4.0, 11.6, 8.4], [12.0, 10.8, 7.4]]
  ];

  for (const pts of riserPaths) {
    const p = createPipeMesh(pts, 0.34, mats.steamPipe, 22);
    internalGroup.add(p.mesh);
    riserCurves.push(p.curve);
  }

  // High-Flow Catapult Feed Pipes (Cat 1 Accumulator -> Twin C-13 Steam Cylinders)
  for (const side of [-1, 1]) {
    const feed = createPipeMesh(
      [
        [48.5, 16.4, cat1.z + side * 0.6],
        [51.5, 17.4, cat1.z + side * catCylinderSpacingZ],
        [54.5, catCylinderY, cat1.z + side * catCylinderSpacingZ]
      ],
      0.32,
      mats.catSteamPipe,
      14
    );
    internalGroup.add(feed.mesh);
    launchFeedCurves.push(feed.curve);
  }

  // =========================================================================
  // 4. ANIMATED FLOW PULSES (InstancedMesh beads along Primary, Secondary & Launch Pipes)
  // =========================================================================
  const pulseGeo = new THREE.SphereGeometry(0.42, 8, 6);

  function createPulseSystem(curves, pulsesPerCurve, colorRGB) {
    const total = curves.length * pulsesPerCurve;
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(...colorRGB) });
    const inst = new THREE.InstancedMesh(pulseGeo, mat, total);
    inst.frustumCulled = false;
    internalGroup.add(inst);
    return { curves, pulsesPerCurve, inst, mat, phase: 0 };
  }

  const primaryPulses = createPulseSystem(primaryCurves, 5, [2.2, 0.58, 0.14]);
  const propSteamPulses = createPulseSystem(propSteamCurves, 7, [0.45, 1.65, 2.2]);
  const riserPulses = createPulseSystem(riserCurves, 6, [0.55, 1.75, 2.3]);
  const launchFeedPulses = createPulseSystem(launchFeedCurves, 5, [0.85, 2.1, 2.6]);

  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpMat = new THREE.Matrix4();

  function updatePulseSystem(sys, dt, speed, scaleMul) {
    sys.phase = (sys.phase + dt * speed) % 1.0;
    tmpScale.setScalar(scaleMul);
    let idx = 0;
    for (let c = 0; c < sys.curves.length; c++) {
      const curve = sys.curves[c];
      for (let k = 0; k < sys.pulsesPerCurve; k++) {
        const u = (sys.phase + k / sys.pulsesPerCurve + c * 0.17) % 1.0;
        curve.getPointAt(u, tmpPos);
        tmpMat.compose(tmpPos, tmpQuat, tmpScale);
        sys.inst.setMatrixAt(idx++, tmpMat);
      }
    }
    sys.inst.instanceMatrix.needsUpdate = true;
  }

  // =========================================================================
  // API: X-Ray Visibility & Dynamic Update (Coupled to Catapult Launch!)
  // =========================================================================
  let lastElapsed = 0;

  function setXray(amount) {
    internalGroup.visible = amount > 0.02;
  }

  function update(machinery, elapsedTime) {
    const dt = clamp(elapsedTime - lastElapsed, 0, 0.05);
    lastElapsed = elapsedTime;

    // 1. Continuous Shaft & 5-Blade Bronze Propeller Rotation (always active)
    const propAngle = elapsedTime * 5.2;
    for (const sh of shaftAssemblies) {
      sh.spinGroup.rotation.x = propAngle * sh.dir;
    }
    for (const pr of propellerAssemblies) {
      pr.spinGroup.rotation.x = propAngle * pr.dir;
    }

    if (!internalGroup.visible) return;

    // 2. Subtle Reactor Core Thermal Breathing
    const coreBreath = 1.32 + Math.sin(elapsedTime * 2.4) * 0.18;
    mats.coreGlow.emissiveIntensity = coreBreath;

    // 3. Catapult Steam Launch & Accumulator Recharge Coupling
    const steamInt = machinery?.steamIntensity ?? 0;
    const steamBar = machinery?.steamBar ?? 41.0;
    const pistonProg = machinery?.catPistonProgress ?? 0;

    // chargeFrac: 1.0 at 41 bar (full), 0.0 at 26 bar (depleted right after launch)
    const chargeFrac = clamp((steamBar - 26.0) / 15.0, 0, 1);
    const launchSurge = clamp(steamInt * (pistonProg > 0.01 ? 1.0 : 0.45), 0, 1);
    const isRecharging = launchSurge < 0.25 && chargeFrac < 0.96;

    // Accumulator visual pressure bar + brief launch flash
    for (const acc of accumulatorGauges) {
      if (acc.primaryBow) {
        const fillScale = 0.28 + 0.72 * chargeFrac;
        acc.mesh.scale.y = fillScale; // Cylinder rotated Z=90°, so local Y is horizontal length!
        const flash = launchSurge * 0.95;
        acc.mat.color.setRGB(
          0.42 + flash * 1.15,
          1.25 + chargeFrac * 0.45 + flash * 0.95,
          1.75 + chargeFrac * 0.55 + flash * 0.75
        );
      } else {
        acc.mesh.scale.y = 0.95;
        acc.mat.color.setRGB(0.4, 1.45, 2.05);
      }
    }

    // Intensify Catapult Steam Feed Pipe glow during launch stroke
    mats.catSteamPipe.emissiveIntensity = 0.55 + launchSurge * 1.65;
    mats.steamPipe.emissiveIntensity = 0.45 + (isRecharging ? 0.55 : launchSurge * 0.35);

    // 4. Animate Flow Pulses along all circuits
    updatePulseSystem(primaryPulses, dt, 0.48, 1.0);
    updatePulseSystem(propSteamPulses, dt, 0.36, 0.92);

    const riserSpeed = isRecharging ? 0.95 : 0.28 + launchSurge * 0.45;
    const riserScale = isRecharging ? 1.25 : 0.85 + launchSurge * 0.25;
    updatePulseSystem(riserPulses, dt, riserSpeed, riserScale);

    const feedSpeed = 0.25 + launchSurge * 2.4;
    const feedScale = 0.65 + launchSurge * 0.95;
    launchFeedPulses.mat.color.setRGB(
      0.7 + launchSurge * 1.6,
      1.7 + launchSurge * 0.8,
      2.2 + launchSurge * 0.5
    );
    updatePulseSystem(launchFeedPulses, dt, feedSpeed, feedScale);
  }

  return {
    group: root,
    setXray,
    update
  };
}
