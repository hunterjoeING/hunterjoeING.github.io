import { Euler, Quaternion, Vector3 } from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { groundLevel } from './bb-terrain.js';
import { quality } from './bb-quality.js';

const { boiler, rearEngine } = BIG_BOY_SPECS.layout;
const gravity = 9.81;
export const boilerImpact = 2.64;
const clamp = (x) => Math.min(1, Math.max(0, x));
const easing = (t) => 1 - (1 - clamp(t)) ** 3;
export const blastFloor = (station, x, z) => groundLevel(station + x - rearEngine.midX, z, quality.low ? 8 : 4);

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
  bell: { center: [boiler.smokeboxFrontX-.14,boiler.centerY+1.43,0], velocity:[3.8,-7.2], flight:2.48,
    contact:.20, slide:2.6, tumble:[7.4,1.3,-1.7],landRoll:1.04 },
  tender: { center: [boiler.tenderFrontX - 7, 0, 0] }
};

// These are the authored fittings themselves, split from their material
// batches for the film only. The normal locomotive keeps its draw budget.
for (const [id,center,vx,vz,flight] of [
  ['dynamo',[-8.65,4.68,-.42],-2.7,-5.7,1.81],
  ['lamp',[boiler.smokeboxFrontX+.45,boiler.headlightY-.18,0],5.2,-4.8,2.1],
  ['whistle',[-3.74,4.7,-.35],-2.6,-7.4,2.45],
  ['steamDome',[boiler.steamDomeX,4.42,0],1.9,-6.8,2.2],
  ['frontDome',[boiler.frontSandDomeX,4.42,0],5.2,3.8,1.9],
  ['rearDome',[boiler.rearSandDomeX,4.42,0],-2.3,4.1,1.75],
  ['ladder',[boiler.tenderFrontX-14.4,2.6,.52],-4.8,2.8,1.8],
  ['leftRail',[10.6,2.05,-1.42],3.1,-4.1,1.45],
  ['rightRail',[10.6,2.05,1.42],2.7,3.4,1.65]
]) {
  blastBodies[id]={center,velocity:[vx,vz],flight,contact:.3,slide:1.75,tumble:[flight*2.7,.76,-1.03],landRoll:.8};
}

export function bodyPose() {
  return { pivot: new Vector3(), position: new Vector3(), rotation: new Quaternion() };
}

const rotation = new Euler(0, 0, 0, 'YXZ');
const panelFace = { roof: new Vector3(0,-1,0), left: new Vector3(0,0,-1),
  right: new Vector3(0,0,1), windows: new Vector3(-1,0,0) };
const hillside = new Vector3(), flat = new Quaternion(), bearing = new Quaternion();
export function blastPose(id, time, station, pose) {
  const part = blastBodies[id], [x, y, z] = part.center;
  pose.pivot.fromArray(part.center);
  if (id === 'tender') {
    const shift = easing(time / 2.8);
    pose.position.set(x - 10.8 * shift, -.14 * shift, z - 2.3 * shift);
    pose.rotation.setFromEuler(rotation.set(-.23 * shift - .10 * Math.sin(time * 5) * Math.exp(-1.6 * time), -.11 * shift, 0));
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
  if (panelFace[id] && ending > 0) {
    // Let the broad cab sheets fall onto the slope as the rebound dies out.
    hillside.set(blastFloor(station,px-.5,pz)-blastFloor(station,px+.5,pz),1,
      blastFloor(station,px,pz-.5)-blastFloor(station,px,pz+.5)).normalize();
    flat.setFromUnitVectors(panelFace[id],hillside);
    flat.premultiply(bearing.setFromAxisAngle(hillside,part.tumble[1]));
    pose.rotation.slerp(flat,easing(ending/1.65));
  }
  return pose;
}

// Constant rolling resistance until rest. The wheel leaves the rail diagonally.
export function rollout(time, speed, stop) {
  const t = Math.max(0, Math.min(time, stop));
  return speed * t * (1 - .5 * t / stop);
}

export function looseWheelPose(time,station) {
  const d=rollout(time,5.9,15);
  const x=BIG_BOY_SPECS.layout.frontEngine.driverXs[3]+d*.92, z=-BIG_BOY_SPECS.zPlanes.wheelCenter-d*.36;
  const lean=1.48*clamp((time-12)/3)**2;
  const radius=BIG_BOY_SPECS.wheels.driverRadius;
  return {x,z,lean,y:blastFloor(station,x,z)+(radius-.09)*Math.cos(lean)+.09,angle:-d/radius};
}
