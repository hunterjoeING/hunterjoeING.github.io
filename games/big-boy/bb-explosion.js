import { MathUtils, Vector3 } from 'three';
import { createBlastEffects } from './bb-blast-effects.js';
import { createWreck } from './bb-wreck.js';
import { wreckSite } from './bb-wreck-site.js';
import { boilerImpact, looseWheelPose, rollout } from './bb-blast-motion.js';
import { blastClockAt, duration, failureSteps, failureView, ignition, accidentHistory, prevention, ratedPressure, stepAt } from './bb-explosion-data.js';
import { BIG_BOY_SPECS } from './specs.js';
import { crownHeight, innerWidth, serviceLevel } from './bb-crown.js';
import { filmCamera } from './bb-film-camera.js';
import { filmPiano } from './bb-film-piano.js';
import { TOWN } from './bb-route.js';

const clamp = (x) => MathUtils.clamp(x, 0, 1);
const warmFailure = () => {}; // Offscreen render also compiles synchronously.
export function bindExplosion({
  viewport,
  studio,
  model,
  state,
  view,
  audio,
  journey,
  prepareFrame,
  applyViewModes,
  setMobileDrawer
}) {
  const { camera, controls, scene } = studio,
    doc = viewport.ownerDocument;
  const byId = (id) => doc.getElementById(id);
  const button = byId('bb-btn-explosion'),
    panel = byId('bb-explosion-card'),
    flash = byId('bb-explosion-flash');
  const inert = [byId('bb-side-panel'), byId('bb-btn-tour'), byId('bb-mobile-panel-toggle')];
  const mobile = () => viewport.clientWidth <= 660;
  const site = wreckSite(model.wreckSite, studio.terrain),
    wreck = createWreck(model,site.height);
  const eyeBeforeShake = new Vector3(),
    staged = {},
    cab = {},
    events = {};
  let saved,
    fx,
    clock = 0,
    step,
    ready = false,
    warming,
    queuedSeek,
    warmProfile,
    firstFrame = true,
    held = false,
    shake = 0,
    stopAlarm;
  const gesture=filmCamera(studio.renderer.domElement,camera,controls), piano=filmPiano(audio);
  let frameDt=0;
  const at = TOWN;
  const phases = { front: 0, rear: 0 };
  function showCard(focus = false) {
    panel.hidden = !saved;
    if (!saved) return;
    const final = step.id === 'after';
    panel.classList.toggle('is-final', final);
    const previous = panel.contains(doc.activeElement) ? doc.activeElement.dataset.action : null;
    panel.innerHTML =
      '<div class="bb-film-caption" aria-live="polite"><small>' +
      (ready ? step.kicker : 'Film wird vorbereitet …') +
      '</small><h3>' +
      step.title +
      '</h3>' +
      (final ? '<p>Kamera frei · Was in echt geholfen hätte</p><ul>' + prevention.map((t) => '<li>' + t + '</li>').join('') + '</ul><details class="bb-history"><summary>' + accidentHistory[0] + '</summary>' + accidentHistory.slice(1).map(text => '<p>' + text + '</p>').join('') + '</details>' : '<p>' + step.body + '</p>') +
      '</div><div class="bb-film-actions">' +
      (final
        ? '<button type="button" data-action="close">Lok wiederherstellen</button><button type="button" data-action="repeat">Nochmal</button>'
        : '<button type="button" data-action="skip">Zum Ende springen</button><button type="button" data-action="close">Abbrechen</button>') +
      '</div>';
    if (focus || previous)
      (panel.querySelector('[data-action="' + previous + '"]') ?? panel.querySelector('button')).focus({
        preventScroll: true
      });
  }
  function select(next, snap = false) {
    const changed = step !== next;
    controls.enabled=next.id==='after';
    gesture.set(!controls.enabled);
    step = next;
    Object.assign(state, {
      boilerCutaway: !!step.section,
      cylinderCutaway: false,
      xray: false,
      thermoOverlay: false,
      lights: step.at >= ignition,
      rollerStand: false,
      showLabels: false,
      cabNear: false,
      cabVisible: false,
      cabInterior: !!step.cab,
      explosionCab: step.cab ?? null,
      tourFocus: step.id === 'valves' ? 'safety' : step.id === 'plug' ? 'plug-film' : null,
      explosionWreck: step.at >= ignition
    });
    applyViewModes();
    camera.fov = step.cab ? (mobile() ? 61 : 41) : mobile() ? 52 : step.id === 'plug' ? 47 : 40;
    camera.updateProjectionMatrix();
    const { eye, aim } = failureView(step, mobile());
    const cut = snap || state.reduceBlast || step.id === 'rupture' || step.id === 'plug' || step.cab;
    view.flyCameraTo(eye, aim, cut ? 0.001 : 1.04);
    if (changed) showCard();
  }
  function unwind() {
    piano.stop();audio.plugJet?.();gesture.set(false);
    wreck.restore();
    site.reset();
    fx.reset();
    stopAlarm?.();
    stopAlarm = null;
    audio.stopBoilerBurst();
    shake = 0;
    flash.style.opacity = '0';
    state.blastTime = -1;
  }
  function restart() {
    unwind();
    clock = 0;
    held = false;
    step = null;
    firstFrame = true;
    // A replay starts at the established firebox shot. Panning back from the
    // wreck would show the analytical cut from an unprepared exterior angle.
    select(stepAt(0), ready);
  }
  async function warm() {
    if (ready || warming) return warming;
    const requestedProfile = warmProfile;
    warming = (async () => {
      await studio.warmEffects(fx.root).catch(warmFailure);
      if (!saved) return;
      // Prime the actual exterior, cutaway/bloom, warning and shadow variants
      // at a small offscreen size, including airborne and settled damage.
      const was = step,
        art = journey.advance(0, 0, true);
      try {
        studio.preflight(() => {
          for (const s of failureSteps) {
            select(s, true);
            clock = s.at + (s.id==='plug'?1.1:0.4);
            state.warningClock = clock;
            prepareFrame(telemetry, art);
            if (s.at >= ignition) {
              site.apply();
              wreck.prepare(fx.root);
              fx.ignite(at, phases);
              fx.advance(s.at === ignition ? 0.42 : 4);
              wreck.damage(fx.clock, at);
            }
            const { eye, aim } = failureView(s, mobile());
            camera.position.fromArray(eye);
            controls.target.fromArray(aim);
            camera.lookAt(controls.target);
            camera.updateMatrixWorld();
            studio.render(state, true, 0, art, model.river);
            // The travelling shot crosses the yard broadside between impact and
            // tender. Its buildings and glass can be outside both endpoint frusta.
            if(s.id==='tender' || s.id==='running'){
              const previous=failureView(failureSteps[failureSteps.indexOf(s)-1],mobile());
              for(const fraction of [.08,.40,.73]){
                camera.position.fromArray(previous.eye).lerp(new Vector3(...eye),fraction);
                controls.target.fromArray(previous.aim).lerp(new Vector3(...aim),fraction);
                camera.lookAt(controls.target);camera.updateMatrixWorld();
                studio.render(state,true,0,art,model.river);
              }
            }
            wreck.restore();
            fx.reset();
          }
        });
      } finally {
        site.reset();
        clock = 0;
        select(was, true);
      }
      await studio.waitForEffects();
      if (requestedProfile !== warmProfile) return;
      ready = true;
      if (saved) {
        firstFrame = true;
        if (queuedSeek) {
          const { time, freeze } = queuedSeek;
          queuedSeek = null;
          seek(time, freeze);
        }
        showCard();
      }
    })().finally(() => {
      warming = null;
      if (saved && requestedProfile !== warmProfile) warm();
    });
    return warming;
  }
  function open() {
    if (saved) return;
    const graphics = studio.graphics;
    const profile = [graphics.bufferStatus().mode, graphics.aoLevel, graphics.shadows, mobile()].join('/');
    if (profile !== warmProfile) {
      warmProfile = profile;
      ready = false;
    }
    saved = {
      state: { ...state },
      station: journey.distance,
      eye: camera.position.toArray(),
      aim: controls.target.toArray(),
      fov: camera.fov,
      overview: studio.overview,
      enabled: controls.enabled,
      drawer: inert[0].classList.contains('is-open'),
      inert: inert.map((n) => n.inert)
    };
    setMobileDrawer(false);
    inert.forEach((n) => {
      n.inert = true;
    });
    controls.enabled = false;
    state.explosionMode = state.paused = true;
    state.reduceBlast = doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
    journey.setStation(at);
    button.setAttribute('aria-pressed', 'true');
    viewport.classList.add('bb-in-explosion');
    fx ??= createBlastEffects(scene, model.effectMaterials, undefined, site.height);
    restart();
    showCard(true);
    warm();
  }
  function close(_animate = false, focus = true) {
    if (!saved) return false;
    const old = saved;
    unwind();
    saved = null;
    queuedSeek = null;
    held = false;
    step = null;
    clock = 0;
    for (const key of Object.keys(state)) if (!(key in old.state)) delete state[key];
    Object.assign(state, old.state);
    journey.setStation(old.station);
    camera.fov = old.fov;
    camera.updateProjectionMatrix();
    controls.enabled = old.enabled;
    view.flyCameraTo(old.eye, old.aim, 0.001);
    camera.position.fromArray(old.eye);
    controls.target.fromArray(old.aim);
    camera.lookAt(controls.target);
    camera.updateMatrixWorld();
    if (old.overview) studio.enterOverview();
    inert.forEach((n, i) => {
      n.inert = old.inert[i];
    });
    setMobileDrawer(old.drawer);
    viewport.classList.remove('bb-in-explosion');
    button.setAttribute('aria-pressed', 'false');
    applyViewModes();
    showCard();
    if (focus) button.focus({ preventScroll: true });
    return true;
  }
  const waterY = () => serviceLevel - 1.30 * clamp(clock / 11);
  function telemetry(base) {
    phases.front = base.frontCrankAngle;
    phases.rear = base.rearCrankAngle;
    if (!saved) return base;
    Object.assign(staged, base, { lessonWaterY: waterY(), lessonTime: clock, speedMs: 0, speedKmh: 0, speedMph: 0, events });
    const pressure = ratedPressure + (clock >= 19 ? 2.45 + 0.5 * Math.sin(clock * 31) : 0);
    staged.boilerPressureBar = pressure * (1 - clamp((clock - ignition) / 0.55));
    Object.assign(cab, base.cab, { water: step.id === 'glass' ? 0.53 : 0.66 * (1 - clamp(clock / 10)) });
    staged.cab = cab;
    staged.tenderSpeed = saved.state.rollerStand ? 0 : base.speedMs;
    const travel = rollout(fx.clock, 3.8, 8.4) / BIG_BOY_SPECS.wheels.driverRadius;
    staged.frontCrankAngle = base.frontCrankAngle + travel;
    staged.rearCrankAngle = base.rearCrankAngle + travel;
    return staged;
  }
  function advanceTo(t, silent = false) {
    const old = clock;
    clock = t;
    state.warningClock = clock;
    const next = stepAt(clock);
    if (next !== step) select(next, silent);
    if(old<16.75 && clock>=16.75 && !silent)audio.soundPlugJet();
    if (old < 22 && clock >= 22 && !silent && audio.enabled) stopAlarm = audio.valveAlarm();
    if (old < ignition && clock >= ignition) {
      fx.ignite(at, phases);
      site.apply();
      if (!silent) audio.playBoilerBurst();
    }
    const before = fx.clock;
    const delta = blastClockAt(clock) - blastClockAt(old);
    if (clock >= ignition)
      for (let d = delta; d > 1e-7; ) {
        const h = Math.min(d, 0.1);
        fx.advance(h);
        d -= h;
      }
    if (!silent && before < boilerImpact && fx.clock >= boilerImpact) audio.playBoilerBurst(true);
    if (clock >= ignition) site.advance(fx.clock);
    state.blastTime = clock >= ignition ? fx.clock : -1;
    const hit = fx.clock >= boilerImpact ? 1 - clamp((fx.clock - boilerImpact) / 0.67) : 0;
    const wave = clock >= ignition ? 1 - clamp(fx.clock / 0.86) : 0;
    shake = state.reduceBlast ? 0 : wave ** 2 * 0.78 + hit ** 2 * 0.64;
    flash.style.opacity = String(state.reduceBlast ? 0 : wave ** 4 * 0.46);
  }
  function seek(t, freeze = false) {
    if (!saved || !Number.isFinite(t)) return;
    if (!ready) {
      queuedSeek = { time: t, freeze };
      return;
    }
    wreck.restore();
    if (t < clock) restart();
    advanceTo(MathUtils.clamp(t, 0, duration), true);
    select(step, true);
    held = freeze;
  }
  function update(dt) {
    if (!saved) return false;
    frameDt=Math.min(.25,dt);
    if (ready && !held) {
      if (firstFrame) firstFrame = false;
      else advanceTo(clock + dt);
    }
    if(!audio.enabled && stopAlarm){stopAlarm();stopAlarm=null;}
    if(ready && !held)piano.tick(clock);
    return clock >= ignition && fx.clock < 15;
  }
  function keepInsideFirebox(eye) {
    // At arm's length the ordinary pan limits can cross the cut edge. Keep
    // the lens inside the open rear bay and below the curved steel ceiling.
    eye.x = Math.max(BIG_BOY_SPECS.layout.boiler.fireboxRearX + .17, eye.x);
    eye.z = MathUtils.clamp(eye.z, .08, innerWidth - .14);
    eye.y = MathUtils.clamp(eye.y, 2.64, crownHeight(eye.z) - .18);
  }
  function applyFrame() {
    if (!saved) return;
    if (clock >= ignition) {
      wreck.damage(fx.clock, at);
      fx.alignRim(wreck.vesselCorrection);
    }
    if (step.id === 'rupture') {
      const u = clamp((fx.clock - 0.42) / 2),
        ease = u * u * (3 - 2 * u);
      const widen = mobile() ? 1.48 : 1;
      controls.target.set(-3 + 18 * ease, 4 + 1.6 * ease, 1 + 8 * ease);
      camera.position.set(7 + 15 * ease, 9 + 4.4 * ease, -(35 + 13 * ease) * widen);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
    if (step.id === 'plug' && clock>17.15) {
      // Draw back between the arch tubes to follow the jet down to the firebed.
      const k=MathUtils.smoothstep(clock,17.15,18.42);
      const {eye,aim}=failureView(step,mobile());
      camera.position.set(eye[0]-.12*k,eye[1]-.10*k,eye[2]+.10*k);
      controls.target.set(aim[0],aim[1]-.20*k,aim[2]);
      camera.lookAt(controls.target);camera.updateMatrixWorld();
    }
    if (step.id === 'wheel') {
      const w = looseWheelPose(fx.clock, at);
      controls.target.set(w.x, w.y + 0.32, w.z);
      camera.position.set(w.x + 2.9, w.y + 2.4, w.z - (mobile() ? 6.8 : 5.8));
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
    gesture.apply(frameDt, step.id === 'plug' ? keepInsideFirebox : undefined);
    if (shake) {
      eyeBeforeShake.copy(camera.position);
      camera.position.x += Math.sin(fx.clock * 43) * shake;
      camera.position.y += Math.sin(fx.clock * 61) * shake * 0.54;
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
  }
  function finishFrame() {
    if (saved && shake) {
      camera.position.copy(eyeBeforeShake);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
    gesture.finish();
  }
  panel.addEventListener('click', (e) => {
    switch (e.target.closest('button')?.dataset.action) {
      case 'close':
        close();
        break;
      case 'skip':
        seek(duration);
        showCard(true);
        break;
      case 'repeat':
        restart();
        showCard(true);
        break;
    }
  });
  button.addEventListener('click', () => {
    if (!close()) open();
  });
  return {
    close,
    seek,
    telemetry,
    update,
    applyFrame,
    finishFrame,
    restorePose: () => wreck.restore(false),
    get active() {
      return !!saved;
    },
    get debug() {
      return { id: step?.id, index: failureSteps.indexOf(step), time: clock, freeCamera:controls.enabled, gesture:gesture.offset, blast: fx?.clock ?? 0, warmed: ready };
    }
  };
}
