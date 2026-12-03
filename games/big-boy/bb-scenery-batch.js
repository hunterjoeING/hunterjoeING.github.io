import * as T from 'three';

// Static survey objects share a Lambert draw. Bake paint into vertex colours
// and preserve UVs for the sign atlas. Moving and luminous pieces stay separate.
export function bakePaint(root, material = new T.MeshLambertMaterial({ vertexColors: true })) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert(),
    pos = [],
    normals = [],
    uv = [],
    colors = [],
    idx = [];
  const transform = new T.Matrix4(),
    normalMatrix = new T.Matrix3(),
    v = new T.Vector3();
  root.traverse((o) => {
    if (!o.isMesh) return;
    transform.multiplyMatrices(inverse, o.matrixWorld);
    normalMatrix.getNormalMatrix(transform);
    const geo = o.geometry,
      attrs = geo.attributes,
      offset = pos.length / 3,
      tint = o.material.color;
    for (let i = 0; i < attrs.position.count; i++) {
      v.fromBufferAttribute(attrs.position, i).applyMatrix4(transform);
      const x = v.x,
        y = v.y,
        z = v.z;
      pos.push(x, y, z);
      v.fromBufferAttribute(attrs.normal, i).applyNormalMatrix(normalMatrix);
      normals.push(v.x, v.y, v.z);
      if (attrs.color)
        colors.push(tint.r * attrs.color.getX(i), tint.g * attrs.color.getY(i), tint.b * attrs.color.getZ(i));
      else colors.push(tint.r, tint.g, tint.b);
      if (material.map) {
        if (!o.material.userData.grain) uv.push(0.5, 127.5 / 128);
        else if (Math.abs(v.y) > 0.68) uv.push(z / 3.2, x / 1.82);
        else uv.push((Math.abs(v.z) > 0.65 ? x : z) / 3.2, y / 1.82);
      }
    }
    const n = geo.index?.count ?? attrs.position.count;
    for (let i = 0; i < n; i++) idx.push(offset + (geo.index ? geo.index.getX(i) : i));
  });
  const geo = new T.BufferGeometry();
  geo.setIndex(idx);
  for (const [name, data, size] of [
    ['position', pos, 3],
    ['normal', normals, 3],
    ['color', colors, 3],
    ['uv', uv, 2]
  ])
    if (data.length) geo.setAttribute(name, new T.Float32BufferAttribute(data, size));
  geo.computeBoundingSphere();
  root.clear();
  root.add(new T.Mesh(geo, material));
  return root;
}

// A batch covers hundreds of metres on both sides of the track. Keep the
// surveyed matrices intact and submit only the instances seen by this pass.
// The river reflection uses its own camera before the main view is drawn.
export function cullSurveyedInstances(scene, root) {
  const view = new T.Frustum(),
    matrix = new T.Matrix4(),
    clip = new T.Matrix4();
  const previous = new T.Matrix4();
  const shadowView = new T.Frustum();
  const sets = root.children
    .filter((mesh) => mesh.isInstancedMesh)
    .map((mesh) => {
      mesh.geometry.computeBoundingSphere();
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      const capacity = mesh.instanceMatrix.count;
      return {
        mesh,
        source: new Float32Array(16 * capacity),
        bounds: Array.from({ length: capacity }, () => new T.Sphere()),
        selected: new Int32Array(capacity),
        count: 0
      };
    });
  let fresh = false;
  function refresh() {
    for (const set of sets) {
      const { mesh, source, bounds, selected } = set;
      set.count = mesh.count;
      source.set(mesh.instanceMatrix.array);
      for (let i = 0; i < set.count; i++) {
        selected[i] = i;
        bounds[i].copy(mesh.geometry.boundingSphere).applyMatrix4(matrix.fromArray(source, 16 * i));
      }
    }
    fresh = true;
  }
  const before = scene.onBeforeRender;
  scene.onBeforeRender = function (renderer, current, camera, target) {
    before.call(this, renderer, current, camera, target);
    if (!root.visible) return;
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(root.matrixWorld);
    const shadow = renderer?.shadowMap.needsUpdate && scene.userData.shadowViewProjection;
    if (!fresh && !shadow && previous.equals(clip)) return;
    previous.copy(clip);
    view.setFromProjectionMatrix(clip);
    if (shadow) shadowView.setFromProjectionMatrix(clip.multiplyMatrices(shadow, root.matrixWorld));
    for (const { mesh, source, bounds, selected, count } of sets) {
      let visible = 0,
        changed = false;
      for (let i = 0; i < count; i++) {
        const bound = bounds[i];
        if (!view.intersectsSphere(bound) &&
          !(shadow && mesh.castShadow && shadowView.intersectsSphere(bound))) continue;
        if (selected[visible] !== i) {
          changed = true;
          selected[visible] = i;
          for (let k = 0; k < 16; k++) mesh.instanceMatrix.array[visible * 16 + k] = source[i * 16 + k];
        }
        visible++;
      }
      mesh.count = visible;
      if (changed) mesh.instanceMatrix.needsUpdate = true;
    }
    // A union result cannot be reused by an ordinary colour-only pass.
    fresh = Boolean(shadow);
  };
  // Cinematic damage edits the full surveyed set, including instances outside
  // the current frustum. Keep its source matrices and culling bounds in sync.
  refresh.edit = (mesh, edit) => {
    const set = sets.find(item => item.mesh === mesh);
    if (!set) return;
    mesh.count = set.count;
    mesh.instanceMatrix.array.set(set.source);
    for (let i=0;i<set.count;i++) {
      mesh.getMatrixAt(i,matrix);
      edit(matrix,i);
      mesh.setMatrixAt(i,matrix);
      set.bounds[i].copy(mesh.geometry.boundingSphere).applyMatrix4(matrix);
      set.selected[i]=i;
    }
    set.source.set(mesh.instanceMatrix.array);
    mesh.instanceMatrix.needsUpdate=true;
    fresh=true;
  };
  return refresh;
}
