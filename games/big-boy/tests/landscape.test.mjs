import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const T = await import('three');
const { RIVER, BRIDGE_HALF, TURNOUT, SIDING_LENGTH, ROUTE_PERIOD, createJourney } = await import('../bb-route.js');
const { buildTerrain, terrainHeight, groundLevel, WATER_Y, FORMATION } = await import('../bb-terrain.js');
const { buildWayside, sidingOffset } = await import('../bb-wayside.js');
const { buildTrackSystem } = await import('../bb-track.js');
const { buildLamps } = await import('../bb-lights.js');
const { BIG_BOY_SPECS } = await import('../specs.js');
const { materials } = await import('./model-fixture.mjs');

const { track, layout } = BIG_BOY_SPECS;
const mid = layout.rearEngine.midX;
const close = (a, b, eps = 0.001) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);
const below = (root, x, z, y = 22) =>
  new T.Raycaster(new T.Vector3(x, y, z), new T.Vector3(0, -1, 0)).intersectObject(root, true);

test('Terrain, yard, channel and vegetation roots agree on the rendered surface in both quality levels', () => {
  for (const low of [false, true]) {
    const land = buildTerrain(low),
      trip = createJourney();
    for (const s of [RIVER, RIVER - ROUTE_PERIOD, TURNOUT + 80, TURNOUT + 80 + ROUTE_PERIOD]) {
      trip.setStation(s);
      const art = trip.advance(0, 0, false);
      land.update(art);
      land.ground.updateMatrixWorld(true);
      for (const [x, z] of [
        [0, 0],
        [1.7, 6.45],
        [-2.1, 13.43],
        [8, 23]
      ]) {
        const hit = below(land.ground, mid + x, z)[0];
        assert.ok(hit);
        close(hit.point.y, groundLevel(s + x, z, low ? 8 : 4));
      }
      if (s === RIVER) assert.ok(terrainHeight(s, 0) < WATER_Y - 1);
      if (s === TURNOUT + 80) for (const z of [0, 4.4, 13, 16]) close(terrainHeight(s, z), FORMATION);
    }
    const heights = Array.from(
      { length: ROUTE_PERIOD / 8 },
      (_, i) => terrainHeight(i * 8, 9) - terrainHeight(i * 8, 0)
    );
    assert.ok(Math.min(...heights) < -2.5 && Math.max(...heights) > 3);
  }
});

test('Two bridge spans carry the unbroken main rails and ties above open water in both travel directions', () => {
  const m = materials(),
    trip = createJourney(),
    scene = new T.Scene();
  const features = buildWayside(scene),
    road = buildTrackSystem(m);
  scene.add(road.group);
  for (const s of [RIVER, RIVER + ROUTE_PERIOD, RIVER - ROUTE_PERIOD]) {
    trip.setStation(s);
    const art = trip.advance(0, 0, false);
    features.update(art);
    road.update(0, 0, art, false);
    scene.updateMatrixWorld(true);
    assert.ok(features.crossing.visible && !features.siding.visible);
    const gravel = road.group.children.find((o) => o.material === m.ballast);
    const rail = road.group.children.find((o) => o.material === m.railHeadSteel);
    const ties = road.group.children.find((o) => o.material === m.sleeperWood);
    const deck = -track.railHeight - 0.018 - track.sleeperHeight;
    for (const u of [-12.32, 12.32]) {
      assert.equal(below(gravel, mid + u, 0).length, 0);
      close(below(rail, mid + u, track.railCenterHalf)[0].point.y, 0);
      close(below(ties, mid + u, 1.02)[0].point.y, deck + track.sleeperHeight);
      close(below(features.crossing, mid + u, 1.02)[0].point.y, deck);
      close(below(features.crossing, mid + u, 5)[0].point.y, WATER_Y);
    }
    // Probe the visible interfaces twice: down for the lower member's top,
    // up for the upper member's underside. All six shoes must carry the truss.
    for (const station of [-BRIDGE_HALF, 0, BRIDGE_HALF]) for (const side of [-1, 1]) {
      const x = mid + station, z = side * 0.99;
      const shoe = deck - 3.47 - 0.175;
      for (const joint of [shoe, shoe - 0.09, shoe - 0.27, shoe - 0.36]) {
        const above = below(features.crossing, x, z, joint + 0.012)[0];
        const fromBelow = new T.Raycaster(new T.Vector3(x, joint - 0.012, z), new T.Vector3(0, 1, 0));
        const underside = fromBelow.intersectObject(features.crossing, true)[0];
        close(above.point.y, joint);
        close(underside.point.y, joint);
      }
    }
    for (const end of [-1, 1]) {
      assert.ok(below(gravel, mid + end * (BRIDGE_HALF + 0.05), 0).length);
      assert.equal(below(gravel, mid + end * (BRIDGE_HALF - 0.05), 0).length, 0);
    }
  }
});

test('The cutwater has a projecting upstream waterline, rounded tail and narrower bearing seat', async () => {
  const {bridgeSeat}=await import('../bb-pier.js');
  const g=new T.Group(), mat=new T.MeshLambertMaterial();
  bridgeSeat(g,0,-4.35,true,mat,mat,true);
  g.updateMatrixWorld(true);
  const top=(x,z)=>below(g,x,z)[0]?.point.y;
  assert.ok(top(0,-4.65)>WATER_Y);
  assert.ok(top(0,-4.65)>WATER_Y+.30); // raised cutwater nose above its submerged foot
  assert.ok((top(.95,-4.65) ?? -Infinity)<WATER_Y); // triangular nose at the waterline
  assert.ok(top(0,2.38)>top(.88,2.38)); // rounded downstream cap
  assert.ok(top(1.19,0)>top(1.46,0)); // battered shoulders under the cornice
});

test('Turnout blades diverge into a parallel siding on the surveyed flat, with ties matched to the main', () => {
  const trip = createJourney(),
    scene = new T.Scene(),
    { siding, update } = buildWayside(scene);
  trip.setStation(TURNOUT);
  const art = trip.advance(0, 0, false);
  update(art);
  scene.updateMatrixWorld(true);
  assert.ok(siding.visible);
  assert.ok(SIDING_LENGTH - 96 >= 600 && TURNOUT+SIDING_LENGTH < ROUTE_PERIOD);
  close(sidingOffset(0), 0);
  assert.ok(sidingOffset(12) > 0 && sidingOffset(20) > sidingOffset(12));
  for (const u of [50, 120, SIDING_LENGTH - 50]) {
    close(sidingOffset(u), 4.4);
    for (const z of [4.4 - track.railCenterHalf, 4.4 + track.railCenterHalf])
      close(below(siding, mid + u, z, 0.2)[0].point.y, -0.001);
  }
  const station = Math.round((TURNOUT + 18) / track.sleeperSpacing) * track.sleeperSpacing;
  const tie = below(siding, mid + station - TURNOUT, 2, 0.12)[0];
  close(tie.point.y, -track.railHeight - 0.018 - 0.003);
  // The field-side edge of the foot reaches the same sleeper top as the web.
  const atTie = Math.round((TURNOUT + 120) / track.sleeperSpacing) * track.sleeperSpacing - TURNOUT;
  close(
    below(siding, mid + atTie, 4.4 + track.railCenterHalf + 0.055, 0.02)[0].point.y,
    -track.railHeight - 0.018 + 0.029
  );
  const old = siding.matrixWorld.clone();
  for (const [speed, dt, roller] of [
    [0, 1, false],
    [15, 0, false],
    [-7, 0.5, true]
  ]) {
    update(trip.advance(speed, dt, roller));
    scene.updateMatrixWorld(true);
    assert.ok(siding.matrixWorld.equals(old));
  }
});

test('Operating lamps switch the original lenses and receivers without adding shadow-casting lights', () => {
  const m = materials(),
    root = new T.Group(),
    tender = new T.Group(),
    apply = buildLamps(root, m, tender);
  const normalShader = m.ballast.onBeforeCompile;
  assert.equal(root.children[0].visible, false);
  apply(true);
  assert.notEqual(m.ballast.onBeforeCompile, normalShader);
  assert.ok(m.headlightGlass.emissiveIntensity > 2 && m.markerGlass.emissiveIntensity > 1);
  assert.ok(root.children[0].visible);
  assert.ok(m.ruby.emissive.r > 0.9 && m.ruby.emissiveIntensity > 2);
  const [beam, halos] = root.children[0].children;
  root.updateMatrixWorld(true);
  const axis = new T.Vector3(1, 0, 0).transformDirection(beam.matrixWorld);
  const railHit = new T.Ray(beam.position.clone(), axis).intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), new T.Vector3());
  assert.ok(railHit.x - beam.position.x > 20 && railHit.x - beam.position.x < 22);
  close(railHit.z, 0);
  assert.equal(halos.material.uniforms.tenderWorld.value, tender.matrixWorld);
  root.traverse((o) => assert.ok(!o.isLight && !o.castShadow));
  apply(false);
  assert.equal(m.ballast.onBeforeCompile, normalShader);
  assert.equal(m.cabWindowGlass.emissive.getHex(), 0);
  assert.equal(m.ruby.emissive.getHex(), 0x46100b);
  assert.equal(root.children[0].visible, false);
});

test('Adjacent terrain strips share world position, shading normal and sand grain phase across a recycling boundary', () => {
  const land = buildTerrain(true),
    trip = createJourney();
  const vertex = new T.Vector3(),
    target = new T.Vector3(),
    normal = new T.Vector3();
  for (const station of [-0.02, 0.02, 192.01, 191.99]) {
    trip.setStation(station);
    const art = trip.advance(0, 0, false);
    land.update(art);
    land.ground.updateMatrixWorld(true);
    // Station 384 is a shared edge even when a far strip switches its resolution.
    const p = art.frame.at(384 - station);
    target.set(mid + p.x, terrainHeight(384, 0), p.z);
    const samples = [];
    land.ground.traverse((o) => {
      if (!o.isMesh) return;
      const { position, normal: normals, uv } = o.geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        vertex.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld);
        if (vertex.distanceTo(target) > 0.0001) continue;
        normal.fromBufferAttribute(normals, i).transformDirection(o.matrixWorld);
        samples.push({ normal: normal.clone(), u: uv.getX(i), v: uv.getY(i) });
      }
    });
    assert.equal(samples.length, 2);
    assert.ok(samples[0].normal.distanceTo(samples[1].normal) < 0.00001);
    for (const axis of ['u', 'v']) {
      const d = samples[0][axis] - samples[1][axis];
      close(d, Math.round(d), 0.00001);
    }
  }
});

test('A low orbit in the cutting clears the intervening ridge all the way to the wheels', async () => {
  const { viewClearance, orbitFloor } = await import('../bb-terrain.js');
  const trip = createJourney();
  trip.setStation(84);
  const art = trip.advance(0, 0, false),
    eye = { x: 16.2, y: 5.1, z: 19.6 },
    target = { x: 0, y: 2, z: 0 };
  const floor = viewClearance(art, eye, target, 4);
  assert.ok(floor > eye.y + 1);
  const land = buildTerrain(false);
  land.update(art);
  land.ground.updateMatrixWorld(true);
  const position = new T.Vector3(eye.x, floor, eye.z);
  for (const x of [-21, -7, 4, 10]) {
    const direction = new T.Vector3(x, 0, 0.75).sub(position);
    const length = direction.length();
    const ray = new T.Raycaster(position, direction.normalize(), 0, length);
    assert.equal(ray.intersectObject(land.ground, true).length, 0);
  }
  for (const x of [-10, 0, 10]) {
    for (let i = 1; i <= 29; i++) {
      const t = i / 29,
        p = { x: x + (eye.x - x) * t, z: eye.z * t };
      assert.ok(0.32 + (floor - 0.32) * t >= orbitFloor(art, p, 4) - 0.35);
    }
  }
});

test('Both main-line frog heads have a flange groove and meet the stock rail at both joints', async () => {
  const { frogOffset, frogHalf } = await import('../bb-siding.js');
  const scene = new T.Scene(),
    trip = createJourney(),
    m = materials(),
    road = buildTrackSystem(m);
  const { siding, update } = buildWayside(scene);
  scene.add(road.group);
  for (const [datum, sign] of [
    [TURNOUT, 1],
    [TURNOUT + SIDING_LENGTH, -1]
  ]) {
    const c = datum + sign * frogOffset;
    trip.setStation(c);
    const art = trip.advance(0, 0, false);
    update(art);
    road.update(0, 0, art, false);
    scene.updateMatrixWorld(true);
    function railHeight(dx, z) {
      const hits = [...below(road.group, mid + dx, z, 0.08), ...below(siding, mid + dx, z, 0.08)];
      return Math.max(...hits.map((h) => h.point.y));
    }
    for (const dir of [-1, 1])
      for (const delta of [-0.012, 0.012])
        close(railHeight(dir * (frogHalf + delta), track.railCenterHalf), 0, 0.001);
    const u = frogOffset - 0.48;
    const slot = sidingOffset(u) - track.railCenterHalf + track.railHeadWidth / 2 + 0.022;
    assert.ok(Math.abs(slot - track.railCenterHalf) < track.railHeadWidth / 2);
    assert.ok(railHeight(sign * (u - frogOffset), slot) < -0.03);
  }
});

test('Desert instances retain their surveyed transforms across alternating camera passes and recycled cells', async () => {
  const { buildDesert } = await import('../bb-desert.js');
  const scene = new T.Scene(), desert = buildDesert(scene), journey = createJourney();
  const camera = new T.PerspectiveCamera(40, 16/9, .12, 550), matrix = new T.Matrix4(), clip = new T.Matrix4();
  const frustum = new T.Frustum(), sphere = new T.Sphere();
  for(const station of [0, 144, -48]) {
    journey.setStation(station); desert.update(journey.advance(0,0,false));
    scene.updateMatrixWorld(true);
    const surveyed = desert.root.children.map(set => Array.from({length:set.count}, (_,i) => new T.Matrix4().fromArray(set.instanceMatrix.array,16*i)));
    for(const z of [30, -30, 30]) {
      camera.position.set(12,6,z);camera.lookAt(-6,2,0);camera.updateMatrixWorld(true);
      scene.onBeforeRender(null,scene,camera,null);
      desert.root.children.forEach((set,k) => {
        frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
        const expected = surveyed[k].filter(transform => frustum.intersectsSphere(sphere.copy(set.geometry.boundingSphere)
          .applyMatrix4(matrix.multiplyMatrices(set.matrixWorld,transform))));
        assert.equal(set.count,expected.length);
        assert.ok(set.visible, 'Empty batches stay available for the next AO or reflection pass');
        expected.forEach((m,i) => {set.getMatrixAt(i,matrix); assert.ok(matrix.equals(m));});
      });
    }
  }
});
