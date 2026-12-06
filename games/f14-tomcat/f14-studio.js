// Grumman F-14D Super Tomcat – 3D Engineering Studio Lighting, Selective Bloom & Smooth Orbit Camera

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { CAMERA_PRESETS } from './f14-physics.js';

export function createF14Studio(canvas, viewport) {
  const defaultPreset = CAMERA_PRESETS[0];

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();

  // Studio PMREM reflection environment for crisp titanium, chrome & canopy reflections
  let envTex = null;
  function rebuildEnvironment() {
    if (envTex) {
      envTex.dispose();
      envTex = null;
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    envTex = pmrem.fromScene(room, 0.04).texture;
    room.dispose();
    pmrem.dispose();
    scene.environment = envTex;
    scene.environmentIntensity = 0.86;
  }
  rebuildEnvironment();

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 2.0, 20000);
  camera.position.set(...defaultPreset.position);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.target.set(...defaultPreset.target);
  controls.minDistance = 3.6;
  controls.maxDistance = 44.0;
  controls.maxPolarAngle = Math.PI * 0.92;

  // 3-Point Atmospheric Flight Lighting Rig (driven dynamically by Biome Preset)
  const hemiLight = new THREE.HemisphereLight(0x8ec5fc, 0x3b3026, 1.05);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffcc85, 3.1);
  keyLight.position.set(22, 9, -16);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 68;
  keyLight.shadow.camera.left = -16;
  keyLight.shadow.camera.right = 16;
  keyLight.shadow.camera.top = 16;
  keyLight.shadow.camera.bottom = -16;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffb366, 1.85);
  rimLight.position.set(-16, 8, 16);
  scene.add(rimLight);

  // Subtle under-belly bounce light from water/fjord below so ventral intakes stay crisp
  const bellyLight = new THREE.DirectionalLight(0x9ec5e8, 0.62);
  bellyLight.position.set(4, -12, 8);
  scene.add(bellyLight);

  // Legacy hangar deck grid kept hidden while endless 3D terrain world is active
  const floorGroup = new THREE.Group();
  floorGroup.visible = false;
  const shadowFloorMat = new THREE.ShadowMaterial({ opacity: 0.22 });
  const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), shadowFloorMat);
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -2.65;
  shadowFloor.receiveShadow = true;
  floorGroup.add(shadowFloor);

  const gridHelper = new THREE.GridHelper(34, 34, 0x3b82f6, 0x334155);
  gridHelper.position.y = -2.64;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.16;
  floorGroup.add(gridHelper);
  scene.add(floorGroup);

  // Post-processing: Selective UnrealBloomPass (high threshold > 1.2 -> ONLY HDR flames, Mach diamonds & sun glint bloom!)
  let renderTarget = null;
  let composer = null;
  let bloomPass = null;

  function rebuildComposer() {
    if (composer) composer.dispose();
    if (renderTarget) renderTarget.dispose();
    const w = Math.max(1, viewport.clientWidth || 1280);
    const h = Math.max(1, viewport.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderTarget = new THREE.WebGLRenderTarget(w * dpr, h * dpr, { type: THREE.HalfFloatType });
    composer = new EffectComposer(renderer, renderTarget);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.34, 0.45, 1.24);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
  }
  rebuildComposer();

  let activeBiome = null;
  let baseFov = 40;
  let currentFovOffset = 0;
  let targetFovOffset = 0;

  function applyBiomeLighting(biome, sunDirVec) {
    if (!biome) return;
    activeBiome = biome;
    scene.fog = null; // Height-dependent atmospheric fog is computed per-fragment in world shaders
    scene.background = new THREE.Color(biome.skyHorizon[0], biome.skyHorizon[1], biome.skyHorizon[2]);

    hemiLight.color.setHex(biome.hemiSkyColor);
    hemiLight.groundColor.setHex(biome.hemiGroundColor);
    hemiLight.intensity = biome.hemiIntensity;

    keyLight.color.setRGB(biome.sunColor[0], biome.sunColor[1], biome.sunColor[2]);
    keyLight.intensity = biome.sunIntensity;

    rimLight.color.setHex(biome.rimColor);
    rimLight.intensity = biome.rimIntensity;

    bellyLight.color.setHex(biome.bellyColor);
    bellyLight.intensity = biome.bellyIntensity;

    if (sunDirVec) {
      updateSunDirection(sunDirVec);
    }

    renderer.toneMappingExposure = biome.exposure || 1.05;
  }

  function updateSunDirection(sunDirVec) {
    if (!sunDirVec) return;
    keyLight.position.set(sunDirVec.x * 28, Math.max(7.5, sunDirVec.y * 28), sunDirVec.z * 28);
    // Warm grazing rim light opposite/back-side of sun to outline the Tomcat silhouette
    rimLight.position.set(-sunDirVec.x * 18, Math.max(6.0, sunDirVec.y * 14 + 5.0), -sunDirVec.z * 18);
  }

  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    scene.environmentIntensity = dark ? 0.88 : 0.94;
    shadowFloorMat.opacity = dark ? 0.32 : 0.16;
    gridHelper.material.opacity = dark ? 0.20 : 0.13;
    // Keep bloom subtle and crisp in both dark and light mode (ONLY HDR > 1.24 flames bloom!)
    bloomPass.strength = dark ? 0.34 : 0.24;
    bloomPass.threshold = dark ? 1.24 : 1.32;
    if (!activeBiome) {
      const bgHex = dark ? 0x0b1220 : 0xe8eff8;
      scene.background = new THREE.Color(bgHex);
      renderer.toneMappingExposure = dark ? 1.02 : 1.00;
    } else {
      renderer.toneMappingExposure = activeBiome.exposure || 1.05;
    }
  }

  function setDynamicFovOffset(deg) {
    targetFovOffset = Math.max(0, Math.min(5.0, deg));
  }

  function resize() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    baseFov = camera.aspect < 0.85 ? 54 : 40;
    camera.fov = baseFov + currentFovOffset;
    camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  }

  // Smooth damped camera preset flights
  let flight = null;
  controls.addEventListener('start', () => { flight = null; });

  function flyTo(positionArr, targetArr, duration = 0.72) {
    flight = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...positionArr),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...targetArr),
      t: 0,
      duration
    };
  }

  function updateCamera(dt) {
    if (flight) {
      flight.t += dt;
      const u = Math.min(1, flight.t / flight.duration);
      const ease = 1 - Math.pow(1 - u, 3);
      camera.position.lerpVectors(flight.startPos, flight.endPos, ease);
      controls.target.lerpVectors(flight.startTarget, flight.endTarget, ease);
      if (u >= 1) flight = null;
    }
    controls.update();

    // Attenuate speed-FOV during tight close-up inspection (< 11 m) so internal cutaway stays crisp
    const dist = camera.position.distanceTo(controls.target);
    const distScale = Math.max(0, Math.min(1, (dist - 8.5) / 6.5));
    const desiredOffset = targetFovOffset * distScale;
    const nextOffset = currentFovOffset + (desiredOffset - currentFovOffset) * Math.min(1, dt * 3.0);
    if (Math.abs(nextOffset - currentFovOffset) > 0.015) {
      currentFovOffset = nextOffset;
      camera.fov = baseFov + currentFovOffset;
      camera.updateProjectionMatrix();
    }
  }

  let contextLost = false;
  const TEX_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'bumpMap', 'emissiveMap', 'alphaMap', 'envMap'];

  function markSceneResourcesDirty() {
    scene.traverse((obj) => {
      if (!obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        for (const key of TEX_KEYS) {
          if (m[key]) m[key].needsUpdate = true;
        }
        if (m.uniforms) {
          for (const u of Object.values(m.uniforms)) {
            if (u && u.value && u.value.isTexture) u.value.needsUpdate = true;
          }
        }
        m.needsUpdate = true;
      }
    });
  }

  function recoverContext() {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.localClippingEnabled = true;
    if (keyLight.shadow.map) {
      keyLight.shadow.map.dispose();
      keyLight.shadow.map = null;
    }
    keyLight.shadow.needsUpdate = true;
    renderer.shadowMap.needsUpdate = true;

    rebuildEnvironment();
    rebuildComposer();
    markSceneResourcesDirty();
    syncTheme();
    if (activeBiome) applyBiomeLighting(activeBiome);
    resize();
  }

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
  }, false);

  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    recoverContext();
  }, false);

  function render() {
    if (contextLost || !composer) return;
    composer.render();
  }

  syncTheme();
  resize();

  return {
    renderer,
    scene,
    camera,
    controls,
    syncTheme,
    applyBiomeLighting,
    updateSunDirection,
    setDynamicFovOffset,
    resize,
    flyTo,
    updateCamera,
    render,
    isContextLost: () => contextLost,
    recoverContext,
    markSceneResourcesDirty
  };
}
