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
const { PodracerModel } = await import('../pod-craft.js?v=0.2.0&r=6');
const { CELESTIAL, direction, PLANET_RADIUS, PLANET_LIMB, RING, PlanetProjection } = await import('../pod-planet.js?v=0.2.0&r=6');
const { DesertSky } = await import('../pod-sky.js?v=0.2.0&r=6');
const { DustEmitters, dustRate } = await import('../pod-dust.js?v=0.2.0&r=6');
const { SAND_WAKE, Trail } = await import('../pod-fx.js?v=0.2.0&r=6');
const { SolarGlare } = await import('../pod-glare.js?v=0.2.0');
const { ignitionAt } = await import('../pod-wear.js?v=0.2.0&r=6');
const { QUALITY } = await import('../pod-settings.js?v=0.2.0');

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

test('both fixed suns clear the horizon and cover separate parts of the race, with matching directional lights', () => {
  const sky = new DesertSky(new THREE.Scene());
  const pos = new THREE.Vector3(7,11,-12), ray = new THREE.Vector3(), source = new THREE.Vector3();
  const pose = frame();
  for (const day of [true,false]) {
    sky.theme(day);
    sky.update(pos, 0, 0);
    assert.ok(sky.sun.castShadow && !sky.companion.castShadow);
    let primary = 0, companion = 0, either = 0;
    for (let s=0; s<LENGTH; s+=20) {
      track.sampleAt(s,pose);
      pose.tangent.y = 0;
      pose.tangent.normalize();
      const a = pose.tangent.dot(direction(ray,CELESTIAL.primary,day)) > .68;
      const b = pose.tangent.dot(direction(ray,CELESTIAL.secondary,day)) > .68;
      primary += a; companion += b; either += a || b;
    }
    assert.ok(primary > 30 && companion > 30 && either > 60, `${primary}/${companion}/${either}`);
    for (const [light, vector] of [[sky.sun, sky.uniforms.sunDir.value], [sky.companion, sky.uniforms.companionDir.value]]) {
      assert.ok(vector.y > .16);
      source.subVectors(light.position,light.target.position).normalize();
      assert.ok(source.distanceTo(vector) < 1e-10);
    }
    const tilt = sky.uniforms.ringNormal.value.dot(sky.uniforms.planetDir.value);
    assert.ok(tilt > .25 && tilt < .52, 'ring should have a clearly tilted silhouette');
  }
});

test('dust comes from two ground spots, scales with boost and quality, and skips both sides of the ravine in flight', () => {
  const dry = dustRate(245, false, 0, 1.2, 80, 0, 48, false);
  assert.ok(dry > 0);
  assert.ok(dustRate(245,false,0,1.2,80,1,48,false) > dry*2);
  assert.ok(dustRate(245,false,0,1.2,80,0,48,true) < dry*.25);
  for (const [s,flight,y,gap] of [[2731,false,0,1.2],[2770,true,.1,1.3],[250,false,.4,1.2],[250,false,0,3]])
    assert.equal(dustRate(s,flight,y,gap,100,1,160,false),0);
  const fx = new Trail(new THREE.Scene()), emitter = new DustEmitters(), pose = frame();
  const driver = { s: 250, u: 0, y: 0, flight: null, speed: 95, boostLevel: .7, hull: 0 };
  fx.setCap(48);
  emitter.emit(.5, track, pose, fx, driver, 0);
  const axes = track.sampleAt(249.35,pose);
  const sides = new Set(fx.pool.filter(p => p.life > 0).map(p => Math.sign(p.p.clone().sub(axes.pos).dot(axes.right))));
  assert.deepEqual(sides, new Set([-1,1]));
  fx.clear();
  driver.s = 2770; driver.flight = {};
  emitter.emit(.5, track, pose, fx, driver, 0);
  assert.equal(fx.pool.filter(p=>p.life>0).length,0);
  driver.flight = null;
  emitter.land(track,pose,fx,driver);
  assert.ok(fx.pool.some(p => p.life > 0 && p.kind === 'dust'));
  const camera = new THREE.PerspectiveCamera();
  for (const quality of [...QUALITY].reverse()) {
    fx.setCap(quality.cloudParticles);
    for (let i = 0; i < 500; i++) fx.spawn(pose,axes.pos,0,i%3 ? 'dust' : 'debris');
    fx.advance(.1);
    fx.draw(camera);
    assert.equal(fx.mesh.count + fx.shards.count, quality.cloudParticles);
  }
});

test('the late finish straight looks into the planet and lens ghosts require an on-screen sun', () => {
  const camera = new THREE.PerspectiveCamera(62, 1.6, .22, 780);
  const effect = new SolarGlare();
  const point = frame(), centre = new THREE.Vector3(), sun = new THREE.Vector3(), blue = new THREE.Vector3();
  for (const day of [true, false]) {
    direction(centre, CELESTIAL.planet, day);
    direction(sun, CELESTIAL.primary, day);
    direction(blue, CELESTIAL.secondary, day);
    track.sampleAt(3850, point);
    const yaw = Math.atan2(point.tangent.z, point.tangent.x) - Math.atan2(centre.z, centre.x);
    assert.ok(Math.abs(yaw) < Math.PI / 5);
    camera.lookAt(centre.clone().add(sun));
    effect.update(camera, sun, blue);
    assert.ok(effect.enabled && effect.uniforms.primary.value.x > 0);
    camera.lookAt(centre.clone().negate());
    effect.update(camera, sun, blue);
    assert.ok(!effect.enabled && effect.uniforms.primary.value.x === -1);
  }
});

test('cloud caps are quality-specific and contact streaks are visible after the flash has faded', () => {
  assert.deepEqual(QUALITY.map(level => level.cloudParticles), [80, 180, 320]);
  const fx = new Trail(new THREE.Scene()), pose = track.sampleAt(250, frame()), camera = new THREE.PerspectiveCamera();
  fx.sparks.scatter(pose, pose.pos, 78, 1, true);
  fx.draw(camera);
  assert.equal(fx.sparks.mesh.count, 81);
  assert.ok(fx.sparks.pool[0].velocity.dot(pose.tangent) > 35);
  fx.advance(.30);
  fx.draw(camera);
  assert.equal(fx.sparks.mesh.count, 80);
  fx.sparks.setCap(48);
  fx.draw(camera);
  assert.equal(fx.sparks.mesh.count, 48);
});

test('the paused damage preview seeds persistent smoke, deforms the hit shell and gives critical jets true dropouts', () => {
  const fx = new Trail(new THREE.Scene()), emitter = new DustEmitters(), pose = frame();
  const driver = { s: 250, u: 0, y: 0, speed: 74, hull: .85, hullLeft: .85, hullRight: 0,
    speedRatio: .6, steerInput: 0, hitWobble: 0, lateralVel: 0, invulnTimer: 0, boostLevel: 0 };
  emitter.previewSmoke(track, pose, fx, driver);
  const smoke = fx.pool.filter(p => p.life > 0);
  assert.equal(smoke.length, 14);
  assert.ok(smoke.every(p => p.kind === 'soot'));
  assert.ok(smoke[13].p.y - smoke[0].p.y > 1.4);
  assert.equal(fx.mesh.castShadow, false);
  assert.equal(fx.mesh.receiveShadow, false);
  assert.ok(fx.mesh.material.transparent && !fx.mesh.material.depthWrite);
  const before = smoke[0].life;
  const camera = new THREE.PerspectiveCamera(), target = new THREE.Vector3();
  track.trackToWorld(driver.s - 12, driver.u, 4, camera.position);
  track.trackToWorld(driver.s, driver.u, 1.5, target);
  camera.lookAt(target);
  camera.updateMatrixWorld();
  fx.draw(camera);
  assert.equal(smoke[0].life, before);
  craft.updateVisuals(0, .7, driver);
  assert.ok(craft.dentedShells[0].morphTargetInfluences[0] > .9);
  assert.ok(craft.bentPanels[0].rotation.z > 1);
  assert.ok(craft.bentPanels[0].morphTargetInfluences[0] > .95);
  assert.equal(craft.bentPanels[1].morphTargetInfluences[0], 0);
  assert.equal(fx.smokeMesh.count, smoke.length);
  assert.equal(fx.smokeMesh.castShadow, false);
  assert.equal(fx.smokeMesh.receiveShadow, false);
  assert.equal(fx.smokeMesh.material.blending, THREE.AdditiveBlending);
  assert.equal(fx.smokeMesh.material.depthWrite, false);
  driver.damagePreview = true;
  driver.hullRight = .85;
  craft.updateVisuals(0, .7, driver);
  assert.deepEqual(craft.flameCones.map(cone => cone.material.uniforms.ignition.value), [.065, .54]);
  driver.hull = driver.hullLeft = driver.hullRight = 0;
  craft.updateVisuals(0, .7, driver);
  assert.equal(craft.bentPanels[0].morphTargetInfluences[0], 0);
  assert.equal(craft.flameCones[0].material.uniforms.ignition.value, 1);
  assert.equal(craft.dentedShells[1].morphTargetInfluences[0], 0);
  const phases = Array.from({ length: 40 }, (_, i) => ignitionAt(.85, -1, i * .04));
  assert.ok(Math.min(...phases) < .06 && Math.max(...phases) === 1);
});

test('the infinite sky retains the planet direction and 8.4 degree limb across camera poses and clipping planes', () => {
  const camera = new THREE.PerspectiveCamera(69, 1.68, .22, 780);
  const sky = new DesertSky(new THREE.Scene());
  sky.bindCamera(camera);
  const centre = direction(new THREE.Vector3(), CELESTIAL.planet, false);
  const right = new THREE.Vector3().crossVectors(centre, camera.up).normalize();
  const radius = CELESTIAL.planet.radius * Math.PI / 180;
  const limb = centre.clone().multiplyScalar(Math.cos(radius)).addScaledVector(right, Math.sin(radius));
  function observedRay(direction) {
    const clip = new THREE.Vector4(direction.x, direction.y, direction.z, 0)
      .applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    const ray = new THREE.Vector4(clip.x / clip.w, clip.y / clip.w, 0, 1).applyMatrix4(sky.uniforms.clipToView.value);
    return new THREE.Vector3(ray.x, ray.y, ray.z).transformDirection(sky.uniforms.viewToWorld.value);
  }
  for (const [altitude, pitch, roll, aspect, far] of [[0, -.24, 0, 1.68, 780], [95, .12, .68, .52, 8], [-33, .84, -.44, 1.3, 2400]]) {
    camera.position.set(500, altitude, -320);
    camera.aspect = aspect;
    camera.far = far;
    camera.lookAt(camera.position.clone().add(centre));
    camera.rotateX(pitch);
    camera.rotateZ(roll);
    if (aspect < 1) camera.setViewOffset(520, 1000, 0, 150, 520, 1000);
    else camera.clearViewOffset();
    camera.updateMatrixWorld();
    const observedCentre = observedRay(centre);
    assert.ok(observedCentre.distanceTo(centre) < 1e-12);
    assert.ok(Math.abs(observedCentre.angleTo(observedRay(limb)) - radius) < 1e-12);
  }
  assert.equal(sky.background.material.depthWrite, false);
  assert.equal(sky.background.frustumCulled, false);
});

test('the planet chart keeps a circular 8.4° silhouette through tilt, rollout lens shift and camera roll', () => {
  const chart = new PlanetProjection();
  const camera = new THREE.PerspectiveCamera(70, 1, .22, 780);
  const axis = direction(new THREE.Vector3(), CELESTIAL.planet, false);
  for (const [w, h, altitude, pitch, roll, fov, far] of [
    [1280, 752, 4, -.37, .11, 54, 8],
    [390, 736, 6, -.30, -.4, 78, 780],
    [1280, 752, 190, .48, .77, 100, 2400]
  ]) {
    camera.fov = fov;
    camera.position.set(500, altitude, -430);
    camera.lookAt(camera.position.clone().add(axis));
    camera.rotateX(pitch);
    camera.rotateZ(roll);
    camera.setViewOffset(w, h, 0, h * .15, w, h);
    camera.far = far;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    chart.update(camera, axis);
    const projected = camera.position.clone().addScaledVector(axis, 12000).project(camera);
    assert.ok(chart.centre.distanceTo(new THREE.Vector2(projected.x, projected.y)) < 1e-10);
    const horizontal = w * .5 * PLANET_LIMB / chart.slopeScale.x;
    const vertical = h * .5 * PLANET_LIMB / chart.slopeScale.y;
    assert.ok(Math.abs(horizontal - vertical) < 1e-10);
    for (const basis of [chart.right, chart.up]) {
      const ray = axis.clone().addScaledVector(basis, PLANET_LIMB).normalize();
      assert.ok(Math.abs(ray.angleTo(axis) - 8.4 * Math.PI / 180) < 1e-12);
    }
  }
  camera.lookAt(camera.position.clone().sub(axis));
  camera.updateMatrixWorld();
  chart.update(camera, axis);
  assert.ok(chart.centre.x > 100);
});

test('the tilted ring meets the visible disc on its near side and passes behind the disc on its far side', () => {
  const sky = new DesertSky(new THREE.Scene()), chart = new PlanetProjection();
  const camera = new THREE.PerspectiveCamera();
  const axis = sky.uniforms.planetDir.value, normal = sky.uniforms.ringNormal.value;
  camera.lookAt(axis);
  camera.updateMatrixWorld();
  chart.update(camera, axis);
  let inFront = 0, behind = 0;
  for (let x = -.14; x <= .14; x += .008) {
    for (let y = -.14; y <= .14; y += .008) {
      if (Math.hypot(x, y) >= PLANET_LIMB) continue;
      const ray = axis.clone().addScaledVector(chart.right, x).addScaledVector(chart.up, y).normalize();
      const cosine = ray.dot(normal);
      if (cosine <= .0001) continue;
      const ringDepth = axis.dot(normal) / cosine;
      const r = ray.clone().multiplyScalar(ringDepth).sub(axis).length() / PLANET_RADIUS;
      if (r <= RING.inner + .08 || r >= RING.outer - .08 || Math.abs(r - RING.division) < .06) continue;
      const along = axis.dot(ray);
      const faceDepth = along - Math.sqrt(PLANET_RADIUS ** 2 - (1 - along ** 2));
      if (ringDepth < faceDepth) inFront++;
      else behind++;
    }
  }
  assert.ok(inFront >= 5 && behind >= 5, `${inFront} foreground and ${behind} hidden samples`);
});

test('both dust wakes start below the exhausts at race pace in the canyon, arch alley and finish straight', () => {
  const fx = new Trail(new THREE.Scene()), emitter = new DustEmitters(), pose = frame();
  const driver = { s: 0, u: 0, y: 0, speed: 74, flight: null, hull: 0, boostLevel: 0 };
  for (const s of [351, 1707, 3909]) {
    driver.s = s;
    fx.clear();
    emitter.reset();
    emitter.emit(.13, track, pose, fx, driver, 0);
    const body = track.sampleAt(s, frame());
    const puffs = fx.pool.filter(p => p.life > 0);
    assert.ok(puffs.length >= 4);
    const sides = new Set();
    for (const puff of puffs) {
      const origin = puff.p.clone().sub(body.pos);
      sides.add(Math.sign(origin.dot(body.right)));
      assert.ok(origin.dot(body.tangent) < -.65 && origin.dot(body.tangent) > -1.27);
      assert.ok(origin.dot(body.up) > .15 && origin.dot(body.up) < .5);
      assert.ok(puff.size > 1.60);
      assert.ok(puff.total >= SAND_WAKE.life && puff.total <= SAND_WAKE.life + SAND_WAKE.lifeSpread);
      assert.ok(puff.v.dot(body.tangent) > driver.speed * .90);
    }
    assert.deepEqual(sides, new Set([-1,1]));
  }
});
