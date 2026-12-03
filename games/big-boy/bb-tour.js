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
  function endDemo() {
    if (stage) physics.brake.notch = 0;
    stage = 0;
    clock = 0;
    crew.leave();
  }
  function advance(dt) {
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
        <div class="bb-tour-dots">${BIG_BOY_TOUR_STEPS.map(
          (_, idx) =>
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
    endDemo();
    state.cabSurvey = false;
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
    if (idx === 0) flyCameraTo(studio.defaultPosition.toArray(), studio.defaultTarget.toArray(), 1.05);
    else flyCameraTo(step.cameraPos, step.cameraTarget, 1.05);
    renderTourCard();
  }

  function closeTour() {
    endDemo();
    state.crewTour = false;
    viewport.classList.remove('bb-crew-tour');
    state.tourIndex = -1;
    renderTourCard();
  }

  $('bb-btn-tour')?.addEventListener('click', () => {
    setMobileDrawer(false);
    if (state.tourIndex >= 0) closeTour();
    else goTourStep(0);
  });

  return { goTourStep, closeTour, advance };
}
