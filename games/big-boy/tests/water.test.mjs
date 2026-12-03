import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { tankMotion, buildTankWater, buildTankFrames } = await import('../bb-tender-water.js');
const { createRailway, TURNOUT, SIDING_LENGTH, TOWN, WATER_TOWER, ROUTE_PERIOD } = await import('../bb-route.js');
const { sidingOffset } = await import('../bb-siding.js');
const { buildRiver } = await import('../bb-river.js');

test('Signed acceleration and local curvature tilt the tank; both axes settle with the locomotive at rest', () => {
  const dt = 1 / 60;
  for (const sign of [-1, 1]) {
    const water = tankMotion();
    water.update(0, 14, 0);
    for (let i = 1; i <= 180; i++) water.update(dt, 14 + sign * 1.1 * i * dt, sign / 185);
    assert.ok(sign * water.x.slope < -0.075);
    assert.ok(sign * water.z.slope > 0.043);
    for (let i = 0; i < 600; i++) water.update(dt, 0, sign / 185);
    assert.ok(
      Math.max(Math.abs(water.x.slope), Math.abs(water.z.slope), Math.abs(water.x.rate), Math.abs(water.z.rate)) <
        1e-5
    );
    assert.ok(Math.abs(water.height(-12, 0) - water.height(-8, -1)) < 0.00003);
  }
  const water = tankMotion();
  for (let i = 0; i < 800; i++) {
    const speed = i % 40 < 20 ? 34 : -32;
    water.update(i % 3 ? 0.016 : 0.42, speed, Math.sign(speed) / 90);
    for (const x of [-14.245, -7.865])
      for (const z of [-1.61, 1.61]) assert.ok(water.height(x, z) > 2.0 && water.height(x, z) < 3.7);
  }
});

test('Section water closes at the actual tank ends, far wall, bottom chines and longitudinal cut', () => {
  const tank = buildTankWater();
  tank.water.visible = true;
  tank.update(0, 0, 0);
  const p = tank.water.geometry.attributes.position,
    top = [];
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 3) top.push([p.getX(i), p.getZ(i)]);
  for (const [x, z] of [
    [-14.245, -1.61],
    [-7.865, -1.61],
    [-14.245, 0],
    [-7.865, 0]
  ])
    assert.ok(top.some(([a, b]) => Math.hypot(a - x, b - z) < 1e-5));
  const river = buildRiver(true),
    depth = river.water.geometry.attributes.waterDepth;
  assert.ok(Math.max(...depth.array) > 1.5 && Math.min(...depth.array) < 0);
  assert.ok(!('PLANAR' in river.water.material.defines));
  assert.ok('PLANAR' in buildRiver(false).water.material.defines);
});

test('Sloshing has spatial curvature on top of the tilted plane and the cut exposes wetted frames', () => {
  const liquid=tankMotion(),dt=1/60;
  liquid.update(0,6,0);
  for(let i=1;i<=180;i++) liquid.update(dt,6+1.25*i*dt,.007);
  const deviations=[];
  for(let x=-13.9;x<-8.1;x+=.09) deviations.push(liquid.height(x,-.34)-3.04-(x+11.055)*liquid.x.slope+.34*liquid.z.slope);
  assert.ok(Math.max(...deviations)-Math.min(...deviations)>.023);
  assert.ok(liquid.wave<=.043);
  const frames=buildTankFrames(),touches=[];
  frames.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const pos=mesh.geometry.attributes.position;
    for(let i=0;i<pos.count;i++) {
      if(pos.getY(i)>3.77 && pos.getZ(i) < -1.53)touches.push(pos.getX(i));
    }
  });
  for (const rib of [-14.015,-12.585,-11.155,-9.725,-8.295]) {
    assert.ok(touches.some(x=>Math.abs(x-rib)<.081));
  }
});

test('Both turnout leads occupy one level tangent, with 632 metres between clearance sections', () => {
  const railway = createRailway();
  assert.ok(TURNOUT > 0 && TURNOUT + SIDING_LENGTH < ROUTE_PERIOD);
  assert.ok(TOWN > WATER_TOWER && TOWN < TURNOUT + SIDING_LENGTH);
  for (let u = 0; u <= SIDING_LENGTH; u += 0.5) {
    assert.equal(railway.sample(TURNOUT + u).curvature, 0);
    assert.ok(Math.abs(sidingOffset(u) - sidingOffset(SIDING_LENGTH - u)) < 1e-9);
    if (u >= 48 && u <= SIDING_LENGTH - 48) assert.equal(sidingOffset(u), 4.4);
  }
  for (const u of [0, SIDING_LENGTH]) assert.equal(sidingOffset(u), 0);
  assert.ok(SIDING_LENGTH - 2 * 48 >= 600);
});

test('Mirror updates only for a visible wet reach on high quality, reusing and restoring render targets', async () => {
  const T = await import('three');
  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0x7799aa, 0.008);
  const camera = new T.PerspectiveCamera(42, 1.8, 0.12, 480);
  const sky = new T.Texture(),
    original = new T.WebGLRenderTarget();
  let active = original,
    passCount = 0;
  const renderer = {
    shadowMap: { enabled: true, needsUpdate: true },
    domElement: { width: 1400, height: 784 },
    info: { render: { calls: 0, triangles: 0 } },
    getRenderTarget: () => active,
    setRenderTarget: (target) => {
      active = target;
    },
    clear() {},
    render() {
      assert.equal(active.width, 700);
      assert.equal(active.height, 392);
      assert.equal(renderer.shadowMap.needsUpdate, false);
      passCount++;
    }
  };
  const river = buildRiver(false);
  scene.add(river.water);
  camera.position.set(6, 1, 12);
  camera.lookAt(0, -6, 0);
  const frame = () => river.prepare(renderer, scene, camera, sky, 0, false);
  frame();
  frame();
  assert.equal(passCount, 1);
  assert.equal(active, original);
  assert.equal(renderer.shadowMap.needsUpdate, true);
  camera.position.set(183, 5, 0);
  camera.lookAt(200, 2, 0);
  frame();
  assert.equal(passCount, 1);
  camera.position.set(14, 0.8, 10);
  camera.lookAt(0, -6, 0);
  frame();
  assert.equal(passCount, 2);
  const low = buildRiver(true);
  scene.add(low.water);
  low.prepare(renderer, scene, camera, sky, 0, false);
  assert.equal(passCount, 2);
});

test('The tower opens over a parked tender, delivers only once aligned and caps the tank at capacity', async () => {
  const { Scene } = await import('three');
  const { buildBigBoy } = await import('../bb-model.js');
  const { materials } = await import('./model-fixture.mjs');
  const { createJourney, WATER_TOWER } = await import('../bb-route.js');
  const { BigBoyPhysics } = await import('../bb-physics.js');
  const { BIG_BOY_SPECS } = await import('../specs.js');
  const { waterFillRate } = await import('../bb-water-tower.js');
  const scene = new Scene();
  const model = buildBigBoy(scene, materials());
  const journey = createJourney();
  const physics = new BigBoyPhysics();
  physics.speedMs = physics.throttle = physics.cutoff = 0;
  const { tender, boiler, rearEngine } = BIG_BOY_SPECS.layout;
  const stop = WATER_TOWER - (boiler.tenderFrontX + tender.waterHatches[0] - rearEngine.midX);
  const telemetry = physics.step(0);
  physics.supplies.waterM3 = 55;
  function tick(station, elapsed) {
    journey.setStation(station);
    model.update(elapsed, elapsed, telemetry, journey.advance(0, 0), {});
  }
  tick(stop + 2, 2);
  assert.equal(physics.supplies.waterM3, 55);
  tick(stop, .6);
  assert.equal(physics.supplies.waterM3, 55);
  tick(stop, 1);
  assert.ok(physics.supplies.waterM3 > 55);
  const filled = physics.supplies.waterM3;
  tick(stop, 0);
  assert.equal(physics.supplies.waterM3, filled);
  tick(stop, 1);
  assert.ok(Math.abs(physics.supplies.waterM3 - filled - waterFillRate) < 1e-10);
  physics.supplies.waterM3 = tender.waterM3 - .16;
  tick(stop, 1);
  assert.equal(physics.supplies.waterM3, tender.waterM3);
  telemetry.speedMs = 1;
  physics.supplies.waterM3 = 55;
  tick(stop, 2);
  assert.equal(physics.supplies.waterM3, 55);
});
