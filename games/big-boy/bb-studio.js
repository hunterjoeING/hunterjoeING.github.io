import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { createOutputPass } from './bb-output.js';
import { BIG_BOY_SPECS } from './specs.js';
import { BIG_BOY_TOUR_STEPS } from './bb-data.js';
import { quality } from './bb-quality.js';

export function createStudio(canvas, viewport) {
  const defaultTarget = new THREE.Vector3(...BIG_BOY_TOUR_STEPS[0].cameraTarget);
  const defaultPosition = new THREE.Vector3(...BIG_BOY_TOUR_STEPS[0].cameraPos);
  const direction = defaultPosition.clone().sub(defaultTarget).normalize();
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio));
  renderer.localClippingEnabled = true;
  renderer.info.autoReset = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  // Long bands of sky between the horizon and the depot roof give the
  // lacquer and vertical glass a reflection that moves as the viewer orbits.
  const skylight = new THREE.MeshBasicMaterial({ vertexColors: true });
  const strip = new THREE.BoxGeometry(19, 3.6, .08);
  const positions = strip.attributes.position;
  const sky = new THREE.Float32BufferAttribute(new Float32Array(positions.count * 3), 3);
  for (let i = 0; i < positions.count; i++) {
    const flux = positions.getY(i) > 0 ? 2.8 : .24;
    sky.setXYZ(i, flux * .84, flux, flux * 1.16);
  }
  strip.setAttribute('color', sky);
  for (const side of [-1, 1]) {
    const opening = new THREE.Mesh(strip, skylight);
    opening.position.set(-2 * side, .8, 10.8 * side);
    opening.rotation.z = .13 * side;
    room.add(opening);
  }
  const envTex = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.85;

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.12, 220);
  camera.position.copy(defaultPosition);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.copy(defaultTarget);
  controls.minDistance = 2.6;
  controls.maxDistance = 145;
  controls.maxPolarAngle = Math.PI * 0.495; // Keep camera cleanly above ground ballast

  // Studio / Dramatic Railway Depot Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b2f28, 0.72);
  scene.add(hemiLight);

  // Warm sunlight / depot key light casting crisp soft shadows onto track & running gear
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.55);
  keyLight.position.set(11, 19, 17);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 65;
  keyLight.shadow.camera.left = -36;
  keyLight.shadow.camera.right = 22;
  keyLight.shadow.camera.top = 22;
  keyLight.shadow.camera.bottom = -22;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Cool steel rim light behind locomotive to sculpt the massive UP black silhouette!
  const rimLight = new THREE.DirectionalLight(0xb6c9df, 1.35);
  rimLight.position.set(-10, 14, -18);
  scene.add(rimLight);

  // Ground yard plane beneath track embankment
  const groundMat = new THREE.MeshLambertMaterial({ color: 0x1e242c });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.59;
  ground.receiveShadow = true;
  scene.add(ground);

  // Post-Processing: EffectComposer + RenderPass + Subtle UnrealBloomPass + OutputPass
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(1);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.34, 0.55, 0.96);
  const outputPass = createOutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  let fogDensity;
  function syncThemeLighting() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const bgHex = dark ? 0x344656 : 0xeaf0f7;
    scene.background = new THREE.Color(bgHex);
    fogDensity = dark ? 0.009 : 0.0065;
    scene.fog = new THREE.FogExp2(bgHex, fogDensity);
    groundMat.color.setHex(dark ? 0x303841 : 0xb4bdc4);
    hemiLight.intensity = dark ? 0.86 : 1.05;
    keyLight.intensity = dark ? 2.95 : 2.85;
    rimLight.intensity = dark ? 2.2 : 1.95;
    scene.environmentIntensity = dark ? .93 : .96;
    bloomPass.strength = dark ? 0.32 : 0.14;
    bloomPass.threshold = dark ? 1.28 : 1.38;
    renderer.toneMappingExposure = dark ? 1.12 : 1.06;
  }

  let overview = true;
  controls.addEventListener('start', () => { overview = false; });
  function handleResize() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    // Fit the near pilot corners as well as the far tender corners. The
    // horizontal field of view alone misses the perspective foreshortening.
    const { boiler, tender } = BIG_BOY_SPECS.layout;
    const right = new THREE.Vector3(0, 1, 0).cross(direction).normalize();
    const up = direction.clone().cross(right);
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let distance = 0;
    for (const x of [boiler.tenderFrontX - tender.length, boiler.pilotTipX]) {
      for (const y of [0, boiler.stackTopY]) for (const z of [-1.72, 1.72]) {
        const v = new THREE.Vector3(x, y, z).sub(defaultTarget);
        const horizontal = Math.abs(v.dot(right)) / (camera.aspect * slope * .90);
        const vertical = Math.abs(v.dot(up)) / (slope * .76);
        distance = Math.max(distance, v.dot(direction) + Math.max(horizontal, vertical));
      }
    }
    defaultPosition.copy(defaultTarget).addScaledVector(direction, distance);
    if (overview) camera.position.copy(defaultPosition);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    // On a 1× desktop screen the extra coverage preserves subpixel handrails
    // and tyre stripes. Low quality and HiDPI use the actual drawing buffer.
    const ratio = quality.low ? renderer.getPixelRatio() : Math.max(1.12, renderer.getPixelRatio());
    const width = Math.round(w * ratio), height = Math.round(h * ratio);
    composer.setSize(width, height);
    outputPass.uniforms.texel.value.set(1 / width, 1 / height);
  }

  function render(state, dirty) {
    // Portrait framing needs a longer lens-to-model distance for the same train.
    scene.fog.density = fogDensity * Math.min(1, 38 / controls.getDistance());
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate ||= dirty;
    renderer.info.reset();
    bloomPass.enabled = !quality.low && (state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway || state.xray);
    composer.render();
  }
  return {
    scene, renderer, controls, camera, defaultPosition, defaultTarget,
    render, handleResize, syncThemeLighting,
    leaveOverview() { overview = false; },
    enterOverview() { overview = true; }
  };
}
