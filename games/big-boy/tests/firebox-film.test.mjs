import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const T = await import('three');
const { buildFirebox } = await import('../bb-firebox.js');
const { buildBoilerAndSuperstructure } = await import('../bb-model-boiler.js');
const { crownHeight, innerWidth, archWidth, plugX, plugZ, serviceLevel } = await import('../bb-crown.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { solveArticulation } = await import('../bb-kinematics.js');
const { filmCamera, filmLimits } = await import('../bb-film-camera.js');
const { filmPiano } = await import('../bb-film-piano.js');

test('All masonry vertices clear the crown and side sheets; the water jacket drains to the side legs', () => {
  const hearth = buildFirebox(materials());
  let checked = 0;
  for (const g of [hearth.near, hearth.ring])
    g.traverse((n) => {
      if (!n.isMesh || !n.material.map) return;
      const pos = n.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const z = pos.getZ(i);
        assert.ok(Math.abs(z) < innerWidth && pos.getY(i) < crownHeight(z) - 0.025);
        checked++;
      }
    });
  assert.ok(checked > 1000);
  assert.ok(innerWidth - archWidth > 0.05);
  const c = hearth.crown,
    water = c.root.getObjectByName('firebox-water');
  const heights = () => {
    const g = water.geometry,
      pos = g.attributes.position;
    return Array.from(new Set(g.index.array.slice(0, g.drawRange.count)), (i) => [pos.getZ(i), pos.getY(i)]);
  };
  const full = heights();
  assert.ok(full.some(([z, y]) => Math.abs(z) < 0.001 && Math.abs(y - serviceLevel) < 0.001));
  for (const [z, y] of full) if (Math.abs(z) < innerWidth - 0.001) assert.ok(y >= crownHeight(z) + 0.037);
  assert.equal(c.metal.emissiveIntensity, 0);
  c.update(serviceLevel, 17.4);
  assert.ok(!c.drop.visible && !c.steam.visible && c.metal.emissiveIntensity === 0);
  c.update(3.08, 17.4);
  assert.ok(heights().every(([z, y]) => Math.abs(z) >= innerWidth - 0.001 && y <= 3.081));
  assert.ok(c.drop.visible && c.steam.visible && c.metal.emissiveIntensity > 0);
  c.update(serviceLevel);
  assert.deepEqual(heights(), full);
  assert.equal(c.core.scale.y, 0.18);
  assert.ok(!c.drop.visible && !c.steam.visible);
  assert.equal(c.metal.emissiveIntensity, 0);
});

test('Section, X-ray, open firing door and film share the same seated bronze plug', () => {
  const boiler = buildBoilerAndSuperstructure(materials()),
    plug = boiler.root.getObjectByName('fusible-plug');
  assert.ok(plug);
  const origin = plug.getWorldPosition(new T.Vector3()),
    pose = solveArticulation(0);
  assert.ok(origin.distanceTo(new T.Vector3(plugX, crownHeight(plugZ), plugZ)) < 0.001);
  const t = new BigBoyPhysics().step(0.016);
  for (const [cut, xray, door, movie] of [
    [true, false, false, false],
    [false, true, false, false],
    [false, false, true, false],
    [true, false, false, true]
  ]) {
    boiler.setBoilerCutaway(cut);
    boiler.setXRay(xray);
    boiler.update(0, 0, { ...t, cab: { ...t.cab, door }, lessonTime: movie ? 17.1 : undefined }, pose, false, door);
    for (let ancestor = plug; ancestor; ancestor = ancestor.parent) assert.ok(ancestor.visible);
    assert.ok(plug.getWorldPosition(new T.Vector3()).equals(origin));
  }
});

test('The plug discharges between the arch tubes into the unobstructed fire space', () => {
  const hearth = buildFirebox(materials());
  hearth.crown.update(3.08, 17.4);
  hearth.root.updateMatrixWorld(true);
  const from = new T.Vector3(plugX, crownHeight(plugZ) - 0.095, plugZ);
  const ray = new T.Raycaster(from, new T.Vector3(0, -1, 0), 0, 1.08);
  const tubes = [];
  hearth.root.traverse((o) => {
    if (o.material?.name === 'arch-tube') tubes.push(o);
  });
  assert.ok(tubes.length >= 3);
  assert.equal(ray.intersectObjects(tubes, false).length, 0);
  const along = new T.Vector3(),
    mat = new T.Matrix4(),
    bounds = new T.Box3();
  for (let i = 0; i < hearth.crown.steam.count; i++) {
    hearth.crown.steam.getMatrixAt(i, mat);
    along.setFromMatrixPosition(mat).add(hearth.crown.plug.position);
    bounds.expandByPoint(along);
  }
  assert.ok(bounds.min.y < 3.0 && bounds.max.y > 3.7);
});
test('Leaving the film restores water geometry even behind the closed exterior', () => {
  const boiler = buildBoilerAndSuperstructure(materials()),
    pose = solveArticulation(0);
  const t = new BigBoyPhysics().step(0.016),
    water = boiler.root.getObjectByName('firebox-water').geometry;
  const frame = (overrides = {}) => boiler.update(0, 0, { ...t, ...overrides }, pose, false);
  boiler.setBoilerCutaway(true);
  frame();
  const top = boiler.waterMesh.position.y,
    surface = water.attributes.position.array.slice(),
    full = water.drawRange.count;
  frame({ lessonTime: 17.2, lessonWaterY: 3.08 });
  assert.ok(water.drawRange.count < full);
  boiler.setBoilerCutaway(false);
  frame({ lessonTime: 19, lessonWaterY: 3.08 });
  frame({ lessonTime: 51, lessonWaterY: 3.08 });
  frame();
  assert.equal(boiler.waterMesh.position.y, top);
  assert.equal(water.drawRange.count, full);
  assert.deepEqual(water.attributes.position.array, surface);
});

test('Touch, drag and wheel offsets stay bounded and leave the scripted eye and aim intact', () => {
  const handlers = new Map(),
    canvas = {
      clientWidth: 390,
      clientHeight: 844,
      addEventListener: (k, fn) => handlers.set(k, fn),
      setPointerCapture() {}
    };
  const camera = new T.PerspectiveCamera(),
    controls = { target: new T.Vector3(-3, 4, 0) };
  camera.position.set(1, 6, 9);
  camera.lookAt(controls.target);
  camera.updateMatrixWorld();
  const original = camera.position.clone(),
    aim = controls.target.clone(),
    rail = filmCamera(canvas, camera, controls);
  const send = (kind, id, x, y, extra = {}) => handlers.get(kind)({ pointerId: id, clientX: x, clientY: y, ...extra });
  rail.set(true);
  send('pointerdown', 1, 20, 20);
  send('pointermove', 1, 7000, -3000);
  send('pointerdown', 2, 45, 20);
  send('pointermove', 2, -8000, 4000);
  send('wheel', 0, 0, 0, { deltaY: -30000, preventDefault() {} });
  assert.equal(Math.abs(rail.offset.yaw), filmLimits.yaw);
  assert.equal(Math.abs(rail.offset.pitch), filmLimits.pitch);
  assert.equal(Math.abs(rail.offset.panX), filmLimits.pan);
  assert.equal(Math.abs(rail.offset.logZoom), filmLimits.logZoom);
  rail.apply(1 / 60);
  assert.ok(!camera.position.equals(original));
  rail.finish();
  assert.ok(camera.position.equals(original) && controls.target.equals(aim));
  send('pointerup', 1);
  send('pointercancel', 2);
  for (let i = 0; i < 100; i++) {
    rail.apply(0.05);
    rail.finish();
  }
  assert.ok(Math.abs(rail.offset.yaw) < 0.001);
  rail.set(false);
  send('wheel', 0, 0, 0, { deltaY: 12000 });
  assert.equal(rail.offset.logZoom, 0);
});

test('The original piano releases all voices at rupture, mute and reset, including the looping coda', () => {
  const live = new Set();
  const gain = () => ({ value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const audio = {
    enabled: true,
    masterGain: {},
    ctx: {
      currentTime: 0,
      createPeriodicWave: () => ({}),
      createGain: () => ({ gain: gain(), connect() {}, disconnect() {} }),
      createOscillator: () => ({
        frequency: gain(),
        detune: gain(),
        connect() {},
        disconnect() {
          live.delete(this);
        },
        setPeriodicWave() {},
        start() {
          live.add(this);
        },
        stop() {}
      })
    }
  };
  const piano = filmPiano(audio);
  piano.tick(0);
  assert.equal(live.size, 6);
  piano.tick(25);
  assert.equal(live.size, 0);
  piano.tick(51);
  assert.equal(live.size, 2);
  audio.enabled = false;
  piano.tick(52);
  assert.equal(live.size, 0);
  audio.enabled = true;
  piano.tick(72);
  assert.equal(live.size, 2);
  piano.stop();
  assert.equal(live.size, 0);
});

test('City fires use the surveyed roofs, share the density texture and reuse their pool on replay', async () => {
  const { burningWreck } = await import('../bb-wreck-fire.js');
  const { volumeFire } = await import('../bb-volume-fire.js');
  const m = materials(),
    scene = new T.Group(),
    wreck = burningWreck(scene, true, m);
  const fire = wreck.root.children.find((o) => o.material?.uniforms?.field);
  const hearth = volumeFire(1, true, true),
    original = fire.instanceMatrix.array.slice();
  const plume = wreck.root.children.find(o => o.renderOrder === 7 && o.material?.uniforms?.sceneDepth);
  assert.ok(plume?.geometry.type === 'BoxGeometry');
  assert.equal(plume.material.uniforms.field.value,fire.material.uniforms.field.value);
  assert.ok(fire.material.uniforms.field.value.isData3DTexture);
  assert.equal(hearth.material.uniforms.field.value, fire.material.uniforms.field.value);
  const { buildTown } = await import('../bb-town.js');
  const town = buildTown(true);
  town.root.position.set(6, -0.58, -8);
  town.root.rotation.y = 0.27;
  const roofs = town.fireSeats.map((seat) => town.root.localToWorld(seat.clone()));
  assert.equal(roofs.length, 3);
  const stone = { position: new T.Vector3(), resting: true },
    phases = { front: 0, rear: 0 };
  const matrix = new T.Matrix4(),
    position = new T.Vector3(),
    count = wreck.root.children.length;
  for (let replay = 0; replay < 3; replay++) {
    wreck.update(0.45, 1224, phases, [stone], roofs);
    assert.equal(fire.count, 4);
    wreck.update(14, 1224, phases, [stone], roofs);
    for (const roof of roofs) {
      const onRoof = Array.from({ length: fire.count }, (_, i) => {
        fire.getMatrixAt(i, matrix);
        position.setFromMatrixPosition(matrix);
        return (
          Math.hypot(position.x - roof.x, position.z - roof.z) < 1.9 &&
          position.y - matrix.elements[5] / 2 < roof.y &&
          position.y + matrix.elements[5] / 2 > roof.y
        );
      });
      assert.ok(onRoof.some(Boolean));
    }
    wreck.reset();
    assert.equal(wreck.root.visible, false);
    assert.equal(wreck.root.children.length, count);
    assert.deepEqual(fire.instanceMatrix.array, original);
  }
});

test('A transverse water leg retains the grate-to-free-surface section and clears the internal camera', () => {
  const c = buildFirebox(materials()).crown;
  const retained = c.root.getObjectByName('transverse-water-leg');
  c.setSection(true);
  assert.ok(retained.visible && !c.near.visible);
  const surface = retained.getObjectByName('firebox-water').geometry;
  const pos = surface.attributes.position;
  const visible = Array.from(surface.index.array.subarray(0,surface.drawRange.count), i => pos.getY(i));
  assert.ok(Math.max(...visible) - crownHeight(0) > .40);
  assert.ok(Math.min(...visible) < 2.0);
  c.setSection(true, true);
  assert.ok(!retained.visible);
  assert.ok(c.root.children.some(o => o.isMesh && o.material === c.metal));
  c.setSection(false);
  assert.ok(c.near.visible && !retained.visible);
  assert.ok(!c.root.children.some(o => o.isMesh));
});

test('Conveyor inspection isolates tagged welded triangles and restores the original batch on exit', async () => {
  const {markConveyor, conveyorInspection, conveyorLayer} = await import('../bb-stoker-view.js');
  const {box, weld} = await import('../bb-geometry.js');
  const root = new T.Group(), mat = materials().castSteel;
  markConveyor(box(root,mat,0,1.59,0,1,.4,.4));
  box(root,mat,0,2.1,0,1,.07,2.1);
  weld(root);
  const object = root.children.find(o => o.isMesh), original = object.geometry;
  const view = conveyorInspection(root);
  view(true);
  assert.ok(object.layers.isEnabled(conveyorLayer));
  assert.equal(object.geometry.index.count, original.index.count / 2);
  assert.equal(object.geometry.attributes.position, original.attributes.position);
  view(false);
  assert.equal(object.geometry, original);
  assert.ok(!object.layers.isEnabled(conveyorLayer));
});

test('Visible fire volumes share a separate opaque depth copy per frame and follow the render resolution', async () => {
  const {bindFireDepth} = await import('../bb-fire-depth.js');
  const source = new T.WebGLRenderTarget(60,40);
  const copies = [], binds = [];
  const gl = {FRAMEBUFFER:1, DRAW_FRAMEBUFFER:2, READ_FRAMEBUFFER:3, DEPTH_BUFFER_BIT:4, NEAREST:8,
    getParameter() { return 7; },
    blitFramebuffer(...args) { copies.push(args); }, bindFramebuffer(...args) { binds.push(args); }};
  const renderer = {getRenderTarget:() => source, getContext:() => gl, info:{render:{frame:5}},
    domElement:{addEventListener() {}}, initRenderTarget() {}, state:{bindFramebuffer() {}},
    properties:{get:target => target === source ? {__webglMultisampledFramebuffer:14} : {__webglFramebuffer:9}}};
  const camera = new T.PerspectiveCamera(40,1,.12,480);
  const material = {uniforms:{sceneDepth:{value:null},clipRange:{value:new T.Vector2()}}};
  const capture = () => bindFireDepth(renderer,null,camera,null,material);
  capture();
  const depth = material.uniforms.sceneDepth.value;
  assert.ok(depth.isDepthTexture);
  assert.deepEqual(binds, [[3,14],[2,9],[2,14],[3,7]]);
  assert.deepEqual(material.uniforms.clipRange.value.toArray(),[.12,480]);
  capture();
  assert.equal(copies.length,1);
  source.setSize(96,64);
  renderer.info.render.frame++;
  capture();
  assert.equal(copies.length,2);
  assert.deepEqual(copies[1],[0,0,96,64,0,0,96,64,4,8]);
  assert.equal(material.uniforms.sceneDepth.value,depth);
});

test('Plug shot looks out from below the intact crown; the desktop conveyor clears the reading card', async () => {
  const {failureSteps, failureView} = await import('../bb-explosion-data.js');
  const {cabLessons, cabLessonPose} = await import('../bb-cab-tour-data.js');
  const plug = failureSteps.find(s => s.id === 'plug');
  for (const mobile of [false,true]) {
    const {eye} = failureView(plug,mobile);
    assert.ok(eye[2] > 0 && eye[2] < innerWidth - .14);
    assert.ok(eye[1] < crownHeight(eye[2]) - .18);
    assert.ok(Math.hypot(eye[0]-plugX, eye[2]-plugZ) > 1.4);
  }
  const {eye,aim} = cabLessonPose(cabLessons.find(s => s.id === 'conveyor'),false);
  const c = new T.PerspectiveCamera(40,1280/745,.12,480);
  c.position.fromArray(eye); c.lookAt(new T.Vector3(...aim));
  c.setViewOffset(1280,745,0,Math.round(745*.07),1280,745);
  c.updateMatrixWorld();
  for (const at of [[-21.27,1.59,-.32],[-13.35,1.59,-.32],[-10.35,2.50,.39]]) {
    const p = new T.Vector3(...at).project(c);
    assert.ok(Math.abs(p.x)<.95 && Math.abs(p.y)<.8);
    assert.ok(p.x>-.28 || p.y>-.025);
  }
});
