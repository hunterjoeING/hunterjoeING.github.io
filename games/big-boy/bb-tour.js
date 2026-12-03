import { cabLessons } from './bb-cab-tour-data.js';
import { createCabTour } from './bb-cab-tour.js';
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
    live, cabCompact = compact;
  const cab = createCabTour({ state, physics, crew, studio, viewport, flyCameraTo, applyViewModes,
    syncSlidersToUI, setMobileDrawer, renderCard: renderTourCard });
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
    if (cab.active) return;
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
  function values(art, telemetry) {
    if (!live) return;
    if (cab.active) {
      const reading = cab.readout(telemetry);
      if (live.textContent !== reading) live.textContent = reading;
      return;
    }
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
    if (state.tourIndex < 0 && !cab.active) {
      elTourCard.classList.add('hidden');
      return;
    }
    const isCab = cab.active;
    const steps = isCab ? cabLessons : BIG_BOY_TOUR_STEPS;
    const index = isCab ? cab.index : state.tourIndex;
    const step = steps[index], total = steps.length;
    const details = isCab ? [] : views[step.id] || [];
    const folded = isCab ? cabCompact : compact;
    elTourCard.setAttribute?.('aria-label', isCab ? 'Führerhaus-Tour' : 'Geführte Technik-Tour');
    elTourCard.classList.toggle('bb-tour-compact', folded);
    elTourCard.classList.toggle('bb-cab-tour-card', isCab);
    elTourCard.classList.remove('hidden');
    elTourCard.innerHTML = `
      <div class="bb-tour-head">
        <span class="bb-tour-step-badge">${isCab ? 'Führerhaus' : 'Station'} ${index + 1} / ${total}</span>
        <button type="button" class="bb-tour-fold" aria-expanded="${!folded}">${folded ? 'Details ▴' : 'Einklappen ▾'}</button>
        <button type="button" class="bb-tour-close" id="bb-tour-close" aria-label="Tour beenden">✕</button>
      </div>
      <h3 class="bb-tour-title">${step.title}</h3>
      <output class="bb-tour-live" aria-live="off"></output>
      <p class="bb-tour-body">${isCab ? '<strong>' + step.role + '.</strong> ' + step.text : details[viewIndex]?.text ?? step.body}</p>
      <div class="bb-tour-views">${details.map((d, i) => `<button type="button" data-bb-view="${i}" aria-pressed="${i === viewIndex}">${d.label}</button>`).join('')}</div>
      ${isCab && step.action ? `<button type="button" class="bb-tour-nav bb-cab-demo" id="bb-cab-demo">${step.action}</button>` : ''}
      ${!isCab && (step.id === 'crew' || step.id === 'automatic_brake') ? '<button type="button" class="bb-tour-nav bb-cab-entry" id="bb-cab-entry">Führerhaus-Tour starten</button>' : ''}
      <div class="bb-tour-actions">
        <button type="button" class="bb-tour-nav" id="bb-tour-prev" ${index === 0 ? 'disabled' : ''}>← Zurück</button>
        <div class="bb-tour-dots">${steps.map(
          (_, idx) =>
            `<button type="button" class="bb-tour-dot ${idx === index ? 'active' : ''}" data-tour-dot="${idx}" ${idx === index ? 'aria-current="step"' : ''} aria-label="Station ${idx + 1}"></button>`
        ).join('')}</div>
        <button type="button" class="bb-tour-nav primary" id="bb-tour-next">${index === total - 1 ? 'Fertig ✓' : 'Weiter →'}</button>
      </div>
    `;

    live = elTourCard.querySelector('.bb-tour-live');
    elTourCard.querySelector('.bb-tour-fold').onclick = () => {
      if (isCab) cabCompact = !cabCompact;
      else compact = !compact;
      renderTourCard();
      elTourCard.querySelector('.bb-tour-fold').focus();
    };
    elTourCard
      .querySelectorAll('[data-bb-view]')
      .forEach((btn) => (btn.onclick = () => chooseView(+btn.dataset.bbView)));
    const go = isCab ? cab.show : goTourStep;
    const close = isCab ? cab.close : closeTour;
    function move(next, focusId) {
      go(next);
      if (isCab) $(focusId)?.focus();
    }
    $('bb-cab-entry')?.addEventListener('click', (e) => startCabTour(e.currentTarget));
    $('bb-cab-demo')?.addEventListener('click', cab.demo);
    $('bb-tour-close')?.addEventListener('click', close);
    $('bb-tour-prev')?.addEventListener('click', () => move(index - 1, 'bb-tour-prev'));
    $('bb-tour-next')?.addEventListener('click', () => {
      if (index >= total - 1) close();
      else move(index + 1, 'bb-tour-next');
    });
    elTourCard.querySelectorAll('[data-tour-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        go(Number(dot.dataset.tourDot));
        if (isCab) elTourCard.querySelector(`[data-tour-dot="${dot.dataset.tourDot}"]`)?.focus();
      });
    });
  }

  function goTourStep(idx) {
    if (idx < 0 || idx >= BIG_BOY_TOUR_STEPS.length) return;
    cab.close();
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
    if (cab.close()) return;
    endDemo();
    state.crewTour = false;
    viewport.classList.remove('bb-crew-tour');
    state.tourIndex = -1;
    applyViewModes();
    renderTourCard();
  }

  function startCabTour(from) {
    cab.start(from);
    elTourCard.querySelector('.bb-tour-close')?.focus();
  }
  for (const id of ['bb-visit-cab', 'bb-cab-picker-tour'])
    $(id)?.addEventListener('click', (e) => startCabTour(e.currentTarget));
  $('bb-btn-tour')?.addEventListener('click', () => {
    setMobileDrawer(false);
    if (state.tourIndex >= 0 || cab.active) closeTour();
    else goTourStep(0);
  });

  return { goTourStep, closeTour, advance, values, startCabTour, cab, cabCount: cabLessons.length };
}
