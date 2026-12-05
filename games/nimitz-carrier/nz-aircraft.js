// USS Nimitz (CVN-68) – F-14D Super Tomcat GLB Loader, Landing Gear Rig, HDR Afterburners & Catapult Steam Plume
// Reuses ../f14-tomcat/assets/models/f14_tomcat.glb (1 unit = 1 meter, +X nose, +Y up, +Z starboard)

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DEG2RAD, NIMITZ_SPECS } from './nz-data.js';

const F14_GLB_URL = '../f14-tomcat/assets/models/f14_tomcat.glb?v=0.2.0';
const BASE_SWEEP_DEG = 20;

export function createNimitzAircraft(scene, { onLoaded } = {}) {
  const root = new THREE.Group();
  root.name = 'nimitzF14Tomcat';

  const rig = {
    wingLeft: null,
    wingRight: null,
    stabLeft: null,
    stabRight: null,
    hook: null
  };

  let glbLoaded = false;

  // =========================================================================
  // 1. PROCEDURAL FALLBACK SILHOUETTE (hidden once f14_tomcat.glb loads)
  // =========================================================================
  const fallbackGroup = new THREE.Group();
  const fbMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55, metalness: 0.3 });
  const fbBody = new THREE.Mesh(new THREE.BoxGeometry(17.5, 1.3, 2.8), fbMat);
  const fbWings = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 19.0), fbMat);
  fbWings.position.set(-1.2, 0.3, 0);
  fallbackGroup.add(fbBody, fbWings);
  root.add(fallbackGroup);

  // =========================================================================
  // 2. RETRACTABLE CARRIER LANDING GEAR + LAUNCH BAR (attached under GLB)
  // =========================================================================
  const gearGroup = new THREE.Group();
  const matStrut = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.7 });
  const matTire = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9, metalness: 0.05 });

  // Nose landing gear (x = +5.3, drops to y = -2.18)
  const noseStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 1.65, 8), matStrut);
  noseStrut.position.set(5.3, -1.2, 0);
  gearGroup.add(noseStrut);

  for (const side of [-0.22, 0.22]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 12), matTire);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(5.3, -1.86, side);
    gearGroup.add(wheel);
  }

  // Twin Main Landing Gear (x = -1.6, z = ±2.45)
  for (const side of [-1, 1]) {
    const mainStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 1.55, 8), matStrut);
    mainStrut.position.set(-1.6, -1.15, side * 2.45);
    gearGroup.add(mainStrut);

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 12), matTire);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(-1.6, -1.72, side * 2.45);
    gearGroup.add(tire);
  }

  root.add(gearGroup);

  // =========================================================================
  // 3. TWIN HDR AFTERBURNER PLUMES (Selective Bloom!)
  // =========================================================================
  const abGroup = new THREE.Group();
  const abOuterMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.6, 1.05, 0.22),
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const abCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.2, 2.7, 1.8),
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const abPlumes = [];
  for (const side of [-1, 1]) {
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(-8.15, -0.08, side * 1.38);

    const outerCone = new THREE.Mesh(new THREE.ConeGeometry(0.56, 5.2, 12, 1, true), abOuterMat);
    outerCone.rotation.z = Math.PI / 2;
    outerCone.position.x = -2.6;
    nozzleGroup.add(outerCone);

    const coreCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3.4, 10, 1, true), abCoreMat);
    coreCone.rotation.z = Math.PI / 2;
    coreCone.position.x = -1.7;
    nozzleGroup.add(coreCone);

    abGroup.add(nozzleGroup);
    abPlumes.push(nozzleGroup);
  }
  root.add(abGroup);

  // =========================================================================
  // 4. LOAD RIGGED F-14D GLB MODEL (1:1 Meter Scale)
  // =========================================================================
  if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
    const loader = new GLTFLoader();
    loader.load(
      F14_GLB_URL,
      (gltf) => {
        const model = gltf.scene;
        rig.wingLeft = model.getObjectByName('WingPivot_Left') || null;
        rig.wingRight = model.getObjectByName('WingPivot_Right') || null;
        rig.stabLeft = model.getObjectByName('StabilatorPivot_Left') || null;
        rig.stabRight = model.getObjectByName('StabilatorPivot_Right') || null;
        rig.hook = model.getObjectByName('HookPivot') || null;

        model.traverse((child) => {
          if (!child.isMesh) return;
          child.castShadow = true;
          child.receiveShadow = true;
          const mat = Array.isArray(child.material) ? child.material[0] : child.material;
          if (mat && mat.map) {
            mat.map.anisotropy = 4;
            mat.map.colorSpace = THREE.SRGBColorSpace;
          }
        });

        root.add(model);
        fallbackGroup.visible = false;
        glbLoaded = true;
        onLoaded?.();
      },
      undefined,
      (err) => {
        console.warn('[Nimitz] Could not load F-14 GLB, using fallback silhouette:', err);
      }
    );
  }

  scene.add(root);

  // =========================================================================
  // 5. CATAPULT STEAM PLUME SYSTEM (Soft Billowing Steam along Cat 1)
  // =========================================================================
  const STEAM_COUNT = 64;
  const steamGeo = new THREE.SphereGeometry(1.0, 8, 6);
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xeff6ff,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const steamInst = new THREE.InstancedMesh(steamGeo, steamMat, STEAM_COUNT);
  steamInst.frustumCulled = false;
  scene.add(steamInst);

  const steamData = Array.from({ length: STEAM_COUNT }, (_, i) => ({
    age: (i / STEAM_COUNT) * 2.4,
    life: 1.4 + Math.random() * 1.2,
    x: NIMITZ_SPECS.catapults[0].startX,
    y: NIMITZ_SPECS.hull.deckY + 0.5,
    z: NIMITZ_SPECS.catapults[0].z,
    vx: -8 - Math.random() * 10,
    vy: 2.2 + Math.random() * 2.8,
    vz: (Math.random() - 0.5) * 3.5,
    scale: 0.1
  }));
  const dummy = new THREE.Object3D();

  function updateSteam(dt, machinery) {
    const intensity = machinery?.steamIntensity || 0;
    const cat1 = NIMITZ_SPECS.catapults[0];
    const shuttleX = machinery?.catShuttleX ?? cat1.startX;
    const deckY = NIMITZ_SPECS.hull.deckY;

    steamMat.opacity = Math.min(0.46, intensity * 0.46);
    steamInst.visible = intensity > 0.03;
    if (!steamInst.visible) return;

    for (let i = 0; i < STEAM_COUNT; i++) {
      const p = steamData[i];
      p.age += dt;
      if (p.age >= p.life) {
        p.age = 0;
        // Spawn along the active steam slot between startX and shuttleX
        const spawnX = cat1.startX + Math.random() * Math.max(4, shuttleX - cat1.startX + 4);
        p.x = spawnX;
        p.y = deckY + 0.35;
        p.z = cat1.z + (Math.random() - 0.5) * 2.0;
        p.vx = -12 - Math.random() * 10; // Blows aft with 28 kt wind over deck!
        p.vy = 1.6 + Math.random() * 2.4;
        p.vz = (Math.random() - 0.5) * 3.6;
      }

      const u = p.age / p.life;
      p.x += p.vx * dt;
      p.y += p.vy * dt * (1 - u * 0.4);
      p.z += p.vz * dt;

      const s = (0.8 + u * 4.2) * (1 - u * 0.65) * Math.min(1, intensity * 1.4);
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(s * 1.4, s * 0.72, s * 1.1);
      dummy.updateMatrix();
      steamInst.setMatrixAt(i, dummy.matrix);
    }
    steamInst.instanceMatrix.needsUpdate = true;
  }

  // =========================================================================
  // 6. UPDATE AIRCRAFT POSE, SURFACES, AFTERBURNERS & STEAM
  // =========================================================================
  function update(aircraftState, machinery, dt, elapsedTime) {
    if (!aircraftState) return;

    root.position.set(aircraftState.x, aircraftState.y, aircraftState.z);
    // Euler order YZX: heading (Y) -> pitch (Z) -> roll (X) for +X-forward aircraft!
    root.rotation.order = 'YZX';
    root.rotation.set(
      aircraftState.rollRad || 0,
      aircraftState.headingRad || 0,
      aircraftState.pitchRad || 0
    );

    // Landing gear visibility/retraction
    const gear = aircraftState.gearDeployed ?? 1;
    gearGroup.visible = gear > 0.05;
    gearGroup.scale.y = Math.max(0.05, gear);

    // GLB movable control surfaces
    if (glbLoaded) {
      const sweepDelta = ((aircraftState.sweepDeg ?? 20) - BASE_SWEEP_DEG) * DEG2RAD;
      if (rig.wingRight) rig.wingRight.rotation.y = -sweepDelta;
      if (rig.wingLeft) rig.wingLeft.rotation.y = +sweepDelta;
      if (rig.hook) rig.hook.rotation.z = aircraftState.hookAngleRad || 0;
      const stabPitch = -(aircraftState.pitchRad || 0) * 0.45;
      if (rig.stabRight) rig.stabRight.rotation.z = stabPitch;
      if (rig.stabLeft) rig.stabLeft.rotation.z = stabPitch;
    }

    // Twin HDR Afterburner flames with subtle high-frequency flicker
    const ab = aircraftState.afterburner || 0;
    abGroup.visible = ab > 0.04;
    if (abGroup.visible) {
      const flicker = 0.88 + 0.18 * Math.sin(elapsedTime * 52) + 0.08 * Math.cos(elapsedTime * 97);
      const lenScale = (0.35 + ab * 0.95) * flicker;
      const radScale = 0.7 + ab * 0.35;
      for (const p of abPlumes) {
        p.scale.set(lenScale, radScale, radScale);
      }
      abOuterMat.opacity = Math.min(0.92, ab * 0.9);
      abCoreMat.opacity = Math.min(0.95, ab * 0.95);
    }

    updateSteam(dt || 0.016, machinery);
  }

  return {
    group: root,
    isLoaded: () => glbLoaded,
    update
  };
}
