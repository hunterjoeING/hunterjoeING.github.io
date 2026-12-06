import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { attachWebGLRecovery } from '../../shared/webgl-recovery.js';
import { createLandscape } from './wt-landscape.js?v=0.3.0';
import { createMeasurements } from './wt-measurements.js?v=0.3.0';
import { grassEnabled } from './wt-quality.js?v=0.3.0';
import { windBudget, MAX_PARTICLES } from './wt-airflow.js?v=0.3.0';
import { createWindRenderer } from './wt-ao.js?v=0.3.0';

export function createStudio(canvas, camera, turbine, wind) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  let envRT = null;
  function rebuildEnvironment() {
    if (envRT) {
      envRT.dispose();
      envRT = null;
    }
    const pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
    envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
    room.dispose();
    pmrem.dispose();
  }
  rebuildEnvironment();
  scene.environmentIntensity = 0.55;

  const weak = windBudget(window.navigator) < MAX_PARTICLES;
  const fill = new THREE.HemisphereLight(0xdce8f5, 0x24303e);
  const key = new THREE.DirectionalLight(0xffffff);
  // Schräg von oben/seitlich für klaren Hell-Dunkel-Verlauf und sauberes Self-Shadowing
  key.position.set(18, 22, 9);
  key.target.position.set(0, -1.8, 0.8);
  key.castShadow = true;
  const shadowSize = weak ? 1024 : 2048;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(key.shadow.camera, { left: -13, right: 13, top: 14, bottom: -20, near: 6, far: 68 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.00025;
  key.shadow.normalBias = 0.022;
  const rim = new THREE.DirectionalLight(0xe2e8f0);
  rim.position.set(-14, 7, -11);
  scene.add(fill, key, key.target, rim, turbine.root, wind.mesh);

  const coast = createLandscape(scene, { key, fill }, weak, window.innerWidth<=768);
  const measurements = createMeasurements(document);
  scene.add(measurements.group);
  let lastTheme;
  function syncTheme() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    if (lastTheme === theme) return;
    lastTheme = theme;
    const dark = theme === 'dark';
    coast.setTheme(dark);
    rim.intensity = dark ? 0.62 : 0.34;
    turbine.applyTheme(theme);
    wind.applyTheme(dark);
  }
  syncTheme();
  window.addEventListener('arcade:theme-changed', syncTheme);
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let recovery = null;
  const pipe = createWindRenderer(renderer, scene, camera, key, {
    isInGracePeriod: () => Boolean(recovery?.isInGracePeriod())
  });
  const resize = pipe.resize;
  let preference = null, low = weak;
  Object.defineProperty(pipe, 'grassEnabled', {get: () => grassEnabled(preference,pipe.lowQuality)});
  pipe.setGrass = value => { preference=value; coast.setGrass(pipe.grassEnabled); };
  pipe.resize = (w,h) => { resize(w,h); coast.setReduced(low,window.innerWidth<=768); wind.resize(low,h); };
  const render = pipe.render;
  pipe.render = dt => {
    render(dt);
    if (low !== pipe.lowQuality) {
      low = pipe.lowQuality;
      coast.setReduced(low,window.innerWidth<=768); wind.resize(low); coast.setGrass(pipe.grassEnabled);
    }
  };
  pipe.setMeasurements = measurements.set;
  pipe.resizeLabels = height => measurements.resizeLabels(height, camera);
  pipe.updateWeather = coast.update;

  recovery = attachWebGLRecovery({
    renderer,
    scene,
    camera,
    getSize: () => ({
      width: Math.max(1, canvas.parentElement?.clientWidth || canvas.clientWidth || window.innerWidth),
      height: Math.max(1, canvas.parentElement?.clientHeight || canvas.clientHeight || window.innerHeight),
      updateStyle: false
    }),
    getPixelRatio: () => Math.min(window.devicePixelRatio || 1, 2),
    onRebuildEnvironment: rebuildEnvironment,
    onRebuildComposer: () => pipe.rebuildComposer(),
    onAfterRestore: () => pipe.resetMeter(),
    renderFrame: () => pipe.render(0)
  });

  pipe.isPaused = recovery.isPaused;
  pipe.isContextLost = recovery.isContextLost;
  pipe.isInGracePeriod = recovery.isInGracePeriod;
  pipe.clampDelta = recovery.clampDelta;
  pipe.webglRecovery = recovery;
  pipe.renderer = renderer;
  pipe.scene = scene;
  return pipe;
}
