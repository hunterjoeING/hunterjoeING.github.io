import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';
const T = await import('three');
const { buildFirebox } = await import('../bb-firebox.js');
const { stokerEngine } = await import('../bb-stoker.js');
const { buildBackhead } = await import('../bb-backhead.js');
const { buildCabInstruments } = await import('../bb-cab-instruments.js');
const { buildBoilerAndSuperstructure } = await import('../bb-model-boiler.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { solveArticulation } = await import('../bb-kinematics.js');
const m = materials();

function touching(a, b) {
  if (!a.box.intersectsBox(b.box)) return false;
  const direction = new T.Vector3(),
    hit = new T.Vector3(),
    ray = new T.Ray();
  function pierces(tri, other) {
    const corners = [tri.a, tri.b, tri.c];
    for (let i = 0; i < 3; i++) {
      const start = corners[i],
        length = direction.subVectors(corners[(i + 1) % 3], start).length();
      if (length < 0.0001) continue;
      ray.set(start, direction.multiplyScalar(1 / length));
      if (ray.intersectTriangle(other.a, other.b, other.c, false, hit)) {
        const d = hit.distanceTo(start);
        if (d > 0.0001 && d < length - 0.0001) return true;
      }
    }
    return false;
  }
  for (const ta of a.triangles)
    for (const tb of b.triangles)
      if (ta.box.intersectsBox(tb.box) && (pierces(ta, tb) || pierces(tb, ta))) return true;
  // Edge tests alone miss a short pipe entirely buried inside a gauge body.
  const inside = (shell, part) => {
    if (!shell.box.containsBox(part.box)) return false;
    const start = part.triangles[0].a;
    ray.set(start, new T.Vector3(1, 0.217, 0.463).normalize());
    const crossings = new Set();
    for (const t of shell.triangles)
      if (ray.intersectTriangle(t.a, t.b, t.c, false, hit)) {
        const distance = start.distanceTo(hit);
        if (distance > 0.0001) crossings.add(Math.round(distance * 1e5));
      }
    return crossings.size % 2 === 1;
  };
  return inside(a, b) || inside(b, a);
}

test('Backhead appliances, handles at both travel limits, casings and their pipes clear neighbouring assemblies', () => {
  const parts = [];
  function survey(id, nodes) {
    // Sheet penetrations, bolts and mounts are intentional connections to the wall.
    if (id === 'structure') return;
    if (id === 'automatic' || id === 'independent') id = 'brakes';
    for (const node of nodes) {
      node.updateWorldMatrix(true, true);
      node.traverse((o) => {
        if (!o.isMesh) return;
        const geo = o.geometry,
          a = geo.attributes.position,
          ix = geo.index;
        const vertices = Array.from({ length: a.count }, (_, i) =>
          new T.Vector3().fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld)
        );
        const triangles = [];
        for (let i = 0; i < (ix?.count ?? a.count); i += 3) {
          const v = [0, 1, 2].map((j) => vertices[ix ? ix.getX(i + j) : i + j]);
          triangles.push({ a: v[0], b: v[1], c: v[2], box: new T.Box3().setFromPoints(v) });
        }
        parts.push({ id, triangles, box: new T.Box3().setFromPoints(vertices) });
      });
    }
  }
  buildBackhead(new T.Group(), m, survey);
  buildCabInstruments(m, survey);
  buildFirebox(m, survey);
  stokerEngine(new T.Group(), new T.Group(), new T.Group(), m, survey);
  const hits = new Set();
  for (let i = 0; i < parts.length; i++)
    for (let j = i + 1; j < parts.length; j++) {
      const a = parts[i],
        b = parts[j],
        key = [a.id, b.id].sort().join(' / ');
      if (a.id !== b.id && touching(a, b)) hits.add(key);
    }
  assert.ok(parts.length > 300);
  assert.deepEqual([...hits], []);
});

const boiler = buildBoilerAndSuperstructure(m),
  pose = solveArticulation(0);
const telemetry = new BigBoyPhysics().step(0.016);
const b = (await import('../specs.js')).BIG_BOY_SPECS.layout.boiler;

test('Looking through either front window, the steel wrapper screens the section water', () => {
  const water = [];
  boiler.root.traverse((o) => {
    if (o.name === 'firebox-water') water.push(o);
  });
  for (const [cut, xray] of [
    [false, false],
    [true, false],
    [false, true]
  ]) {
    boiler.setBoilerCutaway(cut);
    boiler.setXRay(xray);
    boiler.update(0, 0, telemetry, pose, false, true);
    boiler.root.updateMatrixWorld(true);
    const metal = [];
    boiler.root.traverseVisible((o) => {
      if (o.isMesh && o.material === m.smokeboxGraphite) metal.push(o);
    });
    let screened = 0;
    for (const side of [-1, 1]) {
      const origin = new T.Vector3(-12.44, 3.79, 0.65 * side);
      for (let y = 3.67; y < 4.27; y += 0.055)
        for (let z = 0.975; z < 1.38; z += 0.035) {
          const direction = new T.Vector3(b.cabFrontX, y, z * side).sub(origin).normalize();
          const ray = new T.Raycaster(origin, direction);
          const inside = ray.intersectObjects(water, false)[0];
          if (!inside) continue;
          const skin = ray.intersectObjects(metal, false)[0];
          assert.ok(
            skin && skin.distance <= inside.distance + 0.001,
            `window y=${y} z=${z * side} cut=${cut} xray=${xray}`
          );
          screened++;
        }
    }
    assert.ok(screened > 10, 'sampled window rays aimed at the water jacket');
  }
});

test('The upright conveyor pipe and socket finish below the firing aperture', async () => {
  const hearth = buildFirebox(m);
  const pts = [],
    p = new T.Vector3();
  hearth.root.updateMatrixWorld(true);
  hearth.housing[1].traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry,
      a = g.attributes.position;
    for (const ring of g.userData.pipeRings ?? []) {
      if (ring.id !== 'stoker-distributor' && ring.id !== 'stoker-elevator') continue;
      // The batched material retains the complete continuous pipe between its end rings.
      const ends = g.userData.pipeRings.filter((r) => r.id === ring.id).flatMap((r) => r.indices);
      for (let i = Math.min(...ends); i <= Math.max(...ends); i++) {
        p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
        pts.push(p.clone());
      }
    }
  });
  assert.ok(pts.length > 60);
  assert.ok(Math.max(...pts.map((v) => v.y)) < 2.275);
  assert.ok(pts.every((v) => v.x < b.cabFrontX - 0.4));
  const boards = [];
  buildBackhead(new T.Group(), m, (_, nodes) => {
    for (const n of nodes)
      if (n.material === m.sleeperWood) {
        n.updateWorldMatrix(true, false);
        boards.push(n);
      }
  });
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 0.15);
  for (let i = 0; i < 32; i++) {
    const angle = (i * Math.PI) / 16;
    ray.ray.origin.set(b.cabFrontX - 0.66 + 0.15 * Math.cos(angle), 2.16, -0.205 + 0.15 * Math.sin(angle));
    assert.equal(ray.intersectObjects(boards, false).length, 0, 'floorboards clear the conveyor socket');
  }
  ray.ray.origin.x = b.cabRearX + 0.24;
  assert.ok(ray.intersectObjects(boards, false).length > 0, 'the rest of the wooden floor is present');
});

test('Open firing door exposes the same fire to rays from the cab and the rear exterior', () => {
  boiler.setBoilerCutaway(false);
  boiler.setXRay(false);
  const fire = boiler.root.getObjectByName('grate-fire-volume');
  for (const [x, y, z, interior] of [
    [-13.32, 3.35, 0.04, true],
    [-13.78, 3.32, -0.17, false]
  ]) {
    const from = new T.Vector3(x, y, z),
      toward = new T.Vector3(b.cabFrontX - 0.3, 2.54, 0).sub(from).normalize();
    const ray = new T.Raycaster(from, toward);
    const view = new T.PerspectiveCamera(40, 1.7, 0.12, 480);
    view.position.copy(from);
    view.lookAt(from.clone().add(toward));
    view.updateMatrixWorld();
    for (const door of [false, true]) {
      boiler.update(0, 0, { ...telemetry, cab: { ...telemetry.cab, door } }, pose, false, interior);
      boiler.root.updateMatrixWorld(true);
      const visible = [];
      boiler.root.traverseVisible((o) => {
        if (o.isMesh) visible.push(o);
      });
      assert.equal(visible.includes(fire), door);
      if (!door) continue;
      assert.ok(ray.intersectObject(fire, false).length > 0);
      const volume = new T.Box3().setFromObject(fire);
      const entry = ray.ray.intersectBox(volume, new T.Vector3());
      const opaque = ray.intersectObjects(
        visible.filter((o) => !o.material.transparent && o.material.depthWrite),
        false
      )[0];
      assert.ok(
        entry && opaque && opaque.distance - ray.ray.origin.distanceTo(entry) > 0.15,
        'the backhead and elevator leave a visible length of gas in front of the opaque depth'
      );
      assert.ok(
        new T.Frustum()
          .setFromProjectionMatrix(view.projectionMatrix.clone().multiply(view.matrixWorldInverse))
          .intersectsObject(fire)
      );
    }
  }
});

test('Finale includes the documented Louviers and Gardners accidents and identifies the fictional Big Boy scene', async () => {
  const { accidentHistory } = await import('../bb-explosion-data.js');
  for (const [text, terms] of [
    [accidentHistory[0], ['keiner der 25 Big Boys', '1941 und 1944', 'Lehrbeispiel']],
    [accidentHistory[1], ['19. Oktober 1952', 'Louviers', 'Colorado', '3703', '15 mph', 'Vier Menschen']],
    [
      accidentHistory[2],
      ['16. Juni 1995', 'Gardners', 'Pennsylvania', '1278', 'zehn Minuten', 'Drei Männer', '310 Fahrgäste']
    ]
  ])
    for (const term of terms) assert.ok(text.includes(term), term);
});
