import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { BIG_BOY_PARTS, BIG_BOY_TOUR_STEPS as steps } from '../bb-data.js';
import { BigBoyPhysics } from '../bb-physics.js';
import { BIG_BOY_SPECS as specs, TENDER_SUPPLY as supply } from '../specs.js';
import { views } from '../bb-tour-views.js';
const { generatorAxis, generatorSet } = await import('../bb-generator.js');
const { materials } = await import('./model-fixture.mjs');

test('Twelve numbered stations, their detail cameras and selectable hosts exist', () => {
  assert.deepEqual(
    steps.map((s) => s.id),
    [
      'concept',
      'firebox',
      'superheater',
      'four_cylinders',
      'piston_valve',
      'walschaerts',
      'double_blastpipe',
      'quartering_beat',
      'crew',
      'automatic_brake',
      'generator',
      'tender'
    ]
  );
  const ids = new Set(BIG_BOY_PARTS.map((p) => p.id));
  for (const [i, s] of steps.entries()) {
    assert.equal(s.num, i + 1);
    for (const detail of [{}, ...(views[s.id] ?? [])]) {
      const eye = detail.eye ?? s.cameraPos,
        aim = detail.aim ?? s.cameraTarget;
      assert.ok(ids.has(detail.part ?? s.partId));
      assert.ok([...eye, ...aim].every(Number.isFinite));
      assert.ok(aim[0] >= -30 && aim[0] < 14 && aim[1] > 0 && aim[1] < 5.5 && Math.abs(aim[2]) < 2);
      assert.ok(Math.hypot(...eye.map((v, k) => v - aim[k])) > 0.42);
    }
  }
  assert.equal(steps[0].preset.routeSection, 'bend');
  assert.ok(steps[0].cameraPos[1] < steps[0].cameraTarget[1]);
  assert.equal(steps[3].preset.boilerCutaway, false);
  assert.ok(views.four_cylinders.some((v) => v.part === 'cylinders_rear'));
  assert.ok(views.tender.some((v) => v.part === 'lubricator'));
});

test('Generator is ahead of the cab on the fireman side and its cut follows simulation time', () => {
  const { root, base, update } = generatorSet(materials()),
    b = specs.layout.boiler;
  const [x, y, z] = generatorAxis;
  assert.ok(x > b.cabFrontX && x < b.fireboxFrontX && z < 0);
  assert.ok(y > b.centerY + b.fireboxWidth / 2 && y < b.stackTopY);
  const feet = base.children.filter((o) => o.geometry.type === 'BoxGeometry' && o.position.y < y - 0.14);
  assert.equal(feet.length, 4);
  for (const foot of feet) {
    const crown = b.centerY + Math.sqrt((b.fireboxWidth / 2) ** 2 - foot.position.z ** 2);
    assert.ok(
      Math.abs(foot.position.y - foot.scale.y / 2 - crown) < 0.021 &&
        Math.abs(foot.position.y + foot.scale.y / 2 - (y - 0.13)) < 0.001
    );
  }
  const [lid, rotor] = root.children;
  update(0.25, true, true);
  assert.equal(lid.visible, false);
  assert.equal(rotor.visible, true);
  const angle = rotor.rotation.z;
  assert.ok(angle > 0);
  update(0, true, true);
  update(0.25, true, false);
  assert.equal(angle, rotor.rotation.z);
  update(0.25, false, true);
  assert.ok(lid.visible && !rotor.visible);
});

test('Tender capacity, full-load rates, part load, stopped stoker and pause use the same units', () => {
  const p = new BigBoyPhysics(),
    tender = specs.layout.tender;
  assert.equal(supply.gallons, 25000);
  assert.equal(supply.shortTons, 28);
  assert.equal(supply.raisedShortTons, 32);
  assert.ok(Math.abs(tender.waterM3 - 94.6353) < 0.0001);
  assert.ok(Math.abs(tender.coalTonnes - 25.4012) < 0.0001);
  p.throttle = 1;
  p.cutoff = 0.8;
  p.speedMs = 28;
  const full = p.step(0.2);
  assert.ok(Math.abs(full.waterRate - 12500 * 0.003785411784) < 1e-8);
  assert.ok(Math.abs(full.coalRateTph - 22 * 0.90718474) < 1e-8);
  assert.ok(Math.abs(tender.waterM3 - p.supplies.waterM3 - (0.2 * full.waterRate) / 3600) < 1e-10);
  assert.ok(Math.abs(tender.coalTonnes - p.supplies.coalTonnes - (0.2 * full.coalRateTph) / 3600) < 1e-10);
  const stock = { ...p.supplies };
  p.step(0);
  assert.deepEqual(stock, p.supplies);
  p.throttle = 0;
  p.cutoff = 0;
  p.speedMs = 0;
  p.cab.stoker = false;
  const idle = p.step(1);
  assert.ok(idle.waterRate > 0 && idle.waterRate < full.waterRate / 10);
  assert.equal(idle.coalRateTph, 0);
  assert.equal(p.supplies.coalTonnes, stock.coalTonnes);
  Object.assign(p.supplies, { waterM3: 1e-6, coalTonnes: 1e-6 });
  p.cab.stoker = true;
  p.step(1);
  const empty = p.step(1);
  assert.deepEqual(p.supplies, { waterM3: 0, coalTonnes: 0 });
  assert.equal(empty.waterRate + empty.coalRateTph + empty.stokerSpeed, 0);
});

test('Coal in the trough advances one pitch per turn and the bunker cut meets its floor as it empties', async () => {
  const { Group, Matrix4 } = await import('three');
  const { screwCharge, bunkerLoad } = await import('../bb-fuel.js');
  const m = materials(),
    trough = new Group();
  const turn = screwCharge(trough, m.coal, -7.72, 7.68, 19);
  const grains = trough.children[0],
    matrix = new Matrix4();
  const grainX = () => {
    grains.getMatrixAt(0, matrix);
    return matrix.elements[12];
  };
  turn(0, true);
  const start = grainX();
  turn(2 * Math.PI, true);
  assert.ok(Math.abs(grainX() - start - 7.68 / 19) < 1e-5);
  turn(2 * Math.PI, false);
  assert.equal(grains.visible, false);

  const bunker = new Group();
  const { face, setFill } = bunkerLoad(bunker, m);
  const seam = face.geometry.attributes.position;
  const first = seam.getX(0);
  let crest = 0;
  while (crest + 1 < seam.count && seam.getX(crest + 1) === first) crest++;
  const full = seam.getY(crest),
    floor = seam.getY(0);
  assert.ok(full > floor);
  setFill(0.5);
  assert.ok(Math.abs(seam.getY(crest) - (full + floor) / 2) < 1e-5);
  setFill(0);
  assert.equal(seam.getY(crest), floor);
});

test('Tour flights, temporary lamp power and the timed move from pivot to overview', async () => {
  const { bindTour } = await import('../bb-tour.js');
  const controls = new Map(),
    calls = [];
  function element(id) {
    if (!controls.has(id))
      controls.set(id, {
        classList: { toggle() {}, add() {}, remove() {} },
        addEventListener() {},
        querySelector: (key) => element(key),
        querySelectorAll: () => []
      });
    return controls.get(id);
  }
  const doc = globalThis.document;
  try {
    globalThis.document = { getElementById: element };
    const physics = new BigBoyPhysics(),
      state = { lights: false };
    const viewport = { clientWidth: 390, clientHeight: 760, classList: element('viewport').classList };
    const overview = [17, 8, 35];
    const tour = bindTour({
      state,
      physics,
      studio: { defaultPosition: { toArray: () => overview }, defaultTarget: { toArray: () => [0, 2, 0] } },
      journey: { visitCurve() {} },
      viewport,
      crew: { leave() {}, select() {} },
      flyCameraTo: (eye) => calls.push(eye),
      applyViewModes() {},
      syncSlidersToUI() {},
      selectPart() {},
      setMobileDrawer() {}
    });
    tour.goTourStep(0);
    assert.deepEqual(calls.at(-1), steps[0].cameraPos);
    tour.advance(0);
    tour.advance(8);
    assert.equal(state.tourFocus, 'hinge');
    tour.advance(1.01);
    assert.deepEqual(calls.at(-1), overview);
    for (const before of [false, true]) {
      state.lights = before;
      tour.goTourStep(10);
      assert.ok(state.generatorLighting && state.lights);
      tour.goTourStep(11);
      assert.equal(state.lights, before);
      tour.goTourStep(10);
      tour.closeTour();
      assert.equal(state.lights, before);
      assert.equal(state.generatorLighting, false);
      assert.equal(state.tourFocus, null);
    }
  } finally {
    if (doc === undefined) delete globalThis.document;
    else globalThis.document = doc;
  }
});

test('Moving oil, feedwater, current and exhaust overlays use two bounded draws with finite coordinates', async () => {
  const { Scene } = await import('three'),
    { buildBigBoy } = await import('../bb-model.js'),
    { createJourney } = await import('../bb-route.js');
  const model = buildBigBoy(new Scene(), materials()),
    journey = createJourney(),
    physics = new BigBoyPhysics();
  journey.visitCurve();
  const pose = journey.advance(0, 0),
    layer = model.root.getObjectByName('tour-flow');
  for (const mode of ['joint-cylinders', 'superheat', 'generator', 'tender', 'exhaust', 'oil', 'sand', null]) {
    const state = { tourFocus: mode, lights: mode === 'generator', boilerCutaway: mode === 'tender' };
    model.applyModes(state);
    model.update(0.05, 1, physics.step(0.05), pose, state);
    assert.equal(layer.visible, mode !== null);
    if (!mode) continue;
    const [lines, dots] = layer.children;
    assert.equal(layer.children.length, 2);
    const geom = lines.geometry,
      n = geom.instanceCount;
    assert.ok(n > 0 && n <= geom.attributes.start.count, mode + ' strokes');
    for (const key of ['start', 'end', 'tint'])
      assert.ok(geom.attributes[key].array.subarray(0, 3 * n).every(Number.isFinite));
    const cloud = dots.geometry,
      used = cloud.drawRange.count;
    assert.ok(used > 0 && used <= cloud.attributes.position.count, mode + ' particles');
    assert.ok(cloud.attributes.position.array.subarray(0, 3 * used).every(Number.isFinite));
  }
});
