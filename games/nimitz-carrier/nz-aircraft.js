// USS Nimitz (CVN-68) – F-14D Super Tomcat GLB Loader, Parked Deck Air Wing Clones,
// Landing Gear Rig, HDR Afterburners & Soft Procedural Catapult Steam Plume Sprites

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DEG2RAD, NIMITZ_SPECS } from './nz-data.js';
import { buildF14WeaponsAssembly } from '../f14-tomcat/f14-weapons.js';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

const F14_GLB_URL = '../f14-tomcat/assets/models/f14_tomcat.glb?v=0.2.0';
const BASE_SWEEP_DEG = 20;

// 3 static parked F-14D spots along starboard deck edge (75° oversweep; verified clear of Cat 1 wingspan z<=19,
// Elevators 1–3, Island, 9° angled deck, and starboard deck edge with >= 2.4 m margin!)
const PARKED_SPOTS = [
  { x: 64.0,   z: 28.5, rotY: -2.70, loadout: 'deck_light' },
  { x: -66.0,  z: 27.5, rotY: -2.60, loadout: 'tanks_only' },
  { x: -116.0, z: 24.5, rotY: -2.75, loadout: 'deck_light' }
];

/**
 * Generates a soft, organic multi-lobe cloud/steam sprite texture (zero hard sphere edges).
 */
function createSteamSpriteTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const puffs = [
    [64, 64, 54, 0.55],
    [48, 56, 38, 0.42],
    [80, 62, 36, 0.40],
    [60, 78, 34, 0.36],
    [68, 46, 32, 0.34]
  ];
  for (const [px, py, r, alpha] of puffs) {
    const g = ctx.createRadialGradient(px, py, r * 0.08, px, py, r);
    g.addColorStop(0, `rgba(248, 252, 255, ${alpha})`);
    g.addColorStop(0.45, `rgba(226, 238, 248, ${(alpha * 0.55).toFixed(2)})`);
    g.addColorStop(1, 'rgba(215, 230, 245, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
}

/**
 * Helper: builds reusable carrier landing gear struts & wheels for an F-14D.
 */
function buildF14LandingGear(matStrut, matTire) {
  const g = new THREE.Group();
  const noseStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 1.65, 8), matStrut);
  noseStrut.position.set(5.3, -1.2, 0);
  g.add(noseStrut);

  for (const side of [-0.22, 0.22]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 10), matTire);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(5.3, -1.86, side);
    g.add(wheel);
  }

  for (const side of [-1, 1]) {
    const mainStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 1.55, 8), matStrut);
    mainStrut.position.set(-1.6, -1.15, side * 2.45);
    g.add(mainStrut);

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 10), matTire);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(-1.6, -1.72, side * 2.45);
    g.add(tire);
  }
  return g;
}

function createRiggedAircraftSlot(slotIdx, sharedMats) {
  const root = new THREE.Group();
  root.name = `nimitzF14Tomcat_${slotIdx}`;

  // Fallback silhouette (hidden once GLB loads)
  const fallbackGroup = new THREE.Group();
  const fbBody = new THREE.Mesh(new THREE.BoxGeometry(17.5, 1.3, 2.8), sharedMats.fbMat);
  const fbWings = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 19.0), sharedMats.fbMat);
  fbWings.position.set(-1.2, 0.3, 0);
  fallbackGroup.add(fbBody, fbWings);
  root.add(fallbackGroup);

  const gearGroup = buildF14LandingGear(sharedMats.matStrut, sharedMats.matTire);
  root.add(gearGroup);

  // Twin HDR Afterburner Plumes (unique material per slot so independent jets have independent AB intensity)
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
  abGroup.visible = false;
  root.add(abGroup);

  const rig = {
    wingLeft: null,
    wingRight: null,
    stabLeft: null,
    stabRight: null,
    hook: null
  };

  function bindModel(modelClone) {
    rig.wingLeft = modelClone.getObjectByName('WingPivot_Left') || null;
    rig.wingRight = modelClone.getObjectByName('WingPivot_Right') || null;
    rig.stabLeft = modelClone.getObjectByName('StabilatorPivot_Left') || null;
    rig.stabRight = modelClone.getObjectByName('StabilatorPivot_Right') || null;
    rig.hook = modelClone.getObjectByName('HookPivot') || null;
    root.add(modelClone);
    // Mission CAP 2-2-2 low-poly loadout on all active launching/flying/landing F-14Ds
    const weapons = buildF14WeaponsAssembly({ loadout: 'cap222', detailLevel: 'low' });
    weapons.setViewMode('exterior');
    root.add(weapons.group);
    fallbackGroup.visible = false;
  }

  function applyState(aircraftState, elapsedTime, glbLoaded) {
    if (!aircraftState || aircraftState.visible === false) {
      root.visible = false;
      abGroup.visible = false;
      return;
    }

    root.visible = true;
    root.position.set(aircraftState.x, aircraftState.y, aircraftState.z);
    root.rotation.order = 'YZX';
    root.rotation.set(
      aircraftState.rollRad || 0,
      aircraftState.headingRad || 0,
      aircraftState.pitchRad || 0
    );

    const gear = aircraftState.gearDeployed ?? 1;
    gearGroup.visible = gear > 0.05;
    gearGroup.scale.y = Math.max(0.05, gear);

    if (glbLoaded) {
      const sweepDelta = ((aircraftState.sweepDeg ?? 20) - BASE_SWEEP_DEG) * DEG2RAD;
      if (rig.wingRight) rig.wingRight.rotation.y = -sweepDelta;
      if (rig.wingLeft) rig.wingLeft.rotation.y = +sweepDelta;
      if (rig.hook) rig.hook.rotation.z = aircraftState.hookAngleRad || 0;
      const stabPitch = -(aircraftState.pitchRad || 0) * 0.45;
      if (rig.stabRight) rig.stabRight.rotation.z = stabPitch;
      if (rig.stabLeft) rig.stabLeft.rotation.z = stabPitch;
    }

    const ab = aircraftState.afterburner || 0;
    abGroup.visible = ab > 0.04;
    if (abGroup.visible) {
      const flicker = 0.88 + 0.18 * Math.sin(elapsedTime * 52 + slotIdx * 7) + 0.08 * Math.cos(elapsedTime * 97);
      const lenScale = (0.35 + ab * 0.95) * flicker;
      const radScale = 0.7 + ab * 0.35;
      for (const p of abPlumes) {
        p.scale.set(lenScale, radScale, radScale);
      }
      abOuterMat.opacity = Math.min(0.92, ab * 0.9);
      abCoreMat.opacity = Math.min(0.95, ab * 0.95);
    }
  }

  return { root, bindModel, applyState };
}

export function createNimitzAircraft(scene, { onLoaded } = {}) {
  const sharedMats = {
    fbMat: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55, metalness: 0.3 }),
    matStrut: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.7 }),
    matTire: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9, metalness: 0.05 })
  };

  let glbLoaded = false;

  // 3 independently rigged F-14D slots for seamless multi-jet deck logistics
  const f14Scale = NIMITZ_SPECS.f14.scale || 1.0;
  const slots = [0, 1, 2].map((i) => {
    const slot = createRiggedAircraftSlot(i, sharedMats);
    slot.root.scale.setScalar(f14Scale);
    if (i > 0) slot.root.visible = false;
    scene.add(slot.root);
    return slot;
  });

  // Container for static parked F-14Ds on deck (zero extra network downloads!)
  const parkedAirWing = new THREE.Group();
  parkedAirWing.name = 'parkedF14AirWing';
  scene.add(parkedAirWing);

  // =========================================================================
  // LOAD RIGGED F-14D GLB MODEL ONCE -> CLONE TO 3 LIVE SLOTS + PARKED + HANGAR
  // =========================================================================
  if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
    const loader = new GLTFLoader();
    loader.load(
      F14_GLB_URL,
      (gltf) => {
        const model = gltf.scene;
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
        // Seal GLB upper intake louver bays with opaque dark-anthracite plenum blocks (zero deck/sky bleed)
        const matIntakeSeal = new THREE.MeshStandardMaterial({ color: 0x161b22, roughness: 0.9, metalness: 0.1, side: THREE.DoubleSide });
        const sealGeo = new THREE.BoxGeometry(3.2, 0.42, 0.88);
        for (const side of [-1, 1]) {
          const seal = new THREE.Mesh(sealGeo, matIntakeSeal);
          seal.position.set(1.85, 0.18, side * 1.42);
          model.add(seal);
        }

        // 1. Clone 3 static parked F-14Ds (75° carrier oversweep, clear of taxiways!)
        const oversweepRad = (75 - BASE_SWEEP_DEG) * DEG2RAD;
        const deckY = NIMITZ_SPECS.hull.deckY + NIMITZ_SPECS.f14.gearHeightM;
        for (const spot of PARKED_SPOTS) {
          const holder = new THREE.Group();
          holder.scale.setScalar(f14Scale);
          const clone = model.clone(true);
          const wR = clone.getObjectByName('WingPivot_Right');
          const wL = clone.getObjectByName('WingPivot_Left');
          if (wR) wR.rotation.y = -oversweepRad;
          if (wL) wL.rotation.y = +oversweepRad;
          holder.add(clone);
          holder.add(buildF14LandingGear(sharedMats.matStrut, sharedMats.matTire));
          const parkedWeapons = buildF14WeaponsAssembly({ loadout: spot.loadout || 'tanks_only', detailLevel: 'low' });
          parkedWeapons.setViewMode('exterior');
          holder.add(parkedWeapons.group);
          holder.position.set(spot.x, deckY, spot.z);
          holder.rotation.y = spot.rotY;
          parkedAirWing.add(holder);
        }

        // 2. Reuse loaded F-14D GLB in Hangar Bays (zero extra downloads!)
        onLoaded?.(model, () => buildF14LandingGear(sharedMats.matStrut, sharedMats.matTire));

        // 3. Bind all 3 active rigged F-14D slots
        slots[0].bindModel(model);
        slots[1].bindModel(model.clone(true));
        slots[2].bindModel(model.clone(true));
        glbLoaded = true;
      },
      undefined,
      (err) => {
        console.warn('[Nimitz] Could not load F-14 GLB, using fallback silhouette:', err);
      }
    );
  }

  // =========================================================================
  // SOFT PROCEDURAL CATAPULT STEAM SPRITES (Billowing Wisps, zero spheres!)
  // =========================================================================
  const STEAM_COUNT = 46;
  const steamTex = createSteamSpriteTexture();
  const steamGroup = new THREE.Group();
  steamGroup.name = 'catapultSteamPlume';
  scene.add(steamGroup);

  const steamPuffs = Array.from({ length: STEAM_COUNT }, (_, i) => {
    const mat = new THREE.SpriteMaterial({
      map: steamTex,
      color: 0xf4f9ff,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    steamGroup.add(sprite);
    return {
      sprite,
      mat,
      age: (i / STEAM_COUNT) * 2.6,
      life: 1.6 + Math.random() * 1.4,
      x: NIMITZ_SPECS.catapults[0].startX,
      y: NIMITZ_SPECS.hull.deckY + 0.4,
      z: NIMITZ_SPECS.catapults[0].z,
      vx: -10 - Math.random() * 12,
      vy: 1.4 + Math.random() * 2.2,
      vz: (Math.random() - 0.5) * 4.2,
      rotSpeed: (Math.random() - 0.5) * 1.1,
      baseScale: 2.2 + Math.random() * 2.4
    };
  });

  function updateSteam(dt, machinery) {
    const intensity = machinery?.steamIntensity || 0;
    const cat1 = NIMITZ_SPECS.catapults[0];
    const shuttleX = machinery?.catShuttleX ?? cat1.startX;
    const deckY = NIMITZ_SPECS.hull.deckY;

    steamGroup.visible = intensity > 0.03;
    if (!steamGroup.visible) return;

    for (let i = 0; i < STEAM_COUNT; i++) {
      const p = steamPuffs[i];
      p.age += dt;
      if (p.age >= p.life) {
        p.age = 0;
        const span = Math.max(8, shuttleX - cat1.startX + 10);
        p.x = cat1.startX + Math.random() * span;
        p.y = deckY + 0.35 + Math.random() * 0.45;
        p.z = cat1.z + (Math.random() - 0.5) * 2.2;
        p.vx = -11 - Math.random() * 12; // Swept aft by 28 kt wind over deck!
        p.vy = 1.2 + Math.random() * 2.4;
        p.vz = (Math.random() - 0.5) * 4.2;
        p.mat.rotation = Math.random() * Math.PI * 2;
      }

      const u = p.age / p.life;
      p.x += p.vx * dt;
      p.y += p.vy * dt * (1 - u * 0.45);
      p.z += p.vz * dt;
      p.mat.rotation += p.rotSpeed * dt;

      const alphaEnv = Math.sin(Math.min(1, u * 3.5) * (Math.PI / 2)) * Math.pow(1 - u, 1.35);
      p.mat.opacity = Math.min(0.42, alphaEnv * intensity * 0.52);

      const s = p.baseScale * (0.55 + u * 2.4);
      p.sprite.position.set(p.x, p.y, p.z);
      p.sprite.scale.set(s * 1.45, s * 0.95, 1);
    }
  }

  // Single-aircraft update (used in Playable Mode & CIWS Mode -> hides slots 1 & 2 to avoid collisions!)
  function update(aircraftState, machinery, dt, elapsedTime) {
    slots[0].applyState(aircraftState, elapsedTime, glbLoaded);
    slots[1].applyState(null, elapsedTime, glbLoaded);
    slots[2].applyState(null, elapsedTime, glbLoaded);
    updateSteam(dt || 0.016, machinery);
  }

  // Multi-aircraft fleet update (used in Explainer Mode seamless 3-jet logistics loop!)
  function updateFleet(aircraftList, machinery, dt, elapsedTime) {
    for (let i = 0; i < slots.length; i++) {
      slots[i].applyState(aircraftList?.[i] || null, elapsedTime, glbLoaded);
    }
    updateSteam(dt || 0.016, machinery);
  }

  return {
    group: slots[0].root,
    isLoaded: () => glbLoaded,
    update,
    updateFleet
  };
}
