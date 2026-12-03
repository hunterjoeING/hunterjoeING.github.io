// Shared local primitives. Coordinates and profile dimensions are in metres.
import * as T from 'three';

export const sides = [-1, 1];
export function mesh(parent, material, geometry, x = 0, y = 0, z = 0) {
  const part = new T.Mesh(geometry, material);
  part.position.set(x, y, z);
  part.castShadow = part.receiveShadow = true;
  parent.add(part);
  return part;
}
const cube = new T.BoxGeometry();
const roundSections = new Map();
export function box(parent, mat, x, y, z, length, height, width) {
  const part = mesh(parent, mat, cube, x, y, z);
  part.scale.set(length, height, width);
  return part;
}
export function bar(parent, mat, a, b, radius, segments = 12) {
  if (!roundSections.has(segments)) roundSections.set(segments, new T.CylinderGeometry(1, 1, 1, segments));
  const start = new T.Vector3(...a), end = new T.Vector3(...b);
  const direction = end.clone().sub(start);
  const part = mesh(parent, mat, roundSections.get(segments));
  part.position.copy(start).lerp(end, 0.5);
  part.scale.set(radius, direction.length(), radius);
  part.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), direction.normalize());
  return part;
}
// Filleted polyline. Long straight runs stay straight between the elbows.
export function pipe(parent, mat, points, radius, bend = 0.12) {
  const pts = points.map(p => new T.Vector3(...p));
  const path = new T.CurvePath();
  let last = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], d = Math.min(bend, p.distanceTo(pts[i - 1]) * 0.45, p.distanceTo(pts[i + 1]) * 0.45);
    const a = pts[i - 1].clone().sub(p).setLength(d).add(p);
    const b = pts[i + 1].clone().sub(p).setLength(d).add(p);
    path.add(new T.LineCurve3(last, a));
    path.add(new T.QuadraticBezierCurve3(a, p, b));
    last = b;
  }
  path.add(new T.LineCurve3(last, pts.at(-1)));
  // TubeGeometry samples by arc length. Sample the component curves separately
  // so even a short elbow at the end of a long handrail gets its own rings.
  const stations = path.curves.flatMap((c, i) => c.getPoints(c.isLineCurve3 ? 1 : 6).slice(i ? 1 : 0));
  const spine = new T.CatmullRomCurve3(stations);
  spine.getPointAt = t => spine.getPoint(t);
  spine.getTangentAt = t => spine.getTangent(t);
  return mesh(parent, mat, new T.TubeGeometry(spine, stations.length * 2, radius, 10));
}
export function lathe(parent, mat, x, y, z, profile, segments = 40, start = 0, arc = Math.PI * 2) {
  return mesh(parent, mat, new T.LatheGeometry(profile.map(([r, h]) => new T.Vector2(r, h)), segments, start, arc), x, y, z);
}
export function plate(parent, mat, outline, depth, x = 0, y = 0, z = 0, bevel = 0.012) {
  const shape = new T.Shape(outline.map(([a, b]) => new T.Vector2(a, b)));
  shape.closePath();
  const geo = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSegments: 2, bevelSize: bevel, bevelThickness: bevel });
  return mesh(parent, mat, geo.translate(0, 0, -depth / 2), x, y, z);
}

// Weld a rigid assembly in its own coordinate system. Indexed buffers retain
// shared vertices, UV seams and flat normals. Call only on rigid subtrees.
export function weld(root) {
  const buckets = new Map();
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  root.traverse(obj => {
    if (!obj.isMesh) return;
    if (!buckets.has(obj.material)) buckets.set(obj.material, []);
    buckets.get(obj.material).push(obj);
  });
  for (const [mat, parts] of buckets) {
    const positions = [], normals = [], uv = [], indices = [];
    const conveyorRanges = [], rings = [], pickRanges = [], breaks = [];
    for (const obj of parts) {
      const geo = obj.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, obj.matrixWorld));
      const offset = positions.length / 3;
      if (obj.userData.pickPartId) {
        pickRanges.push({first:offset,last:offset+geo.attributes.position.count-1,id:obj.userData.pickPartId});
      } else for (const range of geo.userData.pickRanges ?? []) {
        pickRanges.push({...range,first:offset+range.first,last:offset+range.last});
      }
      for (const ring of geo.userData.pipeRings ?? []) {
        rings.push({ ...ring, indices: ring.indices.map(i => offset+i) });
      }
      for (const [array, source] of [[positions, geo.attributes.position], [normals, geo.attributes.normal], [uv, geo.attributes.uv]]) {
        for (const v of source.array) array.push(v);
      }
      const n = geo.index?.count ?? geo.attributes.position.count;
      if (obj.userData.conveyor) conveyorRanges.push({start:indices.length,count:n});
      else for (const range of geo.userData.conveyorRanges ?? [])
        conveyorRanges.push({start:indices.length+range.start,count:range.count});
      if (obj.userData.breakId) {
        breaks.push({id:obj.userData.breakId,start:indices.length,count:n});
      } else for (const range of geo.userData.breaks ?? []) breaks.push({...range,start:range.start+indices.length});
      for (let i = 0; i < n; i++) indices.push(offset + (geo.index ? geo.index.getX(i) : i));
      obj.removeFromParent();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    if (conveyorRanges.length) geo.userData.conveyorRanges = conveyorRanges;
    if (breaks.length) geo.userData.breaks = breaks;
    if (pickRanges.length) geo.userData.pickRanges = pickRanges;
    if (rings.length) geo.userData.pipeRings = rings;
    mesh(root, mat, geo);
  }
  return root;
}

// Repeated moving assemblies use one draw per shared geometry/material. Their
// pivots stay in the rig, allowing ordinary local-space kinematic updates.
export function instanceMoving(root, assemblies) {
  const batches = new Map();
  for (const pivot of assemblies) {
    pivot.updateWorldMatrix(true, true);
    const inv = pivot.matrixWorld.clone().invert();
    const parts = [];
    pivot.traverse(obj => { if (obj.isMesh) parts.push(obj); });
    for (const obj of parts) {
      const key = obj.geometry.id + '/' + obj.material.id;
      if (!batches.has(key)) batches.set(key, { geo: obj.geometry, mat: obj.material, instances: [] });
      batches.get(key).instances.push({ pivot, local: new T.Matrix4().multiplyMatrices(inv, obj.matrixWorld) });
      obj.removeFromParent();
    }
  }
  const matrix = new T.Matrix4(), inverse = new T.Matrix4();
  for (const batch of batches.values()) {
    const inst = new T.InstancedMesh(batch.geo, batch.mat, batch.instances.length);
    inst.castShadow = inst.receiveShadow = true;
    inst.frustumCulled = false;
    inst.userData.partId = root.userData.partId;
    inst.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.mesh = inst;
    root.add(inst);
  }
  return () => {
    root.updateWorldMatrix(true, false);
    inverse.copy(root.matrixWorld).invert();
    for (const pivot of assemblies) pivot.updateWorldMatrix(true, false);
    for (const { mesh, instances } of batches.values()) {
      instances.forEach(({ pivot, local }, i) => {
        matrix.multiplyMatrices(inverse, pivot.matrixWorld).multiply(local);
        mesh.setMatrixAt(i, matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = null; // picking after a pose change
    }
  };
}
