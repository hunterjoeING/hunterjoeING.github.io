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
      const item = { kind, contact, vertices:geometry.attributes.position, resting:false, position: new T.Vector3(), velocity: new T.Vector3(),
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
  batch(new T.BoxGeometry(.24,.17,2.52), new T.MeshLambertMaterial({color:0x544235}),low?7:13,'tie',1.3);
  batch(new T.TetrahedronGeometry(.22),new T.MeshStandardMaterial({color:0x8db8c3,metalness:.65,roughness:.2}),low?12:24,'glass',.23);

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
      body.resting=false;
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
      if (kind==='glass') {
        body.position.set(-20+(i%17),2.6,11.3);
        body.velocity.set(Math.cos(angle)*2,1.4+random()*2,-1-random()*3);
      } else if (kind==='tie') {
        body.position.set(rupture[0]+(i%13-6)*.61,-.16,0);
        body.velocity.set(Math.cos(angle)*4,4+random()*6,Math.sin(angle)*7);
      }
      body.spin.set((random() - .5) * 9, (random() - .5) * 8, (random() - .5) * 9);
      body.size = .73 + random() * .62;
    }
    for (const { node } of batches) node.visible = true;
  }

  function simulate(dt) {
    for (const body of bodies) {
      const { position, velocity, angles, spin: speed, contact, size } = body;
      if (body.resting) continue;
      velocity.y -= 9.81 * dt;
      position.addScaledVector(velocity, dt);
      angles.addScaledVector(speed, dt);
      const terrain=blastFloor(station,position.x,position.z);
      if (position.y-terrain > Math.max(3,contact*size)) continue;
      orientation.setFromEuler(spin.set(angles.x,angles.y,angles.z));
      matrix.makeRotationFromQuaternion(orientation);
      const e=matrix.elements, a=body.vertices;
      let bottom=Infinity;
      for(let k=0;k<a.count;k++) bottom=Math.min(bottom,e[1]*a.getX(k)+e[5]*a.getY(k)+e[9]*a.getZ(k));
      const floor=terrain-bottom*size;
      if (position.y >= floor) continue;
      position.y = floor;
      velocity.y = velocity.y < -1.2 ? -.29 * velocity.y : 0;
      const drag = Math.exp(-dt * (velocity.y ? 32 : 4.5));
      velocity.x *= drag;
      velocity.z *= drag;
      speed.multiplyScalar(drag);
      if(velocity.lengthSq()<.0001 && speed.lengthSq()<.0001) {
        velocity.set(0,0,0);speed.set(0,0,0);body.resting=true;
        // A ladder or tube spans several slope heights. Seat its lowest
        // transformed vertex on the local triangle, even on a bank.
        let support=-Infinity;
        for(let k=0;k<a.count;k++){
          const x=a.getX(k)*size,y=a.getY(k)*size,z=a.getZ(k)*size;
          const ground=blastFloor(station,position.x+e[0]*x+e[4]*y+e[8]*z,
            position.z+e[2]*x+e[6]*y+e[10]*z);
          support=Math.max(support,ground-e[1]*x-e[5]*y-e[9]*z);
        }
        position.y=support;
      }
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
  return { bodies, stones, reset, ignite, simulate, render };
}
