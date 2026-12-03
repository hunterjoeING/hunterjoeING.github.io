import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const { Vector3 } = await import('three');
const { buildCabInstruments, instruments } = await import('../bb-cab-instruments.js');
const { cabLessons, cabLessonPose } = await import('../bb-cab-tour-data.js');
const { createCabTour } = await import('../bb-cab-tour.js');
const { BIG_BOY_PARTS, BIG_BOY_TOUR_STEPS } = await import('../bb-data.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { BIG_BOY_SPECS } = await import('../specs.js');

test('All 22 fitted cab controls have a unique lesson, explanatory copy and a viewpoint inside the cab', () => {
  const built = buildCabInstruments(materials());
  assert.equal(cabLessons.length, 23);
  assert.deepEqual(new Set(cabLessons.map(s => s.control ?? s.id)), new Set(instruments.map(([id]) => id)));
  const physics = new BigBoyPhysics();
  for (const lesson of cabLessons) {
    assert.ok(built.hasControl(lesson.control ?? lesson.id), lesson.id);
    assert.ok(lesson.title.trim() && lesson.role.trim());
    assert.ok(lesson.readout(physics, physics.step(0), { lights: false }).trim());
    for (const mobile of [false, true]) {
      const { eye, aim } = cabLessonPose(lesson, mobile);
      assert.ok([...eye, ...aim].every(Number.isFinite));
      const { cabRearX, cabFrontX } = BIG_BOY_SPECS.layout.boiler;
      if (lesson.id === 'conveyor') {
        assert.ok(aim[1] < 2 && aim[0] < cabRearX);
        assert.ok(eye[1] > aim[1] && Math.abs(eye[2]) > 1.44);
        continue;
      }
      assert.ok(eye[0] > cabRearX && eye[0] < cabFrontX && Math.abs(eye[2]) < 1.44);
      const anchor = built.anchor(lesson.id, new Vector3(...aim), new Vector3());
      assert.ok(anchor.distanceTo(new Vector3(...eye)) > .45);
    }
  }
});

test('Cab explanations fit a short reading card, with demonstrations separate from the text', () => {
  const segmenter = new Intl.Segmenter('de', { granularity: 'sentence' });
  const crew = BIG_BOY_TOUR_STEPS.find(step => step.id === 'crew');
  const part = BIG_BOY_PARTS.find(part => part.id === crew.partId);
  const descriptions = [...cabLessons, { id: crew.id, text: crew.body }, { id: part.id, text: part.summary }];
  for (const { id, text, action, demo } of descriptions) {
    const sentences = Array.from(segmenter.segment(text)).length;
    assert.ok(sentences >= 2 && sentences <= 4, `${id}: ${sentences} Sätze`);
    assert.ok(text.length <= 420, `${id}: ${text.length} Zeichen`);
    assert.equal(Boolean(action), Boolean(demo), id);
    if (action) assert.ok(!text.includes(action), id);
  }
});

test('Cab lesson demonstrations run only on demand and closing restores the cab, brakes, light, and camera', () => {
  const physics = new BigBoyPhysics(), b = physics.brake, c = physics.cab, engine = b.engine;
  physics.throttle = .52;
  b.notch = 3;
  b.advance(1.3, 10);
  const baseline = structuredClone(physics);
  const state = { lights: false, tourIndex: 9, paused: false, cabSurvey: false, rollerStand: true };
  const initialView = { ...state };
  const studio = { overview: false, camera: { position: new Vector3(3, 4, 5) },
    controls: { target: new Vector3(0, 1, 0) } };
  let framed;
  const cab = createCabTour({ state, physics, crew: { leave() {}, select() {} },
    studio, viewport: { clientWidth: 390, classList: { add() {}, remove() {}, toggle() {} } },
    flyCameraTo(eye, aim) { framed = [eye, aim]; },
    applyViewModes() {}, syncSlidersToUI() {}, setMobileDrawer() {}, renderCard() {} });

  cab.start();
  assert.ok(cab.active && state.cabTourActive);
  assert.equal(cab.delta(.1), 0);
  cab.demo();
  assert.equal(physics.throttle, .65);
  assert.equal(cab.delta(.1), .1);
  cab.show(2);
  cab.demo();
  physics.step(2);
  assert.ok(physics.brake.pipe < 5);
  cab.show(cabLessons.length - 1);
  cab.demo();
  assert.equal(state.lights, true);
  assert.ok(cab.close());
  assert.deepEqual(structuredClone(physics), baseline);
  assert.equal(physics.brake, b);
  assert.equal(physics.cab, c);
  assert.equal(physics.brake.engine, engine);
  for (const [key, value] of Object.entries(initialView)) assert.equal(state[key], value);
  assert.deepEqual(framed, [[3, 4, 5], [0, 1, 0]]);
});
