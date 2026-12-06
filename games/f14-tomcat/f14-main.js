// Grumman F-14D Super Tomcat – Main 3D Simulation Controller & Interactive Engineering HUD

import * as THREE from 'three';
import { createF14Materials } from './f14-materials.js';
import { buildWingBoxAssembly } from './f14-wingbox.js';
import { buildIntakesAssembly } from './f14-intakes.js';
import { buildEnginesAssembly } from './f14-engine.js';
import { buildAirframeAssembly } from './f14-airframe.js';
import { createGlbAirframeController } from './f14-glb-airframe.js';
import { buildFlowAssembly } from './f14-flow.js';
import { buildF14WeaponsAssembly, F14_LOADOUTS } from './f14-weapons.js';
import { createF14Studio } from './f14-studio.js';
import { createF14Audio } from './f14-audio.js';
import { createF14World } from './f14-world.js';
import { corridorCenterZ, computeAutopilotStep } from './f14-terrain-math.js';
import {
  FLIGHT_PRESETS,
  CAMERA_PRESETS,
  HOTSPOT_SPECS,
  computeTomcatTelemetry
} from './f14-physics.js';

const $ = (id) => document.getElementById(id);

function initTomcatApp() {
  const canvas = $('f14-canvas');
  const viewport = $('f14-viewport');
  if (!canvas || !viewport) return;

  // =========================================================================
  // 1. INITIALIZE 3D STUDIO & MODULAR F-14D SUB-ASSEMBLIES
  // =========================================================================
  const studio = createF14Studio(canvas, viewport);
  const mats = createF14Materials();
  const audio = createF14Audio();

  const aircraftRoot = new THREE.Group();
  aircraftRoot.name = 'f14dSuperTomcat';
  studio.scene.add(aircraftRoot);

  let weaponToastTimer = null;
  function showWeaponToast(msg) {
    const el = $('f14-weapon-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (weaponToastTimer) clearTimeout(weaponToastTimer);
    weaponToastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2400);
  }

  const wingBox = buildWingBoxAssembly(mats);
  const intakes = buildIntakesAssembly(mats);
  const engines = buildEnginesAssembly(mats);
  const airframe = buildAirframeAssembly(mats);
  const weapons = buildF14WeaponsAssembly({
    loadout: 'cap222',
    detailLevel: 'high',
    onStatus: (msg) => showWeaponToast(msg)
  });
  const isCompact = window.innerWidth <= 768;
  const flow = buildFlowAssembly(isCompact ? 1800 : 3200);

  const glbAirframe = createGlbAirframeController(mats, {
    onLoaded: () => {
      airframe.setExternalHullActive(true);
      wingBox.setExternalHullActive(true);
      intakes.setExternalHullActive(true);
      glbAirframe.syncTheme(document.documentElement.dataset.theme === 'dark');
      applyViewMode();
      const posedTel = computeTomcatTelemetry({
        ...state,
        autoSweep: false,
        manualSweepDeg: state.currentSweepDeg
      });
      glbAirframe.update(posedTel, 0, 0);
    }
  });

  aircraftRoot.add(
    glbAirframe.group,
    airframe.group,
    wingBox.group,
    intakes.group,
    engines.group,
    weapons.group,
    flow.group
  );

  // Endless Floating-Origin 3D World (Clipmap Terrain, Fjord Water, Sky Dome, Clouds, Contrails)
  const world = createF14World(studio.scene, aircraftRoot);

  const flightState = {
    biomeId: 'alpine',
    autopilot: true,
    worldX: 0,
    worldZ: corridorCenterZ(0),
    altitude: 380,
    targetAltitude: 380,
    heading: 0,
    rollRad: 0,
    pitchRad: 0,
    groundHeight: 0
  };

  function applyBiome(biomeId) {
    const biome = world.setBiome(biomeId);
    flightState.biomeId = biome.id;
    studio.applyBiomeLighting(biome, world.getSunDirScene());
    document.querySelectorAll('[data-biome-preset]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.biomePreset === biome.id);
    });
  }

  // =========================================================================
  // 2. SIMULATION STATE (Starts in closed, intact Mach 1.60 exterior view)
  // =========================================================================
  const state = {
    presetId: 'intercept',
    mach: FLIGHT_PRESETS.intercept.mach,
    throttle: FLIGHT_PRESETS.intercept.throttle,
    autoSweep: true,
    manualSweepDeg: 68,
    currentSweepDeg: 68,
    airbrake: 0.0,
    hookDown: false,
    flaps: 0.0,
    taileronDeg: FLIGHT_PRESETS.intercept.taileronDeg,
    viewMode: 'exterior',     // 'exterior' | 'cutaway' | 'xray' | 'skeleton'
    dualCutaway: false,
    showFlow: true,
    showLabels: false,
    showInfoCard: true,
    activeCameraId: 'overview',
    loadoutId: 'cap222',
    timeScale: 1.0,
    paused: false
  };

  // Apply view mode across all assemblies cleanly
  function applyViewMode() {
    glbAirframe.setViewMode(state.viewMode, state.dualCutaway);
    airframe.setViewMode(state.viewMode, state.dualCutaway);
    wingBox.setViewMode(state.viewMode);
    intakes.setViewMode(state.viewMode, state.dualCutaway);
    engines.setViewMode(state.viewMode, state.dualCutaway);
    weapons.setViewMode(state.viewMode);

    document.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewMode === state.viewMode);
    });
    $('f14-btn-dual-cut')?.classList.toggle('active', state.dualCutaway);
  }

  // =========================================================================
  // 3. CAMERA PRESETS & COLLAPSIBLE ENGINEERING INFO CARD
  // =========================================================================
  function selectCameraPreset(presetId, animate = true) {
    const preset = CAMERA_PRESETS.find((c) => c.id === presetId) || CAMERA_PRESETS[0];
    state.activeCameraId = preset.id;
    if (animate) {
      studio.flyTo(preset.position, preset.target, 0.72);
    } else {
      studio.camera.position.set(...preset.position);
      studio.controls.target.set(...preset.target);
      studio.controls.update();
    }

    document.querySelectorAll('[data-camera-preset]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cameraPreset === preset.id);
    });

    renderInfoCard(preset);
  }

  function renderInfoCard(preset) {
    const card = $('f14-info-card');
    if (!card) return;
    card.classList.toggle('hidden', !state.showInfoCard);
    $('f14-btn-info')?.classList.toggle('active', state.showInfoCard);
    if (!preset) return;

    const titleEl = $('f14-info-title');
    const badgeEl = $('f14-info-badge');
    const textEl = $('f14-info-text');
    const listEl = $('f14-info-bullets');

    if (titleEl) titleEl.textContent = preset.infoTitle;
    if (badgeEl) badgeEl.textContent = preset.infoBadge;
    if (textEl) textEl.textContent = preset.infoText;
    if (listEl) {
      listEl.textContent = '';
      for (const bullet of preset.infoBullets) {
        const li = document.createElement('li');
        li.textContent = bullet;
        listEl.appendChild(li);
      }
    }
  }

  // =========================================================================
  // 4. 3D HOTSPOT LABEL LAYER (10 Clickable Engineering Callouts)
  // =========================================================================
  const labelLayer = $('f14-label-layer');
  const labelNodes = [];
  if (labelLayer) {
    for (const hs of HOTSPOT_SPECS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f14-label-pin';
      btn.innerHTML = `<span class="f14-pin-num">${hs.num}</span><span>${hs.label}</span>`;
      btn.addEventListener('click', () => {
        state.showInfoCard = true;
        selectCameraPreset(hs.camera, true);
      });
      labelLayer.appendChild(btn);
      labelNodes.push({
        el: btn,
        worldPos: new THREE.Vector3(...hs.pos),
        camera: hs.camera
      });
    }
  }

  const projVec = new THREE.Vector3();
  function updateLabels() {
    if (!labelLayer) return;
    labelLayer.classList.toggle('is-visible', state.showLabels);
    if (!state.showLabels) return;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    aircraftRoot.updateMatrixWorld();
    for (const item of labelNodes) {
      projVec.copy(item.worldPos).applyMatrix4(aircraftRoot.matrixWorld).project(studio.camera);
      const visible = projVec.z > -1 && projVec.z < 1 && Math.abs(projVec.x) <= 1.05 && Math.abs(projVec.y) <= 1.05;
      item.el.style.display = visible ? 'inline-flex' : 'none';
      if (visible) {
        const sx = (projVec.x * 0.5 + 0.5) * w;
        const sy = (-projVec.y * 0.5 + 0.5) * h;
        item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    }
  }

  // =========================================================================
  // 5. FLIGHT PRESETS & UI CONTROL SYNCHRONIZATION
  // =========================================================================
  function applyFlightPreset(id) {
    const p = FLIGHT_PRESETS[id];
    if (!p) return;
    state.presetId = id;
    state.mach = p.mach;
    state.throttle = p.throttle;
    state.autoSweep = p.autoSweep;
    state.manualSweepDeg = p.manualSweepDeg;
    state.airbrake = p.airbrake;
    state.hookDown = p.hookDown;
    state.flaps = p.flaps;
    state.taileronDeg = p.taileronDeg;

    syncControlsFromState();
  }

  function syncControlsFromState() {
    const machSlider = $('f14-mach-slider');
    const flightSpeedSlider = $('f14-flightspeed-slider');
    const altitudeSlider = $('f14-altitude-slider');
    const throttleSlider = $('f14-throttle-slider');
    const sweepSlider = $('f14-sweep-slider');
    if (machSlider) machSlider.value = state.mach.toFixed(2);
    if (flightSpeedSlider) flightSpeedSlider.value = state.mach.toFixed(2);
    if (altitudeSlider) altitudeSlider.value = String(Math.round(flightState.targetAltitude));
    if (throttleSlider) throttleSlider.value = String(Math.round(state.throttle));
    const sweepValRounded = Math.round(state.autoSweep ? state.currentSweepDeg : state.manualSweepDeg);
    if (sweepSlider) sweepSlider.value = String(sweepValRounded);
    const hudSweepSlider = $('f14-hud-sweep-slider');
    if (hudSweepSlider) hudSweepSlider.value = String(sweepValRounded);
    const hudSweepVal = $('f14-hud-sweep-val');
    if (hudSweepVal) hudSweepVal.textContent = `${sweepValRounded}°`;

    document.querySelectorAll('[data-sweep-quick]').forEach((btn) => {
      const target = Number(btn.dataset.sweepQuick);
      btn.classList.toggle('active', !state.autoSweep && Math.abs(state.manualSweepDeg - target) < 1);
    });

    document.querySelectorAll('[data-flight-preset]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.flightPreset === state.presetId);
    });
    $('f14-btn-autosweep')?.classList.toggle('active', state.autoSweep);
    $('f14-hud-btn-autosweep')?.classList.toggle('active', state.autoSweep);
    $('f14-btn-airbrake')?.classList.toggle('active', state.airbrake > 0.1);
    $('f14-btn-hook')?.classList.toggle('active', state.hookDown);

    // Loadout preset buttons & summary
    const loadoutSpec = F14_LOADOUTS[state.loadoutId] || F14_LOADOUTS.cap222;
    document.querySelectorAll('[data-loadout-preset]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.loadoutPreset === state.loadoutId);
    });
    const summaryEl = $('f14-loadout-summary');
    if (summaryEl) summaryEl.textContent = loadoutSpec.summary;

    const apBtn = $('f14-btn-autopilot');
    if (apBtn) {
      apBtn.classList.toggle('active', flightState.autopilot);
      apBtn.textContent = flightState.autopilot ? '🧭 Autopilot: Ein' : '🧭 Autopilot: Aus';
    }
  }

  function updateHUD(tel) {
    const setText = (id, val) => {
      const el = $(id);
      if (el) el.textContent = val;
    };

    setText('f14-mach-val', `Mach ${tel.mach.toFixed(2).replace('.', ',')}`);
    setText('f14-speed-sub', `${tel.speedKmh.toLocaleString('de-DE')} km/h · ${tel.speedKt} kt`);
    setText('f14-flightspeed-val', `${tel.speedKmh.toLocaleString('de-DE')} km/h`);
    setText('f14-altitude-val', `${Math.round(flightState.altitude)} m`);

    const thrLabel = tel.engineOff
      ? 'Aus (0 %)'
      : tel.abZone > 0
        ? `NB Stufe ${tel.abZone} (${Math.round(tel.throttle)} %)`
        : `${Math.round(tel.throttle)} % Militär`;
    setText('f14-throttle-val', thrLabel);

    const sweepModeTxt = state.autoSweep ? 'CADC Auto' : 'Manuell';
    setText('f14-sweep-val', `${tel.sweepDeg.toFixed(0)}° (${sweepModeTxt})`);
    setText('f14-hud-sweep-val', `${tel.sweepDeg.toFixed(0)}°`);

    const readyCount = weapons.getRemainingFireableCount();
    setText('f14-loadout-count', state.loadoutId === 'clean' ? 'Clean' : `${readyCount} bereit`);

    // Telemetry grid
    setText('f14-tel-thrust', `${tel.totalThrustKN.toFixed(1).replace('.', ',')} kN`);
    setText('f14-tel-thrust-sub', tel.engineOff ? 'Triebwerke aus' : tel.abZone > 0 ? `Nachbrenner Zone ${tel.abZone}` : 'Trockenschub (2× F110)');

    setText('f14-tel-rpm', `${Math.round(tel.n1Pct)}% / ${Math.round(tel.n2Pct)}%`);
    setText('f14-tel-rpm-sub', `N1 ${tel.n1Rpm.toLocaleString('de-DE')} · N2 ${tel.n2Rpm.toLocaleString('de-DE')}`);

    setText('f14-tel-span', `${tel.sweepDeg.toFixed(0)}° · ${tel.wingspanM.toFixed(2).replace('.', ',')} m`);
    setText('f14-tel-span-sub', tel.flaps > 0.1 ? 'Vorflügel & Klappen aktiv' : tel.sweepDeg >= 72 ? 'Träger-Oversweep' : 'Saubere Konfiguration');

    setText('f14-tel-ramps', `${tel.ramps.angle1Deg.toFixed(1).replace('.', ',')}° / ${tel.ramps.angle2Deg.toFixed(1).replace('.', ',')}°`);
    setText('f14-tel-ramps-sub', tel.mach > 1.0 ? `Stoßwinkel β = ${tel.shockAngle1Deg.toFixed(0)}°` : 'Unterschall (Rampen oben)');

    setText('f14-tel-temp', `${tel.turbineInletC} / ${tel.exhaustTempC} °C`);
    setText('f14-tel-temp-sub', `Verdichter T3: ${tel.compressorExitC} °C`);

    setText('f14-tel-nozzle', `${Math.round(tel.nozzle.areaPercent)} %`);
    setText('f14-tel-nozzle-sub', `Kerosin: ${tel.fuelFlowKgMin.toFixed(0)} kg/min`);

    // Status pill
    const badge = $('f14-status-badge');
    if (badge) {
      if (tel.engineOff) {
        badge.textContent = tel.sweepDeg >= 72 ? 'Träger-Parkstellung · 75° Oversweep' : 'Triebwerke aus';
        badge.dataset.tone = 'park';
      } else if (tel.abZone >= 4) {
        badge.textContent = `Voller Nachbrenner (Zone ${tel.abZone}) · Mach-Diamanten aktiv`;
        badge.dataset.tone = 'afterburner';
      } else if (tel.mach > 1.0) {
        badge.textContent = `Überschall Mach ${tel.mach.toFixed(2).replace('.', ',')} · Verdichtungsstöße aktiv`;
        badge.dataset.tone = 'supersonic';
      } else if (tel.flaps > 0.2 || tel.hookDown) {
        badge.textContent = 'Trägeranflug · Hoher Auftrieb (20° + Klappen)';
        badge.dataset.tone = 'approach';
      } else {
        badge.textContent = 'Unterschall-Marschflug · F110 Trockenschub';
        badge.dataset.tone = 'cruise';
      }
    }

    // Keep both sweep sliders synced when CADC Auto is active
    if (state.autoSweep) {
      const rounded = String(Math.round(tel.sweepDeg));
      const sweepSlider = $('f14-sweep-slider');
      if (sweepSlider) sweepSlider.value = rounded;
      const hudSweepSlider = $('f14-hud-sweep-slider');
      if (hudSweepSlider) hudSweepSlider.value = rounded;
    }
  }

  // =========================================================================
  // 6. WIRE UP DOM EVENT HANDLERS
  // =========================================================================
  document.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.viewMode;
      applyViewMode();
    });
  });

  $('f14-btn-dual-cut')?.addEventListener('click', () => {
    state.dualCutaway = !state.dualCutaway;
    if (state.dualCutaway && state.viewMode !== 'cutaway') state.viewMode = 'cutaway';
    applyViewMode();
  });

  $('f14-btn-flow')?.addEventListener('click', (e) => {
    state.showFlow = !state.showFlow;
    flow.setFlowVisible(state.showFlow);
    e.currentTarget.classList.toggle('active', state.showFlow);
    $('f14-flow-legend')?.classList.toggle('hidden', !state.showFlow);
  });

  $('f14-btn-labels')?.addEventListener('click', (e) => {
    state.showLabels = !state.showLabels;
    e.currentTarget.classList.toggle('active', state.showLabels);
  });

  $('f14-btn-info')?.addEventListener('click', () => {
    state.showInfoCard = !state.showInfoCard;
    renderInfoCard(CAMERA_PRESETS.find((c) => c.id === state.activeCameraId));
  });

  $('f14-info-close')?.addEventListener('click', () => {
    state.showInfoCard = false;
    renderInfoCard(null);
  });

  $('f14-btn-reset')?.addEventListener('click', () => {
    selectCameraPreset('overview', true);
  });

  // Collapsible right engineering sidebar (desktop fullscreen toggle + mobile drawer)
  const workspace = document.querySelector('.f14-workspace');
  const sidePanel = $('f14-side-panel');
  const backdrop = $('f14-drawer-backdrop');
  const mobileToggle = $('f14-mobile-panel-toggle');

  $('f14-btn-collapse')?.addEventListener('click', (e) => {
    if (!workspace) return;
    const collapsed = workspace.classList.toggle('panel-collapsed');
    e.currentTarget.classList.toggle('active', collapsed);
    e.currentTarget.textContent = collapsed ? '◧ Pult öffnen' : '◨ Vollbild';
    setTimeout(() => studio.resize(), 260);
  });

  function setMobileDrawer(open) {
    sidePanel?.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-visible', open);
    mobileToggle?.setAttribute('aria-expanded', String(open));
  }
  mobileToggle?.addEventListener('click', () => {
    const isOpen = sidePanel?.classList.contains('is-open');
    setMobileDrawer(!isOpen);
  });
  $('f14-drawer-close')?.addEventListener('click', () => setMobileDrawer(false));
  backdrop?.addEventListener('click', () => setMobileDrawer(false));

  // Biome Presets, Autopilot, Flight Speed & Altitude Controls
  document.querySelectorAll('[data-biome-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyBiome(btn.dataset.biomePreset));
  });

  $('f14-btn-autopilot')?.addEventListener('click', () => {
    flightState.autopilot = !flightState.autopilot;
    syncControlsFromState();
  });

  $('f14-flightspeed-slider')?.addEventListener('input', (e) => {
    state.presetId = '';
    state.mach = parseFloat(e.target.value);
    if (state.mach > 0.05 && state.throttle < 15) {
      state.throttle = Math.min(150, Math.round(35 + state.mach * 48));
    }
    state.flaps = state.mach <= 0.32 && state.currentSweepDeg <= 24 ? 1.0 : 0.0;
    syncControlsFromState();
  });

  $('f14-altitude-slider')?.addEventListener('input', (e) => {
    flightState.targetAltitude = parseFloat(e.target.value);
    const el = $('f14-altitude-val');
    if (el) el.textContent = `${Math.round(flightState.targetAltitude)} m`;
  });

  // Flight Presets
  document.querySelectorAll('[data-flight-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyFlightPreset(btn.dataset.flightPreset));
  });

  // Camera Focus Presets
  document.querySelectorAll('[data-camera-preset]').forEach((btn) => {
    btn.addEventListener('click', () => selectCameraPreset(btn.dataset.cameraPreset, true));
  });

  // Mach, Throttle & Wing-Sweep Sliders
  $('f14-mach-slider')?.addEventListener('input', (e) => {
    state.presetId = '';
    state.mach = parseFloat(e.target.value);
    if (state.mach > 0.05 && state.throttle < 15) {
      state.throttle = Math.min(150, Math.round(35 + state.mach * 48));
    }
    state.flaps = state.mach <= 0.32 && state.currentSweepDeg <= 24 ? 1.0 : 0.0;
    syncControlsFromState();
  });

  $('f14-throttle-slider')?.addEventListener('input', (e) => {
    state.presetId = '';
    state.throttle = parseFloat(e.target.value);
    syncControlsFromState();
  });

  function setManualSweep(deg) {
    state.presetId = '';
    state.autoSweep = false;
    state.manualSweepDeg = Math.max(20, Math.min(75, deg));
    syncControlsFromState();
  }

  function applyLoadout(loadoutId) {
    state.loadoutId = weapons.setLoadout(loadoutId);
    weapons.setViewMode(state.viewMode);
    syncControlsFromState();
  }

  function triggerMissileLaunch() {
    const res = weapons.fireNextMissile();
    if (res && res.loadoutId !== state.loadoutId) {
      state.loadoutId = res.loadoutId;
      weapons.setViewMode(state.viewMode);
    }
    syncControlsFromState();
  }

  $('f14-sweep-slider')?.addEventListener('input', (e) => setManualSweep(parseFloat(e.target.value)));
  $('f14-hud-sweep-slider')?.addEventListener('input', (e) => setManualSweep(parseFloat(e.target.value)));

  document.querySelectorAll('[data-sweep-quick]').forEach((btn) => {
    btn.addEventListener('click', () => setManualSweep(Number(btn.dataset.sweepQuick)));
  });

  const toggleAutoSweep = () => {
    state.autoSweep = !state.autoSweep;
    syncControlsFromState();
  };
  $('f14-btn-autosweep')?.addEventListener('click', toggleAutoSweep);
  $('f14-hud-btn-autosweep')?.addEventListener('click', toggleAutoSweep);

  document.querySelectorAll('[data-loadout-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyLoadout(btn.dataset.loadoutPreset));
  });

  $('f14-btn-fire')?.addEventListener('click', triggerMissileLaunch);
  $('f14-panel-fire')?.addEventListener('click', triggerMissileLaunch);
  $('f14-panel-reload')?.addEventListener('click', () => {
    weapons.reloadAll(true);
    syncControlsFromState();
  });

  $('f14-btn-airbrake')?.addEventListener('click', () => {
    state.airbrake = state.airbrake > 0.1 ? 0.0 : 0.85;
    syncControlsFromState();
  });

  $('f14-btn-hook')?.addEventListener('click', () => {
    state.hookDown = !state.hookDown;
    syncControlsFromState();
  });

  // Speed / Pause controls
  document.querySelectorAll('[data-sim-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = parseFloat(btn.dataset.simSpeed);
      if (val === 0) {
        state.paused = true;
      } else {
        state.paused = false;
        state.timeScale = val;
      }
      document.querySelectorAll('[data-sim-speed]').forEach((b) => {
        const bv = parseFloat(b.dataset.simSpeed);
        const active = (state.paused && bv === 0) || (!state.paused && bv === state.timeScale);
        b.classList.toggle('active', active);
      });
    });
  });

  // Audio Mute toggle
  const muteBtn = $('btn-mute');
  if (muteBtn) {
    muteBtn.textContent = '🔇';
    muteBtn.addEventListener('click', () => {
      const next = !audio.isEnabled();
      audio.setEnabled(next);
      muteBtn.textContent = next ? '🔊' : '🔇';
    });
  }

  // Theme sync with ArcadeTheme
  const syncAllThemes = () => {
    studio.syncTheme();
    glbAirframe.syncTheme(document.documentElement.dataset.theme === 'dark');
  };
  syncAllThemes();
  const themeObserver = new MutationObserver(syncAllThemes);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Version changelog modal hook
  $('f14-version-btn')?.addEventListener('click', () => {
    window.ArcadeUpdates?.openModal?.('f14_tomcat');
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      state.paused = !state.paused;
      document.querySelectorAll('[data-sim-speed]').forEach((b) => {
        const bv = parseFloat(b.dataset.simSpeed);
        b.classList.toggle('active', (state.paused && bv === 0) || (!state.paused && bv === state.timeScale));
      });
    } else if (e.key >= '1' && e.key <= '5') {
      const preset = CAMERA_PRESETS[Number(e.key) - 1];
      if (preset) selectCameraPreset(preset.id, true);
    } else if (e.key === 'f' || e.key === 'F') {
      triggerMissileLaunch();
    } else if (e.key === 'r' || e.key === 'R') {
      selectCameraPreset('overview', true);
    } else if (e.key === 'Escape') {
      setMobileDrawer(false);
    }
  });

  window.addEventListener('resize', () => studio.resize());
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => studio.resize()).observe(viewport);
  }

  // =========================================================================
  // 7. MAIN ANIMATION LOOP (60 FPS Damped Kinematics + Endless World + Audio)
  // =========================================================================
  applyBiome('alpine');
  applyViewMode();
  selectCameraPreset('overview', false);
  syncControlsFromState();

  let lastTime = performance.now();
  let simTime = 0;
  let hudAccum = 0;

  // Expose diagnostic hook for automated browser inspection & screenshot verification
  window.__F14_DEBUG__ = {
    state,
    flightState,
    studio,
    world,
    glbAirframe,
    weapons,
    isGlbLoaded: () => glbAirframe.isLoaded(),
    applyFlightPreset,
    applyBiome,
    applyLoadout,
    fireMissile: triggerMissileLaunch,
    selectCameraPreset,
    setAutopilot: (enabled) => {
      flightState.autopilot = Boolean(enabled);
      syncControlsFromState();
    },
    setAltitude: (altM) => {
      flightState.targetAltitude = altM;
      flightState.altitude = altM;
      syncControlsFromState();
    },
    setViewMode: (m, dual = false) => {
      state.viewMode = m;
      state.dualCutaway = dual;
      applyViewMode();
    },
    setSweepImmediate: (deg) => {
      state.autoSweep = false;
      state.manualSweepDeg = deg;
      state.currentSweepDeg = deg;
      syncControlsFromState();
    },
    getTelemetry: () => computeTomcatTelemetry({
      ...state,
      autoSweep: false,
      manualSweepDeg: state.currentSweepDeg
    }),
    studio,
    weapons
  };

  let isPageHidden = document.hidden;
  let resumeGraceTimer = 0;
  let sweepVelDegPerSec = 0;

  function handleVisibilityResume() {
    isPageHidden = document.hidden;
    if (!isPageHidden) {
      lastTime = performance.now();
      resumeGraceTimer = 3.0;
      if (!studio.isContextLost()) {
        studio.markSceneResourcesDirty();
        studio.resize();
      }
    }
  }
  document.addEventListener('visibilitychange', handleVisibilityResume);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted || !document.hidden) handleVisibilityResume();
  });

  function tick(now) {
    requestAnimationFrame(tick);
    if (isPageHidden || studio.isContextLost()) {
      lastTime = now;
      return;
    }
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (resumeGraceTimer > 0) resumeGraceTimer = Math.max(0, resumeGraceTimer - rawDt);

    const simDt = state.paused ? 0 : rawDt * state.timeScale;
    simTime += simDt;

    // Realistic heavy hydraulic wing-sweep slewing (~4.8 s for 20° -> 68°, ~11.2°/s peak with smooth ease-in/ease-out!)
    const desiredTelemetry = computeTomcatTelemetry(state);
    const sweepDiff = desiredTelemetry.sweepDeg - state.currentSweepDeg;
    const maxSweepSpeed = 11.2; // deg/s peak (~7.5-11°/s authentic Tomcat hydraulic actuator feel)
    const sweepAccel = 18.0;    // deg/s² for smooth heavy hydraulic ease-in & ease-out
    if (Math.abs(sweepDiff) < 0.04 && Math.abs(sweepVelDegPerSec) < 0.25) {
      state.currentSweepDeg = desiredTelemetry.sweepDeg;
      sweepVelDegPerSec = 0;
    } else {
      // Smooth braking envelope as we approach target angle
      const brakingSpeed = Math.sqrt(2 * sweepAccel * Math.abs(sweepDiff));
      const targetVel = Math.sign(sweepDiff) * Math.min(maxSweepSpeed, brakingSpeed);
      const maxDv = sweepAccel * rawDt;
      const dv = Math.max(-maxDv, Math.min(maxDv, targetVel - sweepVelDegPerSec));
      sweepVelDegPerSec += dv;
      const nextSweep = state.currentSweepDeg + sweepVelDegPerSec * rawDt;
      if (Math.sign(desiredTelemetry.sweepDeg - nextSweep) !== Math.sign(sweepDiff)) {
        state.currentSweepDeg = desiredTelemetry.sweepDeg;
        sweepVelDegPerSec = 0;
      } else {
        state.currentSweepDeg = nextSweep;
      }
    }

    const telemetry = computeTomcatTelemetry({
      ...state,
      autoSweep: false,
      manualSweepDeg: state.currentSweepDeg
    });

    // Step floating-origin flight & terrain-following autopilot
    const stepInfo = computeAutopilotStep(flightState, telemetry.mach, simDt);
    flightState.groundHeight = stepInfo.groundHeight;

    // Smooth local banking, pitch & subtle micro-buffet (attenuated during close-up mechanical inspection)
    const inspectDamp = state.activeCameraId === 'overview' ? 1.0 : 0.20;
    const flightFactor = Math.min(1, telemetry.mach / 0.40);
    const buffetRoll = Math.sin(simTime * 1.45) * 0.0045 * flightFactor * inspectDamp;
    const buffetPitch = Math.cos(simTime * 1.15) * 0.0028 * flightFactor * inspectDamp;
    aircraftRoot.rotation.x = flightState.rollRad * inspectDamp + buffetRoll;
    aircraftRoot.rotation.z = flightState.pitchRad * inspectDamp + buffetPitch;

    // Update all 3D sub-assemblies from the single unified telemetry frame
    glbAirframe.update(telemetry, rawDt, simTime);
    wingBox.update(telemetry);
    intakes.update(telemetry, simTime);
    engines.update(telemetry, simDt, simTime);
    airframe.update(telemetry, rawDt, simTime);
    weapons.update(state.paused ? 0 : rawDt * Math.max(0.25, state.timeScale));
    flow.update(telemetry, simDt, simTime);
    audio.update(telemetry);

    // Update static world-space terrain chunks, fjord water, clouds, contrails & dynamic sun/FOV
    world.update(telemetry, flightState, simDt, simTime);
    studio.updateSunDirection(world.getSunDirScene());
    studio.setDynamicFovOffset(Math.max(0, Math.min(4.5, (telemetry.mach - 0.45) * 2.4)));

    studio.updateCamera(rawDt);
    updateLabels();
    studio.render();

    hudAccum += rawDt;
    if (hudAccum >= 0.08) {
      hudAccum = 0;
      updateHUD(telemetry);
    }
  }

  // Initial synchronous frame so geometry is posed cleanly before first paint
  const initTel = computeTomcatTelemetry(state);
  glbAirframe.update(initTel, 0, 0);
  wingBox.update(initTel);
  intakes.update(initTel, 0);
  engines.update(initTel, 0, 0);
  airframe.update(initTel, 0, 0);
  flow.update(initTel, 0.016, 0);
  world.update(initTel, flightState, 0.016, 0);
  studio.updateSunDirection(world.getSunDirScene());
  updateHUD(initTel);

  requestAnimationFrame(tick);
}

initTomcatApp();
