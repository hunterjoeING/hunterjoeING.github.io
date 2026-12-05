// USS Nimitz (CVN-68) – Mk 15 Phalanx CIWS 3D Mounts, Ballistics, Missile Waves & Cinema VFX
// Pure Three.js module with strict Object Pooling (InstancedMesh tracers, smoke, sparks, water splashes & explosions).

import * as THREE from 'three';
import { NIMITZ_SPECS, DEG2RAD } from './nz-data.js';

const GRAVITY = 9.81;
const MUZZLE_SPEED = 940.0;        // m/s (authentic M61A1 ~1,050 m/s; 940 gives visible ballistic arc)
const ROUNDS_PER_SEC = 75.0;       // 4,500 rpm
const MAX_AMMO = 1550;             // Standard Mk 15 Block 1B drum
const RELOAD_DURATION = 2.2;       // seconds
const MIN_PITCH_RAD = -25 * DEG2RAD;
const MAX_PITCH_RAD = 85 * DEG2RAD;

const MAX_TRACERS = 280;
const MAX_PUFFS = 340;
const MAX_SPARKS = 180;
const MAX_SPLASHES = 96;
const MAX_MISSILES = 14;
const MAX_FLASHES = 8;

const _tmpV1 = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();
const _tmpV3 = new THREE.Vector3();
const _tmpV4 = new THREE.Vector3();
const _tmpQ = new THREE.Quaternion();
const _tmpM = new THREE.Matrix4();
const _tmpColor = new THREE.Color();
const _unitX = new THREE.Vector3(1, 0, 0);
const _upY = new THREE.Vector3(0, 1, 0);

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Computes world-space unit aim direction from turret yaw (0 = +X, -PI/2 = +Z) & pitch (+Y up).
 */
function aimAnglesToDir(yaw, pitch, out) {
  const cp = Math.cos(pitch);
  out.set(cp * Math.cos(yaw), Math.sin(pitch), -cp * Math.sin(yaw));
  return out;
}

/**
 * Converts a world direction vector to turret (yaw, pitch) angles.
 */
function dirToAimAngles(dx, dy, dz) {
  const horiz = Math.hypot(dx, dz) || 1e-6;
  const yaw = Math.atan2(-dz, dx);
  const pitch = Math.atan2(dy, horiz);
  return { yaw, pitch };
}

/**
 * Iterative ballistic + velocity lead solver (accounts for flight time + gravity drop).
 */
export function solveLeadPoint(origin, targetPos, targetVel, projSpeed = MUZZLE_SPEED, out = new THREE.Vector3()) {
  let t = origin.distanceTo(targetPos) / projSpeed;
  for (let i = 0; i < 3; i++) {
    out.set(
      targetPos.x + targetVel.x * t,
      targetPos.y + targetVel.y * t + 0.5 * GRAVITY * t * t,
      targetPos.z + targetVel.z * t
    );
    t = origin.distanceTo(out) / projSpeed;
  }
  return out;
}

/**
 * Closest squared distance from point P to line segment AB (swept-ray hit check).
 */
function distSqPointToSegment(px, py, pz, ax, ay, az, bx, by, bz) {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const abLenSq = abx * abx + aby * aby + abz * abz;
  let u = abLenSq > 1e-8 ? (apx * abx + apy * aby + apz * abz) / abLenSq : 0;
  u = clamp(u, 0, 1);
  const cx = ax + abx * u - px;
  const cy = ay + aby * u - py;
  const cz = az + abz * u - pz;
  return cx * cx + cy * cy + cz * cz;
}

/**
 * Builds one high-detail Mk 15 Phalanx CIWS mount on a reinforced steel sponson platform.
 */
function buildPhalanxMount(spec, sharedMats) {
  const mountRoot = new THREE.Group();
  mountRoot.position.set(spec.x, spec.y, spec.z);

  // 1. Reinforced Sponson Deck + Under-Brackets + Safety Railings
  const sponsonDeck = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.9, 5.4), sharedMats.hazeMid);
  sponsonDeck.position.set(0, -0.45, 0);
  sponsonDeck.castShadow = true;
  sponsonDeck.receiveShadow = true;
  mountRoot.add(sponsonDeck);

  const hullSign = spec.z >= 0 ? -1 : 1;
  for (const bx of [-2.3, 2.3]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.2, 0.65), sharedMats.hazeDark);
    strut.position.set(bx, -2.5, hullSign * 1.4);
    strut.rotation.x = hullSign * 0.52;
    mountRoot.add(strut);
  }

  // Subtle perimeter safety rail posts on the outboard edge
  const outZ = -hullSign * 2.55;
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.08, 0.08), sharedMats.hazeLight);
  railBar.position.set(0, 0.92, outZ);
  mountRoot.add(railBar);
  for (const rx of [-2.9, -1.0, 1.0, 2.9]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), sharedMats.hazeLight);
    post.position.set(rx, 0.48, outZ);
    mountRoot.add(post);
  }

  // 2. Heavy Barbette Pedestal (stationary base)
  const barbette = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.32, 1.05, 14), sharedMats.hazeGray);
  barbette.position.y = 0.52;
  barbette.castShadow = true;
  barbette.receiveShadow = true;
  mountRoot.add(barbette);

  const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.16, 16), sharedMats.darkSteel);
  collarRing.position.y = 1.08;
  mountRoot.add(collarRing);

  // 3. Azimuth Rotating Yoke (rotates around +Y)
  const yawGroup = new THREE.Group();
  yawGroup.position.y = 1.16;
  mountRoot.add(yawGroup);

  const turntable = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.06, 0.22, 16), sharedMats.hazeMid);
  turntable.position.y = 0.11;
  yawGroup.add(turntable);

  // Twin side trunnion arms flanking gun & radome
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.65, 0.24), sharedMats.hazeGray);
    arm.position.set(-0.08, 0.98, side * 0.84);
    arm.castShadow = true;
    yawGroup.add(arm);

    const hingeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.34, 12), sharedMats.darkSteel);
    hingeCap.rotation.x = Math.PI / 2;
    hingeCap.position.set(0.02, 1.05, side * 0.88);
    yawGroup.add(hingeCap);
  }

  // Underslung 1,550-round cylindrical Ammunition Drum
  const ammoDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 1.38, 16), sharedMats.ammoDrum);
  ammoDrum.rotation.z = Math.PI / 2;
  ammoDrum.position.set(-0.18, 0.62, 0);
  ammoDrum.castShadow = true;
  yawGroup.add(ammoDrum);

  for (const rx of [-0.62, 0.0, 0.62]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 8, 18), sharedMats.darkSteel);
    band.rotation.y = Math.PI / 2;
    band.position.set(-0.18 + rx, 0.62, 0);
    yawGroup.add(band);
  }

  // Feed chute connecting drum to gun breech
  const chute = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.52, 0.36), sharedMats.darkSteel);
  chute.position.set(0.15, 1.06, 0.28);
  yawGroup.add(chute);

  // Side-mounted Block 1B FLIR / Electro-Optical Sensor Pod (starboard side of yoke)
  const flirBracket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.42), sharedMats.hazeMid);
  flirBracket.position.set(0.12, 1.48, 1.08);
  yawGroup.add(flirBracket);

  const flirPod = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.68, 12), sharedMats.hazeLight);
  flirPod.rotation.z = Math.PI / 2;
  flirPod.position.set(0.22, 1.48, 1.28);
  flirPod.castShadow = true;
  yawGroup.add(flirPod);

  const flirLens = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 12), sharedMats.opticsGlass);
  flirLens.rotation.z = Math.PI / 2;
  flirLens.position.set(0.56, 1.48, 1.28);
  yawGroup.add(flirLens);

  // Iconic White Cylindrical Ku-Band Radome ("R2-D2") mounted above the breech
  const domeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.28, 20), sharedMats.darkSteel);
  domeCollar.position.set(-0.16, 1.78, 0);
  yawGroup.add(domeCollar);

  const domeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.67, 0.69, 2.02, 22), sharedMats.radomeWhite);
  domeCyl.position.set(-0.16, 2.88, 0);
  domeCyl.castShadow = true;
  domeCyl.receiveShadow = true;
  yawGroup.add(domeCyl);

  const domeSeam = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.022, 8, 24), sharedMats.hazeLight);
  domeSeam.rotation.x = Math.PI / 2;
  domeSeam.position.set(-0.16, 2.86, 0);
  yawGroup.add(domeSeam);

  const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.67, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), sharedMats.radomeWhite);
  domeCap.position.set(-0.16, 3.88, 0);
  domeCap.castShadow = true;
  yawGroup.add(domeCap);

  const topSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 8), sharedMats.darkSteel);
  topSensor.position.set(-0.16, 4.6, 0);
  yawGroup.add(topSensor);

  // 4. Elevation Gun Assembly (rotates around local Z: +Z rotation pitches +X barrels UP)
  const pitchGroup = new THREE.Group();
  pitchGroup.position.set(0.12, 1.38, 0);
  yawGroup.add(pitchGroup);

  const breech = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.56, 0.62), sharedMats.hazeDark);
  breech.position.set(0.15, 0, 0);
  breech.castShadow = true;
  pitchGroup.add(breech);

  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.52, 12), sharedMats.darkSteel);
  shroud.rotation.z = Math.PI / 2;
  shroud.position.set(0.76, 0, 0);
  pitchGroup.add(shroud);

  // Dedicated per-turret barrel material so heat glow is independent per mount
  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x262d37,
    roughness: 0.34,
    metalness: 0.86,
    emissive: new THREE.Color(0xff3800),
    emissiveIntensity: 0.0
  });

  // 6-Barrel M61A1 Vulcan Rotating Cluster
  const barrelSpinGroup = new THREE.Group();
  barrelSpinGroup.position.set(0.85, 0, 0);
  pitchGroup.add(barrelSpinGroup);

  const barrelGeo = new THREE.CylinderGeometry(0.024, 0.027, 2.38, 8);
  barrelGeo.rotateZ(Math.PI / 2);
  const clusterRadius = 0.095;
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const bMesh = new THREE.Mesh(barrelGeo, barrelMat);
    bMesh.position.set(1.18, Math.cos(ang) * clusterRadius, Math.sin(ang) * clusterRadius);
    bMesh.castShadow = true;
    barrelSpinGroup.add(bMesh);
  }

  // Central rotor shaft & 2 muzzle/mid barrel clamp rings
  const rotorShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.22, 8), sharedMats.darkSteel);
  rotorShaft.rotation.z = Math.PI / 2;
  rotorShaft.position.x = 1.12;
  barrelSpinGroup.add(rotorShaft);

  for (const cx of [1.15, 2.22]) {
    const clampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.142, 0.085, 16), sharedMats.darkSteel);
    clampRing.rotation.z = Math.PI / 2;
    clampRing.position.x = cx;
    barrelSpinGroup.add(clampRing);
  }

  // 5. Star-Shaped 3D Muzzle Flash + Dynamic Radome Illumination PointLight
  const muzzleFlashGroup = new THREE.Group();
  muzzleFlashGroup.position.set(3.26, 0, 0);
  muzzleFlashGroup.visible = false;
  pitchGroup.add(muzzleFlashGroup);

  const flashMatCore = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.2, 2.8, 0.9),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
  const flashMatOuter = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.2, 1.3, 0.25),
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });

  // Forward jet cone + 3 intersecting star planes
  const flashCone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.65, 8, 1, true), flashMatOuter);
  flashCone.rotation.z = -Math.PI / 2;
  flashCone.position.x = 0.72;
  muzzleFlashGroup.add(flashCone);

  const starGeo = new THREE.PlaneGeometry(1.15, 0.42);
  for (let s = 0; s < 3; s++) {
    const p = new THREE.Mesh(starGeo, flashMatCore);
    p.rotation.x = (s * Math.PI) / 3;
    p.position.x = 0.32;
    muzzleFlashGroup.add(p);
  }

  // Dynamic light only on primary turret + subtle on others (keeps WebGL shader uniforms fast)
  let muzzleLight = null;
  if (spec.isPrimary) {
    muzzleLight = new THREE.PointLight(0xffb44c, 0, 22, 1.6);
    muzzleLight.position.set(3.4, 0.2, 0);
    pitchGroup.add(muzzleLight);
  }

  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.position.set(3.26, 0, 0);
  pitchGroup.add(muzzleAnchor);

  return {
    spec,
    root: mountRoot,
    yawGroup,
    pitchGroup,
    barrelSpinGroup,
    barrelMat,
    muzzleFlashGroup,
    muzzleLight,
    muzzleAnchor,
    yaw: spec.baseYawRad,
    pitch: 0.14,
    targetYaw: spec.baseYawRad,
    targetPitch: 0.14,
    spinRate: 0,
    heat: 0,
    overheated: false,
    overheatTimer: 0,
    firing: false,
    fireAccum: 0,
    recoilKick: 0
  };
}

/**
 * Builds one detailed pooled 3D Anti-Ship Missile mesh (fuselage, fins, HDR thruster plume).
 */
function buildMissileMesh(mats) {
  const g = new THREE.Group();
  g.visible = false;

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 5.1, 10), mats.missileBody);
  body.rotation.z = Math.PI / 2;
  g.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.45, 10), mats.missileNose);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = 3.25;
  g.add(nose);

  // Mid-body wings (cruciform)
  const midFinH = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 2.25), mats.missileFin);
  midFinH.position.x = 0.25;
  const midFinV = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.25, 0.06), mats.missileFin);
  midFinV.position.x = 0.25;
  g.add(midFinH, midFinV);

  // Tail control fins
  const tailFinH = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 1.55), mats.missileFin);
  tailFinH.position.x = -2.15;
  const tailFinV = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.55, 0.06), mats.missileFin);
  tailFinV.position.x = -2.15;
  g.add(tailFinH, tailFinV);

  // Bright HDR Rocket Engine Flame Cone + Visibility Glow Core
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 4.6, 8, 1, true), mats.missileFlame);
  flame.rotation.z = Math.PI / 2;
  flame.position.x = -4.85;
  g.add(flame);

  const flare = new THREE.Mesh(new THREE.SphereGeometry(0.72, 8, 8), mats.missileFlare);
  flare.position.x = -2.85;
  g.add(flare);

  return { group: g, flame, flare };
}

/**
 * Main factory: creates the complete Phalanx CIWS 3D turret array + combat/VFX simulator.
 */
export function createNimitzCIWS(scene, audio) {
  const root = new THREE.Group();
  root.name = 'nimitzCIWS';
  scene.add(root);

  // Shared PBR Materials
  const sharedMats = {
    hazeGray: new THREE.MeshStandardMaterial({ color: 0x778391, roughness: 0.68, metalness: 0.22 }),
    hazeMid: new THREE.MeshStandardMaterial({ color: 0x626e7c, roughness: 0.72, metalness: 0.24 }),
    hazeLight: new THREE.MeshStandardMaterial({ color: 0x93a0ae, roughness: 0.62, metalness: 0.18 }),
    hazeDark: new THREE.MeshStandardMaterial({ color: 0x454f5b, roughness: 0.68, metalness: 0.32 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x262e38, roughness: 0.48, metalness: 0.74 }),
    ammoDrum: new THREE.MeshStandardMaterial({ color: 0x4b5552, roughness: 0.56, metalness: 0.45 }),
    radomeWhite: new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.34, metalness: 0.06 }),
    opticsGlass: new THREE.MeshStandardMaterial({ color: 0x0b1726, roughness: 0.1, metalness: 0.92 }),
    missileBody: new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.38, metalness: 0.28 }),
    missileNose: new THREE.MeshStandardMaterial({ color: 0xc83228, roughness: 0.42, metalness: 0.2 }),
    missileFin: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 }),
    missileFlame: new THREE.MeshBasicMaterial({
      color: new THREE.Color(4.2, 1.55, 0.22),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    }),
    missileFlare: new THREE.MeshBasicMaterial({
      color: new THREE.Color(3.6, 1.85, 0.45),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  };

  // =========================================================================
  // 1. THREE DETAILED MK 15 PHALANX CIWS TURRETS
  // =========================================================================
  const turrets = NIMITZ_SPECS.ciws.map((spec) => {
    const t = buildPhalanxMount(spec, sharedMats);
    root.add(t.root);
    return t;
  });
  const primaryTurret = turrets[0];

  // =========================================================================
  // 2. OBJECT-POOLED VFX (TRACERS, SMOKE/FIRE PUFFS, SPARKS, SPLASHES, FLASHES)
  // =========================================================================
  // 2A. Glowing Tracer Streaks InstancedMesh
  const tracerGeo = new THREE.BoxGeometry(1.0, 0.16, 0.16);
  const tracerMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.6, 2.2, 0.65),
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const tracerInst = new THREE.InstancedMesh(tracerGeo, tracerMat, MAX_TRACERS);
  tracerInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  tracerInst.frustumCulled = false;
  root.add(tracerInst);

  const tracers = Array.from({ length: MAX_TRACERS }, () => ({
    active: false,
    pos: new THREE.Vector3(),
    prevPos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    maxAge: 2.6,
    ownerIdx: 0
  }));
  let tracerCursor = 0;

  // 2B. Smoke, Fireball & Spray Puff Pool InstancedMesh
  const puffGeo = new THREE.IcosahedronGeometry(1.0, 1);
  const puffMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const puffInst = new THREE.InstancedMesh(puffGeo, puffMat, MAX_PUFFS);
  puffInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  puffInst.frustumCulled = false;
  root.add(puffInst);

  const puffs = Array.from({ length: MAX_PUFFS }, () => ({
    active: false,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    maxAge: 1.0,
    startScale: 1,
    endScale: 3,
    r: 1,
    g: 1,
    b: 1,
    fadeR: 0.5,
    fadeG: 0.5,
    fadeB: 0.5
  }));
  let puffCursor = 0;

  // 2C. Glowing Debris Sparks Pool InstancedMesh
  const sparkGeo = new THREE.BoxGeometry(1.4, 0.18, 0.18);
  const sparkMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.8, 1.75, 0.35),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const sparkInst = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
  sparkInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sparkInst.frustumCulled = false;
  root.add(sparkInst);

  const sparks = Array.from({ length: MAX_SPARKS }, () => ({
    active: false,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    maxAge: 0.9
  }));
  let sparkCursor = 0;

  // 2D. Water Splashes (vertical spray plume + expanding surface foam ring)
  const splashPlumeGeo = new THREE.ConeGeometry(0.9, 1.0, 7);
  splashPlumeGeo.translate(0, 0.5, 0);
  const splashMat = new THREE.MeshBasicMaterial({
    color: 0xeef8ff,
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });
  const splashPlumeInst = new THREE.InstancedMesh(splashPlumeGeo, splashMat, MAX_SPLASHES);
  splashPlumeInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  splashPlumeInst.frustumCulled = false;
  root.add(splashPlumeInst);

  const splashRingGeo = new THREE.RingGeometry(0.65, 1.0, 14);
  splashRingGeo.rotateX(-Math.PI / 2);
  const splashRingInst = new THREE.InstancedMesh(splashRingGeo, splashMat, MAX_SPLASHES);
  splashRingInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  splashRingInst.frustumCulled = false;
  root.add(splashRingInst);

  const splashes = Array.from({ length: MAX_SPLASHES }, () => ({
    active: false,
    x: 0,
    z: 0,
    age: 0,
    maxAge: 0.85,
    maxHeight: 8,
    maxRadius: 5
  }));
  let splashCursor = 0;

  // Hide all pooled InstancedMesh slots initially (scale 0) so explainer/play modes stay spotless
  _tmpM.makeScale(0, 0, 0);
  for (let i = 0; i < MAX_TRACERS; i++) tracerInst.setMatrixAt(i, _tmpM);
  for (let i = 0; i < MAX_PUFFS; i++) puffInst.setMatrixAt(i, _tmpM);
  for (let i = 0; i < MAX_SPARKS; i++) sparkInst.setMatrixAt(i, _tmpM);
  for (let i = 0; i < MAX_SPLASHES; i++) {
    splashPlumeInst.setMatrixAt(i, _tmpM);
    splashRingInst.setMatrixAt(i, _tmpM);
  }
  tracerInst.instanceMatrix.needsUpdate = true;
  puffInst.instanceMatrix.needsUpdate = true;
  sparkInst.instanceMatrix.needsUpdate = true;
  splashPlumeInst.instanceMatrix.needsUpdate = true;
  splashRingInst.instanceMatrix.needsUpdate = true;

  // 2E. HDR Blast Flash Cores + 2 Pooled Explosion Lights
  const flashCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.5, 3.1, 1.15),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const flashes = Array.from({ length: MAX_FLASHES }, (_, idx) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 10), flashCoreMat.clone());
    mesh.visible = false;
    root.add(mesh);
    let light = null;
    if (idx < 2) {
      light = new THREE.PointLight(0xffa94d, 0, 180, 1.4);
      root.add(light);
    }
    return { active: false, mesh, light, age: 0, maxAge: 0.42, maxRadius: 16 };
  });
  let flashCursor = 0;

  // 2F. Pooled 3D Missiles
  const missiles = Array.from({ length: MAX_MISSILES }, (_, id) => {
    const built = buildMissileMesh(sharedMats);
    root.add(built.group);
    return {
      id: id + 1,
      active: false,
      type: 'sea_skimmer', // 'sea_skimmer' | 'high_diver'
      group: built.group,
      flame: built.flame,
      flare: built.flare,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      speed: 140,
      hp: 2,
      age: 0,
      weavePhase: 0,
      weaveAmp: 12,
      cruiseAlt: 9,
      smokeAccum: 0,
      sprayAccum: 0,
      leadPos: new THREE.Vector3()
    };
  });

  // =========================================================================
  // 3. VFX SPAWN HELPERS (ZERO ALLOCATIONS)
  // =========================================================================
  function spawnPuff(x, y, z, vx, vy, vz, startScale, endScale, maxAge, r, g, b, fr = r, fg = g, fb = b) {
    const p = puffs[puffCursor];
    puffCursor = (puffCursor + 1) % MAX_PUFFS;
    p.active = true;
    p.pos.set(x, y, z);
    p.vel.set(vx, vy, vz);
    p.age = 0;
    p.maxAge = maxAge;
    p.startScale = startScale;
    p.endScale = endScale;
    p.r = r; p.g = g; p.b = b;
    p.fadeR = fr; p.fadeG = fg; p.fadeB = fb;
  }

  function spawnSpark(x, y, z, vx, vy, vz, maxAge) {
    const s = sparks[sparkCursor];
    sparkCursor = (sparkCursor + 1) % MAX_SPARKS;
    s.active = true;
    s.pos.set(x, y, z);
    s.vel.set(vx, vy, vz);
    s.age = 0;
    s.maxAge = maxAge;
  }

  function spawnSplash(x, z, maxHeight = 9, maxRadius = 5.5, maxAge = 0.85) {
    const sp = splashes[splashCursor];
    splashCursor = (splashCursor + 1) % MAX_SPLASHES;
    sp.active = true;
    sp.x = x;
    sp.z = z;
    sp.age = 0;
    sp.maxAge = maxAge;
    sp.maxHeight = maxHeight;
    sp.maxRadius = maxRadius;
  }

  function spawnExplosion(pos, isShipImpact = false) {
    const scale = isShipImpact ? 1.55 : 1.0;

    // 1. Bright white-yellow flash core
    const fl = flashes[flashCursor];
    flashCursor = (flashCursor + 1) % MAX_FLASHES;
    fl.active = true;
    fl.age = 0;
    fl.maxAge = isShipImpact ? 0.55 : 0.38;
    fl.maxRadius = 15 * scale;
    fl.mesh.position.copy(pos);
    fl.mesh.visible = true;
    if (fl.light) fl.light.position.copy(pos);

    // 2. Expanding orange-red fireballs
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2;
      const el = (Math.random() - 0.35) * 1.4;
      const spd = (8 + Math.random() * 18) * scale;
      spawnPuff(
        pos.x + (Math.random() - 0.5) * 3,
        pos.y + (Math.random() - 0.5) * 3,
        pos.z + (Math.random() - 0.5) * 3,
        Math.cos(a) * Math.cos(el) * spd,
        Math.sin(el) * spd + 4,
        Math.sin(a) * Math.cos(el) * spd,
        3.2 * scale, 12.5 * scale, 0.65 + Math.random() * 0.35,
        1.0, 0.48, 0.1,
        0.16, 0.16, 0.18
      );
    }

    // 3. Rising dark smoke cloud
    const smokeCount = isShipImpact ? 14 : 9;
    for (let i = 0; i < smokeCount; i++) {
      spawnPuff(
        pos.x + (Math.random() - 0.5) * 6,
        pos.y + (Math.random() - 0.5) * 4,
        pos.z + (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 12,
        6 + Math.random() * 11,
        (Math.random() - 0.5) * 12,
        4.2 * scale, 18.0 * scale, 1.9 + Math.random() * 1.2,
        0.22, 0.23, 0.26,
        0.12, 0.13, 0.15
      );
    }

    // 4. Glowing debris sparks
    const sparkCount = isShipImpact ? 24 : 18;
    for (let i = 0; i < sparkCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.25) * Math.PI * 0.8;
      const spd = (35 + Math.random() * 68) * scale;
      spawnSpark(
        pos.x, pos.y, pos.z,
        Math.cos(theta) * Math.cos(phi) * spd,
        Math.sin(phi) * spd + 14,
        Math.sin(theta) * Math.cos(phi) * spd,
        0.6 + Math.random() * 0.7
      );
    }

    // 5. Sea shockwave ring if close to water surface
    if (pos.y < 28) {
      spawnSplash(pos.x, pos.z, 18 * scale, 22 * scale, 1.35);
    }

    const dist = primaryTurret.root.position.distanceTo(pos);
    if (isShipImpact) {
      audio?.playShipHit?.();
      combat.cameraShake = Math.max(combat.cameraShake, 1.0);
    } else {
      audio?.playExplosion?.(dist);
      combat.cameraShake = Math.max(combat.cameraShake, clamp(280 / Math.max(80, dist), 0.12, 0.55));
    }
  }

  function spawnTracer(turret, turretIdx) {
    turret.muzzleAnchor.getWorldPosition(_tmpV1);
    aimAnglesToDir(turret.yaw, turret.pitch, _tmpV2);

    // Authentic tight M61A1 dispersion (~8 mrad cone)
    const spread = 0.0085;
    _tmpV2.x += (Math.random() - 0.5) * spread;
    _tmpV2.y += (Math.random() - 0.5) * spread;
    _tmpV2.z += (Math.random() - 0.5) * spread;
    _tmpV2.normalize();

    const tr = tracers[tracerCursor];
    tracerCursor = (tracerCursor + 1) % MAX_TRACERS;
    tr.active = true;
    tr.pos.copy(_tmpV1);
    tr.prevPos.copy(_tmpV1);
    tr.vel.copy(_tmpV2).multiplyScalar(MUZZLE_SPEED);
    tr.age = 0;
    tr.maxAge = 2.65;
    tr.ownerIdx = turretIdx;

    // Subtle gunsmoke puff at muzzle (every ~5th round)
    if (Math.random() < 0.22) {
      spawnPuff(
        _tmpV1.x + _tmpV2.x * 0.6,
        _tmpV1.y + _tmpV2.y * 0.6,
        _tmpV1.z + _tmpV2.z * 0.6,
        _tmpV2.x * 6 + (Math.random() - 0.5) * 2.5,
        2.2 + Math.random() * 2.0,
        _tmpV2.z * 6 + (Math.random() - 0.5) * 2.5,
        0.38, 2.2, 0.65,
        0.78, 0.80, 0.84,
        0.55, 0.58, 0.62
      );
    }
  }

  // =========================================================================
  // 4. COMBAT & WAVE STATE
  // =========================================================================
  const combat = {
    active: false,
    subMode: 'auto', // 'auto' | 'manual'
    wave: 1,
    kills: 0,
    hullIntegrity: 3,
    maxHullIntegrity: 3,
    ammo: MAX_AMMO,
    reloading: false,
    reloadTimer: 0,
    waveState: 'intermission', // 'intermission' | 'active' | 'gameover'
    waveTimer: 1.4,
    spawnQueue: [],
    spawnTimer: 0,
    bannerText: '',
    bannerSub: '',
    bannerTimer: 0,
    hitMarkerTimer: 0,
    damageFlashTimer: 0,
    cameraShake: 0,
    manualYawOffset: 0.0,
    manualPitch: 0.10,
    manualFireHeld: false,
    primaryTargetId: -1
  };

  function clearProjectilesAndMissiles() {
    for (const m of missiles) {
      m.active = false;
      m.group.visible = false;
    }
    _tmpM.makeScale(0, 0, 0);
    for (let i = 0; i < MAX_TRACERS; i++) {
      tracers[i].active = false;
      tracerInst.setMatrixAt(i, _tmpM);
    }
    for (let i = 0; i < MAX_PUFFS; i++) {
      puffs[i].active = false;
      puffInst.setMatrixAt(i, _tmpM);
    }
    for (let i = 0; i < MAX_SPARKS; i++) {
      sparks[i].active = false;
      sparkInst.setMatrixAt(i, _tmpM);
    }
    for (let i = 0; i < MAX_SPLASHES; i++) {
      splashes[i].active = false;
      splashPlumeInst.setMatrixAt(i, _tmpM);
      splashRingInst.setMatrixAt(i, _tmpM);
    }
    tracerInst.instanceMatrix.needsUpdate = true;
    puffInst.instanceMatrix.needsUpdate = true;
    sparkInst.instanceMatrix.needsUpdate = true;
    splashPlumeInst.instanceMatrix.needsUpdate = true;
    splashRingInst.instanceMatrix.needsUpdate = true;
    for (const fl of flashes) {
      fl.active = false;
      fl.mesh.visible = false;
      if (fl.light) fl.light.intensity = 0;
    }
  }

  function buildWaveQueue(waveNum) {
    const queue = [];
    if (waveNum === 1) {
      // Wave 1: 3 Sea-Skimmers spaced nicely
      for (let i = 0; i < 3; i++) {
        queue.push({ type: 'sea_skimmer', delay: i === 0 ? 0.4 : 2.3, speed: 122 + i * 5 });
      }
    } else if (waveNum === 2) {
      // Wave 2: 5 Mixed (Sea-Skimmers + High-Divers)
      const types = ['sea_skimmer', 'high_diver', 'sea_skimmer', 'high_diver', 'sea_skimmer'];
      types.forEach((type, i) => {
        queue.push({ type, delay: i === 0 ? 0.5 : 1.75, speed: 138 + i * 5 });
      });
    } else {
      // Wave 3+: Escalating dense salvo including fast High-Divers
      const count = Math.min(11, 5 + waveNum);
      for (let i = 0; i < count; i++) {
        const isDiver = i % 3 === 1 || (waveNum >= 4 && i % 2 === 0);
        queue.push({
          type: isDiver ? 'high_diver' : 'sea_skimmer',
          delay: i === 0 ? 0.45 : Math.max(0.85, 1.55 - waveNum * 0.12),
          speed: Math.min(198, 146 + waveNum * 8 + Math.random() * 14)
        });
      }
    }
    return queue;
  }

  function spawnMissile(entry) {
    const m = missiles.find((x) => !x.active);
    if (!m) return;

    const baseYaw = primaryTurret.spec.baseYawRad;
    // Spawn within Turm 1's wide starboard-bow open sea sector (±54° around baseYaw)
    const sectorOffset = (Math.random() - 0.5) * 1.75;
    const approachAngle = baseYaw + sectorOffset;
    const dist = entry.type === 'high_diver' ? 1680 + Math.random() * 340 : 1480 + Math.random() * 380;
    const startY = entry.type === 'high_diver' ? 235 + Math.random() * 125 : 7.5 + Math.random() * 5.0;

    // Target point on Nimitz bow/island/hull near primary sector
    const tx = 35 + (Math.random() - 0.5) * 130;
    const ty = entry.type === 'high_diver' ? 21.0 : 13.5;
    const tz = 18 + (Math.random() - 0.5) * 12;

    const dirX = Math.cos(approachAngle);
    const dirZ = -Math.sin(approachAngle);

    m.active = true;
    m.type = entry.type;
    m.pos.set(tx + dirX * dist, startY, tz + dirZ * dist);
    m.targetPos.set(tx, ty, tz);
    m.speed = entry.speed;
    m.hp = 2;
    m.age = 0;
    m.weavePhase = Math.random() * Math.PI * 2;
    m.weaveAmp = entry.type === 'sea_skimmer' ? 10 + Math.random() * 10 : 4;
    m.cruiseAlt = startY;
    m.smokeAccum = 0;
    m.sprayAccum = 0;
    m.group.visible = true;

    _tmpV1.subVectors(m.targetPos, m.pos).normalize();
    m.vel.copy(_tmpV1).multiplyScalar(m.speed);
    audio?.playRadarLock?.();
  }

  function startWave(waveNum) {
    combat.wave = waveNum;
    combat.waveState = 'active';
    combat.spawnQueue = buildWaveQueue(waveNum);
    combat.spawnTimer = 0.2;
    combat.ammo = MAX_AMMO;
    combat.reloading = false;
    combat.reloadTimer = 0;
    combat.bannerText = `WELLE ${waveNum} · ANFLUG ERKANNT`;
    combat.bannerSub = waveNum === 1
      ? 'Sea-Skimmer im Tiefflug – auf Vorhaltepunkt (⊕) zielen!'
      : waveNum === 2
        ? 'Gemischte Salve: Sea-Skimmer & High-Diver!'
        : `Dichte Angriffswelle (${combat.spawnQueue.length} Flugkörper)`;
    combat.bannerTimer = 3.2;
  }

  function resetCombat(subMode = combat.subMode) {
    combat.subMode = subMode;
    combat.wave = 1;
    combat.kills = 0;
    combat.hullIntegrity = combat.maxHullIntegrity;
    combat.ammo = MAX_AMMO;
    combat.reloading = false;
    combat.reloadTimer = 0;
    combat.waveState = 'intermission';
    combat.waveTimer = 1.0;
    combat.spawnQueue = [];
    combat.hitMarkerTimer = 0;
    combat.damageFlashTimer = 0;
    combat.cameraShake = 0;
    combat.manualYawOffset = 0;
    combat.manualPitch = 0.08;
    combat.manualFireHeld = false;
    clearProjectilesAndMissiles();

    for (const t of turrets) {
      t.yaw = t.spec.baseYawRad;
      t.pitch = 0.1;
      t.targetYaw = t.spec.baseYawRad;
      t.targetPitch = 0.1;
      t.heat = 0;
      t.overheated = false;
      t.firing = false;
      t.spinRate = 0;
    }

    combat.bannerText = subMode === 'auto' ? 'AUTONOMER RADAR-MODUS' : 'MANUELLE CIWS-ABWEHR';
    combat.bannerSub = subMode === 'auto'
      ? 'Ku-Band-Radar erfasst & bekämpft Raketensalven selbstständig'
      : 'Ziele auf den bernsteinfarbenen Vorhaltepunkt (⊕) · Feuer halten!';
    combat.bannerTimer = 2.8;
  }

  function setActive(isActive, subMode) {
    combat.active = isActive;
    if (isActive) {
      resetCombat(subMode || combat.subMode);
    } else {
      clearProjectilesAndMissiles();
      for (const t of turrets) {
        t.firing = false;
        t.muzzleFlashGroup.visible = false;
        if (t.muzzleLight) t.muzzleLight.intensity = 0;
      }
      audio?.updateCiws?.(false, 0, false);
    }
  }

  function setSubMode(subMode) {
    if (combat.subMode === subMode && combat.waveState !== 'gameover') return;
    resetCombat(subMode);
  }

  // =========================================================================
  // 5. TURRET KINEMATICS, AUTONOMOUS AI & BALLISTIC SIMULATION STEP
  // =========================================================================
  function findBestTargetForTurret(turret) {
    let best = null;
    let bestScore = Infinity;
    const origin = turret.root.position;
    for (const m of missiles) {
      if (!m.active) continue;
      const dx = m.pos.x - origin.x;
      const dy = m.pos.y - (origin.y + 2.5);
      const dz = m.pos.z - origin.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 2250) continue;
      const { yaw, pitch } = dirToAimAngles(dx, dy, dz);
      const yawOff = wrapAngle(yaw - turret.spec.baseYawRad);
      if (yawOff < turret.spec.minYawOffset || yawOff > turret.spec.maxYawOffset) continue;
      if (pitch < MIN_PITCH_RAD || pitch > MAX_PITCH_RAD) continue;
      // Prioritize closest time-to-impact
      const tti = dist / m.speed;
      if (tti < bestScore) {
        bestScore = tti;
        best = m;
      }
    }
    return best;
  }

  function updateTurret(turret, idx, dt, elapsed) {
    let wantsFire = false;

    if (!combat.active) {
      // Explainer / Play mode: gentle lifelike Ku-Band radar scan sweep
      turret.targetYaw = turret.spec.baseYawRad + Math.sin(elapsed * 0.35 + idx * 2.1) * 0.42;
      turret.targetPitch = 0.16 + Math.sin(elapsed * 0.55 + idx) * 0.08;
      turret.firing = false;
    } else if (idx === 0 && combat.subMode === 'manual') {
      // Primary Turret: Manual Player Control
      const clampedOff = clamp(combat.manualYawOffset, turret.spec.minYawOffset, turret.spec.maxYawOffset);
      turret.targetYaw = turret.spec.baseYawRad + clampedOff;
      turret.targetPitch = clamp(combat.manualPitch, MIN_PITCH_RAD, MAX_PITCH_RAD);
      wantsFire = combat.manualFireHeld && combat.waveState !== 'gameover' && !combat.reloading && combat.ammo > 0 && !turret.overheated;
    } else {
      // Autonomous Ku-Band Radar Fire Control (Turm 1 in auto mode, plus supporting turrets 2 & 3!)
      const isSupport = idx > 0 && combat.subMode === 'manual';
      const target = isSupport ? null : findBestTargetForTurret(turret);
      if (idx === 0) combat.primaryTargetId = target ? target.id : -1;

      if (target) {
        turret.muzzleAnchor.getWorldPosition(_tmpV1);
        solveLeadPoint(_tmpV1, target.pos, target.vel, MUZZLE_SPEED, _tmpV2);
        const dx = _tmpV2.x - turret.root.position.x;
        const dy = _tmpV2.y - (turret.root.position.y + 2.54);
        const dz = _tmpV2.z - turret.root.position.z;
        const ang = dirToAimAngles(dx, dy, dz);
        const yawOff = clamp(wrapAngle(ang.yaw - turret.spec.baseYawRad), turret.spec.minYawOffset, turret.spec.maxYawOffset);
        turret.targetYaw = turret.spec.baseYawRad + yawOff;
        turret.targetPitch = clamp(ang.pitch, MIN_PITCH_RAD, MAX_PITCH_RAD);

        const yawErr = Math.abs(wrapAngle(turret.targetYaw - turret.yaw));
        const pitchErr = Math.abs(turret.targetPitch - turret.pitch);
        const dist = _tmpV1.distanceTo(target.pos);
        const canEngage = dist < 1780 && yawErr < 0.068 && pitchErr < 0.068 && !turret.overheated;
        if (idx === 0) {
          wantsFire = canEngage && !combat.reloading && combat.ammo > 0;
        } else {
          wantsFire = canEngage;
        }
      } else {
        // Radar search scan
        turret.targetYaw = turret.spec.baseYawRad + Math.sin(elapsed * 0.9 + idx * 1.7) * 0.45;
        turret.targetPitch = 0.14 + Math.sin(elapsed * 1.2 + idx) * 0.06;
      }
    }

    // Smooth two-axis turret kinematics with realistic slew rate & damping
    const maxSlew = combat.active ? (idx === 0 && combat.subMode === 'manual' ? 3.8 : 2.9) : 0.9;
    const dyaw = wrapAngle(turret.targetYaw - turret.yaw);
    const dpitch = turret.targetPitch - turret.pitch;
    const stepYaw = clamp(dyaw * Math.min(1, dt * 13), -maxSlew * dt, maxSlew * dt);
    const stepPitch = clamp(dpitch * Math.min(1, dt * 13), -maxSlew * dt, maxSlew * dt);
    turret.yaw = wrapAngle(turret.yaw + stepYaw);
    turret.pitch = clamp(turret.pitch + stepPitch, MIN_PITCH_RAD, MAX_PITCH_RAD);

    turret.yawGroup.rotation.y = turret.yaw;
    turret.pitchGroup.rotation.z = turret.pitch;

    // Barrel spin-up / spin-down & Vulcan heat simulation
    turret.firing = wantsFire;
    if (turret.overheated) {
      turret.overheatTimer -= dt;
      turret.heat = Math.max(0, turret.heat - dt * 0.46);
      if (turret.overheatTimer <= 0 || turret.heat <= 0.18) {
        turret.overheated = false;
      }
    } else if (wantsFire) {
      turret.heat = Math.min(1, turret.heat + dt * 0.23);
      if (turret.heat >= 1.0) {
        turret.overheated = true;
        turret.overheatTimer = 1.8;
        turret.firing = false;
      }
    } else {
      turret.heat = Math.max(0, turret.heat - dt * 0.36);
    }

    // Barrel rotation (fast spin-up, smooth inertia coast-down)
    const targetSpin = turret.firing ? 46.0 : 0.0;
    const spinAccel = turret.firing ? 11.5 : 2.6;
    turret.spinRate += (targetSpin - turret.spinRate) * Math.min(1, dt * spinAccel);
    turret.barrelSpinGroup.rotation.x += turret.spinRate * dt;

    // Subtle cherry-orange barrel heat glow (blooms above ~0.55)
    const heatGlow = turret.heat > 0.22 ? Math.pow((turret.heat - 0.22) / 0.78, 1.5) * 2.4 : 0;
    turret.barrelMat.emissiveIntensity = heatGlow;

    // Emit high-rate Vulcan tracer rounds + muzzle flash
    if (turret.firing) {
      turret.fireAccum += dt * ROUNDS_PER_SEC;
      let spawnedAny = false;
      // Cap per-frame visual spawns to 4 while accurately deducting ammo at 75 rps
      let roundsThisFrame = Math.floor(turret.fireAccum);
      if (roundsThisFrame > 0) {
        turret.fireAccum -= roundsThisFrame;
        if (idx === 0) {
          combat.ammo = Math.max(0, combat.ammo - roundsThisFrame);
          if (combat.ammo <= 0 && !combat.reloading) {
            combat.reloading = true;
            combat.reloadTimer = RELOAD_DURATION;
          }
        }
        const visualSpawns = Math.min(3, roundsThisFrame);
        for (let r = 0; r < visualSpawns; r++) {
          spawnTracer(turret, idx);
          spawnedAny = true;
        }
      }
      turret.muzzleFlashGroup.visible = true;
      turret.muzzleFlashGroup.rotation.x = Math.random() * Math.PI * 2;
      const fs = 0.78 + Math.random() * 0.62;
      turret.muzzleFlashGroup.scale.set(fs, fs, fs);
      if (turret.muzzleLight) {
        turret.muzzleLight.intensity = 10 + Math.random() * 11;
      }
      if (idx === 0 && spawnedAny) {
        turret.recoilKick = 1.0;
      }
    } else {
      turret.fireAccum = 0;
      turret.muzzleFlashGroup.visible = false;
      if (turret.muzzleLight) {
        turret.muzzleLight.intensity *= Math.max(0, 1 - dt * 24);
      }
      turret.recoilKick *= Math.max(0, 1 - dt * 16);
    }
  }

  function updateMissiles(dt) {
    let activeCount = 0;
    primaryTurret.muzzleAnchor.getWorldPosition(_tmpV4);

    for (const m of missiles) {
      if (!m.active) continue;
      activeCount++;
      m.age += dt;

      // Vector toward target on carrier
      _tmpV1.subVectors(m.targetPos, m.pos);
      const dist = _tmpV1.length();

      if (dist < 34) {
        // Carrier hull impact!
        m.active = false;
        m.group.visible = false;
        spawnExplosion(m.pos, true);
        if (combat.subMode === 'manual' && combat.waveState !== 'gameover') {
          combat.hullIntegrity = Math.max(0, combat.hullIntegrity - 1);
          combat.damageFlashTimer = 0.65;
          if (combat.hullIntegrity <= 0) {
            combat.waveState = 'gameover';
            combat.bannerText = 'TRÄGER SCHWER BESCHÄDIGT';
            combat.bannerSub = `Abgewehrt: ${combat.kills} Raketen · Welle ${combat.wave}`;
            combat.bannerTimer = 999;
          }
        }
        continue;
      }

      // Compute flight profile velocity
      const horizDist = Math.hypot(_tmpV1.x, _tmpV1.z) || 1;
      let desiredDirX = _tmpV1.x / dist;
      let desiredDirY = _tmpV1.y / dist;
      let desiredDirZ = _tmpV1.z / dist;

      if (m.type === 'sea_skimmer') {
        // Skim 6–13 m above waves with subtle evasive weave, then pop slightly on terminal approach
        const targetAlt = horizDist > 220 ? m.cruiseAlt + Math.sin(m.age * 2.1 + m.weavePhase) * 2.0 : m.targetPos.y;
        const altErr = targetAlt - m.pos.y;
        // Lateral perpendicular weave
        const perpX = -_tmpV1.z / horizDist;
        const perpZ = _tmpV1.x / horizDist;
        const weave = Math.cos(m.age * 1.45 + m.weavePhase) * (horizDist > 240 ? 0.11 : 0.02);
        desiredDirX = _tmpV1.x / horizDist + perpX * weave;
        desiredDirZ = _tmpV1.z / horizDist + perpZ * weave;
        desiredDirY = clamp(altErr * 0.045, -0.22, 0.28);
      } else {
        // High-diver: stays high until ~750 m out, then pitches into dramatic steep dive!
        if (horizDist > 760) {
          desiredDirY = clamp((m.cruiseAlt - m.pos.y) * 0.03, -0.1, 0.1);
        } else {
          desiredDirY = _tmpV1.y / dist;
        }
      }

      _tmpV2.set(desiredDirX, desiredDirY, desiredDirZ).normalize().multiplyScalar(m.speed);
      m.vel.lerp(_tmpV2, Math.min(1, dt * 3.8));
      m.pos.addScaledVector(m.vel, dt);
      m.pos.y = Math.max(4.5, m.pos.y);

      // Orient 3D missile mesh along velocity (+X forward)
      m.group.position.copy(m.pos);
      _tmpV3.copy(m.vel).normalize();
      _tmpQ.setFromUnitVectors(_unitX, _tmpV3);
      m.group.quaternion.copy(_tmpQ);

      // Flicker rocket thruster flame
      const fls = 0.85 + Math.random() * 0.35;
      m.flame.scale.set(fls, 0.85 + Math.random() * 0.3, fls);

      // Dense white-gray exhaust smoke trail
      m.smokeAccum += dt;
      if (m.smokeAccum >= 0.032) {
        m.smokeAccum = 0;
        spawnPuff(
          m.pos.x - _tmpV3.x * 3.6,
          m.pos.y - _tmpV3.y * 3.6,
          m.pos.z - _tmpV3.z * 3.6,
          (Math.random() - 0.5) * 3.0,
          0.9 + Math.random() * 1.4,
          (Math.random() - 0.5) * 3.0,
          1.15, 5.4, 1.85,
          0.92, 0.94, 0.97,
          0.62, 0.66, 0.72
        );
      }

      // Sea-skimmer low-altitude sea spray wake on water surface
      if (m.type === 'sea_skimmer' && m.pos.y < 14) {
        m.sprayAccum += dt;
        if (m.sprayAccum >= 0.09) {
          m.sprayAccum = 0;
          spawnPuff(
            m.pos.x, 0.8, m.pos.z,
            (Math.random() - 0.5) * 5, 2.5 + Math.random() * 2.5, (Math.random() - 0.5) * 5,
            1.6, 5.2, 0.7,
            0.92, 0.97, 1.0,
            0.78, 0.88, 0.96
          );
        }
      }

      // Precompute lead point for HUD
      solveLeadPoint(_tmpV4, m.pos, m.vel, MUZZLE_SPEED, m.leadPos);
    }

    return activeCount;
  }

  function updateTracersAndHits(dt) {
    const hitRadius = combat.subMode === 'manual' ? 6.2 : 4.2;
    const hitRadSq = hitRadius * hitRadius;

    for (let i = 0; i < MAX_TRACERS; i++) {
      const tr = tracers[i];
      if (!tr.active) {
        _tmpM.makeScale(0, 0, 0);
        tracerInst.setMatrixAt(i, _tmpM);
        continue;
      }

      tr.prevPos.copy(tr.pos);
      tr.vel.y -= GRAVITY * dt;
      tr.pos.addScaledVector(tr.vel, dt);
      tr.age += dt;

      if (tr.age >= tr.maxAge) {
        tr.active = false;
        _tmpM.makeScale(0, 0, 0);
        tracerInst.setMatrixAt(i, _tmpM);
        continue;
      }

      // Water surface impact -> white water splash fountain!
      if (tr.pos.y <= 0.25) {
        tr.active = false;
        spawnSplash(tr.pos.x, tr.pos.z, 7.5 + Math.random() * 5.5, 4.2 + Math.random() * 3.0, 0.78 + Math.random() * 0.25);
        _tmpM.makeScale(0, 0, 0);
        tracerInst.setMatrixAt(i, _tmpM);
        continue;
      }

      // Swept-segment hit detection against all active missiles
      let hit = false;
      for (const m of missiles) {
        if (!m.active) continue;
        const dSq = distSqPointToSegment(
          m.pos.x, m.pos.y, m.pos.z,
          tr.prevPos.x, tr.prevPos.y, tr.prevPos.z,
          tr.pos.x, tr.pos.y, tr.pos.z
        );
        if (dSq <= hitRadSq) {
          tr.active = false;
          hit = true;
          m.hp -= 1;
          combat.hitMarkerTimer = 0.16;
          if (m.hp <= 0) {
            m.active = false;
            m.group.visible = false;
            combat.kills += 1;
            spawnExplosion(m.pos, false);
          } else {
            // Brief impact spark burst before kill
            for (let k = 0; k < 4; k++) {
              spawnSpark(
                m.pos.x, m.pos.y, m.pos.z,
                (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40,
                0.35
              );
            }
          }
          break;
        }
      }

      if (hit) {
        _tmpM.makeScale(0, 0, 0);
        tracerInst.setMatrixAt(i, _tmpM);
        continue;
      }

      // Render elongated glowing tracer streak along velocity
      const spd = tr.vel.length();
      _tmpV1.copy(tr.vel).divideScalar(spd || 1);
      _tmpQ.setFromUnitVectors(_unitX, _tmpV1);
      const streakLen = Math.min(26.0, Math.max(9.0, spd * 0.024));
      _tmpV2.set(streakLen, 1.0, 1.0);
      _tmpM.compose(tr.pos, _tmpQ, _tmpV2);
      tracerInst.setMatrixAt(i, _tmpM);
    }
    tracerInst.instanceMatrix.needsUpdate = true;
  }

  function updateParticles(dt) {
    // 1. Puffs (smoke, fireballs, spray)
    for (let i = 0; i < MAX_PUFFS; i++) {
      const p = puffs[i];
      if (!p.active) {
        _tmpM.makeScale(0, 0, 0);
        puffInst.setMatrixAt(i, _tmpM);
        continue;
      }
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        _tmpM.makeScale(0, 0, 0);
        puffInst.setMatrixAt(i, _tmpM);
        continue;
      }
      const u = p.age / p.maxAge;
      p.pos.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.max(0, 1 - dt * 1.4));
      const sc = (p.startScale + (p.endScale - p.startScale) * u) * (u > 0.72 ? (1 - (u - 0.72) / 0.28) : 1);
      _tmpM.makeScale(sc, sc, sc);
      _tmpM.setPosition(p.pos);
      puffInst.setMatrixAt(i, _tmpM);

      _tmpColor.setRGB(
        p.r + (p.fadeR - p.r) * u,
        p.g + (p.fadeG - p.g) * u,
        p.b + (p.fadeB - p.b) * u
      );
      puffInst.setColorAt(i, _tmpColor);
    }
    puffInst.instanceMatrix.needsUpdate = true;
    if (puffInst.instanceColor) puffInst.instanceColor.needsUpdate = true;

    // 2. Sparks
    for (let i = 0; i < MAX_SPARKS; i++) {
      const s = sparks[i];
      if (!s.active) {
        _tmpM.makeScale(0, 0, 0);
        sparkInst.setMatrixAt(i, _tmpM);
        continue;
      }
      s.age += dt;
      if (s.age >= s.maxAge || s.pos.y < 0.2) {
        s.active = false;
        _tmpM.makeScale(0, 0, 0);
        sparkInst.setMatrixAt(i, _tmpM);
        continue;
      }
      s.vel.y -= GRAVITY * 2.2 * dt;
      s.pos.addScaledVector(s.vel, dt);
      const u = 1 - s.age / s.maxAge;
      _tmpV1.copy(s.vel).normalize();
      _tmpQ.setFromUnitVectors(_unitX, _tmpV1);
      _tmpV2.set(1.5 * u + 0.4, u, u);
      _tmpM.compose(s.pos, _tmpQ, _tmpV2);
      sparkInst.setMatrixAt(i, _tmpM);
    }
    sparkInst.instanceMatrix.needsUpdate = true;

    // 3. Water Splashes
    for (let i = 0; i < MAX_SPLASHES; i++) {
      const sp = splashes[i];
      if (!sp.active) {
        _tmpM.makeScale(0, 0, 0);
        splashPlumeInst.setMatrixAt(i, _tmpM);
        splashRingInst.setMatrixAt(i, _tmpM);
        continue;
      }
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        sp.active = false;
        _tmpM.makeScale(0, 0, 0);
        splashPlumeInst.setMatrixAt(i, _tmpM);
        splashRingInst.setMatrixAt(i, _tmpM);
        continue;
      }
      const u = sp.age / sp.maxAge;
      const rise = Math.sin(u * Math.PI);
      const h = Math.max(0.01, sp.maxHeight * rise);
      const r = sp.maxRadius * (0.28 + 0.72 * u);

      _tmpM.makeScale(r * 0.34, h, r * 0.34);
      _tmpM.setPosition(sp.x, 0.1, sp.z);
      splashPlumeInst.setMatrixAt(i, _tmpM);

      const ringScale = r * (1.0 - u * 0.15);
      _tmpM.makeScale(ringScale, 1, ringScale);
      _tmpM.setPosition(sp.x, 0.25, sp.z);
      splashRingInst.setMatrixAt(i, _tmpM);
    }
    splashPlumeInst.instanceMatrix.needsUpdate = true;
    splashRingInst.instanceMatrix.needsUpdate = true;

    // 4. Blast Flash Cores
    for (const fl of flashes) {
      if (!fl.active) continue;
      fl.age += dt;
      if (fl.age >= fl.maxAge) {
        fl.active = false;
        fl.mesh.visible = false;
        if (fl.light) fl.light.intensity = 0;
        continue;
      }
      const u = fl.age / fl.maxAge;
      const sc = fl.maxRadius * (0.25 + 0.75 * Math.pow(u, 0.45));
      fl.mesh.scale.setScalar(sc);
      fl.mesh.material.opacity = (1 - u) * (1 - u);
      if (fl.light) fl.light.intensity = (1 - u) * 32;
    }
  }

  function update(dt, elapsed) {
    // Reload timer
    if (combat.active && combat.reloading) {
      combat.reloadTimer -= dt;
      if (combat.reloadTimer <= 0) {
        combat.reloading = false;
        combat.ammo = MAX_AMMO;
      }
    }

    // Banner & feedback timers
    if (combat.bannerTimer > 0 && combat.waveState !== 'gameover') {
      combat.bannerTimer = Math.max(0, combat.bannerTimer - dt);
    }
    if (combat.hitMarkerTimer > 0) combat.hitMarkerTimer = Math.max(0, combat.hitMarkerTimer - dt);
    if (combat.damageFlashTimer > 0) combat.damageFlashTimer = Math.max(0, combat.damageFlashTimer - dt);
    combat.cameraShake = Math.max(0, combat.cameraShake - dt * 2.2);

    // Update all 3 Phalanx turrets
    for (let i = 0; i < turrets.length; i++) {
      updateTurret(turrets[i], i, dt, elapsed);
    }

    if (!combat.active) {
      return;
    }

    // Wave spawning & progression
    const activeMissiles = updateMissiles(dt);
    if (combat.waveState === 'intermission') {
      combat.waveTimer -= dt;
      if (combat.waveTimer <= 0) {
        startWave(combat.wave);
      }
    } else if (combat.waveState === 'active') {
      if (combat.spawnQueue.length > 0) {
        combat.spawnTimer -= dt;
        if (combat.spawnTimer <= 0) {
          const next = combat.spawnQueue.shift();
          spawnMissile(next);
          combat.spawnTimer = combat.spawnQueue.length > 0 ? combat.spawnQueue[0].delay : 0;
        }
      } else if (activeMissiles === 0) {
        // Wave cleared!
        combat.waveState = 'intermission';
        combat.wave += 1;
        combat.waveTimer = 3.2;
        combat.ammo = MAX_AMMO;
        combat.reloading = false;
        combat.bannerText = `WELLE ${combat.wave - 1} ABGEWEHRT!`;
        combat.bannerSub = `Magazin nachgeladen (1.550) · Welle ${combat.wave} folgt…`;
        combat.bannerTimer = 3.0;
      }
    }

    updateTracersAndHits(dt);
    updateParticles(dt);

    // Procedural Web Audio update (BRRRRRRT + barrel spin)
    const anyFiring = primaryTurret.firing || (combat.subMode === 'auto' && turrets.some((t) => t.firing));
    audio?.updateCiws?.(anyFiring, clamp(primaryTurret.spinRate / 46.0, 0, 1), true);
  }

  // =========================================================================
  // 6. SHOULDER / OPTIC CAMERA RIG & HUD PROJECTION DATA
  // =========================================================================
  const camPosSmooth = new THREE.Vector3();
  const camLookSmooth = new THREE.Vector3();
  let camInitialized = false;

  function updateCamera(camera, dt, snap = false) {
    const t = primaryTurret;
    const yaw = t.yaw;
    const pitch = t.pitch;

    // Forward direction along turret aim
    aimAnglesToDir(yaw, pitch, _tmpV1);
    // Horizontal forward & right basis in turret yaw frame
    const fx = Math.cos(yaw);
    const fz = -Math.sin(yaw);
    const rx = -fz; // Right (+90° CW from forward)
    const rz = fx;

    const base = t.root.position;
    // Shoulder camera offset: behind & slightly right of R2-D2 dome so dome & 6 barrels frame lower-left!
    const desiredPos = _tmpV2.set(
      base.x - fx * 5.25 + rx * 1.45,
      base.y + 3.45 - Math.sin(pitch) * 1.35,
      base.z - fz * 5.25 + rz * 1.45
    );
    const desiredLook = _tmpV3.set(
      base.x + _tmpV1.x * 160,
      base.y + 2.54 + _tmpV1.y * 160,
      base.z + _tmpV1.z * 160
    );

    if (snap || !camInitialized) {
      camPosSmooth.copy(desiredPos);
      camLookSmooth.copy(desiredLook);
      camInitialized = true;
    } else {
      const k = Math.min(1, dt * 11.5);
      camPosSmooth.lerp(desiredPos, k);
      camLookSmooth.lerp(desiredLook, k);
    }

    // Subtle recoil micro-shake while firing + heavier blast shake on impacts
    const recoilAmp = t.firing ? 0.055 : 0.0;
    const shakeAmp = recoilAmp + combat.cameraShake * 0.42;
    camera.position.copy(camPosSmooth);
    if (shakeAmp > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shakeAmp;
      camera.position.y += (Math.random() - 0.5) * shakeAmp;
      camera.position.z += (Math.random() - 0.5) * shakeAmp;
    }
    camera.lookAt(camLookSmooth);
  }

  /**
   * Returns lightweight HUD snapshot + projected world points for reticle & missile/lead overlays.
   */
  function getHudState() {
    const t = primaryTurret;
    aimAnglesToDir(t.yaw, t.pitch, _tmpV1);
    const aimPointWorld = {
      x: t.root.position.x + _tmpV1.x * 420,
      y: t.root.position.y + 2.54 + _tmpV1.y * 420,
      z: t.root.position.z + _tmpV1.z * 420
    };

    const activeMissiles = [];
    for (const m of missiles) {
      if (!m.active) continue;
      activeMissiles.push({
        id: m.id,
        type: m.type,
        pos: m.pos,
        leadPos: m.leadPos,
        distM: primaryTurret.root.position.distanceTo(m.pos),
        isLocked: m.id === combat.primaryTargetId
      });
    }

    return {
      subMode: combat.subMode,
      wave: combat.wave,
      kills: combat.kills,
      hullIntegrity: combat.hullIntegrity,
      maxHullIntegrity: combat.maxHullIntegrity,
      ammo: combat.ammo,
      maxAmmo: MAX_AMMO,
      reloading: combat.reloading,
      heat: t.heat,
      overheated: t.overheated,
      firing: t.firing,
      waveState: combat.waveState,
      bannerText: combat.bannerTimer > 0 ? combat.bannerText : '',
      bannerSub: combat.bannerTimer > 0 ? combat.bannerSub : '',
      hitMarker: combat.hitMarkerTimer > 0,
      damageFlash: combat.damageFlashTimer > 0,
      aimPointWorld,
      missiles: activeMissiles
    };
  }

  function setManualAimFromNormalized(nx, ny) {
    // nx in [-1, 1] (left..right), ny in [-1, 1] (top..bottom)
    // Left on screen = positive yaw offset (CCW), right = negative yaw offset (CW)
    combat.manualYawOffset = clamp(-nx * 1.38, primaryTurret.spec.minYawOffset, primaryTurret.spec.maxYawOffset);
    combat.manualPitch = clamp(0.24 - ny * 0.62, MIN_PITCH_RAD, 1.15);
  }

  function addManualAimDelta(dYaw, dPitch) {
    combat.manualYawOffset = clamp(combat.manualYawOffset + dYaw, primaryTurret.spec.minYawOffset, primaryTurret.spec.maxYawOffset);
    combat.manualPitch = clamp(combat.manualPitch + dPitch, MIN_PITCH_RAD, 1.15);
  }

  function setManualFire(held) {
    combat.manualFireHeld = Boolean(held);
  }

  return {
    root,
    turrets,
    setActive,
    setSubMode,
    resetCombat,
    update,
    updateCamera,
    getHudState,
    setManualAimFromNormalized,
    addManualAimDelta,
    setManualFire
  };
}
