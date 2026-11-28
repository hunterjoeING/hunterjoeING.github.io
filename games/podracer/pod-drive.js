import { LENGTH, POD_RADIUS, JUMP, clamp, wrap, sectionAt, constrainLane, forkShape, islandRadius } from './pod-course.js?v=0.2.0';
import { makeLayout } from './pod-layout.js?v=0.2.0';
import { baseSpeed, createRivals, pilotLine, positionOf, stepRival } from './pod-rivals.js?v=0.2.0';
import { RaceClock, startFlight, stepFlight } from './pod-race.js?v=0.2.0';
import { GhostRecorder, replay } from './pod-ghost.js?v=0.2.0';
export class Drive {
  constructor(seed, best, ghost, notify) {
    Object.assign(this, { seed, ghost, notify, s: 0, u: 0, y: 0, lap: 1, distance: 0, speed: 74, topKmh: 0,
      speedRatio: 0, score: 0, combo: 1, comboTime: 0, shield: 100, boostEnergy: 100, boostLevel: 0, padTime: 0,
      shakeAmount: 0, hitWobble: 0, invulnTimer: 0, steerInput: 0, lateralVel: 0, branch: 0,
      flight: null, wallTime: 0, draft: false, draftRival: null, isPlaying: false, showGhost: false });
    this.section = sectionAt(0);
    this.rivals = createRivals();
    this.position = positionOf(0, this.rivals);
    this.clock = new RaceClock(best);
    this.recorder = new GhostRecorder();
    this.ghostPose = { s: 0, u: 0, y: 0 };
    this.layout = makeLayout(1, seed);
    this.onGate = this.gate.bind(this);
  }

  seek(s, u) {
    this.s = wrap(s);
    this.u = constrainLane(this.s, u);
    this.distance = (this.lap - 1) * LENGTH + this.s;
    this.branch = islandRadius(this.s) ? Math.sign(this.u) : 0;
    this.y = 0;
    this.flight = null;
    this.lateralVel = 0;
    if (this.s > JUMP.lip && this.s < JUMP.end) {
      this.flight = startFlight(Math.max(this.speed, JUMP.minSpeed));
      stepFlight(this.flight, (this.s - JUMP.lip) / this.flight.speed, this);
    }
    this.section = sectionAt(this.s);
    this.clock.seek(this.s);
    this.draft = false;
    this.draftRival = null;
    this.rivals = createRivals(this.distance);
    for (const rival of this.rivals)
      stepRival(rival, 0, this.distance, this.layout);
    this.position = 4;
    this.showGhost = false;
  }

  gate(event) {
    if (event.finish) {
      if (event.record) {
        this.ghost = this.recorder.finish(event.time, this.u, this.y);
        this.notify('record', this.clock.best, this.ghost);
      }
      this.recorder.reset(this.u, this.y);
      this.score += 700 * this.lap + (5 - this.position) * 65;
      this.shield = Math.min(100, this.shield + 16);
      this.lap++;
      this.layout = makeLayout(this.lap, this.seed);
    }
    this.notify('gate', event);
  }

  damage(amount, sparks, side) {
    this.shield = Math.max(0, this.shield - amount);
    this.speed *= sparks ? .86 : .58;
    this.combo = 1;
    this.comboTime = 0;
    this.shakeAmount = sparks ? .36 : .8;
    this.hitWobble = 1;
    this.notify(sparks ? 'scrape' : 'crash', side);
  }

  objects(previous, s, previousU) {
    for (const p of this.layout.pads) {
      if (!p.used && p.s >= previous && p.s <= s && Math.abs(this.u - p.u) < 2.55) {
        p.used = true;
        this.padTime = 1.45;
        this.boostEnergy = Math.min(100, this.boostEnergy + 18);
        this.score += 95;
        this.notify('pad');
      }
    }
    for (const p of this.layout.pickups) {
      if (!p.used && p.s >= previous && p.s <= s && Math.abs(this.u - p.u) < 2.5) {
        p.used = true;
        this.boostEnergy = Math.min(100, this.boostEnergy + 14);
        this.shield = Math.min(100, this.shield + 4);
        this.combo = Math.min(8, this.combo + 1);
        this.comboTime = 5;
        this.score += 32 * this.combo;
        this.notify('pickup', this.combo);
      }
    }
    for (const b of this.layout.rocks) {
      const reach = b.radius + 2.5;
      if (b.used || b.s + reach < previous || b.s - reach > s)
        continue;
      const t = clamp((b.s - previous) / (s - previous || 1), 0, 1);
      const lateral = previousU + (this.u - previousU) * t;
      const gap = Math.abs(lateral - b.u) - b.radius - POD_RADIUS;
      b.clearance = Math.min(b.clearance, gap);
      if (gap < 0) {
        b.used = true;
        if (this.invulnTimer <= 0) {
          this.invulnTimer = 1;
          this.damage(29, false, 0);
        }
      }
      else if (s >= b.s + reach) {
        b.used = true;
        if (b.clearance < 1.25) {
          this.score += 45 * this.combo;
          this.comboTime = 5;
          this.notify('near');
        }
      }
    }
  }

  steer(dt, input) {
    let steer = input.steer, velocity = steer * 22;
    if (input.auto || (input.target !== null && !steer)) {
      const aim = input.auto ? pilotLine(wrap(this.s + this.speed * .11), -1, 0, this.layout) : input.target;
      velocity = clamp((aim - this.u) * 10, -26, 26);
      steer = velocity / 26;
    }
    this.steerInput += (steer - this.steerInput) * Math.min(1, dt * 12);
    this.lateralVel += (velocity * (this.flight ? .18 : 1) - this.lateralVel) * Math.min(1, dt * 12);
    this.u += this.lateralVel * dt;
  }

  updateRivals(dt) {
    this.draftRival = null;
    let nearest = 29;
    for (const r of this.rivals) {
      stepRival(r, dt, this.distance, this.layout);
      const gap = r.distance - this.distance, lateral = this.u - r.u;
      if (gap > 3 && gap < nearest && Math.abs(lateral) < 2.65 && Math.abs(r.y - this.y) < 2) {
        this.draftRival = r;
        nearest = gap;
      }
      if (Math.abs(gap) < 3.4 && Math.abs(lateral) < 2.6 && Math.abs(r.y - this.y) < 2 && !r.contact) {
        const sign = Math.sign(lateral) || 1;
        r.contact = 1.4;
        r.push -= sign * .65;
        r.drag = 3.2;
        r.speed *= .97;
        this.lateralVel += sign * 5;
        this.speed *= .96;
      }
      if (r.ahead && gap < 0 && r.passCooldown === 0) {
        this.score += 55;
        r.passCooldown = 3;
        this.notify('pass', positionOf(this.distance, this.rivals));
      }
      else if (!r.ahead && gap > 0) {
        this.notify('place', positionOf(this.distance, this.rivals));
      }
      r.ahead = gap > 0;
    }
    this.draft = this.draftRival !== null;
    this.position = positionOf(this.distance, this.rivals);
  }

  step(dt, input) {
    const oldU = this.u, oldS = this.s, oldD = this.distance, lapStart = (this.lap - 1) * LENGTH;
    this.wallTime = Math.max(0, this.wallTime - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 1.8);
    this.hitWobble = Math.max(0, this.hitWobble - dt * 2.4);
    this.comboTime = Math.max(0, this.comboTime - dt);
    if (!this.comboTime)
      this.combo = 1;
    this.padTime = Math.max(0, this.padTime - dt);
    const boost = input.boost && this.boostEnergy > 1;
    this.boostEnergy = clamp(this.boostEnergy + (boost ? -24 : 7) * dt, 0, 100);
    this.boostLevel += ((this.padTime ? 1 : boost ? .8 : 0) - this.boostLevel) * Math.min(1, dt * 7);
    const targetSpeed = baseSpeed(this.lap) * (1 + .48 * this.boostLevel) + (this.draft ? 5 : 0);
    if (!this.flight)
      this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 1.7);
    const ds = this.speed * dt * (1 + (this.branch > 0 ? .065 * forkShape(this.s) : 0));
    this.s += ds;
    this.steer(dt, input);
    if (!this.flight && oldS <= JUMP.lip && this.s > JUMP.lip) {
      this.flight = startFlight(this.speed);
      this.flight.time = (this.s - JUMP.lip) / this.speed - dt;
    }
    if (this.flight) {
      const result = stepFlight(this.flight, dt, this);
      if (result !== 'air') {
        this.flight = null;
        this.shakeAmount = result === 'land' ? .42 : .72;
        this.notify(result);
      }
    }
    this.distance = lapStart + this.s;
    const nextS = wrap(this.s);
    if (!islandRadius(nextS))
      this.branch = 0;
    else if (!this.branch)
      this.branch = this.u > 0 ? 1 : -1;
    const legal = constrainLane(nextS, this.u, this.branch);
    if (Math.abs(this.u - legal) > .001) {
      const side = Math.sign(this.u - legal);
      this.u = legal;
      if (this.wallTime <= 0 && (Math.abs(this.lateralVel) > 5 || this.branch)) {
        this.wallTime = .7;
        this.damage(8, true, side * POD_RADIUS);
      }
      this.lateralVel *= -.26;
    }
    if (this.shield <= 0)
      return;
    if (oldS < JUMP.lip - 105 && this.s >= JUMP.lip - 105)
      this.notify('ramp');
    if (oldS < 2930 && this.s >= 2930)
      this.notify('fork');
    this.objects(oldS, this.s, oldU);
    if (this.shield <= 0)
      return;
    this.updateRivals(dt);
    this.score += ds * (.40 + .24 * this.boostLevel) * (1 + .08 * (this.combo - 1));
    this.speedRatio = clamp((this.speed - 32) / 83, 0, 1.65);
    this.topKmh = Math.max(this.topKmh, this.speed * 3.6);
    this.s = nextS;
    this.clock.advance(oldD, this.distance, dt, this.onGate);
    if (this.clock.valid)
      this.recorder.sample(this.clock.elapsed, this.s, this.u, this.y);
    this.showGhost = input.ghost && replay(this.ghost, this.clock.elapsed, this.ghostPose);
    const section = sectionAt(this.s);
    if (section !== this.section) {
      this.section = section;
      this.notify('section', section);
    }
  }
}
