// USS Nimitz (CVN-68) – Illuminated Hangar Deck, Animated Starboard Aircraft Elevator 2,
// US Navy "Rainbow Shirts" Deck Crew (InstancedMesh + Articulated Cat 1 Shooter) &
// Procedural SH-60 Seahawk "Plane Guard" Helicopter (+ Parked Deck Seahawk).

import * as THREE from 'three';
import { DEG2RAD, NIMITZ_SPECS } from './nz-data.js';

const HANGAR_FLOOR_Y = 11.2;
const DECK_Y = NIMITZ_SPECS.hull.deckY; // 20.0
const BASE_SWEEP_DEG = 20;

// Starboard Mid Elevator 2 (x = 2.0, z = 37.5, side = 1)
const ELEV2_SPEC = NIMITZ_SPECS.elevators.find((e) => e.id === 'elev2') || {
  id: 'elev2',
  x: 2.0,
  z: 37.5,
  side: 1
};
const ELEV2_PLAT_Z = ELEV2_SPEC.z + ELEV2_SPEC.side * 3.2; // 40.7

// Static F-14 spots inside the 3-Bay Hangar Deck (all clear of blast doors & walls)
const HANGAR_F14_SPOTS = [
  { x: 35.0, z: -3.5, rotY: -0.45 },  // Bay 1 (Forward)
  { x: -16.0, z: -5.2, rotY: 0.32 },  // Bay 2 (Mid, opposite Elevator 2)
  { x: -78.0, z: -2.0, rotY: -0.28 }  // Bay 3 (Aft)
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

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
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

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
// 3. ARTICULATED YELLOW CATAPULT "SHOOTER" (Crouches & Points Forward on Launch!)
// ===========================================================================
function buildCatapultShooter(mats) {
  const root = new THREE.Group();
  // Standing beside Catapult 1 (starboard side of track, clear of F-14 wingspan!)
  root.position.set(58.2, DECK_Y, 14.2);

  const pelvis = new THREE.Group();
  pelvis.position.y = 0.92;
  root.add(pelvis);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.20, 0.88, 0.22);
  const leftLeg = new THREE.Mesh(legGeo, mats.pants);
  leftLeg.position.set(0, -0.44, -0.15);
  const rightLeg = new THREE.Mesh(legGeo, mats.pants);
  rightLeg.position.set(0, -0.44, 0.15);
  pelvis.add(leftLeg, rightLeg);

  // Upper Body Pivot (bends forward into launch crouch)
  const upperBody = new THREE.Group();
  pelvis.add(upperBody);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.68, 0.48), mats.yellowJersey);
  torso.position.y = 0.34;
  torso.castShadow = true;
  upperBody.add(torso);

  // Head + Yellow Cranial Helmet & Ear Defenders
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), mats.skin);
  head.position.y = 0.84;
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), mats.yellowJersey);
  helmet.position.y = 0.87;
  const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 8), mats.darkGray);
  earL.rotation.x = Math.PI / 2;
  earL.position.set(0, 0.84, -0.20);
  const earR = earL.clone();
  earR.position.z = 0.20;
  upperBody.add(head, helmet, earL, earR);

  // Articulated Right Arm (points forward along +X bow during launch!)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0, 0.58, 0.31);
  const armGeo = new THREE.BoxGeometry(0.15, 0.64, 0.15);
  const rightArm = new THREE.Mesh(armGeo, mats.yellowJersey);
  rightArm.position.y = -0.28;
  rightArmPivot.add(rightArm);
  upperBody.add(rightArmPivot);

  // Articulated Left Arm (braces toward deck in crouch)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(0, 0.58, -0.31);
  const leftArm = new THREE.Mesh(armGeo, mats.yellowJersey);
  leftArm.position.y = -0.28;
  leftArmPivot.add(leftArm);
  upperBody.add(leftArmPivot);

  let crouchBlend = 0;

  function update(dt, elapsed, machinery) {
    const jbdUp = (machinery?.jbdAngleRad || 0) > 0.12;
    const steam = machinery?.steamIntensity || 0;
    const piston = machinery?.catPistonProgress || 0;

    // Iconic kneeling/crouched launch gesture right as steam builds & catapult fires!
    const wantLaunchPose = (steam > 0.42 || piston > 0.005) ? 1 : 0;
    crouchBlend += (wantLaunchPose - crouchBlend) * Math.min(1, dt * 7.5);

    // Lower pelvis into crouch
    pelvis.position.y = 0.92 - crouchBlend * 0.38;
    leftLeg.rotation.z = -crouchBlend * 0.85;
    rightLeg.rotation.z = crouchBlend * 0.55;

    // Lean torso forward toward +X bow
    upperBody.rotation.z = -crouchBlend * 0.48;
    // Slight turn toward Cat 1 when inspecting, squarely toward +X bow on launch
    root.rotation.y = (1 - crouchBlend) * 0.55;

    if (crouchBlend > 0.15) {
      // Right arm thrust forward pointing down Catapult 1 (+X)!
      rightArmPivot.rotation.z = crouchBlend * 1.48;
      rightArmPivot.rotation.x = 0;
      // Left arm braces downward toward deck
      leftArmPivot.rotation.z = -crouchBlend * 0.52;
      leftArmPivot.rotation.x = crouchBlend * 0.35;
    } else if (jbdUp) {
      // Pre-launch tensioning / engine run-up hand signal (rotating right arm)
      rightArmPivot.rotation.z = 1.9 + Math.sin(elapsed * 7.5) * 0.45;
      rightArmPivot.rotation.x = Math.cos(elapsed * 7.5) * 0.35;
      leftArmPivot.rotation.z = 0.25;
      leftArmPivot.rotation.x = 0;
    } else {
      // Standby posture
      rightArmPivot.rotation.z = 0.18 + Math.sin(elapsed * 1.8) * 0.08;
      rightArmPivot.rotation.x = 0;
      leftArmPivot.rotation.z = -0.15;
      leftArmPivot.rotation.x = 0;
    }
  }

  return { group: root, update };
}

// ===========================================================================
// 4. INSTANCED "RAINBOW SHIRTS" DECK CREW (23 Figures in 6 Draw Calls!)
// ===========================================================================
const CREW_SPECS = [
  // Yellow – Plane Directors (guiding parked F-14s & Elevator 2)
  { x: 25.0, z: 23.0, rotY: 0.9, role: 'yellow', anim: 'marshal' },
  { x: -1.5, z: 27.5, rotY: 1.55, role: 'yellow', anim: 'marshal' },
  { x: -94.0, z: 23.5, rotY: 1.1, role: 'yellow', anim: 'marshal' },

  // Green – Catapult & Arresting Gear Crew (strictly outside tracks & angled foul lines!)
  { x: 74.0, z: 15.2, rotY: 1.55, role: 'green', anim: 'idle' },
  { x: 64.0, z: -13.2, rotY: -1.45, role: 'green', anim: 'idle' },
  { x: 96.0, z: 15.6, rotY: 1.65, role: 'green', anim: 'idle' },
  { x: -86.0, z: 19.5, rotY: 1.8, role: 'green', anim: 'idle' },
  { x: -102.0, z: 20.5, rotY: 1.9, role: 'green', anim: 'idle' },
  { x: -112.0, z: -26.8, rotY: -1.3, role: 'green', anim: 'idle' },

  // Red – Ordnance & Crash/Firefighting Crew (near Island & Tilly Crash Crane)
  { x: -11.5, z: 23.8, rotY: 2.2, role: 'red', anim: 'idle' },
  { x: -19.5, z: 24.5, rotY: 1.7, role: 'red', anim: 'idle' },
  { x: -29.0, z: 23.2, rotY: 2.0, role: 'red', anim: 'idle' },
  { x: -52.0, z: 24.8, rotY: 1.4, role: 'red', anim: 'idle' },

  // Purple ("Grapes") – Aviation Fuel Crew along deck edge manifolds
  { x: 18.5, z: 31.8, rotY: 1.6, role: 'purple', anim: 'idle' },
  { x: 24.5, z: 31.6, rotY: 1.2, role: 'purple', anim: 'idle' },
  { x: -69.0, z: 31.4, rotY: 1.8, role: 'purple', anim: 'idle' },
  { x: -75.5, z: 31.6, rotY: 1.5, role: 'purple', anim: 'idle' },

  // Blue – Plane Handlers / Elevator & Tractor Crew
  { x: 13.5, z: 31.2, rotY: -0.6, role: 'blue', anim: 'idle' },
  { x: 3.5, z: 32.2, rotY: 0.2, role: 'blue', anim: 'idle' },
  { x: 36.5, z: 31.8, rotY: -0.4, role: 'blue', anim: 'idle' },

  // White – Safety & LSO Observers (aft-port LSO Platform + Cat 1 Safety)
  { x: -151.5, z: -22.2, rotY: -2.95, role: 'white', anim: 'lso' },
  { x: -154.5, z: -21.8, rotY: -2.95, role: 'white', anim: 'lso' },
  { x: 48.0, z: 16.5, rotY: 0.8, role: 'white', anim: 'idle' }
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

  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const c = CREW_SPECS[i];
    const col = ROLE_COLORS[c.role] || ROLE_COLORS.white;

    // Legs
    dummy.position.set(c.x, DECK_Y + 0.43, c.z);
    dummy.rotation.set(0, c.rotY, 0);
    dummy.updateMatrix();
    instLegs.setMatrixAt(i, dummy.matrix);

    // Torso (colored jersey)
    dummy.position.set(c.x, DECK_Y + 1.20, c.z);
    dummy.updateMatrix();
    instTorso.setMatrixAt(i, dummy.matrix);
    instTorso.setColorAt(i, col);

    // Head
    dummy.position.set(c.x, DECK_Y + 1.70, c.z);
    dummy.updateMatrix();
    instHead.setMatrixAt(i, dummy.matrix);

    // Cranial Helmet + Ear Defenders (matching role color)
    dummy.position.set(c.x, DECK_Y + 1.82, c.z);
    dummy.updateMatrix();
    instHelmet.setMatrixAt(i, dummy.matrix);
    instHelmet.setColorAt(i, col);

    // Arms (initial color)
    instArmL.setColorAt(i, col);
    instArmR.setColorAt(i, col);
  }

  instTorso.instanceColor.needsUpdate = true;
  instHelmet.instanceColor.needsUpdate = true;
  instArmL.instanceColor.needsUpdate = true;
  instArmR.instanceColor.needsUpdate = true;

  const armObj = new THREE.Object3D();
  function updateArms(elapsed) {
    for (let i = 0; i < count; i++) {
      const c = CREW_SPECS[i];
      const cosY = Math.cos(c.rotY);
      const sinY = Math.sin(c.rotY);
      const phase = elapsed * 4.2 + i * 1.1;

      const isMarshal = c.anim === 'marshal';
      const isLso = c.anim === 'lso';
      const swingL = isMarshal ? Math.sin(phase) * 0.55 + 2.1 : (isLso ? 0.35 : Math.sin(elapsed * 1.4 + i) * 0.06);
      const swingR = isMarshal ? -Math.sin(phase) * 0.55 + 2.1 : (isLso ? 0.85 + Math.sin(elapsed * 2.1) * 0.18 : -Math.sin(elapsed * 1.4 + i) * 0.06);

      // Left arm shoulder offset in local (-Z = -0.30)
      armObj.position.set(c.x - sinY * 0.30, DECK_Y + (isMarshal ? 1.56 : 1.18), c.z - cosY * 0.30);
      armObj.rotation.set(0, c.rotY, swingL);
      armObj.updateMatrix();
      instArmL.setMatrixAt(i, armObj.matrix);

      // Right arm shoulder offset in local (+Z = +0.30)
      armObj.position.set(c.x + sinY * 0.30, DECK_Y + (isMarshal ? 1.56 : 1.18), c.z + cosY * 0.30);
      armObj.rotation.set(0, c.rotY, -swingR);
      armObj.updateMatrix();
      instArmR.setMatrixAt(i, armObj.matrix);
    }
    instArmL.instanceMatrix.needsUpdate = true;
    instArmR.instanceMatrix.needsUpdate = true;
  }

  updateArms(0);
  return { group, update: updateArms };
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
  // A. ILLUMINATED HANGAR DECK (y = 11.2 m .. 18.2 m, above A4W Reactors!)
  // =========================================================================
  const hangarGroup = new THREE.Group();
  hangarGroup.name = 'illuminatedHangarDeck';
  hangarGroup.visible = false; // Shown cleanly in X-Ray mode (no Z-fight when hull is opaque!)
  root.add(hangarGroup);

  const hangarFloorTex = createHangarFloorTexture();
  const hangarFloorMat = new THREE.MeshStandardMaterial({
    map: hangarFloorTex,
    roughness: 0.62,
    metalness: 0.14,
    emissive: 0x5c3e18,
    emissiveIntensity: 0.26,
    transparent: true,
    opacity: 0.96
  });

  const hangarFloor = new THREE.Mesh(new THREE.BoxGeometry(170.0, 0.32, 36.2), hangarFloorMat);
  hangarFloor.position.set(-26.0, HANGAR_FLOOR_Y - 0.16, 0);
  hangarFloor.receiveShadow = true;
  hangarGroup.add(hangarFloor);

  // Structural Pillars along Port & Starboard Hangar Walls + Overhead Ribs
  for (let px = -104; px <= 52; px += 26) {
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 7.0, 1.1), mats.hazeMid);
      pillar.position.set(px, HANGAR_FLOOR_Y + 3.5, side * 17.5);
      hangarGroup.add(pillar);
    }
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 36.0), mats.darkSteel);
    rib.position.set(px, HANGAR_FLOOR_Y + 6.95, 0);
    hangarGroup.add(rib);
  }

  // Armored Fire/Blast Doors separating Bay 1 / Bay 2 (x = 18) & Bay 2 / Bay 3 (x = -46)
  // Partially retracted on left & right so all 3 bays remain clearly visible!
  for (const bx of [18.0, -46.0]) {
    for (const side of [-1, 1]) {
      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.6, 10.5), mats.blastDoor);
      doorLeaf.position.set(bx, HANGAR_FLOOR_Y + 3.3, side * 12.6);
      hangarGroup.add(doorLeaf);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.45, 10.6), mats.yellow);
      stripe.position.set(bx, HANGAR_FLOOR_Y + 1.1, side * 12.6);
      hangarGroup.add(stripe);
    }
    // Overhead blast-door header beam
    const header = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 36.0), mats.darkSteel);
    header.position.set(bx, HANGAR_FLOOR_Y + 6.7, 0);
    hangarGroup.add(header);
  }

  // Subtle Warm Overhead Ceiling Light Strips + 3 Lightweight PointLights
  const hangarLights = [];
  for (const lx of [34, -18, -76]) {
    for (const lz of [-8.5, 8.5]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.22, 0.85), mats.ceilingLight);
      strip.position.set(lx, HANGAR_FLOOR_Y + 6.65, lz);
      hangarGroup.add(strip);
    }
    const pt = new THREE.PointLight(0xffcf88, 0, 72, 1.45);
    pt.position.set(lx, HANGAR_FLOOR_Y + 5.8, 0);
    hangarGroup.add(pt);
    hangarLights.push(pt);
  }

  // Maintenance Trolleys inside the Hangar
  const trolleySpots = [
    [45.0, 7.5, 0.4],
    [24.0, -11.5, -0.3],
    [-4.0, 9.2, 1.2],
    [-30.0, -11.8, 0.5],
    [-64.0, 8.8, -0.6]
  ];
  for (const [tx, tz, rot] of trolleySpots) {
    const trolley = buildHangarTrolley(mats.yellow, mats.red, mats.darkSteel);
    trolley.position.set(tx, HANGAR_FLOOR_Y, tz);
    trolley.rotation.y = rot;
    hangarGroup.add(trolley);
  }

  // Container for 3 static F-14D clones parked in Hangar Bays 1–3
  const hangarJetsGroup = new THREE.Group();
  hangarJetsGroup.name = 'hangarParkedF14s';
  hangarGroup.add(hangarJetsGroup);

  // =========================================================================
  // B. ANIMATED STARBOARD AIRCRAFT ELEVATOR 2 (x = 2.0, z = 40.7)
  // =========================================================================
  const elevRoot = new THREE.Group();
  elevRoot.name = 'animatedElevator2';
  root.add(elevRoot);

  // Fixed Vertical Hull Guide Rails (spanning Hangar to Flight Deck)
  for (const dx of [-8.2, 8.2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.95, 13.5, 1.05), mats.darkSteel);
    rail.position.set(ELEV2_SPEC.x + dx, 13.5, 24.4);
    elevRoot.add(rail);
  }

  // Flashing Amber Warning Beacons along Flight Deck Edge
  const beaconMat = mats.amberBeacon.clone();
  const beaconMeshes = [];
  for (const bx of [-9.4, -4.6, 4.6, 9.4]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.55, 8), mats.darkSteel);
    post.position.set(ELEV2_SPEC.x + bx, DECK_Y + 0.25, 35.15);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), beaconMat);
    bulb.position.set(ELEV2_SPEC.x + bx, DECK_Y + 0.62, 35.15);
    elevRoot.add(post, bulb);
    beaconMeshes.push(bulb);
  }

  // Moving Elevator 2 Platform Group (y = 20.0 at Flight Deck, y = 11.2 at Hangar Deck)
  const elevPlatform = new THREE.Group();
  elevPlatform.position.set(ELEV2_SPEC.x, DECK_Y, ELEV2_PLAT_Z);
  elevRoot.add(elevPlatform);

  const platSlab = new THREE.Mesh(new THREE.BoxGeometry(21.0, 1.15, 15.2), mats.darkSteel);
  platSlab.position.set(0, -0.58, 0);
  platSlab.castShadow = true;
  platSlab.receiveShadow = true;
  elevPlatform.add(platSlab);

  const underTruss = new THREE.Mesh(new THREE.BoxGeometry(19.2, 1.45, 13.4), mats.hazeMid);
  underTruss.position.set(0, -1.78, -0.8);
  elevPlatform.add(underTruss);

  const safetyBar = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.26, 0.52), mats.yellow);
  safetyBar.position.set(0, 0.12, 7.45);
  elevPlatform.add(safetyBar);

  // Corner warning lights on the moving platform
  for (const cx of [-9.8, 9.8]) {
    const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), beaconMat);
    pBulb.position.set(cx, 0.34, 7.35);
    elevPlatform.add(pBulb);
  }

  // Placeholder silhouette on Elevator 2 (replaced immediately once f14_tomcat.glb loads)
  const elevF14Holder = new THREE.Group();
  elevF14Holder.position.set(0, NIMITZ_SPECS.f14.gearHeightM, -0.4);
  elevF14Holder.rotation.y = -2.42;
  elevPlatform.add(elevF14Holder);

  // Dynamic Articulating Lift Braces (connect hull rail base to moving platform underside!)
  const dynamicBraces = [];
  const braceGeo = new THREE.BoxGeometry(1.05, 1.0, 1.15);
  for (const dx of [-8.2, 8.2]) {
    const brace = new THREE.Mesh(braceGeo, mats.hazeMid);
    elevRoot.add(brace);
    dynamicBraces.push({
      mesh: brace,
      anchor: new THREE.Vector3(ELEV2_SPEC.x + dx, 8.4, 24.4),
      dx
    });
  }

  // Elevator Animation State (t = 1 -> Flight Deck, t = 0 -> Hangar Deck)
  const elevState = {
    t: 1.0,
    target: 1.0,
    speed: 0.22 // ~4.5 seconds one-way smooth ride
  };

  function triggerElevator() {
    elevState.target = elevState.target > 0.5 ? 0.0 : 1.0;
    return elevState.target;
  }

  function setElevatorTarget(dir) {
    elevState.target = dir === 'down' ? 0.0 : 1.0;
  }

  function getElevatorState() {
    const moving = Math.abs(elevState.target - elevState.t) > 0.005;
    return {
      t: elevState.t,
      target: elevState.target,
      moving,
      label: moving
        ? (elevState.target < 0.5 ? 'Fährt ins Hangardeck…' : 'Fährt zum Flugdeck…')
        : (elevState.t < 0.5 ? 'Im Hangardeck (unten)' : 'Auf Flugdeck (oben)')
    };
  }

  const tmpBraceTop = new THREE.Vector3();
  const tmpBraceDir = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function updateElevator(dt, elapsed) {
    const diff = elevState.target - elevState.t;
    const isMoving = Math.abs(diff) > 0.002;
    if (isMoving) {
      const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * elevState.speed);
      elevState.t += step;
    } else {
      elevState.t = elevState.target;
    }

    // Smooth cubic ease-in-out vertical height
    const u = elevState.t;
    const smoothU = u * u * (3 - 2 * u);
    const curY = HANGAR_FLOOR_Y + (DECK_Y - HANGAR_FLOOR_Y) * smoothU;
    elevPlatform.position.y = curY;

    // Update articulating diagonal hydraulic lift struts
    for (const b of dynamicBraces) {
      tmpBraceTop.set(ELEV2_SPEC.x + b.dx, curY - 1.65, ELEV2_PLAT_Z - 1.2);
      tmpBraceDir.subVectors(tmpBraceTop, b.anchor);
      const len = tmpBraceDir.length();
      b.mesh.position.copy(b.anchor).addScaledVector(tmpBraceDir, 0.5);
      b.mesh.scale.set(1, len, 1);
      b.mesh.quaternion.setFromUnitVectors(upAxis, tmpBraceDir.normalize());
    }

    // Flashing yellow warning lights while moving (steady warm glow when lowered)
    const flash = isMoving
      ? (Math.sin(elapsed * 11.5) > 0 ? 1.0 : 0.14)
      : (elevState.t < 0.95 ? 0.55 + 0.25 * Math.sin(elapsed * 3.2) : 0.18);
    beaconMat.color.setRGB(2.5 * flash, 1.55 * flash, 0.12 * flash);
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

    // 1. Mount F-14D onto Animated Elevator 2 platform
    elevF14Holder.clear();
    elevF14Holder.add(makeStaticF14());

    // 2. Park 3 F-14Ds inside the illuminated Hangar Bays 1–3
    hangarJetsGroup.clear();
    const hangarJetY = HANGAR_FLOOR_Y + NIMITZ_SPECS.f14.gearHeightM;
    for (const spot of HANGAR_F14_SPOTS) {
      const jet = makeStaticF14();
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
    const showHangar = a > 0.04;
    hangarGroup.visible = showHangar;

    // Warm interior lights scale up when X-Ray opens the hull/deck
    const lightIntensity = showHangar ? Math.min(1, a * 2.2) * 3.4 : 0;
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
    // 1. Animated Starboard Elevator 2 + articulating struts + amber beacons
    updateElevator(dt, elapsed);

    // 2. Articulated Cat 1 Shooter + Instanced Rainbow Shirts deck crew
    shooter.update(dt, elapsed, machinery);
    instancedCrew.update(elapsed);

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
