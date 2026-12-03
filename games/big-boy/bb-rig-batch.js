// Rigid bone weights let shoes, hangers and shafts share one indexed draw per
// carrier. Pipe survey rings remain attached to its fixed, unweighted frame.
import * as T from 'three';
import { quality } from './bb-quality.js';

// Every vertex belongs to exactly one rigid part. Skip the other three bone
// texture lookups on small GPUs; Three still handles clipping, lighting and AO.
function singleWeight(shader) {
  shader.vertexShader = shader.vertexShader
    .replace(
      '#include <skinbase_vertex>',
      'mat4 jointPose=bindMatrixInverse * getBoneMatrix(skinIndex.x) * bindMatrix;'
    )
    .replace('#include <skinnormal_vertex>', 'objectNormal=mat3(jointPose)*objectNormal;')
    .replace('#include <skinning_vertex>', 'transformed=(jointPose*vec4(transformed,1.)).xyz;');
}
export function batchRig(root, parts, material) {
  const pos = [],
    nor = [],
    color = [],
    index = [],
    bones = [],
    rings = [],
    skin = [],
    weights = [];
  for (const part of parts) {
    const bone = part.isBone ? part : new T.Bone();
    bone.position.copy(part.position);
    bone.rotation.copy(part.rotation);
    root.add(bone);
    bones.push(bone);
    part.updateWorldMatrix(true, true);
    const inverse = root.matrixWorld.clone().invert();
    part.traverse((o) => {
      if (!o.isMesh) return;
      const geo = o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
      const at = pos.length / 3,
        attr = geo.attributes,
        paint = o.material.color,
        vc = attr.color;
      for (let i = 0; i < attr.position.count; i++) {
        pos.push(attr.position.getX(i), attr.position.getY(i), attr.position.getZ(i));
        nor.push(attr.normal.getX(i), attr.normal.getY(i), attr.normal.getZ(i));
        color.push(paint.r * (vc ? vc.getX(i) : 1), paint.g * (vc ? vc.getY(i) : 1), paint.b * (vc ? vc.getZ(i) : 1));
        skin.push(bones.length - 1, 0, 0, 0);
        weights.push(1, 0, 0, 0);
      }
      for (let i = 0; i < (geo.index?.count ?? attr.position.count); i++)
        index.push(at + (geo.index ? geo.index.getX(i) : i));
      for (const r of geo.userData.pipeRings ?? []) rings.push({ ...r, indices: r.indices.map((i) => i + at) });
    });
    if (part.isBone) part.clear();
    else part.removeFromParent();
  }
  const geo = new T.BufferGeometry();
  for (const [name, arr, size] of [
    ['position', pos, 3],
    ['normal', nor, 3],
    ['color', color, 3],
    ['skinWeight', weights, 4]
  ])
    geo.setAttribute(name, new T.Float32BufferAttribute(arr, size));
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(skin, 4));
  geo.setIndex(index);
  geo.userData.pipeRings = rings;
  if (quality.low) material.onBeforeCompile = singleWeight;
  const mesh = new T.SkinnedMesh(geo, material);
  root.add(mesh);
  root.updateWorldMatrix(true, true);
  mesh.bind(new T.Skeleton(bones));
  mesh.computeBoundingSphere();
  mesh.boundingSphere.radius += 0.13;
  return bones;
}
