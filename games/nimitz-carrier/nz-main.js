// USS Nimitz (CVN-68) – Main 3D Explainer & Playable Carrier Operations Controller

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { CAMERA_PRESETS, HOTSPOT_SPECS, WEATHER_PRESETS } from './nz-data.js';
import { createNimitzOcean } from './nz-ocean.js';
import { buildNimitzCarrier } from './nz-carrier.js';
import { createNimitzAircraft } from './nz-aircraft.js';
import { computeExplainerFrame, createFlightSim, SEQUENCE_DURATION } from './nz-physics.js';
import { createNimitzAudio } from './nz-audio.js';

const $ = (id) => document.getElementById(id);

function initNimitzApp() {
  const canvas = $('nz-canvas');
  const viewport = $('nz-viewport');
  if (!canvas || !viewport) return;

  // =========================================================================
  // 1. RENDERER, SCENE, LIGHTING & SELECTIVE BLOOM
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

  // Post-processing: Selective Bloom (threshold 1.25 -> ONLY HDR afterburners, meatball & steam glow)
  const renderTarget = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, renderTarget);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.30, 0.42, 1.25);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // =========================================================================
  // 2. WORLD MODULES (OCEAN, CARRIER, F-14D GLB, AUDIO, FLIGHT SIM)
  // =========================================================================
  const ocean = createNimitzOcean(scene);
  const carrier = buildNimitzCarrier(scene);
  const aircraft = createNimitzAircraft(scene);
  const audio = createNimitzAudio();
  const flightSim = createFlightSim();

  // =========================================================================
  // 3. APPLICATION STATE
  // =========================================================================
  const state = {
    mode: 'explainer',      // 'explainer' | 'play'
    sequenceId: 'catapult', // 'catapult' | 'arresting'
    seqTime: 2.2,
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
  function renderInfoCard(badge, title, text, bullets) {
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
  }

  function setXray(val) {
    state.xray = Math.max(0, Math.min(1, val));
    carrier.setXray(state.xray);
    const slider = $('nz-xray-slider');
    if (slider) slider.value = String(Math.round(state.xray * 100));
    const lbl = $('nz-xray-val');
    if (lbl) lbl.textContent = `${Math.round(state.xray * 100)} %`;
    $('nz-btn-xray')?.classList.toggle('active', state.xray > 0.1);
  }

  function selectCameraPreset(presetId, animate = true) {
    const p = CAMERA_PRESETS.find((c) => c.id === presetId) || CAMERA_PRESETS[0];
    state.activeCameraId = p.id;
    if (typeof p.autoXray === 'number' && state.xray < p.autoXray) {
      setXray(p.autoXray);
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
    renderInfoCard(p.infoBadge, p.infoTitle, p.infoText, p.infoBullets);
  }

  function applyWeather(weatherId) {
    if (!WEATHER_PRESETS[weatherId]) return;
    state.weatherId = weatherId;
    ocean.applyWeather(weatherId, { sunLight, hemiLight, fillLight, renderer });
    document.querySelectorAll('[data-weather]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.weather === weatherId);
    });
  }

  function setSequence(seqId) {
    state.sequenceId = seqId;
    state.seqTime = 0;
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

  function setMode(newMode) {
    state.mode = newMode;
    const isPlay = newMode === 'play';
    controls.enabled = !isPlay;
    flight = null;

    document.querySelectorAll('[data-app-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.appMode === newMode);
    });
    $('nz-hud')?.classList.toggle('is-visible', isPlay);
    $('nz-touch-controls')?.classList.toggle('is-visible', isPlay);
    $('nz-explainer-bottom')?.classList.toggle('hidden', isPlay);
    $('nz-info-card')?.classList.toggle('hidden', isPlay || !state.showInfoCard);
    const lbl = $('nz-label-layer');
    if (lbl) {
      lbl.classList.toggle('is-visible', !isPlay && state.showHotspots);
      lbl.style.display = isPlay ? 'none' : '';
    }

    if (isPlay) {
      setXray(0);
      flightSim.resetApproach();
      touchInput.pitch = 0;
      touchInput.roll = 0;
      touchInput.throttleSet = null;
      const tSlider = $('nz-touch-throttle');
      if (tSlider) tSlider.value = '72';
      snapChaseCamera();
    } else {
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
        renderInfoCard(hs.badge, hs.title, hs.text, hs.bullets);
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

  $('nz-btn-reset')?.addEventListener('click', () => {
    if (state.mode === 'play') {
      flightSim.resetApproach();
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

  // Keyboard Controls (Explainer shortcuts + Play Mode flight controls)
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
      } else if (e.key >= '1' && e.key <= '6') {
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
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  // =========================================================================
  // 7. HUD & TELEMETRY DOM UPDATES
  // =========================================================================
  function updateExplainerTelemetry(frame) {
    if ($('nz-phase-pill')) $('nz-phase-pill').textContent = frame.phaseLabel;
    if ($('nz-tel-speed')) $('nz-tel-speed').textContent = `${Math.round(frame.telemetry.speedKt)} kt`;
    if ($('nz-tel-gload')) $('nz-tel-gload').textContent = `${frame.telemetry.gLoad.toFixed(1)} G`;
    if ($('nz-tel-steam')) $('nz-tel-steam').textContent = `${frame.machinery.steamBar.toFixed(0)} bar`;
    if ($('nz-tel-hyd')) $('nz-tel-hyd').textContent = `${frame.machinery.hydraulicBar} bar`;

    const progress = (frame.t / SEQUENCE_DURATION) * 100;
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

  // =========================================================================
  // 8. RESIZE & MAIN 60 FPS ANIMATION LOOP
  // =========================================================================
  function resize() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.85 ? 54 : 44;
    camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  }
  window.addEventListener('resize', resize);
  resize();

  // Version Modal (ArcadeTheme auto-initializes via shared/arcade.js)
  $('nz-version-btn')?.addEventListener('click', () => {
    window.ArcadeUpdates?.openChangelog?.('nimitz_carrier');
  });

  // Initial setup
  applyWeather('day');
  selectCameraPreset('overview', false);
  updatePlayPauseBtn();

  const clock = new THREE.Clock();
  let elapsed = 0;
  const chaseTargetPos = new THREE.Vector3();
  const chaseLookAt = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const rawDt = Math.min(0.05, clock.getDelta());
    elapsed += rawDt;

    ocean.update(elapsed, camera.position);

    if (state.mode === 'explainer') {
      if (state.playing) {
        state.seqTime = (state.seqTime + rawDt * state.timeScale) % SEQUENCE_DURATION;
      }
      const frame = computeExplainerFrame(state.sequenceId, state.seqTime);
      carrier.update(frame.machinery, elapsed, 0);
      aircraft.update(frame.aircraft, frame.machinery, rawDt * state.timeScale, elapsed);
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
