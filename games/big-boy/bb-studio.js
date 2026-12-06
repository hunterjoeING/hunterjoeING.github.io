import { conveyorLayer, inspectionBackground } from './bb-stoker-view.js';
import { rupture } from './bb-explosion-data.js';
import { reflectScenery } from './bb-river.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { lightReceiver } from './bb-lights.js';
import { buildTerrain } from './bb-terrain.js';
import { createAO } from './bb-ao.js';
import { temporalResolve } from './bb-temporal.js';
import { createOutputPass } from './bb-output.js';
import { BIG_BOY_SPECS } from './specs.js';
import { antialiasBuffer, quality } from './bb-quality.js';
import { followShadows, showShadowReceivers } from './bb-shadows.js';
import { attachWebGLRecovery, canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';

export function createStudio(canvas, viewport) {
  const defaultTarget = new THREE.Vector3(-3.8, 2.15, 0);
  const defaultPosition = new THREE.Vector3(15, 6.35, -29);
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
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  let envRT = null;
  function rebuildEnvironment() {
    if (envRT) {
      envRT.dispose();
      envRT = null;
    }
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
    envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
    strip.dispose();
    skylight.dispose();
    room.dispose();
    pmrem.dispose();
  }
  rebuildEnvironment();
  scene.environmentIntensity = 0.85;

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.12, 480);
  camera.position.copy(defaultPosition);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.copy(defaultTarget);
  controls.minDistance = 2.6;
  controls.maxDistance = 950;
  controls.maxPolarAngle = Math.PI * 0.495; // Keep camera cleanly above ground ballast

  // Studio / Dramatic Railway Depot Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b2f28, 0.72);
  scene.add(hemiLight);

  // Warm sunlight / depot key light casting crisp soft shadows onto track & running gear
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.55);
  keyLight.position.set(11, 19, 17);
  keyLight.castShadow = true;
  scene.add(keyLight, keyLight.target);
  const updateShadows = followShadows(keyLight, scene, quality);

  // Cool steel rim light behind locomotive to sculpt the massive UP black silhouette!
  const rimLight = new THREE.DirectionalLight(0xb6c9df, 1.35);
  rimLight.position.set(-10, 14, -18);
  scene.add(rimLight);

  const inspectionLight = new THREE.PointLight(0xffe6c6, 6, 4);
  inspectionLight.visible = false;
  scene.add(inspectionLight);
  for (const lamp of [inspectionLight, hemiLight, keyLight, rimLight]) lamp.layers.enable(conveyorLayer);
  const sand = buildTerrain(quality.low);
  // Fill the large sand triangles after the opaque train, mesas and track.
  // Early depth rejection then skips hidden terrain, including lamp shading.
  for (const strip of sand.ground.children) strip.renderOrder = 1;
  scene.add(sand.ground);
  const groundLamp = lightReceiver(sand.material);

  // Post-Processing: EffectComposer + RenderPass + Subtle UnrealBloomPass + OutputPass
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(1);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.34, 0.55, 0.96);
  const outputPass = createOutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  const temporal = temporalResolve(camera);
  composer.addPass(temporal.pass);
  composer.addPass(outputPass);

  const gl = renderer.getContext();
  const supportsMSAA = Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) ?? []).includes(4);
  let aaMode = 'off';
  function setAntialias(mode) {
    if (mode === aaMode) return;
    aaMode = mode === 'msaa' && !supportsMSAA ? 'fxaa' : mode;
    for (const buffer of [composer.readBuffer, composer.writeBuffer]) {
      const samples = aaMode === 'msaa' ? 4 : 0;
      if (buffer.samples !== samples) { buffer.dispose(); buffer.samples = samples; }
    }
    temporal.reset();
    temporal.pass.enabled = false;
    resizeSceneBuffer();
  }
  const graphics = createAO(renderer, scene, camera, composer, setAntialias, quality.low);
  graphics.supportsMSAA = supportsMSAA;
  graphics.bufferStatus = () => ({mode:aaMode,samples:composer.readBuffer.samples,
    width:composer.readBuffer.width,height:composer.readBuffer.height});
  // The panorama follows camera rotation only. Drawing the far plane last
  // lets the depth buffer mask out every pixel already covered by the world.
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: { panorama: { value: null } },
    vertexShader: `varying vec2 skyUV;
      void main() {
        skyUV = vec2(1. - uv.x, uv.y);
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }`,
    fragmentShader: `varying vec2 skyUV; uniform sampler2D panorama;
      void main() { gl_FragColor = texture2D(panorama, skyUV); }`,
    side: THREE.BackSide, depthWrite: false
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), skyMaterial);
  skyDome.name = 'sky';
  skyDome.frustumCulled = false;
  skyDome.renderOrder = 2;
  scene.add(skyDome);
  [skyDome,sand.ground,hemiLight,keyLight,rimLight].forEach(reflectScenery);
  const skies = new Map();
  function skyTexture(dark, lit) {
    const key = Number(dark) + 2 * Number(lit);
    if (skies.has(key)) return skies.get(key);
    const c = document.createElement('canvas');
    c.width = lit ? 1024 : 256;
    c.height = c.width / 2;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    // Latitude zero is halfway down the panorama. Keep the warm afterglow
    // low enough that a level cab window still reflects the blue hour sky.
    const stops = lit
      ? (dark
        ? [[0, '#081426'], [.40, '#1a2643'], [.46, '#333653'], [.49, '#59506a'], [.51, '#685669'], [1, '#25263b']]
        : [[0, '#152842'], [.39, '#293a61'], [.445, '#444368'], [.472, '#786079'],
          [.492, '#b47773'], [.501, '#e99d66'], [.53, '#826266'], [1, '#3a374d']])
      : [[0, dark ? '#182c49' : '#487eb2'], [.38, dark ? '#435473' : '#8cb9d1'],
        [.50, dark ? '#ab8077' : '#edc8a9'], [1, dark ? '#83675f' : '#c7926e']];
    for (const [at, color] of stops) grad.addColorStop(at, color);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);
    if (lit && !dark) {
      // Equirectangular pixels are nearly square near the horizon.
      const x = c.width * .18, y = c.height * .477;
      const halo = ctx.createRadialGradient(x, y, 0, x, y, 38);
      halo.addColorStop(0, '#ffe6ad');
      halo.addColorStop(.045, '#ffe3a2');
      halo.addColorStop(.06, 'rgba(255,172,100,.80)');
      halo.addColorStop(.32, 'rgba(250,148,94,.32)');
      halo.addColorStop(1, 'rgba(239,120,80,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(x - 38, y - 38, 76, 76);
    }
    const tex = canvasToSafeDataTexture(THREE, c, {
      colorSpace: THREE.SRGBColorSpace,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.ClampToEdgeWrapping
    });
    skies.set(key, tex);
    return tex;
  }
  let fogDensity;
  function syncThemeLighting(on=false, section=false, evening=false) {
    const lit = on && !section;
    temporal.reset();
    groundLamp(lit && !evening);
    const dark = !evening && document.documentElement.dataset.theme === 'dark';
    const bgHex = lit ? (dark ? 0x414056 : 0x806873) : dark ? 0x977773 : 0xe4c3a9;
    skyMaterial.uniforms.panorama.value = skyTexture(dark,lit);
    fogDensity = dark ? 0.0085 : 0.0075;
    scene.fog = new THREE.FogExp2(bgHex, fogDensity);
    sand.material.color.setHex(lit ? (dark ? 0x526986 : 0x62798e) : dark ? 0x94868a : 0xfff1de);
    hemiLight.intensity = lit ? .55 : dark ? 0.86 : 1.05;
    keyLight.color.setHex(lit ? (dark ? 0xb6cbf0 : 0xc4d1f6) : 0xfff1dc);
    keyLight.intensity = lit ? (dark ? 1.24 : 1.48) : dark ? 2.95 : 2.85;
    rimLight.color.setHex(lit ? 0xffcb9b : 0xb6c9df);
    rimLight.intensity = lit ? 1.75 : dark ? 2.2 : 1.95;
    scene.environmentIntensity = lit ? .76 : dark ? .93 : .96;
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
    resizeSceneBuffer();
  }

  function resizeSceneBuffer() {
    const { width, height } = antialiasBuffer(aaMode, Math.max(1, viewport.clientWidth),
      Math.max(1, viewport.clientHeight), renderer.getPixelRatio(), quality);
    if (composer.readBuffer.width !== width || composer.readBuffer.height !== height) composer.setSize(width, height);
    outputPass.uniforms.aaMode.value = aaMode === 'ssaa4' ? 2 : Number(aaMode === 'fxaa');
    outputPass.uniforms.texel.value.set(1 / width, 1 / height);
    outputPass.uniforms.outputPixel.value.set(1 / Math.max(1, canvas.width), 1 / Math.max(1, canvas.height));
  }

  function warmEffects(root) {
    const target = renderer.getRenderTarget();
    renderer.setRenderTarget(composer.readBuffer);
    try { return renderer.compileAsync(root, camera, scene); }
    finally { renderer.setRenderTarget(target); }
  }

  // Render the actual composer passes at probe resolution. The shader keys
  // include clipping, scene lights, the HDR target and shadow receivers.
  function preflight(draw) {
    const eye=camera.position.clone(), aim=controls.target.clone(), screen=composer.renderToScreen;
    composer.renderToScreen=false;
    composer.setSize(96,64);
    try { draw(); }
    finally {
      camera.position.copy(eye);controls.target.copy(aim);camera.lookAt(aim);camera.updateMatrixWorld();
      composer.renderToScreen=screen;resizeSceneBuffer();renderer.shadowMap.needsUpdate=graphics.shadows;
    }
  }

  async function waitForEffects() {
    // Program linking and the offscreen shadow draws can outlive the JS call.
    // Start the film clock only once the driver has consumed the probe batch.
    const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    if(!fence)return;
    gl.flush();
    try {
      while(!gl.isContextLost() && gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)
        await new Promise(resolve=>setTimeout(resolve,16));
    } finally {gl.deleteSync(fence);}
  }
  let lastInspection = false;
  const flashOrigin = new THREE.Vector3();
  function render(state, moving, dt, articulation, river) {
    const far = Math.max(480, Math.ceil(controls.getDistance() / 100) * 180);
    if (camera.far !== far) {
      camera.far = far;
      camera.updateProjectionMatrix();
    }
    sand.update(articulation);
    // Portrait framing needs a longer lens-to-model distance for the same train.
    scene.fog.density = fogDensity * Math.min(1, 38 / controls.getDistance());
    updateShadows(controls.target, controls.getDistance(), articulation, moving, dt, renderer.shadowMap, graphics.shadows);
    if (!graphics.shadows) {
      renderer.shadowMap.needsUpdate = false;
      // The wide track batch can be attached after the player switches off.
      showShadowReceivers(scene, false);
    }
    const inspect = ['hinge', 'bearing', 'joint', 'joint-slide', 'conveyor'].includes(state.tourFocus);
    inspectionLight.visible = inspect || Boolean(state.cabTourActive && state.cabNear);
    inspectionLight.intensity = inspect ? 6 : 1.65;
    if (inspectionLight.visible) inspectionLight.position.copy(camera.position).addScaledVector(camera.up, .24);
    const blast=state.blastTime;
    outputPass.uniforms.shock.value = blast >= 0 && blast < 1 && !state.reduceBlast ? blast : -1;
    if (state.explosionMode) {
      inspectionLight.visible=true;
      inspectionLight.position.fromArray(rupture);
      inspectionLight.color.setHex(0xff9838);
      inspectionLight.distance=42;
      if(state.explosionCab) inspectionLight.position.copy(camera.position);
      inspectionLight.intensity=blast>=0 ? (1500*Math.exp(-blast*5)+12+5*Math.sin(blast*5)) : state.explosionCab ? 2 : state.boilerCutaway ? 6 : 0;
      if(outputPass.uniforms.shock.value>=0){
        flashOrigin.fromArray(rupture).project(camera);
        outputPass.uniforms.epicentre.value.set(flashOrigin.x*.5+.5,flashOrigin.y*.5+.5);
      }
    } else { inspectionLight.color.setHex(0xffe6c6); inspectionLight.distance=4; }
    renderer.info.reset();
    // In the cylinder lesson the chamber colours must leave the piston rings readable.
    bloomPass.enabled = !quality.low && state.tourFocus !== 'piston' && (state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway || state.xray);
    const lamps = state.lights && !state.explosionWreck && !(state.xray || state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway);
    river.prepare(renderer, scene, camera, skyMaterial.uniforms.panorama.value,
      Number(document.documentElement.dataset.theme === 'dark' || lamps), lamps, graphics.shadows && keyLight.shadow.map !== null);
    const isolated = state.tourFocus === 'conveyor';
    const background = scene.background, mask = camera.layers.mask;
    if (isolated !== lastInspection) temporal.reset();
    lastInspection = isolated;
    if (isolated) {
      camera.layers.set(conveyorLayer);
      scene.background = inspectionBackground;
    }
    try {
      if (aaMode === 'taa') {
        const buffer = composer.readBuffer;
        const stable = temporal.begin(moving || state.explosionMode || !state.paused, buffer.width, buffer.height);
        outputPass.uniforms.aaMode.value = Number(!stable);
      }
      graphics.render(dt, !state.explosionMode, isolated);
    } finally {
      if (aaMode === 'taa') temporal.end();
      camera.layers.mask = mask;
      scene.background = background;
    }
    scene.userData.shadowViewProjection = null;
  }
  const webglRecovery = attachWebGLRecovery({
    renderer,
    scene,
    camera,
    getSize: () => ({
      width: Math.max(1, viewport.clientWidth || window.innerWidth),
      height: Math.max(1, viewport.clientHeight || window.innerHeight),
      updateStyle: false
    }),
    getPixelRatio: () => Math.min(window.devicePixelRatio || 1, quality.pixelRatio),
    onRebuildEnvironment: rebuildEnvironment,
    onRebuildComposer: () => {
      composer.readBuffer.dispose();
      composer.writeBuffer.dispose();
      temporal.reset();
      resizeSceneBuffer();
    },
    onAfterRestore: () => {
      graphics.resetMeter?.();
      renderer.shadowMap.needsUpdate = graphics.shadows;
    }
  });
  graphics.setGraceCheck?.(webglRecovery.isInGracePeriod);

  return {
    scene, renderer, controls, camera, graphics, defaultPosition, defaultTarget,
    terrain:sand.ground, render, handleResize, syncThemeLighting, warmEffects, preflight, waitForEffects,
    isPaused: webglRecovery.isPaused,
    isContextLost: webglRecovery.isContextLost,
    isInGracePeriod: webglRecovery.isInGracePeriod,
    clampDelta: webglRecovery.clampDelta,
    webglRecovery,
    get overview() { return overview; },
    leaveOverview() { overview = false; },
    enterOverview() { overview = true; }
  };
}
