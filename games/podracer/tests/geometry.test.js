import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { JUMP, LENGTH, racingLine } from '../pod-course.js?v=0.2.0';
const page = new URL('../index.html', import.meta.url);
const { imports } = JSON.parse(readFileSync(page, 'utf8').match(/<script type="importmap">([\s\S]+?)<\/script>/)[1]);
registerHooks({ resolve(id, context, next) {
    const path = imports[id] || (id.startsWith('three/addons/') && imports['three/addons/'] + id.slice('three/addons/'.length));
    return path ? { url: new URL(path, page).href, shortCircuit: true } : next(id, context);
  } });
const THREE = await import('three');
const { CanyonTrack, frame } = await import('../pod-track.js?v=0.2.0');
const { CanyonRenderer } = await import('../pod-ao.js?v=0.2.0');
const { PodracerModel } = await import('../pod-craft.js?v=0.2.0');
let track, craft;
test.before(() => {
  // Only canvas painting is stubbed. Meshes, transforms and ray intersections use r170.
  const ctx = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    createLinearGradient: () => ({ addColorStop() { } }), putImageData() { }, fillRect() { }, fillText() { }, strokeRect() { },
    beginPath() { }, moveTo() { }, lineTo() { }, closePath() { }, fill() { } };
  const original = globalThis.document;
  try {
    globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
    track = new CanyonTrack(new THREE.Scene());
    track.group.updateMatrixWorld(true);
    craft = new PodracerModel();
  }
  finally {
    if (original)
      globalThis.document = original;
    else
      delete globalThis.document;
  }
});
function ray(s, u, y, axis, sign, far) {
  const f = track.sampleAt(s, frame()), p = new THREE.Vector3();
  track.trackToWorld(s, u, y, p);
  const r = new THREE.Raycaster(p, f[axis].clone().multiplyScalar(sign), .01, far);
  return r.intersectObjects(track.group.children.filter(m => m.isMesh && !m.isInstancedMesh), false);
}

test('actual closed spline frames agree at the seam and preserve a right-handed orthonormal craft basis', () => {
  const a = track.sampleAt(0, frame()), b = track.sampleAt(LENGTH, frame());
  assert.ok(a.pos.distanceTo(b.pos) < 1e-8 && a.tangent.distanceTo(b.tangent) < 1e-8);
  for (let s = 0; s < LENGTH; s += 17) {
    const f = track.sampleAt(s, b);
    assert.ok(Math.abs(f.right.dot(f.tangent)) < 1e-6);
    assert.ok(Math.abs(f.up.length() - 1) < 1e-6);
  }
});
test('rendered gap, solid banks, cave ceiling and open sky match the drive model', () => {
  assert.ok(ray(JUMP.lip - 2, 0, 1, 'up', -1, 3).length);
  assert.ok(ray(JUMP.end + 2, 0, 1, 'up', -1, 3).length);
  assert.equal(ray(JUMP.lip + 30, 0, 1, 'up', -1, 18).length, 0);
  assert.ok(ray(JUMP.lip + 30, 0, 1, 'up', -1, 35).length);
  assert.ok(ray(2150, 0, 1, 'up', 1, 19).length);
  assert.equal(ray(235, 0, 1, 'up', 1, 30).length, 0);
});
test('solid central island separates both driveable fork floors and real overhead arches clear the pod', () => {
  for (const s of [3200, 3300, 3450]) {
    assert.ok(ray(s, 0, 24, 'up', -1, 17).length);
    for (const side of [-1, 1]) {
      const u = racingLine(s, side);
      assert.ok(ray(s, u, 1, 'up', -1, 2).length);
      assert.equal(ray(s, u, 1.5, 'right', 1, 1.9).length, 0);
      assert.equal(ray(s, u, 1.5, 'right', -1, 1.9).length, 0);
    }
  }
  for (const s of [1362, 1443, 1548, 1650, 1764, 1857]) {
    const above = ray(s, 0, 1, 'up', 1, 24);
    assert.ok(above.length && above[0].distance > 6);
  }
});
test('batching keeps fan, harness and flame animation independent of the moving chase origin', () => {
  craft.root.position.set(250, 9, 67);
  craft.root.rotation.y = .84;
  craft.updateVisuals(.016, 1, { steerInput: .4, lateralVel: 2, boostLevel: 1, hitWobble: 0, invulnTimer: 0, speedRatio: 1 });
  assert.ok(craft.spinners[0].rotation.z > 0 && craft.spinners[1].rotation.z < 0);
  assert.equal(craft.flameOuterMat.uniforms.boost.value, 1);
  const m = new THREE.Matrix4(), v = new THREE.Vector3();
  for (let i = 0; i < 16; i++) {
    craft.harness.mesh.getMatrixAt(i, m);
    v.setFromMatrixPosition(m);
    assert.ok(v.length() < 4 && m.elements.every(Number.isFinite));
  }
});

test('the chasm has a recessed bed beneath all racing lanes and an irregular stepped face on each bank', () => {
  const mid = (JUMP.lip + JUMP.end) / 2;
  for (const u of [-8, 0, 8]) {
    const [floor] = ray(mid, u, 0, 'up', -1, 33);
    assert.ok(floor && floor.distance > 22);
  }
  for (const direction of [-1, 1]) {
    const distances = [];
    for (const depth of [2, 5, 9, 15])
      for (const u of [-7, 0, 7]) {
        const [rock] = ray(mid, u, -depth, 'tangent', direction, 48);
        assert.ok(rock);
        distances.push(rock.distance);
      }
    assert.ok(Math.max(...distances) - Math.min(...distances) > 4);
  }
});

test('six shadow-casting arch roofs span both racing lanes for several metres of travel', () => {
  for (const s of [1362, 1443, 1548, 1650, 1764, 1857])
    for (const advance of [-3, 3])
      for (const u of [-9, 0, 9]) {
        const [soffit] = ray(s + advance, u, 1, 'up', 1, 24);
        assert.ok(soffit && soffit.distance > 6 && soffit.object.castShadow, `s=${s}, u=${u}, ds=${advance}, clearance=${soffit?.distance}`);
      }
});

test('the fork island exposes recessed faces and overhanging ledges on either side', () => {
  for (const side of [-1, 1]) {
    let recess = 0, undercut = 0, previous;
    for (let h = .8; h < 10; h += .25) {
      const [face] = ray(3300, racingLine(3300, side), h, 'right', -side, 19);
      assert.ok(face);
      if (previous !== undefined) {
        recess = Math.max(recess, face.distance - previous);
        undercut = Math.max(undercut, previous - face.distance);
      }
      previous = face.distance;
    }
    assert.ok(recess > .25 && undercut > .25, `side ${side}: recess ${recess}, undercut ${undercut}`);
  }
});

test('a repeated viewport notification preserves the rendered frame, including after a density change', () => {
  const calls = [];
  const renderer = {
    getSize: out => out.set(300, 150), getPixelRatio: () => 1,
    setSize: (w, h) => calls.push(['size', w, h]), setPixelRatio: r => calls.push(['ratio', r])
  };
  const pipe = new CanyonRenderer(renderer, new THREE.Scene(), new THREE.PerspectiveCamera(), false);
  pipe.resize(390, 744, 1);
  pipe.resize(390, 744, 1);
  pipe.resize(390, 744, 2);
  pipe.resize(390, 744, 2);
  assert.deepEqual(calls, [['size', 390, 744], ['ratio', 2], ['size', 390, 744]]);
});
