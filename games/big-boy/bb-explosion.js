import { MathUtils, Vector3 } from 'three';
import { createBlastEffects } from './bb-blast-effects.js';
import { createExplodedModel } from './bb-exploded-model.js';
import { boilerImpact } from './bb-blast-motion.js';
import { explodedParts, failureSteps, failureView, ratedPressure, rupture } from './bb-explosion-data.js';
import { BIG_BOY_SPECS } from './specs.js';

const B = BIG_BOY_SPECS.layout.boiler;
const fraction = (v) => MathUtils.clamp(v, 0, 1);
const blend = (v) => { const t = fraction(v); return t * t * (3 - 2 * t); };

export function bindExplosion({ viewport, studio, model, state, view, audio, applyViewModes, setMobileDrawer }) {
  const { camera, controls, scene } = studio;
  const doc = viewport.ownerDocument;
  const button = doc.getElementById('bb-btn-explosion');
  const panel = doc.getElementById('bb-explosion-card');
  const labelLayer = doc.getElementById('bb-explosion-labels');
  const flash = doc.getElementById('bb-explosion-flash');
  const inert = ['bb-side-panel', 'bb-btn-tour', 'bb-mobile-panel-toggle'].map(id => doc.getElementById(id));
  const reduced = () => doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = () => viewport.clientWidth <= 660;
  const parts = createExplodedModel(model);
  const marker = doc.createElement('span');
  marker.className = 'bb-exploded-label bb-exploded-mark';
  labelLayer.append(marker);
  const pins = explodedParts.filter(p => p.label).map(part => {
    const label = doc.createElement('span');
    label.className = 'bb-exploded-label';
    label.textContent = part.label;
    labelLayer.append(label);
    return { part, label, parent: explodedParts.find(p => p.id === part.parent) };
  });
  const point = new Vector3(), eyeBeforeShake = new Vector3();
  const staged = {}, stagedCab = {}, noEvents = {};
  let fx, warmed = false, warmup, saved, index = -1, auto = false, folded = false;
  let amount = 0, closing = false, closeFocus = true, time = 0, pendingBlast = false, shake = 0, blastStation = 0;
  let probed = false;
  const canAdvanceBlast = boilerImpact + .65;

  function renderCard(focusAction) {
    panel.hidden = !saved;
    if (!saved) return;
    panel.classList.toggle('bb-tour-compact', folded);
    const step = failureSteps[index];
    const canSkip = !pendingBlast && (step?.id !== 'rupture' || fx.clock > canAdvanceBlast);
    const label = step ? 'Unfallsequenz ' + (index + 1) + ' / ' + failureSteps.length : 'Explosionsansicht';
    const title = step?.title ?? 'Die Lok in Baugruppen';
    const body = step?.body ?? 'Sieh dir an, wie Kessel, Triebwerke und Tender zusammengehören.';
    const stepStatus = step?.caption ?? '';
    panel.innerHTML =
      '<div class="bb-tour-head"><span class="bb-tour-step-badge">' + label + '</span>' +
      '<button class="bb-tour-fold" type="button" data-action="fold" aria-expanded="' + !folded + '">' +
      (folded ? 'Details ▴' : 'Einklappen ▾') + '</button>' +
      '<button class="bb-tour-close" type="button" data-action="close" aria-label="Ansicht schließen">✕</button></div>' +
      '<h3 class="bb-tour-title">' + title + '</h3>' +
      (stepStatus ? '<output class="bb-tour-live">' + stepStatus + '</output>' : '') +
      '<p class="bb-tour-body">' + body + '</p>' +
      '<div class="bb-explosion-actions">' +
      (step ? '<button class="bb-tour-nav" type="button" data-action="close">Lok wiederherstellen</button>' :
        '<button class="bb-tour-nav" type="button" data-action="close">Zusammenbauen</button>') +
      (step?.seconds ? '<button class="bb-tour-nav" type="button" data-action="auto" aria-pressed="' +
        auto + '">Auto</button>' : '') +
      (!step || step.seconds ? '<button class="bb-tour-nav primary" type="button" data-action="next"' +
        (step && !canSkip ? ' disabled' : '') + '>' +
        (index < 0 ? 'Unfallsequenz starten' : index === 4 ? 'Bruch zeigen' : 'Weiter →') + '</button>' : '') +
      '</div>';
    if (focusAction) panel.querySelector('[data-action="' + focusAction + '"]')?.focus({ preventScroll: true });
  }

  function startWarmup() {
    if (warmed || warmup) return;
    warmup = studio.warmEffects(fx.root).catch(() => {
      // Synchronous compilation has already submitted the same programs.
    }).then(() => { warmed = true; });
  }

  function setModes(section, cab) {
    Object.assign(state, { boilerCutaway: section, cylinderCutaway: false, xray: false, thermoOverlay: false,
      showLabels: false, cabNear: false, cabVisible: false, cabInterior: !!cab, explosionCab: cab ?? null, tourFocus: null });
    applyViewModes();
  }

  function open() {
    if (saved) return;
    saved = {
      state: { ...state }, eye: camera.position.toArray(), aim: controls.target.toArray(), fov: camera.fov,
      overview: studio.overview, inert: inert.map(node => node.inert)
    };
    setMobileDrawer(false);
    for (const node of inert) node.inert = true;
    state.explosionMode = true;
    state.paused = true;
    viewport.classList.add('bb-in-explosion');
    button.setAttribute('aria-pressed', 'true');
    folded = false;
    index = -1;
    fx ??= createBlastEffects(scene, model.effectMaterials);
    parts.prepareWreck(fx.root);
    setModes(false);
    startWarmup();
    camera.fov = mobile() ? 54 : 40;
    camera.updateProjectionMatrix();
    view.flyCameraTo(mobile() ? [13, 23, 78] : [14.2, 15.6, 44], [-2.4, 5.25, 1.05], .9);
    renderCard('next');
  }

  function go(next) {
    if (!saved || closing || next >= failureSteps.length) return;
    const final = next === failureSteps.length - 1;
    if (index >= 0 && failureSteps[index].id === 'rupture' && (pendingBlast || fx.clock < canAdvanceBlast)) return;
    parts.restore();
    index = next;
    time = 0;
    const step = failureSteps[index];
    pendingBlast = step.id === 'rupture';
    if (!final) fx.reset();
    state.explosionWreck = pendingBlast || final;
    setModes(Boolean(step.section), step.cab);
    camera.fov = step.cab ? (mobile() ? 60 : 38) : (mobile() ? (final || pendingBlast ? 59 : 49) : 40);
    camera.updateProjectionMatrix();
    const { eye, aim } = failureView(step, mobile());
    view.flyCameraTo(pendingBlast ? (mobile() ? [10, 16, 68] : [5, 14.5, 41]) : eye, aim, .82);
    renderCard('next');
  }

  function finish() {
    const old = saved;
    if (!old) return;
    parts.restore();
    fx.reset();
    audio.stopBoilerBurst();
    flash.style.opacity = '0';
    for (const pin of pins) pin.label.hidden = true;
    marker.hidden = true;
    Object.assign(state, old.state);
    saved = null;
    closing = pendingBlast = auto = probed = false;
    amount = shake = time = 0;
    index = -1;
    inert.forEach((node, i) => { node.inert = old.inert[i]; });
    viewport.classList.remove('bb-in-explosion');
    button.setAttribute('aria-pressed', 'false');
    camera.fov = old.fov;
    camera.updateProjectionMatrix();
    view.flyCameraTo(old.eye, old.aim, .65);
    if (old.overview) studio.enterOverview();
    applyViewModes();
    renderCard();
    if (closeFocus) button.focus({ preventScroll: true });
  }

  function close(animate = true, focus = true) {
    if (!saved) return false;
    closeFocus = focus;
    if (animate && index < 0 && amount > 0) closing = true;
    else finish();
    return true;
  }

  button.addEventListener('click', () => { if (!close()) open(); });
  panel.addEventListener('click', event => {
    const action = event.target.closest('button')?.dataset.action;
    if (action === 'close') close();
    if (action === 'next') go(index + 1);
    if (action === 'auto') { auto = !auto; renderCard('auto'); }
    if (action === 'fold') { folded = !folded; renderCard('fold'); }
  });

  function waterY() {
    return MathUtils.lerp(B.fireboxCrownY + .2, B.fireboxCrownY - .86, index > 0 ? 1 : blend(time / 2.8));
  }

  function telemetry(base) {
    if (!saved) return base;
    const step = failureSteps[index];
    Object.assign(staged, base, { speedMs: 0, speedKmh: 0, speedMph: 0, events: noEvents });
    Object.assign(stagedCab, base.cab);
    if (step) {
      staged.lessonWaterY = waterY();
      stagedCab.water = step.id === 'feed' ? .61 * (1 - blend(time / 2.8)) : 0;
      staged.boilerPressureBar = step.id === 'pressure' ? ratedPressure + 2.3 * blend(time / 2)
        : fx.clock ? MathUtils.lerp(ratedPressure, 0, blend(fx.clock / .5)) : ratedPressure;
    } else delete staged.lessonWaterY;
    staged.cab = stagedCab;
    return staged;
  }

  function primeBlast(step, station) {
    // Compilation does not exercise the shadow draw of moving instances.
    // Submit the near and wide poses to an offscreen target before ignition.
    const { eye, aim } = failureView(step, mobile());
    fx.ignite(station);
    try {
      fx.advance(.18);
      parts.damage(fx.clock, station);
      studio.drawEffectProbe();
      parts.restore(false);
      fx.advance(boilerImpact);
      parts.damage(fx.clock, station);
      studio.drawEffectProbe(eye, aim);
    } finally {
      parts.restore(false);
      fx.reset();
    }
  }

  function update(rawDt, station) {
    if (!saved) return false;
    const dt = Math.min(.25, rawDt);
    if (index < 0) {
      const previous = amount;
      amount = fraction(amount + dt * (closing ? -1.2 : .95));
      if (closing && amount === 0) { finish(); return true; }
      return previous !== amount;
    }
    const step = failureSteps[index];
    const justStarted = pendingBlast;
    if (pendingBlast) {
      if (!warmed || !view.settled) return false;
      if (!probed) {
        primeBlast(step, station);
        probed = true;
        return false;
      }
      pendingBlast = false;
      blastStation = station;
      fx.ignite(station);
      audio.playBoilerBurst();
      time = 0;
    }
    const elapsed = fx.clock;
    const scaled = dt * (step.id === 'rupture' && elapsed < .48 ? .48 : 1);
    const elapsedStep = justStarted ? Math.min(scaled, .07) : scaled;
    time += elapsedStep;
    fx.advance(elapsedStep);
    if (step.id === 'rupture' && elapsed < .30 && fx.clock >= .30) {
      const { eye, aim } = failureView(step, mobile());
      view.flyCameraTo(eye, aim, .95);
    }
    if (elapsed < boilerImpact && fx.clock >= boilerImpact) audio.playBoilerBurst(true);
    if (step.id === 'rupture' && elapsed <= canAdvanceBlast && fx.clock > canAdvanceBlast) renderCard();
    if (auto && step.seconds && time >= step.seconds && view.settled) go(index + 1);
    const impulse = fx.clock > 0 ? 1 - fraction(fx.clock / .89) : 0;
    const hit = fx.clock >= boilerImpact ? 1 - fraction((fx.clock - boilerImpact) / .64) : 0;
    shake = reduced() ? 0 : impulse ** 2 * 1.36 + hit ** 2 * .57;
    flash.style.opacity = String(reduced() ? 0 : impulse ** 4 * .77);
    return fx.clock > 0 && fx.clock < 5.2;
  }

  function project(vector, label) {
    vector.project(camera);
    const visible = vector.z >= -1 && vector.z <= 1 && Math.abs(vector.x) < .96 && Math.abs(vector.y) < .93;
    label.hidden = !visible;
    if (visible) {
      label.style.left = (50 + 50 * vector.x) + '%';
      label.style.top = (50 - 50 * vector.y) + '%';
    }
  }

  function applyFrame() {
    if (!saved) return;
    const step = failureSteps[index];
    const spread = blend(amount);
    if (!step) parts.separate(spread);
    else if (fx.clock > 0) parts.damage(fx.clock, blastStation);
    fx.showStudy(step?.id, waterY(), time);
    for (const { part, label, parent } of pins) {
      if (step || spread < .35) label.hidden = true;
      else {
        point.fromArray(part.anchor);
        for (let i = 0; i < 3; i++) point.setComponent(i,
          point.getComponent(i) + spread * (part.delta[i] + (parent?.delta[i] ?? 0)));
        project(point, label);
      }
    }
    marker.hidden = true;
    if (step?.cab) {
      const { aim } = failureView(step, mobile());
      model.cabAnchor(step.cab, new Vector3(...aim), point);
      marker.textContent = step.cab === 'water' ? 'Wasserstandsglas' : 'Kesselmanometer';
      project(point, marker);
    } else if (step?.section) {
      point.fromArray(rupture);
      if (step.id === 'plug') point.add(new Vector3(.3, .12, .23));
      if (step.id === 'feed') point.setY(waterY());
      marker.textContent = { feed: 'Wasserlinie im Mantel', crown: 'Feuerbüchsdecke', plug: 'Schmelzpfropfen' }[step.id];
      project(point, marker);
    }
    if (shake > 0) {
      eyeBeforeShake.copy(camera.position);
      camera.position.x += Math.sin(fx.clock * 43) * shake;
      camera.position.y += Math.sin(fx.clock * 61) * shake * .58;
      camera.position.z += Math.cos(fx.clock * 53) * shake * .29;
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
  }

  function finishFrame() {
    if (shake > 0) {
      camera.position.copy(eyeBeforeShake);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
  }

  return { close, goNext: () => go(index + 1), telemetry, update, applyFrame, finishFrame, restorePose: () => parts.restore(false),
    get active() { return Boolean(saved); },
    get debug() { return { index, time, amount, blast: fx?.clock ?? 0, warmed }; } };
}
