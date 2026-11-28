import * as THREE from 'three';
import { clamp, inGap, sandHeight, smooth, wrap } from './pod-course.js?v=0.2.0';
import { damageStage, turbineDamage } from './pod-damage.js?v=0.2.0';

export function dustRate(s, flight, altitude, clearance, speed, boost, cap, rival) {
  if (inGap(s) || flight || altitude > .32 || clearance <= 0 || clearance >= 2.45) return 0;
  return Math.max(69, cap) * (rival ? .095 : .57) * clamp(speed / 98, 0, 1.3) *
    (1 - smooth(.6, 2.45, clearance)) * (1 + 1.15 * boost);
}

export class DustEmitters {
  constructor() {
    this.position = new THREE.Vector3();
    this.budget = new Float32Array(8);
    this.smoke = new Float32Array(8);
    this.enabled = true;
  }

  reset() {
    this.budget.fill(0);
    this.smoke.fill(0);
  }

  emit(dt, track, frame, fx, driver, id) {
    if (!dt) return;
    const rival = id > 0;
    const s = rival ? wrap(driver.distance + driver.coastDistance) : driver.s;
    const nozzleS = wrap(s - (rival ? 1.55 : .96)), span = rival ? 1.28 : 1.42;
    track.sampleAt(nozzleS, frame);
    if (this.enabled && !driver.retired && !driver.result) {
      const boost = driver.boostLevel ?? 0;
      for (let i = 0; i < 2; i++) {
        const u = driver.u + (i ? span : -span), sand = sandHeight(nozzleS, u);
        const clearance = (rival ? 1.15 : 1.28) + driver.y - sand;
        const rate = dustRate(s, driver.flight, driver.y, clearance, driver.speed, boost, fx.cap * .5, rival);
        if (!rate || inGap(nozzleS)) {
          this.budget[id * 2 + i] = 0;
          continue;
        }
        const j = id * 2 + i;
        this.budget[j] += rate * dt;
        if (this.budget[j] < 1) continue;
        track.trackToWorld(nozzleS, u, sand + .25, this.position);
        while (this.budget[j] >= 1) {
          this.budget[j]--;
          fx.spawn(frame, this.position, i ? .23 : -.23, 'dust',
            (rival ? .66 : 1.10) + boost * .48, driver.speed, .014);
        }
      }
    }
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      const level = damageStage(turbineDamage(driver, side));
      const j = id * 2 + i;
      if (level < 2) {
        this.smoke[j] = 0;
        continue;
      }
      const thick = level === 3;
      this.smoke[j] += dt * (thick ? 18 : 10) * (rival ? .61 : 1);
      while (this.smoke[j] >= 1) {
        this.smoke[j]--;
        track.trackToWorld(nozzleS, driver.u + side * span, driver.y + 1.52, this.position);
        fx.spawn(frame, this.position, side * .10, thick ? 'soot' : 'smoke',
          (thick ? 1.13 : .76) * (rival ? .82 : 1), driver.speed);
        if (Math.random() < (thick ? .095 : .023))
          fx.sparks.scatter(frame, this.position, driver.speed, thick ? .22 : .07);
      }
    }
  }

  // Seed an exhaust trail at plausible ages when inspecting a still frame.
  previewSmoke(track, frame, fx, driver) {
    fx.clearSmoke();
    for (const side of [-1, 1]) {
      const level = damageStage(turbineDamage(driver, side));
      if (level < 2) continue;
      const thick = level === 3;
      const count = thick ? 14 : 9;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1), s = wrap(driver.s - .85 - t * 5.65);
        track.sampleAt(s, frame);
        track.trackToWorld(s, driver.u + side * (1.42 + t * .46), driver.y + 1.53 + t * 2.32, this.position);
        fx.spawn(frame, this.position, side * .10, thick ? 'soot' : 'smoke',
          thick ? 1.13 : .76, driver.speed, .08 + t * .53);
      }
    }
  }

  land(track, frame, fx, driver) {
    if (!this.enabled || inGap(driver.s)) return;
    track.sampleAt(driver.s, frame);
    for (const side of [-1, 1]) {
      const u = driver.u + side * 1.42;
      track.trackToWorld(driver.s, u, sandHeight(driver.s, u) + .1, this.position);
      for (let i = 0; i < Math.ceil(fx.cap / 19); i++)
        fx.spawn(frame, this.position, side * .2, 'dust', 1.36, driver.speed);
    }
  }
}
