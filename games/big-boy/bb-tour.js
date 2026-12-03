import { views, stationFocus } from './bb-tour-views.js';
import { BIG_BOY_TOUR_STEPS } from './bb-data.js';
export function bindTour({
  state,
  physics,
  studio,
  journey,
  viewport,
  crew,
  flyCameraTo,
  applyViewModes,
  syncSlidersToUI,
  selectPart,
  setMobileDrawer
}) {
  const $ = (id) => document.getElementById(id),
    elTourCard = $('bb-tour-card');
  $('bb-btn-tour').textContent = '🧭 Technik-Tour (' + BIG_BOY_TOUR_STEPS.length + ' Stationen)';
  let stage = 0,
    clock = 0;
  let overviewTimer = 0;
  let viewIndex = 0,
    priorLights,
    compact = viewport.clientWidth <= 660,
    live;
  const number = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function endDemo() {
    if (priorLights !== undefined) {
      state.lights = priorLights;
      priorLights = undefined;
    }
    state.generatorLighting = false;
    state.tourFocus = null;
    if (stage) physics.brake.notch = 0;
    stage = 0;
    clock = overviewTimer = 0;
    crew.leave();
  }
  function advance(dt) {
    if (overviewTimer > 0 && dt) {
      overviewTimer -= dt;
      if (overviewTimer <= 0) chooseView(2);
    }
    if (!stage || !dt) return;
    clock += dt;
    if (stage === 1 && clock >= 2) {
      physics.brake.notch = 3;
      stage = 2;
    }
    if (stage === 2 && clock >= 11) {
      stage = 3;
      crew.inspect('automatic');
    }
  }
  function pointCamera(step, detail) {
    if (detail?.focus === 'overview')
      flyCameraTo(studio.defaultPosition.toArray(), studio.defaultTarget.toArray(), 1.1);
    else if (detail?.overviewWidth) {
      const { eye, aim, overviewWidth } = detail;
      const delta = eye.map((value, i) => value - aim[i]);
      const aspect = viewport.clientWidth / Math.max(1, viewport.clientHeight);
      const screenWidth = 2 * Math.hypot(...delta) * Math.tan(Math.PI / 9) * aspect;
      const scale = Math.max(1, overviewWidth / screenWidth);
      flyCameraTo(
        aim.map((value, i) => value + delta[i] * scale),
        aim,
        0.88
      );
    } else flyCameraTo(detail?.eye ?? step.cameraPos, detail?.aim ?? step.cameraTarget, 0.88);
  }
  function chooseView(index) {
    const step = BIG_BOY_TOUR_STEPS[state.tourIndex];
    const detail = views[step.id]?.[index];
    if (!detail) return;
    overviewTimer = 0;
    viewIndex = index;
    state.tourFocus = detail.focus;
    if (step.id === 'tender') {
      state.boilerCutaway = detail.focus === 'tender';
      physics.throttle = detail.focus === 'safety' ? 0 : step.preset.throttle;
      physics.cutoff = detail.focus === 'safety' ? 0 : step.preset.cutoff;
      if (detail.focus === 'drains') physics.speedMs = 1.1;
      syncSlidersToUI();
    }
    if (step.id === 'four_cylinders') state.thermoOverlay = detail.focus === 'joint-cylinders';
    selectPart(detail.part ?? step.partId, false);
    applyViewModes();
    pointCamera(step, detail);
    renderTourCard();
  }
  function values(art) {
    if (!live) return;
    const id = BIG_BOY_TOUR_STEPS[state.tourIndex]?.id;
    let value = '';
    if (id === 'concept') value = 'Ausschwenkwinkel · ' + number.format((art.frontYaw * 180) / Math.PI) + '°';
    if (id === 'tender')
      value =
        state.tourFocus === 'safety'
          ? 'Kesseldruck · ' + number.format(physics.boilerPressureBar) + ' bar'
          : number.format(physics.supplies.waterM3 * 1000) +
            ' l Wasser · ' +
            number.format(physics.supplies.coalTonnes * 1000) +
            ' kg Kohle';
    if (live.textContent !== value) live.textContent = value;
  }
  function renderTourCard() {
    if (!elTourCard) return;
    live = null;
    if (state.tourIndex < 0) {
      elTourCard.classList.add('hidden');
      return;
    }
    const step = BIG_BOY_TOUR_STEPS[state.tourIndex];
    const total = BIG_BOY_TOUR_STEPS.length;
    const details = views[step.id] || [];
    elTourCard.classList.toggle('bb-tour-compact', compact);
    elTourCard.classList.remove('hidden');
    elTourCard.innerHTML = `
      <div class="bb-tour-head">
        <span class="bb-tour-step-badge">Station ${step.num} / ${total}</span>
        <button type="button" class="bb-tour-fold" aria-expanded="${!compact}">${compact ? 'Details ▴' : 'Einklappen ▾'}</button>
        <button type="button" class="bb-tour-close" id="bb-tour-close" aria-label="Tour beenden">✕</button>
      </div>
      <h3 class="bb-tour-title">${step.title}</h3>
      <output class="bb-tour-live" aria-live="off"></output>
      <p class="bb-tour-body">${details[viewIndex]?.text ?? step.body}</p>
      <div class="bb-tour-views">${details.map((d, i) => `<button type="button" data-bb-view="${i}" aria-pressed="${i === viewIndex}">${d.label}</button>`).join('')}</div>
      <div class="bb-tour-actions">
        <button type="button" class="bb-tour-nav" id="bb-tour-prev" ${state.tourIndex === 0 ? 'disabled' : ''}>← Zurück</button>
        <div class="bb-tour-dots">${BIG_BOY_TOUR_STEPS.map(
          (_, idx) =>
            `<button type="button" class="bb-tour-dot ${idx === state.tourIndex ? 'active' : ''}" data-tour-dot="${idx}" aria-label="Station ${idx + 1}"></button>`
        ).join('')}</div>
        <button type="button" class="bb-tour-nav primary" id="bb-tour-next">${state.tourIndex === total - 1 ? 'Fertig ✓' : 'Weiter →'}</button>
      </div>
    `;

    live = elTourCard.querySelector('.bb-tour-live');
    elTourCard.querySelector('.bb-tour-fold').onclick = () => {
      compact = !compact;
      renderTourCard();
      elTourCard.querySelector('.bb-tour-fold').focus();
    };
    elTourCard
      .querySelectorAll('[data-bb-view]')
      .forEach((btn) => (btn.onclick = () => chooseView(+btn.dataset.bbView)));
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
    endDemo();
    state.cabSurvey = false;
    state.tourIndex = idx;
    const step = BIG_BOY_TOUR_STEPS[idx];
    viewIndex = 0;
    state.tourFocus = views[step.id]?.[0].focus ?? stationFocus[step.id] ?? null;
    const p = step.preset || {};
    if (step.id === 'concept') overviewTimer = 9;
    if (step.id === 'generator') {
      priorLights = state.lights;
      state.lights = state.generatorLighting = true;
    }
    if (step.id === 'tender') {
      physics.brake.notch = 1;
      physics.brake.independent = 0;
      physics.cab.stoker = true;
      if (Math.abs(physics.speedMs) < 3) physics.speedMs = 5;
    }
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

    state.crewTour = step.id === 'crew';
    if (step.id === 'automatic_brake') {
      state.rollerStand = false;
      physics.speedMs = 20;
      physics.brake.notch = 0;
      physics.brake.independent = 0;
      stage = 1;
      clock = 0;
    }
    if (state.crewTour) crew.select('throttle');
    viewport.classList.toggle('bb-crew-tour', state.crewTour);
    applyViewModes();
    syncSlidersToUI();
    selectPart(step.partId, false);
    pointCamera(step);
    renderTourCard();
  }

  function closeTour() {
    endDemo();
    state.crewTour = false;
    viewport.classList.remove('bb-crew-tour');
    state.tourIndex = -1;
    applyViewModes();
    renderTourCard();
  }

  $('bb-btn-tour')?.addEventListener('click', () => {
    setMobileDrawer(false);
    if (state.tourIndex >= 0) closeTour();
    else goTourStep(0);
  });

  return { goTourStep, closeTour, advance, values };
}
