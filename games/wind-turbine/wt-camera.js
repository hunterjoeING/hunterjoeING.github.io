import * as T from 'three';
import { ROTOR, RADIUS } from './wt-rotor.js?v=0.2.0';
import { sampleSection } from './wt-airflow.js?v=0.2.0';
import { TURBINE_TOUR_STEPS } from './wt-data.js?v=0.2.0';
import { BASE_Y } from './wt-terrain.js?v=0.2.0';

// A slightly upward view from the land side keeps the sea horizon below the hub.
export const COAST_VIEW = { pos: [23, -7.65, 21.3], target: [0, -3.8, 2] };
export const SECTION_OFFSETS = [-1.70, 0, 1.85];

export function frameTourContent(camera, width, height, top = 0, bottom = height) {
  camera.aspect = width / height;
  camera.zoom = Math.max(.12, (bottom - top) / height);
  if (top === 0 && bottom === height) camera.clearViewOffset();
  else camera.setViewOffset(width, height, 0, (height - top - bottom) / 2, width, height);
  camera.updateProjectionMatrix();
}

// Frame the swept rotor and the footprint at any blade angle. In the lesson,
// allow the largest ring at each section from zero induction to the Betz optimum.
const turbine = [], rings = [];
function circle(points, radius, y, z, horizontal = false) {
  for (let i = 0; i < 64; i++) {
    const angle = i * Math.PI / 32, a = radius * Math.cos(angle), b = radius * Math.sin(angle);
    points.push(new T.Vector3(a, horizontal ? y : y + b, horizontal ? z + b : z));
  }
}
circle(turbine, RADIUS, ROTOR.y, ROTOR.z);
circle(turbine, 2.75, BASE_Y, 0, true);
turbine.push(new T.Vector3(4.8, BASE_Y, 1.1));
for (const xi of SECTION_OFFSETS) {
  const maxRadius = Math.max(RADIUS, sampleSection({}, xi * RADIUS, 1 / 3).tube);
  circle(rings, maxRadius * 1.015, ROTOR.y, ROTOR.z - xi * RADIUS);
}
const lesson = TURBINE_TOUR_STEPS.find(step => step.lesson === 'froude');
const portraitEye = new T.Vector3(...(lesson.portraitPos ?? lesson.cameraPos));
const portraitTarget = new T.Vector3(...(lesson.portraitTarget ?? lesson.cameraTarget));
const verticalAxis = new T.Vector3(0,1,0);
const back = new T.Vector3(), right = new T.Vector3(), up = new T.Vector3(), delta = new T.Vector3();
export function fitOverview(position, target, camera, preset, wind = 0, heading = 0) {
  if (preset === 'rings') {
    // A three-quarter view uses more of a portrait screen for the rotor while
    // keeping the three labelled sections separated horizontally.
    const portrait = 1 - T.MathUtils.smoothstep(camera.aspect / camera.zoom, 1.13, 1.61);
    position.fromArray(lesson.cameraPos).lerp(portraitEye, portrait);
    target.fromArray(lesson.cameraTarget).lerp(portraitTarget, portrait);
    position.applyAxisAngle(verticalAxis, wind);
    target.applyAxisAngle(verticalAxis, wind);

  }
  back.subVectors(position, target).normalize();
  right.set(back.z, 0, -back.x).normalize();
  up.crossVectors(back, right);
  const tangent = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
  const vertical = tangent * (preset === 'outside' ? .995 : .93);
  const horizontal = tangent * camera.aspect / camera.zoom * .93;
  let left = Infinity, rightmost = -Infinity, low = Infinity, high = -Infinity;
  function include(points) {
    for (const p of points) {
      delta.copy(p);
      if (points === rings) {
        delta.z -= ROTOR.z;
        delta.applyAxisAngle(verticalAxis, wind);
        delta.x += ROTOR.z*Math.sin(heading);
        delta.z += ROTOR.z*Math.cos(heading);
      } else if (p.y > BASE_Y) delta.applyAxisAngle(verticalAxis, heading);
      delta.sub(target);
      const depth = delta.dot(back), x = delta.dot(right), y = delta.dot(up);
      left = Math.min(left, x - horizontal * depth);
      rightmost = Math.max(rightmost, x + horizontal * depth);
      low = Math.min(low, y - vertical * depth);
      high = Math.max(high, y + vertical * depth);
    }
  }
  include(turbine);
  let distance;
  if (preset === 'rings') {
    include(rings);
    // Centre the enclosing perspective frustum, even with a taller mast and
    // an expanded card. The limiting horizontal and vertical extrema can be
    // on different rings at different depths.
    target.addScaledVector(right, (rightmost + left) / 2).addScaledVector(up, (high + low) / 2);
    distance = Math.max((rightmost - left) / (2 * horizontal), (high - low) / (2 * vertical));
  } else {
    distance = Math.max(rightmost / horizontal, -left / horizontal, high / vertical, -low / vertical);
  }
  position.copy(target).addScaledVector(back, distance);
}
