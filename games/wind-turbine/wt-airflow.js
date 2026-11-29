import { weakHardware } from './wt-quality.js?v=0.2.0';
import { wakeTurbulence } from './wt-wake.js?v=0.2.0';
import { TURBINE_SPECS } from './wt-data.js?v=0.2.0';
import { ROTOR, RADIUS, spinnerRadius } from './wt-rotor.js?v=0.2.0';
import { contactFrame, orientFrame, slidePastBlades } from './wt-blade-contact.js?v=0.2.0';
import { densityPercent } from './wt-settings.js?v=0.2.0';
import { axialInduction } from './wt-froude.js?v=0.2.0';
import { TOWER_Y, TOWER_TOP, towerRadius } from './wt-tower.js?v=0.2.0';
import { OUTLET, createVolumeSeeder } from './wt-streams.js?v=0.2.0';

export const CONTACT_RADIUS = 0.085;
export const MAX_PARTICLES = 26000, REDUCED_PARTICLES = 8000;

const clamp01 = x => Math.min(1, Math.max(0, x));
const smooth = x => x * x * (3 - 2 * x);

export function windBudget(hardware) {
  return weakHardware(hardware) ? REDUCED_PARTICLES : MAX_PARTICLES;
}

export function particleCount(speed, density, budget) {
  if (speed <= 0) return 0;
  const fraction = 0.26 + 0.46 * clamp01(speed / TURBINE_SPECS.maxWindSpeed);
  return Math.min(budget, Math.round(budget * fraction * densityPercent(density) / 100));
}

export function setOperatingPoint(out, telemetry) {
  const v = telemetry.windSpeed;
  out.u = v * 0.68;
  out.lambda = v > 0 ? telemetry.tipSpeedMs / v : 0;
  out.a = axialInduction(telemetry);
  return out;
}

// Downstream coordinate s increases along world -Z. R is the tube radius
// AT the disk, so A(s) * U(s) = A(0) * U(0) throughout the core.
export function sampleSection(out, s, a) {
  out.xi = s / RADIUS;
  out.q = Math.sqrt(1 + out.xi * out.xi);
  out.g = 1 - a * (1 + out.xi / out.q);
  out.tube = RADIUS * Math.sqrt((1 - a) / out.g);
  return out;
}

export function sampleField(out, x, y, s, op) {
  // x and y are relative to the rotor axis.
  const { xi, q, g, tube } = sampleSection(out, s, op.a);
  const r = Math.sqrt(x * x + y * y), relative = r / tube;
  const core = smooth(clamp01((1.06 - relative) / 0.12));
  const axial = op.u * (1 - (1 - g) * core);
  // Radial derivative of r(s) inside; smooth displacement decays outside.
  const spread = axial * op.a / (2 * RADIUS * g * q ** 3 * Math.max(1, relative ** 3));
  const lambdaR = op.lambda * relative;
  const prime = Math.min(0.22, op.a * (1 - op.a) / Math.max(0.001, lambdaR * lambdaR));
  const wake = smooth(clamp01(xi / 0.35)) / (1 + Math.max(0, xi) * 0.35);
  const spin = -ROTOR.spinSign * 2 * prime * op.u * op.lambda / tube * wake * core;
  out.x = spread * x - spin * y;
  out.y = spread * y + spin * x;
  out.z = -axial;
}

// Only the visual travel time changes. Scaling the entire vector preserves
// the physical streamline geometry and its downstream twist.
export function sampleDisplayField(out, x, y, s, op) {
  if (op.a === 0) {
    // Unloaded disk: the open field is uniform. Local obstacle contacts
    // are still applied during advection, including in storm shutdown.
    sampleSection(out, s, 0);
    out.x = out.y = 0; out.z = -op.u;
    return;
  }
  sampleField(out, x, y, s, op);
  const axial = op.u ? -out.z / op.u : 1;
  const relative = Math.sqrt(x * x + y * y) / out.tube;
  const bypass = clamp01((relative - 1) / .12) * clamp01((1.62 - relative) / .35);
  const delta = 2.4 * (axial - 1 + .15 * (3 * op.a) * bypass / out.q);
  // A smooth knee keeps the disk and the far wake distinguishable at Betz loading.
  const ratio = delta < -.42 ? .14 + .44 / (1 + (-delta - .42) / .44) : Math.min(1.38, 1 + delta);
  const scale = ratio / axial;
  out.x *= scale; out.y *= scale; out.z *= scale;
}

export function initialPose() {
  return { skew: 0, angle: 0, pitch: 0, bladeZ: ROTOR.z, hubZ: ROTOR.z, towerY: TOWER_Y, nacelleY: 0.25, nacelleZ: -0.3 };
}

function obstacleVelocity(v, p, pose) {
  const x = p.x, y = p.y - ROTOR.y, z = p.z - pose.hubZ;
  if (z > -0.8 && z < 4 && x * x + y * y < 8) {
    // Diverge before the spinner nose, including at zero disk loading.
    const r = Math.sqrt(x * x + y * y);
    const lift = Math.max(0,-v.z) * 0.5 * smooth(clamp01((4 - z) / 2.5)) * clamp01(1 - r / 2.8);
    v.x += r > 0.001 ? lift * x / r : lift;
    v.y += r > 0.001 ? lift * y / r : 0;
  }
  if (p.y < pose.towerY - 4.85 || p.y > pose.towerY + TOWER_TOP + .05 || Math.abs(x) > 4.8 || Math.abs(p.z) > 8) return;
  const b = towerRadius(p.y - pose.towerY);
  const r2 = Math.max(b * b, x * x + p.z * p.z);
  const strength = b * b / (r2 * r2);
  const dot = v.x*x + v.z*p.z, vx = v.x, vz = v.z;
  v.x += strength*(r2*vx - 2*dot*x);
  v.z += strength*(r2*vz - 2*dot*p.z);
  const down = -pose.sinSkew*x - pose.cosSkew*p.z, side = pose.cosSkew*x-pose.sinSkew*p.z;
  if (down > 0) {
    const drag = 1-.32*clamp01(1-Math.abs(side)/(1.5*b))*clamp01(1-down/8);
    v.x *= drag; v.z *= drag;
  }
}

export function excludeSolids(p, pose, b = CONTACT_RADIUS) {
  const hubZ = p.z - pose.hubZ;
  if (hubZ >= -0.65 - b && hubZ <= 1.6 + b) {
    const y = p.y - ROTOR.y;
    const r = Math.sqrt(p.x * p.x + y * y);
    const limit = spinnerRadius(hubZ - b) + b;
    if (r < limit) {
      if (r < 1e-9) p.x = limit;
      else { p.x *= limit / r; p.y = ROTOR.y + y * limit / r; }
    }
  }
  const towerH = p.y - pose.towerY;
  if (towerH >= -5.31 - b && towerH <= TOWER_TOP + b && Math.abs(p.z) < 3) {
    const r = Math.sqrt(p.x * p.x + p.z * p.z);
    const limit = (towerH < -4.59 + b ? 2.75 : towerRadius(p.y - pose.towerY) + 0.10) + b;
    if (r < limit) {
      if (r < 1e-9) p.x = limit;
      else { p.x *= limit / r; p.z *= limit / r; }
    }
  }
  // A closed envelope keeps outside air clear of the cutaway drivetrain.
  const dy = p.y - pose.nacelleY;
  if (Math.abs(p.z - pose.nacelleZ + 0.2) < 3.55 + b && dy > -2.06 - b && dy < 1.35 + b && Math.abs(p.x) < 1.39 + b) {
    if (1.39 - Math.abs(p.x) < (dy < 0 ? 2.06 : 1.35) - Math.abs(dy)) p.x = (p.x < 0 ? -1 : 1) * (1.39 + b);
    else p.y = pose.nacelleY + (dy < 0 ? -2.06 - b : 1.35 + b);
  }
}

export function createAirflow(capacity) {
  const positions = new Float32Array(capacity * 3), speedRatio = new Float32Array(capacity);
  const p = { x: 0, y: 0, z: 0 }, velocity = { x: 0, y: 0, z: 0 };
  const body = { x: 0, y: 0, z: 0 };
  let time = 0;
  const op = { a: 0, lambda: 0, u: 0 };
  const previous = initialPose(), pose = initialPose(), keys = Object.keys(pose);
  let from = contactFrame(), to = contactFrame(), count = 0;

  const seeds = createVolumeSeeder(sampleDisplayField);
  const velocities = new Float32Array(capacity * 3);
  const contact = new Float32Array(capacity);
  const tube = new Float32Array(capacity);
  let lastWind = -1, tick = 0;

  function update(dt, telemetry, target, requested) {
    const next = Math.min(requested, capacity);
    if (!next) { count = 0; return; }
    const elapsed = Math.max(0, Math.min(0.05, dt));
    const steps = Math.max(1, Math.ceil(elapsed * 60)), h = elapsed / steps;
    setOperatingPoint(op, telemetry);

    const refill = count !== next || lastWind !== telemetry.windSpeed;
    lastWind = telemetry.windSpeed;
    if (refill) { Object.assign(previous, target); seeds.prepare(op); }
    orientFrame(from, previous.angle, previous.pitch, previous.bladeZ);
    for (let j = 1; j <= steps; j++) {
      const t = j / steps;
      for (const key of keys) pose[key] = previous[key] + t * (target[key] - previous[key]);
      // Wind direction changes instantly, whereas the physical rotor stays on the gondola.
      const skew = target.skew || 0, sn = Math.sin(skew), cs = Math.cos(skew);
      pose.sinSkew = sn; pose.cosSkew = cs;
      time += h;
      orientFrame(to, pose.angle, pose.pitch, pose.bladeZ);
      for (let i = 0; i < next; i++) {
        const offset = 3 * i;
        const fresh = refill && j === 1;
        const spawn = fresh || positions[offset + 2] < pose.bladeZ + OUTLET;
        if (spawn) {
          seeds.place(p, i, pose.bladeZ, pose.towerY - 5 + CONTACT_RADIUS, fresh, next);
          contact[i] = 0;
        } else {
          p.x = positions[offset]; p.y = positions[offset + 1]; p.z = positions[offset + 2];
        }
        const x = p.x, y = p.y, z = p.z, downstream = pose.bladeZ - z;
        // Away from moving blades and obstacles the stationary field is smooth.
        // Stagger its sampling across four substeps, while advecting every frame.
        const bx = skew ? cs*x + sn*(z-pose.hubZ) : x;
        const bz = skew ? -sn*x + cs*(z-pose.hubZ) + pose.hubZ : z;
        const nearBlade = Math.abs(pose.bladeZ-bz) < 1.65;
        const nearMachine = nearBlade || (Math.abs(bx) < 5 && Math.abs(bz) < 8.4);
        if (nearMachine || spawn || ((i + tick) & 3) === 0) {
          sampleDisplayField(velocity, x, y - ROTOR.y, downstream, op);
          tube[i] = velocity.tube;
          if (downstream > .5 && op.a > 0) wakeTurbulence(velocity,x,y-ROTOR.y,downstream,time,op,velocity.tube);
          if (nearMachine) {
            if (skew) {
              body.x = bx; body.y = y; body.z = bz;
              const wx = velocity.x, wz = velocity.z;
              velocity.x = cs*wx+sn*wz; velocity.z = -sn*wx+cs*wz;
              obstacleVelocity(velocity, body, pose);
              const rx = velocity.x, rz = velocity.z;
              velocity.x = cs*rx-sn*rz; velocity.z = sn*rx+cs*rz;
            } else obstacleVelocity(velocity, p, pose);
          }
          velocities[offset] = velocity.x;
          velocities[offset + 1] = velocity.y;
          velocities[offset + 2] = velocity.z;
          speedRatio[i] = op.u ? Math.sqrt(velocity.x ** 2 + velocity.y ** 2 + velocity.z ** 2) / op.u : 0;
        }
        p.x += velocities[offset] * h;
        p.y = Math.max(pose.towerY - 5 + CONTACT_RADIUS, p.y + velocities[offset + 1] * h);
        p.z += velocities[offset + 2] * h;
        if (nearMachine) {
          if (skew) {
            const wx = p.x, dz = p.z-pose.hubZ;
            p.x = cs*wx + sn*dz; p.z = -sn*wx + cs*dz + pose.hubZ;
          }
          excludeSolids(p, pose);
          const hit = nearBlade && slidePastBlades(p,bx,y,bz,from,to,CONTACT_RADIUS,h);
          if (skew) {
            const rx = p.x, dz = p.z-pose.hubZ;
            p.x = cs*rx - sn*dz; p.z = sn*rx + cs*dz + pose.hubZ;
          }
          if (hit) {
            contact[i] = 1;
            if (h > 0) {
              velocities[offset] = (p.x-x)/h; velocities[offset+1] = (p.y-y)/h; velocities[offset+2] = (p.z-z)/h;
              speedRatio[i] = Math.sqrt((p.x-x)**2+(p.y-y)**2+(p.z-z)**2)/(h*op.u || 1);
            }
          }
        }
        contact[i] = Math.max(0, contact[i] - h / .20);
        positions[offset] = p.x;
        positions[offset + 1] = p.y;
        positions[offset + 2] = p.z;
      }
      tick++;
      const swap = from; from = to; to = swap;
    }
    Object.assign(previous, target);
    count = next;
  }
  return { positions, velocities, speedRatio, contact, tube, update };
}
