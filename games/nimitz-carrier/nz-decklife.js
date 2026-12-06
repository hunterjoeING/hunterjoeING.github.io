// USS Nimitz (CVN-68) – Illuminated Hangar Deck, Animated Starboard Aircraft Elevator 2,
// US Navy "Rainbow Shirts" Deck Crew (InstancedMesh + Articulated Cat 1 Shooter) &
// Procedural SH-60 Seahawk "Plane Guard" Helicopter (+ Parked Deck Seahawk).

import * as THREE from 'three';
import { DEG2RAD, NIMITZ_SPECS } from './nz-data.js';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

const EL_DIMS = NIMITZ_SPECS.elevatorDims;
const HANGAR_FLOOR_Y = EL_DIMS.hangarFloorY; // 11.2
const DECK_Y = NIMITZ_SPECS.hull.deckY; // 20.0
const BASE_SWEEP_DEG = 20;

// Starboard Mid Elevator 2 (x = 2.0, inner edge z = 35.65, center z = 46.85)
const ELEV2_SPEC = NIMITZ_SPECS.elevators.find((e) => e.id === 'elev2') || {
  id: 'elev2',
  x: 2.0,
  z: 35.65,
  side: 1
};

// Static F-14 spots parked along port side of the 3-Bay Hangar Deck (100% clear of z=0 centerline & Elev 1/2 rollout lanes!)
const HANGAR_F14_SPOTS = [
  { x: 46.0, z: -10.2, rotY: -0.25 }, // Bay 1 (Forward Port)
  { x: -24.0, z: -9.8, rotY: 0.22 },  // Bay 2 (Mid Port)
  { x: -78.0, z: -5.2, rotY: -0.20 }  // Bay 3 (Aft)
];

// ===========================================================================
// PROCEDURAL CANVAS TEXTURES (Hangar Floor, Rotor Blur Disc, Downwash Ring)
// ===========================================================================
function createHangarFloorTexture() {
  const w = 1024;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Warm-lit industrial hangar epoxy gray
  ctx.fillStyle = '#535b66';
  ctx.fillRect(0, 0, w, h);

  // Subtle floor grid seams
  ctx.strokeStyle = 'rgba(28, 34, 42, 0.35)';
  ctx.lineWidth = 2;
  for (let gx = 0; gx < w; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Warm overhead halogen/LED pools along centerline
  for (const lx of [150, 380, 620, 860]) {
    const g = ctx.createRadialGradient(lx, h * 0.5, 12, lx, h * 0.5, 130);
    g.addColorStop(0, 'rgba(255, 224, 168, 0.32)');
    g.addColorStop(0.6, 'rgba(255, 206, 130, 0.12)');
    g.addColorStop(1, 'rgba(255, 206, 130, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(lx - 140, 0, 280, h);
  }

  // Yellow safety perimeter & taxiway lines
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 5;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.setLineDash([20, 14]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(24, h * 0.5);
  ctx.lineTo(w - 24, h * 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Bay divider hazard stripes (corresponding to Bay 1 / Bay 2 / Bay 3)
  for (const bx of [320, 665]) {
    ctx.fillStyle = 'rgba(234, 179, 8, 0.72)';
    ctx.fillRect(bx - 5, 16, 10, h - 32);
  }

  // Crisp Bay labels
  ctx.font = '800 30px "Outfit", sans-serif';
  ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BAY 3', 165, 42);
  ctx.fillText('BAY 2 · ELEV 2', 492, 42);
  ctx.fillText('BAY 1', 840, 42);

  return canvasToSafeDataTexture(THREE, c, {
    colorSpace: THREE.SRGBColorSpace,
    anisotropy: 4
  });
}

function createRotorBlurTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Subtle translucent sweep disc
  const discGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 122);
  discGrad.addColorStop(0, 'rgba(30, 36, 44, 0.30)');
  discGrad.addColorStop(0.75, 'rgba(38, 46, 56, 0.24)');
  discGrad.addColorStop(0.92, 'rgba(250, 204, 21, 0.30)'); // Yellow rotor tip stripe!
  discGrad.addColorStop(0.97, 'rgba(30, 36, 44, 0.18)');
  discGrad.addColorStop(1, 'rgba(30, 36, 44, 0)');
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 122, 0, Math.PI * 2);
  ctx.fill();

  // 4 motion-blurred blade wedges
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const g = ctx.createLinearGradient(0, -18, 0, 18);
    g.addColorStop(0, 'rgba(22, 26, 32, 0)');
    g.addColorStop(0.5, 'rgba(22, 26, 32, 0.38)');
    g.addColorStop(1, 'rgba(22, 26, 32, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(120, -18);
    ctx.lineTo(120, 18);
    ctx.lineTo(10, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  return canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
}

function createDownwashSprayTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Soft concentric white sea-spray ring
  const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 120);
  g.addColorStop(0, 'rgba(220, 240, 255, 0.08)');
  g.addColorStop(0.38, 'rgba(240, 248, 255, 0.34)');
  g.addColorStop(0.62, 'rgba(248, 252, 255, 0.44)');
  g.addColorStop(0.82, 'rgba(225, 242, 255, 0.18)');
  g.addColorStop(1, 'rgba(225, 242, 255, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  // Organic foam wisps around the ring
  for (let i = 0; i < 42; i++) {
    const ang = (i / 42) * Math.PI * 2 + Math.random() * 0.18;
    const rad = 52 + Math.random() * 44;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    const r = 8 + Math.random() * 14;
    const fg = ctx.createRadialGradient(px, py, 1, px, py, r);
    fg.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
    fg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
}

// ===========================================================================
// 1. HANGAR MAINTENANCE TROLLEY HELPER
// ===========================================================================
function buildHangarTrolley(matYellow, matRed, matDark) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 1.35), matYellow);
  base.position.y = 0.55;
  g.add(base);

  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.5, 8), matRed);
  tank.rotation.z = Math.PI / 2;
  tank.position.set(0.1, 0.98, 0.22);
  g.add(tank);

  const box = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 0.72), matDark);
  box.position.set(-0.6, 1.05, -0.18);
  g.add(box);

  for (const wx of [-0.85, 0.85]) {
    for (const wz of [-0.62, 0.62]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 8), matDark);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.24, wz);
      g.add(w);
    }
  }
  return g;
}

// ===========================================================================
// 2. PROCEDURAL SH-60 SEAHAWK HELICOPTER (1:1 Scale, ~19.7 m)
// ===========================================================================
function buildSeahawkHelicopter(mats, rotorBlurTex, { spinning = true } = {}) {
  const root = new THREE.Group();

  // Main Fuselage Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.25, 2.35), mats.navyGray);
  cabin.position.set(0.2, 2.15, 0);
  cabin.castShadow = true;
  cabin.receiveShadow = true;
  root.add(cabin);

  // Tapered Nose Cone + Cockpit Cowling
  const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 1.25, 2.8, 10), mats.navyGray);
  nose.rotation.z = -Math.PI / 2;
  nose.scale.set(1, 1, 0.95);
  nose.position.set(4.85, 1.75, 0);
  nose.castShadow = true;
  root.add(nose);

  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mats.darkGray);
  noseTip.position.set(6.2, 1.62, 0);
  root.add(noseTip);

  // Dark Tinted Wrap-Around Cockpit Glass
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.05, 2.18), mats.cockpitGlass);
  windshield.position.set(3.55, 2.48, 0);
  windshield.rotation.z = -0.36;
  root.add(windshield);

  // Twin-Engine Top Doghouse Cowling + Exhausts
  const doghouse = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.92, 1.65), mats.navyMid);
  doghouse.position.set(0.35, 3.62, 0);
  doghouse.castShadow = true;
  root.add(doghouse);

  for (const side of [-0.95, 0.95]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.9, 8), mats.darkGray);
    exhaust.rotation.z = Math.PI / 2;
    exhaust.position.set(-1.3, 3.55, side);
    root.add(exhaust);

    // Side cabin windows
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 0.08), mats.cockpitGlass);
    sideWin.position.set(0.6, 2.38, side * 1.25);
    root.add(sideWin);
  }

  // Ventral Radar Dome & Chin FLIR Turret
  const radome = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.72, 0.42, 12), mats.navyMid);
  radome.position.set(2.3, 0.95, 0);
  root.add(radome);

  const flir = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), mats.darkGray);
  flir.position.set(5.3, 1.05, 0);
  root.add(flir);

  // Starboard Rescue Hoist Boom
  const hoist = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.95), mats.yellow);
  hoist.position.set(1.2, 3.25, 1.35);
  root.add(hoist);

  // Tapered Tail Boom
  const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.95, 7.6, 10), mats.navyGray);
  tailBoom.rotation.z = Math.PI / 2;
  tailBoom.position.set(-6.6, 2.35, 0);
  tailBoom.castShadow = true;
  root.add(tailBoom);

  // Swept Vertical Tail Fin (Pylon)
  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 3.05, 0.34), mats.navyGray);
  tailFin.position.set(-10.55, 3.45, 0);
  tailFin.rotation.z = 0.28;
  tailFin.castShadow = true;
  root.add(tailFin);

  // Low Horizontal Stabilator (Starboard side characteristic of SH-60)
  const stab = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.16, 3.6), mats.navyMid);
  stab.position.set(-10.3, 2.05, 0.65);
  root.add(stab);

  // Landing Gear (2 Main Struts + Wheels + Aft Tailwheel)
  for (const side of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.15, 0.22), mats.darkGray);
    strut.position.set(1.4, 0.92, side * 1.38);
    strut.rotation.x = side * 0.24;
    root.add(strut);

    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 10), mats.tire);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(1.4, 0.42, side * 1.56);
    root.add(wheel);
  }
  const tailWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 8), mats.tire);
  tailWheel.rotation.x = Math.PI / 2;
  tailWheel.position.set(-8.6, 0.38, 0);
  root.add(tailWheel);

  // 4-Blade Main Rotor Assembly
  const mainRotor = new THREE.Group();
  mainRotor.position.set(0.8, 4.35, 0);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.72, 10), mats.darkGray);
  mast.position.y = -0.22;
  mainRotor.add(mast);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.22, 10), mats.darkGray);
  mainRotor.add(hub);

  const bladeGeo = new THREE.BoxGeometry(7.8, 0.06, 0.46);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i * Math.PI) / 2;
    const blade = new THREE.Mesh(bladeGeo, mats.blade);
    blade.position.x = 4.1;
    arm.add(blade);
    mainRotor.add(arm);
  }

  // Semi-transparent Main Rotor Blur Disc (only when flying/spinning)
  if (spinning) {
    const blurMat = new THREE.MeshBasicMaterial({
      map: rotorBlurTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const blurDisc = new THREE.Mesh(new THREE.CircleGeometry(8.15, 28), blurMat);
    blurDisc.rotation.x = -Math.PI / 2;
    blurDisc.position.y = 0.04;
    mainRotor.add(blurDisc);
  }
  root.add(mainRotor);

  // Canted 4-Blade Tail Rotor (Port side of tail fin)
  const tailRotor = new THREE.Group();
  tailRotor.position.set(-10.85, 4.45, -0.42);
  tailRotor.rotation.x = 0.28; // Characteristic SH-60 20° cant!
  const tBladeGeo = new THREE.BoxGeometry(2.9, 0.2, 0.05);
  for (let i = 0; i < 2; i++) {
    const tb = new THREE.Mesh(tBladeGeo, mats.blade);
    tb.rotation.z = (i * Math.PI) / 2;
    tailRotor.add(tb);
  }
  if (spinning) {
    const tBlur = new THREE.Mesh(
      new THREE.CircleGeometry(1.5, 16),
      new THREE.MeshBasicMaterial({
        map: rotorBlurTex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    tailRotor.add(tBlur);
  }
  root.add(tailRotor);

  // Navigation Lights (Red Port, Green Starboard, Flashing Red Tail Beacon)
  const navPort = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mats.navRed);
  navPort.position.set(1.9, 1.55, -1.35);
  const navStbd = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mats.navGreen);
  navStbd.position.set(1.9, 1.55, 1.35);
  const beaconMat = mats.navRed.clone();
  const tailBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), beaconMat);
  tailBeacon.position.set(-10.8, 5.05, 0);
  root.add(navPort, navStbd, tailBeacon);

  return { group: root, mainRotor, tailRotor, beaconMat };
}

// ===========================================================================
// 3. ARTICULATED CATAPULT OFFICER ("SHOOTER") – 5-PHASE TOP GUN CHOREOGRAPHY
//    Yellow jersey + life vest, green cranial helmet with red stripes,
//    knee-articulated deep one-knee lunge, deck tap & forward bow point!
// ===========================================================================
function buildCatapultShooter(mats) {
  const root = new THREE.Group();
  // Standing beside Catapult 1 forward of F-14 cockpit (z = 19.8 -> clear of 20° starboard wingtip at z = 19.0!)
  root.position.set(64.5, DECK_Y, 19.8);

  const matGreenHelmet = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.42, metalness: 0.12 });
  const matRedStripe = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.1 });
  const matVest = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.5, metalness: 0.08 });
  const matBoots = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.88 });

  const pelvis = new THREE.Group();
  pelvis.position.y = 0.94;
  root.add(pelvis);

  // Articulated Legs with Hip + Knee Pivots (enables genuine one-knee Ausfallschritt!)
  function makeLeg(zOffset) {
    const hip = new THREE.Group();
    hip.position.set(0, 0, zOffset);
    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.22), mats.pants);
    thigh.position.y = -0.24;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.46;
    const shin = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.46, 0.19), mats.pants);
    shin.position.y = -0.23;
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.20), matBoots);
    boot.position.set(0.04, -0.44, 0);
    knee.add(shin, boot);
    hip.add(knee);
    return { hip, knee };
  }

  const leftLeg = makeLeg(-0.15);
  const rightLeg = makeLeg(0.15);
  pelvis.add(leftLeg.hip, rightLeg.hip);

  // Upper Body Pivot (torso + float coat/life vest + head + green helmet with red stripes)
  const upperBody = new THREE.Group();
  pelvis.add(upperBody);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.68, 0.48), mats.yellowJersey);
  torso.position.y = 0.34;
  torso.castShadow = true;
  upperBody.add(torso);

  // Yellow float coat / life vest (Schwimmweste) + dark harness straps
  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.52), matVest);
  vest.position.y = 0.36;
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 0.54), mats.darkGray);
  strap.position.y = 0.24;
  upperBody.add(vest, strap);

  // Head Pivot (looks toward cockpit during salute, then forward toward bow!)
  const headPivot = new THREE.Group();
  headPivot.position.y = 0.72;
  upperBody.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), mats.skin);
  head.position.y = 0.14;
  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.64),
    matGreenHelmet
  );
  helmet.position.y = 0.17;
  // Iconic twin red stripes on green cranial helmet
  for (const sz of [-0.075, 0.075]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.045), matRedStripe);
    stripe.position.set(0, 0.28, sz);
    headPivot.add(stripe);
  }
  const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.24), mats.darkGray);
  goggles.position.set(0.16, 0.16, 0);
  const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 8), mats.darkGray);
  earL.rotation.x = Math.PI / 2;
  earL.position.set(0, 0.14, -0.21);
  const earR = earL.clone();
  earR.position.z = 0.21;
  headPivot.add(head, helmet, goggles, earL, earR);

  // Articulated Arms (Shoulder + Elbow + Glove)
  function makeArm(zOffset) {
    const shoulder = new THREE.Group();
    shoulder.position.set(0, 0.58, zOffset);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.34, 0.15), mats.yellowJersey);
    upper.position.y = -0.17;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.34;
    const fore = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.32, 0.13), mats.yellowJersey);
    fore.position.y = -0.16;
    const glove = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), matBoots);
    glove.position.y = -0.34;
    elbow.add(fore, glove);
    shoulder.add(elbow);
    return { shoulder, elbow };
  }

  const rightArm = makeArm(0.32);
  const leftArm = makeArm(-0.32);
  upperBody.add(rightArm.shoulder, leftArm.shoulder);

  let lungeBlend = 0;

  function update(dt, elapsed, machinery) {
    const phase = machinery?.shooterPhase || 'idle';
    const phaseT = machinery?.shooterPhaseT || 0;

    // Target lunge state: deep one-knee Ausfallschritt on 'launch_pose' & 'fire'
    const wantLunge = (phase === 'launch_pose' || phase === 'fire') ? 1.0 : 0.0;
    const blendRate = phase === 'launch_pose' ? 11.0 : (phase === 'recover' ? 4.5 : 7.0);
    lungeBlend += (wantLunge - lungeBlend) * Math.min(1, dt * blendRate);

    // 1. Lower pelvis into deep one-knee lunge (front right foot planted, rear left knee dropped to deck!)
    pelvis.position.y = 0.94 - lungeBlend * 0.44;
    // Right leg forward (positive Z rotation swings thigh forward along +X)
    rightLeg.hip.rotation.z = lungeBlend * 1.12;
    rightLeg.knee.rotation.z = -lungeBlend * 1.15;
    // Left leg back, knee dropped low toward deck
    leftLeg.hip.rotation.z = -lungeBlend * 0.85;
    leftLeg.knee.rotation.z = -lungeBlend * 1.28;

    // Lean torso forward in lunge
    upperBody.rotation.z = -lungeBlend * 0.38;

    if (phase === 'launch_pose' || phase === 'fire') {
      // Face squarely down Catapult 1 toward bow (+X)
      root.rotation.y += (0.0 - root.rotation.y) * Math.min(1, dt * 10);
      headPivot.rotation.y = 0;

      // Iconic Top Gun Pose:
      // Right arm shoots straight forward horizontally along +X bow direction!
      rightArm.shoulder.rotation.set(0, 0, 1.57 + lungeBlend * 0.35);
      rightArm.elbow.rotation.set(0, 0, 0.04);

      // Left hand briefly taps the flight deck during launch_pose (phaseT < 0.6), then braces!
      const deckTap = phase === 'launch_pose' ? Math.sin(Math.min(1, phaseT * 1.5) * Math.PI) : 0;
      leftArm.shoulder.rotation.set(0.18 * lungeBlend, 0, -0.35 - deckTap * 0.42);
      leftArm.elbow.rotation.set(0, 0, 0.25);
    } else if (phase === 'salute') {
      // Turn toward F-14 cockpit (-Z / slightly aft) & snap crisp US Navy salute to helmet brim!
      root.rotation.y += (1.15 - root.rotation.y) * Math.min(1, dt * 8);
      headPivot.rotation.y = 0.15;
      rightArm.shoulder.rotation.set(-0.35, 0, 1.48);
      rightArm.elbow.rotation.set(-1.72, 0, 0.35);
      leftArm.shoulder.rotation.set(0, 0, -0.15);
      leftArm.elbow.rotation.set(0, 0, 0.12);
    } else if (phase === 'runup') {
      // Standing laterally forward of F-14, fast circular arm motion overhead ("Run-up" / Turn-up!)
      root.rotation.y += (0.95 - root.rotation.y) * Math.min(1, dt * 8);
      headPivot.rotation.y = 0.12;
      const spin = elapsed * 12.5;
      rightArm.shoulder.rotation.set(Math.cos(spin) * 0.45, 0, 2.72 + Math.sin(spin) * 0.28);
      rightArm.elbow.rotation.set(0.32, 0, 0.28 + Math.sin(spin) * 0.2);
      leftArm.shoulder.rotation.set(0.1, 0, -0.25);
      leftArm.elbow.rotation.set(0, 0, 0.45);
    } else if (phase === 'hookup') {
      // Guiding F-14 nose gear onto shuttle / signaling tension
      root.rotation.y += (1.05 - root.rotation.y) * Math.min(1, dt * 7);
      headPivot.rotation.y = 0;
      const wave = Math.sin(elapsed * 6.5) * 0.32;
      rightArm.shoulder.rotation.set(0, 0, 2.0 + wave);
      rightArm.elbow.rotation.set(0, 0, 0.55);
      leftArm.shoulder.rotation.set(0, 0, 2.0 - wave);
      leftArm.elbow.rotation.set(0, 0, 0.55);
    } else {
      // Standby / Recover posture
      root.rotation.y += (0.55 - root.rotation.y) * Math.min(1, dt * 5);
      headPivot.rotation.y = Math.sin(elapsed * 0.9) * 0.18;
      rightArm.shoulder.rotation.set(0, 0, 0.16 + Math.sin(elapsed * 1.8) * 0.06);
      rightArm.elbow.rotation.set(0, 0, 0.12);
      leftArm.shoulder.rotation.set(0, 0, -0.14);
      leftArm.elbow.rotation.set(0, 0, 0.12);
    }
  }

  return { group: root, update };
}

// ===========================================================================
// 4. INSTANCED "RAINBOW SHIRTS" DECK CREW (25 Lively Figures in 6 Draw Calls!)
//    Safety-verified outside all No-Go Zones:
//      - Cat 1 wingspan corridor (x in [38, 160], z in [-1.5, +19.5])
//      - Cat 1 JBD hot exhaust cone (x in [22, 42], z in [2.0, 16.5])
//      - Cat 2/3/4 tracks, 9° angled landing deck, and Elevator 1–4 pads
// ===========================================================================
const CREW_SPECS = [
  // Yellow – Plane Directors (Einwinker waving both arms ahead of parked/taxiing jets)
  { x: 14.0,  z: 15.5, rotY: 2.35, role: 'yellow', anim: 'marshal_recovery' },
  { x: 48.0,  z: 24.8, rotY: 0.55, role: 'yellow', anim: 'marshal' },
  { x: -50.0, z: 23.0, rotY: 1.55, role: 'yellow', anim: 'marshal' },
  { x: -99.0, z: 22.8, rotY: 1.10, role: 'yellow', anim: 'marshal' },

  // Green – Catapult & Arresting Gear Crew (outside Cat 1 wingtip z>=20.4 & Cat 2 port wingtip; crouch & cover ears on AB!)
  { x: 52.0,  z: 20.6, rotY: 1.55, role: 'green', anim: 'cat_crew' },
  { x: 74.5,  z: 20.6, rotY: 1.60, role: 'green', anim: 'cat_crew' },
  { x: 64.0,  z: -18.2, rotY: -1.45, role: 'green', anim: 'cat_crew' },
  { x: 96.0,  z: 20.8, rotY: 1.65, role: 'green', anim: 'cat_crew' },
  { x: -86.0, z: 17.8, rotY: 1.80, role: 'green', anim: 'idle' },
  { x: -102.0, z: 19.0, rotY: 1.90, role: 'green', anim: 'idle' },
  { x: -85.0, z: -26.8, rotY: -1.30, role: 'green', anim: 'idle' },

  // Red – Ordnance & Crash/Firefighting Crew (conversing pairs near Island & Tilly Crane)
  { x: -11.8, z: 23.8, rotY: 2.85, role: 'red', anim: 'talk' },
  { x: -13.5, z: 23.8, rotY: -0.25, role: 'red', anim: 'talk' },
  { x: -29.0, z: 23.6, rotY: 2.00, role: 'red', anim: 'idle' },
  { x: -52.0, z: 24.4, rotY: 1.40, role: 'red', anim: 'idle' },

  // Purple ("Grapes") – Aviation Fuel Crew along starboard deck edge manifolds (clear of flush elevator wells)
  { x: 17.5,  z: 31.4, rotY: 0.15, role: 'purple', anim: 'talk' },
  { x: 19.3,  z: 31.4, rotY: 3.05, role: 'purple', anim: 'talk' },
  { x: -69.0, z: 31.8, rotY: 1.80, role: 'purple', anim: 'idle' },
  { x: -71.2, z: 31.8, rotY: 1.50, role: 'purple', anim: 'idle' },

  // Blue & White – Patrolling Deck Handlers & Safety Observers on collision-free walkways (inboard of elevator notches)
  { x: 0.0,   z: 17.8, rotY: 0.0,  role: 'blue',   anim: 'patrol', ax: -14.0, az: 17.8, bx: 14.0,  bz: 17.8, speed: 1.05 },
  { x: -38.0, z: 25.0, rotY: 0.0,  role: 'white',  anim: 'patrol', ax: -55.0, az: 25.0, bx: -22.0, bz: 25.0, speed: 0.92 },
  { x: 56.0,  z: 24.0, rotY: 0.0,  role: 'blue',   anim: 'patrol', ax: 49.0,  az: 24.0, bx: 72.0,  bz: 24.0, speed: 0.88 },

  // White – Safety & LSO Observers (aft-port LSO Platform + Cat 1 Safety outside wingtip!)
  { x: -151.5, z: -22.2, rotY: -2.95, role: 'white', anim: 'lso' },
  { x: -154.5, z: -21.8, rotY: -2.95, role: 'white', anim: 'lso' },
  { x: 48.0,   z: 21.0,  rotY: 1.25,  role: 'white', anim: 'idle' }
];

const ROLE_COLORS = {
  yellow: new THREE.Color(0xfacc15),
  green: new THREE.Color(0x22c55e),
  red: new THREE.Color(0xef4444),
  purple: new THREE.Color(0xa855f7),
  blue: new THREE.Color(0x3b82f6),
  white: new THREE.Color(0xf8fafc)
};

function buildInstancedDeckCrew() {
  const group = new THREE.Group();
  group.name = 'rainbowShirtsCrew';
  const count = CREW_SPECS.length;

  const matPants = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const matJersey = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
  const matSkin = new THREE.MeshStandardMaterial({ color: 0xd8a882, roughness: 0.72 });
  const matHelmet = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });

  const instLegs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.32, 0.86, 0.42), matPants, count);
  const instTorso = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.68, 0.48), matJersey, count);
  const instHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), matSkin, count);
  const instHelmet = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.22, 0.40), matHelmet, count);
  const instArmL = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.58, 0.14), matJersey, count);
  const instArmR = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.58, 0.14), matJersey, count);

  for (const im of [instLegs, instTorso, instHead, instHelmet, instArmL, instArmR]) {
    im.castShadow = true;
    im.frustumCulled = false;
    group.add(im);
  }

  for (let i = 0; i < count; i++) {
    const col = ROLE_COLORS[CREW_SPECS[i].role] || ROLE_COLORS.white;
    instTorso.setColorAt(i, col);
    instHelmet.setColorAt(i, col);
    instArmL.setColorAt(i, col);
    instArmR.setColorAt(i, col);
  }
  instTorso.instanceColor.needsUpdate = true;
  instHelmet.instanceColor.needsUpdate = true;
  instArmL.instanceColor.needsUpdate = true;
  instArmR.instanceColor.needsUpdate = true;

  const obj = new THREE.Object3D();
  const cat1 = NIMITZ_SPECS.catapults[0];

  function updateCrew(elapsed, machinery) {
    const marshalActive = Boolean(machinery?.marshalActive);
    const sPhase = machinery?.shooterPhase || 'idle';
    const catHighPower = sPhase === 'runup' || sPhase === 'salute' || sPhase === 'launch_pose' || sPhase === 'fire';
    const catBusy = sPhase !== 'idle';
    const shuttleX = (machinery?.catShuttleX ?? cat1.startX) + (NIMITZ_SPECS.f14.noseGearOffsetX || 5.3);

    for (let i = 0; i < count; i++) {
      const c = CREW_SPECS[i];
      let px = c.x;
      let pz = c.z;
      let yaw = c.rotY;
      let legScaleY = 1.0;
      let crouchDrop = 0.0;
      let torsoPitch = 0.0;
      let swayZ = Math.sin(elapsed * 1.35 + i * 1.7) * 0.035;
      let bobY = Math.sin(elapsed * 2.2 + i * 1.3) * 0.016;
      let headYaw = yaw;
      let swingL = Math.sin(elapsed * 1.5 + i) * 0.08;
      let swingR = -Math.sin(elapsed * 1.5 + i) * 0.08;
      let armRaiseY = 0.0;

      if (c.anim === 'patrol') {
        // Smooth ping-pong patrol along safe deck corridor
        const dist = Math.hypot(c.bx - c.ax, c.bz - c.az);
        const cycle = (elapsed * c.speed) / Math.max(1, dist);
        const frac = cycle % 2.0;
        const goingForward = frac < 1.0;
        const u = goingForward ? frac : 2.0 - frac;
        px = c.ax + (c.bx - c.ax) * u;
        pz = c.az + (c.bz - c.az) * u;
        yaw = Math.atan2(-(c.bz - c.az) * (goingForward ? 1 : -1), (c.bx - c.ax) * (goingForward ? 1 : -1));
        headYaw = yaw;
        const stride = elapsed * 5.8 + i * 2.1;
        bobY = Math.abs(Math.sin(stride)) * 0.055;
        swayZ = Math.sin(stride) * 0.04;
        swingL = Math.sin(stride) * 0.55;
        swingR = -Math.sin(stride) * 0.55;
      } else if (c.anim === 'marshal' || (c.anim === 'marshal_recovery' && marshalActive)) {
        // Plane Directors actively waving both arms (marshalling motion)
        const freq = c.anim === 'marshal_recovery' ? elapsed * 7.2 : elapsed * 4.6 + i * 1.1;
        swingL = Math.sin(freq) * 0.62 + 2.22;
        swingR = -Math.sin(freq) * 0.62 + 2.22;
        armRaiseY = 0.36;
        bobY = Math.abs(Math.sin(freq * 0.5)) * 0.035;
      } else if (c.anim === 'cat_crew') {
        // Catapult/Tech Crew: crouch low & turn away covering ear defenders during AB run-up & launch!
        if (catHighPower) {
          crouchDrop = 0.42;
          legScaleY = 0.58;
          torsoPitch = 0.42;
          swingL = 2.65;
          swingR = 2.65;
          armRaiseY = 0.24;
          yaw = c.rotY + 0.55; // Turn slightly away from jet blast
          headYaw = yaw;
        } else if (catBusy) {
          // Attentive ready check crouch
          crouchDrop = 0.14;
          legScaleY = 0.85;
          torsoPitch = 0.15;
          swingL = 1.35 + Math.sin(elapsed * 4.2 + i) * 0.25;
          swingR = 1.15 - Math.sin(elapsed * 4.2 + i) * 0.20;
          armRaiseY = 0.22;
        }
      } else if (c.anim === 'talk') {
        // Animated two-person conversation with alternating hand gestures
        const talkWave = Math.sin(elapsed * 3.4 + i * 2.4);
        swingL = 0.45 + Math.max(0, talkWave) * 0.65;
        swingR = 0.35 + Math.max(0, -talkWave) * 0.65;
        armRaiseY = 0.10;
        headYaw = yaw + Math.sin(elapsed * 1.9 + i) * 0.18;
      } else if (c.anim === 'lso') {
        swingL = 0.35;
        swingR = 0.85 + Math.sin(elapsed * 2.2) * 0.22;
        headYaw = yaw + Math.sin(elapsed * 1.2) * 0.15;
      } else {
        // Idle observers: lively breathing + head smoothly tracks launching F-14D on Cat 1!
        const toJetYaw = Math.atan2(-(cat1.z - pz), shuttleX - px);
        const diff = Math.atan2(Math.sin(toJetYaw - yaw), Math.cos(toJetYaw - yaw));
        const trackAmt = catBusy ? 0.72 : 0.22;
        headYaw = yaw + Math.max(-0.95, Math.min(0.95, diff * trackAmt));
      }

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);

      // Legs
      obj.position.set(px, DECK_Y + 0.43 * legScaleY, pz);
      obj.rotation.set(0, yaw, 0);
      obj.scale.set(1, legScaleY, 1);
      obj.updateMatrix();
      instLegs.setMatrixAt(i, obj.matrix);

      // Torso
      const torsoY = DECK_Y + 1.20 - crouchDrop + bobY;
      obj.position.set(px, torsoY, pz);
      obj.rotation.set(swayZ, yaw, torsoPitch);
      obj.scale.set(1, 1, 1);
      obj.updateMatrix();
      instTorso.setMatrixAt(i, obj.matrix);

      // Head & Cranial Helmet (independent yaw for jet-tracking & conversation!)
      const headY = DECK_Y + 1.70 - crouchDrop + bobY;
      obj.position.set(px, headY, pz);
      obj.rotation.set(0, headYaw, torsoPitch * 0.5);
      obj.updateMatrix();
      instHead.setMatrixAt(i, obj.matrix);

      obj.position.set(px, headY + 0.12, pz);
      obj.updateMatrix();
      instHelmet.setMatrixAt(i, obj.matrix);

      // Left & Right Arms
      const armY = DECK_Y + 1.18 - crouchDrop + bobY + armRaiseY;
      obj.position.set(px - sinY * 0.30, armY, pz - cosY * 0.30);
      obj.rotation.set(0, yaw, swingL);
      obj.updateMatrix();
      instArmL.setMatrixAt(i, obj.matrix);

      obj.position.set(px + sinY * 0.30, armY, pz + cosY * 0.30);
      obj.rotation.set(0, yaw, -swingR);
      obj.updateMatrix();
      instArmR.setMatrixAt(i, obj.matrix);
    }

    instLegs.instanceMatrix.needsUpdate = true;
    instTorso.instanceMatrix.needsUpdate = true;
    instHead.instanceMatrix.needsUpdate = true;
    instHelmet.instanceMatrix.needsUpdate = true;
    instArmL.instanceMatrix.needsUpdate = true;
    instArmR.instanceMatrix.needsUpdate = true;
  }

  updateCrew(0, null);
  return { group, update: updateCrew };
}

// ===========================================================================
// MAIN EXPORT: CREATE ALL DECK-LIFE & HANGAR SYSTEMS
// ===========================================================================
export function createNimitzDeckLife(scene) {
  const root = new THREE.Group();
  root.name = 'nimitzDeckLifeAndHangar';
  scene.add(root);

  // Shared PBR Materials
  const mats = {
    hazeMid: new THREE.MeshStandardMaterial({ color: 0x67727f, roughness: 0.68, metalness: 0.22 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x363e48, roughness: 0.62, metalness: 0.38 }),
    hangarWall: new THREE.MeshStandardMaterial({ color: 0x5c6672, roughness: 0.72, metalness: 0.20 }),
    blastDoor: new THREE.MeshStandardMaterial({ color: 0x47525e, roughness: 0.58, metalness: 0.45 }),
    yellow: new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42, metalness: 0.22 }),
    red: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.48, metalness: 0.2 }),
    navyGray: new THREE.MeshStandardMaterial({ color: 0x6f7c8a, roughness: 0.58, metalness: 0.18 }),
    navyMid: new THREE.MeshStandardMaterial({ color: 0x556270, roughness: 0.62, metalness: 0.24 }),
    darkGray: new THREE.MeshStandardMaterial({ color: 0x262d36, roughness: 0.65, metalness: 0.42 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9, metalness: 0.05 }),
    blade: new THREE.MeshStandardMaterial({ color: 0x1e242c, roughness: 0.55, metalness: 0.35 }),
    cockpitGlass: new THREE.MeshStandardMaterial({
      color: 0x0b1929,
      roughness: 0.12,
      metalness: 0.88,
      emissive: 0x0c344d,
      emissiveIntensity: 0.32
    }),
    navRed: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.25, 0.2) }),
    navGreen: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 2.2, 0.45) }),
    amberBeacon: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 1.6, 0.15) }),
    ceilingLight: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.85, 1.45, 0.95) }),
    pants: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }),
    yellowJersey: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.55 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xd8a882, roughness: 0.72 })
  };

  // =========================================================================
  // A. ILLUMINATED HANGAR DECK (y = 11.2 m .. 18.4 m, visible through real open doorways!)
  // =========================================================================
  const hangarGroup = new THREE.Group();
  hangarGroup.name = 'illuminatedHangarDeck';
  hangarGroup.visible = true; // Always visible through real open starboard hangar doorways & in X-Ray!
  root.add(hangarGroup);

  const hangarFloorTex = createHangarFloorTexture();
  const hangarFloorMat = new THREE.MeshStandardMaterial({
    map: hangarFloorTex,
    roughness: 0.62,
    metalness: 0.14,
    emissive: 0x5c3e18,
    emissiveIntensity: 0.28,
    transparent: true,
    opacity: 0.96
  });

  const hangarFloor = new THREE.Mesh(new THREE.BoxGeometry(170.0, 0.32, 38.8), hangarFloorMat);
  hangarFloor.position.set(-26.0, HANGAR_FLOOR_Y - 0.16, 0);
  hangarFloor.receiveShadow = true;
  hangarGroup.add(hangarFloor);

  // Compact hangar doorway thresholds bridging Hangar Floor (z = 19.4) seamlessly to Flush Elevator Inner Edge (z = 19.7)
  const apronMat = new THREE.MeshStandardMaterial({
    color: 0x4b535e,
    roughness: 0.68,
    metalness: 0.20,
    emissive: 0x2c1f10,
    emissiveIntensity: 0.20
  });
  for (const ax of [34.0, 2.0]) {
    const apron = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.32, 1.8), apronMat);
    apron.position.set(ax, HANGAR_FLOOR_Y - 0.16, 18.85);
    apron.receiveShadow = true;
    hangarGroup.add(apron);

    // Yellow centerline taxi guide stripe leading into elevator bay
    const guide = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 18.0), mats.yellow);
    guide.position.set(ax, HANGAR_FLOOR_Y + 0.02, 10.6);
    hangarGroup.add(guide);
  }

  // Structural Pillars along Port & Starboard Hangar Walls + Overhead Ribs
  for (let px = -104; px <= 52; px += 26) {
    for (const side of [-1, 1]) {
      // Skip starboard pillars directly inside Elev 1 [21.5..46.5] or Elev 2 [-10.5..14.5] doorways
      if (side === 1 && ((px > 20 && px < 48) || (px > -12 && px < 16))) continue;
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 7.0, 1.1), mats.hazeMid);
      pillar.position.set(px, HANGAR_FLOOR_Y + 3.5, side * 18.6);
      hangarGroup.add(pillar);
    }
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 38.4), mats.darkSteel);
    rib.position.set(px, HANGAR_FLOOR_Y + 6.95, 0);
    hangarGroup.add(rib);
  }

  // Armored Fire/Blast Doors separating Bay 1 / Bay 2 (x = 18) & Bay 2 / Bay 3 (x = -46)
  // Retracted cleanly to outer edges so z=0 centerline has 14.7 m clear width for F-14D!
  for (const bx of [18.0, -46.0]) {
    for (const side of [-1, 1]) {
      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.6, 10.5), mats.blastDoor);
      doorLeaf.position.set(bx, HANGAR_FLOOR_Y + 3.3, side * 13.6);
      hangarGroup.add(doorLeaf);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.45, 10.6), mats.yellow);
      stripe.position.set(bx, HANGAR_FLOOR_Y + 1.1, side * 13.6);
      hangarGroup.add(stripe);
    }
    const header = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 38.4), mats.darkSteel);
    header.position.set(bx, HANGAR_FLOOR_Y + 6.7, 0);
    hangarGroup.add(header);
  }

  // Animated Retractable Armored Hangar Bay Doors for Elevators 1 & 2 (flush at z = 19.35)
  function createSlidingHangarDoor(centerX) {
    const doorGroup = new THREE.Group();
    doorGroup.position.set(centerX, HANGAR_FLOOR_Y + 3.6, EL_DIMS.hangarWallZ - 0.05);
    const leafGeo = new THREE.BoxGeometry(11.4, 7.1, 0.55);
    const stripeGeo = new THREE.BoxGeometry(11.42, 0.42, 0.60);
    const leftLeaf = new THREE.Group();
    const leftStripe = new THREE.Mesh(stripeGeo, mats.yellow);
    leftStripe.position.set(0, -2.4, 0);
    leftLeaf.add(new THREE.Mesh(leafGeo, mats.blastDoor), leftStripe);

    const rightLeaf = new THREE.Group();
    const rightStripe = new THREE.Mesh(stripeGeo, mats.yellow);
    rightStripe.position.set(0, -2.4, 0);
    rightLeaf.add(new THREE.Mesh(leafGeo, mats.blastDoor), rightStripe);
    doorGroup.add(leftLeaf, rightLeaf);
    hangarGroup.add(doorGroup);

    let openT = 0;
    function setOpen(targetOpen, dt) {
      const clamped = Math.max(0, Math.min(1, targetOpen));
      openT += (clamped - openT) * Math.min(1, dt * 4.5);
      // Slide cleanly outward behind door jambs when open
      const offset = 5.70 + openT * 11.2;
      leftLeaf.position.x = -offset;
      rightLeaf.position.x = +offset;
      leftLeaf.scale.x = Math.max(0.08, 1 - openT * 0.88);
      rightLeaf.scale.x = Math.max(0.08, 1 - openT * 0.88);
    }
    setOpen(1.0, 1.0);
    return { setOpen };
  }

  const elev1HangarDoor = createSlidingHangarDoor(34.0);
  const elev2HangarDoor = createSlidingHangarDoor(2.0);

  // Subtle Warm Overhead Ceiling Light Strips + 3 Lightweight PointLights (always gently lit!)
  const hangarLights = [];
  for (const lx of [34, 2, -64]) {
    for (const lz of [-8.5, 8.5]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.22, 0.85), mats.ceilingLight);
      strip.position.set(lx, HANGAR_FLOOR_Y + 6.65, lz);
      hangarGroup.add(strip);
    }
    const pt = new THREE.PointLight(0xffcf88, 1.8, 76, 1.4);
    pt.position.set(lx, HANGAR_FLOOR_Y + 5.8, 4.0);
    hangarGroup.add(pt);
    hangarLights.push(pt);
  }

  // Maintenance Trolleys inside the Hangar (clear of z=0 centerline & Elev 1/2 rollout lanes!)
  const trolleySpots = [
    [52.0, 9.5, 0.4],
    [22.0, -14.2, -0.3],
    [-14.0, 12.2, 1.2],
    [-34.0, -14.0, 0.5],
    [-64.0, 11.2, -0.6]
  ];
  for (const [tx, tz, rot] of trolleySpots) {
    const trolley = buildHangarTrolley(mats.yellow, mats.red, mats.darkSteel);
    trolley.position.set(tx, HANGAR_FLOOR_Y, tz);
    trolley.rotation.y = rot;
    hangarGroup.add(trolley);
  }

  // Animated US Navy Yellow MD-3 Deck Tow Tractor ("Mule" / Tug) + Articulated Towbar
  const hangarTugGroup = new THREE.Group();
  hangarTugGroup.name = 'hangarDeckTowTractor';
  {
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.72, 1.72), mats.yellow);
    chassis.position.set(0, 0.62, 0);
    chassis.castShadow = true;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 1.48), mats.yellow);
    hood.position.set(0.65, 1.12, 0);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.48, 0.85), mats.darkGray);
    seat.position.set(-0.55, 1.18, 0);
    // Seated Blue-Shirt Tractor Driver
    const driverTorso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.54, 0.42), new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.6 }));
    driverTorso.position.set(-0.52, 1.52, 0);
    const driverHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mats.yellow);
    driverHead.position.set(-0.52, 1.92, 0);
    // Amber rotating roof strobe
    const strobe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 8), mats.amberBeacon);
    strobe.position.set(0.95, 1.42, 0);
    hangarTugGroup.add(chassis, hood, seat, driverTorso, driverHead, strobe);

    for (const wx of [-1.05, 1.05]) {
      for (const wz of [-0.84, 0.84]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.26, 10), mats.tire);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.34, wz);
        hangarTugGroup.add(w);
      }
    }
    // Rigid yellow towbar extending aft (-X) toward the F-14D gear tow point
    const towBar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.75, 8), mats.yellow);
    towBar.rotation.z = Math.PI / 2;
    towBar.position.set(-2.65, 0.45, 0);
    towBar.name = 'tugTowBar';
    hangarTugGroup.add(towBar);
  }
  hangarTugGroup.position.set(2.0, HANGAR_FLOOR_Y, 12.0);
  hangarGroup.add(hangarTugGroup);

  // Container for 3 static F-14D clones parked in Hangar Bays 1–3
  const hangarJetsGroup = new THREE.Group();
  hangarJetsGroup.name = 'hangarParkedF14s';
  hangarGroup.add(hangarJetsGroup);

  // =========================================================================
  // B. ANIMATED FLUSH STARBOARD AIRCRAFT ELEVATORS 1 (Ascent) & 2 (Descent)
  //    Authentic 25.0 m × 15.8 m recessed into flight deck notch ([19.70 .. 35.50] — 100% flush!)
  // =========================================================================
  const ELEV1_SPEC = NIMITZ_SPECS.elevators.find((e) => e.id === 'elev1') || {
    id: 'elev1',
    x: 34.0,
    z: 19.70,
    side: 1
  };
  const tmpBraceTop = new THREE.Vector3();
  const tmpBraceDir = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function createAnimatedElevator(spec, initialT = 1.0) {
    const platLenX = EL_DIMS.lengthX;  // 25.0 m
    const platDepthZ = EL_DIMS.depthZ; // 15.8 m
    const platZ = EL_DIMS.centerZ;     // 27.60 m -> [19.70 .. 35.50], 100% flush with starboard deck edge!
    const elevRoot = new THREE.Group();
    elevRoot.name = `animated_${spec.id}`;
    root.add(elevRoot);

    // Fixed Vertical Hull Guide Rails along inner hangar doorway jambs (dx = ±11.6 m, well outside F-14D 75°-oversweep!)
    for (const dx of [-11.6, 11.6]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.85, 13.5, 0.90), mats.darkSteel);
      rail.position.set(spec.x + dx, 13.5, EL_DIMS.hangarWallZ + 0.45);
      elevRoot.add(rail);
    }

    // Flashing Amber Warning Beacons along Flight Deck Notch Edge (outside F-14D wingspan at dx = ±11.8!)
    const beaconMat = mats.amberBeacon.clone();
    for (const bx of [-11.8, -10.4, 10.4, 11.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.46, 8), mats.darkSteel);
      post.position.set(spec.x + bx, DECK_Y + 0.23, EL_DIMS.deckNotchZ - 0.35);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), beaconMat);
      bulb.position.set(spec.x + bx, DECK_Y + 0.54, EL_DIMS.deckNotchZ - 0.35);
      elevRoot.add(post, bulb);
    }

    // Moving Platform Group (y = 20.0 at Flight Deck, y = 11.2 at Hangar Deck)
    const elevPlatform = new THREE.Group();
    elevPlatform.position.set(spec.x, DECK_Y, platZ);
    elevRoot.add(elevPlatform);

    const platSlab = new THREE.Mesh(new THREE.BoxGeometry(platLenX - 0.12, 1.15, platDepthZ), mats.darkSteel);
    platSlab.position.set(0, -0.58, 0);
    platSlab.castShadow = true;
    platSlab.receiveShadow = true;
    elevPlatform.add(platSlab);

    const underTruss = new THREE.Mesh(new THREE.BoxGeometry(platLenX - 2.0, 1.35, platDepthZ - 2.0), mats.hazeMid);
    underTruss.position.set(0, -1.72, -0.4);
    elevPlatform.add(underTruss);

    // Flush yellow perimeter safety stripe along outer sea edge (realistic open-sea edge for overhanging nose/tail)
    const safetyBar = new THREE.Mesh(new THREE.BoxGeometry(platLenX - 0.2, 0.06, 0.44), mats.yellow);
    safetyBar.position.set(0, 0.03, platDepthZ * 0.5 - 0.28);
    elevPlatform.add(safetyBar);

    for (const sideX of [-1, 1]) {
      const sideStripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, platDepthZ - 0.9), mats.yellow);
      sideStripe.position.set(sideX * (platLenX * 0.5 - 0.45), 0.02, 0);
      elevPlatform.add(sideStripe);
    }

    for (const cx of [-11.6, 11.6]) {
      const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), beaconMat);
      pBulb.position.set(cx, 0.28, platDepthZ * 0.5 - 0.35);
      elevPlatform.add(pBulb);
    }

    // Dynamic Articulating Lift Braces (anchored solidly into hull wall at dx = ±11.4 m, zero clipping!)
    const dynamicBraces = [];
    const braceGeo = new THREE.BoxGeometry(1.0, 1.0, 1.1);
    for (const dx of [-11.4, 11.4]) {
      const brace = new THREE.Mesh(braceGeo, mats.hazeMid);
      elevRoot.add(brace);
      dynamicBraces.push({
        mesh: brace,
        anchor: new THREE.Vector3(spec.x + dx, 7.6, EL_DIMS.hangarWallZ + 0.3),
        dx
      });
    }

    const state = { t: initialT, target: initialT, speed: 0.22, prevT: initialT };

    function setHeightDirect(val, elapsed) {
      state.prevT = state.t;
      state.t = Math.max(0, Math.min(1, val));
      state.target = state.t;
      applyVisuals(Math.abs(state.t - state.prevT) > 0.0004, elapsed);
    }

    function stepManual(dt, elapsed) {
      const diff = state.target - state.t;
      const isMoving = Math.abs(diff) > 0.002;
      if (isMoving) {
        state.t += Math.sign(diff) * Math.min(Math.abs(diff), dt * state.speed);
      } else {
        state.t = state.target;
      }
      applyVisuals(isMoving, elapsed);
    }

    function applyVisuals(isMoving, elapsed) {
      const curY = HANGAR_FLOOR_Y + (DECK_Y - HANGAR_FLOOR_Y) * state.t;
      elevPlatform.position.y = curY;

      for (const b of dynamicBraces) {
        tmpBraceTop.set(spec.x + b.dx, curY - 1.62, platZ + 1.4);
        tmpBraceDir.subVectors(tmpBraceTop, b.anchor);
        const len = tmpBraceDir.length();
        b.mesh.position.copy(b.anchor).addScaledVector(tmpBraceDir, 0.5);
        b.mesh.scale.set(1, len, 1);
        b.mesh.quaternion.setFromUnitVectors(upAxis, tmpBraceDir.normalize());
      }

      const flash = isMoving
        ? (Math.sin(elapsed * 11.5) > 0 ? 1.0 : 0.14)
        : (state.t < 0.95 ? 0.55 + 0.25 * Math.sin(elapsed * 3.2) : 0.18);
      beaconMat.color.setRGB(2.5 * flash, 1.55 * flash, 0.12 * flash);
    }

    return { state, setHeightDirect, stepManual };
  }

  const elev1Anim = createAnimatedElevator(ELEV1_SPEC, 0.0);
  const elev2Anim = createAnimatedElevator(ELEV2_SPEC, 1.0);
  let manualElev2Override = false;

  function triggerElevator() {
    manualElev2Override = true;
    elev2Anim.state.target = elev2Anim.state.target > 0.5 ? 0.0 : 1.0;
    return elev2Anim.state.target;
  }

  function setElevatorTarget(dir) {
    manualElev2Override = true;
    elev2Anim.state.target = dir === 'down' ? 0.0 : 1.0;
  }

  function getElevatorState() {
    const st = elev2Anim.state;
    const moving = Math.abs(st.target - st.t) > 0.005 || Math.abs(st.t - st.prevT) > 0.0005;
    return {
      t: st.t,
      target: st.target,
      moving,
      label: moving
        ? (st.t < st.prevT || st.target < 0.5 ? 'Fährt ins Hangardeck…' : 'Fährt zum Flugdeck…')
        : (st.t < 0.5 ? 'Im Hangardeck (unten)' : 'Auf Flugdeck (oben)')
    };
  }

  function updateElevator(dt, elapsed, machinery) {
    if (typeof machinery?.elev1T === 'number') {
      elev1Anim.setHeightDirect(machinery.elev1T, elapsed);
    } else {
      elev1Anim.stepManual(dt, elapsed);
    }

    if (typeof machinery?.elev2T === 'number' && !manualElev2Override) {
      elev2Anim.setHeightDirect(machinery.elev2T, elapsed);
    } else {
      if (typeof machinery?.elev2T === 'number' && machinery.elev2T > 0.05) {
        manualElev2Override = false;
        elev2Anim.setHeightDirect(machinery.elev2T, elapsed);
      } else {
        elev2Anim.stepManual(dt, elapsed);
      }
    }

    // Animate armored hangar doorway doors smoothly in sync with elevator arrivals
    const e1Open = typeof machinery?.elev1DoorOpen === 'number'
      ? machinery.elev1DoorOpen
      : (elev1Anim.state.t < 0.15 ? 1.0 : 0.0);
    const e2Open = typeof machinery?.elev2DoorOpen === 'number'
      ? machinery.elev2DoorOpen
      : (elev2Anim.state.t < 0.15 ? 1.0 : 0.0);
    elev1HangarDoor.setOpen(e1Open, dt);
    elev2HangarDoor.setOpen(e2Open, dt);

    // Update animated Yellow MD-3 Deck Tow Tractor + Towbar
    const tug = machinery?.hangarTug;
    const towBar = hangarTugGroup.getObjectByName('tugTowBar');
    if (tug && tug.active) {
      hangarTugGroup.visible = true;
      hangarTugGroup.position.set(tug.x, tug.y, tug.z);
      hangarTugGroup.rotation.y = tug.headingRad;
      if (towBar) towBar.visible = Boolean(tug.coupled);
    } else {
      // Park neatly on Bay 2 starboard apron ready for next arriving F-14D
      hangarTugGroup.visible = true;
      hangarTugGroup.position.set(10.5, HANGAR_FLOOR_Y, 13.5);
      hangarTugGroup.rotation.y = -Math.PI / 2;
      if (towBar) towBar.visible = false;
    }
  }

  // =========================================================================
  // C. "RAINBOW SHIRTS" DECK CREW (1 Articulated Shooter + 23 Instanced Crew)
  // =========================================================================
  const shooter = buildCatapultShooter(mats);
  root.add(shooter.group);

  const instancedCrew = buildInstancedDeckCrew();
  root.add(instancedCrew.group);

  // =========================================================================
  // D. SH-60 SEAHAWK "PLANE GUARD" HELICOPTER + DOWNWASH SPRAY + PARKED SH-60
  // =========================================================================
  const rotorBlurTex = createRotorBlurTexture();
  const downwashTex = createDownwashSprayTexture();

  // Active Plane Guard Seahawk hovering off starboard-aft quarter
  const planeGuard = buildSeahawkHelicopter(mats, rotorBlurTex, { spinning: true });
  planeGuard.group.name = 'sh60SeahawkPlaneGuard';
  planeGuard.group.position.set(-38.0, 29.5, 82.0);
  root.add(planeGuard.group);

  // Downwash sea-spray rings directly on the ocean surface under Plane Guard
  const downwashGroup = new THREE.Group();
  downwashGroup.position.set(-38.0, 0.28, 82.0);
  const dwMatA = new THREE.MeshBasicMaterial({
    map: downwashTex,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const dwMatB = new THREE.MeshBasicMaterial({
    map: downwashTex,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const dwRingA = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), dwMatA);
  dwRingA.rotation.x = -Math.PI / 2;
  const dwRingB = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), dwMatB);
  dwRingB.rotation.x = -Math.PI / 2;
  dwRingB.position.y = 0.04;
  downwashGroup.add(dwRingA, dwRingB);
  root.add(downwashGroup);

  // Second Parked SH-60 Seahawk on the aft starboard deck edge (clear of 9° angled deck!)
  const parkedSeahawk = buildSeahawkHelicopter(mats, rotorBlurTex, { spinning: false });
  parkedSeahawk.group.name = 'sh60SeahawkParked';
  parkedSeahawk.group.position.set(-136.0, DECK_Y, 23.2);
  parkedSeahawk.group.rotation.y = -2.18;
  parkedSeahawk.mainRotor.rotation.y = 0.78;
  root.add(parkedSeahawk.group);

  // =========================================================================
  // E. REUSE LOADED F-14D GLB FOR HANGAR & ELEVATOR 2 (ZERO EXTRA DOWNLOAD!)
  // =========================================================================
  function attachF14Model(model, buildLandingGearFn) {
    if (!model) return;
    const oversweepRad = (75 - BASE_SWEEP_DEG) * DEG2RAD;

    const makeStaticF14 = () => {
      const holder = new THREE.Group();
      const clone = model.clone(true);
      const wR = clone.getObjectByName('WingPivot_Right');
      const wL = clone.getObjectByName('WingPivot_Left');
      if (wR) wR.rotation.y = -oversweepRad;
      if (wL) wL.rotation.y = +oversweepRad;
      holder.add(clone);
      if (buildLandingGearFn) holder.add(buildLandingGearFn());
      return holder;
    };

    // Park 3 F-14Ds inside the illuminated Hangar Bays 1–3 (Elevators 1 & 2 carry live logistics F-14Ds!)
    hangarJetsGroup.clear();
    const hangarJetY = HANGAR_FLOOR_Y + NIMITZ_SPECS.f14.gearHeightM;
    const f14Scale = NIMITZ_SPECS.f14.scale || 1.0;
    for (const spot of HANGAR_F14_SPOTS) {
      const jet = makeStaticF14();
      jet.scale.setScalar(f14Scale);
      jet.position.set(spot.x, hangarJetY, spot.z);
      jet.rotation.y = spot.rotY;
      hangarJetsGroup.add(jet);
    }
  }

  // =========================================================================
  // F. X-RAY INTEGRATION & PER-FRAME UPDATE (60 FPS)
  // =========================================================================
  function setXray(amount) {
    const a = Math.max(0, Math.min(1, amount));
    hangarGroup.visible = true;

    // Warm interior lights are always gently lit (visible through open hangar doorways) & brighten in X-Ray
    const lightIntensity = 1.8 + Math.min(1, a * 2.0) * 1.9;
    for (const pt of hangarLights) {
      pt.intensity = lightIntensity;
    }

    // Keep hangar floor rich & warm-lit at moderate X-Ray (0.35–0.65),
    // but fade floor translucently at deep X-Ray (>0.70) so A4W Reactors & pipes below stay clear!
    if (a > 0.66) {
      const fade = (a - 0.66) / 0.34;
      hangarFloorMat.opacity = 0.96 - fade * 0.68;
      hangarFloorMat.depthWrite = false;
    } else {
      hangarFloorMat.opacity = 0.96;
      hangarFloorMat.depthWrite = true;
    }
  }

  function update(dt, elapsed, machinery) {
    // 1. Animated Starboard Elevators 1 & 2 + articulating struts + amber beacons
    updateElevator(dt, elapsed, machinery);

    // 2. Articulated Cat 1 Shooter + Instanced Rainbow Shirts deck crew
    shooter.update(dt, elapsed, machinery);
    instancedCrew.update(elapsed, machinery);

    // 3. SH-60 Seahawk Plane Guard gentle hover, bank, fast rotors & downwash ring
    const hoverX = -38.0 + Math.sin(elapsed * 0.42) * 3.2;
    const hoverY = 29.2 + Math.sin(elapsed * 1.15) * 1.15;
    const hoverZ = 82.0 + Math.cos(elapsed * 0.55) * 2.8;
    planeGuard.group.position.set(hoverX, hoverY, hoverZ);
    planeGuard.group.rotation.set(
      Math.sin(elapsed * 0.72) * 0.055,  // Gentle roll sway
      0.08 + Math.sin(elapsed * 0.35) * 0.04, // Slight crab toward carrier heading
      -0.06 + Math.cos(elapsed * 0.85) * 0.03 // Slight nose-down forward flight attitude
    );

    planeGuard.mainRotor.rotation.y = elapsed * 26.0;
    planeGuard.tailRotor.rotation.z = elapsed * 54.0;

    // Flashing red anti-collision tail beacon
    const bPulse = Math.sin(elapsed * 7.2) > 0.45 ? 1.0 : 0.15;
    planeGuard.beaconMat.color.setRGB(2.6 * bPulse, 0.2 * bPulse, 0.15 * bPulse);

    // Downwash spray ring tracks directly beneath the hovering helicopter
    downwashGroup.position.set(hoverX, 0.28, hoverZ);
    const pulseA = (elapsed * 0.65) % 1.0;
    const pulseB = (elapsed * 0.65 + 0.5) % 1.0;
    dwRingA.rotation.z = elapsed * 0.85;
    dwRingA.scale.setScalar(0.82 + pulseA * 0.36);
    dwMatA.opacity = 0.44 * Math.sin(pulseA * Math.PI);

    dwRingB.rotation.z = -elapsed * 0.65;
    dwRingB.scale.setScalar(0.82 + pulseB * 0.36);
    dwMatB.opacity = 0.38 * Math.sin(pulseB * Math.PI);
  }

  // Initialize elevator strut alignment
  updateElevator(0.016, 0);

  return {
    group: root,
    attachF14Model,
    setXray,
    update,
    triggerElevator,
    setElevatorTarget,
    getElevatorState
  };
}
