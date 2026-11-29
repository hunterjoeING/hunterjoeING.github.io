import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from './model-fixture.mjs';
import { computeTurbineTelemetry, TURBINE_TOUR_STEPS } from '../wt-data.js?v=0.2.0';
import { brakeStatus, createBrakeControl, PARK_RPM } from '../wt-brake-control.js?v=0.2.0';
const T = await import('three');
const { frameTourContent } = await import('../wt-camera.js?v=0.2.0');
const { cableWaveSpeed } = await import('../wt-power-cables.js?v=0.2.0');

const all = (root, name) => root.getObjectsByProperty('name', name);
const box = node => new T.Box3().setFromObject(node, true);
const near = (a, b, eps = 1e-5) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const world = node => node.getWorldPosition(new T.Vector3());

// Recover the cross sections from the actual skinned vertices after yaw.
function sections(cable) {
  const rings = [], v = new T.Vector3();
  for (let i = 0; i < cable.geometry.attributes.position.count; i += 8) {
    const p = new T.Vector3();
    for (let j = 0; j < 8; j++) p.add(cable.localToWorld(cable.getVertexPosition(i + j, v)));
    rings.push(p.divideScalar(8));
  }
  return rings;
}

test('Pressure stays up during feathering, drops near standstill and fully releases before restart', () => {
  const drive = createBrakeControl(), running = computeTurbineTelemetry(12);
  drive.update(0, running);
  for (const wind of [27, 0, 1]) {
    const stop = computeTurbineTelemetry(wind), dt = 1 / 60;
    let previous = running.rotorRpm, pitch = running.pitchDeg, partial = false;
    for (let i = 0; i < 600; i++) {
      drive.update(dt, stop);
      assert.ok(stop.rotorRpm <= previous && stop.pitchDeg >= pitch);
      if (previous > PARK_RPM) near(stop.releasePressure, 1);
      if (stop.releasePressure > 0 && stop.releasePressure < 1) {
        partial = true; assert.ok(stop.rotorRpm <= PARK_RPM && stop.pitchDeg > 80);
      }
      if (i === 0) assert.ok(stop.rotorRpm > 14 && stop.pitchDeg < 10);
      if (stop.releasePressure === 0 && stop.rotorRpm > 0) assert.match(brakeStatus(stop), /läuft aus/);
      near(stop.generatorRpm, 92 * stop.rotorRpm);
      assert.equal(stop.powerKW, 0);
      previous = stop.rotorRpm; pitch = stop.pitchDeg;
    }
    assert.ok(partial && stop.brakeActive);
    assert.match(brakeStatus(stop), /Parkbremse geschlossen/);
    near(stop.rotorRpm, 0); near(stop.pitchDeg, 86);
    for (let i = 0; i < 360; i++) {
      drive.update(dt, running);
      if (running.releasePressure < 1) {
        near(running.rotorRpm, 0); near(running.powerMW, 0);
      }
    }
    near(running.releasePressure, 1); near(running.rotorRpm, 14.8);
    near(running.powerMW, running.alignedPower);
  }
  const lesson = TURBINE_TOUR_STEPS.find(s => s.lesson === 'brake');
  assert.equal(lesson.focusPart, 'brake'); assert.equal(lesson.viewMode, 'cutaway');
  assert.ok(computeTurbineTelemetry(lesson.demoWind).parkRequested);
});

test('HSS rings, calipers, pad gaps, coupling and hydraulic lines fit between gearbox and generator', () => {
  const m = build(), { root } = m, get = n => root.getObjectByName(n);
  const tel = computeTurbineTelemetry(12), stop = computeTurbineTelemetry(27);
  m.update(0, tel); root.updateMatrixWorld(true);
  const rings = all(root, 'Reibring').map(box).sort((a, b) => a.min.z - b.min.z);
  const shaft = world(get('Schnelle Welle')), disc = world(get('Bremsscheibe'));
  const coupling = box(get('Kupplung')), gear = box(get('Getriebewand'));
  const generator = all(root, 'Generatorläufer')[0].parent.children.find(o => o.geometry?.parameters?.radiusTop === .86);
  near(disc.x, shaft.x); near(disc.y, shaft.y);
  assert.ok(box(generator).max.z < coupling.min.z && coupling.max.z < rings[0].min.z && rings[1].max.z < gear.min.z);
  assert.equal(rings.length, 2); assert.ok(rings[0].max.z < rings[1].min.z);
  near(box(get('Scheibentopf')).max.z, rings[1].max.z);
  near(box(get('Scheibentopf')).min.z, box(get('Spannsatz')).max.z);
  assert.equal(get('Lüftungsstege').count, 32);
  assert.equal(get('Elastomerbuchsen').count, 8);
  assert.equal(all(root, 'Kupplungsflansch').length, 2);
  const saddles = all(root, 'Hydraulik-Bremssattel');
  assert.equal(saddles.length, 2);
  for (const saddle of saddles) {
    assert.ok(saddle.getObjectByName('Entlüftungsschraube'));
    assert.equal(all(saddle, 'Bremsbelag').length, 2);
  }
  for (const load of ['open', 'closed']) {
    if (load === 'closed') for (let i = 0; i < 230; i++) m.update(.05, stop);
    root.updateMatrixWorld(true);
    for (const saddle of saddles) {
      const sliding = saddle.getObjectByName('Schwimmsattel');
      near(sliding.position.z, load === 'open' ? 0 : -.026);
      const inlet = box(saddle.getObjectByName('Flexanschluss'));
      near(inlet.max.z, box(saddle.getObjectByName('Federspeicherzylinder')).min.z);
      near(inlet.min.z, disc.z - .358);
    }
    for (const pad of all(root, 'Bremsbelag')) {
      // Exclude the connected piston when measuring the lining's rubbing face.
      pad.geometry.computeBoundingBox();
      const bounds = pad.geometry.boundingBox.clone().applyMatrix4(pad.matrixWorld);
      const clearance = world(pad).z > disc.z ? bounds.min.z - rings[1].max.z : rings[0].min.z - bounds.max.z;
      near(clearance, load === 'open' ? .026 : 0);
      const vertices = pad.geometry.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        const p = pad.localToWorld(new T.Vector3().fromBufferAttribute(vertices, i));
        const r = Math.hypot(p.x - disc.x, p.y - disc.y);
        assert.ok(r > .231 && r < .46);
      }
    }
  }
  const gauge = get('Druckzeiger').parent, angle = gauge.rotation.z;
  const pads = all(root, 'Bremsbelag'), positions = pads.map(o => o.position.z);
  m.accident.start(0); m.update(.05, stop);
  assert.notEqual(gauge.rotation.z, angle); assert.notDeepEqual(pads.map(o => o.position.z), positions);
  m.accident.repair();
  assert.equal(gauge.rotation.z, angle); assert.deepEqual(pads.map(o => o.position.z), positions);
  const tank = box(get('Hydrauliktank'));
  near(tank.min.y, box(get('Maschinenträger')).max.y);
  for (const support of all(root, 'Konsolenfuß')) near(box(support).min.y, tank.min.y);
  const valves = all(root, 'Ventilanschluss'), fittings = all(root, 'Schlauchverschraubung');
  const hoses = all(root, 'Hydraulikleitung');
  assert.equal(hoses.length, 2);
  const obstacles = ['Bremsträger', 'Konsolenfuß', 'Azimutmotor', 'Azimutgetriebe', 'Getriebefuß', 'Pumpenmotor', 'Druckspeicher']
    .flatMap(name => all(root, name).map(box));
  const unit = box(get('Hydraulikaggregat'));
  for (const name of ['Getriebewand', 'Getriebedeckel', 'Azimutmotor', 'Azimutgetriebe', 'Bremsträger', 'Kupplung'])
    for (const o of all(root, name)) assert.ok(!unit.intersectsBox(box(o)), name);
  const firstLine = hoses[0].geometry.parameters.path.getSpacedPoints(160).map(p => hoses[0].localToWorld(p));
  for (const [i, o] of hoses.entries()) {
    const curve = o.geometry.parameters.path, points = curve.getSpacedPoints(128).map(p => o.localToWorld(p));
    near(points[0].y, box(valves[i]).max.y);
    near(points[0].x, world(valves[i]).x); near(points[0].z, world(valves[i]).z);
    near(points.at(-1).z, box(fittings[i]).min.z);
    near(points.at(-1).x, world(fittings[i]).x); near(points.at(-1).y, world(fittings[i]).y);
    for (const p of points) {
      for (const obstacle of obstacles) assert.ok(obstacle.distanceToPoint(p) > .014);
      if (i === 1) for (const q of firstLine) assert.ok(q.distanceTo(p) > 2 * .014);
      if (p.z > coupling.min.z - .014 && p.z < coupling.max.z + .014) assert.ok(Math.hypot(p.x - shaft.x, p.y - shaft.y) > .249 + .014);
      assert.ok(gear.distanceToPoint(p) > .014 && box(generator).distanceToPoint(p) > .014);
    }
  }
});

test('Three continuous phase jackets meet both glands and clear tower hardware throughout yaw', () => {
  const m = build(), { root } = m, get = n => root.getObjectByName(n);
  const cables = all(root, 'Phasenkabel'), glands = all(root, 'Kabeltülle'), ends = all(root, 'Umrichtereinführung');
  assert.equal(cables.length, 3); assert.equal(glands.length, 3); assert.equal(ends.length, 3);
  assert.equal(new Set(cables.map(c => c.material)).size, 1);
  const loom = get('Leistungskabel');
  assert.equal(loom.getObjectsByProperty('isPoints', true).length, 0);
  assert.ok(loom.getObjectsByProperty('isMesh', true).every(o => !o.geometry.type.includes('Sphere')));
  assert.ok(root.getObjectsByProperty('isMesh', true).every(o => !(o.geometry.type === 'SphereGeometry' && o.material.isMeshBasicMaterial)));
  m.update(0, computeTurbineTelemetry(12)); root.updateMatrixWorld(true);
  const obstacles = ['Leiterholm', 'Ausstiegsleiter', 'Steigschutzschiene', 'Lukenrahmen', 'Geöffnete Bodenluke', 'Seilaufhängung', 'Liftführungsseil']
    .flatMap(n => all(root, n).map(box));
  const cab = box(get('Service-Lift')); cab.min.y = box(get('Eingangspodest')).max.y;
  cab.max.y = box(get('Seilaufhängung')).min.y; obstacles.push(cab);
  const decks = ['Ausstiegspodest', 'Ruhepodest', 'Lukenboden'].flatMap(n => all(root, n));
  const probe = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, .12);
  const ductRadius = .028, shaft = world(get('Schnelle Welle'));
  near(box(get('Umrichter')).min.y, box(get('Eingangspodest')).max.y);
  const hoses = all(root, 'Hydraulikleitung').flatMap(o => o.geometry.parameters.path.getSpacedPoints(128).map(p => o.localToWorld(p)));
  for (let degrees = -90; degrees <= 90; degrees += 15) {
    const angle = degrees * Math.PI / 180;
    m.update(.03, computeTurbineTelemetry(12, angle, angle)); root.updateMatrixWorld(true);
    const paths = cables.map(sections);
    for (const [lane, path] of paths.entries()) {
      const start = glands[lane].localToWorld(new T.Vector3(0, 0, .022));
      const end = ends[lane].localToWorld(new T.Vector3(0, .033, 0));
      near(path[0].distanceTo(start), 0); near(path.at(-1).distanceTo(end), 0);
      for (let i = 1; i < path.length - 1; i++) {
        const p = path[i], prev = path[i - 1], next = path[i + 1];
        const a = prev.clone().sub(p), b = next.clone().sub(p);
        const curvature = 2 * a.clone().cross(b).length() / (a.length() * b.length() * prev.distanceTo(next));
        assert.ok(curvature < 1 / .19, 'bend radius at ' + i);
        for (const bb of obstacles) assert.ok(bb.distanceToPoint(p) > ductRadius);
        if (p.y < -.73 && p.y > -1.48) assert.ok(Math.hypot(p.x, p.z) + ductRadius < .66);
        if (lane > 0) for (const other of paths[lane - 1].slice(Math.max(0, i - 16), i + 17))
          assert.ok(p.distanceTo(other) > 2 * ductRadius);
        if (degrees === 0 && p.y > -.72) {
          for (const q of hoses) assert.ok(q.distanceTo(p) > ductRadius + .014);
          for (const name of ['Bremsträger', 'Federspeicherzylinder', 'Konsolenfuß', 'Hydraulikaggregat'])
            for (const o of all(root, name)) assert.ok(box(o).distanceToPoint(p) > ductRadius);
          if (p.z > -1.64 && p.z < -.30) assert.ok(Math.hypot(p.x - shaft.x, p.y - shaft.y) > .11 + ductRadius);
          if (p.z < -1.495 + ductRadius) assert.ok(Math.hypot(p.x, p.y - .25) > .86 + ductRadius);
        }
      }
      for (const deck of decks) {
        const top = box(deck).max.y, i = path.findIndex(p => p.y < top);
        const t = (top - path[i - 1].y) / (path[i].y - path[i - 1].y);
        const p = path[i - 1].clone().lerp(path[i], t);
        for (let j = 0; j < 8; j++) {
          probe.ray.origin.set(p.x + ductRadius * Math.cos(j * Math.PI / 4), top + .035, p.z + ductRadius * Math.sin(j * Math.PI / 4));
          assert.equal(probe.intersectObject(deck, false).length, 0, deck.name);
        }
      }
    }
  }
});

test('The same PBR jacket carries a load-dependent travelling wave in all three inspection modes', () => {
  const m = build(), cable = m.root.getObjectByName('Phasenkabel'), shader = { ...T.ShaderLib.standard, uniforms: {} };
  cable.material.onBeforeCompile(shader);
  const { cableLight, cablePhase } = shader.uniforms;
  assert.match(shader.vertexShader, /vCableDistance=cableDistance/);
  assert.match(shader.fragmentShader, /totalEmissiveRadiance\+=/);
  const lengths = cable.geometry.attributes.cableDistance;
  for (let i = 8; i < lengths.count; i += 8) assert.ok(lengths.getX(i) > lengths.getX(i - 8));
  near(cableWaveSpeed(0), 0); near(cableWaveSpeed(3.6), 1.28);
  for (const wind of [4, 8, 12]) {
    const t = computeTurbineTelemetry(wind);
    const before = cablePhase.value; m.update(.02, t);
    near(cablePhase.value - before, .02 * cableWaveSpeed(t.powerMW));
    assert.ok(cableLight.value > 0);
  }
  assert.ok(cableWaveSpeed(.2) < cableWaveSpeed(1) && cableWaveSpeed(1) < cableWaveSpeed(3.6));
  for (const mode of ['normal', 'cutaway', 'xray']) {
    m.setViewMode(mode); m.update(.25, computeTurbineTelemetry(12));
    assert.ok(cable.visible && cableLight.value > 0 && cableLight.value < 1);
  }
  const phase = cablePhase.value;
  m.update(.05, computeTurbineTelemetry(27)); near(cableLight.value, 0); near(cablePhase.value, phase);
  m.setFlowVisible(false); m.update(.05, computeTurbineTelemetry(12)); near(cableLight.value, 0);
});

test('The brake lesson leaves a sightline to the disc, jaws, hoses, power pack and coupling above the card', () => {
  const model = build(), lesson = TURBINE_TOUR_STEPS.find(s => s.lesson === 'brake');
  model.setViewMode(lesson.viewMode);
  model.update(.25, computeTurbineTelemetry(lesson.demoWind));
  model.root.updateMatrixWorld(true);
  const camera = new T.PerspectiveCamera(42), probe = new T.Raycaster(), solids = [];
  camera.position.fromArray(lesson.cameraPos); camera.lookAt(...lesson.cameraTarget); camera.updateMatrixWorld();
  model.root.traverseVisible(o => { if (o.isMesh && o.material.opacity > .8) solids.push(o); });
  for (const [w, h, top, bottom] of [[912, 740, 58, 407], [390, 700, 104, 337]]) {
    frameTourContent(camera, w, h, top, bottom);
    for (const name of ['Reibring', 'Hydraulik-Bremssattel', 'Hydraulikleitung', 'Hydraulikaggregat', 'Kupplungsflansch']) {
      const faces = new Set();
      for (const part of all(model.root, name)) part.traverse(o => { if (o.isMesh) faces.add(o); });
      let seen = false;
      for (const o of faces) {
        const vertices = o.geometry.attributes.position;
        for (let j = 0; j < vertices.count; j += Math.max(1, Math.floor(vertices.count / 40))) {
          const p = o.localToWorld(new T.Vector3().fromBufferAttribute(vertices, j));
          const ndc = p.clone().project(camera), row = (1 - ndc.y) * h / 2;
          if (Math.abs(ndc.x) > .99 || row <= top || row >= bottom) continue;
          probe.set(camera.position, p.sub(camera.position).normalize());
          if (faces.has(probe.intersectObjects(solids, false)[0]?.object)) { seen = true; break; }
        }
        if (seen) break;
      }
      assert.ok(seen, name + ' at ' + w);
    }
  }
});
