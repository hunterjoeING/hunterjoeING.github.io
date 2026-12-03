// Main Entry & 3D Orchestrator for Union Pacific Big Boy (Class 4000 / #4014) Explainer
// Three.js 0.170.0 (local vendored) + RoomEnvironment PMREM + ACESFilmic + UnrealBloomPass

import { pipeSurvey } from './bb-pipes.js';
import * as THREE from 'three';
import { createGraphicsSettings } from './bb-settings.js';
import { quality } from './bb-quality.js';
import { createJourney, simulationDelta } from './bb-route.js';
import { buildBigBoy } from './bb-model.js';
import { bindCamera } from './bb-camera.js';
import { createStudio } from './bb-studio.js';
import { BigBoyPhysics } from './bb-physics.js';
import { PVIndicatorChart } from './bb-pv-chart.js';
import { BigBoyAudio } from './bb-audio.js';
import { BIG_BOY_PARTS, BIG_BOY_TOUR_STEPS } from './bb-data.js';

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
  // Refresh after the outer tender silhouette has crossed a shadow texel.
  const shadowAngle = 58 / quality.shadowSize / 14;
  let shadowYaw = Infinity, shadowTenderYaw = Infinity;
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
    timeScale: 0.65,
    paused: false,
    selectedPartId: 'articulated_chassis',
    tourIndex: -1
  };

  // =========================================================================
  // 4. SMOOTH CAMERA TRANSITIONS & 3D HOTSPOT PIN PROJECTION
  // =========================================================================
  const view = bindCamera(studio, model, viewport, canvas, labelLayer, state, selectPart);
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
  const elTourCard = $('bb-tour-card');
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
    if (fly) {
      const a = model.anchor(part, new THREE.Vector3()).toArray();
      flyCameraTo([a[0] + 4.8, a[1] + 2.0, Math.max(5.5, a[2] + 5.8)], a, 0.85);
    }
  }

  function applyViewModes() {
    model.applyModes(state);
    syncThemeLighting(state.lights, state.boilerCutaway || state.cylinderCutaway || state.xray || state.thermoOverlay);
    document.querySelector('[data-bb-toggle="lights"]').setAttribute('aria-pressed', String(state.lights));
    renderer.shadowMap.needsUpdate = true;
    const anyCut = state.boilerCutaway || state.cylinderCutaway || state.xray;
    document.querySelectorAll('[data-bb-toggle]').forEach((btn) => {
      const key = btn.dataset.bbToggle;
      if (key === 'exterior') {
        btn.classList.toggle('active', !anyCut);
      } else {
        btn.classList.toggle('active', Boolean(state[key]));
      }
    });

    const legend = $('bb-thermo-legend');
    if (legend) legend.classList.toggle('hidden', !state.thermoOverlay && !state.boilerCutaway && !state.cylinderCutaway);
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
      if (key === 'exterior') {
        state.boilerCutaway = false;
        state.cylinderCutaway = false;
        state.xray = false;
      } else if (key in state) {
        state[key] = !state[key];
        if (key === 'lights') settings.setLights(state.lights);
        if (key === 'asyncMode') physics.asyncMode = state.asyncMode;
      }
      applyViewModes();
    });
  });

  // Camera reset
  $('bb-btn-reset')?.addEventListener('click', () => {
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
  $('bb-version-btn')?.addEventListener('click', () => {
    if (window.ArcadeUpdates && typeof window.ArcadeUpdates.openDialog === 'function') {
      window.ArcadeUpdates.openDialog('big_boy');
    }
  });

  // =========================================================================
  // 6. 8-STATION GUIDED ENGINEERING TOUR
  // =========================================================================
  function renderTourCard() {
    if (!elTourCard) return;
    if (state.tourIndex < 0) {
      elTourCard.classList.add('hidden');
      return;
    }
    const step = BIG_BOY_TOUR_STEPS[state.tourIndex];
    const total = BIG_BOY_TOUR_STEPS.length;
    elTourCard.classList.remove('hidden');
    elTourCard.innerHTML = `
      <div class="bb-tour-head">
        <span class="bb-tour-step-badge">Station ${step.num} / ${total}</span>
        <button type="button" class="bb-tour-close" id="bb-tour-close" aria-label="Tour beenden">✕</button>
      </div>
      <h3 class="bb-tour-title">${step.title}</h3>
      <p class="bb-tour-body">${step.body}</p>
      <div class="bb-tour-actions">
        <button type="button" class="bb-tour-nav" id="bb-tour-prev" ${state.tourIndex === 0 ? 'disabled' : ''}>← Zurück</button>
        <div class="bb-tour-dots">${BIG_BOY_TOUR_STEPS.map((_, idx) =>
      `<button type="button" class="bb-tour-dot ${idx === state.tourIndex ? 'active' : ''}" data-tour-dot="${idx}" aria-label="Station ${idx + 1}"></button>`
    ).join('')}</div>
        <button type="button" class="bb-tour-nav primary" id="bb-tour-next">${state.tourIndex === total - 1 ? 'Fertig ✓' : 'Weiter →'}</button>
      </div>
    `;

    $('bb-tour-close')?.addEventListener('click', () => closeTour());
    $('bb-tour-prev')?.addEventListener('click', () => goTourStep(state.tourIndex - 1));
    $('bb-tour-next')?.addEventListener('click', () => {
      if (state.tourIndex >= total - 1) closeTour();
      else goTourStep(state.tourIndex + 1);
    });
    elTourCard.querySelectorAll('[data-tour-dot]').forEach((dot) => {
      dot.addEventListener('click', () => goTourStep(Number(dot.dataset.tourDot)));
    });
  }

  function goTourStep(idx) {
    if (idx < 0 || idx >= BIG_BOY_TOUR_STEPS.length) return;
    state.tourIndex = idx;
    const step = BIG_BOY_TOUR_STEPS[idx];
    const p = step.preset || {};
    state.boilerCutaway = Boolean(p.boilerCutaway);
    state.cylinderCutaway = Boolean(p.cylinderCutaway);
    state.xray = false;
    state.thermoOverlay = Boolean(p.thermoOverlay);
    if (p.routeSection) {
      state.rollerStand = false;
      journey.visitCurve();
    }
    state.paused = false;
    if (p.timeScale !== undefined) state.timeScale = p.timeScale;
    if (p.throttle !== undefined) physics.throttle = p.throttle;
    if (p.cutoff !== undefined) physics.cutoff = p.cutoff;
    if (p.asyncMode !== undefined) {
      state.asyncMode = p.asyncMode;
      physics.asyncMode = p.asyncMode;
    }

    applyViewModes();
    syncSlidersToUI();
    selectPart(step.partId, false);
    if (idx === 0) flyCameraTo(studio.defaultPosition.toArray(), studio.defaultTarget.toArray(), 1.05);
    else flyCameraTo(step.cameraPos, step.cameraTarget, 1.05);
    renderTourCard();
  }

  function closeTour() {
    state.tourIndex = -1;
    renderTourCard();
  }

  $('bb-btn-tour')?.addEventListener('click', () => {
    setMobileDrawer(false);
    if (state.tourIndex >= 0) closeTour();
    else goTourStep(0);
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settings.close(true)) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.code === 'Space') {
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

  // =========================================================================
  // 8. MAIN 60 FPS REAL-TIME SIMULATION & RENDER LOOP
  // =========================================================================
  function animate(now) {
    requestAnimationFrame(animate);
    const wallDt = document.hidden ? 0 : Math.max(0, (now - lastNow) / 1000);
    const cameraDt = Math.min(.05, wallDt);
    lastNow = now;

    // Compute simulation dt (respecting Pause, Single-Step & Super-Slow-Mo down to 0.02x)
    const simDt = simulationDelta(wallDt, state, pendingSingleStep);
    pendingSingleStep = false;
    elapsed += simDt;

    // Step real-time thermodynamics & independent front/rear wheel motion
    const telemetry = physics.step(simDt, { rollerStand: state.rollerStand });

    const articulation = journey.advance(telemetry.speedMs, simDt, state.rollerStand);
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

    // Update p-V Indicator Diagram live at 60 FPS for buttery-smooth piston tracking!
    pvChart.update(telemetry.cutoff, telemetry.steamChestPressureBar, telemetry.cylinders.frontFront);

    // Update telemetry text readouts at ~12 Hz to keep DOM crisp and fast
    if (now - lastUiUpdate > 80) {
      lastUiUpdate = now;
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

    const shadowDirty = Math.abs(articulation.frontYaw - shadowYaw) > shadowAngle
      || Math.abs(articulation.tenderCenter.yaw - shadowTenderYaw) > shadowAngle;
    if (shadowDirty) {
      shadowYaw = articulation.frontYaw;
      shadowTenderYaw = articulation.tenderCenter.yaw;
    }
    settings.frame(now);
    studio.render(state, shadowDirty, wallDt, articulation, model.river);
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
    applyViewModes,
    syncSlidersToUI,
    flyCameraTo,
    get reflectionStats() { return { ...model.river.stats }; },
    get renderStats() { return { ...renderer.info.render }; }
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBigBoyApp);
} else {
  initBigBoyApp();
}
