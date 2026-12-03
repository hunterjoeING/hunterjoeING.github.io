import * as T from 'three';
import { ROUTE_PERIOD, stationOffset } from './bb-route.js';
import { groundLevel, riverCenter, terrainPoint, yardFactor } from './bb-terrain.js';

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function gritPatches(root, low) {
  const pos = [],
    col = [],
    normals = [],
    rand = random(463),
    tint = new T.Color();
  let stone;
  const normalVector = new T.Vector3();
  function triangle(a, b, c, base, shades = [1, 1, 1]) {
    tint.setHex(base);
    pos.push(...a, ...b, ...c);
    for (const [i, p] of [a, b, c].entries()) {
      let light = shades[i];
      if (stone) {
        const { x, z, r, w, h } = stone;
        normalVector.set((p[0] - x) / r, Math.max(0.09, 0.26 + 1.6 * p[1] / h), (p[2] - z) / (r * w)).normalize();
        light *= 0.92 + 0.08 * Math.sin(78 * p[0] + 37 * p[2]);
      } else normalVector.set(0, 1, 0);
      normals.push(...normalVector.toArray());
      col.push(light * tint.r, light * tint.g, light * tint.b);
    }
    if (!stone) {
      // A blade transmits light to its back. Orient both lit faces up to
      // retain the warm translucence of dry grass on grazing-angle views.
      pos.push(...c, ...b, ...a);
      for (const light of [...shades].reverse()) {
        normals.push(0, 1, 0);
        col.push(light * tint.r, light * tint.g, light * tint.b);
      }
    }
  }
  const stones = [0xa88d74, 0xb69b7d, 0x998474, 0xb8a084, 0xa48b76];
  for (let i = 0; i < (low ? 3 : 6); i++) {
    const x = (rand() - 0.5) * 1.8, z = (rand() - 0.5) * 1.6;
    const r = 0.015 + 0.088 * rand() ** 1.9, width = 0.46 + 0.64 * rand(), h = r * (0.19 + 0.23 * rand());
    const rot = 2 * Math.PI * rand(), facets = 6 + i % 3, foot = [], shoulder = [], crown = [];
    stone = { x, z, r, w: width, h };
    const color = stones[Math.floor(rand() * stones.length)];
    for (let k = 0; k < facets; k++) {
      const t = rot + (k + 0.27 * (rand() - 0.5)) * Math.PI * 2 / facets;
      const radial = r * (0.78 + 0.36 * rand()), dx = radial * Math.cos(t), dz = radial * width * Math.sin(t);
      foot.push([x + 0.93 * dx, -r * 0.25, z + 0.93 * dz]);
      shoulder.push([x + dx, h * (0.18 + 0.19 * rand()), z + dz]);
      crown.push([x + 0.08 * r + dx * (0.55 + 0.18 * rand()), h * (0.74 + 0.28 * rand()), z + 0.62 * dz]);
    }
    for (let k = 0; k < facets; k++) {
      const n = (k + 1) % facets;
      triangle(foot[k], shoulder[k], foot[n], color, [0.79, 0.94, 0.79]);
      triangle(shoulder[k], shoulder[n], foot[n], color, [0.94, 0.97, 0.79]);
      triangle(shoulder[k], crown[k], shoulder[n], color, [0.94, 1.01, 0.97]);
      triangle(crown[k], crown[n], shoulder[n], color, [1.01, 1.03, 0.97]);
      if (k > 0 && k < facets - 1) triangle(crown[0], crown[n], crown[k], color);
    }
  }
  // Weathered chips share the same four upward facets and instance draw.
  for (let i = 0; i < (low ? 25 : 54); i++) {
    const x = (rand() - .5) * 3.2, z = (rand() - .5) * 2.9;
    const r = .010 + .032 * rand() ** 1.7, w = .55 + .35 * rand(), h = .31 * r;
    stone = { x, z, r, w, h };
    const edge = [[x-r, 0, z], [x+.28*r, 0, z+r*w], [x+r, 0, z-.2*r*w], [x-.25*r, 0, z-r*w]];
    const crest = [x + .18 * r, h, z], base = stones[i % stones.length];
    edge.forEach((v, k) => triangle(v, edge[(k + 1) % 4], crest, base));
  }
  stone = null;
  // Individually bent blades share the root of each bunch. Tall outer stalks
  // curve towards the sand, exposing lighter dry tips above the green basal leaf.
  for (let i = 0; i < (low ? 7 : 13); i++) {
    const angle = Math.PI * 2 * rand(), height = 0.105 + 0.205 * rand(), lean = height * (0.18 + 0.86 * rand());
    const dx = Math.cos(angle), dz = Math.sin(angle), width = 0.005 + 0.011 * rand();
    const cx = 0.18 + (i % 3) * 0.223 + dx * rand() * 0.05, cz = -0.21 + (i % 3) * 0.181 + dz * rand() * 0.05;
    const left = [cx - width * dz, -0.012, cz + width * dx], right = [cx + width * dz, -0.012, cz - width * dx];
    const mx = cx + 0.29 * lean * dx, mz = cz + 0.29 * lean * dz;
    const a = [mx - width * 0.68 * dz, height * 0.68, mz + width * 0.68 * dx];
    const b = [mx + width * 0.68 * dz, height * 0.68, mz - width * 0.68 * dx];
    const tip = [cx + lean * dx, height * (1.16 - lean / height * 0.48), cz + lean * dz];
    const color = i % 3 ? 0xa29864 : 0x9b925d;
    triangle(left, a, right, color, [0.49, 0.89, 0.49]); triangle(right, a, b, color, [0.49, 0.89, 0.90]);
    triangle(a, tip, b, color, [0.89, 1.25, 0.9]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  const cellsInPeriod = ROUTE_PERIOD / 48;
  const count = low ? 15 : 30,
    set = new T.InstancedMesh(g, new T.MeshLambertMaterial({ vertexColors: true }), count * 3);
  root.add(set);
  set.frustumCulled = false;
  const dummy = new T.Object3D(), normal = new T.Vector3(), up = new T.Vector3(0, 1, 0);
  const stride = low ? 8 : 4;
  return (art, cell, anchor) => {
    let used = 0;
    for (let j = cell - 1; j <= cell + 1; j++) {
      const rand = random(19381 * T.MathUtils.euclideanModulo(j, cellsInPeriod) + 414);
      for (let n = 0; n < count; n++) {
        const station = (j + rand()) * 48,
          side = (n % 2 ? 1 : -1) * (2.55 + rand() ** 2.3 * 24);
        if (yardFactor(station, side) > 0.4 || Math.abs(stationOffset(station, riverCenter(side))) < 20) continue;
        const route = art.railway.sample(station), p = terrainPoint(route, side);
        const y = groundLevel(station, side, stride);
        // Fit the patch to its surveyed tangent, including the ballast slopes.
        normal.set(y - groundLevel(station + 0.25, side, stride), 0.25, y - groundLevel(station, side + 0.25, stride));
        normal.normalize().applyAxisAngle(up, route.yaw);
        dummy.position.set(p.x - anchor.x, y, p.z - anchor.z);
        dummy.quaternion.setFromUnitVectors(up, normal);
        dummy.rotateY(rand() * Math.PI * 2);
        dummy.scale.set(1 + rand() * .8, .83 + rand() * .51, 1 + rand() * .7);
        dummy.updateMatrix();
        set.setMatrixAt(used++, dummy.matrix);
      }
    }
    set.count = used;
    set.instanceMatrix.needsUpdate = true;
  };
}
