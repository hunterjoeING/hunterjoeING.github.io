import { cabLessons, cabLessonPose } from './bb-cab-tour-data.js';
import { AirBrake } from './bb-air-brake.js';

// Brake reservoirs and cab controls are already bound to the existing desk.
// Restore their values in place so those bindings survive the lesson.
export function restorePhysics(physics, snapshot) {
  const { cab, brake, supplies, ...rest } = snapshot;
  const { engine, tender, ...brakeValues } = brake;
  Object.assign(physics, rest);
  Object.assign(physics.cab, cab);
  Object.assign(physics.supplies, supplies);
  Object.assign(physics.brake, brakeValues);
  Object.assign(physics.brake.engine, engine);
  Object.assign(physics.brake.tender, tender);
}

export function createCabTour({ state, physics, crew, studio, viewport, flyCameraTo, applyViewModes, syncSlidersToUI,
  setMobileDrawer, renderCard }) {
  let saved, index = 0, trigger, playing = 0, overview;
  function refresh() {
    applyViewModes();
    syncSlidersToUI();
    crew.readouts?.();
  }
  function show(next) {
    if (!saved || next < 0 || next >= cabLessons.length) return;
    index = next;
    playing = 0;
    state.paused = true;
    state.lights = saved.view.lights;
    const lesson = cabLessons[index];
    restorePhysics(physics, {
      ...saved.physics,
      brake: new AirBrake(),
      speedMs: 0,
      throttle: lesson.id === 'reverser' ? .4 : 0,
      cutoff: lesson.id === 'reverser' ? .7 : .45,
      cab: { ...saved.physics.cab, door: false, bell: false, whistle: 0, testCock: 0, injector: false, feed: false }
    });
    state.boilerCutaway=lesson.id==='conveyor';
    state.tourFocus=state.boilerCutaway?'conveyor':null;
    crew.select(lesson.control ?? lesson.id);
    const { eye, aim } = cabLessonPose(lesson, viewport.clientWidth <= 660);
    flyCameraTo(eye, aim, .62);
    refresh();
    renderCard();
  }
  function start(from) {
    if (saved) return;
    trigger = from;
    overview = studio.overview;
    saved = {
      view: { ...state },
      physics: structuredClone(physics),
      eye: studio.camera.position.toArray(),
      aim: studio.controls.target.toArray()
    };
    crew.leave();
    setMobileDrawer(false);
    Object.assign(state, { cabTourActive: true, cabSurvey: true, crewTour: true, boilerCutaway: false,
      cylinderCutaway: false, thermoOverlay: false, xray: false, rollerStand: false, tourFocus: null });
    viewport.classList.add('bb-crew-tour', 'bb-cab-tour-active');
    show(0);
  }
  function close() {
    if (!saved) return false;
    const { view, physics: snapshot, eye, aim } = saved;
    saved = null;
    playing = 0;
    Object.assign(state, view, { cabTourActive: false });
    restorePhysics(physics, snapshot);
    crew.select(view.cabSelection ?? 'throttle', false, false);
    state.cabSelection = view.cabSelection;
    viewport.classList.toggle('bb-crew-tour', Boolean(view.crewTour));
    viewport.classList.remove('bb-cab-tour-active');
    flyCameraTo(eye, aim, .53);
    if (overview) studio.enterOverview();
    refresh();
    renderCard();
    const fallback = trigger?.id && viewport.ownerDocument.getElementById(trigger.id);
    (trigger?.isConnected ? trigger : fallback)?.focus({ preventScroll: true });
    trigger = null;
    return true;
  }
  function demo() {
    const lesson = cabLessons[index];
    if (!saved || !lesson.demo) return;
    lesson.demo(physics, state);
    crew.previewSound?.(lesson.id);
    playing = 7;
    state.paused = false;
    refresh();
  }
  function delta(wallDt) {
    if (!playing || state.paused) return 0;
    const dt = Math.min(playing, wallDt, .18);
    playing -= dt;
    if (playing === 0) {
      state.paused = true;
      syncSlidersToUI();
    }
    return dt;
  }
  return { start, close, show, demo, delta, get active() { return Boolean(saved); },
    get index() { return index; }, readout(telemetry) { return cabLessons[index].readout(physics, telemetry, state); } };
}
