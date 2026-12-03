import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const T = await import('three');
const { materials } = await import('./model-fixture.mjs');
const { buildEngineUnit } = await import('../bb-model-chassis.js');
const { buildBoilerAndSuperstructure } = await import('../bb-model-boiler.js');
const { buildTender } = await import('../bb-model-tender.js');
const { buildCab } = await import('../bb-model-cab.js');
const { buildBogieTruck } = await import('../bb-model-wheels.js');
const { buildTrackSystem } = await import('../bb-track.js');
const { solveEngineUnitKinematics, solveArticulation } = await import('../bb-kinematics.js');
const { BIG_BOY_SPECS } = await import('../specs.js');
const { modelQuality } = await import('../bb-quality.js');
const { layout, wheels, track, zPlanes: Z } = BIG_BOY_SPECS;
const m = materials(), tender = buildTender(m), boiler = buildBoilerAndSuperstructure(m);
const engines = [layout.frontEngine, layout.rearEngine].map(spec => {
  const pivot = spec === layout.frontEngine ? layout.hingeX : 0;
  return { spec, pivot, unit: buildEngineUnit(spec, m, pivot) };
});
const trucks = [[wheels.leadingRadius, layout.leadingTruck], [wheels.trailingRadius, layout.trailingTruck]].map(([r, t]) => {
  const truck = buildBogieTruck(r, t.axleOffsets, m, 'articulated_chassis');
  truck.group.position.x = t.kingpinX;
  return truck;
});
const road = buildTrackSystem(m);
const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) < tol, `${msg}: ${a} vs ${b}`);
const world = obj => obj.getWorldPosition(new T.Vector3());

test('Centipede length, seven axles, swivel truck and travel-dependent signed wheel rotation', () => {
  const { body, wheelsets, truck } = tender;
  assert.equal(wheelsets.length, 7);
  assert.equal(truck.wheelsets.length, 2);
  assert.equal(layout.tender.length, 14.8);
  const a = solveArticulation(0);
  tender.update(0, 0, a, 0);
  const bounds = new T.Box3().setFromObject(body, true);
  close(bounds.min.x, layout.boiler.tenderFrontX - layout.tender.length, .025, 'rear knuckle');
  close(body.position.x, layout.boiler.tenderFrontX, 1e-6, 'front drawgear');
  for (const blend of [0, .5, 1]) {
    const art = solveArticulation(blend);
    tender.update(.1, 2, art, 0);
    wheelsets.forEach((ws, i) => {
      const axles = [layout.tender.truckCenter - layout.tender.truckHalfBase, layout.tender.truckCenter + layout.tender.truckHalfBase, ...layout.tender.fixedAxles];
      const p = art.trackPoint(layout.boiler.tenderFrontX - axles[i]);
      const w = world(ws);
      assert.ok(Math.hypot(w.x - p.x, w.z - p.z) < .007);
      close(ws.rotation.z, -.2 / layout.tender.wheelRadius, 1e-8, 'forward rolling');
    });
    tender.update(.1, -2, art, 0);
    for (const ws of wheelsets) close(ws.rotation.z, 0, 1e-8, 'reverse rolling');
  }
});

test('Measured treads touch rail head on all 19 axles, both sides (flanges clear the head)', () => {
  const art = solveArticulation(0);
  tender.update(0, 0, art, 0);
  for (const { unit, spec } of engines) unit.updateKinematics(solveEngineUnitKinematics(spec, 0, .6), {}, {}, false);
  road.update(0, 0, art, false);
  const railMeshes = road.group.children.filter(o => o.material === m.railHeadSteel);
  const roots = [...engines.map(e => e.unit.root), ...trucks.map(t => t.group), tender.root];
  const axles = [...layout.frontEngine.driverXs, ...layout.rearEngine.driverXs, ...trucks.flatMap(t => t.wheelsets.map(w => world(w).x)), ...tender.wheelsets.map(w => world(w).x)];
  assert.equal(axles.length, 19);
  for (const root of roots) root.updateMatrixWorld(true);
  road.group.updateMatrixWorld(true);
  const wheelMeshes = [];
  for (const root of roots) root.traverse(o => { if (o.material === m.wheelTireSteel) wheelMeshes.push(o); });
  const ray = new T.Raycaster(), dir = new T.Vector3(0, 1, 0);
  // Probe real exterior geometry from below. Rail top is measured independently.
  for (const x of axles) for (const side of [-1, 1]) {
    const z = track.railCenterHalf * side;
    ray.set(new T.Vector3(x, -.1, z), dir);
    const tire = ray.intersectObjects(wheelMeshes, false)[0];
    assert.ok(tire, `missing tyre at ${x},${z}`);
    ray.set(new T.Vector3(x, .1, z), new T.Vector3(0, -1, 0));
    const rail = ray.intersectObjects(railMeshes, false)[0];
    assert.ok(rail);
    close(tire.point.y, rail.point.y, .005, 'tread/rail');
  }
});

test('Rendered rod eyes close on their solver pins for both sides, units, directions and curve', () => {
  const fields = {
    mainRod: ['mainPin', 'crosshead'], eccCrank: ['mainPin', 'eccentricPin'], eccRod: ['eccentricPin', 'linkTail'],
    radiusRod: ['dieBlock', 'radiusRodPin'], combLever: ['valveStemPin', 'combBottomPin'], unionLink: ['dropArmPin', 'combBottomPin'],
    liftArm: ['liftArmPivot', 'liftArmTip'], liftLink: ['liftArmTip', 'liftLinkAttach']
  };
  const local = new T.Vector3(), expected = new T.Vector3(), matrix = new T.Matrix4();
  for (const { spec, pivot, unit } of engines) for (const blend of [0, 1]) {
    unit.root.rotation.y = pivot ? solveArticulation(blend).frontYaw : 0;
    for (const dir of [-1, 1]) for (let i = 0; i < 64; i++) {
      const kin = solveEngineUnitKinematics(spec, dir * i * Math.PI / 32, dir * .60);
      unit.updateKinematics(kin, {}, {}, false);
      unit.root.updateMatrixWorld(true);
      // Read the same GPU instance transforms used by Three in the colour pass.
      const centres = [];
      unit.root.traverse(obj => {
        if (!obj.isInstancedMesh || obj.userData.partId !== 'walschaerts_gear' || obj.material !== m.polishedSteel) return;
        for (let j = 0; j < obj.count; j++) {
          obj.getMatrixAt(j, matrix);
          centres.push(new T.Vector3().setFromMatrixPosition(matrix).applyMatrix4(obj.matrixWorld));
        }
      });
      for (const side of ['left', 'right']) {
        const gears = unit.gearSides[side], k = kin[side];
        for (const [name, keys] of Object.entries({ ...fields, couplingRod: ['rear', 'front'] })) {
          const rod = gears[name];
          keys.forEach((key, end) => {
            const pt = key === 'front' ? k.crankPins[0] : key === 'rear' ? k.crankPins[3] : k[key];
            expected.set(pt.x - pivot, pt.y, rod.position.z).applyMatrix4(unit.root.matrixWorld);
            rod.children[end + 1].getWorldPosition(local);
            assert.ok(local.distanceTo(expected) < .002, `${spec.id}/${side}/${name}: ${local.distanceTo(expected)}`);
            assert.ok(centres.some(v => v.distanceToSquared(expected) < .002 ** 2), 'missing rendered eye at pin');
            assert.ok(Math.abs(rod.position.z) > Z.wheelOuterFace);
          });
        }
        // Crank boss in wheel coordinates, independently of the rod solver.
        const axle = unit.wheelsets[spec.mainAxleIndex];
        local.set(side === 'right' ? BIG_BOY_SPECS.cylinder.crankRadius : 0, side === 'left' ? -BIG_BOY_SPECS.cylinder.crankRadius : 0, gears.couplingRod.position.z).applyMatrix4(axle.matrixWorld);
        expected.set(k.mainPin.x - pivot, k.mainPin.y, gears.couplingRod.position.z).applyMatrix4(unit.root.matrixWorld);
        assert.ok(local.distanceTo(expected) < .002);
      }
    }
  }
});

test('Cylinder saddles join frame, cylinder shell and lower boiler envelope', () => {
  boiler.root.updateMatrixWorld(true);
  for (const { unit, spec } of engines) {
    unit.root.rotation.y = 0;
    unit.root.updateMatrixWorld(true);
    const frame = new T.Box3().setFromObject(unit.frame, true);
    for (const cyl of [unit.rightCyl, unit.leftCyl]) {
      const saddle = new T.Box3().setFromObject(cyl.saddle, true);
      const shell = new T.Box3().setFromObject(cyl.outerShellGroup, true);
      assert.ok(saddle.intersectsBox(frame) && saddle.intersectsBox(shell));
      const x = spec.cylinderX + (spec.id === 'front' ? -.39 : .08);
      const z = cyl === unit.rightCyl ? .4 : -.4;
      const ray = new T.Raycaster(new T.Vector3(x, 0, z), new T.Vector3(0, 1, 0));
      const hits = ray.intersectObject(boiler.root, true).filter(h => [m.smokeboxGraphite, m.boilerBlack].includes(h.object.material) && h.point.y > 1.8);
      ray.set(new T.Vector3(x, 2.3, z),new T.Vector3(0,-1,0));
      const shoe = ray.intersectObject(cyl.saddle,true)[0];
      assert.ok(shoe && hits.length && hits[0].point.y <= shoe.point.y, 'Sliding shoe must reach the boiler beside the exhaust passage');
    }
  }
});
const { buildBigBoy } = await import('../bb-model.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
test('Moving exterior stays within budget, including the first shadow update on a curve', () => {
  const scene = new T.Scene(), train = buildBigBoy(scene, m), physics = new BigBoyPhysics();
  const state = { boilerCutaway: false, cylinderCutaway: false, xray: false, thermoOverlay: false, rollerStand: false };
  train.applyModes(state);
  train.update(.035, 1, physics.step(.035, state), solveArticulation(1), state);
  let calls = 2, triangles = 3; // Studio floor and the AA/output triangle.
  let colourCalls = calls, movingTyreShadows = 0;
  scene.traverseVisible(o => {
    if (!o.isMesh) return;
    colourCalls++;
    if (o.isInstancedMesh && o.castShadow && o.material !== m.coal) {
      assert.equal(o.material, m.wheelTireSteel, 'spinning detail entered the static shadow map');
      movingTyreShadows++;
    }
    const passes = o.castShadow ? 2 : 1;
    calls += passes;
    const instances = o.isInstancedMesh ? o.count : (o.geometry.isInstancedBufferGeometry ? o.geometry.instanceCount : 1);
    triangles += passes * (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * instances;
  });
  assert.ok(calls < 370, `draws including shadows: ${calls}`);
  assert.ok(colourCalls < 255, `draws with the cached shadow map: ${colourCalls}`);
  assert.ok(movingTyreShadows > 0);
  assert.ok(triangles < 1200000, `exterior triangles: ${triangles}`);
  assert.ok(modelQuality({ deviceMemory: 2 }).shadowSize < modelQuality({ deviceMemory: 8 }).shadowSize);
});
test('Cab windshields are recessed in open frames on both sides of the backhead', () => {
  const cab = buildCab(m, [], []);
  cab.updateMatrixWorld(true);
  const x = layout.boiler.cabFrontX;
  for (const z of [-1.17, 1.17]) {
    const scan = y => new T.Raycaster(new T.Vector3(x + .3, y, z), new T.Vector3(-1, 0, 0), 0, .48)
      .intersectObject(cab, true);
    const pane = scan(3.98), sill = scan(3.625);
    assert.ok(pane.length && pane.every(hit => hit.object.material === m.cabWindowGlass));
    assert.equal(sill[0].object.material, m.castSteel);
    assert.ok(sill[0].point.x - pane[0].point.x > .06);
  }
});
test('Cut and X-ray expose the tube bank and correct cylinder and tender surfaces', () => {
  const tubeBank = boiler.root.getObjectByProperty('material', m.fireTubeSteel);
  const visible = obj => { while (obj) { if (!obj.visible) return false; obj = obj.parent; } return true; };
  for (const mode of ['cut', 'xray', 'exterior']) {
    boiler.setBoilerCutaway(mode === 'cut');
    boiler.setXRay(mode === 'xray');
    tender.setMode(mode === 'cut', mode === 'xray');
    assert.equal(visible(tubeBank), mode !== 'exterior');
    for (const { unit } of engines) {
      unit.setCylinderCutaway(mode === 'cut');
      assert.equal(visible(unit.rightCyl.cutawayRefs.pistonGroup), mode === 'cut');
      assert.equal(visible(unit.rightCyl.outerShellGroup), mode !== 'cut');
    }
    const coal = tender.body.getObjectByProperty('material', m.coal);
    if (mode === 'exterior') assert.ok(coal && visible(coal));
    if (mode === 'cut') {
      let clipped = 0;
      tender.body.traverseVisible(o => { if (o.material?.clippingPlanes?.length) clipped++; });
      assert.ok(clipped > 0);
    }
  }
});

const { suspension } = await import('../bb-model-wheels.js');
const { createJourney } = await import('../bb-route.js');
test('Leaf spring buckle seats on the bearing; both ends of each shackle meet transverse pins', () => {
  for (const [y, z, lift] of [
    [wheels.leadingRadius, 0.933],
    [wheels.trailingRadius, 0.933],
    [layout.tender.wheelRadius, 0.945],
    [wheels.driverRadius, Z.frameHalf, 0.62]
  ])
    for (const sign of [-1, 1]) {
      const rig = new T.Group(),
        spring = suspension(rig, m, 1, y, sign * z, lift);
      rig.updateMatrixWorld(true);
      const bounds = (object) => new T.Box3().setFromObject(object, true);
      close(bounds(spring.bearing).max.y, bounds(spring.buckle).min.y, 0.005, 'buckle contact');
      const end = (o, i) => o.localToWorld(new T.Vector3(0, i * 0.5, 0));
      for (const { strap, eye, pivot, bracket } of spring.hangers)
        for (const [i, pin] of [
          [-1, eye],
          [1, pivot]
        ]) {
          const axle = new T.Line3(end(pin, -1), end(pin, 1)),
            tip = end(strap, i);
          assert.ok(axle.closestPointToPoint(tip, true, new T.Vector3()).distanceTo(tip) < 0.005);
          if (pin === pivot) {
            const axis = axle.delta(new T.Vector3()).normalize();
            assert.ok(new T.Raycaster(axle.start, axis, 0, axle.distance()).intersectObject(bracket).length);
          }
        }
    }
});

test('Drawbar eyes meet their own vehicle pins through positive and negative curves', () => {
  const trip = createJourney();
  for (const art of [
    solveArticulation(0),
    solveArticulation(1),
    ...Array.from({ length: 161 }, () => trip.advance(3, 1, false))
  ]) {
    tender.update(0.01, 1, art, 1);
    tender.root.updateMatrixWorld(true);
    const { drawbar, locoPin, tenderPin } = tender.gear;
    for (const [x, pin] of [
      [0, locoPin],
      [1, tenderPin]
    ]) {
      const end = drawbar.localToWorld(new T.Vector3(x, 0, 0));
      assert.ok(end.distanceTo(world(pin)) < 0.005);
    }
  }
});

test('Coal cross section fills the sloping hopper from floor to crest; stationary screws hold phase', () => {
  const { face, auger } = tender;
  tender.setMode(true, false);
  assert.equal(face.visible, true);
  const p = face.geometry.attributes.position,
    h = [];
  for (let i = 0; i < p.count; i += 19) {
    assert.ok(p.getY(i) < 2.67);
    h.push(p.getY(i + 18) - p.getY(i));
  }
  assert.ok(Math.max(...h) > 1.7 && h.at(-1) < h[24] - 0.6);
  const art = solveArticulation(0),
    phase = auger.rotation.x;
  tender.update(0.3, 0, art, 5);
  tender.update(0, 4, art, 5);
  assert.equal(auger.rotation.x, phase);
  tender.update(0.3, 4, art, 5);
  assert.ok(auger.rotation.x > phase);
  tender.setMode(false, false);
  assert.equal(face.visible, false);
});

test('Track recycling keeps the same surveyed sleeper fixed as the locomotive crosses chunk boundaries', () => {
  const trip = createJourney(),
    ties = road.group.children.find((o) => o.material === m.sleeperWood);
  const spacing = track.sleeperSpacing;
  for (const distance of [0, 15, 17.9, 17.95, 21, -0.08, -18.05, 78.4, 672.4]) {
    const art = trip.advance(distance - trip.distance, 1, false);
    road.update(0, 0, art, false);
    road.group.updateMatrixWorld(true);
    const station = Math.round(distance / spacing) * spacing;
    const expected = art.trackPoint(layout.rearEngine.midX + station - distance);
    let error = Infinity;
    for (let i = 0; i < ties.count; i++) {
      const transform = new T.Matrix4();
      ties.getMatrixAt(i, transform);
      const p = new T.Vector3().setFromMatrixPosition(transform).applyMatrix4(ties.matrixWorld);
      error = Math.min(error, Math.hypot(expected.x - p.x, expected.z - p.z));
    }
    assert.ok(error < 0.001);
  }
});

test('Mesas keep their surveyed positions when a cell recycles or the train reverses', async () => {
  const { buildDesert } = await import('../bb-desert.js');
  const scene = new T.Scene(),
    desert = buildDesert(scene),
    trip = createJourney();
  let reference;
  for (const s of [0, 47.97, 48.02, 98, -0.1, -48.12, 0]) {
    const art = trip.advance(s - trip.distance, 1, false);
    desert.update(art);
    scene.updateMatrixWorld(true);
    const rocks = desert.root.children[0],
      matrix = new T.Matrix4(),
      pts = [];
    for (let i = 0; i < rocks.count; i++) {
      rocks.getMatrixAt(i, matrix);
      const p = new T.Vector3().setFromMatrixPosition(matrix).applyMatrix4(rocks.matrixWorld);
      p.x -= layout.rearEngine.midX;
      p.applyAxisAngle(new T.Vector3(0, 1, 0), art.frame.origin.yaw);
      p.x += art.frame.origin.x;
      p.z += art.frame.origin.z;
      pts.push(p);
    }
    reference ??= pts[Math.floor(pts.length / 2)];
    assert.ok(pts.some((p) => p.distanceTo(reference) < 0.001));
  }
});

test('Roller pedestals meet each driving tyre in a bend while drums turn and sleepers stay fixed', () => {
  const trip = createJourney();
  trip.visitCurve();
  const art = trip.advance(7, 0.035, true);
  road.update(0.035, 7, art, true);
  road.group.updateMatrixWorld(true);
  const stand = road.group.children.find((o) => o.isGroup);
  const drivers = [...layout.rearEngine.driverXs, ...layout.frontEngine.driverXs];
  const pedestals = stand.children.filter(o => o.isGroup);
  assert.equal(pedestals.length, drivers.length);
  for (const [index, x] of drivers.entries()) {
    const pedestal = pedestals[index],
      p = world(pedestal);
    const yaw = index < 4 ? 0 : art.frontYaw;
    close(p.x, layout.hingeX + (x - layout.hingeX) * Math.cos(yaw), 0.001, 'roller x');
    close(p.z, -(x - layout.hingeX) * Math.sin(yaw), 0.001, 'roller z');
    const axle = pedestal.children.find((o) => o.isGroup),
      phase = axle.rotation.z;
    road.update(0.035, 7, art, true);
    assert.ok(axle.rotation.z > phase);
  }
  const bed = road.group.children.find(o => o.material?.clipIntersection);
  assert.ok(bed.material.clippingPlanes.every(p => p.distanceToPoint(new T.Vector3(-3,0,0)) < 0));
  assert.ok(bed.material.clippingPlanes.some(p => p.distanceToPoint(new T.Vector3(-18,0,0)) > 0));
  road.update(0,0,art,false);
  assert.equal(bed.material, m.ballast);
  assert.equal(trip.distance, 78);
});

test('Arch tubes seat against the brick soffit; stoker flights have radial clearance inside the trough', async () => {
  const { buildFirebox } = await import('../bb-firebox.js');
  const hearth = buildFirebox(m),
    B = layout.boiler,
    x = B.fireboxFrontX - 1.42;
  hearth.root.updateMatrixWorld(true);
  const width = B.fireboxWidth/2-.085;
  for (const [group, sign] of [[hearth.root.children[0],-1],[hearth.near,1]]) {
    const solids = sign > 0 ? [...group.children,...hearth.ring.children] : group.children;
    const brick = solids.filter(o=>o.material.emissive?.getHex() === 0xff9a32);
    const tubes = solids.filter(o=>o.material.name==='arch-tube');
    const bounds = new T.Box3().setFromObject(brick[0]);
    close(sign<0 ? bounds.min.z : bounds.max.z, sign*width, .001, 'side sheet');
    const underside = z => new T.Raycaster(new T.Vector3(x,2.1,z),new T.Vector3(0,1,0)).intersectObjects(brick)[0].point.y;
    assert.ok(underside(sign*.015)-underside(sign*(width-.015)) > .62);
    for(const frac of [.25,.75]) {
      const z=sign*(width*frac+.004); // Probe the brick beside its recessed mortar joint.
      for(const dx of [.19,1.42,2.91]){
        const xx=B.fireboxFrontX-dx;
        const steel=new T.Raycaster(new T.Vector3(xx,4.4,z),new T.Vector3(0,-1,0)).intersectObjects(tubes)[0];
        const hot=new T.Raycaster(new T.Vector3(xx,2.1,z),new T.Vector3(0,1,0)).intersectObjects(brick)[0];
        assert.ok(steel && hot);
        close(steel.point.y,hot.point.y,.005,'tube contact');
      }
    }
  }
  // Probe the front and back faces of the actual voussoirs. The visible free
  // end is one transverse plane from springer to keystone, in both courses.
  for (const side of [-1, 1]) {
    const solids = (
      side > 0 ? [...hearth.near.children, ...hearth.ring.children] : hearth.root.children[0].children
    ).filter((o) => o.material.map && o.material !== m.coalBed);
    for (const z of [0.06, 0.34, 0.57, 0.93, 1.19].map((z) => side * z)) {
      const radius = (width ** 2 + 0.67 ** 2) / (2 * 0.67);
      const crown = 2.34 + 0.67 - radius + Math.sqrt(radius ** 2 - z * z);
      for (const [from, dir, end] of [
        [B.fireboxFrontX + 0.02, -1, B.fireboxFrontX],
        [B.fireboxFrontX - 3.2, 1, B.fireboxFrontX - 3.164]
      ]) {
        const y = crown + (B.fireboxFrontX - end) * 0.16 + 0.11;
        const hit = new T.Raycaster(new T.Vector3(from, y, z), new T.Vector3(dir, 0, 0)).intersectObjects(
          solids
        )[0];
        assert.ok(hit);
        close(hit.point.x, end, 0.001, 'transverse end');
      }
    }
  }
  // The cut removes the near wall down to the grate, including its rear
  // strip. The firebed must remain visible below the retained masonry.
  const sightLine = new T.Raycaster(new T.Vector3(B.fireboxFrontX - 2.98, B.fireboxGrateY + 0.39, 3),
    new T.Vector3(0, 0, -1));
  assert.equal(sightLine.intersectObject(hearth.ring, true).length, 0);
  const trough = hearth.root.children.find((o) => o.geometry?.type === 'CylinderGeometry');
  let radius = 0;
  hearth.screw.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) radius = Math.max(radius, Math.hypot(p.getY(i), p.getZ(i)));
  });
  assert.ok(trough.geometry.parameters.radiusTop - radius > 0.03);
});


test('Visible wrapper stays have steel behind their feet in both section states', () => {
  const B=layout.boiler, down=new T.Vector3(), matrix=new T.Matrix4(), origin=new T.Vector3();
  for(const cut of [false,true]) {
    boiler.setBoilerCutaway(cut);
    boiler.root.updateMatrixWorld(true);
    const stays=[], sheets=[];
    boiler.root.traverseVisible(o=>{
      if(o.name==='firebox-stays')stays.push(o);
      if(o.isMesh && o.material===m.smokeboxGraphite)sheets.push(o);
    });
    assert.equal(stays.length,cut?1:2);
    for(const bolts of stays)for(let i=0;i<bolts.count;i++){
      bolts.getMatrixAt(i,matrix); origin.setFromMatrixPosition(matrix).applyMatrix4(bolts.matrixWorld);
      const side=Math.sign(origin.z);
      if(cut)assert.equal(side,-1);
      const from=origin.clone();from.z=side*(B.fireboxWidth/2+.1);
      const ray=new T.Raycaster(from,down.set(0,0,-side));
      const hit=ray.intersectObjects(sheets,false)[0];
      assert.ok(hit && Math.abs(hit.point.z-origin.z)<.005);
    }
  }
  boiler.setBoilerCutaway(false);
});
