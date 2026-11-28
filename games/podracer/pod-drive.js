import { LENGTH, POD_RADIUS, JUMP, clamp, wrap, sectionAt, constrainLane, forkShape, islandRadius } from './pod-course.js?v=0.2.0';
import { makeLayout } from './pod-layout.js?v=0.2.0';
import { baseSpeed, createRivals, pilotLine, positionOf, stepRival, trafficSpeed } from './pod-rivals.js?v=0.2.0';
import { RaceClock, startFlight, stepFlight } from './pod-race.js?v=0.2.0';
import { Contacts } from './pod-collide.js?v=0.2.0';
import { damageHull, setHull } from './pod-damage.js?v=0.2.0';
import { crossingTime, FINISH, FINISH_BONUS, LAPS, RECORD_BONUS, ROLLOUT, standings } from './pod-results.js?v=0.2.0';
import { GhostRecorder, replay } from './pod-ghost.js?v=0.2.0';
export class Drive {
  constructor(seed, best, ghost, notify) {
    Object.assign(this, { seed, ghost, notify, s: 0, u: 0, y: 0, lap: 1, distance: 0, speed: 74, topKmh: 0,
      speedRatio: 0, score: 0, combo: 1, comboTime: 0, shield: 100, boostEnergy: 100, boostLevel: 0, padTime: 0,
      shakeAmount: 0, hitWobble: 0, invulnTimer: 0, steerInput: 0, lateralVel: 0, branch: 0,
      flight: null, wallTime: 0, damagePreview: false, draft: false, draftRival: null, isPlaying: false, showGhost: false });
    this.raceTime = 0;
    this.finishTime = null;
    this.result = null;
    this.rollTime = 0;
    this.bestRaceLap = Infinity;
    this.newBest = false;
    setHull(this, 0);
    this.contacts = new Contacts((s, u, y, player, energy, carry) => {
      if (player) {
        this.shakeAmount = .19 + .39 * energy;
        this.hitWobble = .58 + .42 * energy;
        this.combo = 1;
        this.comboTime = 0;
      }
      this.notify('contact', s, u, y, player, energy, carry);
    });
    this.section = sectionAt(0);
    this.rivals = createRivals();
    this.position = positionOf(0, this.rivals);
    this.clock = new RaceClock(best);
    this.recorder = new GhostRecorder();
    this.ghostPose = { s: 0, u: 0, y: 0 };
    this.layout = makeLayout(1, seed);
    this.onGate = this.gate.bind(this);
  }

  seek(s, u, lap = this.lap) {
    this.lap = clamp(Math.floor(lap), 1, LAPS);
    this.result = null;
    this.finishTime = null;
    this.rollTime = 0;
    this.contacts.reset();
    this.layout = makeLayout(this.lap, this.seed);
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
      this.bestRaceLap = Math.min(this.bestRaceLap, event.time);
      if (event.record) {
        if (!this.newBest) this.score += RECORD_BONUS;
        this.newBest = true;
        this.ghost = this.recorder.finish(event.time, this.u, this.y);
        this.notify('record', this.clock.best, this.ghost);
      }
      this.recorder.reset(this.u, this.y);
      if (this.lap < LAPS) {
        this.shield = Math.min(100, this.shield + 16);
        this.layout = makeLayout(++this.lap, this.seed);
      }
    }
    this.notify('gate', event);
  }

  damage(amount, sparks, side) {
    this.shield = Math.max(0, this.shield - amount);
    damageHull(this, amount, side);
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
          this.damage(29, false, Math.sign(b.u - lateral));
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

  advanceRivals(dt, checkContact = false) {
    for (const r of this.rivals) {
      r.previousDistance = r.distance;
      stepRival(r, dt, this.distance, this.layout, this, this.rivals);
    }
    if (checkContact) this.contacts.resolve(dt, this, this.rivals);
    for (const r of this.rivals) {
      if (r.retired || r.finishTime !== null) continue;
      r.finishTime = crossingTime(r.previousDistance, r.distance, this.raceTime, dt);
      if (r.finishTime !== null) {
        r.coastDistance = r.distance - FINISH;
        r.distance = FINISH;
      }
    }
  }

  updateRivals(dt) {
    if (!dt) this.contacts.capture(this, this.rivals);
    this.advanceRivals(dt, true);
    this.draftRival = null;
    let nearest = 29;
    this.position = positionOf(this.distance, this.rivals);
    for (const r of this.rivals) {
      if (r.retired) continue;
      const gap = r.distance - this.distance, lateral = this.u - r.u;
      if (r.finishTime === null && gap > 3 && gap < nearest && Math.abs(lateral) < 2.65 && Math.abs(r.y - this.y) < 2) {
        this.draftRival = r;
        nearest = gap;
      }
      if (r.ahead && gap < 0 && r.passCooldown === 0) {
        this.score += 55;
        r.passCooldown = 3;
        this.notify('pass', this.position);
      }
      else if (!r.ahead && gap > 0) {
        this.notify('place', this.position);
      }
      r.ahead = gap > 0;
    }
    this.draft = this.draftRival !== null;
  }

  classify() {
    if (this.result) return;
    const rows = standings(this, this.raceTime);
    const player = rows.find(row => row.id === 0);
    this.position = player.place;
    if (!player.dnf) this.score += FINISH_BONUS[player.place - 1];
    this.result = { rows, player, elapsed: this.finishTime ?? this.raceTime };
    this.isPlaying = false;
    this.showGhost = this.draft = false;
    this.draftRival = null;
    this.notify('result');
  }

  coastStep(dt) {
    const remaining = Math.min(dt, ROLLOUT - this.rollTime);
    this.advanceRivals(remaining);
    const nextSpeed = this.speed * Math.exp(-remaining * 1.35);
    this.s = wrap(this.s + (this.speed - nextSpeed) / 1.35);
    this.speed = nextSpeed;
    this.boostLevel *= Math.exp(-remaining * 4);
    this.speedRatio = Math.max(0, this.speed / 85);
    this.shakeAmount *= Math.exp(-remaining * 5);
    this.hitWobble *= Math.exp(-remaining * 5);
    this.raceTime += remaining;
    this.rollTime += remaining;
    if (this.rollTime >= ROLLOUT - 1e-8) {
      this.speed = this.speedRatio = 0;
      this.classify();
    }
  }

  step(dt, input) {
    this.damagePreview = false;
    if (this.result) return;
    if (this.finishTime !== null) {
      this.coastStep(dt);
      return;
    }
    if (this.shield <= 0) {
      this.classify();
      return;
    }
    this.contacts.capture(this, this.rivals);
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
    let targetSpeed = baseSpeed(this.lap) * (1 + .48 * this.boostLevel) + (this.draft ? 5 : 0);
    // Debug autopilot follows the traffic ahead as well as the canyon's racing line.
    if (input.auto && !(this.s > JUMP.lip-90 && this.s < JUMP.end)) {
      const aim = pilotLine(wrap(this.s+12), -1, 0, this.layout);
      for (const r of this.rivals) targetSpeed = trafficSpeed(this, r, aim, targetSpeed);
    }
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
        if (result === 'respawn') damageHull(this, 25, 0);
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
    if (oldS < JUMP.lip - 105 && this.s >= JUMP.lip - 105)
      this.notify('ramp');
    if (oldS < 2930 && this.s >= 2930)
      this.notify('fork');
    if (this.shield > 0) this.objects(oldS, this.s, oldU);
    // The final fraction of the tick belongs to the rollout.
    const crossing = crossingTime(oldD, this.distance, this.raceTime, dt);
    if (crossing !== null) {
      dt = crossing - this.raceTime;
      this.distance = FINISH;
    }
    this.updateRivals(dt);
    const progress = Math.max(0, this.distance - oldD);
    this.score += progress * (.40 + .24 * this.boostLevel) * (1 + .08 * (this.combo - 1));
    this.speedRatio = clamp((this.speed - 32) / 83, 0, 1.65);
    this.topKmh = Math.max(this.topKmh, this.speed * 3.6);
    this.s = wrap(this.distance);
    this.raceTime += dt;
    if (this.shield <= 0) {
      this.classify();
      return;
    }
    this.clock.advance(oldD, this.distance, dt, this.onGate);
    if (crossing !== null) {
      this.finishTime = crossing;
      this.isPlaying = this.showGhost = this.draft = false;
      this.draftRival = null;
      this.position = 1 + this.rivals.filter(r => r.finishTime !== null && r.finishTime < crossing).length;
      this.notify('finish');
      return;
    }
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
