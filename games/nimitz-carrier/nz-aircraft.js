// USS Nimitz (CVN-68) – F-14D Super Tomcat GLB Loader, Parked Deck Air Wing Clones,
// Landing Gear Rig, HDR Afterburners & Soft Procedural Catapult Steam Plume Sprites

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DEG2RAD, NIMITZ_SPECS } from './nz-data.js';

const F14_GLB_URL = '../f14-tomcat/assets/models/f14_tomcat.glb?v=0.2.0';
const BASE_SWEEP_DEG = 20;

// 4 static parked F-14D spots along starboard deck edge (strictly clear of Cat 1–2 & 9° angled deck!)
const PARKED_SPOTS = [
  { x: 34.0, z: 25.2, rotY: -2.35 },
  { x: 8.5, z: 26.0, rotY: -2.55 },
  { x: -84.0, z: 26.5, rotY: -2.15 },
  { x: -107.0, z: 25.4, rotY: -2.32 }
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

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
  // 2. RETRACTABLE CARRIER LANDING GEAR
  // =========================================================================
  const matStrut = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.7 });
  const matTire = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9, metalness: 0.05 });
  const gearGroup = buildF14LandingGear(matStrut, matTire);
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

  // Container for static parked F-14Ds on deck (zero extra network downloads!)
  const parkedAirWing = new THREE.Group();
  parkedAirWing.name = 'parkedF14AirWing';
  scene.add(parkedAirWing);

  // =========================================================================
  // 4. LOAD RIGGED F-14D GLB MODEL + CLONE 4 PARKED DECK F-14Ds (75° Oversweep)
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

        // Clone 4 static parked F-14Ds BEFORE attaching main rig (75° carrier oversweep!)
        const oversweepRad = (75 - BASE_SWEEP_DEG) * DEG2RAD;
        const deckY = NIMITZ_SPECS.hull.deckY + NIMITZ_SPECS.f14.gearHeightM;
        for (const spot of PARKED_SPOTS) {
          const holder = new THREE.Group();
          const clone = model.clone(true);
          const wR = clone.getObjectByName('WingPivot_Right');
          const wL = clone.getObjectByName('WingPivot_Left');
          if (wR) wR.rotation.y = -oversweepRad;
          if (wL) wL.rotation.y = +oversweepRad;
          holder.add(clone);
          holder.add(buildF14LandingGear(matStrut, matTire));
          holder.position.set(spot.x, deckY, spot.z);
          holder.rotation.y = spot.rotY;
          parkedAirWing.add(holder);
        }

        // Reuse already-loaded F-14D GLB in Hangar Bays & Animated Elevator 2 (zero extra downloads!)
        onLoaded?.(model, () => buildF14LandingGear(matStrut, matTire));

        // Bind active hero F-14D rig
        rig.wingLeft = model.getObjectByName('WingPivot_Left') || null;
        rig.wingRight = model.getObjectByName('WingPivot_Right') || null;
        rig.stabLeft = model.getObjectByName('StabilatorPivot_Left') || null;
        rig.stabRight = model.getObjectByName('StabilatorPivot_Right') || null;
        rig.hook = model.getObjectByName('HookPivot') || null;

        root.add(model);
        fallbackGroup.visible = false;
        glbLoaded = true;
      },
      undefined,
      (err) => {
        console.warn('[Nimitz] Could not load F-14 GLB, using fallback silhouette:', err);
      }
    );
  }

  scene.add(root);

  // =========================================================================
  // 5. SOFT PROCEDURAL CATAPULT STEAM SPRITES (Billowing Wisps, zero spheres!)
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

      // Smooth fade-in then gentle billow fade-out
      const alphaEnv = Math.sin(Math.min(1, u * 3.5) * (Math.PI / 2)) * Math.pow(1 - u, 1.35);
      p.mat.opacity = Math.min(0.42, alphaEnv * intensity * 0.52);

      const s = p.baseScale * (0.55 + u * 2.4);
      p.sprite.position.set(p.x, p.y, p.z);
      p.sprite.scale.set(s * 1.45, s * 0.95, 1);
    }
  }

  // =========================================================================
  // 6. UPDATE AIRCRAFT POSE, SURFACES, AFTERBURNERS & STEAM
  // =========================================================================
  function update(aircraftState, machinery, dt, elapsedTime) {
    if (!aircraftState) return;
    const isVisible = aircraftState.visible !== false;
    root.visible = isVisible;
    if (!isVisible) {
      abGroup.visible = false;
      updateSteam(dt || 0.016, machinery);
      return;
    }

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
