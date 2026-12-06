// USS Nimitz (CVN-68) – Main 3D Explainer & Playable Carrier Operations Controller

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { CAMERA_PRESETS, HOTSPOT_SPECS, WEATHER_PRESETS } from './nz-data.js';
import { createNimitzOcean } from './nz-ocean.js';
import { buildNimitzCarrier } from './nz-carrier.js';
import { createNimitzAircraft } from './nz-aircraft.js';
import { computeExplainerFrame, createDeckOpsController, createFlightSim, SEQUENCE_DURATION } from './nz-physics.js';
import { createNimitzAudio } from './nz-audio.js';
import { createNimitzCIWS } from './nz-ciws.js';
import { createNimitzDeckLife } from './nz-decklife.js';

const $ = (id) => document.getElementById(id);

function initNimitzApp() {
  const canvas = $('nz-canvas');
  const viewport = $('nz-viewport');
  if (!canvas || !viewport) return;

  // =========================================================================
  // 1. RENDERER, SCENE, LIGHTING & SELECTIVE BLOOM (WITH WEBGL RECOVERY)
  // =========================================================================
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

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
    scene.environmentIntensity = 0.42;
  }
  rebuildEnvironment();

  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.8, 12000);
  const defaultPreset = CAMERA_PRESETS[0];
  camera.position.set(...defaultPreset.position);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.target.set(...defaultPreset.target);
  controls.minDistance = 16;
  controls.maxDistance = 850;
  controls.maxPolarAngle = Math.PI * 0.485; // Keep orbit camera cleanly above ocean waves

  const hemiLight = new THREE.HemisphereLight(0xb8dcff, 0x2a4968, 1.32);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4de, 3.15);
  sunLight.position.set(220, 220, 260);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 60;
  sunLight.shadow.camera.far = 920;
  sunLight.shadow.camera.left = -210;
  sunLight.shadow.camera.right = 210;
  sunLight.shadow.camera.top = 135;
  sunLight.shadow.camera.bottom = -135;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.08;
  scene.add(sunLight);

  // Cool sky/ocean bounce fill light so shaded hull & island remain crisp and detailed
  const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.58);
  fillLight.position.set(-220, 110, -240);
  scene.add(fillLight);

  // Post-processing: Selective Bloom (threshold 1.25 -> ONLY HDR afterburners, meatball, tracers & explosions glow)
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
    bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.30, 0.42, 1.25);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
  }
  rebuildComposer();

  // =========================================================================
  // 2. WORLD MODULES (OCEAN, CARRIER, F-14D GLB, AUDIO, FLIGHT SIM, PHALANX CIWS)
  // =========================================================================
  const ocean = createNimitzOcean(scene);
  const carrier = buildNimitzCarrier(scene);
  const deckLife = createNimitzDeckLife(scene);
  const aircraft = createNimitzAircraft(scene, {
    onLoaded: (model, buildGearFn) => deckLife.attachF14Model(model, buildGearFn)
  });
  const audio = createNimitzAudio();
  const deckOps = createDeckOpsController();
  const flightSim = createFlightSim();
  const ciws = createNimitzCIWS(scene, audio);

  // =========================================================================
  // 3. APPLICATION STATE
  // =========================================================================
  const state = {
    mode: 'explainer',      // 'explainer' | 'play' | 'ciws'
    ciwsSubMode: 'auto',    // 'auto' | 'manual'
    sequenceId: 'catapult', // Tracks currently active/highlighted op
    playing: true,
    timeScale: 1.0,
    xray: 0.0,
    weatherId: 'day',
    showHotspots: true,
    showInfoCard: true,
    activeCameraId: 'overview'
  };

  // Input state for Play Mode (Desktop Keyboard + Mobile Touch)
  const keys = Object.create(null);
  const touchInput = { pitch: 0, roll: 0, throttleSet: null };

  // Smooth camera preset flights
  let flight = null;
  controls.addEventListener('start', () => { flight = null; });

  function flyTo(posArr, tgtArr, duration = 0.78) {
    flight = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...posArr),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...tgtArr),
      t: 0,
      duration
    };
  }

  // =========================================================================
  // 4. INFO CARD, CAMERA PRESETS, WEATHER & X-RAY HELPERS
  // =========================================================================
  function renderInfoCard(badge, title, text, bullets, ctaMode = null, ctaLabel = '', ctaAction = null) {
    const card = $('nz-info-card');
    if (!card) return;
    const visible = state.showInfoCard && state.mode === 'explainer';
    card.classList.toggle('hidden', !visible);
    $('nz-btn-info')?.classList.toggle('active', state.showInfoCard);

    if ($('nz-info-badge')) $('nz-info-badge').textContent = badge;
    if ($('nz-info-title')) $('nz-info-title').textContent = title;
    if ($('nz-info-text')) $('nz-info-text').textContent = text;
    const ul = $('nz-info-bullets');
    if (ul) {
      ul.textContent = '';
      for (const b of bullets || []) {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      }
    }
    const ctaBtn = $('nz-info-cta');
    if (ctaBtn) {
      const hasCta = Boolean(ctaMode || ctaAction);
      ctaBtn.hidden = !hasCta;
      if (hasCta) {
        ctaBtn.textContent = ctaLabel || '🎯 Jetzt selbst abwehren →';
        ctaBtn.dataset.ctaMode = ctaMode || '';
        ctaBtn.dataset.ctaAction = ctaAction || '';
      }
    }
  }

  function updateInfoLegend() {
    const leg = $('nz-info-legend');
    if (leg) leg.hidden = !(state.xray > 0.1 || state.activeCameraId === 'reactor' || state.activeCameraId === 'xray');
  }

  function setXray(val) {
    state.xray = Math.max(0, Math.min(1, val));
    carrier.setXray(state.xray);
    deckLife.setXray(state.xray);
    ocean.setXray(state.xray);
    const slider = $('nz-xray-slider');
    if (slider) slider.value = String(Math.round(state.xray * 100));
    const lbl = $('nz-xray-val');
    if (lbl) lbl.textContent = `${Math.round(state.xray * 100)} %`;
    $('nz-btn-xray')?.classList.toggle('active', state.xray > 0.1);
    updateInfoLegend();
  }

  function selectCameraPreset(presetId, animate = true) {
    const p = CAMERA_PRESETS.find((c) => c.id === presetId) || CAMERA_PRESETS[0];
    state.activeCameraId = p.id;
    if (typeof p.autoXray === 'number' && state.xray < p.autoXray) {
      setXray(p.autoXray);
    }
    if (p.id === 'hangar') {
      deckLife.triggerElevator();
    }
    if (animate) {
      flyTo(p.position, p.target, 0.78);
    } else {
      camera.position.set(...p.position);
      controls.target.set(...p.target);
      controls.update();
    }
    document.querySelectorAll('[data-camera-preset]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cameraPreset === p.id);
    });
    renderInfoCard(p.infoBadge, p.infoTitle, p.infoText, p.infoBullets, p.ctaMode, p.ctaLabel, p.ctaAction);
    updateInfoLegend();
  }

  function applyWeather(weatherId) {
    if (!WEATHER_PRESETS[weatherId]) return;
    state.weatherId = weatherId;
    ocean.applyWeather(weatherId, { sunLight, hemiLight, fillLight, renderer });
    document.querySelectorAll('[data-weather]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.weather === weatherId);
    });
  }

  function syncSequenceButtons(activeSeqId) {
    if (!activeSeqId || state.sequenceId === activeSeqId) return;
    state.sequenceId = activeSeqId;
    document.querySelectorAll('[data-sequence]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sequence === activeSeqId);
    });
  }

  function setSequence(seqId) {
    deckOps.triggerSequence(seqId);
    state.sequenceId = seqId;
    state.playing = true;
    document.querySelectorAll('[data-sequence]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sequence === seqId);
    });
    updatePlayPauseBtn();
    if (seqId === 'catapult') selectCameraPreset('catapult');
    if (seqId === 'arresting') selectCameraPreset('arresting');
  }

  function updatePlayPauseBtn() {
    const btn = $('nz-btn-playpause');
    if (btn) btn.textContent = state.playing ? '⏸ Pause' : '▶ Abspielen';
  }

  function snapChaseCamera() {
    const ac = flightSim.getSnapshot().aircraft;
    const ch = Math.cos(ac.headingRad);
    const sh = Math.sin(ac.headingRad);
    camera.position.set(ac.x - ch * 27, Math.max(4.5, ac.y + 6.4), ac.z + sh * 27);
    camera.lookAt(ac.x + ch * 32, ac.y + 1.2, ac.z - sh * 32);
  }

  let hasSeenTouchPointer = false;
  let ciwsTouchHintTimer = null;
  const _ciwsCamDir = new THREE.Vector3();

  function isCiwsTouchUI() {
    if (hasSeenTouchPointer) return true;
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    const narrow = (window.innerWidth || 1280) <= 960;
    return coarse || narrow || ((navigator.maxTouchPoints || 0) > 0 && narrow);
  }

  function hideCiwsTouchHint() {
    if (ciwsTouchHintTimer !== null) {
      clearTimeout(ciwsTouchHintTimer);
      ciwsTouchHintTimer = null;
    }
    $('nz-ciws-touch-hint')?.classList.remove('is-visible');
  }

  function showCiwsTouchHint() {
    hideCiwsTouchHint();
    if (state.mode !== 'ciws' || state.ciwsSubMode !== 'manual' || !isCiwsTouchUI()) return;
    const hintEl = $('nz-ciws-touch-hint');
    if (!hintEl) return;
    hintEl.classList.add('is-visible');
    ciwsTouchHintTimer = setTimeout(() => {
      hintEl.classList.remove('is-visible');
      ciwsTouchHintTimer = null;
    }, 2600);
  }

  function configureOrbitLimits(kind) {
    if (kind === 'ciws_auto') {
      controls.minDistance = 3.2;
      controls.maxDistance = 850;
      controls.maxPolarAngle = Math.PI * 0.62;
    } else {
      controls.minDistance = 16;
      controls.maxDistance = 850;
      controls.maxPolarAngle = Math.PI * 0.485;
    }
  }

  function updateCiwsAutoOceanFloor() {
    const dist = Math.max(0.5, camera.position.distanceTo(controls.target));
    const minCamY = 3.0;
    const cosLimit = Math.max(-0.98, Math.min(0.98, (minCamY - controls.target.y) / dist));
    const safeMaxPolar = Math.acos(cosLimit);
    controls.maxPolarAngle = Math.max(Math.PI * 0.485, Math.min(Math.PI * 0.62, safeMaxPolar));
  }

  function resetCiwsAutoCamera(animate = true) {
    const pose = ciws.getDefaultCameraPose(camera);
    if (animate) {
      flyTo(pose.position, pose.target, 0.65);
    } else {
      flight = null;
      camera.position.set(...pose.position);
      controls.target.set(...pose.target);
      updateCiwsAutoOceanFloor();
      controls.update();
    }
  }

  let ciwsTouchAimId = null;
  let ciwsTouchLastX = 0;
  let ciwsTouchLastY = 0;
  let ciwsFirePtrId = null;
  let ciwsMouseFire = false;
  let ciwsBtnFire = false;
  let ciwsSpaceFire = false;

  function syncCiwsFire() {
    const held = state.mode === 'ciws' && state.ciwsSubMode === 'manual' && (ciwsMouseFire || ciwsBtnFire || ciwsSpaceFire);
    ciws.setManualFire(held);
    $('nz-ciws-fire-btn')?.classList.toggle('is-firing', held);
  }

  function resetCiwsInputState() {
    ciwsMouseFire = false;
    ciwsBtnFire = false;
    ciwsSpaceFire = false;
    ciwsTouchAimId = null;
    ciwsFirePtrId = null;
    ciws.setManualFire(false);
    $('nz-ciws-fire-btn')?.classList.remove('is-firing', 'is-overheated', 'is-reloading');
    hideCiwsTouchHint();
  }

  function syncCiwsSubModeUI(subMode) {
    state.ciwsSubMode = subMode;
    document.querySelectorAll('[data-ciws-sub]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ciwsSub === subMode);
    });
    const isManual = state.mode === 'ciws' && subMode === 'manual';
    viewport.classList.toggle('ciws-manual', isManual);
    $('nz-ciws-fire-btn')?.classList.toggle('is-visible', isManual && isCiwsTouchUI());
    const keysEl = $('nz-ciws-keys');
    if (keysEl) {
      keysEl.innerHTML = isManual
        ? '<b>Maus</b> Zielen · <b>Linksklick / Leertaste</b> Feuer halten · <b>R</b> Neustart · Auf <b>⊕ Vorhaltepunkt</b> zielen'
        : '🤖 <b>Autonom</b> – <b>Ziehen</b> Drehen · <b>Mausrad</b> Zoom · <b>↺</b> Kamera-Reset · <b>R</b> Neustart';
    }
  }

  function switchCiwsSubMode(targetSub) {
    const sub = targetSub === 'manual' ? 'manual' : 'auto';
    if (state.mode !== 'ciws') return;
    resetCiwsInputState();
    flight = null;

    if (sub === 'manual') {
      controls.enabled = false;
      ciws.syncCameraFromCurrent(camera);
      ciws.setSubMode('manual');
      syncCiwsSubModeUI('manual');
      showCiwsTouchHint();
    } else {
      ciws.setSubMode('auto');
      camera.getWorldDirection(_ciwsCamDir);
      controls.target.copy(camera.position).addScaledVector(_ciwsCamDir, 12);
      configureOrbitLimits('ciws_auto');
      controls.enabled = true;
      syncCiwsSubModeUI('auto');
      resetCiwsAutoCamera(true);
    }
  }

  function setMode(newMode, ciwsSubMode = null) {
    const prevMode = state.mode;
    state.mode = newMode;
    const isExplainer = newMode === 'explainer';
    const isPlay = newMode === 'play';
    const isCiws = newMode === 'ciws';

    flight = null;
    viewport.classList.toggle('mode-ciws', isCiws);
    viewport.classList.toggle('mode-play', isPlay);

    document.querySelectorAll('[data-app-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.appMode === newMode);
    });
    $('nz-hud')?.classList.toggle('is-visible', isPlay);
    $('nz-touch-controls')?.classList.toggle('is-visible', isPlay);
    $('nz-ciws-hud')?.classList.toggle('is-visible', isCiws);
    $('nz-explainer-bottom')?.classList.toggle('hidden', !isExplainer);
    $('nz-info-card')?.classList.toggle('hidden', !isExplainer || !state.showInfoCard);
    const lbl = $('nz-label-layer');
    if (lbl) {
      lbl.classList.toggle('is-visible', isExplainer && state.showHotspots);
      lbl.style.display = isExplainer ? '' : 'none';
    }

    if (prevMode === 'ciws' && !isCiws) {
      resetCiwsInputState();
      ciws.setActive(false);
      viewport.classList.remove('ciws-manual');
      $('nz-ciws-fire-btn')?.classList.remove('is-visible', 'is-firing', 'is-overheated', 'is-reloading');
    }

    if (isPlay) {
      configureOrbitLimits('explainer');
      controls.enabled = false;
      setXray(0);
      flightSim.resetApproach();
      touchInput.pitch = 0;
      touchInput.roll = 0;
      touchInput.throttleSet = null;
      const tSlider = $('nz-touch-throttle');
      if (tSlider) tSlider.value = '72';
      snapChaseCamera();
    } else if (isCiws) {
      resetCiwsInputState();
      setXray(0);
      resize();
      const targetSub = ciwsSubMode || state.ciwsSubMode || 'auto';
      syncCiwsSubModeUI(targetSub);
      ciws.setActive(true, targetSub);
      if (targetSub === 'auto') {
        configureOrbitLimits('ciws_auto');
        controls.enabled = true;
        resetCiwsAutoCamera(false);
      } else {
        controls.enabled = false;
        ciws.updateCamera(camera, 0.016, true);
        showCiwsTouchHint();
      }
    } else {
      configureOrbitLimits('explainer');
      controls.enabled = true;
      resize();
      selectCameraPreset(state.activeCameraId, true);
    }
  }

  // =========================================================================
  // 5. CLICKABLE 3D HOTSPOT LAYER
  // =========================================================================
  const labelLayer = $('nz-label-layer');
  const hotspotNodes = [];
  if (labelLayer) {
    for (const hs of HOTSPOT_SPECS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nz-label-pin';
      btn.innerHTML = `<span class="nz-pin-num">${hs.num}</span><span>${hs.label}</span>`;
      btn.addEventListener('click', () => {
        state.showInfoCard = true;
        selectCameraPreset(hs.cameraPreset, true);
        renderInfoCard(hs.badge, hs.title, hs.text, hs.bullets, hs.ctaMode, hs.ctaLabel, hs.ctaAction);
      });
      labelLayer.appendChild(btn);
      hotspotNodes.push({ el: btn, worldPos: new THREE.Vector3(...hs.pos) });
    }
    labelLayer.classList.toggle('is-visible', state.showHotspots);
  }

  const projVec = new THREE.Vector3();
  function updateHotspotPositions() {
    if (!labelLayer || state.mode !== 'explainer' || !state.showHotspots) return;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    for (const node of hotspotNodes) {
      projVec.copy(node.worldPos).project(camera);
      const visible = projVec.z > -1 && projVec.z < 1 && Math.abs(projVec.x) <= 1.05 && Math.abs(projVec.y) <= 1.05;
      if (!visible) {
        node.el.style.display = 'none';
        continue;
      }
      node.el.style.display = 'inline-flex';
      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;
      node.el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
    }
  }

  // =========================================================================
  // 6. UI EVENT LISTENERS & MOBILE TOUCH CONTROLS
  // =========================================================================
  document.querySelectorAll('[data-app-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.appMode));
  });

  document.querySelectorAll('[data-camera-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.mode !== 'explainer') setMode('explainer');
      selectCameraPreset(btn.dataset.cameraPreset, true);
    });
  });

  document.querySelectorAll('[data-sequence]').forEach((btn) => {
    btn.addEventListener('click', () => setSequence(btn.dataset.sequence));
  });

  document.querySelectorAll('[data-timescale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.timeScale = parseFloat(btn.dataset.timescale) || 1.0;
      document.querySelectorAll('[data-timescale]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  document.querySelectorAll('[data-weather]').forEach((btn) => {
    btn.addEventListener('click', () => applyWeather(btn.dataset.weather));
  });

  $('nz-btn-playpause')?.addEventListener('click', () => {
    state.playing = !state.playing;
    updatePlayPauseBtn();
  });

  $('nz-xray-slider')?.addEventListener('input', (e) => {
    setXray(parseFloat(e.target.value) / 100);
  });

  $('nz-btn-xray')?.addEventListener('click', () => {
    setXray(state.xray > 0.1 ? 0 : 0.72);
  });

  $('nz-btn-hotspots')?.addEventListener('click', () => {
    state.showHotspots = !state.showHotspots;
    $('nz-btn-hotspots')?.classList.toggle('active', state.showHotspots);
    labelLayer?.classList.toggle('is-visible', state.showHotspots && state.mode === 'explainer');
  });

  $('nz-btn-info')?.addEventListener('click', () => {
    state.showInfoCard = !state.showInfoCard;
    $('nz-info-card')?.classList.toggle('hidden', !state.showInfoCard || state.mode !== 'explainer');
    $('nz-btn-info')?.classList.toggle('active', state.showInfoCard);
  });

  $('nz-info-close')?.addEventListener('click', () => {
    state.showInfoCard = false;
    $('nz-info-card')?.classList.add('hidden');
    $('nz-btn-info')?.classList.remove('active');
  });

  $('nz-info-cta')?.addEventListener('click', () => {
    const btn = $('nz-info-cta');
    if (btn?.dataset.ctaAction === 'elevator') {
      if (state.mode === 'explainer') {
        deckOps.triggerSequence('elevator');
      } else {
        deckLife.triggerElevator();
      }
      return;
    }
    const targetMode = btn?.dataset.ctaMode || 'ciws';
    setMode(targetMode, 'manual');
  });

  $('nz-btn-elevator')?.addEventListener('click', () => {
    if (state.mode === 'explainer') {
      deckOps.triggerSequence('elevator');
    } else {
      deckLife.triggerElevator();
    }
    if (state.mode === 'explainer' && state.xray < 0.30) {
      setXray(0.35);
    }
  });

  $('nz-btn-reset')?.addEventListener('click', () => {
    if (state.mode === 'play') {
      flightSim.resetApproach();
    } else if (state.mode === 'ciws') {
      ciws.resetCombat(state.ciwsSubMode);
    } else {
      selectCameraPreset('overview', true);
    }
  });

  // Side panel collapse (Desktop) & Drawer (Mobile)
  const workspace = document.querySelector('.nz-workspace');
  $('nz-btn-collapse')?.addEventListener('click', () => {
    workspace?.classList.toggle('panel-collapsed');
    setTimeout(resize, 260);
  });

  const sidePanel = $('nz-side-panel');
  const backdrop = $('nz-drawer-backdrop');
  function toggleMobileDrawer(open) {
    sidePanel?.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
  }
  $('nz-mobile-panel-toggle')?.addEventListener('click', () => toggleMobileDrawer(true));
  $('nz-drawer-close')?.addEventListener('click', () => toggleMobileDrawer(false));
  backdrop?.addEventListener('click', () => toggleMobileDrawer(false));

  // Audio Mute Toggle
  $('btn-mute')?.addEventListener('click', () => {
    const on = audio.toggle();
    $('btn-mute').textContent = on ? '🔊' : '🔇';
  });

  // Play Mode HUD Buttons (Retry Approach / Launch from Catapult)
  $('nz-hud-retry')?.addEventListener('click', () => {
    flightSim.resetApproach();
    const tSlider = $('nz-touch-throttle');
    if (tSlider) tSlider.value = '72';
    touchInput.throttleSet = null;
    snapChaseCamera();
  });

  $('nz-hud-catapult')?.addEventListener('click', () => {
    const snap = flightSim.getSnapshot();
    if (snap.phase === 'catapult_ready') {
      flightSim.triggerCatapultLaunch();
    } else {
      flightSim.prepareCatapult();
      snapChaseCamera();
    }
  });

  $('nz-touch-launch')?.addEventListener('click', () => {
    const snap = flightSim.getSnapshot();
    if (snap.phase === 'catapult_ready') {
      flightSim.triggerCatapultLaunch();
    } else {
      flightSim.prepareCatapult();
    }
  });

  // Mobile Virtual Stick (Pointer Events -> works on both touchscreens & mouse!)
  const stickPad = $('nz-stick-pad');
  const stickKnob = $('nz-stick-knob');
  if (stickPad && stickKnob) {
    let activePtr = null;
    const updateStick = (clientX, clientY) => {
      const r = stickPad.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const maxR = r.width * 0.4;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      stickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      touchInput.roll = dx / maxR;
      touchInput.pitch = dy / maxR; // Pull down = pitch up (+1), push up = pitch down (-1)
    };
    const resetStick = () => {
      activePtr = null;
      touchInput.pitch = 0;
      touchInput.roll = 0;
      stickKnob.style.transform = 'translate(0px, 0px)';
    };
    stickPad.addEventListener('pointerdown', (e) => {
      activePtr = e.pointerId;
      stickPad.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    stickPad.addEventListener('pointermove', (e) => {
      if (e.pointerId === activePtr) updateStick(e.clientX, e.clientY);
    });
    stickPad.addEventListener('pointerup', resetStick);
    stickPad.addEventListener('pointercancel', resetStick);
  }

  $('nz-touch-throttle')?.addEventListener('input', (e) => {
    touchInput.throttleSet = parseFloat(e.target.value) / 100;
  });

  // CIWS Mode Controls (Sub-mode toggle, Camera Reset, Restart, Desktop Mouse Aim/Fire, Mobile Multi-Touch Trackpad + FIRE)
  document.querySelectorAll('[data-ciws-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchCiwsSubMode(btn.dataset.ciwsSub);
    });
  });

  $('nz-ciws-cam-reset')?.addEventListener('click', () => {
    if (state.mode === 'ciws' && state.ciwsSubMode === 'auto') {
      resetCiwsAutoCamera(true);
    }
  });

  $('nz-ciws-restart')?.addEventListener('click', () => {
    ciws.resetCombat(state.ciwsSubMode);
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' && !hasSeenTouchPointer) {
      hasSeenTouchPointer = true;
      if (state.mode === 'ciws') syncCiwsSubModeUI(state.ciwsSubMode);
    }
    if (state.mode !== 'ciws' || state.ciwsSubMode !== 'manual') return;
    if (e.pointerType === 'mouse') {
      if (e.button === 0) {
        ciwsMouseFire = true;
        syncCiwsFire();
      }
      return;
    }
    // Touch / Pen: relative trackpad aiming — never jump reticle to touch point,
    // and never hijack the fire button's pointerId.
    if (e.pointerId === ciwsFirePtrId) return;
    hideCiwsTouchHint();
    if (ciwsTouchAimId === null) {
      ciwsTouchAimId = e.pointerId;
      ciwsTouchLastX = e.clientX;
      ciwsTouchLastY = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (state.mode !== 'ciws' || state.ciwsSubMode !== 'manual') return;
    if (e.pointerType === 'mouse') {
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        ciws.setManualAimFromNormalized(nx, ny);
      }
    } else if (e.pointerId === ciwsTouchAimId && e.pointerId !== ciwsFirePtrId) {
      const dx = e.clientX - ciwsTouchLastX;
      const dy = e.clientY - ciwsTouchLastY;
      ciwsTouchLastX = e.clientX;
      ciwsTouchLastY = e.clientY;
      // Fine precision for small thumb adjustments + mild velocity boost on fast swipes
      const moveDist = Math.hypot(dx, dy);
      const accel = 1 + Math.min(0.85, Math.max(0, (moveDist - 6) * 0.032));
      ciws.addManualAimDelta(-dx * 0.0030 * accel, -dy * 0.0024 * accel);
    }
  });

  const endCanvasPointer = (e) => {
    if (e.pointerType === 'mouse') {
      if (ciwsMouseFire) {
        ciwsMouseFire = false;
        syncCiwsFire();
      }
    } else if (e.pointerId === ciwsTouchAimId) {
      ciwsTouchAimId = null;
    }
  };
  canvas.addEventListener('lostpointercapture', (e) => {
    if (e.pointerId === ciwsTouchAimId) {
      ciwsTouchAimId = null;
    }
  });
  window.addEventListener('pointerup', endCanvasPointer);
  window.addEventListener('pointercancel', endCanvasPointer);
  window.addEventListener('blur', () => {
    resetCiwsInputState();
  });

  const ciwsFireBtn = $('nz-ciws-fire-btn');
  if (ciwsFireBtn) {
    ciwsFireBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.pointerType !== 'mouse' && !hasSeenTouchPointer) {
        hasSeenTouchPointer = true;
      }
      if (state.mode !== 'ciws' || state.ciwsSubMode !== 'manual') return;
      if (e.pointerId === ciwsTouchAimId) return;
      hideCiwsTouchHint();
      ciwsFirePtrId = e.pointerId;
      try {
        ciwsFireBtn.setPointerCapture(e.pointerId);
      } catch (_) {}
      ciwsBtnFire = true;
      syncCiwsFire();
    });
    const endFireBtn = (e) => {
      if (e.pointerId !== ciwsFirePtrId) return;
      ciwsFirePtrId = null;
      ciwsBtnFire = false;
      syncCiwsFire();
    };
    ciwsFireBtn.addEventListener('pointerup', endFireBtn);
    ciwsFireBtn.addEventListener('pointercancel', endFireBtn);
    ciwsFireBtn.addEventListener('lostpointercapture', endFireBtn);
  }

  // Keyboard Controls (Explainer shortcuts + Play Mode flight + CIWS fire/restart)
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    keys[e.code] = true;

    if (state.mode === 'explainer') {
      if (e.code === 'Space') {
        e.preventDefault();
        state.playing = !state.playing;
        updatePlayPauseBtn();
      } else if (e.code === 'KeyR') {
        selectCameraPreset('overview', true);
      } else if (e.key >= '1' && e.key <= '9') {
        const idx = parseInt(e.key, 10) - 1;
        if (CAMERA_PRESETS[idx]) selectCameraPreset(CAMERA_PRESETS[idx].id, true);
      }
    } else if (state.mode === 'play') {
      if (e.code === 'Space') {
        e.preventDefault();
        flightSim.triggerCatapultLaunch();
      } else if (e.code === 'KeyR') {
        flightSim.resetApproach();
      } else if (e.code === 'KeyC') {
        flightSim.prepareCatapult();
      }
    } else if (state.mode === 'ciws') {
      if (e.code === 'Space') {
        e.preventDefault();
        ciwsSpaceFire = true;
        syncCiwsFire();
      } else if (e.code === 'KeyR') {
        ciws.resetCombat(state.ciwsSubMode);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    if (e.code === 'Space' && ciwsSpaceFire) {
      ciwsSpaceFire = false;
      syncCiwsFire();
    }
  });

  // =========================================================================
  // 7. HUD & TELEMETRY DOM UPDATES
  // =========================================================================
  function updateExplainerTelemetry(frame) {
    if (frame.deckOps) {
      syncSequenceButtons(frame.deckOps.currentOp || frame.deckOps.nextOp);
    }
    if ($('nz-phase-pill')) $('nz-phase-pill').textContent = frame.phaseLabel;
    if ($('nz-tel-speed')) $('nz-tel-speed').textContent = `${Math.round(frame.telemetry.speedKt)} kt`;
    if ($('nz-tel-gload')) $('nz-tel-gload').textContent = `${frame.telemetry.gLoad.toFixed(1)} G`;
    if ($('nz-tel-steam')) $('nz-tel-steam').textContent = `${frame.machinery.steamBar.toFixed(0)} bar`;
    if ($('nz-tel-hyd')) $('nz-tel-hyd').textContent = `${frame.machinery.hydraulicBar} bar`;

    const progress = (frame.deckOps ? frame.deckOps.progress01 : frame.t / SEQUENCE_DURATION) * 100;
    const bar = $('nz-seq-progress');
    if (bar) bar.style.width = `${progress.toFixed(1)}%`;
  }

  function updatePlayHUD(snap) {
    const { hud, phase } = snap;
    if ($('nz-hud-spd')) $('nz-hud-spd').textContent = `${Math.round(hud.speedKt)}`;
    if ($('nz-hud-alt')) $('nz-hud-alt').textContent = `${Math.round(hud.altitudeFt)}`;
    if ($('nz-hud-vs')) $('nz-hud-vs').textContent = `${hud.sinkFpm >= 0 ? '+' : ''}${Math.round(hud.sinkFpm)}`;
    if ($('nz-hud-thr')) $('nz-hud-thr').textContent = `${hud.throttlePct}%`;
    if ($('nz-hud-dist')) {
      const distM = Math.max(0, Math.round(hud.distToWire3M));
      $('nz-hud-dist').textContent = distM >= 1000 ? `${(distM / 1000).toFixed(2)} km` : `${distM} m`;
    }

    // IFLOLS Meatball & Centerline Indicator
    const ballDot = $('nz-meatball-dot');
    if (ballDot) {
      // ballNorm: +1 high -> top (10%), 0 centered -> 50%, -1 low -> bottom (90%)
      const topPct = 50 - hud.ballNorm * 38;
      ballDot.style.top = `${topPct.toFixed(1)}%`;
      ballDot.classList.toggle('is-danger', hud.ballNorm < -0.7);
    }
    const clDot = $('nz-centerline-dot');
    if (clDot) {
      const leftPct = 50 + hud.centerlineNorm * 40;
      clDot.style.left = `${leftPct.toFixed(1)}%`;
    }

    // LSO Grade Banner & Catapult Button
    const banner = $('nz-lso-banner');
    if (banner) {
      const hasGrade = Boolean(hud.lsoGrade);
      banner.classList.toggle('is-visible', hasGrade);
      if (hasGrade) {
        if ($('nz-lso-grade')) $('nz-lso-grade').textContent = hud.lsoGrade;
        if ($('nz-lso-detail')) $('nz-lso-detail').textContent = hud.lsoDetail;
      }
    }

    const catBtn = $('nz-hud-catapult');
    if (catBtn) {
      if (phase === 'catapult_ready') {
        catBtn.textContent = '🔥 KATAPULT STARTEN (Space)';
      } else {
        catBtn.textContent = '🚀 Zum Katapult 1';
      }
    }
  }

  const ciwsProjA = new THREE.Vector3();
  const ciwsProjB = new THREE.Vector3();

  function updateCiwsHUD() {
    const hud = ciws.getHudState();

    if ($('nz-ciws-wave')) $('nz-ciws-wave').textContent = String(hud.wave);
    if ($('nz-ciws-kills')) $('nz-ciws-kills').textContent = String(hud.kills);

    const ammoEl = $('nz-ciws-ammo');
    if (ammoEl) {
      ammoEl.textContent = hud.reloading ? 'RELOAD' : String(hud.ammo);
      ammoEl.classList.toggle('is-warn', !hud.reloading && hud.ammo < 350 && hud.ammo > 0);
      ammoEl.classList.toggle('is-danger', hud.reloading || hud.ammo === 0);
    }

    const heatEl = $('nz-ciws-heat');
    if (heatEl) {
      heatEl.style.width = `${Math.round(hud.heat * 100)}%`;
    }

    const hullEl = $('nz-ciws-hull');
    if (hullEl) {
      const bars = hullEl.children;
      for (let i = 0; i < bars.length; i++) {
        bars[i].classList.toggle('is-lost', i >= hud.hullIntegrity);
      }
    }

    const dmgEl = $('nz-ciws-dmg-flash');
    if (dmgEl) dmgEl.classList.toggle('is-active', hud.damageFlash);

    const bannerEl = $('nz-ciws-banner');
    if (bannerEl) {
      const showBanner = Boolean(hud.bannerText);
      bannerEl.classList.toggle('is-visible', showBanner);
      if (showBanner) {
        if ($('nz-ciws-banner-title')) $('nz-ciws-banner-title').textContent = hud.bannerText;
        if ($('nz-ciws-banner-sub')) $('nz-ciws-banner-sub').textContent = hud.bannerSub;
        const restartBtn = $('nz-ciws-restart');
        if (restartBtn) restartBtn.hidden = hud.waveState !== 'gameover';
      }
    }

    const fireBtnEl = $('nz-ciws-fire-btn');
    if (fireBtnEl) {
      fireBtnEl.classList.toggle('is-overheated', Boolean(hud.overheated));
      fireBtnEl.classList.toggle('is-reloading', !hud.overheated && Boolean(hud.reloading));
      const fireLbl = $('nz-ciws-fire-label');
      const fireIcon = $('nz-ciws-fire-icon');
      if (fireLbl && fireIcon) {
        if (hud.overheated) {
          fireIcon.textContent = '🌡️';
          fireLbl.textContent = 'HITZE';
        } else if (hud.reloading) {
          fireIcon.textContent = '🔄';
          fireLbl.textContent = 'LADEN';
        } else {
          fireIcon.textContent = '🔥';
          fireLbl.textContent = 'FEUER';
        }
      }
    }

    // Crisp Military FLIR/Radar SVG Reticle, Lead Indicators & Off-Screen Edge Arrows
    const svg = $('nz-ciws-svg');
    if (!svg) return;
    const w = viewport.clientWidth || 1;
    const h = viewport.clientHeight || 1;
    const parts = [];

    // 1. Gun Aim Reticle (projected along active turret barrels; hide if behind free orbit camera)
    ciwsProjA.set(hud.aimPointWorld.x, hud.aimPointWorld.y, hud.aimPointWorld.z).project(camera);
    if (ciwsProjA.z > -1 && ciwsProjA.z < 1) {
      const rx = (ciwsProjA.x * 0.5 + 0.5) * w;
      const ry = (-ciwsProjA.y * 0.5 + 0.5) * h;
      const retCol = hud.overheated ? '#f87171' : (hud.firing ? '#fbbf24' : '#4ade80');
      const rRadius = hud.firing ? 23 : 19;

      parts.push(
        `<g transform="translate(${rx.toFixed(1)},${ry.toFixed(1)})" stroke="${retCol}" fill="none" stroke-width="1.6">`,
        `<circle r="${rRadius}" stroke-dasharray="10 6" opacity="0.92"/>`,
        `<line x1="-30" y1="0" x2="-11" y2="0"/><line x1="11" y1="0" x2="30" y2="0"/>`,
        `<line x1="0" y1="-30" x2="0" y2="-11"/><line x1="0" y1="11" x2="0" y2="30"/>`,
        `<circle r="2.2" fill="${retCol}" stroke="none"/>`,
        hud.hitMarker
          ? `<g stroke="#fef08a" stroke-width="2.4"><line x1="-11" y1="-11" x2="-4" y2="-4"/><line x1="11" y1="-11" x2="4" y2="-4"/><line x1="-11" y1="11" x2="-4" y2="4"/><line x1="11" y1="11" x2="4" y2="4"/></g>`
          : '',
        `</g>`
      );
    }

    // 2. Tracked Missiles, Automatic Lead Indicator Circles & Off-Screen Edge Arrows
    const pad = 34;
    for (const m of hud.missiles) {
      ciwsProjA.copy(m.pos).project(camera);
      const inFront = ciwsProjA.z > -1 && ciwsProjA.z < 1;
      const mx = (ciwsProjA.x * 0.5 + 0.5) * w;
      const my = (-ciwsProjA.y * 0.5 + 0.5) * h;
      const isClose = m.distM < 580;
      const distStr = m.distM >= 1000 ? `${(m.distM / 1000).toFixed(1)}km` : `${Math.round(m.distM)}m`;
      const col = isClose ? '#f87171' : '#4ade80';

      if (inFront && mx > 16 && mx < w - 16 && my > 16 && my < h - 16) {
        // Missile target bracket + distance
        const tag = m.type === 'high_diver' ? 'DIVER' : 'SKIM';
        parts.push(
          `<g transform="translate(${mx.toFixed(1)},${my.toFixed(1)})">`,
          `<polygon points="0,-13 13,0 0,13 -13,0" fill="none" stroke="${col}" stroke-width="${m.isLocked ? 2.1 : 1.4}"/>`,
          `<text x="16" y="-2" fill="${col}" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700">${tag} ${distStr}</text>`,
          `</g>`
        );

        // Automatic Lead Indicator Circle (Vorhaltepunkt)
        ciwsProjB.copy(m.leadPos).project(camera);
        if (ciwsProjB.z > -1 && ciwsProjB.z < 1) {
          const lx = (ciwsProjB.x * 0.5 + 0.5) * w;
          const ly = (-ciwsProjB.y * 0.5 + 0.5) * h;
          parts.push(
            `<line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.82"/>`,
            `<g transform="translate(${lx.toFixed(1)},${ly.toFixed(1)})" stroke="#fbbf24" fill="none" stroke-width="1.8">`,
            `<circle r="11" opacity="0.95"/>`,
            `<line x1="-5" y1="0" x2="5" y2="0"/><line x1="0" y1="-5" x2="0" y2="5"/>`,
            `</g>`
          );
        }
      } else {
        // Off-screen directional arrow clamped to viewport edge
        let dx = mx - w * 0.5;
        let dy = my - h * 0.5;
        if (!inFront) {
          dx = -dx;
          dy = -dy;
        }
        const ang = Math.atan2(dy, dx);
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const halfW = w * 0.5 - pad;
        const halfH = h * 0.5 - pad;
        const scale = Math.min(
          Math.abs(cosA) > 1e-4 ? halfW / Math.abs(cosA) : 1e6,
          Math.abs(sinA) > 1e-4 ? halfH / Math.abs(sinA) : 1e6
        );
        const ex = w * 0.5 + cosA * scale;
        const ey = h * 0.5 + sinA * scale;
        const deg = (ang * 180) / Math.PI;
        parts.push(
          `<g transform="translate(${ex.toFixed(1)},${ey.toFixed(1)}) rotate(${deg.toFixed(1)})">`,
          `<polygon points="12,0 -8,-7 -4,0 -8,7" fill="${isClose ? '#ef4444' : '#fbbf24'}" stroke="#04130f" stroke-width="1"/>`,
          `</g>`
        );
      }
    }

    svg.innerHTML = parts.join('');
  }

  // =========================================================================
  // 8. RESIZE, WEBGL CONTEXT RECOVERY & MAIN 60 FPS ANIMATION LOOP
  // =========================================================================
  let contextLost = false;
  let isPageHidden = document.hidden;
  let resumeGraceTimer = 0;

  function resize() {
    if (contextLost) return;
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    camera.fov = state.mode === 'ciws'
      ? (camera.aspect < 0.85 ? 56 : 46)
      : (camera.aspect < 0.85 ? 54 : 44);
    camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    if (composer) {
      composer.setPixelRatio(dpr);
      composer.setSize(w, h);
    }
    if (bloomPass) {
      bloomPass.setSize(w, h);
    }
    if (state.mode === 'ciws') {
      $('nz-ciws-fire-btn')?.classList.toggle('is-visible', state.ciwsSubMode === 'manual' && isCiwsTouchUI());
    }
  }
  window.addEventListener('resize', resize);
  resize();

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

  function recoverWebGLContext() {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (sunLight.shadow.map) {
      sunLight.shadow.map.dispose();
      sunLight.shadow.map = null;
    }
    sunLight.shadow.needsUpdate = true;
    renderer.shadowMap.needsUpdate = true;

    rebuildEnvironment();
    rebuildComposer();
    markSceneResourcesDirty();
    applyWeather(state.weatherId);
    resize();
    clock.getDelta();
    resumeGraceTimer = 3.0;
  }

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
  }, false);

  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    recoverWebGLContext();
  }, false);

  function handleVisibilityResume() {
    isPageHidden = document.hidden;
    if (isPageHidden) {
      clock.stop();
    } else {
      clock.start();
      clock.getDelta(); // Flush accumulated background delta so zero time-jump occurs
      resumeGraceTimer = 3.0;
      if (!contextLost) {
        markSceneResourcesDirty();
        resize();
        renderer.shadowMap.needsUpdate = true;
      }
    }
  }
  document.addEventListener('visibilitychange', handleVisibilityResume);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted || !document.hidden) {
      handleVisibilityResume();
    }
  });

  // Version Modal (ArcadeTheme auto-initializes via shared/arcade.js)
  $('nz-version-btn')?.addEventListener('click', () => {
    window.ArcadeUpdates?.openChangelog?.('nimitz_carrier');
  });

  // Initial setup
  applyWeather('day');
  selectCameraPreset('overview', false);
  updatePlayPauseBtn();

  // Lightweight debug & automated verification hook
  window.__nimitzDebug = {
    renderer,
    scene,
    camera,
    controls,
    state,
    setMode,
    switchCiwsSubMode,
    resetCiwsAutoCamera,
    selectCameraPreset,
    setXray,
    deckOps,
    ciws,
    recoverWebGLContext
  };

  const clock = new THREE.Clock();
  let elapsed = 0;
  const chaseTargetPos = new THREE.Vector3();
  const chaseLookAt = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    if (contextLost || isPageHidden) return;
    const rawDt = Math.min(0.05, Math.max(0, clock.getDelta()));
    if (resumeGraceTimer > 0) resumeGraceTimer = Math.max(0, resumeGraceTimer - rawDt);
    elapsed += rawDt;

    ocean.update(elapsed, camera.position);
    ciws.update(rawDt, elapsed);

    if (state.mode === 'explainer') {
      const dtSim = state.playing ? rawDt * state.timeScale : 0;
      const frame = deckOps.step(dtSim);
      carrier.update(frame.machinery, elapsed, 0);
      deckLife.update(rawDt, elapsed, frame.machinery);
      aircraft.updateFleet(frame.aircraftList, frame.machinery, dtSim, elapsed);
      audio.update(frame.aircraft.throttle, frame.aircraft.afterburner, frame.machinery.steamIntensity);
      updateExplainerTelemetry(frame);

      // Smooth damped camera preset flight
      if (flight) {
        flight.t += rawDt;
        const u = Math.min(1, flight.t / flight.duration);
        const ease = 1 - Math.pow(1 - u, 3);
        camera.position.lerpVectors(flight.startPos, flight.endPos, ease);
        controls.target.lerpVectors(flight.startTarget, flight.endTarget, ease);
        if (u >= 1) flight = null;
      }
      controls.update();
      updateHotspotPositions();
    } else if (state.mode === 'ciws') {
      // Mk 15 Phalanx CIWS Air-Defense Mode (Autonomous Radar Demo or Manual)
      const idleFrame = computeExplainerFrame('catapult', 0.4);
      carrier.update(idleFrame.machinery, elapsed, 0);
      deckLife.update(rawDt, elapsed, idleFrame.machinery);
      aircraft.update(idleFrame.aircraft, idleFrame.machinery, 0, elapsed);

      if (state.ciwsSubMode === 'auto') {
        if (flight) {
          flight.t += rawDt;
          const u = Math.min(1, flight.t / flight.duration);
          const ease = 1 - Math.pow(1 - u, 3);
          camera.position.lerpVectors(flight.startPos, flight.endPos, ease);
          controls.target.lerpVectors(flight.startTarget, flight.endTarget, ease);
          if (u >= 1) flight = null;
        }
        updateCiwsAutoOceanFloor();
        controls.update();
        if (camera.position.y < 3.0) {
          camera.position.y = 3.0;
        }
      } else {
        ciws.updateCamera(camera, rawDt, false);
      }
      updateCiwsHUD();
    } else {
      // Playable Flight & Carrier Deck Mode!
      let pitch = touchInput.pitch;
      let roll = touchInput.roll;
      let throttleDelta = 0;

      // Desktop keyboard controls (W/Down = pitch nose down / S/Up = pitch nose up, intuitive flight stick!)
      if (keys.KeyS || keys.ArrowDown) pitch += 1;
      if (keys.KeyW || keys.ArrowUp) pitch -= 1;
      if (keys.KeyD || keys.ArrowRight) roll += 1;
      if (keys.KeyA || keys.ArrowLeft) roll -= 1;
      if (keys.KeyE || keys.ShiftLeft || keys.ShiftRight || keys.Equal) throttleDelta += 1;
      if (keys.KeyQ || keys.ControlLeft || keys.ControlRight || keys.Minus) throttleDelta -= 1;

      const input = {
        pitch,
        roll,
        throttleDelta,
        throttleSet: throttleDelta !== 0 ? undefined : touchInput.throttleSet
      };
      if (throttleDelta !== 0) touchInput.throttleSet = null;

      const snap = flightSim.step(rawDt, input);
      carrier.update(snap.machinery, elapsed, snap.hud.ballNorm);
      deckLife.update(rawDt, elapsed, snap.machinery);
      aircraft.update(snap.aircraft, snap.machinery, rawDt, elapsed);
      audio.update(snap.aircraft.throttle, snap.aircraft.afterburner, snap.machinery.steamIntensity);
      updatePlayHUD(snap);

      // Smooth Dynamic Chase Camera behind F-14D looking slightly ahead toward the deck
      const ac = snap.aircraft;
      const ch = Math.cos(ac.headingRad);
      const sh = Math.sin(ac.headingRad);
      const distBack = snap.phase === 'catapult_ready' || snap.phase === 'catapult_launch' ? 30 : 27;
      const heightUp = snap.phase === 'catapult_ready' ? 7.5 : 6.4;

      chaseTargetPos.set(
        ac.x - ch * distBack,
        Math.max(4.5, ac.y + heightUp - Math.sin(ac.pitchRad) * 8),
        ac.z + sh * distBack
      );
      chaseLookAt.set(
        ac.x + ch * 32,
        ac.y + 1.2,
        ac.z - sh * 32
      );

      camera.position.lerp(chaseTargetPos, Math.min(1, rawDt * 7.5));
      camera.lookAt(chaseLookAt);
    }

    composer.render();
  }

  animate();
}

initNimitzApp();
