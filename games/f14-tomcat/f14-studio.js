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
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.86;

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.12, 240);
  camera.position.set(...defaultPreset.position);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.target.set(...defaultPreset.target);
  controls.minDistance = 2.4;
  controls.maxDistance = 38.0;
  controls.maxPolarAngle = Math.PI * 0.88;

  // 3-Point Aerospace Hangar / Studio Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x263242, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.35);
  keyLight.position.set(12, 18, 16);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 54;
  keyLight.shadow.camera.left = -15;
  keyLight.shadow.camera.right = 15;
  keyLight.shadow.camera.top = 15;
  keyLight.shadow.camera.bottom = -15;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.45);
  rimLight.position.set(-14, 10, -14);
  scene.add(rimLight);

  // Subtle under-belly fill light so ventral intakes, ramps & arrestor hook stay crisp
  const bellyLight = new THREE.DirectionalLight(0xbae6fd, 0.72);
  bellyLight.position.set(4, -10, 8);
  scene.add(bellyLight);

  // Clean subtle engineering reference deck grid far enough below (-2.65 m) for carrier-hangar depth
  const floorGroup = new THREE.Group();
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

  // Post-processing: Selective UnrealBloomPass (high threshold > 1.05 -> ONLY HDR flames & Mach diamonds bloom!)
  const renderTarget = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, renderTarget);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.36, 0.45, 1.08);
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const bgHex = dark ? 0x0b1220 : 0xe8eff8;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, dark ? 0.012 : 0.010);
    hemiLight.intensity = dark ? 0.82 : 1.05;
    keyLight.intensity = dark ? 2.45 : 2.35;
    rimLight.intensity = dark ? 1.55 : 1.15;
    scene.environmentIntensity = dark ? 0.88 : 0.94;
    shadowFloorMat.opacity = dark ? 0.32 : 0.16;
    gridHelper.material.opacity = dark ? 0.20 : 0.13;
    // Keep bloom subtle and crisp in both dark and light mode (zero paint washout — ONLY HDR > 1.25 flames bloom!)
    bloomPass.strength = dark ? 0.34 : 0.20;
    bloomPass.threshold = dark ? 1.22 : 1.32;
    renderer.toneMappingExposure = dark ? 1.02 : 1.00;
  }

  function resize() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.85 ? 54 : 40;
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
  }

  function render() {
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
    resize,
    flyTo,
    updateCamera,
    render
  };
}
