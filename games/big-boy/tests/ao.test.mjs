import './importmap.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
const T = await import('three');
const { createAO, assignLayer } = await import('../bb-ao.js');

test('Only opaque surfaces write AO depth; alpha, cut planes and additive steam retain scene depth', () => {
  for (const obj of [new T.Mesh(), new T.DirectionalLight()]) {
    assignLayer(obj);
    assert.ok(obj.layers.isEnabled(0) && obj.layers.isEnabled(1));
  }
  for (const props of [
    { transparent: true },
    { depthWrite: false },
    { blending: T.AdditiveBlending },
    { clippingPlanes: [new T.Plane()] }
  ]) {
    const mesh = new T.Mesh();
    Object.assign(mesh.material, props);
    assignLayer(mesh);
    assert.ok(mesh.layers.isEnabled(2) && !mesh.layers.isEnabled(1));
    mesh.material = new T.MeshStandardMaterial();
    assignLayer(mesh);
    assert.ok(mesh.layers.isEnabled(1) && !mesh.layers.isEnabled(2));
  }
});
test('AO levels allocate at half resolution, preserve camera layers, retain manual choice and dispose when disabled', (t) => {
  const previous = globalThis.location;
  globalThis.location = { search: '' };
  t.after(() => (previous === undefined ? delete globalThis.location : (globalThis.location = previous)));
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(),
    output = { uniforms: { antialias: { value: true } } };
  const renderer = { extensions: { has: () => true }, shadowMap: { enabled: true } };
  const composer = {
    passes: [{}, {}],
    readBuffer: { width: 720, height: 390 },
    insertPass(p, i) {
      this.passes.splice(i, 0, p);
    },
    removePass(p) {
      this.passes.splice(this.passes.indexOf(p), 1);
    },
    render() {
      assert.equal(camera.layers.mask, 2);
    }
  };
  const receiver = new T.Mesh();
  receiver.receiveShadow = true;
  scene.add(receiver);
  const pipe = createAO(renderer, scene, camera, composer, output, true);
  assert.equal(pipe.aoLevel, 0);
  for (const level of [1, 2, 3]) {
    pipe.setAoLevel(level);
    const pass = composer.passes[1];
    assert.equal(pass.width, 360);
    assert.equal(pass.normalRenderTarget.width, level === 1 ? 360 : 720);
    assert.equal(composer.passes[2].clear, false);
    pipe.render(0.01);
    assert.equal(camera.layers.mask, 1);
    pipe.setShadows(false);
    assert.equal(pipe.shadows, false);
    assert.equal(receiver.receiveShadow, false);
    assert.equal(renderer.shadowMap.needsUpdate, false);
    assert.equal(pipe.aoLevel, 0);
    assert.equal(pass.enabled, false);
    assert.equal(composer.passes[2].enabled, false);
    pipe.setAntialias(false);
    assert.equal(output.uniforms.antialias.value, false);
    pipe.setShadows(true);
    assert.equal(pipe.shadows, true);
    assert.equal(receiver.receiveShadow, true);
    assert.equal(renderer.shadowMap.needsUpdate, true);
    assert.equal(pipe.aoLevel, level);
    assert.equal(pass.enabled, true);
    assert.equal(composer.passes[1], pass);
  }
  let disposed = false;
  composer.passes[1].normalRenderTarget.addEventListener('dispose', () => (disposed = true));
  pipe.setAoLevel(0);
  assert.ok(disposed);
  assert.equal(composer.passes.length, 2);
});

test('Automatic AO uses sustained frame rate; manual, URL and hardware capability take precedence', (t) => {
  const priorLocation = globalThis.location,
    priorDocument = globalThis.document;
  globalThis.document = { hidden: false };
  globalThis.location = { search: '' };
  t.after(() => {
    if (priorLocation === undefined) delete globalThis.location;
    else globalThis.location = priorLocation;
    if (priorDocument === undefined) delete globalThis.document;
    else globalThis.document = priorDocument;
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(),
    output = { uniforms: { antialias: { value: true } } };
  const composer = { readBuffer: { width: 128, height: 72 }, insertPass() {}, removePass() {}, render() {} };
  const make = (capable) =>
    createAO({ extensions: { has: () => capable }, shadowMap: { enabled: true } }, scene, camera, composer, output, false);
  const pipe = make(true);
  for (let i = 0; i < 130; i++) pipe.render(1 / 60);
  assert.equal(pipe.aoLevel, 1);
  for (let i = 0; i < 60; i++) pipe.render(1 / 25);
  assert.equal(pipe.aoLevel, 0);
  for (let i = 0; i < 130; i++) pipe.render(1 / 60);
  assert.equal(pipe.aoLevel, 0);
  pipe.setAoLevel(3);
  assert.equal(pipe.aoLevel, 3);
  pipe.setAoLevel(0);
  globalThis.location.search = '?ao=1';
  const forced = make(true);
  forced.setAoLevel(0);
  assert.equal(forced.aoLevel, 2);
  forced.setShadows(false);
  assert.equal(forced.aoLevel, 0);
  forced.setShadows(true);
  assert.equal(forced.aoLevel, 2);
  assert.equal(make(false).aoLevel, 0);
});
