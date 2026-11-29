import { brakeStatus } from './wt-brake-control.js?v=0.3.0';
import { createPowerCurve } from './wt-power-curve.js?v=0.3.0';
import { createYawController, DEG, applyYaw } from './wt-yaw.js?v=0.3.0';
import * as THREE from 'three';
import { COAST_VIEW, fitOverview, frameTourContent } from './wt-camera.js?v=0.3.0';
import { froudePanel, updateFroudePanel } from './wt-froude-panel.js?v=0.3.0';
import { createAccidentControls } from './wt-accident-controls.js?v=0.3.0';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createStudio } from './wt-studio.js?v=0.3.0';
import { createGraphicsSettings } from './wt-settings.js?v=0.3.0';
import { createWindParticles } from './wt-wind-particles.js?v=0.3.0';
import {
  TURBINE_SPECS,
  TURBINE_PARTS,
  TURBINE_TOUR_STEPS,
  computeTurbineTelemetry
} from './wt-data.js?v=0.3.0';
import { createWindTurbineModel } from './wt-model.js?v=0.3.0';

const DEFAULT_CAMERA = {
  normal: COAST_VIEW,
  cutaway: { pos: [8.6, 2.3, 4.6], target: [0.0, 0.15, 0.2] },
  xray: { pos: [10.5, 2.6, 7.6], target: [0.0, -0.4, 0.0] },
  exploded: { pos: [26, 4, 27], target: [0, -5.4, 2.0] }
};

function init() {
  const viewport = document.getElementById('wt-viewport');
  const canvas = document.getElementById('wt-canvas');
  const labelLayer = document.getElementById('wt-label-layer');
  if (!viewport || !canvas) return;

  // =========================================================================
  // THREE.JS RENDERER & STUDIO SCENE
  // =========================================================================
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 320);
  camera.position.set(...DEFAULT_CAMERA.normal.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 3.2;
  controls.maxDistance = 145;
  controls.maxPolarAngle = Math.PI * 0.68;
  controls.target.set(...DEFAULT_CAMERA.normal.target);

  const turbine = createWindTurbineModel();
  const wind = createWindParticles(window);
  const studio = createStudio(canvas, camera, turbine, wind);
  const graphics = createGraphicsSettings(document, window, studio, wind);

  // =========================================================================
  // KAMERA-FLUG-INTERPOLATION
  // =========================================================================
  let camAnim = null, overviewPreset = 'outside';
  const vertical = new THREE.Vector3(0,1,0);
  function flyCamera(posArr, targetArr, duration = 0.85, overview = null, heading = 0) {
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...posArr).applyAxisAngle(vertical, heading),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...targetArr).applyAxisAngle(vertical, heading),
      elapsed: 0,
      duration
    };
    overviewPreset = overview;
    fitTourFrame();
  }
  controls.addEventListener('start', () => {
    overviewPreset = null;
    camAnim = null;
  });

  // =========================================================================
  // APP-STATE
  // =========================================================================
  const appState = {
    viewMode: 'normal',
    windSpeed: 10.5,
    labelsVisible: false,
    flowVisible: true,
    selectedPart: null,
    tourActive: false,
    froude: false,
    tourIndex: 0
  };

  const yaw = createYawController();
  let telemetryClock = 0, pendingReadout = false;
  let telemetry = computeTurbineTelemetry(appState.windSpeed);
  const accidentUI = createAccidentControls(document, turbine.accident, camera, controls, () => {
    camAnim = null;
    fitTourFrame();
    updateTelemetryUI();
  });

  // =========================================================================
  // 3D-LABELS (PROJEKTION)
  // =========================================================================
  const labelEls = new Map();
  TURBINE_PARTS.forEach(part => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wt-label-pin';
    btn.dataset.partId = part.id;
    btn.innerHTML = `<span class="wt-pin-num">${part.number}</span><span class="wt-pin-text">${part.shortLabel}</span>`;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      selectPart(part.id, true);
    });
    labelLayer.appendChild(btn);
    labelEls.set(part.id, btn);
  });

  const projVec = new THREE.Vector3();
  function updateLabels() {
    const show = appState.labelsVisible && !accidentUI.active;
    labelLayer.classList.toggle('is-visible', show);
    if (!show) return;

    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    for (const part of TURBINE_PARTS) {
      const el = labelEls.get(part.id);
      turbine.getPartWorldAnchor(part.id, projVec).project(camera);
      const visible = projVec.z > -1 && projVec.z < 1;
      if (!visible) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }
      const x = (projVec.x * 0.5 + 0.5) * w;
      const y = (-projVec.y * 0.5 + 0.5) * h;
      const inBounds = x > 24 && x < w - 24 && y > 24 && y < h - 24;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.style.opacity = inBounds ? '1' : '0';
      el.style.pointerEvents = inBounds ? 'auto' : 'none';
      el.classList.toggle('active', appState.selectedPart === part.id);
    }
  }

  // =========================================================================
  // RAYCASTING (DIREKTES ANKLICKEN VON 3D-BAUTEILEN)
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointerDownPos = new THREE.Vector2();
  const pointerNdc = new THREE.Vector2();

  canvas.addEventListener('pointerdown', e => {
    pointerDownPos.set(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerup', e => {
    if (accidentUI.active) return;
    if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(turbine.root.children, true);
    const hit = hits.find(h => h.object.visible && h.object.userData && h.object.userData.partId);
    if (hit) {
      selectPart(hit.object.userData.partId, false);
    }
  });

  // =========================================================================
  // INTERAKTIVES LEISTUNGSKURVEN-DIAGRAMM (SVG)
  // =========================================================================
  const updatePowerCurveMarker = createPowerCurve(document, setWindSpeed);

  // =========================================================================
  // UI-UPDATES & STEUERUNG
  // =========================================================================
  const elWindSlider = document.getElementById('wt-wind-slider');
  const elWindVal = document.getElementById('wt-wind-val');
  const elStatusBadge = document.getElementById('wt-status-badge');
  const elTelPower = document.getElementById('wt-tel-power');
  const elTelRpm = document.getElementById('wt-tel-rpm');
  const elTelPitch = document.getElementById('wt-tel-pitch');
  const elTelGenRpm = document.getElementById('wt-tel-genrpm');
  const elTelHomes = document.getElementById('wt-tel-homes');
  const elTelCp = document.getElementById('wt-tel-cp');
  const elInspector = document.getElementById('wt-inspector');
  const elTourCard = document.getElementById('wt-tour-card');
  const elTourStartBtn = document.getElementById('wt-btn-tour');
  const elLabelsToggle = document.getElementById('wt-btn-labels');
  const elFlowToggle = document.getElementById('wt-btn-flow');
  const elPanelDrawer = document.getElementById('wt-side-panel');
  const elDrawerToggle = document.getElementById('wt-mobile-panel-toggle');

  function updateTelemetryUI() {
    const { wind, heading, active } = yaw.state;
    applyYaw(telemetry, wind, heading, active);
    const windDeg = wind / DEG;
    const windLabel = windDeg.toFixed(1).replace('.', ',') + '°';
    const slider = document.getElementById('wt-direction');
    if (slider) slider.value = String(windDeg);
    const dirVal = document.getElementById('wt-direction-value');
    if (dirVal) dirVal.textContent = windLabel;
    const settingsDir = document.getElementById('wt-settings-direction');
    if (settingsDir) {
      settingsDir.value = String(windDeg);
      settingsDir.setAttribute('aria-valuetext', windLabel);
    }
    const settingsDirVal = document.getElementById('wt-settings-direction-value');
    if (settingsDirVal) settingsDirVal.value = windLabel;
    document.getElementById('wt-yaw-status').textContent = (active ? 'Azimut-Nachführung aktiv' : 'Azimutbremse geschlossen') +
      ' · Gierabweichung ' + Math.round((wind-heading)/DEG) + '°';
    const brakeText=brakeStatus(telemetry);
    document.getElementById('wt-brake-status').textContent=brakeText;
    const lessonPressure=document.getElementById('wt-tour-brake');
    if (lessonPressure) lessonPressure.textContent=brakeText+' · '+telemetry.rotorRpm.toFixed(1).replace('.',',')+' U/min';
    studio.setMeasurements(appState.froude, telemetry);
    if (appState.froude) updateFroudePanel(document, telemetry);
    if (elWindSlider && Number(elWindSlider.value) !== appState.windSpeed) {
      elWindSlider.value = String(appState.windSpeed);
    }
    if (elWindVal) elWindVal.textContent = `${telemetry.windSpeed.toFixed(1)} m/s`;
    if (elStatusBadge) {
      elStatusBadge.textContent = telemetry.statusLabel;
      elStatusBadge.dataset.status = telemetry.status;
    }
    if (elTelPower) {
      elTelPower.textContent =
        telemetry.powerMW >= 1 ? `${telemetry.powerMW.toFixed(2)} MW` : `${telemetry.powerKW} kW`;
    }
    if (elTelRpm) elTelRpm.textContent = `${telemetry.rotorRpm.toFixed(1)} U/min`;
    if (elTelPitch) elTelPitch.textContent = `${telemetry.pitchDeg.toFixed(1)}°`;
    if (elTelGenRpm) elTelGenRpm.textContent = `${Math.round(telemetry.generatorRpm)} U/min`;
    if (elTelHomes) elTelHomes.textContent = `~${telemetry.homesPowered.toLocaleString('de-DE')}`;
    if (elTelCp) elTelCp.textContent = `${Math.round(telemetry.cp * 100)} %`;

    document.querySelectorAll('.wt-preset-btn').forEach(b => {
      const target = Number(b.dataset.wind);
      b.classList.toggle('active', Math.abs(target - telemetry.windSpeed) < 0.3);
    });
    updatePowerCurveMarker(telemetry);
  }

  function setWindSpeed(val) {
    accidentUI.repair();
    appState.windSpeed = Math.max(0, Math.min(TURBINE_SPECS.maxWindSpeed, Number(val) || 0));
    telemetry = computeTurbineTelemetry(appState.windSpeed);
    turbine.syncDrive(telemetry);
    updateTelemetryUI();
  }

  function setViewMode(mode, shouldFly = true) {
    if (shouldFly && appState.tourActive && (mode === 'exploded' || appState.tourIndex < 2 || ['yaw','brake'].includes(TURBINE_TOUR_STEPS[appState.tourIndex].lesson) ||
      TURBINE_TOUR_STEPS[appState.tourIndex].focusPart === 'serviceAccess')) stopTour();
    if (mode === 'exploded') {
      if (accidentUI.start(telemetry, appState.viewMode)) {
        const shot = DEFAULT_CAMERA.exploded;
        const end = new THREE.Vector3(...shot.pos), target = new THREE.Vector3(...shot.target);
        end.sub(target).multiplyScalar(Math.max(1, 1.12 / camera.aspect)).add(target);
        flyCamera(end.toArray(), shot.target, 0.65);
      }
      return;
    }
    accidentUI.repair();
    appState.viewMode = mode;
    turbine.setViewMode(mode);
    document.querySelectorAll('[data-view-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.viewMode === mode);
    });
    if (shouldFly && DEFAULT_CAMERA[mode]) {
      flyCamera(DEFAULT_CAMERA[mode].pos, DEFAULT_CAMERA[mode].target, 0.85, mode === 'normal' ? 'outside' : null, mode === 'normal' ? 0 : yaw.state.heading);
    }
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  }

  function selectPart(partId, flyToPart = false) {
    if (accidentUI.active) return;
    appState.selectedPart = partId;
    turbine.setSelectedPart(partId);
    const part = TURBINE_PARTS.find(p => p.id === partId);
    if (!elInspector) return;
    if (!part) {
      elInspector.innerHTML = `
        <div class="wt-inspector-empty">
          Klicke ein Bauteil im 3D-Modell oder aktiviere <strong>Labels</strong>, um alle ${TURBINE_PARTS.length} Baugruppen im Detail zu untersuchen.
        </div>`;
      return;
    }
    elInspector.innerHTML = `
      <div class="wt-inspector-head">
        <span class="wt-inspector-num">${part.number}</span>
        <div>
          <div class="wt-inspector-cat">${part.category}</div>
          <h3 class="wt-inspector-title">${part.name}</h3>
        </div>
        <button type="button" class="wt-inspector-close" id="wt-inspector-clear" aria-label="Auswahl aufheben">✕</button>
      </div>
      <div class="wt-inspector-stage">⚡ ${part.energyStage}</div>
      <p class="wt-inspector-desc">${part.description}</p>
      <div class="wt-inspector-spec">${part.spec}</div>
    `;
    const clearBtn = document.getElementById('wt-inspector-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => selectPart(null, false));
    }
    if (flyToPart && part.cameraPos) {
      flyCamera(part.cameraPos, part.cameraTarget,.85,null,['serviceAccess','tower','transformer'].includes(part.id) ? 0 : yaw.state.heading);
    }
    if (window.ArcadeAudio) window.ArcadeAudio.pop();
  }

  // =========================================================================
  // 06 SCHRITT-FÜR-SCHRITT-TOUR
  // =========================================================================
  function renderTourStep() {
    if (!elTourCard) return;
    elTourCard.classList.toggle('hidden', !appState.tourActive);
    if (elTourStartBtn) elTourStartBtn.classList.toggle('active', appState.tourActive);
    if (!appState.tourActive) return;

    const step = TURBINE_TOUR_STEPS[appState.tourIndex];
    const total = TURBINE_TOUR_STEPS.length;
    yaw.tour(step.lesson === 'yaw');
    appState.froude = step.lesson === 'froude';
    turbine.setAccessTour(step.focusPart === 'serviceAccess');
    elTourCard.classList.toggle('wt-froude-open', appState.froude);
    elTourCard.innerHTML = `
      <div class="wt-tour-top">
        <span class="wt-tour-step-pill">Schritt ${step.step} / ${total}</span>
        <span class="wt-tour-badge">${step.badge}</span>
        <button type="button" class="wt-tour-close" id="wt-tour-end" aria-label="Tour beenden">✕</button>
      </div>
      <h3 class="wt-tour-title">${step.title}</h3>
      <p class="wt-tour-body">${step.body}</p>
      ${step.lesson === 'brake' ? '<p class="wt-tour-body" id="wt-tour-brake"></p>' : ''}
      ${appState.froude ? froudePanel : ''}
      <div class="wt-tour-footer">
        <div class="wt-tour-dots">
          ${TURBINE_TOUR_STEPS.map((_, idx) => `<button type="button" class="wt-tour-dot ${idx === appState.tourIndex ? 'active' : ''}" data-tour-goto="${idx}" aria-label="Schritt ${idx + 1}"></button>`).join('')}
        </div>
        <div class="wt-tour-actions">
          <button type="button" class="wt-btn-ghost" id="wt-tour-prev" ${appState.tourIndex === 0 ? 'disabled' : ''}>← Zurück</button>
          <button type="button" class="wt-btn-primary" id="wt-tour-next">${appState.tourIndex === total - 1 ? 'Fertig ✓' : 'Weiter →'}</button>
        </div>
      </div>
    `;

    // Zustand & Kamera für diesen Schritt anwenden
    setViewMode(step.viewMode, false);
    if (step.demoWind !== undefined) setWindSpeed(step.demoWind);
    else updateTelemetryUI();
    if (appState.froude) document.getElementById('wt-fr-slider')?.addEventListener('input', e => setWindSpeed(e.target.value));
    selectPart(step.focusPart, false);
    if (step.step === 1 || appState.froude) setFlow(true);
    flyToStep(step);

    document.getElementById('wt-tour-end')?.addEventListener('click', () => stopTour());
    document.getElementById('wt-tour-prev')?.addEventListener('click', () => {
      if (appState.tourIndex > 0) {
        appState.tourIndex--;
        renderTourStep();
      }
    });
    document.getElementById('wt-tour-next')?.addEventListener('click', () => {
      if (appState.tourIndex < total - 1) {
        appState.tourIndex++;
        renderTourStep();
      } else {
        stopTour();
      }
    });
    elTourCard.querySelectorAll('[data-tour-goto]').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.tourIndex = Number(btn.dataset.tourGoto);
        renderTourStep();
      });
    });
  }

  function startTour(index = 0) {
    appState.tourActive = true;
    appState.tourIndex = index;
    renderTourStep();
  }

  function flyToStep(step) {
    const overview = step.viewMode === 'normal' ? 'wind' : null;
    flyCamera(step.cameraPos, step.cameraTarget, .95, step.lesson === 'froude' ? 'rings' : overview, overview || ['serviceAccess','tower','transformer'].includes(step.focusPart) ? 0 : yaw.state.heading);
  }

  function stopTour() {
    appState.tourActive = false;
    appState.froude = false;
    yaw.tour(false);
    updateTelemetryUI();
    studio.setMeasurements(false, telemetry);
    turbine.setAccessTour(false);
    if (elTourCard) elTourCard.classList.add('hidden');
    if (overviewPreset && appState.viewMode === 'normal') flyCamera(COAST_VIEW.pos, COAST_VIEW.target, .65, 'outside');
    else fitTourFrame();
    if (elTourStartBtn) elTourStartBtn.classList.remove('active');
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  }

  // Event-Bindings
  document.querySelectorAll('[data-view-mode]').forEach(btn => {
    btn.addEventListener('click', () => setViewMode(btn.dataset.viewMode, true));
  });

  function setWindDirection(degrees) {
    accidentUI.repair();
    yaw.set(degrees);
    updateTelemetryUI();
    if (overviewPreset === 'rings') fitTourFrame();
  }
  document.getElementById('wt-direction').addEventListener('input', e => setWindDirection(e.target.value));
  document.getElementById('wt-settings-direction')?.addEventListener('input', e => setWindDirection(e.target.value));
  document.querySelectorAll('[data-angle]').forEach(btn => btn.addEventListener('click', () => setWindDirection(btn.dataset.angle)));

  elWindSlider?.addEventListener('input', e => setWindSpeed(e.target.value));

  document.querySelectorAll('.wt-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setWindSpeed(Number(btn.dataset.wind));
      if (window.ArcadeAudio) window.ArcadeAudio.click();
    });
  });

  elLabelsToggle?.addEventListener('click', () => {
    appState.labelsVisible = !appState.labelsVisible;
    elLabelsToggle.classList.toggle('active', appState.labelsVisible);
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  });

  function setFlow(visible) {
    appState.flowVisible = visible;
    turbine.setFlowVisible(visible);
    elFlowToggle?.classList.toggle('active', visible);
    elFlowToggle?.setAttribute('aria-pressed', String(visible));
  }
  elFlowToggle?.addEventListener('click', () => {
    setFlow(!appState.flowVisible);
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  });

  document.getElementById('wt-btn-reset')?.addEventListener('click', () => {
    accidentUI.repair();
    yaw.reset();
    if (appState.tourActive) yaw.tour(TURBINE_TOUR_STEPS[appState.tourIndex].lesson === 'yaw');
    updateTelemetryUI();
    if (appState.tourActive) flyToStep(TURBINE_TOUR_STEPS[appState.tourIndex]);
    else {
      const cam = DEFAULT_CAMERA[appState.viewMode];
      flyCamera(cam.pos, cam.target, .85, appState.viewMode === 'normal' ? 'outside' : null);
    }
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  });

  elTourStartBtn?.addEventListener('click', () => {
    if (appState.tourActive) stopTour();
    else startTour(0);
  });

  const elDrawerBackdrop = document.getElementById('wt-drawer-backdrop');
  const elDrawerClose = document.getElementById('wt-drawer-close');

  function setDrawerOpen(open) {
    if (!elPanelDrawer) return;
    elPanelDrawer.classList.toggle('mobile-open', open);
    elDrawerBackdrop?.classList.toggle('visible', open);
    if (elDrawerToggle) {
      elDrawerToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      elDrawerToggle.textContent = open ? '✕ Steuerung ausblenden' : '⚙️ Wind, Kurve & Details';
    }
  }

  elDrawerToggle?.addEventListener('click', () => {
    setDrawerOpen(!elPanelDrawer.classList.contains('mobile-open'));
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  });

  elDrawerClose?.addEventListener('click', () => {
    setDrawerOpen(false);
    if (window.ArcadeAudio) window.ArcadeAudio.click();
  });

  elDrawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && graphics.close(true)) return;
    if (e.key === 'Escape' && accidentUI.active) accidentUI.repair();
    if (e.key === 'Escape' && elPanelDrawer?.classList.contains('mobile-open')) {
      setDrawerOpen(false);
    }
  });

  // Topbar Mute & Version Changelog
  const elMute = document.getElementById('btn-mute');
  if (elMute && window.ArcadeAudio) {
    window.ArcadeAudio.syncButton(elMute);
    elMute.addEventListener('click', () => window.ArcadeAudio.toggleMute(elMute));
  }
  const elVersionBtn = document.getElementById('wt-version-btn');
  if (elVersionBtn && window.ArcadeUpdates) {
    const latest = window.ArcadeUpdates.latest('wind_turbine');
    if (latest) elVersionBtn.textContent = `v${latest.version}`;
    elVersionBtn.addEventListener('click', () => window.ArcadeUpdates.openChangelog('wind_turbine', elVersionBtn));
  }

  // Initialisieren
  updateTelemetryUI();
  selectPart(null, false);

  // Project into the free band between the toolbar and the active controls.
  function fitTourFrame() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    if (!w || !h) return;
    let top = 0, bottom = h;
    const inTourBand = appState.tourActive && (appState.tourIndex < 2 || ['yaw','brake'].includes(TURBINE_TOUR_STEPS[appState.tourIndex].lesson) || TURBINE_TOUR_STEPS[appState.tourIndex].focusPart === 'serviceAccess');
    if (inTourBand || (!appState.tourActive && appState.viewMode === 'normal' && !accidentUI.active)) {
      const toolbar = document.getElementById('wt-mode-dock');
      top = toolbar.offsetTop + toolbar.offsetHeight + 4;
      const lowerControl = inTourBand ? elTourCard : viewport.querySelector('.wt-bottom-bar');
      bottom = lowerControl.offsetTop - 5;
    }
    frameTourContent(camera, w, h, top, bottom);
    studio.resizeLabels(h);
    if (overviewPreset) fitOverview(camAnim?.endPos ?? camera.position, camAnim?.endTarget ?? controls.target, camera, overviewPreset, yaw.state.wind, yaw.state.heading);
  }

  // Resize Handling
  function handleResize() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    fitTourFrame();
    studio.resize(w, h);
  }
  handleResize();
  const resizeObs = new ResizeObserver(handleResize);
  resizeObs.observe(viewport);
  new ResizeObserver(fitTourFrame).observe(elTourCard);

  // =========================================================================
  // RENDER LOOP
  // =========================================================================
  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const seconds = (now - lastTime) / 1000;
    const dt = Math.min(0.25, seconds);
    lastTime = now;
    if (document.hidden) return;

    if (camAnim) {
      camAnim.elapsed += dt;
      const t = Math.min(1, camAnim.elapsed / camAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (t >= 1) camAnim = null;
    }

    controls.update();
    if (!accidentUI.active) {
      const old = yaw.state.heading;
      yaw.advance(dt);
      if (old !== yaw.state.heading || telemetry.yawActive !== yaw.state.active) {
        if (appState.tourActive && TURBINE_TOUR_STEPS[appState.tourIndex].lesson === 'yaw') {
          const delta = yaw.state.heading-old;
          camera.position.applyAxisAngle(vertical,delta);
          controls.target.applyAxisAngle(vertical,delta);
          if (camAnim) {
            camAnim.endPos.applyAxisAngle(vertical,delta);
            camAnim.endTarget.applyAxisAngle(vertical,delta);
          }
        }
        applyYaw(telemetry, yaw.state.wind, yaw.state.heading, yaw.state.active);
        pendingReadout=true;
      }
    }
    const pose = turbine.update(dt, telemetry);
    if (!accidentUI.active) {
      pendingReadout ||= pose.driveChanged;
      telemetryClock += dt;
      if (pendingReadout && telemetryClock >= .10) {
        updateTelemetryUI(); pendingReadout=false; telemetryClock=0;
      }
    }
    accidentUI.frame();
    wind.update(dt, telemetry, pose, camera, appState.flowVisible && !accidentUI.active, appState.viewMode !== 'normal');
    studio.updateWeather(dt, telemetry.windSpeed, appState.froude || appState.viewMode !== 'normal', yaw.state.wind);
    studio.render(seconds);
    graphics.frame(now);
    updateLabels();
  }
  requestAnimationFrame(animate);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
