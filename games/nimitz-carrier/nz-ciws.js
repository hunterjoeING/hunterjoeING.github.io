// USS Nimitz (CVN-68) – Mk 15 Phalanx CIWS 3D Mounts, Ballistics, Missile Waves & Cinema VFX
// Pure Three.js module with strict Object Pooling (InstancedMesh tracers, smoke, sparks, water splashes & explosions).

import * as THREE from 'three';
import { NIMITZ_SPECS, DEG2RAD, evalNimitzHullZ } from './nz-data.js?v=0.7.4';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

const GRAVITY = 9.81;
const MUZZLE_SPEED = 980.0;        // m/s (authentic M61A1 ~1,050 m/s; crisp visible ballistic arc)
const ROUNDS_PER_SEC = 92.0;       // Dense rapid-fire visual stream (4,500+ rpm feel)
const MAX_AMMO = 1550;             // Standard Mk 15 Block 1B drum
const RELOAD_DURATION = 2.2;       // seconds
const MIN_PITCH_RAD = -6 * DEG2RAD;
const MAX_PITCH_RAD = 85 * DEG2RAD;

const MAX_TRACERS = 440;
const MAX_PUFFS = 620;
const MAX_FIREBALLS = 140;
const MAX_SPARKS = 240;
const MAX_SPLASHES = 96;
const MAX_MISSILES = 14;
const MAX_FLASHES = 8;

const WIND_VEL_X = -6.5;
const WIND_VEL_Z = 3.8;

function createSoftSmokeTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Multi-lobe organic soft-edged smoke cloud (zero hard circle border)
  const lobes = [
    [64, 64, 52, 0.42],
    [47, 56, 36, 0.34],
    [82, 60, 35, 0.32],
    [58, 80, 34, 0.30],
    [70, 46, 32, 0.28],
    [44, 72, 26, 0.22],
    [80, 76, 26, 0.22]
  ];
  for (const [px, py, r, alpha] of lobes) {
    const g = ctx.createRadialGradient(px, py, r * 0.06, px, py, r);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.45, `rgba(255, 255, 255, ${(alpha * 0.52).toFixed(3)})`);
    g.addColorStop(0.80, `rgba(255, 255, 255, ${(alpha * 0.14).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
}

function createRadialGlowTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255, 255, 240, 1.0)');
  g.addColorStop(0.22, 'rgba(255, 210, 110, 0.82)');
  g.addColorStop(0.55, 'rgba(255, 115, 28, 0.32)');
  g.addColorStop(1, 'rgba(255, 60, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  return canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
}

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

  // 1. Reinforced Hull-Anchored Sponson Platform, Solid Tapered Console & Vector-Aligned Diagonal Struts
  const sideSign = spec.z >= 0 ? 1 : -1;
  const hullSign = -sideSign;
  const deckW = 5.8;
  const deckD = 4.6;
  const deckOuterZ = sideSign * (deckD * 0.5);

  // Sample exact world hull surface at this mount's longitudinal X station (embedded 0.55 m inside hull so zero gaps ever appear)
  const hullTop = evalNimitzHullZ(spec.x, spec.y - 0.5);
  const hullMid = evalNimitzHullZ(spec.x, spec.y - 3.6);
  const hullLow = evalNimitzHullZ(spec.x, spec.y - 6.2);
  const worldHullTopZ = sideSign > 0 ? hullTop.zStbd : hullTop.zPort;
  const worldHullMidZ = sideSign > 0 ? hullMid.zStbd : hullMid.zPort;
  const worldHullLowZ = sideSign > 0 ? hullLow.zStbd : hullLow.zPort;
  const localHullTopZ = (worldHullTopZ - spec.z) - sideSign * 0.55;
  const localHullMidZ = (worldHullMidZ - spec.z) - sideSign * 0.55;
  const localHullLowZ = (worldHullLowZ - spec.z) - sideSign * 0.55;

  // Main horizontal sponson deck extending continuously from outer edge all the way into the hull wall
  const deckSpanZ = Math.abs(deckOuterZ - localHullTopZ);
  const deckCenterZ = (deckOuterZ + localHullTopZ) * 0.5;
  const sponsonDeck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.92, deckSpanZ), sharedMats.hazeMid);
  sponsonDeck.position.set(0, -0.46, deckCenterZ);
  sponsonDeck.castShadow = true;
  sponsonDeck.receiveShadow = true;
  mountRoot.add(sponsonDeck);

  // Solid tapered steel sponson console (enclosed triangular/trapezoidal under-structure embedded into hull)
  // Shape in 2D (x2d -> world +Z, y2d -> world +Y), extruded along local Z then rotated -PI/2 around Y -> spans world X
  const consoleShape = new THREE.Shape();
  consoleShape.moveTo(deckOuterZ - sideSign * 0.12, -0.90);
  consoleShape.lineTo(deckOuterZ - sideSign * 0.12, -1.65);
  consoleShape.lineTo(localHullMidZ, -3.75);
  consoleShape.lineTo(localHullTopZ, -0.90);
  consoleShape.closePath();
  const consoleWidth = deckW - 0.8;
  const consoleGeo = new THREE.ExtrudeGeometry(consoleShape, { depth: consoleWidth, bevelEnabled: false });
  consoleGeo.translate(0, 0, -consoleWidth * 0.5);
  consoleGeo.rotateY(-Math.PI / 2);
  const consoleMesh = new THREE.Mesh(consoleGeo, sharedMats.hazeGray);
  consoleMesh.castShadow = true;
  consoleMesh.receiveShadow = true;
  mountRoot.add(consoleMesh);

  // Two heavy vector-aligned steel diagonal struts running straight inboard from platform underside into real hull wall
  const strutStart = new THREE.Vector3();
  const strutEnd = new THREE.Vector3();
  const strutDir = new THREE.Vector3();
  for (const bx of [-2.25, 2.25]) {
    strutStart.set(bx, -1.05, deckOuterZ - sideSign * 0.45);
    strutEnd.set(bx, -6.15, localHullLowZ);
    strutDir.subVectors(strutEnd, strutStart);
    const strutLen = strutDir.length();
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.56, strutLen, 0.72), sharedMats.hazeDark);
    strut.position.copy(strutStart).addScaledVector(strutDir, 0.5);
    strut.quaternion.setFromUnitVectors(_upY, strutDir.normalize());
    strut.castShadow = true;
    strut.receiveShadow = true;
    mountRoot.add(strut);
  }

  // Subtle perimeter safety rail posts on the outboard edge
  const outZ = sideSign * (deckD * 0.5 - 0.14);
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.2, 0.08, 0.08), sharedMats.hazeLight);
  railBar.position.set(0, 0.92, outZ);
  mountRoot.add(railBar);
  for (const rx of [-2.6, -0.9, 0.9, 2.6]) {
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
  pitchGroup.position.set(0.18, 1.36, 0);
  yawGroup.add(pitchGroup);

  // Heavy dark gunmetal breech & receiver housing with side cooling ribs & recoil rails
  const breech = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.62, 0.68), sharedMats.darkSteel);
  breech.position.set(0.18, 0, 0);
  breech.castShadow = true;
  pitchGroup.add(breech);

  const breechTopCover = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.54), sharedMats.hazeDark);
  breechTopCover.position.set(0.22, 0.34, 0);
  pitchGroup.add(breechTopCover);

  // Twin elevation hydraulic actuator cylinders linking yoke to gun breech
  for (const side of [-1, 1]) {
    const act = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.92, 8), sharedMats.darkSteel);
    act.position.set(0.45, -0.34, side * 0.44);
    act.rotation.z = 0.52;
    pitchGroup.add(act);

    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.08), sharedMats.hazeLight);
    rail.position.set(0.42, 0.16, side * 0.36);
    pitchGroup.add(rail);
  }

  // Tapered armored drive shroud & rotary housing collar
  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.62, 16), sharedMats.darkSteel);
  shroud.rotation.z = Math.PI / 2;
  shroud.position.set(0.88, 0, 0);
  pitchGroup.add(shroud);

  const shroudRing = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.032, 8, 18), sharedMats.hazeLight);
  shroudRing.rotation.y = Math.PI / 2;
  shroudRing.position.set(1.16, 0, 0);
  pitchGroup.add(shroudRing);

  // Dedicated per-turret machined gunmetal barrel material so heat glow is independent per mount
  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x5c6b7e,
    roughness: 0.24,
    metalness: 0.88,
    emissive: new THREE.Color(0xff4200),
    emissiveIntensity: 0.0
  });

  // Prominent 6-Barrel 20 mm M61A1 Vulcan Rotating Gatling Cluster (3.15 m protruding!)
  const barrelSpinGroup = new THREE.Group();
  barrelSpinGroup.position.set(1.06, 0, 0);
  pitchGroup.add(barrelSpinGroup);

  const barrelLen = 3.15;
  const barrelGeo = new THREE.CylinderGeometry(0.039, 0.043, barrelLen, 10);
  barrelGeo.rotateZ(Math.PI / 2);
  const clusterRadius = 0.145;
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const bMesh = new THREE.Mesh(barrelGeo, barrelMat);
    bMesh.position.set(barrelLen * 0.5, Math.cos(ang) * clusterRadius, Math.sin(ang) * clusterRadius);
    bMesh.castShadow = true;
    barrelSpinGroup.add(bMesh);
  }

  // Subtle high-contrast machined index rib on one barrel so rotation reads crisply at 60 FPS
  const indexFin = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.028, 0.028), sharedMats.hazeLight);
  indexFin.position.set(barrelLen * 0.48, clusterRadius + 0.036, 0);
  barrelSpinGroup.add(indexFin);

  // Subtle radial motion-sheen sleeve visible only at high spin rate while firing
  const spinBlurMat = new THREE.MeshBasicMaterial({
    color: 0xcbd5e1,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const spinBlurSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(clusterRadius + 0.046, clusterRadius + 0.046, barrelLen - 0.35, 16, 1, true),
    spinBlurMat
  );
  spinBlurSleeve.rotation.z = Math.PI / 2;
  spinBlurSleeve.position.x = barrelLen * 0.5;
  barrelSpinGroup.add(spinBlurSleeve);

  // Fluted central rotor shaft & 3 precision barrel clamp rings + bright muzzle collar
  const rotorShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, barrelLen - 0.15, 10), sharedMats.darkSteel);
  rotorShaft.rotation.z = Math.PI / 2;
  rotorShaft.position.x = (barrelLen - 0.15) * 0.5;
  barrelSpinGroup.add(rotorShaft);

  for (const cx of [0.90, 1.92, 2.96]) {
    const isMuzzleClamp = cx > 2.5;
    const clampRing = new THREE.Mesh(
      new THREE.CylinderGeometry(isMuzzleClamp ? 0.21 : 0.20, isMuzzleClamp ? 0.21 : 0.20, isMuzzleClamp ? 0.17 : 0.11, 18),
      sharedMats.hazeLight
    );
    clampRing.rotation.z = Math.PI / 2;
    clampRing.position.x = cx;
    barrelSpinGroup.add(clampRing);
  }

  // 5. Multi-Layered Pulsing 3D Muzzle Flash + Soft Glow Sprite + Dynamic Radome PointLight
  const muzzleX = 4.28;
  const muzzleFlashGroup = new THREE.Group();
  muzzleFlashGroup.position.set(muzzleX, 0, 0);
  muzzleFlashGroup.visible = false;
  pitchGroup.add(muzzleFlashGroup);

  const flashMatCore = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.8, 3.4, 1.25),
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
  const flashMatOuter = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.6, 1.45, 0.25),
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });

  // Forward supersonic muzzle blast cone + 4 intersecting star flame fins + soft additive glow halo
  const flashCone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.25, 10, 1, true), flashMatOuter);
  flashCone.rotation.z = -Math.PI / 2;
  flashCone.position.x = 1.05;
  muzzleFlashGroup.add(flashCone);

  const starGeo = new THREE.PlaneGeometry(1.55, 0.62);
  for (let s = 0; s < 4; s++) {
    const p = new THREE.Mesh(starGeo, flashMatCore);
    p.rotation.x = (s * Math.PI) / 4;
    p.position.x = 0.45;
    muzzleFlashGroup.add(p);
  }

  const muzzleHaloMat = new THREE.SpriteMaterial({
    map: sharedMats.glowTex,
    color: new THREE.Color(2.4, 1.4, 0.45),
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const muzzleHalo = new THREE.Sprite(muzzleHaloMat);
  muzzleHalo.scale.set(2.3, 2.3, 1);
  muzzleHalo.position.set(0.25, 0, 0);
  muzzleFlashGroup.add(muzzleHalo);

  // Dynamic light on primary turret illuminating the white R2-D2 radome & spinning barrels!
  let muzzleLight = null;
  if (spec.isPrimary) {
    muzzleLight = new THREE.PointLight(0xffb44c, 0, 26, 1.5);
    muzzleLight.position.set(muzzleX + 0.3, 0.25, 0);
    pitchGroup.add(muzzleLight);
  }

  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.position.set(muzzleX, 0, 0);
  pitchGroup.add(muzzleAnchor);

  return {
    spec,
    root: mountRoot,
    yawGroup,
    pitchGroup,
    barrelSpinGroup,
    barrelMat,
    spinBlurMat,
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
    tracerSkip: 0,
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

  // Bright HDR Rocket Engine Flame Cone + Soft Radial Glow Halo Sprite
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 5.2, 10, 1, true), mats.missileFlame);
  flame.rotation.z = Math.PI / 2;
  flame.position.x = -5.1;
  g.add(flame);

  const flare = new THREE.Sprite(new THREE.SpriteMaterial({
    map: mats.glowTex,
    color: new THREE.Color(3.4, 1.9, 0.55),
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  }));
  flare.scale.set(4.8, 4.8, 1);
  flare.position.x = -2.9;
  g.add(flare);

  return { group: g, flame, flare };
}

/**
 * Creates a soft-edged, rotating camera-facing billboard particle layer (THREE.Points + ShaderMaterial).
 */
function createSoftBillboardPool(maxCount, texture, additive = false) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(maxCount * 3);
  const sizes = new Float32Array(maxCount);
  const colors = new Float32Array(maxCount * 3);
  const alphas = new Float32Array(maxCount);
  const rotations = new Float32Array(maxCount);

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aRot', new THREE.BufferAttribute(rotations, 1).setUsage(THREE.DynamicDrawUsage));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: texture }
    },
    vertexShader: `
      attribute float aSize;
      attribute vec3 aColor;
      attribute float aAlpha;
      attribute float aRot;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vRot;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vRot = aRot;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = aAlpha > 0.002 ? clamp(aSize * (560.0 / dist), 1.5, 240.0) : 0.0;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vRot;
      void main() {
        if (vAlpha <= 0.002) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float c = cos(vRot);
        float s = sin(vRot);
        vec2 ruv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + 0.5;
        vec4 tex = texture2D(uMap, ruv);
        float outAlpha = tex.a * vAlpha;
        if (outAlpha <= 0.003) discard;
        gl_FragColor = vec4(vColor * tex.rgb, outAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    toneMapped: !additive
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = additive ? 12 : 10;

  return { points, geo, positions, sizes, colors, alphas, rotations };
}

/**
 * Main factory: creates the complete Phalanx CIWS 3D turret array + combat/VFX simulator.
 */
export function createNimitzCIWS(scene, audio) {
  const root = new THREE.Group();
  root.name = 'nimitzCIWS';
  scene.add(root);

  const smokeTex = createSoftSmokeTexture();
  const glowTex = createRadialGlowTexture();

  // Shared PBR Materials
  const sharedMats = {
    smokeTex,
    glowTex,
    hazeGray: new THREE.MeshStandardMaterial({ color: 0x778391, roughness: 0.68, metalness: 0.22 }),
    hazeMid: new THREE.MeshStandardMaterial({ color: 0x626e7c, roughness: 0.72, metalness: 0.24 }),
    hazeLight: new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.56, metalness: 0.24 }),
    hazeDark: new THREE.MeshStandardMaterial({ color: 0x3b444f, roughness: 0.62, metalness: 0.38 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x222932, roughness: 0.44, metalness: 0.78 }),
    ammoDrum: new THREE.MeshStandardMaterial({ color: 0x4b5552, roughness: 0.54, metalness: 0.48 }),
    radomeWhite: new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.30, metalness: 0.06 }),
    opticsGlass: new THREE.MeshStandardMaterial({ color: 0x0b1726, roughness: 0.1, metalness: 0.92 }),
    missileBody: new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.38, metalness: 0.28 }),
    missileNose: new THREE.MeshStandardMaterial({ color: 0xc83228, roughness: 0.42, metalness: 0.2 }),
    missileFin: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 }),
    missileFlame: new THREE.MeshBasicMaterial({
      color: new THREE.Color(4.4, 1.75, 0.28),
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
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
  // 2. OBJECT-POOLED VFX (TRACERS, SOFT SMOKE/FIREBALL BILLBOARDS, SPARKS, SPLASHES)
  // =========================================================================
  // 2A. Dense Glowing Tracer Streaks InstancedMesh
  const tracerGeo = new THREE.BoxGeometry(1.0, 0.13, 0.13);
  const tracerMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.2, 2.65, 0.85),
    transparent: true,
    opacity: 0.97,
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
    maxAge: 2.5,
    ownerIdx: 0
  }));
  let tracerCursor = 0;

  // 2B. Soft-Edged Alpha-Blended Smoke & Flak Billboard Pool (Zero hard spheres!)
  const smokePool = createSoftBillboardPool(MAX_PUFFS, smokeTex, false);
  root.add(smokePool.points);

  const puffs = Array.from({ length: MAX_PUFFS }, () => ({
    active: false,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    maxAge: 1.0,
    startScale: 1,
    endScale: 3,
    baseAlpha: 0.45,
    rot: 0,
    rotSpeed: 0,
    windFactor: 1.0,
    r: 1, g: 1, b: 1,
    fadeR: 0.5, fadeG: 0.5, fadeB: 0.5
  }));
  let puffCursor = 0;

  // 2B2. Additive Incandescent Fireball Billboard Pool (for missile intercept fireballs!)
  const fireballPool = createSoftBillboardPool(MAX_FIREBALLS, glowTex, true);
  root.add(fireballPool.points);

  const fireballs = Array.from({ length: MAX_FIREBALLS }, () => ({
    active: false,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    maxAge: 0.6,
    startScale: 2,
    endScale: 10,
    baseAlpha: 0.9,
    rot: 0,
    rotSpeed: 0,
    r: 2.8, g: 1.4, b: 0.35,
    fadeR: 1.2, fadeG: 0.25, fadeB: 0.05
  }));
  let fireballCursor = 0;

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

  // Hide all pooled slots initially so explainer/play modes stay spotless
  _tmpM.makeScale(0, 0, 0);
  for (let i = 0; i < MAX_TRACERS; i++) tracerInst.setMatrixAt(i, _tmpM);
  for (let i = 0; i < MAX_SPARKS; i++) sparkInst.setMatrixAt(i, _tmpM);
  for (let i = 0; i < MAX_SPLASHES; i++) {
    splashPlumeInst.setMatrixAt(i, _tmpM);
    splashRingInst.setMatrixAt(i, _tmpM);
  }
  tracerInst.instanceMatrix.needsUpdate = true;
  sparkInst.instanceMatrix.needsUpdate = true;
  splashPlumeInst.instanceMatrix.needsUpdate = true;
  splashRingInst.instanceMatrix.needsUpdate = true;
  smokePool.alphas.fill(0);
  smokePool.geo.attributes.aAlpha.needsUpdate = true;
  fireballPool.alphas.fill(0);
  fireballPool.geo.attributes.aAlpha.needsUpdate = true;

  // 2E. HDR Blast Flash Cores + Expanding Intercept Shockwave Rings + 2 Pooled Explosion Lights
  const flashCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.5, 3.1, 1.15),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const shockRingGeo = new THREE.RingGeometry(0.74, 1.0, 28);
  const shockRingMatBase = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.2, 2.2, 1.1),
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
  const flashes = Array.from({ length: MAX_FLASHES }, (_, idx) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 10), flashCoreMat.clone());
    mesh.visible = false;
    root.add(mesh);
    const shockRing = new THREE.Mesh(shockRingGeo, shockRingMatBase.clone());
    shockRing.visible = false;
    root.add(shockRing);
    let light = null;
    if (idx < 2) {
      light = new THREE.PointLight(0xffa94d, 0, 180, 1.4);
      root.add(light);
    }
    return { active: false, mesh, shockRing, light, age: 0, maxAge: 0.48, maxRadius: 16 };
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
  function spawnPuff(
    x, y, z, vx, vy, vz,
    startScale, endScale, maxAge,
    r, g, b, fr = r, fg = g, fb = b,
    baseAlpha = 0.42, windFactor = 1.0
  ) {
    const p = puffs[puffCursor];
    puffCursor = (puffCursor + 1) % MAX_PUFFS;
    p.active = true;
    p.pos.set(x, y, z);
    p.vel.set(vx, vy, vz);
    p.age = 0;
    p.maxAge = maxAge;
    p.startScale = startScale;
    p.endScale = endScale;
    p.baseAlpha = baseAlpha;
    p.windFactor = windFactor;
    p.rot = Math.random() * Math.PI * 2;
    p.rotSpeed = (Math.random() - 0.5) * 1.4;
    p.r = r; p.g = g; p.b = b;
    p.fadeR = fr; p.fadeG = fg; p.fadeB = fb;
  }

  function spawnFireball(
    x, y, z, vx, vy, vz,
    startScale, endScale, maxAge,
    r = 3.2, g = 1.65, b = 0.35,
    fr = 1.4, fg = 0.32, fb = 0.04,
    baseAlpha = 0.92
  ) {
    const f = fireballs[fireballCursor];
    fireballCursor = (fireballCursor + 1) % MAX_FIREBALLS;
    f.active = true;
    f.pos.set(x, y, z);
    f.vel.set(vx, vy, vz);
    f.age = 0;
    f.maxAge = maxAge;
    f.startScale = startScale;
    f.endScale = endScale;
    f.baseAlpha = baseAlpha;
    f.rot = Math.random() * Math.PI * 2;
    f.rotSpeed = (Math.random() - 0.5) * 2.2;
    f.r = r; f.g = g; f.b = b;
    f.fadeR = fr; f.fadeG = fg; f.fadeB = fb;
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
    const scale = isShipImpact ? 1.55 : 1.12;

    // 1. Blinding white-yellow blast flash core + expanding shockwave ring + HDR dynamic PointLight
    const fl = flashes[flashCursor];
    flashCursor = (flashCursor + 1) % MAX_FLASHES;
    fl.active = true;
    fl.age = 0;
    fl.maxAge = isShipImpact ? 0.56 : 0.44;
    fl.maxRadius = 17 * scale;
    fl.mesh.position.copy(pos);
    fl.mesh.visible = true;
    fl.shockRing.position.copy(pos);
    fl.shockRing.lookAt(primaryTurret.root.position);
    fl.shockRing.scale.setScalar(2.0);
    fl.shockRing.material.opacity = 0.88;
    fl.shockRing.visible = true;
    if (fl.light) fl.light.position.copy(pos);

    // 2. Incandescent expanding additive fireball sprites (warm white-gold -> deep orange)
    const fbCount = isShipImpact ? 14 : 10;
    for (let i = 0; i < fbCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const el = (Math.random() - 0.3) * 1.4;
      const spd = (9 + Math.random() * 22) * scale;
      spawnFireball(
        pos.x + (Math.random() - 0.5) * 4,
        pos.y + (Math.random() - 0.5) * 4,
        pos.z + (Math.random() - 0.5) * 4,
        Math.cos(a) * Math.cos(el) * spd,
        Math.sin(el) * spd + 5,
        Math.sin(a) * Math.cos(el) * spd,
        7.5 * scale, 26.0 * scale, 0.52 + Math.random() * 0.32,
        3.5, 1.85, 0.45,
        1.5, 0.30, 0.04,
        0.92
      );
    }

    // 3. Billowing dark charcoal flak & intercept smoke cloud (soft alpha-blended billboards!)
    const smokeCount = isShipImpact ? 22 : 16;
    for (let i = 0; i < smokeCount; i++) {
      spawnPuff(
        pos.x + (Math.random() - 0.5) * 8,
        pos.y + (Math.random() - 0.5) * 6,
        pos.z + (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 16,
        5 + Math.random() * 12,
        (Math.random() - 0.5) * 16,
        10.0 * scale, 36.0 * scale, 2.4 + Math.random() * 1.6,
        0.24, 0.25, 0.28,
        0.14, 0.15, 0.17,
        0.58, 1.15
      );
    }

    // 4. High-velocity glowing debris & shrapnel sparks
    const sparkCount = isShipImpact ? 34 : 26;
    for (let i = 0; i < sparkCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.25) * Math.PI * 0.85;
      const spd = (42 + Math.random() * 78) * scale;
      spawnSpark(
        pos.x, pos.y, pos.z,
        Math.cos(theta) * Math.cos(phi) * spd,
        Math.sin(phi) * spd + 16,
        Math.sin(theta) * Math.cos(phi) * spd,
        0.65 + Math.random() * 0.8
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
      combat.cameraShake = Math.max(combat.cameraShake, clamp(280 / Math.max(80, dist), 0.14, 0.55));
    }
  }

  function spawnTracer(turret, turretIdx, subDt = 0) {
    turret.muzzleAnchor.getWorldPosition(_tmpV1);
    aimAnglesToDir(turret.yaw, turret.pitch, _tmpV2);

    // Authentic M61A1 Vulcan ballistic dispersion (~11 mrad cone) for distinct rapid tracer bursts
    const spread = 0.011;
    _tmpV2.x += (Math.random() - 0.5) * spread;
    _tmpV2.y += (Math.random() - 0.5) * spread;
    _tmpV2.z += (Math.random() - 0.5) * spread;
    _tmpV2.normalize();

    const tr = tracers[tracerCursor];
    tracerCursor = (tracerCursor + 1) % MAX_TRACERS;
    tr.active = true;
    tr.vel.copy(_tmpV2).multiplyScalar(MUZZLE_SPEED);
    // Stagger sub-frame rounds along velocity so consecutive streaks have clean visible separation
    tr.pos.copy(_tmpV1).addScaledVector(tr.vel, subDt);
    tr.prevPos.copy(_tmpV1);
    tr.age = subDt;
    tr.maxAge = 2.55;
    tr.ownerIdx = turretIdx;

    // Subtle, wispy low-opacity muzzle smoke drifting cleanly downwind (never blocks sightline!)
    if (Math.random() < 0.30) {
      spawnPuff(
        _tmpV1.x + _tmpV2.x * 0.55 + (Math.random() - 0.5) * 0.22,
        _tmpV1.y + _tmpV2.y * 0.55 + (Math.random() - 0.5) * 0.22,
        _tmpV1.z + _tmpV2.z * 0.55 + (Math.random() - 0.5) * 0.22,
        _tmpV2.x * 7.5 + (Math.random() - 0.5) * 2.2,
        1.4 + Math.random() * 1.6,
        _tmpV2.z * 7.5 + (Math.random() - 0.5) * 2.2,
        0.70, 3.2, 0.62 + Math.random() * 0.32,
        0.86, 0.85, 0.84,
        0.66, 0.70, 0.75,
        0.20, 0.95
      );
    }

    // Occasional bright hot brass / breech spark popping sideways from the Vulcan receiver
    if (turretIdx === 0 && Math.random() < 0.22) {
      const fx = Math.cos(turret.yaw);
      const fz = -Math.sin(turret.yaw);
      const rx = -fz;
      const rz = fx;
      const b = turret.root.position;
      spawnSpark(
        b.x + rx * 0.55, b.y + 2.15, b.z + rz * 0.55,
        rx * (5.5 + Math.random() * 3.5) + (Math.random() - 0.5) * 2.0,
        2.5 + Math.random() * 2.5,
        rz * (5.5 + Math.random() * 3.5) + (Math.random() - 0.5) * 2.0,
        0.28 + Math.random() * 0.14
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
    for (let i = 0; i < MAX_PUFFS; i++) puffs[i].active = false;
    for (let i = 0; i < MAX_FIREBALLS; i++) fireballs[i].active = false;
    smokePool.alphas.fill(0);
    smokePool.geo.attributes.aAlpha.needsUpdate = true;
    fireballPool.alphas.fill(0);
    fireballPool.geo.attributes.aAlpha.needsUpdate = true;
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

    const spec = primaryTurret.spec;
    const baseYaw = spec.baseYawRad;
    // Spawn strictly inside Turm 1's free seaward firing sector (with 10° inward safety margin)
    const sectorMargin = 0.18;
    const minApproach = baseYaw + spec.minYawOffset + sectorMargin;
    const maxApproach = baseYaw + spec.maxYawOffset - sectorMargin;
    const approachAngle = minApproach + Math.random() * Math.max(0.1, maxApproach - minApproach);
    const dist = entry.type === 'high_diver' ? 1680 + Math.random() * 340 : 1480 + Math.random() * 380;
    const startY = entry.type === 'high_diver' ? 235 + Math.random() * 125 : 7.5 + Math.random() * 5.0;

    // Target point on starboard-bow outer hull right in front of Turm 1's open-sea sector
    // (never inboard over the flight deck, parked F-14s, or island)
    const tx = spec.x + (Math.random() - 0.5) * 32;
    const ty = entry.type === 'high_diver' ? 21.0 : 15.0;
    const tz = spec.z + 2.0 + Math.random() * 4.0;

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
    combat.bannerTimer = 2.1;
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
    combat.bannerTimer = 2.0;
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
  function isAimInFireSector(turret, yaw, pitch) {
    const yawOff = wrapAngle(yaw - turret.spec.baseYawRad);
    return (
      yawOff >= turret.spec.minYawOffset &&
      yawOff <= turret.spec.maxYawOffset &&
      pitch >= MIN_PITCH_RAD &&
      pitch <= MAX_PITCH_RAD
    );
  }

  function findBestTargetForTurret(turret) {
    let best = null;
    let bestScore = Infinity;
    const origin = turret.root.position;
    turret.muzzleAnchor.getWorldPosition(_tmpV1);
    for (const m of missiles) {
      if (!m.active) continue;
      const dx = m.pos.x - origin.x;
      const dy = m.pos.y - (origin.y + 2.54);
      const dz = m.pos.z - origin.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 2250) continue;
      const { yaw, pitch } = dirToAimAngles(dx, dy, dz);
      if (!isAimInFireSector(turret, yaw, pitch)) continue;
      // Verify ballistic lead point is also strictly inside the safe seaward fire sector
      solveLeadPoint(_tmpV1, m.pos, m.vel, MUZZLE_SPEED, _tmpV2);
      const leadAng = dirToAimAngles(
        _tmpV2.x - origin.x,
        _tmpV2.y - (origin.y + 2.54),
        _tmpV2.z - origin.z
      );
      if (!isAimInFireSector(turret, leadAng.yaw, leadAng.pitch)) continue;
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
      // Explainer / Play mode: gentle lifelike Ku-Band radar scan sweep (clamped inside safe sector)
      const sweepOff = clamp(Math.sin(elapsed * 0.35 + idx * 2.1) * 0.42, turret.spec.minYawOffset, turret.spec.maxYawOffset);
      turret.targetYaw = turret.spec.baseYawRad + sweepOff;
      turret.targetPitch = clamp(0.16 + Math.sin(elapsed * 0.55 + idx) * 0.08, MIN_PITCH_RAD, MAX_PITCH_RAD);
      turret.firing = false;
    } else if (idx === 0 && combat.subMode === 'manual') {
      // Primary Turret: Manual Player Control (clamped strictly to seaward sector)
      const clampedOff = clamp(combat.manualYawOffset, turret.spec.minYawOffset, turret.spec.maxYawOffset);
      turret.targetYaw = turret.spec.baseYawRad + clampedOff;
      turret.targetPitch = clamp(combat.manualPitch, MIN_PITCH_RAD, MAX_PITCH_RAD);
      wantsFire = combat.manualFireHeld && combat.waveState !== 'gameover' && !combat.reloading && combat.ammo > 0 && !turret.overheated;
    } else {
      // Autonomous Ku-Band Radar Fire Control (Turm 1 in auto mode, plus supporting turrets 2 & 3!)
      const isSupport = idx > 0 && combat.subMode === 'manual';
      const target = isSupport ? null : findBestTargetForTurret(turret);
      if (idx === 0) combat.primaryTargetId = target ? target.id : -1;

      let validLead = false;
      if (target) {
        turret.muzzleAnchor.getWorldPosition(_tmpV1);
        solveLeadPoint(_tmpV1, target.pos, target.vel, MUZZLE_SPEED, _tmpV2);
        const dx = _tmpV2.x - turret.root.position.x;
        const dy = _tmpV2.y - (turret.root.position.y + 2.54);
        const dz = _tmpV2.z - turret.root.position.z;
        const ang = dirToAimAngles(dx, dy, dz);
        // Never aim or fire outside the seaward sector (No-Fire-Zone protects deck, F-14s & island)
        if (isAimInFireSector(turret, ang.yaw, ang.pitch)) {
          validLead = true;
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
        }
      }
      if (!validLead) {
        if (idx === 0) combat.primaryTargetId = -1;
        // Radar search scan strictly inside the seaward sector
        const searchOff = clamp(Math.sin(elapsed * 0.9 + idx * 1.7) * 0.45, turret.spec.minYawOffset, turret.spec.maxYawOffset);
        turret.targetYaw = turret.spec.baseYawRad + searchOff;
        turret.targetPitch = clamp(0.14 + Math.sin(elapsed * 1.2 + idx) * 0.06, MIN_PITCH_RAD, MAX_PITCH_RAD);
      }
    }

    // Smooth two-axis turret kinematics in clamped offset space so yaw NEVER wraps/slews across the No-Fire-Zone
    const maxSlew = combat.active ? (idx === 0 && combat.subMode === 'manual' ? 3.8 : 2.9) : 0.9;
    const curOff = clamp(wrapAngle(turret.yaw - turret.spec.baseYawRad), turret.spec.minYawOffset, turret.spec.maxYawOffset);
    const tgtOff = clamp(wrapAngle(turret.targetYaw - turret.spec.baseYawRad), turret.spec.minYawOffset, turret.spec.maxYawOffset);
    const dyaw = tgtOff - curOff;
    const dpitch = clamp(turret.targetPitch, MIN_PITCH_RAD, MAX_PITCH_RAD) - turret.pitch;
    const stepYaw = clamp(dyaw * Math.min(1, dt * 13), -maxSlew * dt, maxSlew * dt);
    const stepPitch = clamp(dpitch * Math.min(1, dt * 13), -maxSlew * dt, maxSlew * dt);
    const nextOff = clamp(curOff + stepYaw, turret.spec.minYawOffset, turret.spec.maxYawOffset);
    turret.yaw = wrapAngle(turret.spec.baseYawRad + nextOff);
    turret.pitch = clamp(turret.pitch + stepPitch, MIN_PITCH_RAD, MAX_PITCH_RAD);

    turret.yawGroup.rotation.y = turret.yaw;
    turret.pitchGroup.rotation.z = turret.pitch;

    // Hard No-Fire-Zone interlock: never fire unless actual barrel orientation is strictly inside seaward sector
    if (wantsFire && !isAimInFireSector(turret, turret.yaw, turret.pitch)) {
      wantsFire = false;
    }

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

    // Barrel rotation (crisp visible forward spin-up, smooth inertia coast-down)
    const targetSpin = turret.firing ? 36.0 : 0.0;
    const spinAccel = turret.firing ? 12.0 : 2.6;
    turret.spinRate += (targetSpin - turret.spinRate) * Math.min(1, dt * spinAccel);
    turret.barrelSpinGroup.rotation.x += turret.spinRate * dt;
    if (turret.spinBlurMat) {
      const spinNorm = clamp((turret.spinRate - 10) / 26, 0, 1);
      turret.spinBlurMat.opacity = spinNorm * (0.14 + 0.06 * Math.sin(elapsed * 42));
    }

    // Clearly visible orange-red barrel heat glow coupled to LAUF-HITZE
    const heatGlow = turret.heat > 0.14 ? Math.pow((turret.heat - 0.14) / 0.86, 1.35) * 3.1 : 0;
    turret.barrelMat.emissiveIntensity = heatGlow;

    // Emit high-rate Vulcan tracer bursts (staggered 1-in-2 visual streaks so bolts separate cleanly!)
    if (turret.firing) {
      turret.fireAccum += dt * ROUNDS_PER_SEC;
      let spawnedAny = false;
      const roundsThisFrame = Math.floor(turret.fireAccum);
      if (roundsThisFrame > 0) {
        turret.fireAccum -= roundsThisFrame;
        if (idx === 0) {
          combat.ammo = Math.max(0, combat.ammo - roundsThisFrame);
          if (combat.ammo <= 0 && !combat.reloading) {
            combat.reloading = true;
            combat.reloadTimer = RELOAD_DURATION;
          }
        }
        const capped = Math.min(6, roundsThisFrame);
        for (let r = 0; r < capped; r++) {
          turret.tracerSkip = (turret.tracerSkip + 1) % 2;
          if (turret.tracerSkip === 0) {
            const subDt = (r / capped) * dt;
            spawnTracer(turret, idx, subDt);
            spawnedAny = true;
          }
        }
      }
      turret.muzzleFlashGroup.visible = true;
      turret.muzzleFlashGroup.rotation.x = Math.random() * Math.PI * 2;
      const fs = 0.85 + Math.random() * 0.72;
      turret.muzzleFlashGroup.scale.set(fs, fs, fs);
      if (turret.muzzleLight) {
        turret.muzzleLight.intensity = 14 + Math.random() * 14;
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

      // Flicker rocket thruster flame & glow halo
      const fls = 0.88 + Math.random() * 0.38;
      m.flame.scale.set(fls, 0.85 + Math.random() * 0.35, fls);
      const haloS = 4.2 + Math.random() * 1.6;
      m.flare.scale.set(haloS, haloS, 1);

      // Clean, naturally expanding soft white-gray rocket exhaust ribbon
      m.smokeAccum += dt;
      if (m.smokeAccum >= 0.024) {
        m.smokeAccum = 0;
        spawnPuff(
          m.pos.x - _tmpV3.x * 3.8,
          m.pos.y - _tmpV3.y * 3.8,
          m.pos.z - _tmpV3.z * 3.8,
          (Math.random() - 0.5) * 2.4,
          0.7 + Math.random() * 1.1,
          (Math.random() - 0.5) * 2.4,
          2.6, 13.5, 2.35,
          0.94, 0.95, 0.98,
          0.70, 0.74, 0.80,
          0.36, 0.75
        );
      }

      // Sea-skimmer low-altitude sea spray wake on water surface
      if (m.type === 'sea_skimmer' && m.pos.y < 14) {
        m.sprayAccum += dt;
        if (m.sprayAccum >= 0.08) {
          m.sprayAccum = 0;
          spawnPuff(
            m.pos.x, 0.9, m.pos.z,
            (Math.random() - 0.5) * 5, 2.4 + Math.random() * 2.2, (Math.random() - 0.5) * 5,
            3.2, 11.0, 0.85,
            0.92, 0.97, 1.0,
            0.80, 0.89, 0.97,
            0.32, 0.6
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

      // Render crisp interrupted glowing tracer bolts along velocity (never an unbroken laser line!)
      const spd = tr.vel.length();
      _tmpV1.copy(tr.vel).divideScalar(spd || 1);
      _tmpQ.setFromUnitVectors(_unitX, _tmpV1);
      const streakLen = Math.min(8.2, Math.max(5.8, spd * 0.0078));
      _tmpV2.set(streakLen, 1.15, 1.15);
      _tmpM.compose(tr.pos, _tmpQ, _tmpV2);
      tracerInst.setMatrixAt(i, _tmpM);
    }
    tracerInst.instanceMatrix.needsUpdate = true;
  }

  function updateParticles(dt) {
    // 1. Soft-Edged Alpha-Blended Smoke, Gunsmoke & Flak Billboards (smooth expansion, wind drift & fade-out)
    for (let i = 0; i < MAX_PUFFS; i++) {
      const p = puffs[i];
      if (!p.active) {
        smokePool.alphas[i] = 0;
        continue;
      }
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        smokePool.alphas[i] = 0;
        continue;
      }
      const u = p.age / p.maxAge;
      // Smooth aerodynamic drag + gentle ocean wind drift
      p.pos.x += (p.vel.x + WIND_VEL_X * p.windFactor * u) * dt;
      p.pos.y += p.vel.y * dt;
      p.pos.z += (p.vel.z + WIND_VEL_Z * p.windFactor * u) * dt;
      const drag = Math.max(0, 1 - dt * 1.45);
      p.vel.multiplyScalar(drag);
      p.rot += p.rotSpeed * dt;

      // Smooth fade-in (first 12%) and natural exponential fade-out
      const fadeIn = Math.min(1, u / 0.12);
      const fadeOut = Math.pow(1 - u, 1.45);
      const alpha = p.baseAlpha * fadeIn * fadeOut;
      const sc = p.startScale + (p.endScale - p.startScale) * Math.pow(u, 0.72);

      const i3 = i * 3;
      smokePool.positions[i3] = p.pos.x;
      smokePool.positions[i3 + 1] = p.pos.y;
      smokePool.positions[i3 + 2] = p.pos.z;
      smokePool.sizes[i] = sc;
      smokePool.alphas[i] = alpha;
      smokePool.rotations[i] = p.rot;
      smokePool.colors[i3] = p.r + (p.fadeR - p.r) * u;
      smokePool.colors[i3 + 1] = p.g + (p.fadeG - p.g) * u;
      smokePool.colors[i3 + 2] = p.b + (p.fadeB - p.b) * u;
    }
    smokePool.geo.attributes.position.needsUpdate = true;
    smokePool.geo.attributes.aSize.needsUpdate = true;
    smokePool.geo.attributes.aAlpha.needsUpdate = true;
    smokePool.geo.attributes.aRot.needsUpdate = true;
    smokePool.geo.attributes.aColor.needsUpdate = true;

    // 1B. Incandescent Additive Fireball Billboards
    for (let i = 0; i < MAX_FIREBALLS; i++) {
      const f = fireballs[i];
      if (!f.active) {
        fireballPool.alphas[i] = 0;
        continue;
      }
      f.age += dt;
      if (f.age >= f.maxAge) {
        f.active = false;
        fireballPool.alphas[i] = 0;
        continue;
      }
      const u = f.age / f.maxAge;
      f.pos.addScaledVector(f.vel, dt);
      f.vel.multiplyScalar(Math.max(0, 1 - dt * 2.1));
      f.rot += f.rotSpeed * dt;

      const alpha = f.baseAlpha * Math.pow(1 - u, 1.65);
      const sc = f.startScale + (f.endScale - f.startScale) * Math.pow(u, 0.55);

      const i3 = i * 3;
      fireballPool.positions[i3] = f.pos.x;
      fireballPool.positions[i3 + 1] = f.pos.y;
      fireballPool.positions[i3 + 2] = f.pos.z;
      fireballPool.sizes[i] = sc;
      fireballPool.alphas[i] = alpha;
      fireballPool.rotations[i] = f.rot;
      fireballPool.colors[i3] = f.r + (f.fadeR - f.r) * u;
      fireballPool.colors[i3 + 1] = f.g + (f.fadeG - f.g) * u;
      fireballPool.colors[i3 + 2] = f.b + (f.fadeB - f.b) * u;
    }
    fireballPool.geo.attributes.position.needsUpdate = true;
    fireballPool.geo.attributes.aSize.needsUpdate = true;
    fireballPool.geo.attributes.aAlpha.needsUpdate = true;
    fireballPool.geo.attributes.aRot.needsUpdate = true;
    fireballPool.geo.attributes.aColor.needsUpdate = true;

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

    // 4. Blast Flash Cores + Expanding Shockwave Rings
    for (const fl of flashes) {
      if (!fl.active) continue;
      fl.age += dt;
      if (fl.age >= fl.maxAge) {
        fl.active = false;
        fl.mesh.visible = false;
        fl.shockRing.visible = false;
        if (fl.light) fl.light.intensity = 0;
        continue;
      }
      const u = fl.age / fl.maxAge;
      const sc = fl.maxRadius * (0.25 + 0.75 * Math.pow(u, 0.45));
      fl.mesh.scale.setScalar(sc);
      fl.mesh.material.opacity = (1 - u) * (1 - u);
      const ringSc = 2.0 + fl.maxRadius * 1.95 * Math.pow(u, 0.52);
      fl.shockRing.scale.setScalar(ringSc);
      fl.shockRing.material.opacity = Math.max(0, (1 - u) * 0.85);
      if (fl.light) fl.light.intensity = (1 - u) * 36;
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
        combat.waveTimer = 2.8;
        combat.ammo = MAX_AMMO;
        combat.reloading = false;
        combat.bannerText = `WELLE ${combat.wave - 1} ABGEWEHRT!`;
        combat.bannerSub = `Magazin nachgeladen (1.550) · Welle ${combat.wave} folgt…`;
        combat.bannerTimer = 2.1;
      }
    }

    updateTracersAndHits(dt);
    updateParticles(dt);

    // Procedural Web Audio update (BRRRRRRT + barrel spin)
    const anyFiring = primaryTurret.firing || (combat.subMode === 'auto' && turrets.some((t) => t.firing));
    audio?.updateCiws?.(anyFiring, clamp(primaryTurret.spinRate / 36.0, 0, 1), true);
  }

  // =========================================================================
  // 6. HERO 3/4 GUN-DECK ACTION CAMERA RIG (DESKTOP & MOBILE PORTRAIT)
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

    // Dynamically scale Hero 3/4 Gun-Deck camera using exact horizontal FOV trigonometry
    // so the ENTIRE Phalanx CIWS (pedestal, ammo drum, white radome & full 3.15 m 6-barrel Vulcan)
    // is mathematically guaranteed to sit unclipped in the lower-left third at ANY aspect ratio!
    const aspect = camera.aspect || 1.6;
    const portraitT = clamp((1.15 - aspect) / 0.65, 0, 1);
    const tanHalfVFov = Math.tan(((camera.fov || 46) * 0.5) * DEG2RAD);
    const tanHalfHFov = tanHalfVFov * aspect;

    const backDist = 8.4 + portraitT * 5.0;                       // 8.4 m Landscape -> 13.4 m Portrait
    const rightDist = (0.48 - portraitT * 0.12) * backDist * tanHalfHFov; // Turret center locked at ~26-31% from left edge!
    const heightUp = 4.35 + portraitT * 1.15;                     // Slightly elevated gun-deck vantage
    const lookRight = 0.0;
    const lookUpBias = 5.8 + portraitT * 2.4;                     // Keeps upper 2/3 wide open to sky/water/missiles

    const base = t.root.position;
    const desiredPos = _tmpV2.set(
      base.x - fx * backDist + rx * rightDist,
      base.y + heightUp - Math.sin(pitch) * 1.15,
      base.z - fz * backDist + rz * rightDist
    );
    const desiredLook = _tmpV3.set(
      base.x + _tmpV1.x * 135 + rx * lookRight,
      base.y + lookUpBias + _tmpV1.y * 135,
      base.z + _tmpV1.z * 135 + rz * lookRight
    );

    if (snap || !camInitialized) {
      camPosSmooth.copy(desiredPos);
      camLookSmooth.copy(desiredLook);
      camInitialized = true;
    } else {
      const k = Math.min(1, dt * 8.5);
      camPosSmooth.lerp(desiredPos, k);
      camLookSmooth.lerp(desiredLook, k);
    }

    // Crisp high-frequency micro-recoil shake while firing + heavier blast shake on impacts
    const recoilAmp = t.firing ? 0.068 : 0.0;
    const shakeAmp = recoilAmp + combat.cameraShake * 0.44;
    camera.position.copy(camPosSmooth);
    if (shakeAmp > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shakeAmp;
      camera.position.y += (Math.random() - 0.5) * shakeAmp;
      camera.position.z += (Math.random() - 0.5) * shakeAmp;
    }
    camera.lookAt(camLookSmooth);
  }

  function getDefaultCameraPose(camera) {
    const t = primaryTurret;
    const yaw = t.spec.baseYawRad;
    const pitch = 0.10;

    aimAnglesToDir(yaw, pitch, _tmpV1);
    const fx = Math.cos(yaw);
    const fz = -Math.sin(yaw);
    const rx = -fz;
    const rz = fx;

    const aspect = camera.aspect || 1.6;
    const portraitT = clamp((1.15 - aspect) / 0.65, 0, 1);
    const tanHalfVFov = Math.tan(((camera.fov || 46) * 0.5) * DEG2RAD);
    const tanHalfHFov = tanHalfVFov * aspect;

    const backDist = 8.4 + portraitT * 5.0;
    const rightDist = (0.48 - portraitT * 0.12) * backDist * tanHalfHFov;
    const heightUp = 4.35 + portraitT * 1.15;
    const lookUpBias = 5.8 + portraitT * 2.4;

    const base = t.root.position;
    const pos = new THREE.Vector3(
      base.x - fx * backDist + rx * rightDist,
      base.y + heightUp - Math.sin(pitch) * 1.15,
      base.z - fz * backDist + rz * rightDist
    );
    const farLook = _tmpV3.set(
      base.x + _tmpV1.x * 135,
      base.y + lookUpBias + _tmpV1.y * 135,
      base.z + _tmpV1.z * 135
    );
    // Place OrbitControls pivot along the exact same 3/4 view ray at gun-deck depth
    // so initial framing is 100% identical while orbiting & zooming naturally around the Phalanx mount.
    const viewDir = _tmpV4.copy(farLook).sub(pos).normalize();
    const orbitPivotDist = backDist * 1.15;
    const target = pos.clone().addScaledVector(viewDir, orbitPivotDist);

    return {
      position: [pos.x, pos.y, pos.z],
      target: [target.x, target.y, target.z]
    };
  }

  function syncCameraFromCurrent(camera) {
    camPosSmooth.copy(camera.position);
    camera.getWorldDirection(_tmpV1);
    camLookSmooth.copy(camera.position).addScaledVector(_tmpV1, 135);
    camInitialized = true;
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

  function getManualAim() {
    return {
      yawOffset: combat.manualYawOffset,
      pitch: combat.manualPitch,
      fireHeld: combat.manualFireHeld
    };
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
    getDefaultCameraPose,
    syncCameraFromCurrent,
    getHudState,
    setManualAimFromNormalized,
    addManualAimDelta,
    getManualAim,
    setManualFire
  };
}
