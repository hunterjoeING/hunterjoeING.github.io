// Procedural 3D Builder for UP Big Boy Chassis, Dynamic Track, Boxpok Wheels,
// Cutaway 603 mm Cylinders, Piston Valves & Dual Walschaerts/Heusinger Valve Gear.

import * as THREE from 'three';
import { BIG_BOY_SPECS, RADIUS_ROD_LENGTH } from './specs.js';

const { wheels, cylinder, valveGear, zPlanes } = BIG_BOY_SPECS;

import { driverAxle, suspension } from './bb-model-wheels.js';
import { buildCylinderAssembly } from './bb-model-cylinders.js';
import { createFlutedRod, placeRodBetween, spanPin } from './bb-model-rods.js';
import { bar, box, plate, weld, instanceMoving } from './bb-geometry.js';
export function buildEngineUnit(engineSpec, mats, pivotOriginX = 0, bindInstances = instanceMoving) {
  const root = new THREE.Group();
  root.position.set(pivotOriginX, 0, 0);
  // All child coordinates are expressed in straight-track world X minus pivotOriginX!
  const toLocalX = (wx) => wx - pivotOriginX;

  const cylLocalX = toLocalX(engineSpec.cylinderX);
  const driverLocalXs = engineSpec.driverXs.map(toLocalX);
  const mainLocalX = driverLocalXs[engineSpec.mainAxleIndex];
  const yAxle = wheels.driverRadius;

  // 1. Heavy Cast Bar Frame & Leaf/Coil Suspension Rigging
  const frameFrontX = cylLocalX + 0.65;
  const frameRearX = driverLocalXs[3] - 0.95;
  const frameLen = frameFrontX - frameRearX;
  const frameMidX = (frameFrontX + frameRearX) * 0.5;

  const springLift = .62;
  const frame = new THREE.Group();
  frame.userData.partId = 'articulated_chassis';
  for (const s of [-1, 1]) {
    const z = s * zPlanes.frameHalf;
    box(frame, mats.castSteelDark, frameMidX, yAxle + .23, z, frameLen, .40, zPlanes.frameThick);
    for (const ax of driverLocalXs) {
      suspension(frame, mats, ax, yAxle, z, springLift);
      const shoeX = ax - .86, shoeZ = s * zPlanes.wheelCenter;
      plate(frame, mats.castSteel, [[-.085, -.23], [.035, -.23], [.006, 0], [.041, .22], [-.074, .24]], .102, shoeX, yAxle - .03, shoeZ);
      bar(frame, mats.castSteelDark, [shoeX, yAxle, shoeZ], [ax - .68, yAxle + .43, z], .042);
    }
    for (const [a, b] of driverLocalXs.slice(1).map((ax, i) => [ax, driverLocalXs[i]]))
      bar(frame, mats.castSteel, [a + .49, yAxle + springLift + .495, z], [b - .49, yAxle + springLift + .495, z], .049);
  }
  for (const ax of driverLocalXs) {
    box(frame, mats.castSteelDark, ax + .30, 1.16, 0, .24, .31, 1.19);
    if (engineSpec.id === 'front') {
      // Split bolster leaves room for the articulated main steam receiver.
      for (const s of [-1,1]) {
        box(frame,mats.castSteel,ax+.30,1.52,s*.38,.26,.56,.27);
        box(frame,mats.castSteelDark,ax+.30,1.86,s*.43,.47,.23,.36);
      }
    } else {
      box(frame, mats.castSteel, ax + .30, 1.52, 0, .26, .56, .63);
      box(frame, mats.castSteelDark, ax + .30, 1.86, 0, .47, .23, .90);
    }
  }
  if (engineSpec.id === 'rear') {
    for (const s of [-1, 1])
      plate(frame, mats.castSteelDark, [[-13.16, 1.47], [-12.68, 1.33], [-9.35, 1.04], [-8.9, 1.12], [-8.9, 1.82], [-13.16, 1.98]], .14, 0, 0, s * .49);
  }
  if (engineSpec.id === 'front') {
    for (const s of [-1,1]) {
      box(frame,mats.castSteel,toLocalX(4.20),1.85,s*.52,.82,.22,.46);
      box(frame,mats.castSteel,toLocalX(7.54),1.96,s*.725,.28,.16,.66);
    }
  }
  root.add(weld(frame));
  // 2. Four 68-inch Boxpok Driving Wheelsets (with 90° left-right quartering baked into each axle!)
  const wheelsets = [];
  for (let i = 0; i < 4; i++) {
    const axleGroup = driverAxle(i === engineSpec.mainAxleIndex, mats);
    axleGroup.position.set(driverLocalXs[i], yAxle, 0);
    axleGroup.userData.partId = 'boxpok_drivers';
    root.add(axleGroup);
    wheelsets.push(axleGroup);
  }

  const driverInstances = new THREE.Group();
  driverInstances.userData.partId = "boxpok_drivers";
  root.add(driverInstances);
  const syncDrivers = bindInstances(driverInstances, wheelsets);

  // 3. Left & Right 603 mm High-Pressure Cylinders + Piston-Valve Chests
  const rightCyl = buildCylinderAssembly(cylLocalX, +1, mats, true, engineSpec.id);
  const leftCyl = buildCylinderAssembly(cylLocalX, -1, mats, false, engineSpec.id);
  root.add(rightCyl.group, leftCyl.group);

  // 4. Complete Driving Rods & Walschaerts/Heusinger Valve Gear for BOTH sides!
  const gearSides = {};
  const rodPivots = [];
  for (const sideName of ['right', 'left']) {
    const s = sideName === 'right' ? 1 : -1;
    const gGroup = new THREE.Group();
    gGroup.userData.partId = 'walschaerts_gear';

    // Slidebars (Gleitbahnen) & Motion Bracket supporting expansion link trunnion
    const chMidLocalX = mainLocalX + valveGear.mainRodLength;
    const guideLen = cylinder.stroke + 0.56;
    const upperGuide = new THREE.Mesh(new THREE.BoxGeometry(guideLen, 0.065, 0.085), mats.polishedSteel);
    upperGuide.position.set(chMidLocalX, yAxle + 0.165, s * zPlanes.mainRod);
    const lowerGuide = new THREE.Mesh(new THREE.BoxGeometry(guideLen, 0.055, 0.085), mats.polishedSteel);
    lowerGuide.position.set(chMidLocalX, yAxle - 0.165, s * zPlanes.mainRod);
    gGroup.add(upperGuide, lowerGuide);

    // Motion bracket supporting the expansion link trunnion & guide bar rear end
    const linkPivotLocalX = mainLocalX + valveGear.linkPivotDx;
    const linkPivotY = yAxle + valveGear.linkPivotDy;
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.92, 0.14), mats.castSteel);
    bracket.position.set(linkPivotLocalX, linkPivotY + 0.18, s * (zPlanes.expansionLink - 0.14));
    gGroup.add(bracket);

    // Yoke guide ends to the cylinder rear cover and the motion bracket.
    for (const sign of [-1, 1]) {
      const gy = yAxle + sign * .165;
      bar(gGroup, mats.castSteel, [chMidLocalX + .60, gy, s * zPlanes.mainRod], [cylLocalX - .54, gy, s * zPlanes.mainRod], .046);
      bar(gGroup, mats.castSteel, [chMidLocalX - .67, gy, s * zPlanes.mainRod], [linkPivotLocalX, linkPivotY - .17, s * (zPlanes.expansionLink - .14)], .054);
    }
    bar(gGroup, mats.castSteel, [linkPivotLocalX, linkPivotY, s * .51], [linkPivotLocalX, linkPivotY, s * 1.12], .095);
    bar(gGroup, mats.castSteel, [linkPivotLocalX + .55, linkPivotY + .62, s * .58], [linkPivotLocalX + .55, linkPivotY + .62, s * 1.17], .068);
    // Trunnion pin
    const trunnionGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.24, 14);
    trunnionGeo.rotateX(Math.PI / 2);
    const trunnion = new THREE.Mesh(trunnionGeo, mats.brass);
    trunnion.position.set(linkPivotLocalX, linkPivotY, s * (zPlanes.expansionLink - 0.03));
    gGroup.add(trunnion);

    // 4-Axle Coupling Rod (Kuppelstange spanning all 4 driving axles!)
    const couplingSpan = driverLocalXs[0] - driverLocalXs[3];
    const couplingRod = createFlutedRod(couplingSpan, 0.125, zPlanes.couplingRodThick, mats);
    // Add intermediate axle pin bosses along the coupling rod
    for (let i = 1; i <= 2; i++) {
      const bossGeo = new THREE.CylinderGeometry(0.095, 0.095, zPlanes.couplingRodThick * 1.35, 16);
      bossGeo.rotateX(Math.PI / 2);
      const b = new THREE.Mesh(bossGeo, mats.polishedSteel);
      b.position.x = driverLocalXs[i] - (driverLocalXs[0] + driverLocalXs[3]) * 0.5;
      couplingRod.add(b);
    }
    gGroup.add(couplingRod);

    // Main Connecting Rod (Treibstange: Main Crankpin -> Crosshead)
    const mainRod = createFlutedRod(valveGear.mainRodLength, 0.155, zPlanes.mainRodThick, mats);
    gGroup.add(mainRod);

    // Crosshead (Alligator / Multiple-Bearing Crosshead) + Drop Arm + Piston Rod
    const crosshead = new THREE.Group();
    plate(crosshead, mats.castSteel, [[-.21, -.104], [-.11, -.14], [.19, -.12], [.25, -.061], [.25, .061], [.19, .12], [-.11, .14], [-.21, .104]], .086);
    for (const dy of [-.117, .117])
      box(crosshead, mats.polishedSteel, .025, dy, 0, .43, .042, .148);
    const chPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 14), mats.brass);
    chPin.rotation.x = Math.PI / 2;
    const dropArm = new THREE.Mesh(new THREE.BoxGeometry(0.085, Math.abs(valveGear.unionLinkDropDy) + 0.08, 0.05), mats.polishedSteel);
    dropArm.position.set(0, valveGear.unionLinkDropDy * 0.5, s * (zPlanes.combinationLever - zPlanes.mainRod));
    crosshead.add(chPin, dropArm);
    for (const dy of [0, valveGear.unionLinkDropDy])
      bar(crosshead, mats.rodFluteDark, [0, dy, 0], [0, dy, s * (zPlanes.combinationLever - zPlanes.mainRod + .038)], .043);
    gGroup.add(crosshead);

    // Piston Rod (Crosshead -> Piston inside cylinder)
    const pistonRodLen = cylLocalX - chMidLocalX;
    const pistonRodGeo = new THREE.CylinderGeometry(cylinder.pistonRodRadius, cylinder.pistonRodRadius, pistonRodLen, 14);
    pistonRodGeo.rotateZ(Math.PI / 2);
    const pistonRod = new THREE.Mesh(pistonRodGeo, mats.polishedSteel);
    gGroup.add(pistonRod);

    // Eccentric Crank (Gegenkurbel) – Main Pin -> Eccentric Pin
    const eccCrank = createFlutedRod(1.0, 0.072, 0.042, mats);
    // The eccentric pin spans the two separated gear planes.
    spanPin(eccCrank.children[2], mats.rodFluteDark, s * (zPlanes.eccentricRod - zPlanes.eccentricCrankInner + .028), .033);
    gGroup.add(eccCrank);

    // Eccentric Rod (Schwingenstange) – Eccentric Pin -> Expansion Link Tail
    const eccRod = createFlutedRod(1.0, 0.058, 0.032, mats);
    gGroup.add(eccRod);

    // Curved Expansion Link (Schwinge / Kulisse) rotating around linkPivot
    const expLink = new THREE.Group();
    const slotHalf = valveGear.linkSlotHalfSpan + 0.055;
    // Build curved slotted link shape matching RADIUS_ROD_LENGTH
    const linkOuter = new THREE.Shape();
    const segs = 12;
    const halfW = 0.055;
    for (let i = 0; i <= segs; i++) {
      const sy = -slotHalf + (i / segs) * (2 * slotHalf);
      const sag = RADIUS_ROD_LENGTH - Math.sqrt(Math.max(1e-4, RADIUS_ROD_LENGTH * RADIUS_ROD_LENGTH - sy * sy));
      const lx = -sag - halfW;
      if (i === 0) linkOuter.moveTo(lx, sy);
      else linkOuter.lineTo(lx, sy);
    }
    for (let i = segs; i >= 0; i--) {
      const sy = -slotHalf + (i / segs) * (2 * slotHalf);
      const sag = RADIUS_ROD_LENGTH - Math.sqrt(Math.max(1e-4, RADIUS_ROD_LENGTH * RADIUS_ROD_LENGTH - sy * sy));
      linkOuter.lineTo(-sag + halfW, sy);
    }
    linkOuter.closePath();

    // Inner curved slot cutout!
    const slotHole = new THREE.Path();
    const slotInnerHalf = valveGear.linkSlotHalfSpan + 0.015;
    const slotW = 0.022;
    for (let i = 0; i <= segs; i++) {
      const sy = -slotInnerHalf + (i / segs) * (2 * slotInnerHalf);
      const sag = RADIUS_ROD_LENGTH - Math.sqrt(Math.max(1e-4, RADIUS_ROD_LENGTH * RADIUS_ROD_LENGTH - sy * sy));
      if (i === 0) slotHole.moveTo(-sag - slotW, sy);
      else slotHole.lineTo(-sag - slotW, sy);
    }
    for (let i = segs; i >= 0; i--) {
      const sy = -slotInnerHalf + (i / segs) * (2 * slotInnerHalf);
      const sag = RADIUS_ROD_LENGTH - Math.sqrt(Math.max(1e-4, RADIUS_ROD_LENGTH * RADIUS_ROD_LENGTH - sy * sy));
      slotHole.lineTo(-sag + slotW, sy);
    }
    slotHole.closePath();
    linkOuter.holes.push(slotHole);

    const linkGeo = new THREE.ExtrudeGeometry(linkOuter, {
      depth: 0.048,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.004,
      bevelSegments: 1
    });
    linkGeo.translate(0, 0, -0.024);
    const linkMesh = new THREE.Mesh(linkGeo, mats.polishedSteel);
    linkMesh.castShadow = true;
    expLink.add(linkMesh);

    // Link tail hanging down to -linkTailLength
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.068, valveGear.linkTailLength - slotHalf + 0.08, 0.042), mats.polishedSteel);
    tailBar.position.set(0, -(slotHalf + valveGear.linkTailLength) * 0.5, 0);
    expLink.add(tailBar);

    const tailPin = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.10, 12), mats.brass);
    tailPin.rotation.x = Math.PI / 2;
    tailPin.position.set(0, -valveGear.linkTailLength, s * 0.03);
    expLink.add(tailPin);

    expLink.position.set(linkPivotLocalX, linkPivotY, s * zPlanes.expansionLink);
    gGroup.add(expLink);

    // Die Block (Kulissenstein) – bright brass sliding block inside the curved slot!
    const dieBlock = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.072, 0.078), mats.brass);
    gGroup.add(dieBlock);

    // Radius Rod (Schieberschubstange) – Die Block -> Combination Lever fulcrum
    const radiusRod = createFlutedRod(1.0, 0.056, 0.032, mats);
    gGroup.add(radiusRod);

    // Reverser Lifting Arm, Lifting Link & Reverse-Shaft Bearing Bracket
    const liftArm = createFlutedRod(1.0, 0.05, 0.032, mats);
    const liftLink = createFlutedRod(1.0, 0.04, 0.026, mats);
    const revShaftBracket = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.38, 12), mats.castSteel);
    revShaftBracket.rotation.x = Math.PI / 2;
    revShaftBracket.position.set(linkPivotLocalX + 0.55, linkPivotY + 0.62, s * (zPlanes.radiusRod - 0.18));
    gGroup.add(liftArm, liftLink, revShaftBracket);

    // Combination Lever (Voreilhebel) – Valve Stem (TOP) -> Radius Rod -> Union Link (BOTTOM)
    const combLever = createFlutedRod(1.0, 0.062, 0.036, mats);
    gGroup.add(combLever);

    // Union Link – Crosshead Drop Arm -> Bottom of Combination Lever
    const unionLink = createFlutedRod(1.0, 0.048, 0.030, mats);
    gGroup.add(unionLink);

    // Valve Stem Crosshead & Stem into Steam Chest
    const valveStemLen = 0.88;
    const valveStemGeo = new THREE.CylinderGeometry(0.032, 0.032, valveStemLen, 12);
    valveStemGeo.rotateZ(Math.PI / 2);
    const valveStem = new THREE.Mesh(valveStemGeo, mats.polishedSteel);
    const valveCrosshead = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.11), mats.polishedSteel);
    gGroup.add(valveStem, valveCrosshead);

    spanPin(combLever.children[1], mats.rodFluteDark, s * (zPlanes.steamChestCenter - zPlanes.combinationLever), .035);
    spanPin(radiusRod.children[2], mats.rodFluteDark, s * (zPlanes.combinationLever - zPlanes.radiusRod - .018), .027);
    for (const rod of [couplingRod, mainRod, eccCrank, eccRod, radiusRod, liftArm, liftLink, combLever, unionLink])
      rodPivots.push(...rod.children.filter(child => child.isGroup));
    const fixedGear = new THREE.Group();
    for (const part of [...gGroup.children]) {
      if (part.isMesh && ![pistonRod, dieBlock, valveStem, valveCrosshead].includes(part)) fixedGear.add(part);
    }
    gGroup.add(weld(fixedGear));
    weld(crosshead);
    weld(expLink);
    root.add(gGroup);
    gearSides[sideName] = {
      s,
      couplingRod,
      mainRod,
      crosshead,
      pistonRod,
      pistonRodLen,
      eccCrank,
      eccRod,
      expLink,
      dieBlock,
      radiusRod,
      liftArm,
      liftLink,
      combLever,
      unionLink,
      valveStem,
      valveCrosshead
    };
  }

  const rodInstances = new THREE.Group();
  rodInstances.userData.partId = 'walschaerts_gear';
  root.add(rodInstances);
  const syncRods = bindInstances(rodInstances, rodPivots);

  // Update function applying exact kinematic pose & thermodynamic cylinder coloring every frame!
  const tmpColor = new THREE.Color();
  function pressureToSteamColor(pBar, outColor) {
    const pNorm = Math.max(0, Math.min(1, (pBar - 1.3) / 19.4));
    // 1.0 (20.7 bar, 395°C) = glowing deep red (#ff2400)
    // 0.55 = bright orange (#ff8800)
    // 0.25 = warm yellow (#facc15)
    // 0.0  (1.35 bar, 115°C) = pale exhaust white-grey (#cbd5e1)
    if (pNorm > 0.55) {
      const t = (pNorm - 0.55) / 0.45;
      outColor.setRGB(1.0, 0.14 + 0.40 * (1 - t), 0.02);
    } else if (pNorm > 0.22) {
      const t = (pNorm - 0.22) / 0.33;
      outColor.setRGB(0.98, 0.54 + 0.28 * (1 - t), 0.08 + 0.08 * (1 - t));
    } else {
      const t = pNorm / 0.22;
      outColor.setRGB(0.80 + 0.18 * t, 0.84 - 0.02 * t, 0.88 - 0.72 * t);
    }
    return pNorm;
  }

  function updateKinematics(unitKin, cylThermoFront, cylThermoRear, thermoOverlay) {
    // Rotate all 4 wheelsets together (left wheel already quartered by -PI/2 inside axleGroup)
    const rotZ = unitKin.right.wheelRotZ;
    for (const ws of wheelsets) ws.rotation.z = rotZ;

    for (const sideName of ['right', 'left']) {
      const k = unitKin[sideName];
      const g = gearSides[sideName];
      const s = g.s;

      const p0x = toLocalX(k.crankPins[0].x);
      const p3x = toLocalX(k.crankPins[3].x);
      const pY = k.crankPins[0].y;
      g.couplingRod.position.set((p0x + p3x) * 0.5, pY, s * zPlanes.couplingRod);

      const mpX = toLocalX(k.mainPin.x);
      const chX = toLocalX(k.crosshead.x);
      placeRodBetween(g.mainRod, mpX, k.mainPin.y, chX, k.crosshead.y, s * zPlanes.mainRod);

      g.crosshead.position.set(chX, k.crosshead.y, s * zPlanes.mainRod);
      g.pistonRod.position.set(chX + g.pistonRodLen * 0.5, k.crosshead.y, s * zPlanes.mainRod);

      const eccX = toLocalX(k.eccentricPin.x);
      placeRodBetween(g.eccCrank, mpX, k.mainPin.y, eccX, k.eccentricPin.y, s * zPlanes.eccentricCrankInner);

      const tailX = toLocalX(k.linkTail.x);
      placeRodBetween(g.eccRod, eccX, k.eccentricPin.y, tailX, k.linkTail.y, s * zPlanes.eccentricRod);

      g.expLink.rotation.z = k.linkAngle;

      const dieX = toLocalX(k.dieBlock.x);
      g.dieBlock.position.set(dieX, k.dieBlock.y, s * zPlanes.expansionLink);
      g.dieBlock.rotation.z = k.linkAngle;

      const radX = toLocalX(k.radiusRodPin.x);
      placeRodBetween(g.radiusRod, dieX, k.dieBlock.y, radX, k.radiusRodPin.y, s * zPlanes.radiusRod);

      placeRodBetween(
        g.liftArm,
        toLocalX(k.liftArmPivot.x),
        k.liftArmPivot.y,
        toLocalX(k.liftArmTip.x),
        k.liftArmTip.y,
        s * (zPlanes.radiusRod - 0.04)
      );
      placeRodBetween(
        g.liftLink,
        toLocalX(k.liftArmTip.x),
        k.liftArmTip.y,
        toLocalX(k.liftLinkAttach.x),
        k.liftLinkAttach.y,
        s * (zPlanes.radiusRod - 0.02)
      );

      const vsX = toLocalX(k.valveStemPin.x);
      const cbX = toLocalX(k.combBottomPin.x);
      placeRodBetween(g.combLever, vsX, k.valveStemPin.y, cbX, k.combBottomPin.y, s * zPlanes.combinationLever);

      const daX = toLocalX(k.dropArmPin.x);
      placeRodBetween(g.unionLink, daX, k.dropArmPin.y, cbX, k.combBottomPin.y, s * zPlanes.combinationLever);

      g.valveCrosshead.position.set(vsX, k.valveStemPin.y, s * zPlanes.steamChestCenter);
      g.valveStem.position.set(vsX + 0.44, k.valveStemPin.y, s * zPlanes.steamChestCenter);
    }

    syncDrivers?.();
    syncRods?.();

    // Update right-side cutaway piston, piston valve, steam ports & dynamic chamber pressure colors!
    const cut = rightCyl.cutawayRefs;
    if (cut && cut.cutGroup.visible) {
      const kR = unitKin.right;
      cut.pistonGroup.position.x = kR.pistonDisp;
      cut.valveGroup.position.x = kR.valveDisp;

      // Dynamic front & rear chamber volumes snugly fill space between piston faces and cylinder covers
      const frontStart = kR.pistonDisp + cut.pistonHalfThick;
      const frontLen = Math.max(0.02, cut.innerHalfLen - frontStart);
      cut.frontChamber.scale.set(frontLen, 1, 1);
      cut.frontChamber.position.x = frontStart + frontLen * 0.5;

      const rearEnd = kR.pistonDisp - cut.pistonHalfThick;
      const rearLen = Math.max(0.02, rearEnd - (-cut.innerHalfLen));
      cut.rearChamber.scale.set(rearLen, 1, 1);
      cut.rearChamber.position.x = -cut.innerHalfLen + rearLen * 0.5;

      const boost = thermoOverlay ? 1.55 : 0.95;
      const pFrontNorm = pressureToSteamColor(cylThermoFront.pressureBar, tmpColor);
      cut.frontChamberMat.color.copy(tmpColor);
      cut.frontChamberMat.emissive.copy(tmpColor);
      cut.frontChamberMat.emissiveIntensity = (0.35 + 1.15 * pFrontNorm) * boost;
      cut.frontChamberMat.opacity = (thermoOverlay ? 0.45 : 0.28) + 0.45 * pFrontNorm;

      const pRearNorm = pressureToSteamColor(cylThermoRear.pressureBar, tmpColor);
      cut.rearChamberMat.color.copy(tmpColor);
      cut.rearChamberMat.emissive.copy(tmpColor);
      cut.rearChamberMat.emissiveIntensity = (0.35 + 1.15 * pRearNorm) * boost;
      cut.rearChamberMat.opacity = (thermoOverlay ? 0.45 : 0.28) + 0.45 * pRearNorm;

      // Port glow: bright live-steam red when admitting, soft pale exhaust when exhausting!
      const setPortColor = (mat, adm, exh) => {
        if (adm > 0.02) {
          mat.color.setHex(0xff2a0a);
          mat.emissive.setHex(0xff2a0a);
          mat.emissiveIntensity = (0.7 + 1.2 * adm) * boost;
          mat.opacity = 0.45 + 0.45 * adm;
        } else if (exh > 0.02) {
          mat.color.setHex(0xdbeafe);
          mat.emissive.setHex(0x94a3b8);
          mat.emissiveIntensity = 0.35 * boost;
          mat.opacity = 0.32 + 0.35 * exh;
        } else {
          mat.color.setHex(0xf59e0b);
          mat.emissive.setHex(0xb45309);
          mat.emissiveIntensity = 0.25;
          mat.opacity = 0.22;
        }
      };
      setPortColor(cut.frontPortMat, kR.ports.frontAdmissionOpen, kR.ports.frontExhaustOpen);
      setPortColor(cut.rearPortMat, kR.ports.rearAdmissionOpen, kR.ports.rearExhaustOpen);
      cut.centerLiveMat.emissiveIntensity = thermoOverlay ? 1.85 : 1.15;
    }
  }

  function setCylinderCutaway(enabled) {
    if (!rightCyl.cutawayRefs) return;
    rightCyl.cutawayRefs.outerShellGroup.visible = !enabled;
    rightCyl.cutawayRefs.cutGroup.visible = enabled;
  }

  return {
    root,
    wheelsets, gearSides, frame,
    rightCyl,
    leftCyl,
    updateKinematics,
    setCylinderCutaway
  };
}
