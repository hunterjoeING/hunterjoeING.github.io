import * as T from 'three';
import { mesh, bar, weld } from './bb-geometry.js';
import { feedY, feedZ } from './bb-stoker.js';

export function makeScrew(m, length, turns) {
  const g = new T.Group();
  bar(g, m.rodFluteDark, [0, 0, 0], [length, 0, 0], 0.052, 16);
  const pos = [],
    idx = [];
  const samples = turns * 22;
  // Closed helical ribbon with separate leading/trailing faces and outer rim.
  for (let i = 0; i <= samples; i++) {
    const t = i / samples,
      a = t * turns * Math.PI * 2;
    for (const [r, lip] of [
      [0.049, 0],
      [0.15, 0],
      [0.15, 0.011],
      [0.049, 0.011]
    ]) {
      pos.push(0.015 + t * (length - 0.041) + lip, r * Math.sin(a), r * Math.cos(a));
    }
    if (i)
      for (const [a, b] of [
        [0, 1],
        [1, 2],
        [2, 3]
      ]) {
        const n = (i - 1) * 4;
        idx.push(n + a, n + b, n + b + 4, n + a, n + b + 4, n + a + 4);
      }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  mesh(g, m.castSteel, geo);
  return weld(g);
}
// Coal rides between successive flights on the visible side of the open trough.
// A whole turn advances one pitch. Reversal of the engine never reverses the stoker.
export function screwCharge(parent, material, start, length, turns) {
  const count = turns * 3,
    pitch = length / turns;
  const grains = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), material, count);
  const piece = new T.Object3D();
  grains.visible = false;
  grains.frustumCulled = false;
  grains.instanceMatrix.setUsage(T.DynamicDrawUsage);
  parent.add(grains);
  let previousAngle = NaN;
  return (angle, visible) => {
    grains.visible = visible;
    if (!visible || angle === previousAngle) return;
    previousAngle = angle;
    for (let i = 0; i < count; i++) {
      const row = i % 3,
        pocket = Math.floor(i / 3) + 0.42 + 0.04 * row;
      const travel = (((pocket + angle / (2 * Math.PI)) % turns) + turns) % turns;
      piece.position.set(
        start + pitch * travel,
        feedY + 0.018 + 0.021 * row,
        feedZ + 0.104 + 0.014 * Math.sin(i * 2.7)
      );
      piece.rotation.set(i * 0.3 + angle * 0.12, i * 1.6, i * 0.53);
      piece.scale.set(0.04 + 0.004 * row, 0.031, 0.038);
      piece.updateMatrix();
      grains.setMatrixAt(i, piece.matrix);
    }
    grains.instanceMatrix.needsUpdate = true;
  };
}

export function makeTrough(g, m, start, end) {
  const len = end - start;
  // Positive-X extrusion. The far and bottom walls remain around the screw,
  // while the viewer sees the flights through the open near quadrant.
  const geo = new T.CylinderGeometry(0.186, 0.186, len, 32, 1, true, Math.PI * 0.5, Math.PI);
  geo.rotateZ(-Math.PI / 2);
  // Give the open trough an inner liner and two rim faces. Both faces can
  // then share the ordinary one-sided frame steel in the opaque batch.
  const positions=geo.attributes.position, normals=geo.attributes.normal, uv=geo.attributes.uv;
  const points=[...positions.array], directions=[...normals.array], tex=[...uv.array], indices=[...geo.index.array];
  const count=positions.count;
  for(let i=0;i<count;i++){
    points.push(positions.getX(i),positions.getY(i)*.97,positions.getZ(i)*.97);
    directions.push(-normals.getX(i),-normals.getY(i),-normals.getZ(i));
    tex.push(uv.getX(i),uv.getY(i));
  }
  for(let i=0;i<geo.index.count;i+=3){
    indices.push(count+geo.index.getX(i),count+geo.index.getX(i+2),count+geo.index.getX(i+1));
  }
  for(const [a,b] of [[0,33],[65,32]])indices.push(a,b,b+count,a,b+count,a+count);
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(directions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2));geo.setIndex(indices);
  return mesh(g, m.castSteelDark, geo, (start + end) / 2, feedY, feedZ);
}
export function bunkerLoad(g, m) {
  let seed = 4014;
  const noise = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const nx = 52,
    nz = 20,
    top = [],
    bottom = [],
    idx = [],
    points = [],
    uv = [];
  const floor = (z) => feedY + Math.max(.168, .05 + .74 * Math.abs(z - feedZ));
  for (let i = 0; i <= nx; i++) {
    const u = i / nx,
      x = -7.79 + 6.84 * u;
    for (let j = 0; j <= nz; j++) {
      const z = 1.39 * ((2 * j) / nz - 1),
        mound = 0.72 * Math.exp(-((x + 4.9) ** 2 / 5 + (z * z) / 1.5));
      const height = 3.82 + mound + 0.14 * noise() - 0.7 * Math.max(0, (u - 0.72) / 0.28);
      top.push([x, Math.max(floor(z) + 0.055, height), z]);
      bottom.push([x, floor(z), z]);
    }
  }
  const count = top.length;
  for (const p of [...top, ...bottom]) {
    points.push(...p);
    uv.push(p[0], p[2]);
  }
  const quad = (a, b, c, d) => idx.push(a, b, d, b, c, d);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const a = i * (nz + 1) + j,
        b = a + nz + 1;
      quad(a, a + 1, b + 1, b);
      quad(a + count, b + count, b + count + 1, a + count + 1);
      if (!j) quad(a, b, b + count, a + count);
      if (j === nz - 1) quad(a + 1, a + count + 1, b + count + 1, b + 1);
      if (!i) quad(a, a + count, a + count + 1, a + 1);
      if (i === nx - 1) quad(b, b + 1, b + count + 1, b + count);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  mesh(g, m.coal, geo);
  const stones = new T.InstancedMesh(new T.IcosahedronGeometry(1), m.coal, 480),
    dummy = new T.Object3D();
  for (let i = 0; i < stones.count; i++) {
    dummy.position.fromArray(top[Math.floor(noise() * count)]);
    dummy.rotation.set(noise() * 5, noise() * 5, noise() * 5);
    dummy.scale.set(0.045 + noise() * 0.07, 0.03 + noise() * 0.05, 0.04 + noise() * 0.06);
    dummy.updateMatrix();
    stones.setMatrixAt(i, dummy.matrix);
    stones.setColorAt(i, new T.Color().setScalar(0.5 + noise() * 0.8));
  }
  g.add(stones);
  // A coarse-grained cut face shares every crest vertex with the cut surface.
  const capPos = [],
    colors = [],
    capIdx = [],
    rows = 18;
  for (let i = 0; i <= nx; i++) {
    const [x, y] = top[i * (nz + 1) + nz / 2];
    for (let j = 0; j <= rows; j++) {
      capPos.push(x, floor(0) + ((y - floor(0)) * j) / rows, -0.001);
      const n = 0.019 + noise() ** 2 * 0.067;
      colors.push(n, n * 0.94, n * 0.91);
      if (i && j) {
        const k = i * (rows + 1) + j;
        capIdx.push(k - rows - 2, k - 1, k, k - rows - 2, k, k - rows - 1);
      }
    }
  }
  const capGeo = new T.BufferGeometry();
  capGeo.setAttribute('position', new T.Float32BufferAttribute(capPos, 3));
  capGeo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  capGeo.setIndex(capIdx);
  capGeo.computeVertexNormals();
  // The cut exposes fractured grain with a few bright inclusions. Continuous
  // metre-based UVs keep the grains small even on tall sections of the mound.
  const capUV = [];
  for (let i = 0; i < capPos.length; i += 3) capUV.push(capPos[i] * 1.3, capPos[i + 1] * 1.3);
  capGeo.setAttribute('uv', new T.Float32BufferAttribute(capUV, 2));
  const size = 128,
    grain = new Uint8Array(size * size * 4);
  for (let i = 0; i < grain.length; i += 4) {
    const value = 52 + 196 * noise() ** 1.5;
    grain.set([value, value, value, 255], i);
  }
  const map = new T.DataTexture(grain, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  const face = new T.Mesh(capGeo, new T.MeshLambertMaterial({vertexColors:true,map,side:T.DoubleSide}));
  const stoneRest = stones.instanceMatrix.array.slice();
  let oldFill = 1;
  function setFill(fraction) {
    // At most a few millimetres of height per upload. The two bunker slopes
    // and the auger stay fixed while the exposed coal and its cut face settle.
    const fill = Math.max(0, Math.min(1, Math.round(fraction * 500) / 500));
    if (fill === oldFill) return;
    oldFill = fill;
    for (const [geometry, rest] of [
      [geo, points],
      [capGeo, capPos]
    ]) {
      const attr = geometry.attributes.position;
      for (let i = 0; i < attr.count; i++) {
        const base = geometry === capGeo ? floor(0) : floor(rest[3 * i + 2]);
        attr.setY(i, base + fill * (rest[3 * i + 1] - base));
      }
      attr.needsUpdate = true;
      geometry.computeVertexNormals();
    }
    for (let i = 0; i < stones.count; i++) {
      const k = 16 * i + 13,
        base = floor(stoneRest[k + 1]);
      stones.instanceMatrix.array[k] = base + fill * (stoneRest[k] - base);
    }
    stones.instanceMatrix.needsUpdate = true;
    stones.computeBoundingSphere();
  }
  return {face,setFill};
}
