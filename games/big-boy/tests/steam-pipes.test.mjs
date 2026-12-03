import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const T = await import('three');
const { materials } = await import('./model-fixture.mjs');
const { boilerBank, flues } = await import('../bb-steam-bank.js');
const { boilerJacket } = await import('../bb-steam-jacket.js');
const { boilerDistribution, steamBulkheads, steamWalkway } = await import('../bb-steam-circuit.js');
const { pipeSurvey } = await import('../bb-pipes.js');
const { weld } = await import('../bb-geometry.js');
const { BIG_BOY_SPECS } = await import('../specs.js');
const { archTubeBores } = await import('../bb-firebox.js');
const B = BIG_BOY_SPECS.layout.boiler;

function crossSheet(sheet, y, z) {
  const x = sheet.position.x;
  return new T.Raycaster(new T.Vector3(x + 0.14, y, z), new T.Vector3(-1, 0, 0), 0, 0.28).intersectObject(sheet, false)
    .length;
}

test('Both physical tube sheets are drilled at the expanded ends of every fire tube and flue', () => {
  const bank = new T.Group();
  boilerBank(bank, materials());
  bank.updateMatrixWorld(true);
  const sheets = bank.children.filter((p) => p.name === 'tube-sheet').sort((a, b) => a.position.x - b.position.x);
  assert.equal(sheets.length, 2);
  const rings = pipeSurvey(bank);
  const small = rings.filter((r) => r.kind === 'end' && r.id.startsWith('fire-tube-'));
  assert.ok(small.length >= 48);
  for (const end of small) {
    const [x, y, z] = end.at,
      sheet = sheets[x < 0 ? 0 : 1],
      seat = rings.find((r) => r.id === end.port);
    assert.ok(new T.Vector3(...end.at).distanceTo(new T.Vector3(...seat.at)) < 0.005);
    assert.equal(crossSheet(sheet, y, z), 0, 'Tube bore blocked at ' + end.port);
    assert.ok(crossSheet(sheet, y + 0.05, z) > 0, 'Missing sheet metal beside ' + end.port);
  }
  for (const [i, [height, z]] of flues.entries()) {
    const y = B.centerY + height;
    const tube = bank.getObjectByName('large-flue-' + i);
    const tubeBox = new T.Box3().setFromObject(tube, true);
    const seats = bank.children.filter((p) => p.name === 'large-flue-seat-' + i);
    assert.equal(seats.length, 2);
    for (const seat of seats) {
      const sheet = sheets[seat.position.x < 0 ? 0 : 1],
        box = new T.Box3().setFromObject(seat, true);
      assert.ok(Math.abs(seat.position.x - sheet.position.x) < 0.005);
      assert.ok(Math.abs(box.getCenter(new T.Vector3()).y - y) < 0.005);
      assert.ok(Math.abs(box.getCenter(new T.Vector3()).z - z) < 0.005);
      assert.ok(box.intersectsBox(tubeBox), 'Expanded sleeve must lap flue wall');
      assert.equal(crossSheet(sheet, y, z), 0);
      assert.ok(crossSheet(sheet, y + 0.132, z) > 0);
    }
    const element = bank.children.find((p) => p.geometry.userData.pipeRings?.[0]?.id === 'superheater-element-' + i);
    const vertices = element.geometry.attributes.position;
    let closeToRear = 0,
      above = false,
      below = false;
    for (let j = 0; j < vertices.count; j++) {
      const x = vertices.getX(j);
      if (x > B.barrelFrontX - 0.05) continue;
      assert.ok(Math.hypot(vertices.getY(j) - y, vertices.getZ(j) - z) < 0.111, 'Element pierced flue ' + i);
      assert.ok(x > B.barrelRearX + 0.48, 'Element must turn before the rear sheet');
      if (x < B.barrelRearX + 0.74) closeToRear++;
      above ||= vertices.getY(j) > y + 0.055;
      below ||= vertices.getY(j) < y - 0.055;
    }
    assert.ok(closeToRear > 10 && above && below);
  }
  for (const [y, z] of archTubeBores) assert.equal(crossSheet(sheets[0], y, z), 0, 'Arch water-tube entry');
});

test('The regulator gland seats the spindle and the dry pipe leads to a separate superheated header outlet', () => {
  const bank = new T.Group(),
    hot = boilerBank(bank, materials());
  const rings = pipeSurvey(weld(bank));
  const gland = rings.find((r) => r.id === 'dome-regulator' && r.kind === 'gland');
  const spindle = rings.find((r) => r.id === 'dome-regulator' && r.kind === 'spindle');
  assert.ok(new T.Vector3(...gland.at).distanceTo(new T.Vector3(...spindle.at)) < 0.005);
  for (const [run, ports] of [
    ['dry-barrel', ['regulator-out', 'dry-sheet-a']],
    ['dry-smokebox', ['dry-sheet-b', 'header-dry-in']]
  ])
    assert.deepEqual(
      rings.filter((r) => r.kind === 'end' && r.id === run).map((r) => r.port),
      ports
    );
  const inlets = rings.filter((r) => r.kind === 'port' && /^header-(hot|wet)-\d/.test(r.id));
  assert.equal(inlets.length, 2 * flues.length);
  assert.ok(hot.at[1] < rings.find((r) => r.id === 'header-dry-in').at[1]);
});

test('Smoke jacket has open stack throats, swivelling exhaust entry and bores at both branch flanges', () => {
  const m = materials(),
    shells = [-1, 1].map((side) => boilerJacket(true, side, m.smokeboxGraphite));
  for (const shell of shells) {
    shell.position.set((B.smokeboxFrontX + B.smokeboxRearX) / 2, B.centerY, 0);
    shell.updateMatrixWorld();
  }
  function radial(x, theta, side) {
    const normal = new T.Vector3(0, Math.cos(theta), side * Math.sin(theta));
    const at = new T.Vector3(x, B.centerY, 0).addScaledVector(normal, B.smokeboxRadius + 0.18);
    return new T.Raycaster(at, normal.negate(), 0, 0.3).intersectObjects(shells, false).length;
  }
  for (const side of [-1, 1]) {
    for (const x of [B.stackFrontX, B.stackRearX]) {
      assert.equal(radial(x, 0.03, side), 0);
      assert.ok(radial(x + 0.32, 0.03, side) > 0);
    }
    assert.equal(radial(7.92, Math.PI - 0.03, side), 0);
  }
  for (const { x, side, r } of steamBulkheads) {
    const theta = Math.acos((2.6 - B.centerY) / B.smokeboxRadius);
    assert.equal(radial(x, theta, side), 0);
    assert.ok(radial(x + 1.23 * r, theta, side) > 0);
  }
});

test('The pressure and exhaust trunks traverse a bored running board between the air reservoirs', () => {
  const inner = new T.Group(),
    outer = new T.Group(),
    m = materials();
  boilerDistribution(outer, inner, m, boilerBank(inner, m));
  for (const [id, side] of [
    ['rear-live-trunk', 1],
    ['rear-exhaust-trunk', -1]
  ]) {
    const deck = new T.Group();
    steamWalkway(deck, m, side);
    deck.updateMatrixWorld(true);
    const run = outer.children.find((p) => p.geometry.userData.pipeRings?.[0]?.id === id);
    const geometry = run.geometry,
      pos = geometry.attributes.position;
    const radial = geometry.parameters.radialSegments;
    const points = Array.from({ length: geometry.parameters.tubularSegments + 1 }, (_, i) =>
      Array.from({ length: radial }, (_, k) => new T.Vector3().fromBufferAttribute(pos, i * (radial + 1) + k))
    );
    const ray = new T.Raycaster(),
      downward = new T.Vector3(0, -1, 0);
    // Intersect every longitudinal wall generator with the upper deck face.
    let count = 0;
    for (let i = 1; i < points.length; i++)
      for (let k = 0; k < radial; k++) {
        const a = points[i - 1][k],
          b = points[i][k],
          y = 2.284 + 0.083 / 2;
        if ((a.y - y) * (b.y - y) >= 0) continue;
        const at = a.clone().lerp(b, (y - a.y) / (b.y - a.y));
        ray.set(at.clone().add(new T.Vector3(0, 0.15, 0)), downward);
        ray.far = 0.3;
        assert.equal(ray.intersectObject(deck.children[0]).length, 0, id + ' touches the walkway');
        count++;
      }
    assert.equal(count, radial);
    ray.set(new T.Vector3(-1.785 + 0.16, 2.5, side * 1.32), downward);
    assert.ok(ray.intersectObject(deck.children[0]).length, 'Deck must surround the sleeve');
  }
});
