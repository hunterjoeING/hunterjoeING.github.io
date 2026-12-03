import { Euler, Quaternion, Vector3 } from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { terrainHeight } from './bb-terrain.js';

const { boiler, rearEngine } = BIG_BOY_SPECS.layout;
const gravity = 9.81;
export const boilerImpact = 2.64;
const clamp = (x) => Math.min(1, Math.max(0, x));
const easing = (t) => 1 - (1 - clamp(t)) ** 3;
export const blastFloor = (station, x, z) => terrainHeight(station + x - rearEngine.midX, z);

export const blastBodies = {
  vessel: { center: [-.85, boiler.centerY, 0], velocity: [9.25, 6.3], flight: boilerImpact,
    contact: 1.53, slide: 6.6, tumble: [5.82, -.37, 0], landRoll: 1.42 },
  roof: { center: [-12.1, 4.65, 0], velocity: [-5.4, 4.2], flight: 2.15,
    contact: .29, slide: 2.9, tumble: [5.15, -.67, 1.48], landRoll: 1.2 },
  left: { center: [-12.05, 3.4, -1.5], velocity: [-2.4, -6.6], flight: 1.85,
    contact: .62, slide: 2.6, tumble: [-3.6, .9, -.68], landRoll: -1.32 },
  right: { center: [-12.05, 3.4, 1.5], velocity: [2.4, 7.1], flight: 2.1,
    contact: .74, slide: 2.9, tumble: [3.7, -.75, .88], landRoll: .86 },
  windows: { center: [boiler.cabFrontX, 3.97, 0], velocity: [-1.4, 11], flight: 1.72,
    contact: .49, slide: 2.9, tumble: [-4.25, .75, .96], landRoll: -.86 },
  pipes: { center: [-.3, 1.95, 0], velocity: [5.0, -4.4], flight: 1.58,
    contact: .46, slide: 1.6, tumble: [4.5, .52, .26], landRoll: .64 },
  tender: { center: [boiler.tenderFrontX - 7, 0, 0] }
};

export function bodyPose() {
  return { pivot: new Vector3(), position: new Vector3(), rotation: new Quaternion() };
}

const rotation = new Euler(0, 0, 0, 'YXZ');
export function blastPose(id, time, station, pose) {
  const part = blastBodies[id], [x, y, z] = part.center;
  pose.pivot.fromArray(part.center);
  if (id === 'tender') {
    const shift = easing(time / 2.8);
    pose.position.set(x - 7.9 * shift, .08 * shift, z - .9 * shift);
    pose.rotation.setFromEuler(rotation.set(-.095 * shift - .10 * Math.sin(time * 5) * Math.exp(-1.6 * time), -.032 * shift, 0));
    return pose;
  }
  const flight = part.flight, air = Math.min(flight, time), progress = air / flight;
  const [vx, vz] = part.velocity, ending = Math.max(0, time - flight);
  const speed = Math.hypot(vx, vz), slide = part.slide * easing(ending / 1.85);
  const px = x + vx * air + slide * vx / speed, pz = z + vz * air + slide * vz / speed;
  const ground = blastFloor(station, px, pz) + part.contact;
  const lift = .5 * gravity * air * (flight - air);
  const roll = easing(ending / 1.65) * part.landRoll;
  const rebound = ending < .65 ? .63 * Math.sin(Math.PI * ending / .65) ** 2 : 0;
  pose.position.set(px, y + (ground - y) * progress + lift + rebound, pz);
  pose.rotation.setFromEuler(rotation.set(
    part.tumble[0] * progress + roll, part.tumble[1] * progress + .14 * roll,
    id === 'vessel' ? .86 * Math.sin(Math.PI * progress) * Math.cos(2.4 * progress) : part.tumble[2] * progress
  ));
  return pose;
}
