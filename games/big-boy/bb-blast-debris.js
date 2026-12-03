import * as T from 'three';
import { blastFloor } from './bb-blast-motion.js';
import { rupture } from './bb-explosion-data.js';
import { weld } from './bb-geometry.js';

function combine(geometries) {
  const group = new T.Group();
  const material = new T.MeshBasicMaterial();
  for (const geometry of geometries) group.add(new T.Mesh(geometry, material));
  const result = weld(group).children[0].geometry;
  material.dispose();
  return result;
}

function steelwork(ladder) {
  const meter = new T.BoxGeometry(.055, 2.8, .055);
  const bar = ladder ? new T.BoxGeometry(.58, .048, .058) : new T.BoxGeometry(1.05, .047, .047);
  const members = [meter.clone().translate(-.28, 0, 0), meter.clone().translate(.28, 0, 0)];
  for (let i = 0; i < (ladder ? 7 : 3); i++) {
    members.push(bar.clone().translate(0, -.99 + i * (ladder ? .33 : .99), 0));
  }
  const geometry = combine(members);
  for (const member of [meter, bar, ...members]) member.dispose();
  return geometry;
}

function profile(values) {
  return new T.LatheGeometry(values.map(([radius, height]) => new T.Vector2(radius, height)), 12);
}

function damagedTubes() {
  const members = [];
  for (let n = 0; n < 7; n++) {
    const angle = n * 2.4;
    const tube = new T.CylinderGeometry(.047, .061, 4.7 - (n % 3) * .52, 5);
    members.push(tube.rotateX(.13 * Math.sin(angle)).rotateZ(.10 * Math.cos(angle))
      .translate(.2 * Math.cos(angle), .18 * Math.sin(angle * 2), .2 * Math.sin(angle)));
  }
  const geometry = combine(members);
  for (const member of members) member.dispose();
  return geometry;
}

export function createBlastDebris(root, materials, low, plateGeometries) {
  const hotCoal = new T.MeshStandardMaterial({ color: 0x241815, roughness: .88,
    emissive: 0xc13e1d, emissiveIntensity: .22 });
  const brick = new T.MeshStandardMaterial({ color: 0x966147, roughness: .94 });
  const batches = [], stones = [];
  const matrix = new T.Matrix4(), orientation = new T.Quaternion(), spin = new T.Euler();
  const scale = new T.Vector3(), identity = new T.Matrix4();
  const bodies = [];
  let station = 0;

  function batch(geometry, material, count, kind, contact, shadow = false) {
    const node = new T.InstancedMesh(geometry, material, count);
    node.instanceMatrix.setUsage(T.DynamicDrawUsage);
    node.frustumCulled = false;
    node.castShadow = shadow;
    root.add(node);
    const group = { node, items: [] };
    batches.push(group);
    for (let i = 0; i < count; i++) {
      const item = { kind, contact, position: new T.Vector3(), velocity: new T.Vector3(),
        angles: new T.Vector3(), spin: new T.Vector3(), size: 1 };
      group.items.push(item);
      bodies.push(item);
      if (kind === 'coal') stones.push(item);
    }
  }

  batch(plateGeometries[3], materials.metal, low ? 6 : 11, 'plate', .56, true);
  batch(plateGeometries[0], materials.metal, low ? 9 : 18, 'shard', .18);
  batch(new T.BoxGeometry(.48, .34, .68), brick, low ? 9 : 19, 'brick', .22);
  batch(new T.IcosahedronGeometry(.41, 0), hotCoal, low ? 11 : 26, 'coal', .28);
  batch(damagedTubes(), materials.steel, low ? 3 : 6, 'tubes', .65, true);
  batch(steelwork(true), materials.steel, 1, 'fitting', .48);
  batch(steelwork(false), materials.steel, low ? 1 : 2, 'fitting', .48);
  batch(profile([[.63, -.13], [.59, .15], [.44, .42], [0, .52]]), materials.metal, 1, 'fitting', .58);
  batch(profile([[.34, -.32], [.27, -.23], [.24, .06], [.13, .26], [0, .30]]), materials.brass, 1, 'fitting', .28);
  batch(new T.CylinderGeometry(.30, .27, .50, 9), materials.metal, 1, 'fitting', .29);
  batch(new T.CylinderGeometry(.067, .092, .76, 8), materials.brass, 1, 'fitting', .24);

  function reset() {
    for (const { node, items } of batches) {
      node.visible = false;
      for (let i = 0; i < items.length; i++) node.setMatrixAt(i, identity);
      node.instanceMatrix.needsUpdate = true;
    }
  }

  function ignite(random, at) {
    station = at;
    for (const [i, body] of bodies.entries()) {
      const { kind } = body;
      const angle = i * 2.399963;
      const coal = kind === 'coal';
      const tubes = kind === 'tubes';
      const speed = 5.5 + random() * (kind === 'plate' ? 7.5 : 14);
      body.position.set(coal ? -17 - random() * 7 : rupture[0] + (random() - .5) * 4.7,
        coal ? 3.75 + random() * .28 : rupture[1] + random() * 1.26,
        (random() - .5) * 2.7);
      body.angles.set(random() - .5, random() * 2, random() * 2);
      if (tubes) {
        body.position.set(-5.3, rupture[1] - .15, .12);
        body.angles.set(.14, .18, Math.PI / 2);
      }
      body.velocity.set(coal ? -2 - random() * 9 : Math.cos(angle) * speed + (tubes ? 4 : 0),
        (coal ? 4.0 : 6.4) + random() * 9.2, Math.sin(angle) * speed * .79 + 1.35);
      body.spin.set((random() - .5) * 9, (random() - .5) * 8, (random() - .5) * 9);
      body.size = .73 + random() * .62;
    }
    for (const { node } of batches) node.visible = true;
  }

  function simulate(dt) {
    for (const body of bodies) {
      const { position, velocity, angles, spin: speed, contact, size } = body;
      velocity.y -= 9.81 * dt;
      position.addScaledVector(velocity, dt);
      angles.addScaledVector(speed, dt);
      const floor = blastFloor(station, position.x, position.z) + contact * size;
      if (position.y >= floor) continue;
      position.y = floor;
      velocity.y = velocity.y < -1.2 ? -.29 * velocity.y : 0;
      const drag = Math.exp(-dt * (velocity.y ? 32 : 4.5));
      velocity.x *= drag;
      velocity.z *= drag;
      speed.multiplyScalar(drag);
    }
  }

  function render() {
    for (const { node, items } of batches) {
      items.forEach((body, i) => {
        orientation.setFromEuler(spin.set(body.angles.x, body.angles.y, body.angles.z));
        matrix.compose(body.position, orientation, scale.setScalar(body.size));
        node.setMatrixAt(i, matrix);
      });
      node.instanceMatrix.needsUpdate = true;
    }
  }

  reset();
  return { stones, reset, ignite, simulate, render };
}
