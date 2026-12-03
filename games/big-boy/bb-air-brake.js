// Pressures are gauge bar. Each distributor compares pipe pressure to its local
// charged auxiliary reservoir. Displaced cylinder air is exhausted on release.
import { BIG_BOY_SPECS } from './specs.js';
const { engineWeightTons: engineMass, totalWeightTons: mass } = BIG_BOY_SPECS.identity;
export const brakeNotches = ['Lösen', 'Fahrt', 'Betriebsbremsung', 'Vollbremsung'];
const targets = [5, 5, 4.35, 3.55];
const follow = (a, b, t, tau) => b + (a - b) * Math.exp(-t / tau);
function distributor(unit, pipe, dt) {
  // The reference chamber retains the charge at release. The service reservoir
  // delivers mass to the cylinder (effective cylinder/reservoir volume 0.30).
  const demand = Math.min(3.6, Math.max(0, 2.52 * (unit.reference - pipe)));
  const next = follow(unit.cylinder, Math.min(unit.aux, demand), dt, demand > unit.cylinder ? 0.83 : 1.55);
  unit.aux -= Math.max(0, next - unit.cylinder) * 0.3;
  unit.cylinder = next;
  if (pipe > unit.aux && demand < 0.15) {
    const charged = follow(unit.aux, pipe, dt, 3.1);
    unit.reference = Math.max(unit.reference, charged);
    const used = charged - unit.aux;
    unit.aux = charged;
    return used;
  }
  return 0;
}
const charged = () => ({ aux: 5, reference: 5, cylinder: 0 });
export class AirBrake {
  constructor() {
    this.notch = 1;
    this.independent = 0;
    this.main = 8;
    this.pipe = 5;
    this.tailPipe = 5;
    this.engine = charged();
    this.tender = charged();
    this.independentBar = 0;
    this.pumping = false;
    this.engineBar = 0;
    this.tenderBar = 0;
    this.distance = 0;
    this.deceleration = 0;
    this.forceKN = this.engineForceKN = 0;
    this.measuring = false;
    this.commanded = false;
  }
  advance(dt, speed) {
    const command = this.notch >= 2 || this.independent > 0;
    if (dt <= 0) return this.forceKN;
    if (command && !this.commanded) {
      this.distance = 0;
      this.measuring = true;
    }
    this.commanded = command;
    // Small pneumatic substeps keep the distributor and its pilot stable on slow displays.
    const n = Math.max(1, Math.ceil(dt / 0.12)),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      const target = Math.min(this.main, targets[this.notch]);
      const fast = target < this.pipe || this.notch === 0;
      const next = follow(this.pipe, target, h, fast ? 0.85 : 2.5);
      this.main -= Math.max(0, next - this.pipe) * 0.29;
      this.pipe = next;
      this.tailPipe = follow(this.tailPipe, this.pipe, h, 0.48);
      this.main -= 0.24 * (distributor(this.engine, this.pipe, h) + distributor(this.tender, this.tailPipe, h));
      const independent = follow(this.independentBar, Math.min(this.main, 3.6 * this.independent), h, 0.72);
      this.main -= 0.14 * Math.max(0, independent - this.independentBar);
      this.independentBar = independent;
      this.main -= 0.0018 * h;
      if (this.main < 7.7) this.pumping = true;
      if (this.main >= 8.4) this.pumping = false;
      if (this.pumping) this.main = Math.min(8.42, this.main + 0.14 * h);
    }
    this.engineBar = Math.max(this.independentBar, this.engine.cylinder);
    this.tenderBar = this.tender.cylinder;
    const mu = 0.135 + 0.155 / (1 + Math.abs(speed) / 7.5);
    const effortPerTonBar = (9.81 * 0.56 * mu) / 3.6;
    this.engineForceKN = effortPerTonBar * engineMass * this.engineBar;
    this.forceKN = this.engineForceKN + effortPerTonBar * (mass - engineMass) * this.tenderBar;
    return this.forceKN;
  }
  record(dt, oldSpeed, speed, onRollers) {
    if (dt <= 0) return;
    this.deceleration = Math.max(0, (Math.abs(oldSpeed) - Math.abs(speed)) / dt);
    if (this.measuring && !onRollers) this.distance += Math.abs(speed) * dt;
    if (!speed || (!this.commanded && this.forceKN < 1)) this.measuring = false;
  }
}
