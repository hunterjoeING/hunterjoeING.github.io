// Modern Tyrolean Steel-Glass-Timber Bergstation (2.185 m) & Detailed Funitel Line Towers (Stütze 1 & 2)

import * as THREE from 'three';
import { GS_SPECS } from './specs.js';
import { evalTerrainY } from './gs-alpine-world.js';
import { createTowerNumberTexture } from './gs-textures.js';

// =========================================================================
// 1. MODERN ALPINE BERGSTATION (GALZIG · 2.185 m)
// =========================================================================
export function buildBergstation(mats, kin) {
  const root = new THREE.Group();
  root.name = 'GalzigBergstation';

  const T = GS_SPECS.track;
  const xTop = kin.xTop;          // ~69.01 m (center of upper return bullwheel)
  const ropeY = T.mountainTopY;   // 26.80 m
  const deckY = ropeY - 3.10;     // 23.70 m (exact Level Walk-Out floor matching cabin floor!)
  const roofY = ropeY + 3.55;     // 30.35 m

  const minX = xTop - 6.8;        // ~62.2 m (front ropeway entry portal)
  const maxX = xTop + 7.2;        // ~76.2 m (rear wall opening to panorama terrace)
  const lenX = maxX - minX;       // 14.0 m
  const midX = 0.5 * (minX + maxX);
  const halfZ = 7.2;              // 14.4 m total hall width
  const widthZ = halfZ * 2;

  const bergSheaves = [];
  const bergLights = [];

  // -------------------------------------------------------------------------
  // A. SOLID CONCRETE & NATURAL ALPINE STONE FOUNDATION (EMBEDDED IN RIDGE!)
  // -------------------------------------------------------------------------
  const foundH = 10.5; // Extends deep down to Y = 13.2 m — zero floating from any angle!
  const stonePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 1.6, foundH, widthZ + 1.6),
    mats.alpineStone
  );
  stonePlinth.position.set(midX + 0.3, deckY - foundH * 0.5 - 0.15, 0);
  stonePlinth.castShadow = true;
  stonePlinth.receiveShadow = true;
  root.add(stonePlinth);

  // Concrete upper floor slab & Level Walk-Out interior disembarkation deck
  const floorSlab = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 1.8, 0.44, widthZ + 1.8),
    mats.egPlatformDeck
  );
  floorSlab.position.set(midX + 0.3, deckY - 0.12, 0);
  floorSlab.receiveShadow = true;
  root.add(floorSlab);

  // Yellow-black safety hazard arc framing the 180° cabin turnaround inside Bergstation
  const hazardArc = new THREE.Mesh(
    new THREE.RingGeometry(T.stationRailZ + 0.92, T.stationRailZ + 1.28, 36, 1, -Math.PI / 2, Math.PI),
    mats.hazardStripe
  );
  hazardArc.rotation.x = -Math.PI / 2;
  hazardArc.position.set(xTop, deckY + 0.115, 0);
  root.add(hazardArc);

  // Central structural machinery tower supporting the upper return bullwheel
  const centralCore = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.85, ropeY - deckY + 0.2, 14),
    mats.concrete
  );
  centralCore.position.set(xTop, deckY + (ropeY - deckY) * 0.5, 0);
  centralCore.castShadow = true;
  centralCore.receiveShadow = true;
  root.add(centralCore);

  // -------------------------------------------------------------------------
  // B. VISIBLE UPPER COAXIAL RETURN BULLWHEEL & ENTRY/CONVEYOR MECHANICS
  // -------------------------------------------------------------------------
  const returnWheel = new THREE.Group();
  returnWheel.position.set(xTop, ropeY, 0);

  // Inner & outer red Funitel return sheaves with black rubber groove liners
  const rwInner = new THREE.Mesh(
    new THREE.TorusGeometry(T.innerRopeZ, 0.16, 12, 40),
    mats.doppelmayrRed
  );
  rwInner.rotation.x = Math.PI / 2;
  const rwInnerLiner = new THREE.Mesh(
    new THREE.TorusGeometry(T.innerRopeZ + 0.14, 0.045, 8, 40),
    mats.rubberLiner
  );
  rwInnerLiner.rotation.x = Math.PI / 2;

  const rwOuter = new THREE.Mesh(
    new THREE.TorusGeometry(T.outerRopeZ, 0.15, 12, 48),
    mats.doppelmayrRed
  );
  rwOuter.rotation.x = Math.PI / 2;
  const rwOuterLiner = new THREE.Mesh(
    new THREE.TorusGeometry(T.outerRopeZ + 0.13, 0.045, 8, 48),
    mats.rubberLiner
  );
  rwOuterLiner.rotation.x = Math.PI / 2;

  const returnHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.96, 0.72, 20),
    mats.steelAnthracite
  );
  returnWheel.add(rwInner, rwInnerLiner, rwOuter, rwOuterLiner, returnHub);

  // 8 heavy radial structural spokes linking hub to both rims
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(T.outerRopeZ * 1.96, 0.14, 0.18),
      mats.doppelmayrRed
    );
    spoke.rotation.y = ang;
    spoke.position.y = -0.04;
    returnWheel.add(spoke);
  }
  root.add(returnWheel);

  // Overhead station entry/exit guide beams & tire-conveyor banks flanking the turnaround
  const tireGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.10, 12);
  for (const sgn of [-1, 1]) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.24, 0.26),
      mats.steelGalvanized
    );
    beam.position.set(minX + 3.6, ropeY + 0.34, sgn * T.stationRailZ);
    root.add(beam);

    // Overhead tire-conveyor housing & visible rubber tires
    for (let i = 0; i < 6; i++) {
      const tx = minX + 1.2 + i * 0.95;
      const tire = new THREE.Mesh(tireGeo, mats.rubberTire);
      tire.position.set(tx, ropeY + 0.18, sgn * (T.stationRailZ + 0.26));
      root.add(tire);
    }
  }

  // Front Entry Portal Deflector Sheaves for all 4 parallel ropes
  const sheaveGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.09, 14);
  sheaveGeo.rotateX(Math.PI / 2);
  const sheaveRimGeo = new THREE.TorusGeometry(0.22, 0.032, 8, 16);
  const ropePlanes = [
    { z: -T.outerRopeZ, sideSign: -1 },
    { z: -T.innerRopeZ, sideSign: -1 },
    { z: T.innerRopeZ, sideSign: +1 },
    { z: T.outerRopeZ, sideSign: +1 }
  ];
  for (const rp of ropePlanes) {
    const defl = new THREE.Group();
    defl.position.set(minX + 0.35, ropeY - 0.28, rp.z);
    defl.add(
      new THREE.Mesh(sheaveGeo, mats.steelGalvanized),
      new THREE.Mesh(sheaveRimGeo, mats.rubberLiner)
    );
    root.add(defl);
    bergSheaves.push({ mesh: defl, sideSign: rp.sideSign });
  }

  // -------------------------------------------------------------------------
  // C. MODERN TYROLEAN STEEL-GLASS-TIMBER HALL ARCHITECTURE
  // -------------------------------------------------------------------------
  const hallH = roofY - deckY;
  const frameXs = [minX + 0.3, minX + 4.8, minX + 9.4, maxX - 0.3];
  for (const fx of frameXs) {
    for (const sgn of [-1, 1]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.40, hallH, 0.44),
        mats.steelAnthracite
      );
      col.position.set(fx, deckY + hallH * 0.5, sgn * (halfZ - 0.22));
      col.castShadow = true;
      root.add(col);
    }
    const truss = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.48, widthZ + 1.0),
      mats.steelAnthracite
    );
    truss.position.set(fx, roofY - 0.24, 0);
    truss.castShadow = true;
    root.add(truss);

    // Warm architectural LED light bar under each roof beam (cozy Blue Hour glow!)
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.05, widthZ - 1.4),
      mats.ledWarmStrip
    );
    led.position.set(fx, roofY - 0.52, 0);
    root.add(led);
  }

  // Warm Tyrolean Larch Wood Acoustic Ceiling Soffit
  const woodSoffit = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 2.4, 0.14, widthZ + 2.0),
    mats.larchWood
  );
  woodSoffit.position.set(midX + 0.2, roofY - 0.02, 0);
  root.add(woodSoffit);

  // Cantilevered Architectural Roof + Dark Metal Attica + Snow Guards + Snow Blanket
  const roofDeck = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 3.0, 0.36, widthZ + 2.6),
    mats.roofGlass
  );
  roofDeck.position.set(midX + 0.2, roofY + 0.24, 0);
  roofDeck.castShadow = true;
  roofDeck.receiveShadow = true;
  root.add(roofDeck);

  // Metal Attica perimeter rim
  const atticaH = 0.32;
  for (const sgn of [-1, 1]) {
    const sideAttica = new THREE.Mesh(
      new THREE.BoxGeometry(lenX + 3.1, atticaH, 0.16),
      mats.steelAnthracite
    );
    sideAttica.position.set(midX + 0.2, roofY + 0.48, sgn * (halfZ + 1.24));
    root.add(sideAttica);
  }
  for (const ax of [minX - 1.26, maxX + 1.66]) {
    const endAttica = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, atticaH, widthZ + 2.6),
      mats.steelAnthracite
    );
    endAttica.position.set(ax, roofY + 0.48, 0);
    root.add(endAttica);
  }

  // Thick alpine snow blanket resting inside roof attica
  const roofSnow = new THREE.Mesh(
    new THREE.BoxGeometry(lenX + 2.5, 0.24, widthZ + 2.1),
    mats.snowTerrain
  );
  roofSnow.position.set(midX + 0.2, roofY + 0.50, 0);
  roofSnow.receiveShadow = true;
  root.add(roofSnow);

  // Panoramic Glazed Side Walls + Warm Larch Timber Louver Accents
  for (const sgn of [-1, 1]) {
    const glassWall = new THREE.Mesh(
      new THREE.PlaneGeometry(lenX - 0.4, hallH - 0.4),
      mats.facadeGlass
    );
    glassWall.position.set(midX, deckY + hallH * 0.5, sgn * halfZ);
    root.add(glassWall);

    // Horizontal steel transom mullion
    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(lenX, 0.12, 0.14),
      mats.steelAnthracite
    );
    mullion.position.set(midX, deckY + hallH * 0.52, sgn * halfZ);
    root.add(mullion);

    // Vertical Tyrolean larch wood architectural louvers framing the rear half
    for (let l = 0; l < 6; l++) {
      const louver = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, hallH - 0.5, 0.28),
        mats.larchWood
      );
      louver.position.set(maxX - 0.8 - l * 0.55, deckY + hallH * 0.5, sgn * (halfZ + 0.16));
      louver.castShadow = true;
      root.add(louver);
    }
  }

  // Illuminated Bergstation Fascia Signs (Front Cableway Portal & Both Sides)
  const frontSign = new THREE.Mesh(
    new THREE.PlaneGeometry(11.2, 1.24),
    mats.bergstationSign
  );
  frontSign.position.set(minX - 1.38, roofY + 0.16, 0);
  frontSign.rotation.y = -Math.PI / 2;
  root.add(frontSign);

  for (const sgn of [-1, 1]) {
    const sideSign = new THREE.Mesh(
      new THREE.PlaneGeometry(11.6, 1.18),
      mats.bergstationSign
    );
    sideSign.position.set(midX + 0.2, roofY + 0.16, sgn * (halfZ + 1.36));
    sideSign.rotation.y = sgn > 0 ? 0 : Math.PI;
    root.add(sideSign);
  }

  // -------------------------------------------------------------------------
  // D. EXTERIOR EXIT PLATFORM / PANORAMA TERRACE, RAILINGS & PISTE SIGNPOSTS
  // -------------------------------------------------------------------------
  const terraceLen = 6.2;
  const terraceX = maxX + terraceLen * 0.5;
  const terraceW = widthZ + 2.4;

  // Stone foundation under panorama terrace (anchored deep into ridge)
  const terracePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(terraceLen + 0.4, 8.5, terraceW - 0.4),
    mats.alpineStone
  );
  terracePlinth.position.set(terraceX, deckY - 4.4, 0);
  terracePlinth.receiveShadow = true;
  root.add(terracePlinth);

  // Warm larch-wood panorama deck
  const terraceDeck = new THREE.Mesh(
    new THREE.BoxGeometry(terraceLen + 0.6, 0.26, terraceW),
    mats.larchWood
  );
  terraceDeck.position.set(terraceX, deckY - 0.04, 0);
  terraceDeck.receiveShadow = true;
  root.add(terraceDeck);

  // Snow-cleared exit ramp descending from terrace (+Z side) onto the groomed ski piste
  const exitRamp = new THREE.Mesh(
    new THREE.BoxGeometry(4.8, 0.24, 5.2),
    mats.snowTerrain
  );
  exitRamp.position.set(terraceX - 0.4, deckY - 0.45, halfZ + 3.2);
  exitRamp.rotation.x = 0.22;
  exitRamp.receiveShadow = true;
  root.add(exitRamp);

  // Glass & steel panorama terrace railings (rear edge + left edge)
  const addTerraceRailing = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ang = Math.atan2(z2 - z1, x2 - x1);
    const rg = new THREE.Group();
    rg.position.set(0.5 * (x1 + x2), deckY + 0.08, 0.5 * (z1 + z2));
    rg.rotation.y = -ang;

    const glass = new THREE.Mesh(new THREE.BoxGeometry(len, 0.96, 0.05), mats.facadeGlass);
    glass.position.y = 0.52;
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.07, 0.09), mats.steelGalvanized);
    topBar.position.y = 1.05;
    rg.add(glass, topBar);

    const posts = Math.max(2, Math.round(len / 2.2) + 1);
    for (let i = 0; i < posts; i++) {
      const px = -len * 0.5 + (len * i) / (posts - 1);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.06, 0.07), mats.steelAnthracite);
      post.position.set(px, 0.53, 0);
      rg.add(post);
    }
    root.add(rg);
  };

  addTerraceRailing(maxX + terraceLen, -terraceW * 0.48, maxX + terraceLen, terraceW * 0.48);
  addTerraceRailing(maxX, -terraceW * 0.48, maxX + terraceLen, -terraceW * 0.48);
  addTerraceRailing(maxX, terraceW * 0.48, maxX + 1.8, terraceW * 0.48);

  // Alpine Piste Wayfinder Signpost ("GALZIG 2.185 m · Piste 50 / 55") on terrace exit
  const signGrp = new THREE.Group();
  signGrp.position.set(maxX + 4.2, deckY + 0.08, halfZ - 0.6);
  signGrp.rotation.y = -Math.PI * 0.35;
  for (const sx of [-0.72, 0.72]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 2.65, 8), mats.steelGalvanized);
    post.position.set(sx, 1.32, 0);
    signGrp.add(post);
  }
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.05, 0.08), mats.pisteSign);
  signBoard.position.set(0, 2.08, 0);
  signGrp.add(signBoard);
  root.add(signGrp);

  // Warm Interior & Terrace PointLights (atmospheric glow in Blue Hour!)
  const addBergLight = (x, y, z, color, intensity, distance) => {
    const pt = new THREE.PointLight(color, intensity, distance, 1.45);
    pt.position.set(x, y, z);
    root.add(pt);
    bergLights.push({ light: pt, baseIntensity: intensity });
  };
  addBergLight(xTop, deckY + 4.4, 0, 0xffe0a8, 36, 30);          // Warm hall interior glow
  addBergLight(terraceX, deckY + 2.8, 1.2, 0xffd28a, 22, 22);    // Panorama terrace warm light

  return {
    group: root,
    returnWheel,
    bergSheaves,
    bergLights
  };
}

// =========================================================================
// 2. REALISTIC FUNITEL LINE TOWER BUILDER (STÜTZE 1 & STÜTZE 2)
// =========================================================================
export function buildFunitelTower(mats, {
  name,
  towerNumber,
  x,
  sheaveY,
  slopeAngle,
  rollersPerRope
}) {
  const towerGroup = new THREE.Group();
  towerGroup.name = name;
  const towerSheaves = [];

  const T = GS_SPECS.track;
  const groundY = evalTerrainY(x, 0);
  const mastHeight = sheaveY - groundY + 0.55;

  // 1. Heavy Concrete Alpine Foundation + Uphill Snow-Deflector Nose (Schneesporn)
  const foundDepth = 3.8; // Deeply embedded into slope — zero floating!
  const found = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, foundDepth + 1.2, 4.4),
    mats.concrete
  );
  found.position.set(x, groundY - foundDepth * 0.5 + 0.6, 0);
  found.castShadow = true;
  found.receiveShadow = true;
  towerGroup.add(found);

  // Angled uphill snow-splitter wedge protecting the mast from avalanches/snow creep
  const wedge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 1.55, 2.2, 4),
    mats.concrete
  );
  wedge.position.set(x + 1.75, groundY + 0.4, 0);
  wedge.rotation.y = Math.PI / 4;
  wedge.rotation.z = 0.28;
  towerGroup.add(wedge);

  // 2. Tapered Tubular Steel Mast with Bolted Structural Flanges
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.92, mastHeight, 12),
    mats.steelGalvanized
  );
  mast.position.set(x, groundY + mastHeight * 0.5 + 0.4, 0);
  mast.castShadow = true;
  mast.receiveShadow = true;
  towerGroup.add(mast);

  // Bolted flange rings along the mast
  for (const frac of [0.12, 0.48, 0.82]) {
    const r = THREE.MathUtils.lerp(0.92, 0.54, frac) + 0.08;
    const flange = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, 0.14, 14),
      mats.steelAnthracite
    );
    flange.position.set(x, groundY + 0.4 + mastHeight * frac, 0);
    towerGroup.add(flange);
  }

  // Yellow/Black Tower Number Plate ("01", "02") facing downhill
  const numMat = new THREE.MeshStandardMaterial({
    map: createTowerNumberTexture(towerNumber),
    roughness: 0.42,
    metalness: 0.15
  });
  const numPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.78), numMat);
  numPlate.position.set(x - 0.82, groundY + mastHeight * 0.55, 0);
  towerGroup.add(numPlate);

  // 3. Caged Climbing Maintenance Ladder (Steigleiter mit Rückenschutz-Ringen)
  const ladderX = x - 0.88;
  for (const lz of [-0.20, 0.20]) {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, mastHeight - 0.8, 6),
      mats.steelAnthracite
    );
    rail.position.set(ladderX, groundY + mastHeight * 0.5 + 0.35, lz);
    towerGroup.add(rail);
  }
  const hoopCount = Math.max(3, Math.floor((mastHeight - 2.2) / 1.55));
  const hoopGeo = new THREE.TorusGeometry(0.34, 0.02, 6, 14, Math.PI * 1.35);
  hoopGeo.rotateX(Math.PI / 2);
  for (let h = 0; h < hoopCount; h++) {
    const hoop = new THREE.Mesh(hoopGeo, mats.steelGalvanized);
    hoop.position.set(ladderX - 0.22, groundY + 2.4 + h * 1.55, 0);
    hoop.rotation.y = Math.PI * 0.32;
    towerGroup.add(hoop);
  }

  // 4. Extra-Wide Funitel Crossarm (Querhaupt ±5.7 m) + Structural Truss Head (Fachwerk-Bracing)
  const crossarm = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.68, 11.5),
    mats.steelGalvanized
  );
  crossarm.position.set(x, sheaveY + 0.44, 0);
  crossarm.castShadow = true;
  towerGroup.add(crossarm);

  // Dual diagonal tubular struts + truss cross-braces supporting the wide crossarm
  for (const sgn of [-1, 1]) {
    const outerBrace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.17, 5.2, 8),
      mats.steelGalvanized
    );
    outerBrace.position.set(x, sheaveY - 1.15, sgn * 2.25);
    outerBrace.rotation.x = sgn * 0.92;
    outerBrace.castShadow = true;
    towerGroup.add(outerBrace);

    const innerBrace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.10, 0.11, 3.1, 8),
      mats.steelAnthracite
    );
    innerBrace.position.set(x, sheaveY - 0.65, sgn * 3.85);
    innerBrace.rotation.x = -sgn * 0.55;
    towerGroup.add(innerBrace);
  }

  // 5. Full Maintenance Platform (Wartungspodest) with 4-Sided Yellow Safety Handrails & Anemometer
  const walkDeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.08, 11.2),
    mats.catwalkGrating
  );
  walkDeck.position.set(x - 0.68, sheaveY + 0.82, 0);
  towerGroup.add(walkDeck);

  // Front & rear yellow handrail bars + vertical posts
  for (const ry of [1.32, 1.78]) {
    const railBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.05, 11.2),
      mats.safetyYellow
    );
    railBar.position.set(x - 1.12, sheaveY + ry, 0);
    towerGroup.add(railBar);
  }
  for (let p = 0; p < 7; p++) {
    const pz = -5.4 + (10.8 * p) / 6;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 0.05), mats.safetyYellow);
    post.position.set(x - 1.12, sheaveY + 1.32, pz);
    towerGroup.add(post);
  }

  // Wind-speed sensor (Anemometer) mast atop tower head
  const windMast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.04, 1.65, 6),
    mats.steelGalvanized
  );
  windMast.position.set(x, sheaveY + 1.60, 0);
  const windCross = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.05, 0.05),
    mats.doppelmayrRed
  );
  windCross.position.set(x, sheaveY + 2.38, 0);
  towerGroup.add(windMast, windCross);

  // 6. FOUR Rocking Sheave Batteries (Rollenbatterien) at Z = ±2.95 & ±4.85 m
  const sheaveGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.09, 14);
  sheaveGeo.rotateX(Math.PI / 2);
  const sheaveRimGeo = new THREE.TorusGeometry(0.22, 0.032, 8, 16);

  const ropeZPlanes = [
    { z: -T.outerRopeZ, sideSign: -1 },
    { z: -T.innerRopeZ, sideSign: -1 },
    { z: T.innerRopeZ, sideSign: +1 },
    { z: T.outerRopeZ, sideSign: +1 }
  ];

  const batteryLen = rollersPerRope >= 12 ? 4.4 : 3.2;
  for (const rp of ropeZPlanes) {
    const battery = new THREE.Group();
    battery.position.set(x, sheaveY - 0.16, rp.z);
    battery.rotation.z = slopeAngle;

    // Red rocking equalizer beam (Wippe) + suspension yoke
    const mainBeam = new THREE.Mesh(
      new THREE.BoxGeometry(batteryLen, 0.22, 0.16),
      mats.doppelmayrRed
    );
    mainBeam.position.set(0, -0.30, -rp.sideSign * 0.14);
    mainBeam.castShadow = true;
    battery.add(mainBeam);

    const yoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.56, 0.22),
      mats.steelAnthracite
    );
    yoke.position.set(0, 0.08, -rp.sideSign * 0.14);
    battery.add(yoke);

    const span = batteryLen - 0.2;
    for (let i = 0; i < rollersPerRope; i++) {
      const sx = -span * 0.5 + (span * i) / (rollersPerRope - 1);
      const wheel = new THREE.Group();
      wheel.position.set(sx, -0.08, 0);
      const disc = new THREE.Mesh(sheaveGeo, mats.steelGalvanized);
      const rim = new THREE.Mesh(sheaveRimGeo, mats.rubberLiner);
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.11), mats.steelAnthracite);
      wheel.add(disc, rim, spoke);
      battery.add(wheel);
      towerSheaves.push({ mesh: wheel, sideSign: rp.sideSign });
    }
    towerGroup.add(battery);
  }

  return { group: towerGroup, towerSheaves };
}
