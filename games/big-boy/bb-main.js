import { bindFlowLegend } from './bb-tour-views.js';
import { bindTour } from './bb-tour.js';
import { bindCrewDesk } from './bb-crew-desk.js';
import { bindExplosion } from './bb-explosion.js';
// Main Entry & 3D Orchestrator for Union Pacific Big Boy (Class 4000 / #4014) Explainer
// Three.js 0.170.0 (local vendored) + RoomEnvironment PMREM + ACESFilmic + UnrealBloomPass

import { pipeSurvey } from './bb-pipes.js';
import * as THREE from 'three';
import { createGraphicsSettings } from './bb-settings.js';
import { createJourney, simulationDelta } from './bb-route.js';
import { buildBigBoy } from './bb-model.js';
import { bindCamera } from './bb-camera.js';
import { createStudio } from './bb-studio.js';
import { BigBoyPhysics } from './bb-physics.js';
import { PVIndicatorChart } from './bb-pv-chart.js';
import { BigBoyAudio } from './bb-audio.js';
import { BIG_BOY_PARTS, BIG_BOY_TOUR_STEPS } from './bb-data.js';

export function bindVersionBadge(button, win) {
  button?.addEventListener('click', () => win.ArcadeUpdates?.openChangelog?.('big_boy', button));
}

function fmt(num, digits = 1) {
  return Number(num).toLocaleString('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function initBigBoyApp() {
  const viewport = document.getElementById('bb-viewport');
  const canvas = document.getElementById('bb-canvas');
  const labelLayer = document.getElementById('bb-label-layer');
  if (!viewport || !canvas) return;

  // =========================================================================
  // 1. RENDERER, SCENE, PMREM HDRI, LIGHTING & POST-PROCESSING (BLOOM)
  // =========================================================================
  const studio = createStudio(canvas, viewport);
  const { scene, renderer, handleResize, syncThemeLighting } = studio;
  const model = buildBigBoy(scene);
  const settings = createGraphicsSettings(document, window, studio.graphics);

  // =========================================================================
  // 3. PHYSICS, p-V INDICATOR DIAGRAM & WEB AUDIO STATE
  // =========================================================================
  const physics = new BigBoyPhysics();
  const journey = createJourney();
  const pvChart = new PVIndicatorChart(document.getElementById('bb-pv-chart'));
  const audio = new BigBoyAudio();

  const state = {
    lights: settings.lights,
    boilerCutaway: false,
    cylinderCutaway: false,
    xray: false,
    thermoOverlay: false,
    rollerStand: false,
    asyncMode: true,
    showLabels: false,
    showGhostPV: true,
    explosionMode: false,
    explosionWreck: false,
    explosionCab: null,
    timeScale: 0.65,
    paused: false,
    selectedPartId: 'articulated_chassis',
    tourIndex: -1
  };

  // =========================================================================
  // 4. SMOOTH CAMERA TRANSITIONS & 3D HOTSPOT PIN PROJECTION
  // =========================================================================
  const view = bindCamera(studio, model, viewport, canvas, labelLayer, state, selectPart, id => crew.use(id));
  const { flyCameraTo } = view;

  // =========================================================================
  // 5. UI WIRING (SIDEBAR, CUTAWAYS, SLIDERS, TELEMETRY, TOUR & MOBILE DRAWER)
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  const elThrottle = $('bb-throttle-slider');
  const elThrottleVal = $('bb-throttle-val');
  const elCutoff = $('bb-cutoff-slider');
  const elCutoffVal = $('bb-cutoff-val');
  const elInspector = $('bb-inspector');
  const elSidePanel = $('bb-side-panel');
  const elBackdrop = $('bb-drawer-backdrop');
  const elWorkspace = document.querySelector('.bb-workspace');

  function selectPart(partId, fly = false) {
    const part = BIG_BOY_PARTS.find((p) => p.id === partId) || BIG_BOY_PARTS[0];
    state.selectedPartId = part.id;
    if (elInspector) {
      elInspector.innerHTML = `
        <div class="bb-inspector-head">
          <span class="bb-inspector-badge">Baugruppe ${part.num}</span>
          <span class="bb-inspector-spec">${part.spec}</span>
        </div>
        <h3 class="bb-inspector-title">${part.name}</h3>
        <p class="bb-inspector-desc">${part.summary}</p>
      `;
    }
    if (fly && part.id === 'cab_controls') {
      crew.inspect();
      return;
    }
    if (fly) {
      const a = model.anchor(part, new THREE.Vector3()).toArray();
      const offset = part.cameraOffset ?? [4.8, 2, Math.max(5.5 - a[2], 5.8)];
      flyCameraTo(a.map((value, i) => value + offset[i]), a, 0.85);
    }
  }

  const showFlowLegend = bindFlowLegend($('bb-thermo-legend'));
  function applyViewModes() {
    model.applyModes(state);
    syncThemeLighting(state.lights, state.boilerCutaway || state.cylinderCutaway || state.xray || state.thermoOverlay, state.explosionWreck);
    document.querySelector('[data-bb-toggle="lights"]').setAttribute('aria-pressed', String(state.lights));
    renderer.shadowMap.needsUpdate = true;
    const anyCut = state.boilerCutaway || state.cylinderCutaway || state.xray;
    document.querySelectorAll('[data-bb-toggle]').forEach((btn) => {
      const key = btn.dataset.bbToggle;
      if (state.explosionMode && btn.classList.contains('bb-mode-btn')) {
        btn.classList.remove('active');
      } else if (key === 'exterior') {
        btn.classList.toggle('active', !anyCut);
      } else {
        btn.classList.toggle('active', Boolean(state[key]));
      }
    });

    showFlowLegend(state);
  }

  function syncSlidersToUI() {
    if (elThrottle) elThrottle.value = String(Math.round(physics.throttle * 100));
    if (elThrottleVal) elThrottleVal.textContent = `${Math.round(physics.throttle * 100)} %`;
    const cutPct = Math.round(physics.cutoff * 100);
    if (elCutoff) elCutoff.value = String(cutPct);
    if (elCutoffVal) {
      const dirLabel = cutPct > 2 ? 'Vorwärts' : cutPct < -2 ? 'Rückwärts' : 'Leerlauf';
      elCutoffVal.textContent = `${cutPct > 0 ? '+' : ''}${cutPct} % (${dirLabel})`;
    }
    document.querySelectorAll('[data-bb-speed]').forEach((btn) => {
      const sc = parseFloat(btn.dataset.bbSpeed);
      const isAct = state.paused ? sc === 0 : !state.paused && Math.abs(state.timeScale - sc) < 0.005;
      btn.classList.toggle('active', isAct);
    });
  }

  // Dock toggle buttons
  document.querySelectorAll('[data-bb-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.bbToggle;
      explosion.close(false, false);
      if (key === 'exterior') {
        state.boilerCutaway = false;
        state.cylinderCutaway = false;
        state.xray = false;
      } else if (key in state) {
        state[key] = !state[key];
        if (key === 'lights' && !state.generatorLighting && !state.cabTourActive) settings.setLights(state.lights);
        if (key === 'asyncMode') physics.asyncMode = state.asyncMode;
      }
      applyViewModes();
    });
  });

  // Camera reset
  $('bb-btn-reset')?.addEventListener('click', () => {
    if (explosion.close()) return;
    flyCameraTo(
      studio.defaultPosition.toArray(),
      studio.defaultTarget.toArray()
    );
    studio.enterOverview();
  });

  // Desktop sidebar collapse toggle
  $('bb-btn-collapse')?.addEventListener('click', () => {
    if (!elWorkspace) return;
    const collapsed = elWorkspace.classList.toggle('panel-collapsed');
    $('bb-btn-collapse').textContent = collapsed ? '◧ Pult' : '◨ Vollbild';
    setTimeout(handleResize, 260);
  });

  // Throttle & Cut-Off sliders
  elThrottle?.addEventListener('input', () => {
    physics.throttle = Number(elThrottle.value) / 100;
    syncSlidersToUI();
  });

  elCutoff?.addEventListener('input', () => {
    physics.cutoff = Number(elCutoff.value) / 100;
    syncSlidersToUI();
  });

  // Quick operating presets (Anfahrt +75%, Marsch +25% Hooking Up, Leerlauf, Rückwärts)
  document.querySelectorAll('[data-bb-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      physics.throttle = parseFloat(btn.dataset.throttle);
      physics.cutoff = parseFloat(btn.dataset.cutoff);
      if (btn.dataset.speedMs !== undefined) {
        physics.speedMs = parseFloat(btn.dataset.speedMs);
      }
      syncSlidersToUI();
    });
  });

  // Time scale & Single Step controls
  document.querySelectorAll('[data-bb-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = parseFloat(btn.dataset.bbSpeed);
      if (sc === 0) {
        state.paused = true;
      } else {
        state.paused = false;
        state.timeScale = sc;
      }
      syncSlidersToUI();
    });
  });

  let pendingSingleStep = false;
  $('bb-btn-step')?.addEventListener('click', () => {
    state.paused = true;
    pendingSingleStep = true;
    syncSlidersToUI();
  });

  // p-V Ghost Curve toggle
  $('bb-pv-ghost-toggle')?.addEventListener('change', (e) => {
    state.showGhostPV = e.target.checked;
    pvChart.setShowGhost(state.showGhostPV);
  });

  // Audio mute/unmute & Big Boy 5-Chime Whistle button!
  const elMuteBtn = $('btn-mute');
  function syncAudioButtons() {
    if (elMuteBtn) {
      elMuteBtn.textContent = audio.enabled ? '🔊' : '🔇';
      elMuteBtn.title = audio.enabled ? 'Dampf-Audio stummschalten' : 'Dampf-Audio aktivieren';
    }
    const pAudioBtn = $('bb-btn-audio');
    if (pAudioBtn) {
      pAudioBtn.classList.toggle('active', audio.enabled);
      pAudioBtn.textContent = audio.enabled ? '🔊 Sound An' : '🔇 Sound Aus';
    }
  }
  elMuteBtn?.addEventListener('click', () => {
    audio.toggle();
    syncAudioButtons();
  });
  $('bb-btn-audio')?.addEventListener('click', () => {
    audio.toggle();
    syncAudioButtons();
  });
  $('bb-btn-whistle')?.addEventListener('click', () => {
    if (!explosion.active) physics.cab.whistle = 1.7;
    audio.blowWhistle(1.7);
    syncAudioButtons();
  });

  // Mobile drawer open/close
  function setMobileDrawer(open) {
    elSidePanel?.classList.toggle('is-open', open);
    elBackdrop?.classList.toggle('is-open', open);
    $('bb-mobile-panel-toggle')?.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  $('bb-mobile-panel-toggle')?.addEventListener('click', () => {
    setMobileDrawer(!elSidePanel?.classList.contains('is-open'));
  });
  $('bb-drawer-close')?.addEventListener('click', () => setMobileDrawer(false));
  elBackdrop?.addEventListener('click', () => setMobileDrawer(false));

  // Version pill -> ArcadeUpdates changelog dialog
  bindVersionBadge($('bb-version-btn'), window);

  const crew = bindCrewDesk(physics, state, studio, viewport, audio, syncSlidersToUI, syncAudioButtons,
    flyCameraTo, setMobileDrawer, applyViewModes, model.cabAnchor);
  const { goTourStep, closeTour, advance, values, startCabTour, cab, cabCount } = bindTour({
    state, physics, studio, journey, viewport, crew, flyCameraTo, applyViewModes, syncSlidersToUI, selectPart, setMobileDrawer
  });
  const explosion = bindExplosion({ viewport, studio, model, state, view, audio, journey, setMobileDrawer,
    prepareFrame(staged, art) { model.update(0, elapsed, staged(runningTelemetry), art, state); },
    applyViewModes() { applyViewModes(); syncSlidersToUI(); } });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settings.close(true)) return;
    if (explosion.active) {
      if (e.key === 'Escape') explosion.close();
      return;
    }
    if (e.key === 'Escape' && cab.close()) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (cab.active && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      cab.show(THREE.MathUtils.clamp(cab.index + (e.key === 'ArrowRight' ? 1 : -1), 0, cabCount - 1));
      $('bb-tour-close').focus();
      return;
    }
    if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      state.paused = !state.paused;
      syncSlidersToUI();
    } else if (e.key === 'Escape' && state.tourIndex >= 0) {
      closeTour();
    } else if (e.key === 'ArrowRight' && state.tourIndex >= 0) {
      goTourStep(Math.min(BIG_BOY_TOUR_STEPS.length - 1, state.tourIndex + 1));
    } else if (e.key === 'ArrowLeft' && state.tourIndex >= 0) {
      goTourStep(Math.max(0, state.tourIndex - 1));
    }
  });

  // =========================================================================
  // 7. THEME SYNC & RESPONSIVE RESIZE
  // =========================================================================
  const themeObserver = new MutationObserver(() => applyViewModes());
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  handleResize();
  window.addEventListener('resize', handleResize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => handleResize()).observe(viewport);
  }

  // Initial UI sync
  selectPart('articulated_chassis', false);
  applyViewModes();
  syncSlidersToUI();
  syncAudioButtons();

  // Telemetry DOM refs
  const telSpeed = $('bb-tel-speed');
  const telSpeedSub = $('bb-tel-speed-sub');
  const telTE = $('bb-tel-te');
  const telPower = $('bb-tel-power');
  const telPowerSub = $('bb-tel-power-sub');
  const telBoiler = $('bb-tel-boiler');
  const telTemp = $('bb-tel-temp');
  const telCylP = $('bb-tel-cylp');
  const telSteamCoal = $('bb-tel-rates');
  const telDraft = $('bb-tel-draft');
  const telPhase = $('bb-tel-phase');

  let lastUiUpdate = 0;
  let lastNow = performance.now();
  // Returning from a hidden tab starts a new active interval, without
  // charging the background interval to the first visible frame.
  document.addEventListener('visibilitychange', () => { lastNow = performance.now(); });
  let elapsed = 0;
  let runningTelemetry;

  // =========================================================================
  // 8. MAIN 60 FPS REAL-TIME SIMULATION & RENDER LOOP
  // =========================================================================
  function animate(now) {
    requestAnimationFrame(animate);
    if (document.hidden || studio.isPaused?.()) {
      lastNow = now;
      return;
    }
    const rawDt = Math.max(0, (now - lastNow) / 1000);
    const wallDt = studio.clampDelta ? studio.clampDelta(rawDt) : Math.min(0.05, rawDt);
    const cameraDt = Math.min(.35, wallDt);
    lastNow = now;

    // Compute simulation dt (respecting Pause, Single-Step & Super-Slow-Mo down to 0.02x)
    const simDt = explosion.active ? 0 : cab.active ? cab.delta(wallDt) : simulationDelta(wallDt, state, pendingSingleStep);
    pendingSingleStep = false;
    elapsed += simDt;
    if (!explosion.active) advance(simDt);

    // Step real-time thermodynamics & independent front/rear wheel motion
    if (!explosion.active || !runningTelemetry) runningTelemetry = physics.step(simDt, { rollerStand: state.rollerStand });
    explosion.restorePose();
    const explosionMoving=explosion.update(wallDt);
    const telemetry = explosion.telemetry(runningTelemetry);

    const articulation = journey.advance(telemetry.speedMs, simDt, state.rollerStand || cab.active || explosion.active);
    model.update(simDt, elapsed, telemetry, articulation, state, studio.controls.getDistance() > 210);

    // Synchronized Dual-Engine Web Audio Chuffs!
    if (telemetry.events.rearExhaust) {
      audio.triggerChuff('rear', telemetry.events.exhaustIntensity, telemetry.speedKmh);
    }
    if (telemetry.events.frontExhaust) {
      audio.triggerChuff('front', telemetry.events.exhaustIntensity, telemetry.speedKmh);
    }
    audio.updateAmbient(telemetry, state.paused);

    view.update(cameraDt, articulation);
    if (!explosion.active) crew.frame(wallDt, simDt);

    // Update p-V Indicator Diagram live at 60 FPS for buttery-smooth piston tracking!
    pvChart.update(telemetry.cutoff, telemetry.steamChestPressureBar, telemetry.cylinders.frontFront);

    // Update telemetry text readouts at ~12 Hz to keep DOM crisp and fast
    if (now - lastUiUpdate > 80) {
      lastUiUpdate = now;
      values(articulation, telemetry);
      crew.readouts();
      if (telSpeed) telSpeed.textContent = `${fmt(telemetry.speedKmh, 1)} km/h`;
      if (telSpeedSub) telSpeedSub.textContent = `${fmt(telemetry.speedMph, 1)} mph · ${fmt(telemetry.rpmDrivers, 0)} U/min`;
      if (telTE) telTE.textContent = `${fmt(telemetry.tractiveEffortKN, 0)} kN`;
      if (telPower) telPower.textContent = `${fmt(telemetry.indicatedPowerPS, 0)} PS`;
      if (telPowerSub) telPowerSub.textContent = `${fmt(telemetry.indicatedPowerKW, 0)} kW indiziert`;
      if (telBoiler) telBoiler.textContent = `${fmt(telemetry.boilerPressureBar, 1)} bar`;
      if (telTemp) telTemp.textContent = `${fmt(telemetry.steamTempC, 0)} °C`;
      if (telCylP) telCylP.textContent = `${fmt(telemetry.cylinders.frontFront.pressureBar, 1)} bar`;
      if (telSteamCoal) telSteamCoal.textContent = `${fmt(telemetry.steamRateTph, 1)} / ${fmt(telemetry.coalRateTph, 1)} t/h`;
      if (telDraft) telDraft.textContent = `${fmt(telemetry.draftVacuumKPa, 2)} kPa`;
      if (telPhase) telPhase.textContent = state.asyncMode ? `${telemetry.phaseOffsetDeg}° (8-Schlag)` : '0° (Synchron)';
    }

    settings.frame(now);
    const moving = simDt > 0 && (telemetry.speedMs !== 0 || state.tourIndex >= 0 || model.waterTowerMoving);
    explosion.applyFrame();
    studio.render(state, moving || explosionMoving, wallDt, articulation, model.river);
    explosion.finishFrame();
  }

  requestAnimationFrame(animate);

  // Expose lightweight debug hook for automated headless browser verification
  window.__BIG_BOY__ = {
    state,
    physics,
    journey,
    pipeSurvey: () => pipeSurvey(model.root),
    setRouteStation: metres => journey.setStation(metres),
    goTourStep,
    closeTour,
    startCabTour,
    goCabStep: cab.show,
    get cabStep() { return cab.active ? cab.index : -1; },
    applyViewModes,
    syncSlidersToUI,
    flyCameraTo,
    get cameraSettled() { return view.settled; },
    get reflectionStats() { return { ...model.river.stats }; },
    seekAccident: explosion.seek,
    get explosionStatus() { return explosion.debug; },
    get antialiasStatus() { return studio.graphics.bufferStatus(); },
    get renderMemory() { return { ...renderer.info.memory }; },
    get shaderPrograms() { return renderer.info.programs.length; },
    get renderStats() { return { ...renderer.info.render }; }
  };
}

if (typeof document !== 'undefined' && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBigBoyApp);
} else if (typeof document !== 'undefined') {
  initBigBoyApp();
}
