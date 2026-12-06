// 3D Architecture, Alpine Snow Environment, Towers 1 & 2 (80 Sheaves total),
// Braided Steel Haul Rope & Color-Coded Velocity Overlay Builder

import * as THREE from 'three';
import { GS_SPECS } from './specs.js';
import { evalTerrainY, buildSeamlessAlpineWorld } from './gs-alpine-world.js';
import { buildFunitelTower } from './gs-model-bergstation.js';

export { evalTerrainY };

export function buildAlpineEnvironment(mats) {
  const group = new THREE.Group();
  group.name = 'AlpineEnvironment';

  // Seamless High-Res Height/Slope Alpine Terrain, 360° Skyline, Alpha-Cutout Spruces & Piste Markers
  // Note: Upper turnaround is tucked far up behind the snowy ridge crest (X ≈ 226 m) — no miniature Bergstation in sight!
  const world = buildSeamlessAlpineWorld(mats);
  group.add(world.group);

  return {
    group,
    returnWheel: null,
    terrainMat: world.terrainMat,
    bergSheaves: [],
    bergLights: []
  };
}

export function buildStationArchitecture(mats, kin) {
  const root = new THREE.Group();
  root.name = 'StationArchitecture';

  const F = GS_SPECS.floors;
  const T = GS_SPECS.track;
  const W = GS_SPECS.wheels;
  const lenX = F.stationMaxX - F.stationMinX; // 23.8 m
  const midX = 0.5 * (F.stationMinX + F.stationMaxX); // +3.3 m
  const widthZ = F.stationHalfZ * 2; // 13.1 m

  // =========================================================================
  // 1. GROUND FLOOR (EG, Y = 0.0 m) — LEVEL WALK-IN BOARDING AREA
  // =========================================================================
  const egGroup = new THREE.Group();
  egGroup.name = 'EG_LevelWalkIn';

  // Main architectural concrete foundation & Level Walk-In floor slab
  const baseSlab = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 3.2, 0.48, widthZ + 3.0),
    mats.egPlatformDeck
  );
  baseSlab.position.set(midX + 0.5, -0.24, 0);
  baseSlab.receiveShadow = true;
  egGroup.add(baseSlab);

  // Paved / snow-cleared alpine granite access forecourt (Zugangsvorplatz) for queue corrals & trail map
  const forecourtPlaza = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.14, 19.6),
    mats.forecourtPaver
  );
  forecourtPlaza.position.set(F.stationMaxX + 5.2, -0.05, 0);
  forecourtPlaza.receiveShadow = true;
  egGroup.add(forecourtPlaza);

  // Side paved walkway aprons along both glass curtain walls
  for (const sgn of [-1, 1]) {
    const sideWalk = new THREE.Mesh(
      new THREE.BoxGeometry(lenX + 3.0, 0.12, 3.2),
      mats.forecourtPaver
    );
    sideWalk.position.set(midX + 0.5, -0.05, sgn * (F.stationHalfZ + 2.1));
    sideWalk.receiveShadow = true;
    egGroup.add(sideWalk);
  }

  // Ski-Pass RFID Turnstiles (Drehkreuz-Zugangsbereich) right at the Talstation entrance
  const turnstileX = F.stationMaxX + 1.5; // X = 16.7 m
  for (let lane = 0; lane < 4; lane++) {
    const gz = -2.7 + lane * 1.8;
    const gatePedestal = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.02, 0.24),
      mats.steelAnthracite
    );
    gatePedestal.position.set(turnstileX, 0.52, gz);
    gatePedestal.castShadow = true;
    egGroup.add(gatePedestal);

    // Glowing RFID status cap on top of each turnstile
    const rfidCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.06, 0.20),
      mats.ledCoolStrip
    );
    rfidCap.position.set(turnstileX + 0.3, 1.05, gz);
    egGroup.add(rfidCap);

    // Stainless steel tripod turnstile arms in the lane gap
    if (lane < 3) {
      const armHub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.14, 8),
        mats.steelPolishedRail
      );
      armHub.rotation.x = Math.PI / 2;
      armHub.position.set(turnstileX, 0.78, gz + 0.22);
      const armBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.58, 6),
        mats.steelPolishedRail
      );
      armBar.rotation.x = Math.PI / 2;
      armBar.position.set(turnstileX, 0.78, gz + 0.52);
      egGroup.add(armHub, armBar);
    }
  }

  // Exterior Architectural Bollard Lights (Außenpoller-Beleuchtung) framing the enlarged forecourt & side walks
  const bollardCoords = [
    [F.stationMaxX + 10.2, -8.8], [F.stationMaxX + 10.2, -4.4],
    [F.stationMaxX + 10.2, 4.4],  [F.stationMaxX + 10.2, 8.8],
    [F.stationMaxX + 5.6, -8.8],  [F.stationMaxX + 5.6, 8.8],
    [10.5, 9.8], [2.5, 9.8], [-5.5, 9.8],
    [10.5, -9.8], [2.5, -9.8], [-5.5, -9.8]
  ];
  for (const [bx, bz] of bollardCoords) {
    const bGrp = new THREE.Group();
    bGrp.position.set(bx, 0, bz);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.92, 10), mats.steelAnthracite);
    body.position.y = 0.46;
    body.castShadow = true;
    const lampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.16, 10), mats.bollardGlow);
    lampRing.position.y = 0.80;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.10, 0.06, 10), mats.steelAnthracite);
    cap.position.y = 0.93;
    bGrp.add(body, lampRing, cap);
    egGroup.add(bGrp);
  }

  // Yellow-black safety hazard boarding strips along EG cabin U-turn
  const hazardStraightLen = T.egTurnCenterX - W.centerX + 0.6;
  for (const sgn of [-1, 1]) {
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(hazardStraightLen, 0.36),
      mats.hazardStripe
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0.5 * (W.centerX + T.egTurnCenterX), 0.014, sgn * (T.egTurnRadius + 1.02));
    egGroup.add(strip);
  }
  // Curved hazard arc around the EG 180° U-turn apex
  const hazardArc = new THREE.Mesh(
    new THREE.RingGeometry(T.egTurnRadius + 0.86, T.egTurnRadius + 1.22, 40, 1, -Math.PI / 2, Math.PI),
    mats.hazardStripe
  );
  hazardArc.rotation.x = -Math.PI / 2;
  hazardArc.position.set(T.egTurnCenterX, 0.015, 0);
  egGroup.add(hazardArc);

  // Central EG architectural island (separates disembark & boarding streams, holds LED guide ring)
  const islandRadius = 2.05;
  const islandDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(islandRadius, islandRadius + 0.12, 0.18, 32),
    mats.concrete
  );
  islandDisc.position.set(T.egTurnCenterX, 0.09, 0);
  islandDisc.receiveShadow = true;
  egGroup.add(islandDisc);

  const islandLedRing = new THREE.Mesh(
    new THREE.TorusGeometry(islandRadius + 0.02, 0.045, 8, 48),
    mats.ledCoolStrip
  );
  islandLedRing.rotation.x = Math.PI / 2;
  islandLedRing.position.set(T.egTurnCenterX, 0.18, 0);
  egGroup.add(islandLedRing);

  // Automatic Glass Boarding Gates (Zugangsschranken) on EG Boarding Side (+Z)
  const boardingGates = [];
  const gatePositionsX = [-0.8, 1.2, 3.2];
  for (const gx of gatePositionsX) {
    const gateUnit = new THREE.Group();
    gateUnit.position.set(gx, 0, T.egTurnRadius + 1.48);

    // Left & right stainless gate bollards
    for (const bx of [-0.62, 0.62]) {
      const bollard = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.12, 0.24),
        mats.steelAnthracite
      );
      bollard.position.set(bx, 0.56, 0);
      bollard.castShadow = true;
      gateUnit.add(bollard);

      const ledTop = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.05, 0.18),
        mats.ledCoolStrip
      );
      ledTop.position.set(bx, 1.14, 0);
      gateUnit.add(ledTop);
    }

    // Two sliding glass wings (animated open when a cabin is adjacent!)
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.92, 0.04), mats.boardingGateGlass);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.92, 0.04), mats.boardingGateGlass);
    wingL.position.set(-0.27, 0.55, 0);
    wingR.position.set(0.27, 0.55, 0);
    gateUnit.add(wingL, wingR);

    boardingGates.push({ group: gateUnit, wingL, wingR, x: gx, z: T.egTurnRadius });
    egGroup.add(gateUnit);
  }

  // Mechanical Door Actuation Rail (Türbetätigungsschiene) on EG ceiling/rail level
  const doorRailCurvePts = [];
  for (let i = 0; i <= 40; i++) {
    const psi = -Math.PI * 0.5 + Math.PI * (i / 40);
    doorRailCurvePts.push(new THREE.Vector3(
      T.egTurnCenterX + (T.egTurnRadius + 0.52) * Math.cos(psi),
      F.egRailY - 0.52,
      (T.egTurnRadius + 0.52) * Math.sin(psi)
    ));
  }
  const doorActRail = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(doorRailCurvePts), 48, 0.045, 8, false),
    mats.safetyYellow
  );
  egGroup.add(doorActRail);

  root.add(egGroup);

  // =========================================================================
  // 2. UPPER FLOOR (OG, Y = 7.0 m) — OPEN MACHINERY HALL & CATWALKS
  // =========================================================================
  const ogGroup = new THREE.Group();
  ogGroup.name = 'OG_MachineryHall';

  // Central Structural Machinery Deck (Y = 7.0 m) supporting Bullwheel, DirectDrive & Tensioning
  // Sized carefully (Z ∈ [-2.55, +2.55], X ∈ [-1.2, +11.8]) so cabins at |Z|=3.90 & Ferris wheels have TOTAL clearance!
  const ogDeck = new THREE.Mesh(
    new THREE.BoxGeometry(13.2, 0.36, 4.9),
    mats.concrete
  );
  ogDeck.position.set(5.4, F.ogFloorY - 0.18, 0);
  ogDeck.castShadow = true;
  ogDeck.receiveShadow = true;
  ogGroup.add(ogDeck);

  // Perforated Steel Maintenance Catwalk overlay + Safety Yellow Railings around OG Machinery Deck
  const catwalkTop = new THREE.Mesh(
    new THREE.BoxGeometry(12.8, 0.06, 4.6),
    mats.catwalkGrating
  );
  catwalkTop.position.set(5.4, F.ogFloorY + 0.03, 0);
  catwalkTop.receiveShadow = true;
  ogGroup.add(catwalkTop);

  // Heavy structural steel columns supporting the OG deck from EG (inside the EG U-turn island!)
  const pillarCoords = [
    [0.5, -1.7], [0.5, 1.7],
    [4.4, -1.7], [4.4, 1.7],
    [9.8, -1.9], [9.8, 1.9],
    [13.6, -2.0], [13.6, 2.0]
  ];
  for (const [cx, cz] of pillarCoords) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, F.ogFloorY, 0.42),
      mats.steelAnthracite
    );
    col.position.set(cx, F.ogFloorY * 0.5, cz);
    col.castShadow = true;
    col.receiveShadow = true;
    ogGroup.add(col);
  }

  // Yellow Maintenance Railings along OG Machinery Deck perimeter
  const addRailingSegment = (x1, z1, x2, z2, yBase) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(z2 - z1, x2 - x1);
    const railGrp = new THREE.Group();
    railGrp.position.set(0.5 * (x1 + x2), yBase, 0.5 * (z1 + z2));
    railGrp.rotation.y = -angle;
    for (const ry of [0.55, 1.05]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, len, 6), mats.safetyYellow);
      bar.rotation.z = Math.PI / 2;
      bar.position.y = ry;
      railGrp.add(bar);
    }
    const posts = Math.max(2, Math.round(len / 1.8) + 1);
    for (let i = 0; i < posts; i++) {
      const px = -len * 0.5 + (len * i) / (posts - 1);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.08, 6), mats.safetyYellow);
      post.position.set(px, 0.54, 0);
      railGrp.add(post);
    }
    ogGroup.add(railGrp);
  };
  addRailingSegment(-1.0, -2.35, 11.8, -2.35, F.ogFloorY);
  addRailingSegment(-1.0, 2.35, 11.8, 2.35, F.ogFloorY);
  addRailingSegment(-1.0, -2.35, -1.0, 2.35, F.ogFloorY);
  addRailingSegment(11.8, -2.35, 11.8, 2.35, F.ogFloorY);

  // Toggleable Architectural Shell Group (Glass Facade, Roof & Front Cutaway Portal Frame)
  const shellGroup = new THREE.Group();
  shellGroup.name = 'GlassFacadeAndRoof';

  // Overhead Heavy Steel Portal Frame supporting OG Guide Rails & Tire Conveyors
  // Front (+Z) columns & roof trusses live in shellGroup so "Dach Offen" opens a clean unobstructed cutaway!
  const frameXs = [-7.8, -3.0, 1.6, 6.4, 11.2, 14.8];
  for (const fx of frameXs) {
    for (const sgn of [-1, 1]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, F.roofY, 0.44),
        mats.steelAnthracite
      );
      col.position.set(fx, F.roofY * 0.5, sgn * (F.stationHalfZ - 0.18));
      col.castShadow = true;
      (sgn > 0 ? shellGroup : ogGroup).add(col);
    }
    const roofBeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.46, widthZ + 0.6),
      mats.steelAnthracite
    );
    roofBeam.position.set(fx, F.roofY - 0.22, 0);
    roofBeam.castShadow = true;
    shellGroup.add(roofBeam);

    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.05, widthZ - 1.2),
      mats.ledWarmStrip
    );
    ledStrip.position.set(fx, F.roofY - 0.48, 0);
    shellGroup.add(ledStrip);
  }

  // Longitudinal upper steel crane/rail stringers at Z = ±5.8 m
  for (const sgn of [-1, 1]) {
    const stringer = new THREE.Mesh(
      new THREE.BoxGeometry(lenX + 0.4, 0.34, 0.26),
      mats.steelAnthracite
    );
    stringer.position.set(midX, F.roofY - 0.42, sgn * (F.stationHalfZ - 0.22));
    (sgn > 0 ? shellGroup : ogGroup).add(stringer);
  }

  // Overhead Fixed Galvanized Steel Guide Rail (Führungsschiene) for OG conveyors + EG U-turn!
  const buildRailTube = (points, radius = 0.075, mat = mats.steelGalvanized) => {
    const curve = new THREE.CatmullRomCurve3(points);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, points.length * 2), radius, 8, false), mat);
    mesh.castShadow = true;
    ogGroup.add(mesh);
  };

  // Extract continuous station rail points from kin.loop for Decel, EG loop, and Accel
  const decelPts = [];
  const egPts = [];
  const accelPts = [];
  for (const p of kin.loop.pts) {
    if (p.zone === 'decel' || p.zone === 'detach') decelPts.push(new THREE.Vector3(p.x, p.y + 0.16, p.z));
    if (p.zone === 'eg_disembark' || p.zone === 'eg_turn' || p.zone === 'eg_board') {
      egPts.push(new THREE.Vector3(p.x, p.y + 0.16, p.z));
    }
    if (p.zone === 'accel' || p.zone === 'attach' || p.zone === 'check') {
      accelPts.push(new THREE.Vector3(p.x, p.y + 0.16, p.z));
    }
  }
  buildRailTube(decelPts, 0.085, mats.steelGalvanized);
  buildRailTube(egPts, 0.075, mats.steelPolishedRail);
  buildRailTube(accelPts, 0.085, mats.steelGalvanized);

  // Suspension hangers attaching EG rail to OG ceiling beams
  for (let i = 0; i < egPts.length; i += 14) {
    const pt = egPts[i];
    const hangerH = F.ogFloorY - pt.y;
    if (hangerH > 0.5 && Math.abs(pt.z) < 4.5 && pt.x > -2.5) {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, hangerH, 8),
        mats.steelAnthracite
      );
      rod.position.set(pt.x, pt.y + hangerH * 0.5, pt.z);
      ogGroup.add(rod);
    }
  }

  root.add(ogGroup);

  // =========================================================================
  // 3. ARCHITECTURAL GLASS FACADE & CANTILEVERED ROOF (TOGGLEABLE SHELL)
  // =========================================================================

  // Sleek cantilevered architectural roof canopy with dark soffit & snow edge
  const roofDeck = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 2.8, 0.34, widthZ + 2.2),
    mats.roofGlass
  );
  roofDeck.position.set(midX + 0.3, F.roofY + 0.18, 0);
  roofDeck.castShadow = true;
  roofDeck.receiveShadow = true;
  shellGroup.add(roofDeck);

  // Metal Attica perimeter coping around the flat roof
  const atticaH = 0.30;
  for (const sgn of [-1, 1]) {
    const sideAttica = new THREE.Mesh(
      new THREE.BoxGeometry(lenX + 2.9, atticaH, 0.16),
      mats.steelAnthracite
    );
    sideAttica.position.set(midX + 0.3, F.roofY + 0.42, sgn * (F.stationHalfZ + 1.06));
    shellGroup.add(sideAttica);

    // Dual-bar tubular snow guards (Schneefang) along roof eaves
    for (const barY of [0.58, 0.72]) {
      const snowBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, lenX + 2.2, 6),
        mats.steelGalvanized
      );
      snowBar.rotation.z = Math.PI / 2;
      snowBar.position.set(midX + 0.3, F.roofY + barY, sgn * (F.stationHalfZ + 0.94));
      shellGroup.add(snowBar);
    }
  }
  for (const ax of [F.stationMinX - 1.06, F.stationMaxX + 1.66]) {
    const endAttica = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, atticaH, widthZ + 2.25),
      mats.steelAnthracite
    );
    endAttica.position.set(ax, F.roofY + 0.42, 0);
    shellGroup.add(endAttica);
  }

  // Thick alpine snow layer resting inside the roof attica
  const roofSnow = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 2.45, 0.22, widthZ + 1.85),
    mats.snowTerrain
  );
  roofSnow.position.set(midX + 0.3, F.roofY + 0.44, 0);
  roofSnow.receiveShadow = true;
  shellGroup.add(roofSnow);

  // Architectural Fascia Signs on BOTH sides + Front Portal ("D-LINE · ALPIN-EXPRESS · 2-ETAGEN-TALSTATION")
  for (const sgn of [-1, 1]) {
    const sideSign = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 1.15),
      mats.stationSign
    );
    sideSign.position.set(midX + 0.3, F.roofY + 0.08, sgn * (F.stationHalfZ + 1.12));
    sideSign.rotation.y = sgn > 0 ? 0 : Math.PI;
    shellGroup.add(sideSign);
  }
  const frontSign = new THREE.Mesh(
    new THREE.PlaneGeometry(10.4, 1.15),
    mats.stationSign
  );
  frontSign.position.set(F.stationMaxX + 1.72, F.roofY + 0.08, 0);
  frontSign.rotation.y = Math.PI / 2;
  shellGroup.add(frontSign);

  // Huge panoramic semi-transparent glass curtain walls (Left, Right, Back)
  for (const sgn of [-1, 1]) {
    const glassWall = new THREE.Mesh(
      new THREE.PlaneGeometry(lenX, F.roofY - 0.4),
      mats.facadeGlass
    );
    glassWall.position.set(midX, F.roofY * 0.5, sgn * F.stationHalfZ);
    shellGroup.add(glassWall);

    // Slim horizontal glass transom mullions at EG/OG floor line (Y = 7.0 m) & Y = 3.5 m
    for (const my of [3.5, F.ogFloorY]) {
      const mullion = new THREE.Mesh(
        new THREE.BoxGeometry(lenX, 0.12, 0.12),
        mats.steelAnthracite
      );
      mullion.position.set(midX, my, sgn * F.stationHalfZ);
      shellGroup.add(mullion);
    }
  }

  // Back panoramic glass wall (behind the two giant vertical Ferris wheels!)
  const backGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(widthZ, F.roofY - 0.4),
    mats.facadeGlass
  );
  backGlass.rotation.y = Math.PI / 2;
  backGlass.position.set(F.stationMinX, F.roofY * 0.5, 0);
  shellGroup.add(backGlass);

  // Front glass upper portal flanking the open ropeway exit slot
  const frontGlassLower = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, F.ogFloorY - 0.3),
    mats.facadeGlass
  );
  frontGlassLower.rotation.y = Math.PI / 2;
  frontGlassLower.position.set(F.stationMaxX, (F.ogFloorY - 0.3) * 0.5, -4.4);
  shellGroup.add(frontGlassLower);

  const frontGlassLowerR = frontGlassLower.clone();
  frontGlassLowerR.position.z = 4.4;
  shellGroup.add(frontGlassLowerR);

  root.add(shellGroup);

  // =========================================================================
  // 4. FUNITEL LINE TOWERS: STÜTZE 1 (48), STÜTZE 2 (32) & STÜTZE 3 (32 ROLLEN)
  // =========================================================================
  const towerSheaves = [];
  const sheaveGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.09, 14);
  sheaveGeo.rotateX(Math.PI / 2);
  const sheaveRimGeo = new THREE.TorusGeometry(0.22, 0.032, 8, 16);
  const ropeZPlanes = [
    { z: -T.outerRopeZ, sideSign: -1 },
    { z: -T.innerRopeZ, sideSign: -1 },
    { z: T.innerRopeZ, sideSign: +1 },
    { z: T.outerRopeZ, sideSign: +1 }
  ];

  const tower1 = buildFunitelTower(mats, {
    name: 'Tower1_FunitelStuetze1',
    towerNumber: 1,
    x: T.tower1X,
    sheaveY: T.tower1SheaveY,
    slopeAngle: Math.atan(0.33),
    rollersPerRope: T.tower1RollersPerRope
  });
  root.add(tower1.group);
  towerSheaves.push(...tower1.towerSheaves);

  const tower2 = buildFunitelTower(mats, {
    name: 'Tower2_FunitelStuetze2',
    towerNumber: 2,
    x: T.tower2X,
    sheaveY: T.tower2SheaveY,
    slopeAngle: Math.atan(0.41),
    rollersPerRope: T.tower2RollersPerRope
  });
  root.add(tower2.group);
  towerSheaves.push(...tower2.towerSheaves);

  const tower3 = buildFunitelTower(mats, {
    name: 'Tower3_FunitelStuetze3',
    towerNumber: 3,
    x: T.tower3X,
    sheaveY: T.tower3SheaveY,
    slopeAngle: Math.atan(0.42),
    rollersPerRope: T.tower3RollersPerRope
  });
  root.add(tower3.group);
  towerSheaves.push(...tower3.towerSheaves);

  // =========================================================================
  // 5. FOUR PARALLEL BRAIDED 54 mm FUNITEL STEEL HAUL ROPES (2 CONTINUOUS LOOPS!)
  // =========================================================================
  const ropeGroup = new THREE.Group();
  ropeGroup.name = 'FunitelTwinSteelRopes';

  // Inner Funitel rope loop (Z = ±2.95 m -> directly wraps Lower Bullwheel at Y = 10.10 m)
  const buildInnerRopePoints = (sagOffset = 0) => {
    const pts = [];
    const rB = GS_SPECS.bullwheel.radius; // 2.95 m
    const xB = GS_SPECS.bullwheel.centerX;
    const yOG = F.ogRailY;

    for (let i = 0; i <= 24; i++) {
      const ang = -Math.PI * 0.5 - Math.PI * (i / 24);
      pts.push(new THREE.Vector3(xB + rB * Math.cos(ang), yOG, rB * Math.sin(ang)));
    }
    for (let i = 1; i <= 12; i++) {
      const x = xB + (T.portalDeflectorX - xB) * (i / 12);
      pts.push(new THREE.Vector3(x, yOG, T.innerRopeZ));
    }
    for (let i = 1; i <= 76; i++) {
      const x = T.portalDeflectorX + (kin.xTop - T.portalDeflectorX) * (i / 76);
      pts.push(new THREE.Vector3(x, kin.sampleMountainY(x, sagOffset).y, T.innerRopeZ));
    }
    for (let i = 1; i <= 16; i++) {
      const psi = Math.PI * 0.5 - Math.PI * (i / 16);
      pts.push(new THREE.Vector3(kin.xTop + T.innerRopeZ * Math.cos(psi), T.mountainTopY, T.innerRopeZ * Math.sin(psi)));
    }
    for (let i = 1; i <= 76; i++) {
      const x = kin.xTop + (T.portalDeflectorX - kin.xTop) * (i / 76);
      pts.push(new THREE.Vector3(x, kin.sampleMountainY(x, sagOffset).y, -T.innerRopeZ));
    }
    for (let i = 1; i <= 12; i++) {
      const x = T.portalDeflectorX + (xB - T.portalDeflectorX) * (i / 12);
      pts.push(new THREE.Vector3(x, yOG, -T.innerRopeZ));
    }
    return pts;
  };

  // Outer Funitel rope loop (Z = ±4.85 m on mountain line & coupling zones -> deflected via Ablenkscheiben onto Upper Coaxial Bullwheel Y = 10.68 m!)
  const buildOuterRopePoints = (sagOffset = 0) => {
    const pts = [];
    const rB = GS_SPECS.bullwheel.radius; // 2.95 m
    const xB = GS_SPECS.bullwheel.centerX;
    const yUp = GS_SPECS.bullwheel.upperCenterY; // 10.68 m
    const yOG = F.ogRailY;

    // 1. Wrap 180° around Upper Coaxial Bullwheel (Z = -2.95 -> +2.95 at Y = 10.68 m)
    for (let i = 0; i <= 24; i++) {
      const ang = -Math.PI * 0.5 - Math.PI * (i / 24);
      pts.push(new THREE.Vector3(xB + rB * Math.cos(ang), yUp, rB * Math.sin(ang)));
    }
    // 2. Deflect outward via horizontal Funitel deflector sheaves (X = 6.6 -> 9.6 m, Z = +2.95 -> +4.85 m, Y = 10.68 -> 10.10 m)
    pts.push(new THREE.Vector3(6.6, yUp, T.innerRopeZ));
    pts.push(new THREE.Vector3(9.6, yOG, T.outerRopeZ));
    // 3. Outgoing Attach & Check straight (Z = +4.85 m, X = 10.4 -> 15.0 m)
    for (let i = 1; i <= 8; i++) {
      const x = 9.8 + (T.portalDeflectorX - 9.8) * (i / 8);
      pts.push(new THREE.Vector3(x, yOG, T.outerRopeZ));
    }
    // 4. Outgoing mountain catenary (Z = +4.85 m)
    for (let i = 1; i <= 76; i++) {
      const x = T.portalDeflectorX + (kin.xTop - T.portalDeflectorX) * (i / 76);
      pts.push(new THREE.Vector3(x, kin.sampleMountainY(x, sagOffset).y, T.outerRopeZ));
    }
    // 5. Mountain top outer 180° return sheave (R = 4.85 m)
    for (let i = 1; i <= 16; i++) {
      const psi = Math.PI * 0.5 - Math.PI * (i / 16);
      pts.push(new THREE.Vector3(kin.xTop + T.outerRopeZ * Math.cos(psi), T.mountainTopY, T.outerRopeZ * Math.sin(psi)));
    }
    // 6. Incoming mountain catenary (Z = -4.85 m)
    for (let i = 1; i <= 76; i++) {
      const x = kin.xTop + (T.portalDeflectorX - kin.xTop) * (i / 76);
      pts.push(new THREE.Vector3(x, kin.sampleMountainY(x, sagOffset).y, -T.outerRopeZ));
    }
    // 7. Incoming Detach straight (Z = -4.85 m, X = 15.0 -> 9.6 m)
    for (let i = 1; i <= 8; i++) {
      const x = T.portalDeflectorX + (9.6 - T.portalDeflectorX) * (i / 8);
      pts.push(new THREE.Vector3(x, yOG, -T.outerRopeZ));
    }
    // 8. Deflect inward onto Upper Coaxial Bullwheel (-4.85 -> -2.95 m, Y = 10.10 -> 10.68 m)
    pts.push(new THREE.Vector3(6.6, yUp, -T.innerRopeZ));
    return pts;
  };

  const ropeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(buildInnerRopePoints(0), true), 420, 0.044, 8, true),
    mats.steelRope
  );
  ropeMesh.castShadow = true;
  ropeGroup.add(ropeMesh);

  const outerRopeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(buildOuterRopePoints(0), true), 440, 0.044, 8, true),
    mats.steelRope
  );
  outerRopeMesh.castShadow = true;
  ropeGroup.add(outerRopeMesh);

  // Station Portal Deflector Sheaves for ALL 4 parallel ropes at X = +15.0 m!
  for (const rp of ropeZPlanes) {
    const defl = new THREE.Group();
    defl.position.set(T.portalDeflectorX, F.ogRailY - 0.25, rp.z);
    const dWheel = new THREE.Mesh(sheaveGeo, mats.steelGalvanized);
    const dRim = new THREE.Mesh(sheaveRimGeo, mats.rubberLiner);
    defl.add(dWheel, dRim);
    ropeGroup.add(defl);
    towerSheaves.push({ mesh: defl, sideSign: rp.sideSign });
  }

  // 4 Funitel Horizontal Deflector Sheaves (Ablenkscheiben) routing outer ropes (±4.85 m) onto Upper Bullwheel (±2.95 m)!
  const ablGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.14, 18);
  for (const sgn of [-1, 1]) {
    for (const [ax, ay, az] of [
      [9.6, F.ogRailY, sgn * T.outerRopeZ],
      [6.6, GS_SPECS.bullwheel.upperCenterY, sgn * T.innerRopeZ]
    ]) {
      const abl = new THREE.Mesh(ablGeo, mats.doppelmayrRed);
      abl.position.set(ax, ay, az);
      ropeGroup.add(abl);
    }
  }
  root.add(ropeGroup);

  // =========================================================================
  // 6. COLOR-CODED VELOCITY & ZONE OVERLAY (TOGGLEABLE LUMINOUS RIBBON)
  // =========================================================================
  const zoneOverlayGroup = new THREE.Group();
  zoneOverlayGroup.name = 'VelocityZoneOverlay';
  zoneOverlayGroup.visible = false;

  const zoneColors = {
    slow: new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.55, roughness: 0.2 }),
    trans: new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.55, roughness: 0.2 }),
    fast: new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x22c55e, emissiveIntensity: 1.65, roughness: 0.2 }),
    couple: new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.85, roughness: 0.2 })
  };

  const categoryOf = (zone) => {
    if (zone === 'attach' || zone === 'detach') return 'couple';
    if (zone === 'decel' || zone === 'accel') return 'trans';
    if (zone === 'rope_in' || zone === 'rope_out' || zone === 'check') return 'fast';
    return 'slow';
  };

  const loopPts = kin.loop.pts;
  let runCat = null;
  let runPts = [];
  const flushRun = () => {
    if (runPts.length >= 2) {
      const c = new THREE.CatmullRomCurve3(runPts);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(c, Math.max(12, runPts.length * 2), 0.115, 8, false),
        zoneColors[runCat]
      );
      zoneOverlayGroup.add(tube);
    }
  };
  for (let i = 0; i < loopPts.length; i++) {
    const p = loopPts[i];
    if (p.x > 40) continue;
    const cat = categoryOf(p.zone);
    const v3 = new THREE.Vector3(p.x, p.y + 0.34, p.z);
    if (cat !== runCat) {
      if (runPts.length) {
        runPts.push(v3.clone());
        flushRun();
      }
      runCat = cat;
      runPts = [v3];
    } else {
      runPts.push(v3);
    }
  }
  flushRun();
  root.add(zoneOverlayGroup);

  return {
    root,
    shellGroup,
    zoneOverlayGroup,
    boardingGates,
    towerSheaves,
    ropeMesh,
    outerRopeMesh,
    buildInnerRopePoints,
    buildOuterRopePoints
  };
}
