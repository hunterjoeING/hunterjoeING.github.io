import { Matrix4, Vector3 } from 'three';
import { BIG_BOY_SPECS } from './specs.js';

// Glass and decals with opaque materials opt out explicitly. Translucent
// effects, the sky and water do not write an opaque depth silhouette.
export function castsSolidShadow(object) {
  const material = object.material;
  return !object.userData.shadowSurface && !material.userData.shadowSurface &&
    !material.transparent && material.depthWrite;
}

export function setSolidShadows(root) {
  root.traverse((object) => {
    if (!object.isMesh) return;
    const solid = castsSolidShadow(object);
    object.castShadow = solid;
    if (solid) object.receiveShadow = true;
  });
}

// Keep the shadow-capable shader program linked. Three's per-draw
// receiveShadow uniform skips sampling while the shadow map is suspended.
const suspendedReceivers = new WeakSet();
export function showShadowReceivers(scene, on) {
  scene.traverse((object) => {
    if (on) {
      if (suspendedReceivers.delete(object)) object.receiveShadow = true;
    } else if (object.receiveShadow) {
      suspendedReceivers.add(object);
      object.receiveShadow = false;
    }
  });
}

export function followShadows(light, scene, { shadowSize: mapSize, low }) {
  const sun = light.position.clone().normalize();
  const right = new Vector3(sun.z, 0, -sun.x).normalize();
  const up = sun.clone().cross(right);
  const center = new Vector3(), origin = new Vector3();
  const localSun = new Vector3(), lastOrigin = new Vector3(Infinity, 0, 0);
  const projection = new Matrix4();
  const mid = BIG_BOY_SPECS.layout.rearEngine.midX;
  const lightDistance = 108;
  const shadow = light.shadow;
  const camera = shadow.camera;
  camera.near = 2;
  camera.far = 235;
  shadow.mapSize.set(mapSize, mapSize);
  shadow.bias = -.00012;
  shadow.normalBias = .032;
  let previousExtent, previousX, previousY, previousZ, age = Infinity;

  return (target, distance, articulation, moving, dt, map, active = true) => {
    const frame = articulation.frame;
    const yaw = frame?.origin.yaw ?? 0;
    localSun.copy(sun).applyAxisAngle(Vector3Up, -yaw);
    if (!active || !map.enabled) {
      light.position.copy(light.target.position).addScaledVector(localSun, lightDistance);
      return;
    }
    origin.set(frame?.origin.x ?? 0, 0, frame?.origin.z ?? 0);
    center.copy(target);
    center.x -= mid;
    center.applyAxisAngle(Vector3Up, yaw).add(origin);
    // Expand in steps to keep the sampling grid stable during small zooms.
    const extent = Math.min(256, Math.max(28, 4 * Math.ceil(distance / 4)));
    const texel = 2 * extent / mapSize;
    const x = Math.round(center.dot(right) / texel);
    const y = Math.round(center.dot(up) / texel);
    const z = Math.round(center.dot(sun));
    age += dt;
    const moved = lastOrigin.distanceToSquared(origin);
    const reframed = extent !== previousExtent || x !== previousX || y !== previousY || z !== previousZ;
    if (!map.needsUpdate && !reframed && !(moving || moved)) return;
    // On the small preset, reuse for one fast frame while the surveyed
    // scene has moved by less than two texels. Teleports always redraw.
    if (low && !map.needsUpdate && extent === previousExtent &&
      age < 1 / 30 && moved < (2 * texel) ** 2 &&
      Math.abs(x - previousX) <= 2 && Math.abs(y - previousY) <= 2) return;
    age = 0;
    lastOrigin.copy(origin);
    previousExtent = extent;
    previousX = x;
    previousY = y;
    previousZ = z;
    center.copy(right).multiplyScalar(x * texel).addScaledVector(up, y * texel).addScaledVector(sun, z);
    center.sub(origin).applyAxisAngle(Vector3Up, -yaw);
    center.x += mid;
    light.target.position.copy(center);
    light.position.copy(center).addScaledVector(localSun, lightDistance);
    if (camera.right !== extent) {
      camera.left = camera.bottom = -extent;
      camera.right = camera.top = extent;
      camera.updateProjectionMatrix();
    }
    light.updateMatrixWorld();
    light.target.updateMatrixWorld();
    shadow.updateMatrices(light);
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    scene.userData.shadowViewProjection = projection;
    map.needsUpdate = true;
  };
}

const Vector3Up = new Vector3(0, 1, 0);
