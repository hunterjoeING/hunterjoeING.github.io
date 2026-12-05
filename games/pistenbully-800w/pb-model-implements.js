// Procedural 3D Builders for PistenBully 800 W Cab/Body, LED Armada, 12-Way Blade,
// AlpinFlexFräse + Elastic Yellow Finisher (+ Snow-Microscope Cutaway), 4.7-t Winch & 3D Force Vectors

import * as THREE from 'three';
import { PB_SPECS } from './specs.js';

function tagPart(obj, partId) {
  obj.userData.partId = partId;
  obj.traverse((c) => {
    if (c.isMesh) c.userData.partId = partId;
  });
  return obj;
}

// ============================================================================
// EXACT 2-POINT HYDRAULIC CYLINDER 3D BUILDER & UPDATER
// ============================================================================
const UP_Y = new THREE.Vector3(0, 1, 0);
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vDir = new THREE.Vector3();

export function createHydraulicCylinderMesh(barrelRadius, barrelLen, mats, partId) {
  const group = new THREE.Group();

  // Barrel anchored at origin, extending along +Y
  const barrelPivot = new THREE.Group();
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(barrelRadius, barrelRadius, barrelLen, 12),
    mats.cylBarrel
  );
  barrel.position.y = barrelLen * 0.5;
  barrel.castShadow = true;
  barrelPivot.add(barrel);

  // Seal gland collar at barrel tip
  const gland = new THREE.Mesh(
    new THREE.CylinderGeometry(barrelRadius * 1.18, barrelRadius * 1.18, 0.055, 12),
    mats.darkChassis
  );
  gland.position.y = barrelLen;
  barrelPivot.add(gland);

  // Clevis eye at base A
  const eyeA = new THREE.Mesh(
    new THREE.CylinderGeometry(barrelRadius * 1.1, barrelRadius * 1.1, barrelRadius * 2.1, 10).rotateZ(Math.PI / 2),
    mats.darkChassis
  );
  barrelPivot.add(eyeA);
  group.add(barrelPivot);

  // Chrome piston rod anchored at B, extending along -Y back into barrel!
  const rodPivot = new THREE.Group();
  const rodLen = barrelLen * 0.96;
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(barrelRadius * 0.55, barrelRadius * 0.55, rodLen, 12),
    mats.chromeRod
  );
  rod.position.y = -rodLen * 0.5;
  rod.castShadow = true;
  rodPivot.add(rod);

  const eyeB = new THREE.Mesh(
    new THREE.CylinderGeometry(barrelRadius * 1.0, barrelRadius * 1.0, barrelRadius * 1.9, 10).rotateZ(Math.PI / 2),
    mats.darkChassis
  );
  rodPivot.add(eyeB);
  group.add(rodPivot);

  tagPart(group, partId);
  return { group, barrelPivot, rodPivot };
}

export function updateHydraulicCylinderMesh(cylMesh, cylData) {
  _vA.set(cylData.a.x, cylData.a.y, cylData.a.z);
  _vB.set(cylData.b.x, cylData.b.y, cylData.b.z);
  _vDir.set(cylData.dir.x, cylData.dir.y, cylData.dir.z);

  cylMesh.barrelPivot.position.copy(_vA);
  cylMesh.barrelPivot.quaternion.setFromUnitVectors(UP_Y, _vDir);

  cylMesh.rodPivot.position.copy(_vB);
  cylMesh.rodPivot.quaternion.setFromUnitVectors(UP_Y, _vDir);
}

// ============================================================================
// 1. PANORAMIC CAB, CARMINE RED ENGINE DECK, COCKPIT & LED WORKLIGHT ARMADA
// ============================================================================
function createVolumetricConeMaterial(colorHex, opacity) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        // vUv.y = 1 at narrow lamp tip, 0 at wide far end; ultra-soft axial & Fresnel falloff
        float axial = pow(smoothstep(0.0, 0.85, vUv.y), 1.35) * smoothstep(1.0, 0.90, vUv.y);
        float fresnel = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 2.1);
        float a = axial * fresnel * uOpacity;
        gl_FragColor = vec4(uColor, a);
      }
    `
  });
}

export function buildCabAndBody(mats) {
  const root = new THREE.Group();
  const c = PB_SPECS.chassis;
  const shellSwapMeshes = [];

  const registerShell = (mesh, normalMat) => {
    shellSwapMeshes.push({ mesh, normalMat });
    return mesh;
  };

  // --- A. SCULPTED BEVELED REAR ENGINE DECK & SIDE LOUVERS ---
  const deckGroup = new THREE.Group();

  // Beveled Kässbohrer 800 rear engine cowling (tapered rear, chamfered top shoulder — zero hard box!)
  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(-2.34, 0.92);
  hoodShape.lineTo(-0.02, 0.92);
  hoodShape.lineTo(-0.02, 1.62);
  hoodShape.lineTo(-2.14, 1.60);
  hoodShape.lineTo(-2.36, 1.44);
  hoodShape.closePath();
  const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, {
    depth: 1.76,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelSegments: 3
  });
  hoodGeo.translate(0, 0, -0.88);
  const engineHood = new THREE.Mesh(hoodGeo, mats.redBody);
  engineHood.castShadow = true;
  engineHood.receiveShadow = true;
  registerShell(engineHood, mats.redBody);
  deckGroup.add(engineHood);

  // Side livery plates ("PistenBully 800 W") cleanly inset on port & starboard flanks
  const liveryGeo = new THREE.PlaneGeometry(1.98, 0.56);
  for (const side of [-1, 1]) {
    const plate = new THREE.Mesh(liveryGeo, mats.redLivery);
    plate.position.set(-1.12, 1.24, side * 0.952);
    plate.rotation.y = side > 0 ? 0 : Math.PI;
    registerShell(plate, mats.redLivery);
    deckGroup.add(plate);

    // Side ventilation intake grilles forward on engine cowling (recessed dark louvers + bezel)
    const ventBezel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.03), mats.darkChassis);
    ventBezel.position.set(-1.92, 1.38, side * 0.945);
    registerShell(ventBezel, mats.darkChassis);
    deckGroup.add(ventBezel);
    const sideVent = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.19, 0.036), mats.louverBlack);
    sideVent.position.set(-1.92, 1.38, side * 0.948);
    registerShell(sideVent, mats.louverBlack);
    deckGroup.add(sideVent);
  }

  // Beveled dark anti-slip upper engine deck platform + dual cooling louver grilles
  const deckTop = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.06, 1.66), mats.darkChassis);
  deckTop.position.set(-1.14, 1.66, 0);
  registerShell(deckTop, mats.darkChassis);
  deckGroup.add(deckTop);

  for (const side of [-1, 1]) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.035, 0.38), mats.louverBlack);
    louver.position.set(-1.32, 1.695, side * 0.54);
    registerShell(louver, mats.louverBlack);
    deckGroup.add(louver);
  }

  // Rear cooling grille + sculpted LED taillight pods
  const rearGrill = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 1.56), mats.louverBlack);
  rearGrill.position.set(-2.40, 1.20, 0);
  registerShell(rearGrill, mats.louverBlack);
  deckGroup.add(rearGrill);

  for (const side of [-1, 1]) {
    const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.38), mats.darkChassis);
    tailHousing.position.set(-2.40, 1.36, side * 0.64);
    deckGroup.add(tailHousing);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.10, 0.30), mats.tailRed);
    tail.position.set(-2.435, 1.36, side * 0.64);
    deckGroup.add(tail);
  }

  // Vertical Exhaust Stack with perforated heat shield & angled chrome tip on port side (-Z)
  const exPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.076, 1.02, 14), mats.darkChassis);
  exPipe.position.set(c.exhaustTip.x, c.exhaustTip.y - 0.50, c.exhaustTip.z);
  exPipe.castShadow = true;
  deckGroup.add(exPipe);
  const exShield = new THREE.Mesh(new THREE.CylinderGeometry(0.094, 0.094, 0.56, 14), mats.aluminumGrouser);
  exShield.position.set(c.exhaustTip.x, c.exhaustTip.y - 0.54, c.exhaustTip.z);
  deckGroup.add(exShield);
  const exTip = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.066, 0.18, 14), mats.chromeRod);
  exTip.position.set(c.exhaustTip.x, c.exhaustTip.y, c.exhaustTip.z);
  exTip.rotation.z = 0.28;
  deckGroup.add(exTip);

  // Sculpted beveled wheel fenders / track mudguards over rear tracks
  const fenderShape = new THREE.Shape();
  fenderShape.moveTo(-2.42, 0.94);
  fenderShape.lineTo(-2.22, 1.12);
  fenderShape.lineTo(0.05, 1.12);
  fenderShape.lineTo(0.18, 1.02);
  fenderShape.lineTo(0.18, 0.96);
  fenderShape.lineTo(-2.42, 0.96);
  fenderShape.closePath();
  const fenderGeo = new THREE.ExtrudeGeometry(fenderShape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.022,
    bevelSegments: 2
  });
  fenderGeo.translate(0, 0, -0.24);
  for (const side of [-1, 1]) {
    const fender = new THREE.Mesh(fenderGeo, mats.redBody);
    fender.position.set(0, 0, side * 1.18);
    fender.castShadow = true;
    registerShell(fender, mats.redBody);
    deckGroup.add(fender);

    // Black rubber rear mudflap
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.48), mats.rubberBelt);
    flap.position.set(-2.42, 0.84, side * 1.18);
    flap.rotation.z = 0.14;
    deckGroup.add(flap);
  }

  tagPart(deckGroup, 'cab_cockpit');
  root.add(deckGroup);

  // --- B. MODERN KÄSSBOHRER 800 PANORAMIC CAB (FORWARD-SLOPING WINDSHIELD + BEVELS) ---
  const cabGroup = new THREE.Group();

  // Sculpted lower cab tub & aerodynamic front nose (ExtrudeGeometry with generous smooth bevels)
  const noseShape = new THREE.Shape();
  noseShape.moveTo(-0.04, 1.04);
  noseShape.lineTo(1.78, 1.04);
  noseShape.lineTo(2.08, 1.24);
  noseShape.lineTo(2.14, 1.48);
  noseShape.lineTo(1.88, 1.70);
  noseShape.lineTo(-0.04, 1.70);
  noseShape.closePath();
  const noseGeo = new THREE.ExtrudeGeometry(noseShape, {
    depth: c.cabHalfWidth * 1.88,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.055,
    bevelSegments: 3
  });
  noseGeo.translate(0, 0, -c.cabHalfWidth * 0.94);
  const cabNose = new THREE.Mesh(noseGeo, mats.redBody);
  cabNose.castShadow = true;
  cabNose.receiveShadow = true;
  registerShell(cabNose, mats.redBody);
  cabGroup.add(cabNose);

  // Sculpted black front radiator grille with horizontal slats & chrome center trim bar
  const grilleBezel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 1.28), mats.darkChassis);
  grilleBezel.position.set(2.13, 1.41, 0);
  grilleBezel.rotation.z = 0.16;
  cabGroup.add(grilleBezel);

  const frontGrill = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 1.18), mats.louverBlack);
  frontGrill.position.set(2.155, 1.41, 0);
  frontGrill.rotation.z = 0.16;
  cabGroup.add(frontGrill);

  const grilleChromeBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.028, 1.12), mats.chromeRod);
  grilleChromeBar.position.set(2.18, 1.45, 0);
  cabGroup.add(grilleChromeBar);

  // Lower front bumper / step plate
  const frontStep = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 1.78), mats.darkChassis);
  frontStep.position.set(2.04, 1.08, 0);
  cabGroup.add(frontStep);

  // Side cab steps & grab handles
  for (const side of [-1, 1]) {
    const stepBar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.18), mats.aluminumGrouser);
    stepBar.position.set(0.62, 1.02, side * (c.cabHalfWidth + 0.06));
    cabGroup.add(stepBar);
  }

  // Forward-Sloping Panorama Windshield geometry parameters:
  // Base at (x=1.88, y=1.68) -> Top brow at (x=2.06, y=2.66) -> iconic forward tilt (~10.4°)!
  const wsBaseX = 1.88;
  const wsTopX = 2.06;
  const wsBaseY = 1.68;
  const wsTopY = 2.66;
  const wsMidX = (wsBaseX + wsTopX) * 0.5;
  const wsMidY = (wsBaseY + wsTopY) * 0.5;
  const wsLen = Math.hypot(wsTopX - wsBaseX, wsTopY - wsBaseY);
  const wsTiltRad = Math.atan2(wsTopX - wsBaseX, wsTopY - wsBaseY); // positive = leans forward (+X) at top!

  // Slim ROPS Cab Pillars (forward-leaning A-pillars, rear B-pillars, side mirrors & grab rails)
  for (const side of [-1, 1]) {
    const zP = side * (c.cabHalfWidth - 0.06);
    // Forward-leaning A-pillar matching windshield rake
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.085, wsLen + 0.06, 0.085), mats.darkChassis);
    aPillar.position.set(wsMidX, wsMidY, zP);
    aPillar.rotation.z = -wsTiltRad;
    cabGroup.add(aPillar);

    // Rear B-pillar (slight sleek taper)
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.04, 0.10), mats.darkChassis);
    bPillar.position.set(0.04, 2.18, zP);
    cabGroup.add(bPillar);

    // Side window lower black sill trim
    const sillTrim = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.05, 0.04), mats.darkChassis);
    sillTrim.position.set(0.95, 1.71, side * (c.cabHalfWidth + 0.01));
    cabGroup.add(sillTrim);

    // Articulated Tubular Side Mirror Bracket + Rounded Mirror Housing + Reflective Glass
    const mirrorUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8).rotateX(Math.PI / 2), mats.darkChassis);
    mirrorUpper.position.set(1.84, 2.48, side * (c.cabHalfWidth + 0.14));
    cabGroup.add(mirrorUpper);
    const mirrorLower = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8).rotateX(Math.PI / 2), mats.darkChassis);
    mirrorLower.position.set(1.82, 2.02, side * (c.cabHalfWidth + 0.14));
    cabGroup.add(mirrorLower);
    const mirrorVertical = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.48, 8), mats.darkChassis);
    mirrorVertical.position.set(1.84, 2.25, side * (c.cabHalfWidth + 0.30));
    cabGroup.add(mirrorVertical);

    const mShape = new THREE.Shape();
    mShape.moveTo(-0.04, -0.17);
    mShape.lineTo(0.04, -0.17);
    mShape.lineTo(0.04, 0.17);
    mShape.lineTo(-0.04, 0.17);
    mShape.closePath();
    const mGeo = new THREE.ExtrudeGeometry(mShape, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    mGeo.translate(0, 0, -0.055);
    const mirrorHead = new THREE.Mesh(mGeo, mats.darkChassis);
    mirrorHead.position.set(1.86, 2.24, side * (c.cabHalfWidth + 0.31));
    cabGroup.add(mirrorHead);

    const mirrorFace = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.32), mats.mirrorGlass);
    mirrorFace.position.set(1.815, 2.24, side * (c.cabHalfWidth + 0.31));
    mirrorFace.rotation.y = -Math.PI / 2;
    cabGroup.add(mirrorFace);
  }

  // Sculpted Beveled Carmine Red Cab Roof Cap with Aerodynamic Forward Brow
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.06, 2.66);
  roofShape.lineTo(2.14, 2.66);
  roofShape.lineTo(2.04, 2.82);
  roofShape.lineTo(0.06, 2.81);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, {
    depth: c.cabHalfWidth * 1.94,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.04,
    bevelSegments: 3
  });
  roofGeo.translate(0, 0, -c.cabHalfWidth * 0.97);
  const roofCap = new THREE.Mesh(roofGeo, mats.redBody);
  roofCap.castShadow = true;
  cabGroup.add(roofCap);

  // Sleek dark roof sun-visor brow over forward-sloping windshield
  const roofVisor = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, c.cabHalfWidth * 1.96), mats.darkChassis);
  roofVisor.position.set(2.16, 2.69, 0);
  roofVisor.rotation.z = -0.20;
  cabGroup.add(roofVisor);

  // Panoramic Forward-Sloping Tinted Reflective Windshield
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(c.cabHalfWidth * 1.88, wsLen), mats.cabGlass);
  windshield.position.set(wsMidX + 0.01, wsMidY, 0);
  windshield.rotation.order = 'YXZ';
  windshield.rotation.y = Math.PI / 2;
  windshield.rotation.x = wsTiltRad;
  cabGroup.add(windshield);

  // Articulated Dual Windshield Wipers mounted on forward-sloping glass
  for (const wz of [-0.46, 0.46]) {
    const wiperBase = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.04, 8).rotateZ(Math.PI / 2), mats.darkChassis);
    wiperBase.position.set(1.91, 1.72, wz);
    cabGroup.add(wiperBase);
    const wiperArm = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.62, 0.024), mats.darkChassis);
    wiperArm.position.set(1.98, 2.02, wz + 0.08);
    wiperArm.rotation.z = -wsTiltRad;
    wiperArm.rotation.x = 0.14;
    cabGroup.add(wiperArm);
    const wiperBlade = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.56, 0.018), mats.rubberBelt);
    wiperBlade.position.set(1.995, 2.16, wz + 0.12);
    wiperBlade.rotation.z = -wsTiltRad;
    cabGroup.add(wiperBlade);
  }

  // Side Panorama Windows (matching forward-sloping A-pillar profile!)
  const sideWinShape = new THREE.Shape();
  sideWinShape.moveTo(0.08, 1.72);
  sideWinShape.lineTo(wsBaseX - 0.02, 1.72);
  sideWinShape.lineTo(wsTopX - 0.02, 2.66);
  sideWinShape.lineTo(0.08, 2.66);
  sideWinShape.closePath();
  const sideWinGeo = new THREE.ShapeGeometry(sideWinShape);
  for (const side of [-1, 1]) {
    const sw = new THREE.Mesh(sideWinGeo, mats.cabGlass);
    sw.position.z = side * (c.cabHalfWidth - 0.01);
    if (side < 0) {
      sw.rotation.y = Math.PI;
      sw.scale.x = -1;
    }
    cabGroup.add(sw);
  }
  const rearWin = new THREE.Mesh(new THREE.PlaneGeometry(c.cabHalfWidth * 1.80, 0.90), mats.cabGlass);
  rearWin.position.set(0.0, 2.20, 0);
  rearWin.rotation.y = -Math.PI / 2;
  cabGroup.add(rearWin);

  // --- C. ILLUMINATED COCKPIT INTERIOR (Seat, Joystick, Dual Glowing Displays!) ---
  const cockpitGroup = new THREE.Group();
  // Pedestal + Contoured Ergonomic Driver Seat
  const seatPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.24, 12), mats.darkChassis);
  seatPedestal.position.set(0.72, 1.56, 0);
  cockpitGroup.add(seatPedestal);
  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.13, 0.52), mats.rubberBelt);
  seatBase.position.set(0.74, 1.72, 0);
  cockpitGroup.add(seatBase);
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.68, 0.48), mats.rubberBelt);
  seatBack.position.set(0.50, 2.06, 0);
  seatBack.rotation.z = 0.16;
  cockpitGroup.add(seatBack);
  // Side bolsters + Red Kässbohrer headrest
  for (const sz of [-0.24, 0.24]) {
    const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.06), mats.darkChassis);
    bolster.position.set(0.55, 2.04, sz);
    bolster.rotation.z = 0.16;
    cockpitGroup.add(bolster);
  }
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.30), mats.redBody);
  headrest.position.set(0.44, 2.44, 0);
  cockpitGroup.add(headrest);

  // Right armrest + multi-axis ergonomic Blade/Tiller Joystick (iconic red-capped grip)
  const armrest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.15), mats.darkChassis);
  armrest.position.set(0.82, 1.90, 0.36);
  cockpitGroup.add(armrest);
  const joyStick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.20, 10), mats.darkChassis);
  joyStick.position.set(1.02, 2.02, 0.36);
  joyStick.rotation.z = -0.18;
  cockpitGroup.add(joyStick);
  const joyCap = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), mats.redBody);
  joyCap.position.set(1.05, 2.12, 0.36);
  cockpitGroup.add(joyCap);

  // Left steering column / drive-tiller wheel
  const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.42, 10), mats.darkChassis);
  steerCol.position.set(1.32, 1.88, -0.06);
  steerCol.rotation.z = 0.45;
  cockpitGroup.add(steerCol);
  const steerWheel = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 8, 18), mats.rubberBelt);
  steerWheel.position.set(1.22, 2.06, -0.06);
  steerWheel.rotation.y = Math.PI / 2;
  steerWheel.rotation.x = 0.45;
  cockpitGroup.add(steerWheel);

  // Sculpted Dashboard + Central Glowing Instrument Cluster + SNOWsat Touchscreen!
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 1.78), mats.darkChassis);
  dash.position.set(1.56, 1.76, 0);
  cockpitGroup.add(dash);

  // Digital Instrument Cluster directly ahead of driver
  const clusterBezel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.19, 0.46), mats.darkChassis);
  clusterBezel.position.set(1.52, 1.94, -0.06);
  clusterBezel.rotation.z = 0.22;
  cockpitGroup.add(clusterBezel);
  const clusterDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), mats.instrumentScreen);
  clusterDisplay.position.set(1.49, 1.945, -0.06);
  clusterDisplay.rotation.order = 'YXZ';
  clusterDisplay.rotation.y = -Math.PI / 2;
  clusterDisplay.rotation.x = -0.22;
  cockpitGroup.add(clusterDisplay);

  // Angled SNOWsat GNSS/LiDAR Touchscreen on right console
  const screenMount = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.44), mats.darkChassis);
  screenMount.position.set(1.48, 2.00, 0.44);
  screenMount.rotation.y = -0.38;
  cockpitGroup.add(screenMount);
  const snowsatDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.25), mats.snowsatScreen);
  snowsatDisplay.position.set(1.45, 2.00, 0.44);
  snowsatDisplay.rotation.y = -Math.PI / 2 - 0.38;
  cockpitGroup.add(snowsatDisplay);

  // Subtle interior cockpit instrument bounce glow
  const cockpitLight = new THREE.PointLight(0x38bdf8, 2.4, 3.8, 1.9);
  cockpitLight.position.set(1.12, 2.30, 0.14);
  cockpitGroup.add(cockpitLight);
  cabGroup.add(cockpitGroup);

  // --- D. BLUE HOUR LED WORKLIGHT ARMADA + VOLUMETRIC CONES + DUAL AMBER BEACONS ---
  const lightsGroup = new THREE.Group();
  const volumetricCones = [];

  // 6 Forward Roof LED Floodlights aimed onto the 12-Way Blade & Steep Slope ahead
  const fwdLedBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 1.98), mats.darkChassis);
  fwdLedBar.position.set(2.14, 2.75, 0);
  lightsGroup.add(fwdLedBar);
  for (let i = 0; i < 6; i++) {
    const lz = -0.82 + (i / 5) * 1.64;
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.068, 0.21), mats.ledWhite);
    led.position.set(2.20, 2.75, lz);
    lightsGroup.add(led);
  }

  // 2 Lower Front Nose LED Headlights
  for (const lz of [-0.74, 0.74]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.28), mats.darkChassis);
    pod.position.set(2.11, 1.44, lz);
    lightsGroup.add(pod);
    const lowLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.23), mats.ledWhite);
    lowLed.position.set(2.145, 1.44, lz);
    lightsGroup.add(lowLed);
  }

  // 4 Rear Roof LED Floodlights aimed down onto AlpinFlexFräse, Black Finisher & Corduroy!
  const rearLedBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.10, 1.84), mats.darkChassis);
  rearLedBar.position.set(-0.08, 2.76, 0);
  lightsGroup.add(rearLedBar);
  for (let i = 0; i < 4; i++) {
    const lz = -0.70 + (i / 3) * 1.40;
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.068, 0.22), mats.ledWhite);
    led.position.set(-0.14, 2.76, lz);
    lightsGroup.add(led);
  }

  // Soft Additive Volumetric LED Light Cones (Roof Forward, Front Nose Low, Rear onto Fräse/Corduroy)
  const coneGeoFwd = new THREE.ConeGeometry(3.6, 13.5, 24, 1, true);
  coneGeoFwd.translate(0, -6.75, 0);
  const coneMatFwd = createVolumetricConeMaterial(0xdbeeff, 0.16);
  for (const lz of [-0.56, 0.56]) {
    const cone = new THREE.Mesh(coneGeoFwd, coneMatFwd);
    cone.position.set(2.22, 2.74, lz);
    cone.rotation.z = 1.26;
    lightsGroup.add(cone);
    volumetricCones.push(cone);
  }

  const coneGeoLow = new THREE.ConeGeometry(2.0, 7.2, 18, 1, true);
  coneGeoLow.translate(0, -3.6, 0);
  const coneMatLow = createVolumetricConeMaterial(0xeef6ff, 0.12);
  for (const lz of [-0.74, 0.74]) {
    const cone = new THREE.Mesh(coneGeoLow, coneMatLow);
    cone.position.set(2.16, 1.44, lz);
    cone.rotation.z = 1.38;
    lightsGroup.add(cone);
    volumetricCones.push(cone);
  }

  const coneGeoRear = new THREE.ConeGeometry(3.0, 9.5, 22, 1, true);
  coneGeoRear.translate(0, -4.75, 0);
  const coneMatRear = createVolumetricConeMaterial(0xe0f2fe, 0.14);
  for (const lz of [-0.50, 0.50]) {
    const cone = new THREE.Mesh(coneGeoRear, coneMatRear);
    cone.position.set(-0.14, 2.74, lz);
    cone.rotation.z = -1.04;
    lightsGroup.add(cone);
    volumetricCones.push(cone);
  }

  // Real Three.js SpotLights casting bright, sculptural LED carpets across snow, blade & Corduroy!
  const fwdSpotTarget = new THREE.Object3D();
  fwdSpotTarget.position.set(12.0, 0.0, 0);
  lightsGroup.add(fwdSpotTarget);
  const fwdSpot = new THREE.SpotLight(0xeef6ff, 68, 36, Math.PI * 0.36, 0.65, 1.55);
  fwdSpot.position.set(2.22, 2.78, 0);
  fwdSpot.target = fwdSpotTarget;
  lightsGroup.add(fwdSpot);

  const lowSpotTarget = new THREE.Object3D();
  lowSpotTarget.position.set(7.5, 0.0, 0);
  lightsGroup.add(lowSpotTarget);
  const lowSpot = new THREE.SpotLight(0xf8fbff, 34, 18, Math.PI * 0.42, 0.70, 1.65);
  lowSpot.position.set(2.18, 1.46, 0);
  lowSpot.target = lowSpotTarget;
  lightsGroup.add(lowSpot);

  const rearSpotTarget = new THREE.Object3D();
  rearSpotTarget.position.set(-7.6, 0.0, 0);
  lightsGroup.add(rearSpotTarget);
  const rearSpot = new THREE.SpotLight(0xe6f4ff, 52, 26, Math.PI * 0.42, 0.62, 1.55);
  rearSpot.position.set(-0.18, 2.78, 0);
  rearSpot.target = rearSpotTarget;
  lightsGroup.add(rearSpot);

  // Dual Animated Orange LED Roof Beacons with Real Warm-Orange Bounce Lights!
  const beacons = [];
  const beaconLights = [];
  for (const bp of c.beaconPos) {
    const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.105, 0.06, 14), mats.darkChassis);
    bBase.position.set(bp.x, bp.y - 0.02, bp.z);
    lightsGroup.add(bBase);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.084, 0.15, 16), mats.beaconAmber.clone());
    dome.position.set(bp.x, bp.y + 0.07, bp.z);
    lightsGroup.add(dome);
    beacons.push(dome);

    // Individual warm-orange PointLight per beacon casting noticeable glow on roof, winch boom & snow
    const bLight = new THREE.PointLight(0xff7a00, 6.5, 13.5, 1.55);
    bLight.position.set(bp.x, bp.y + 0.24, bp.z);
    lightsGroup.add(bLight);
    beaconLights.push(bLight);
  }

  cabGroup.add(lightsGroup);
  tagPart(cabGroup, 'cab_cockpit');
  root.add(cabGroup);

  function setXray(active) {
    for (const item of shellSwapMeshes) {
      item.mesh.material = active ? mats.xrayShell : item.normalMat;
      item.mesh.castShadow = !active;
    }
  }

  function setLightingMode(isNight) {
    fwdSpot.intensity = isNight ? 72 : 10;
    lowSpot.intensity = isNight ? 36 : 5;
    rearSpot.intensity = isNight ? 54 : 8;
    cockpitLight.intensity = isNight ? 2.6 : 0.45;
    coneMatFwd.uniforms.uOpacity.value = isNight ? 0.14 : 0.0;
    coneMatLow.uniforms.uOpacity.value = isNight ? 0.10 : 0.0;
    coneMatRear.uniforms.uOpacity.value = isNight ? 0.12 : 0.0;
    mats.ledWhite.emissiveIntensity = isNight ? 4.0 : 0.9;
    mats.tailRed.emissiveIntensity = isNight ? 3.2 : 0.9;
  }

  function update(telemetry, isNight) {
    // Double-flash amber LED beacon strobe (alternating left/right phase casting warm orange bounce!)
    const a = telemetry.beaconAngleRad;
    const pulseL = Math.pow(Math.max(0, Math.sin(a)), 5) + 0.60 * Math.pow(Math.max(0, Math.sin(a * 2.0 + 0.6)), 9);
    const pulseR = Math.pow(Math.max(0, Math.sin(a + Math.PI * 0.85)), 5) + 0.60 * Math.pow(Math.max(0, Math.sin(a * 2.0 + 2.4)), 9);
    const nightBoost = isNight ? 1.0 : 0.35;
    beacons[0].material.emissiveIntensity = (0.8 + pulseL * 5.2) * nightBoost;
    beacons[1].material.emissiveIntensity = (0.8 + pulseR * 5.2) * nightBoost;
    beaconLights[0].intensity = (2.2 + pulseL * 14.0) * (isNight ? 1.0 : 0.18);
    beaconLights[1].intensity = (2.2 + pulseR * 14.0) * (isNight ? 1.0 : 0.18);
  }

  return { root, setXray, setLightingMode, update };
}

// ============================================================================
// 2. 12-WAY FRONT SNOW BLADE (12-WEGE-RÄUMSCHILD) + SNOW GUARD + 3D SNOW WAVE
// ============================================================================
function createCurvedMoldboardGeometry(width, height) {
  const shape = new THREE.Shape();
  const h = height * 0.5;
  shape.moveTo(0.26, -h);
  shape.quadraticCurveTo(-0.10, -h * 0.18, 0.02, h * 0.46);
  shape.quadraticCurveTo(0.11, h * 0.86, 0.24, h);
  shape.lineTo(0.16, h);
  shape.quadraticCurveTo(0.03, h * 0.82, -0.06, h * 0.42);
  shape.quadraticCurveTo(-0.18, -h * 0.18, 0.16, -h);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    curveSegments: 18,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 1
  });
  geo.translate(0, 0, -width * 0.5);
  return geo;
}

function buildOpenSnowGuardMesh(width, height, mat) {
  // Open-frame perforated snow-retention grid (real steel bars you can see through!)
  const g = new THREE.Group();
  const barR = 0.015;
  // Top & bottom horizontal rails
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, width), mat);
  topRail.position.y = height * 0.5;
  g.add(topRail);
  const midRail = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, width), mat);
  g.add(midRail);
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, width), mat);
  botRail.position.y = -height * 0.5;
  g.add(botRail);

  // Vertical grid bars
  const cols = Math.max(4, Math.round(width / 0.18));
  const vBarGeo = new THREE.BoxGeometry(barR * 1.4, height, barR * 1.4);
  const inst = new THREE.InstancedMesh(vBarGeo, mat, cols + 1);
  const d = new THREE.Object3D();
  for (let i = 0; i <= cols; i++) {
    const z = -width * 0.5 + (i / cols) * width;
    d.position.set(0, 0, z);
    d.updateMatrix();
    inst.setMatrixAt(i, d.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;
  g.add(inst);
  return g;
}

function createSculptedSnowWaveGeometry(width) {
  // Organic curling snow roll pushed directly ahead of the curved 12-way moldboard
  const radialSegs = 16;
  const widthSegs = 36;
  const geo = new THREE.CylinderGeometry(0.24, 0.24, width, radialSegs, widthSegs, false);
  geo.rotateX(Math.PI / 2); // Align along Z (blade width)
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const zNorm = z / (width * 0.5);
    // Taper smoothly toward blade wing tips + organic clumpy snow wave profile
    const taper = Math.max(0.22, 1.0 - Math.pow(Math.abs(zNorm), 2.4) * 0.72);
    const lump = 1.0 + Math.sin(z * 5.2 + x * 4.0) * 0.14 + Math.cos(z * 11.3 - y * 5.0) * 0.08;
    // Flatten bottom slightly so snow roll hugs the piste cleanly
    const sx = x * taper * lump * 1.35 + (y > 0 ? 0.04 : 0);
    const sy = (y < 0 ? y * 0.55 : y * 1.15) * taper * lump;
    pos.setXYZ(i, sx, sy, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export function buildBlade12Way(mats) {
  const root = new THREE.Group();
  const b = PB_SPECS.blade;

  // 1. Heavy Twin-Beam Lift Push Frame (Schubrahmen)
  const boomGroup = new THREE.Group();
  boomGroup.position.set(b.boomPivot.x, b.boomPivot.y, 0);
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(b.boomLength + 0.14, 0.17, 0.11), mats.darkChassis);
    arm.position.set(b.boomLength * 0.5, 0, side * b.liftCylChassisZ);
    arm.castShadow = true;
    boomGroup.add(arm);
    // Diagonal bracing gusset
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.07), mats.darkChassis);
    brace.position.set(b.boomLength * 0.36, -0.06, side * (b.liftCylChassisZ * 0.55));
    brace.rotation.y = side * 0.45;
    boomGroup.add(brace);
  }
  const boomCross = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.20, 0.80), mats.darkChassis);
  boomCross.position.set(b.boomLength * 0.66, 0, 0);
  boomGroup.add(boomCross);
  root.add(boomGroup);

  // 2. Quick-Hitch Angle/Tilt/Pitch Head Tower
  const headGroup = new THREE.Group();
  const headTower = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.66, 0.74), mats.darkChassis);
  headTower.position.set(0.04, 0.14, 0);
  headTower.castShadow = true;
  headGroup.add(headTower);
  root.add(headGroup);

  // 3. Center Curved Moldboard (3.50 m) + Open Snow Guard + Mirror-Polished Cutting Edge
  const bladeGroup = new THREE.Group();
  bladeGroup.rotation.order = 'YXZ';

  const centerMold = new THREE.Mesh(createCurvedMoldboardGeometry(b.centerWidth, b.height), mats.bladeSteel);
  centerMold.castShadow = true;
  centerMold.receiveShadow = true;
  bladeGroup.add(centerMold);

  // Mirror-polished hardened steel cutting edge (Schürfleiste)
  const edgeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, b.centerWidth + 0.02), mats.cuttingEdge);
  edgeStrip.position.set(0.23, -b.height * 0.5 + 0.04, 0);
  bladeGroup.add(edgeStrip);

  // Open-frame upper snow-retention mesh guard (Schneeschutzgitter)
  const topGuard = buildOpenSnowGuardMesh(b.centerWidth * 0.96, 0.25, mats.darkChassis);
  topGuard.position.set(0.20, b.height * 0.5 + 0.12, 0);
  topGuard.rotation.z = -0.22;
  bladeGroup.add(topGuard);

  // Structural rear reinforcement box ribs behind moldboard
  for (const rz of [-1.32, -0.56, 0.56, 1.32]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.80, 0.075), mats.darkChassis);
    rib.position.set(-0.15, -0.02, rz);
    bladeGroup.add(rib);
  }
  const backBar = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.18, b.centerWidth * 0.96), mats.darkChassis);
  backBar.position.set(-0.22, 0.04, 0);
  bladeGroup.add(backBar);

  // Sculpted 3D Curling Snow Wave / Snow Roll pushed in front of the 12-Way Blade!
  const snowWaveGroup = new THREE.Group();
  snowWaveGroup.position.set(0.36, -b.height * 0.5 + 0.11, 0);
  const snowRollMesh = new THREE.Mesh(createSculptedSnowWaveGeometry(b.centerWidth * 1.18), mats.snowWave);
  snowRollMesh.castShadow = true;
  snowRollMesh.receiveShadow = true;
  snowWaveGroup.add(snowRollMesh);
  bladeGroup.add(snowWaveGroup);

  // 4. Left & Right Hydraulic Foldable Wings (Klappohren, 0.90 m each -> 5.30 m total!)
  const wingGeo = createCurvedMoldboardGeometry(b.wingWidth, b.height * 0.96);
  const wings = [];
  for (const side of [-1, 1]) {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(0, 0, side * b.wingHingeZ);

    // Heavy forged hinge pin
    const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.050, b.height * 0.88, 12), mats.sprocketYellow);
    wingPivot.add(hingePin);

    const wingMesh = new THREE.Mesh(wingGeo, mats.bladeSteel);
    wingMesh.position.z = side * (b.wingWidth * 0.5);
    wingMesh.castShadow = true;
    wingMesh.receiveShadow = true;
    wingPivot.add(wingMesh);

    const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, b.wingWidth), mats.cuttingEdge);
    wingEdge.position.set(0.23, -b.height * 0.48 + 0.04, side * (b.wingWidth * 0.5));
    wingPivot.add(wingEdge);

    // Matching open snow-guard extension on each wing
    const wingGuard = buildOpenSnowGuardMesh(b.wingWidth * 0.92, 0.22, mats.darkChassis);
    wingGuard.position.set(0.20, b.height * 0.48 + 0.10, side * (b.wingWidth * 0.5));
    wingGuard.rotation.z = -0.22;
    wingPivot.add(wingGuard);

    // Beveled crimson side end-plate with lower wear shoe
    const endPlate = new THREE.Mesh(new THREE.BoxGeometry(0.44, b.height * 0.88, 0.05), mats.redBody);
    endPlate.position.set(0.11, -0.02, side * b.wingWidth);
    wingPivot.add(endPlate);

    bladeGroup.add(wingPivot);
    wings.push({ side, pivot: wingPivot });
  }

  root.add(bladeGroup);

  // 5. All 8 Exact 2-Point Hydraulic Cylinders (with mirror chrome rods!)
  const cylMeshes = {
    liftLeft: createHydraulicCylinderMesh(0.058, 0.78, mats, 'blade_12way'),
    liftRight: createHydraulicCylinderMesh(0.058, 0.78, mats, 'blade_12way'),
    angleLeft: createHydraulicCylinderMesh(0.048, 0.68, mats, 'blade_12way'),
    angleRight: createHydraulicCylinderMesh(0.048, 0.68, mats, 'blade_12way'),
    tilt: createHydraulicCylinderMesh(0.042, 0.48, mats, 'blade_12way'),
    pitch: createHydraulicCylinderMesh(0.046, 0.49, mats, 'blade_12way'),
    wingLeft: createHydraulicCylinderMesh(0.042, 0.56, mats, 'blade_12way'),
    wingRight: createHydraulicCylinderMesh(0.042, 0.56, mats, 'blade_12way')
  };
  for (const cm of Object.values(cylMeshes)) root.add(cm.group);

  tagPart(root, 'blade_12way');

  let waveBlend = 0.85;
  let rollPhase = 0;

  function update(bladeKin, telemetry, dt = 0.016) {
    boomGroup.rotation.z = bladeKin.boomPitchRad;

    headGroup.position.set(bladeKin.headOrigin.x, bladeKin.headOrigin.y, bladeKin.headOrigin.z);
    headGroup.rotation.z = bladeKin.headPitchRad;

    bladeGroup.position.set(bladeKin.bladeOrigin.x, bladeKin.bladeOrigin.y, bladeKin.bladeOrigin.z);
    bladeGroup.rotation.set(bladeKin.tiltRad, bladeKin.angleRad, bladeKin.pitchRad);

    for (const w of wings) {
      w.pivot.rotation.y = w.side * bladeKin.wingRad;
    }

    for (const key of Object.keys(cylMeshes)) {
      updateHydraulicCylinderMesh(cylMeshes[key], bladeKin.cylinders[key]);
    }

    // Animate sculpted 3D snow wave/roll dynamically with blade contact & forward speed!
    const fwdSpeed = telemetry ? Math.max(0, telemetry.groundSpeedMs) : 2.5;
    const targetWave = (bladeKin.snowContact && fwdSpeed > 0.15)
      ? Math.min(1.15, 0.55 + fwdSpeed * 0.14)
      : 0.0;
    waveBlend += (targetWave - waveBlend) * Math.min(1, dt * 4.5);
    snowWaveGroup.visible = waveBlend > 0.03;
    if (snowWaveGroup.visible) {
      rollPhase += fwdSpeed * dt * 2.8;
      snowRollMesh.rotation.z = -rollPhase;
      snowWaveGroup.scale.set(0.7 + waveBlend * 0.45, 0.55 + waveBlend * 0.55, 1.0);
    }
  }

  return { root, update };
}

// ============================================================================
// 3. ALPINFLEXFRÄSE (AFF), SEGMENTED BLACK RUBBER FINISHER & SNOW-MICROSCOPE
// ============================================================================
function createCurvedTillerHoodGeometry(width, height) {
  // Sculpted arched red protective housing (not a boxy slab!)
  const shape = new THREE.Shape();
  shape.moveTo(0.34, -0.02);
  shape.lineTo(0.32, height * 0.72);
  shape.quadraticCurveTo(0.16, height, -0.04, height);
  shape.lineTo(-0.28, height * 0.88);
  shape.lineTo(-0.36, 0.06);
  shape.lineTo(-0.32, -0.02);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2
  });
  geo.translate(0, 0, -width * 0.5);
  return geo;
}

export function buildTillerAndFinisher(mats) {
  const root = new THREE.Group();
  const ti = PB_SPECS.tiller;
  const halfMainW = ti.mainWidth * 0.5;

  // 1. Heavy Rear Trailing Hitch Frame (Heckgeräteträger)
  const armGroup = new THREE.Group();
  armGroup.position.set(ti.hitchPivot.x, ti.hitchPivot.y, 0);
  for (const side of [-1, 1]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(ti.armLength + 0.06, 0.15, 0.11), mats.darkChassis);
    beam.position.set(-ti.armLength * 0.5, 0, side * ti.liftCylArmLocal.z);
    beam.castShadow = true;
    armGroup.add(beam);
  }
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 1.56), mats.darkChassis);
  crossBeam.position.set(-ti.armLength * 0.82, 0.04, 0);
  armGroup.add(crossBeam);
  // Central steering damper yoke on rear hitch
  const hitchYoke = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.28, 14), mats.planetarySteel);
  hitchYoke.position.set(-ti.armLength * 0.88, 0.16, 0);
  armGroup.add(hitchYoke);
  root.add(armGroup);

  // Twin Chrome-Rod Hydraulic Lift / Downpressure Cylinders
  const liftCylLeft = createHydraulicCylinderMesh(0.052, 0.74, mats, 'alpinflex_tiller');
  const liftCylRight = createHydraulicCylinderMesh(0.052, 0.74, mats, 'alpinflex_tiller');
  root.add(liftCylLeft.group, liftCylRight.group);

  // 2. Full-Width AlpinFlexFräse Housing (4.30 m Center + 2×1.00 m Foldable Red Wing Hoods = 6.30 m!)
  const tillerAssembly = new THREE.Group();

  // Split Center Red Tiller Hood into Left (always solid) & Right (translucent in Sinter-Microscope mode!)
  const centerHalfHoodGeo = createCurvedTillerHoodGeometry(halfMainW, ti.housingHeight);
  const hoodLeft = new THREE.Mesh(centerHalfHoodGeo, mats.tillerRed);
  hoodLeft.position.set(0.0, -0.02, -halfMainW * 0.5);
  hoodLeft.castShadow = true;
  hoodLeft.receiveShadow = true;
  tillerAssembly.add(hoodLeft);

  const hoodRight = new THREE.Mesh(centerHalfHoodGeo, mats.tillerRed);
  hoodRight.position.set(0.0, -0.02, halfMainW * 0.5);
  hoodRight.castShadow = true;
  hoodRight.receiveShadow = true;
  tillerAssembly.add(hoodRight);

  // Top reinforcement spine bar along center tiller hood
  const topSpine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, ti.mainWidth * 0.96), mats.darkChassis);
  topSpine.position.set(0.04, ti.housingHeight + 0.01, 0);
  tillerAssembly.add(topSpine);

  // Flanking Hydraulic Drive Motors integrated cleanly at the wing hinge shoulders (not protruding awkwardly!)
  for (const side of [-1, 1]) {
    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.135, 0.22, 14).rotateX(Math.PI / 2),
      mats.pumpGold
    );
    motor.position.set(0.02, 0.14, side * (halfMainW - 0.10));
    tillerAssembly.add(motor);
  }

  // Foldable Red Side Wing Hoods (1.00 m each -> full 6.30 m cohesive AlpinFlexFräse!)
  const wingHoodGeo = createCurvedTillerHoodGeometry(ti.wingWidth, ti.housingHeight * 0.92);
  const leftHoodWingPivot = new THREE.Group();
  leftHoodWingPivot.position.set(0, 0.08, -halfMainW);
  const rightHoodWingPivot = new THREE.Group();
  rightHoodWingPivot.position.set(0, 0.08, halfMainW);

  for (const [side, pivot] of [[-1, leftHoodWingPivot], [1, rightHoodWingPivot]]) {
    const hingeKnuckle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 10).rotateZ(Math.PI / 2), mats.darkChassis);
    hingeKnuckle.position.set(0.02, 0.18, 0);
    pivot.add(hingeKnuckle);

    const wHood = new THREE.Mesh(wingHoodGeo, mats.tillerRed);
    wHood.position.set(0.0, -0.10, side * (ti.wingWidth * 0.5));
    wHood.castShadow = true;
    wHood.receiveShadow = true;
    pivot.add(wHood);

    // Outer dark rubber side-curtain edge plate on wing tip
    const endSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.68, ti.housingHeight * 0.94, 0.045), mats.darkChassis);
    endSkirt.position.set(0.0, 0.10, side * ti.wingWidth);
    pivot.add(endSkirt);

    // Compact chrome wing-fold hydraulic cylinder on top of hinge
    const foldCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.44, 10).rotateX(Math.PI / 2), mats.chromeRod);
    foldCyl.position.set(0.05, 0.36, side * 0.22);
    pivot.add(foldCyl);

    tillerAssembly.add(pivot);
  }

  // High-Speed Rotating Cutter Shaft (Fräswelle) studded with Helical Hardened Steel Milling Teeth!
  const shaftGroup = new THREE.Group();
  const coreTube = new THREE.Mesh(
    new THREE.CylinderGeometry(ti.shaftRadius * 0.74, ti.shaftRadius * 0.74, ti.mainWidth * 0.98, 16).rotateX(Math.PI / 2),
    mats.darkChassis
  );
  shaftGroup.add(coreTube);

  const toothCount = 84;
  const toothGeo = new THREE.BoxGeometry(0.044, 0.145, 0.032);
  const teethInst = new THREE.InstancedMesh(toothGeo, mats.cuttingEdge, toothCount);
  const td = new THREE.Object3D();
  for (let i = 0; i < toothCount; i++) {
    const tz = -halfMainW * 0.94 + (i / (toothCount - 1)) * (ti.mainWidth * 0.94);
    const angle = i * 0.65;
    td.position.set(Math.cos(angle) * ti.shaftRadius, Math.sin(angle) * ti.shaftRadius, tz);
    td.rotation.set(0, 0, angle);
    td.updateMatrix();
    teethInst.setMatrixAt(i, td.matrix);
  }
  teethInst.instanceMatrix.needsUpdate = true;
  shaftGroup.add(teethInst);
  tillerAssembly.add(shaftGroup);
  tagPart(tillerAssembly, 'alpinflex_tiller');
  root.add(tillerAssembly);

  // 3. SEGMENTED BLACK RUBBER FINISHER (GLÄTTBRETT) FLUSH ON PISTE + FOLDABLE WINGS (6.30 m!)
  const finisherGroup = new THREE.Group();
  const segCount = ti.finisherSegments;
  const segLen = ti.finisherLength / segCount;

  const mainSegments = [];
  const leftWingPivot = new THREE.Group();
  const rightWingPivot = new THREE.Group();
  const leftWingSegments = [];
  const rightWingSegments = [];

  const createFinisherStrip = (width, isFirstSeg) => {
    const strip = new THREE.Group();
    // Heavy-duty matte black segmented vulcanized rubber mat
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(segLen * 1.04, 0.040, width),
      mats.blackFinisher
    );
    plate.castShadow = true;
    plate.receiveShadow = true;
    strip.add(plate);

    // Subtle steel clamping bar on leading segment attaching rubber mat to red tiller hood
    if (isFirstSeg) {
      const clampBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.048, width * 0.99), mats.darkChassis);
      clampBar.position.set(segLen * 0.35, 0.015, 0);
      strip.add(clampBar);
    }

    // Molded 3D corduroy-shaping black rubber ribs along underside (spaced at exact ribSpacing = 0.095 m!)
    const ribCount = Math.max(4, Math.floor(width / ti.ribSpacing));
    const ribGeo = new THREE.BoxGeometry(segLen * 1.02, 0.024, 0.036);
    const ribInst = new THREE.InstancedMesh(ribGeo, mats.blackFinisher, ribCount);
    const rd = new THREE.Object3D();
    for (let r = 0; r < ribCount; r++) {
      const rz = -width * 0.5 + (r + 0.5) * (width / ribCount);
      rd.position.set(0, -0.024, rz);
      rd.updateMatrix();
      ribInst.setMatrixAt(r, rd.matrix);
    }
    ribInst.instanceMatrix.needsUpdate = true;
    strip.add(ribInst);
    return strip;
  };

  for (let i = 0; i < segCount; i++) {
    const mSeg = createFinisherStrip(ti.mainWidth, i === 0);
    finisherGroup.add(mSeg);
    mainSegments.push(mSeg);

    const lwSeg = createFinisherStrip(ti.wingWidth, i === 0);
    lwSeg.position.z = -ti.wingWidth * 0.5;
    leftWingPivot.add(lwSeg);
    leftWingSegments.push(lwSeg);

    const rwSeg = createFinisherStrip(ti.wingWidth, i === 0);
    rwSeg.position.z = ti.wingWidth * 0.5;
    rightWingPivot.add(rwSeg);
    rightWingSegments.push(rwSeg);
  }

  leftWingPivot.position.z = -halfMainW;
  rightWingPivot.position.z = halfMainW;
  finisherGroup.add(leftWingPivot, rightWingPivot);
  tagPart(finisherGroup, 'yellow_finisher');
  root.add(finisherGroup);

  // 4. "SCHNEE-MIKROSKOP" 3D LONGITUDINAL CUTAWAY BLOCK (Tiller + Finisher + Sintering!)
  const sinterGroup = new THREE.Group();
  sinterGroup.visible = false;

  const sliceZ = 1.08;
  const snowCutMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.72,
    metalness: 0.05,
    transparent: true,
    opacity: 0.90
  });
  const snowSlab = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.44, 0.92), snowCutMat);
  snowSlab.position.set(-4.05, -0.20, sliceZ);
  sinterGroup.add(snowSlab);

  // Stage A: Coarse Ice Chunks ahead of the cutter shaft
  const chunkMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.35, metalness: 0.1 });
  const chunkCount = 26;
  const chunks = [];
  for (let i = 0; i < chunkCount; i++) {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.05 + (i % 3) * 0.016, 0), chunkMat);
    sinterGroup.add(m);
    chunks.push({ mesh: m, seed: i / chunkCount, lane: (i % 5) * 0.16 - 0.32 });
  }

  // Stage B: Warm Micro-Friction Shear Glow Zone right under the spinning milling teeth!
  const frictionGlowMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const frictionZone = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.94, 16).rotateX(Math.PI / 2), frictionGlowMat);
  frictionZone.position.set(-3.36, 0.08, sliceZ);
  sinterGroup.add(frictionZone);

  // Stage C: Animated Sintering Ice-Bridge Crystals solidifying behind the Black Finisher!
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x7dd3fc,
    emissiveIntensity: 1.85,
    roughness: 0.2
  });
  const crystalCount = 34;
  const crystals = [];
  for (let i = 0; i < crystalCount; i++) {
    const cMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), crystalMat);
    sinterGroup.add(cMesh);
    crystals.push({ mesh: cMesh, phase: i / crystalCount, lane: ((i * 7) % 5) * 0.16 - 0.32 });
  }

  tagPart(sinterGroup, 'yellow_finisher');
  root.add(sinterGroup);

  function update(tillerKin, telemetry, sinterCutawayActive, elapsed) {
    armGroup.rotation.z = tillerKin.armPitchRad;
    updateHydraulicCylinderMesh(liftCylLeft, tillerKin.cylinders.liftLeft);
    updateHydraulicCylinderMesh(liftCylRight, tillerKin.cylinders.liftRight);

    tillerAssembly.position.set(tillerKin.shaftCenter.x, tillerKin.shaftCenter.y, 0);
    tillerAssembly.rotation.z = tillerKin.housingPitchRad;

    // Spin the toothed AlpinFlexFräse cutter shaft!
    shaftGroup.rotation.z = telemetry.tillerShaftAngleRad;

    // Slice open right tiller hood in Snow-Microscope Cutaway mode so spinning teeth are 100% visible!
    hoodRight.material = sinterCutawayActive ? mats.xrayShell : mats.tillerRed;
    hoodRight.castShadow = !sinterCutawayActive;

    // Fold red side wing hoods synchronously with the black rubber finisher wings!
    leftHoodWingPivot.rotation.x = tillerKin.wingFoldRad;
    rightHoodWingPivot.rotation.x = -tillerKin.wingFoldRad;

    // Update articulated black rubber Finisher curve segments flush on snow!
    const curve = tillerKin.finisherCurve;
    for (let i = 0; i < segCount; i++) {
      const p0 = curve[i];
      const p1 = curve[i + 1];
      const mx = (p0.x + p1.x) * 0.5;
      const my = (p0.y + p1.y) * 0.5;
      const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x) + Math.PI;

      mainSegments[i].position.set(mx, my, 0);
      mainSegments[i].rotation.z = ang;

      leftWingSegments[i].position.set(mx, my, -ti.wingWidth * 0.5);
      leftWingSegments[i].rotation.z = ang;

      rightWingSegments[i].position.set(mx, my, ti.wingWidth * 0.5);
      rightWingSegments[i].rotation.z = ang;
    }

    leftWingPivot.rotation.x = tillerKin.wingFoldRad;
    rightWingPivot.rotation.x = -tillerKin.wingFoldRad;

    // Animate Snow-Microscope Cutaway
    sinterGroup.visible = sinterCutawayActive;
    if (sinterCutawayActive) {
      const flowSpeed = Math.max(0.25, Math.abs(telemetry.groundSpeedMs) * 0.45);
      frictionZone.position.set(tillerKin.shaftCenter.x, Math.max(0.05, tillerKin.shaftCenter.y - 0.14), sliceZ);
      frictionGlowMat.opacity = tillerKin.active ? (0.28 + 0.18 * Math.sin(elapsed * 14)) : 0.06;

      for (const ch of chunks) {
        const u = (ch.seed + elapsed * flowSpeed * 0.35) % 1;
        const x = -2.65 - u * 0.78;
        const y = -0.02 + Math.sin(u * 9.0 + ch.seed * 6) * 0.04;
        const sc = 1.0 - Math.pow(u, 2.2) * 0.75;
        ch.mesh.position.set(x, y, sliceZ + ch.lane);
        ch.mesh.rotation.set(elapsed * 2, u * 5, 0);
        ch.mesh.scale.setScalar(sc);
      }

      for (const cr of crystals) {
        const u = (cr.phase + elapsed * flowSpeed * 0.28) % 1;
        const x = -3.72 - u * 1.65;
        const y = -0.03 - (cr.phase * 0.16) + Math.sin(u * 4.0) * 0.015;
        const grow = 0.45 + u * 0.85;
        cr.mesh.position.set(x, y, sliceZ + cr.lane);
        cr.mesh.scale.setScalar(grow);
      }
    }
  }

  return { root, update };
}

// ============================================================================
// 4. 360° ACTIVE 4.7-t WINCH (SEILWINDE) & SLEEK CANTILEVERED BOOM + STEEL CABLE
// ============================================================================
export function buildWinch47t(mats) {
  const root = new THREE.Group();
  const w = PB_SPECS.winch;

  // Fixed slewing-ring pedestal (Drehkranz) on rear engine deck
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.66, 0.18, 24), mats.darkChassis);
  pedestal.position.set(w.turretPivot.x, w.turretPivot.y + 0.06, w.turretPivot.z);
  root.add(pedestal);
  const slewRing = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.07, 24), mats.planetarySteel);
  slewRing.position.set(w.turretPivot.x, w.turretPivot.y + 0.18, w.turretPivot.z);
  root.add(slewRing);

  // 360° Rotating Turret Assembly
  const turretGroup = new THREE.Group();
  turretGroup.position.set(w.turretPivot.x, w.turretPivot.y, w.turretPivot.z);

  // Sculpted Beveled Carmine Red Winch Capstan/Drum Housing (ExtrudeGeometry!)
  const turretShape = new THREE.Shape();
  turretShape.moveTo(-0.78, 0.18);
  turretShape.lineTo(0.42, 0.18);
  turretShape.lineTo(0.46, 0.44);
  turretShape.lineTo(0.24, 0.62);
  turretShape.lineTo(-0.62, 0.62);
  turretShape.lineTo(-0.82, 0.44);
  turretShape.closePath();
  const turretGeo = new THREE.ExtrudeGeometry(turretShape, {
    depth: 0.86,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 3
  });
  turretGeo.translate(0, 0, -0.43);
  const drumHousing = new THREE.Mesh(turretGeo, mats.redBody);
  drumHousing.castShadow = true;
  drumHousing.receiveShadow = true;
  turretGroup.add(drumHousing);

  // Visible spooled steel cable drum & flanges inside winch turret
  const cableDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.56, 20).rotateX(Math.PI / 2),
    mats.steelCable
  );
  cableDrum.position.set(-0.18, 0.42, 0);
  turretGroup.add(cableDrum);

  // Hydraulic Winch Drive Motor on starboard side
  const winchMotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.145, 0.24, 14).rotateX(Math.PI / 2),
    mats.pumpGold
  );
  winchMotor.position.set(-0.18, 0.40, 0.54);
  turretGroup.add(winchMotor);

  // Heavy twin steel pivot cheek brackets supporting the long boom arm
  for (const bz of [-0.14, 0.14]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.05), mats.darkChassis);
    cheek.position.set(w.boomPivotLocal.x, w.boomPivotLocal.y + 0.04, bz);
    turretGroup.add(cheek);
  }

  // Long, Sleek Tapered Cantilevered Winch Boom Arm (Windenarm / Ausleger) sweeping over cab roof!
  const boomGroup = new THREE.Group();
  boomGroup.position.set(w.boomPivotLocal.x, w.boomPivotLocal.y, 0);

  const boomShape = new THREE.Shape();
  boomShape.moveTo(-0.08, -0.10);
  boomShape.lineTo(w.boomLength, -0.055);
  boomShape.lineTo(w.boomLength, 0.055);
  boomShape.lineTo(-0.08, 0.11);
  boomShape.closePath();
  const boomGeo = new THREE.ExtrudeGeometry(boomShape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2
  });
  boomGeo.translate(0, 0, -0.075);
  const boomTube = new THREE.Mesh(boomGeo, mats.winchSteel);
  boomTube.castShadow = true;
  boomGroup.add(boomTube);

  // Cable guide rollers along top of boom arm
  for (const gx of [0.85, 1.85, 2.55]) {
    const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.12, 10).rotateX(Math.PI / 2), mats.aluminumGrouser);
    guide.position.set(gx, 0.09, 0);
    boomGroup.add(guide);
  }

  // High-visibility safety stripe near boom tip
  const boomStripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.125, 0.185), mats.sprocketYellow);
  boomStripe.position.set(w.boomLength - 0.44, 0, 0);
  boomGroup.add(boomStripe);

  // Detailed Swivel Fairlead Pulley Head (Umlenkrolle) with side cheek plates & grooved sheave!
  for (const cz of [-0.075, 0.075]) {
    const pCheek = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.025), mats.darkChassis);
    pCheek.position.set(w.boomLength + 0.02, 0, cz);
    boomGroup.add(pCheek);
  }
  const fairleadSheave = new THREE.Mesh(
    new THREE.TorusGeometry(0.135, 0.034, 10, 22),
    mats.sprocketYellow
  );
  fairleadSheave.position.set(w.boomLength + 0.02, 0, 0);
  boomGroup.add(fairleadSheave);
  const sheavePin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.22, 10).rotateX(Math.PI / 2),
    mats.chromeRod
  );
  sheavePin.position.set(w.boomLength + 0.02, 0, 0);
  boomGroup.add(sheavePin);

  turretGroup.add(boomGroup);
  root.add(turretGroup);

  // Exact 2-Point Boom Elevation Hydraulic Cylinder (mirror chrome rod!)
  const boomCyl = createHydraulicCylinderMesh(0.044, 1.08, mats, 'winch_47t');
  root.add(boomCyl.group);

  // Taut Catenary Steel Winch Cable running uphill to visible anchor pylon
  const cableSegCount = w.cableSamples;
  const cableSegGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.0, 8);
  const cableInst = new THREE.InstancedMesh(cableSegGeo, mats.steelCable, cableSegCount);
  cableInst.castShadow = false;
  root.add(cableInst);

  tagPart(root, 'winch_47t');

  const _c0 = new THREE.Vector3();
  const _c1 = new THREE.Vector3();
  const _cDir = new THREE.Vector3();
  const _cMid = new THREE.Vector3();
  const _cQuat = new THREE.Quaternion();
  const _cScale = new THREE.Vector3();
  const _cMat = new THREE.Matrix4();

  function update(winchKin, telemetry) {
    turretGroup.rotation.y = winchKin.turretYawRad;
    boomGroup.rotation.z = winchKin.boomElevRad;
    updateHydraulicCylinderMesh(boomCyl, winchKin.boomCylinder);

    if (winchKin.engaged) {
      cableDrum.rotation.z = telemetry.snowScrollM * 2.5;
    }

    cableInst.visible = winchKin.engaged;
    if (winchKin.engaged) {
      const pts = winchKin.cablePoints;
      for (let i = 0; i < cableSegCount; i++) {
        _c0.set(pts[i].x, pts[i].y, pts[i].z);
        _c1.set(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
        _cDir.subVectors(_c1, _c0);
        const len = _cDir.length();
        if (len > 1e-5) {
          _cDir.multiplyScalar(1 / len);
          _cMid.addVectors(_c0, _c1).multiplyScalar(0.5);
          _cQuat.setFromUnitVectors(UP_Y, _cDir);
          _cScale.set(1, len * 1.02, 1);
          _cMat.compose(_cMid, _cQuat, _cScale);
          cableInst.setMatrixAt(i, _cMat);
        }
      }
      cableInst.instanceMatrix.needsUpdate = true;
    }
  }

  return { root, update };
}

// ============================================================================
// 5. 3D FORCE VECTOR OVERLAY ARROWS (FG, FH, FN, FW, FT, FB)
// ============================================================================
function createGlowingVectorArrow(colorHex) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 1.45,
    roughness: 0.25
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 10), mat);
  shaft.position.y = 0.5;
  group.add(shaft);

  const head = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.38, 12), mat);
  head.position.y = 1.0;
  group.add(head);

  return { group, shaft, head };
}

function setArrowVector(arrow, origin, dir, lengthM) {
  if (lengthM < 0.12) {
    arrow.group.visible = false;
    return;
  }
  arrow.group.visible = true;
  arrow.group.position.copy(origin);
  _vDir.copy(dir).normalize();
  arrow.group.quaternion.setFromUnitVectors(UP_Y, _vDir);
  const shaftLen = Math.max(0.12, lengthM - 0.34);
  arrow.shaft.scale.set(1, shaftLen, 1);
  arrow.shaft.position.y = shaftLen * 0.5;
  arrow.head.position.y = shaftLen + 0.17;
}

export function buildForceVectors() {
  const root = new THREE.Group();
  root.visible = false;

  const arrows = {
    fg: createGlowingVectorArrow(0x94a3b8), // Weight F_G (vertical down)
    fh: createGlowingVectorArrow(0xef4444), // Downhill force F_H (red along -X)
    fn: createGlowingVectorArrow(0x38bdf8), // Normal force F_N (cyan along -Y)
    fw: createGlowingVectorArrow(0xfacc15), // Winch pull F_W (bright gold along cable!)
    ft: createGlowingVectorArrow(0x22c55e), // Track thrust F_T (emerald green along +X)
    fb: createGlowingVectorArrow(0xc084fc)  // Blade resistance F_B (violet along -X at blade)
  };
  for (const a of Object.values(arrows)) root.add(a.group);

  // Anchor coordinates updated live for 2D/3D floating vector badge labels
  const labelAnchors = {
    fg: new THREE.Vector3(),
    fh: new THREE.Vector3(),
    fn: new THREE.Vector3(),
    fw: new THREE.Vector3(),
    ft: new THREE.Vector3(),
    fb: new THREE.Vector3()
  };

  const com = new THREE.Vector3(-0.15, 1.45, 0);
  const dirTmp = new THREE.Vector3();
  const origTmp = new THREE.Vector3();

  function update(visible, telemetry, winchKin, bladeKin) {
    root.visible = visible;
    if (!visible) return;

    const kNToMeters = 0.032; // 100 kN -> 3.2 m arrow length
    const aRad = telemetry.slopeRad;

    // F_G: True vertical downward in world space -> inside slopeRoot (pitched +aRad around Z): (-sin a, -cos a, 0)
    const fgLen = telemetry.weightKN * kNToMeters;
    dirTmp.set(-Math.sin(aRad), -Math.cos(aRad), 0);
    setArrowVector(arrows.fg, com, dirTmp, fgLen);
    labelAnchors.fg.copy(com).addScaledVector(dirTmp, fgLen + 0.35);

    // F_H: Downhill component along -X
    const fhLen = telemetry.downhillKN * kNToMeters;
    origTmp.set(-0.25, 1.50, 1.85);
    dirTmp.set(-1, 0, 0);
    setArrowVector(arrows.fh, origTmp, dirTmp, fhLen);
    labelAnchors.fh.copy(origTmp).addScaledVector(dirTmp, fhLen + 0.32);

    // F_N: Normal component perpendicular into snow (-Y)
    const fnLen = telemetry.normalKN * kNToMeters;
    origTmp.set(-0.15, 1.38, 1.85);
    dirTmp.set(0, -1, 0);
    setArrowVector(arrows.fn, origTmp, dirTmp, fnLen);
    labelAnchors.fn.copy(origTmp).addScaledVector(dirTmp, fnLen + 0.30);

    // F_W: Active Winch Pull along taut steel cable from boomTip!
    const fwLen = telemetry.winchForceKN * (kNToMeters * 1.65);
    origTmp.set(winchKin.boomTip.x, winchKin.boomTip.y, winchKin.boomTip.z);
    dirTmp.set(winchKin.cableDir.x, winchKin.cableDir.y, winchKin.cableDir.z);
    setArrowVector(arrows.fw, origTmp, dirTmp, fwLen);
    labelAnchors.fw.copy(origTmp).addScaledVector(dirTmp, fwLen + 0.38);

    // F_T: Track Tractive Thrust along +X at track contact height
    const ftLen = Math.abs(telemetry.trackThrustKN) * (kNToMeters * 1.25);
    origTmp.set(0.25, 0.38, 2.28);
    dirTmp.set(telemetry.trackThrustKN >= 0 ? 1 : -1, 0, 0);
    setArrowVector(arrows.ft, origTmp, dirTmp, ftLen);
    labelAnchors.ft.copy(origTmp).addScaledVector(dirTmp, ftLen + 0.35);

    // F_B: Blade Snow Resistance along -X right at the 12-way blade
    const fbLen = telemetry.bladeResistanceKN * (kNToMeters * 2.2);
    origTmp.set(bladeKin.cuttingEdgeCenter.x + 0.2, Math.max(0.55, bladeKin.cuttingEdgeCenter.y + 0.45), 1.4);
    dirTmp.set(-1, 0, 0);
    setArrowVector(arrows.fb, origTmp, dirTmp, fbLen);
    labelAnchors.fb.copy(origTmp).addScaledVector(dirTmp, fbLen + 0.32);
  }

  return { root, labelAnchors, update };
}
