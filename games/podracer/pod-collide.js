import { clamp, constrainLane, inGap, wrap } from './pod-course.js?v=0.2.0';
import { FINISH } from './pod-results.js?v=0.2.0';
import { damageHull } from './pod-damage.js?v=0.2.0';

export const CONTACT = { length: 5.4, width: 3.65, height: 1.65, cooldown: .62, rearLoss: .36, otherLoss: .15 };

export function sweptContact(ds, du, dy, endS, endU, endY) {
  const x = ds / CONTACT.length, z = du / CONTACT.width, y = dy / CONTACT.height;
  const vx = endS / CONTACT.length - x, vz = endU / CONTACT.width - z, vy = endY / CONTACT.height - y;
  const c = x * x + z * z + y * y - 1;
  if (c <= 0) return 0;
  const a = vx * vx + vz * vz + vy * vy;
  const b = x * vx + z * vz + y * vy;
  const determinant = b * b - a * c;
  if (a < 1e-10 || b >= 0 || determinant < 0) return -1;
  const t = (-b - Math.sqrt(determinant)) / a;
  return t <= 1 ? t : -1;
}

function retire(rival, crossingDistance) {
  rival.retired = true;
  rival.retirementDistance = crossingDistance;
}

export class Contacts {
  constructor(impact) {
    this.impact = impact;
    this.last = new Float64Array(12);
    this.cooldowns = new Float64Array(16);
    this.touching = new Uint8Array(16);
  }

  reset() {
    this.cooldowns.fill(0);
    this.touching.fill(0);
  }

  capture(pilot, rivals) {
    this.save(0, pilot);
    for (let i = 0; i < rivals.length; i++) this.save(i + 1, rivals[i]);
  }

  save(i, r) {
    this.last[i * 3] = r.distance;
    this.last[i * 3 + 1] = r.u;
    this.last[i * 3 + 2] = r.y;
  }

  resolve(dt, pilot, rivals) {
    const previous = this.last;
    for (let i = 0; i <= rivals.length; i++) {
      const a = i ? rivals[i - 1] : pilot;
      for (let j = i + 1; j <= rivals.length; j++) {
        const b = rivals[j - 1], key = i * 4 + j;
        this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
        if (a.shield <= 0 || a.retired || b.retired || a.finishTime != null || b.finishTime != null) continue;
        const o = i * 3, p = j * 3;
        const startS = previous[p] - previous[o], startU = previous[p + 1] - previous[o + 1];
        const endS = b.distance - a.distance, endU = b.u - a.u;
        const t = sweptContact(startS, startU, previous[p + 2] - previous[o + 2], endS, endU, b.y - a.y);
        if (t < 0) {
          this.touching[key] = 0;
          continue;
        }
        const lateral = startU + (endU - startU) * t;
        const direction = Math.sign(lateral || endU) || 1;
        const aS = previous[o] + (a.distance - previous[o]) * t;
        const bS = previous[p] + (b.distance - previous[p]) * t;
        if (aS >= FINISH || bS >= FINISH) continue;
        const contactS = wrap((aS + bS) * .5);
        // Allow the next overlap to separate quietly during the pair's cooldown.
        if (!inGap(contactS) && Math.abs(endS) < CONTACT.length && Math.abs(endU) < CONTACT.width && Math.abs(b.y - a.y) < CONTACT.height) {
          const clearance = Math.sqrt(1 - (endS / CONTACT.length) ** 2) * CONTACT.width;
          const correction = Math.max(0, (clearance - Math.abs(endU)) * .42);
          a.u = constrainLane(wrap(a.distance), a.u - direction * correction, a.branch || a.side);
          b.u = constrainLane(wrap(b.distance), b.u + direction * correction, b.side);
        }
        if (this.touching[key] || this.cooldowns[key]) continue;
        this.touching[key] = 1;
        this.cooldowns[key] = CONTACT.cooldown;
        const closing = Math.abs(a.speed - b.speed);
        const crossSpeed = Math.max(0, (a.lateralVel - b.lateralVel) * direction);
        const energy = clamp((closing * .75 + crossSpeed * .59) / 43, .07, 1);
        const fore = startS + (endS - startS) * t;
        const aRear = fore > 2 && a.speed > b.speed, bRear = fore < -2 && b.speed > a.speed;
        const shove = 4 + 10 * energy;
        a.lateralVel = clamp(a.lateralVel - direction * shove, -32, 32);
        b.lateralVel = clamp(b.lateralVel + direction * shove, -32, 32);
        a.speed *= 1 - energy * (aRear ? CONTACT.rearLoss : CONTACT.otherLoss);
        b.speed *= 1 - energy * (bRear ? CONTACT.rearLoss : CONTACT.otherLoss);
        const lossA = 1.75 + energy * (aRear ? 24 : 16);
        const lossB = 1.75 + energy * (bRear ? 24 : 16);
        a.shield = Math.max(0, a.shield - lossA);
        b.shield = Math.max(0, b.shield - lossB);
        damageHull(a, lossA, direction);
        damageHull(b, lossB, -direction);
        if (i && a.shield <= 0) retire(a, aS);
        if (b.shield <= 0) retire(b, bS);
        const contactU = ((previous[o + 1] + previous[p + 1]) * (1 - t) + (a.u + b.u) * t) * .5;
        const contactY = ((previous[o + 2] + previous[p + 2]) * (1 - t) + (a.y + b.y) * t) * .5;
        this.impact(contactS, contactU, contactY, !i, energy, (a.speed + b.speed) * .5);
      }
    }
  }
}
