// Pure simulation engine for Bastion 3D Tower Defense v0.3.0
// Handles multi-lane routing, closable gate, 8 branching upgrades, 3 visible synergies,
// flying/stealth/armored enemies, 4 active abilities (Overdrive/EMP/Mine/Bastion-Beam),
// capped wave interest, tactical bonus cards, boss phases, campaign victory & endless mode.
// Zero DOM or Three.js dependencies.

import {
  COLS, ROWS, MAX_TOWER_LVL, CAMPAIGN_WAVES, STARTING_GOLD, STARTING_ENERGY, STARTING_LIVES, MAX_LIVES,
  OVERDRIVE_DUR, OVERDRIVE_CD,
  EMP_CD, EMP_STUN_DUR, EMP_BOSS_SLOW_DUR, EMP_SHIELD_SHRED, EMP_REVEAL_DUR,
  MINE_CD, MAX_ACTIVE_MINES, BEAM_CD, CARD_OFFER_WAVES,
  TOWER_TYPES, SYNERGIES, BONUS_CARDS,
  getMapConfig, buildMapPaths,
  getTowerEnergyCost, getGeneratorOutput, getTowerTurnSpeed,
  getUpgradeCost, getNextLevel2Stats, getBranchById, getBranchStatsPreview,
  getSellValue, getEarlyWaveBonus, buildWaveQueue, getWavePreview,
  computeWaveInterest, getBonusCardChoices
} from './td-data.js';

export function normalizeAngle(rad) {
  let a = rad % (Math.PI * 2);
  if (a > Math.PI) a -= Math.PI * 2;
  if (a <= -Math.PI) a += Math.PI * 2;
  return a;
}

export function normalizeAngleDiff(targetRad, currentRad) {
  return normalizeAngle(targetRad - currentRad);
}

export class TowerSim {
  constructor(options = {}) {
    this.rng = typeof options.rng === 'function' ? options.rng : Math.random;
    this.hooks = options.hooks || {};
    this.mapIdx = 0;
    this.mode = 'campaign'; // 'campaign' | 'endless'
    this.reset(0, 'campaign');
  }

  reset(newMapIdx = this.mapIdx, newMode = this.mode) {
    const parsedIdx = Number.isInteger(newMapIdx) ? newMapIdx : parseInt(newMapIdx, 10);
    this.mapIdx = Number.isFinite(parsedIdx) ? Math.max(0, Math.min(3, parsedIdx)) : 0;
    this.mode = newMode === 'endless' ? 'endless' : 'campaign';

    const mapData = buildMapPaths(this.mapIdx);
    this.mapIdx = mapData.mapIndex;
    this.mapConfig = mapData.config;
    this.pathCells = mapData.pathCells;
    this.lanes = mapData.lanes;
    this.waypoints = mapData.waypoints;

    // Gate state (Map 3: Zwillings-Tor)
    this.gateClosed = false;
    this.gateWavesLeft = 0;
    this._laneSpawnCounter = 0;

    this.gold = STARTING_GOLD;
    this.lives = STARTING_LIVES;
    this.wave = 0;
    this.score = 0;
    this.elapsedTime = 0;
    this.speedMult = 1;
    this.autoWave = false;
    this.autoWaveTimer = 0;
    this.earlyWaveLockTimer = 0;

    // 4 Active Abilities
    this.overdriveTimer = 0;
    this.overdriveCooldown = 0;
    this.empCooldown = 0;
    this.mineCooldown = 0;
    this.beamCooldown = 0;

    // Economy: Interest & Bonus Cards
    this.activePerks = [];
    this.offeredCardWaves = new Set();
    this.pendingCardOffer = null;
    this.totalInterestEarned = 0;
    this.lastInterestEarned = 0;

    // Visible Synergies state
    this.comboStats = { shatter: 0, lock: 0, thermal: 0 };
    this.lastCombo = null; // { id, name, icons, bonusPct, count, timer }
    this._comboTextCd = 0;

    this.shakeTime = 0;
    this.shakeMag = 0;
    this.shakeDirX = 0;
    this.shakeDirY = 0;
    this.waveBanner = null;
    this.bossIntro = null;

    this.waveQueue = [];
    this.spawnCooldown = 0;
    this.waveWasOngoing = false;
    this.gameOver = false;
    this.victory = false;
    this.campaignCleared = false;
    this.nextTowerId = 1;
    this.nextEnemyId = 1;
    this.nextMineId = 1;

    this.towers = [];
    this.enemies = [];
    this.mines = [];
    this.projectiles = [];
    this.beams = [];
    this.lightningArcs = [];
    this.particles = [];
    this.sparks = [];
    this.debris = [];
    this.craters = [];
    this.burnZones = [];
    this.muzzleFlashes = [];
    this.overdriveWaves = []; // also holds EMP arena waves via .color
    this.floatTexts = [];
  }

  emit(name, payload) {
    if (this.hooks && typeof this.hooks[name] === 'function') {
      this.hooks[name](payload);
    }
  }

  hasPerk(id) {
    return this.activePerks.includes(id);
  }

  getProjectedInterest() {
    return computeWaveInterest(this.gold, this.activePerks);
  }

  isWaveOngoing() {
    return this.wave > 0 && (this.waveQueue.length > 0 || this.enemies.length > 0);
  }

  /**
   * The four special actions are offered only while a wave is actually running
   * (including endless). The build phase — before wave 1 and between waves —
   * and the victory / game-over overlays keep the dock hidden.
   * Ability cooldowns advance only while `isWaveOngoing()` is true. A wave
   * started from the build phase readies them again; an early call during
   * combat does not.
   */
  abilitiesDockVisible() {
    if (this.gameOver || this.victory) return false;
    return this.isWaveOngoing();
  }

  getNextWaveNumber() {
    return this.wave + 1;
  }

  getNextWavePreview() {
    return getWavePreview(this.getNextWaveNumber());
  }

  getActiveBoss() {
    let boss = null;
    for (const en of this.enemies) {
      if (en.kind === 'boss' && en.hp > 0) {
        if (!boss || en.maxHp > boss.maxHp) boss = en;
      }
    }
    return boss;
  }

  getLane(laneIdx) {
    return this.lanes[laneIdx] || this.lanes[0];
  }

  getBastionPos() {
    const wps = this.lanes[0].waypoints;
    return wps[wps.length - 1];
  }

  getEnemyPathProgress(en) {
    const lane = this.getLane(en.lane || 0);
    const wps = lane.waypoints;
    const wpIdx = Math.max(1, Math.min(wps.length - 1, en.wp || 1));
    const targetWp = wps[wpIdx];
    if (!targetWp) return en.progress || 0;
    const distFromStart = (lane.cumDist[wpIdx] || 0) - Math.hypot(targetWp.x - en.x, targetWp.y - en.y);
    return distFromStart / Math.max(1, lane.totalLen);
  }

  // --- Targeting rules for Flying & Stealth ---
  canTowerTarget(tw, en) {
    if (!tw || !en || en.hp <= 0) return false;
    if (en.flying && tw.def.canTargetAir === false) return false;
    if (en.stealth && en.revealedTimer <= 0) {
      // Frost-Prisma and upgraded Puls (L2+) detect stealth; others require it to be revealed first
      if (tw.def.id === 'frost') return true;
      if (tw.def.id === 'pulse' && tw.lvl >= 2) return true;
      return false;
    }
    return true;
  }

  revealEnemy(en, dur = 4.5, showCallout = true) {
    if (!en || !en.stealth) return;
    const wasHidden = en.revealedTimer <= 0;
    en.revealedTimer = Math.max(en.revealedTimer, dur);
    if (wasHidden && showCallout) {
      this.addSparkBurst(en.x, en.y, '#67e8f9', 6, 2.2);
      this.addFloatText(en.x, en.y - 0.3, '👁️ ENTDECKT!', '#67e8f9', 0.88);
    }
  }

  // --- Synergy registration ---
  _triggerSynergy(synId, en) {
    const def = SYNERGIES[synId];
    if (!def) return 0;
    const amp = this.hasPerk('synergy_amp') ? 0.20 : 0;
    const bonus = def.bonus + amp;
    this.comboStats[synId] = (this.comboStats[synId] || 0) + 1;
    this.lastCombo = {
      id: synId,
      name: def.name,
      icons: def.icons,
      bonusPct: Math.round(bonus * 100),
      count: this.comboStats[synId],
      timer: 4.5
    };
    if (this._comboTextCd <= 0 && en) {
      this._comboTextCd = 0.55;
      this.addFloatText(en.x, en.y - 0.42, `${def.icons} ${def.name.toUpperCase()} +${Math.round(bonus * 100)}%`, def.color, 0.92);
      this.emit('sound', { type: 'synergy' });
    }
    this.emit('synergy', { id: synId, bonus, enemy: en });
    return bonus;
  }

  triggerShake(mag = 4, dur = 0.16, dirX = 0, dirY = 0) {
    if (mag >= this.shakeMag) {
      this.shakeMag = mag;
      const len = Math.hypot(dirX, dirY);
      if (len > 0.001) {
        this.shakeDirX = dirX / len;
        this.shakeDirY = dirY / len;
      } else {
        this.shakeDirX = 0;
        this.shakeDirY = 0;
      }
    }
    this.shakeTime = Math.max(this.shakeTime, dur);
  }

  addFloatText(x, y, text, color = '#ffffff', scale = 1) {
    if (this.floatTexts.length > 36) this.floatTexts.shift();
    this.floatTexts.push({ x, y, text, color, scale, life: 0.95, maxLife: 0.95 });
  }

  addSparkBurst(x, y, color, count = 6, speed = 2.6) {
    for (let i = 0; i < count; i++) {
      if (this.sparks.length >= 160) this.sparks.shift();
      const a = this.rng() * Math.PI * 2;
      const v = speed * (0.45 + this.rng() * 0.85);
      this.sparks.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: 0.25 + this.rng() * 0.22,
        maxLife: 0.47,
        color,
        size: 2.0 + this.rng() * 2.2
      });
    }
  }

  addDebrisBurst(x, y, color, count = 6, power = 1.0) {
    for (let i = 0; i < count; i++) {
      if (this.debris.length >= 120) this.debris.shift();
      const a = this.rng() * Math.PI * 2;
      const spd = (1.3 + this.rng() * 2.4) * power;
      this.debris.push({
        x, y,
        z: 0.24 + this.rng() * 0.16,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        vz: (2.2 + this.rng() * 2.6) * power,
        rx: this.rng() * 6,
        ry: this.rng() * 6,
        vrot: (this.rng() - 0.5) * 14,
        color,
        size: (0.045 + this.rng() * 0.045) * Math.min(1.5, power),
        life: 0.65 + this.rng() * 0.45,
        maxLife: 1.1
      });
    }
  }

  getTowerMuzzlePos(tw) {
    const dist = tw.def.id === 'rail' ? 0.54 : (tw.def.id === 'mortar' ? 0.36 : 0.42);
    const angle = Number.isFinite(tw.angle) ? tw.angle : 0;
    return {
      x: tw.x + Math.cos(angle) * dist,
      y: tw.y + Math.sin(angle) * dist
    };
  }

  addMuzzleFlash(tw, color) {
    if (this.muzzleFlashes.length >= 24) this.muzzleFlashes.shift();
    const muz = this.getTowerMuzzlePos(tw);
    this.muzzleFlashes.push({
      towerId: tw.id,
      x: muz.x,
      y: muz.y,
      z: tw.def.id === 'mortar' ? 0.52 : 0.34,
      color,
      scale: tw.def.id === 'mortar' ? 1.35 : (tw.def.id === 'rail' ? 1.25 : 0.85),
      life: 0.09,
      maxLife: 0.09
    });
  }

  addCrater(x, y, radius = 0.85, burning = false) {
    if (this.craters.length >= 28) this.craters.shift();
    this.craters.push({
      x, y,
      radius,
      burning,
      life: burning ? 3.8 : 6.0,
      maxLife: burning ? 3.8 : 6.0
    });
  }

  // --- Gate control (Map 3: Zwillings-Tor) ---
  hasGate() {
    return !!this.mapConfig.gate;
  }

  isGateTile(col, row) {
    const g = this.mapConfig.gate;
    return !!g && g.col === col && g.row === row;
  }

  closeGate() {
    const g = this.mapConfig.gate;
    if (!g || this.gameOver || this.victory) return { ok: false, reason: 'no_gate' };
    if (this.gateClosed && this.gateWavesLeft >= g.durationWaves) {
      return { ok: false, reason: 'already_max' };
    }
    if (this.gold < g.cost) {
      this.emit('feedback', { text: `Nicht genug Gold für Energietor (${this.gold}/${g.cost}💰)!`, color: '#fb7185' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_gold' };
    }
    this.gold -= g.cost;
    this.gateClosed = true;
    this.gateWavesLeft = g.durationWaves;

    for (const en of this.enemies) {
      if (en.lane === g.blockedLane && en.wp <= g.forkWpIndex) {
        en.lane = g.fallbackLane;
      }
    }

    const gx = g.col + 0.5;
    const gy = g.row + 0.5;
    this.particles.push({ x: gx, y: gy, maxR: 1.05, life: 0.30, color: '#f59e0b', ring: true });
    this.addSparkBurst(gx, gy, '#fbbf24', 10, 2.8);
    this.addFloatText(gx, gy - 0.3, `🚧 TOR ZU (${g.durationWaves}W)`, '#fbbf24', 1.05);
    this.triggerShake(2.4, 0.14, 0, 1);
    this.emit('feedback', { text: `🚧 Nord-Tor versiegelt (${g.durationWaves} Wellen) – Gegner weichen in den Süd-Canyon aus!`, color: '#fbbf24' });
    this.emit('sound', { type: 'gateClose' });
    return { ok: true, cost: g.cost, wavesLeft: this.gateWavesLeft };
  }

  openGate(manual = true) {
    const g = this.mapConfig.gate;
    if (!g || !this.gateClosed) return { ok: false };
    this.gateClosed = false;
    this.gateWavesLeft = 0;
    const gx = g.col + 0.5;
    const gy = g.row + 0.5;
    this.particles.push({ x: gx, y: gy, maxR: 0.85, life: 0.24, color: '#4ade80', ring: true });
    this.addFloatText(gx, gy - 0.3, '🔓 TOR OFFEN', '#4ade80', 0.95);
    if (manual) {
      this.emit('feedback', { text: '🔓 Nord-Tor geöffnet – Gegner teilen sich wieder auf beide Spuren.', color: '#7dd3fc' });
    } else {
      this.emit('feedback', { text: '🔓 Energie-Sperre abgelaufen: Nord-Tor wieder offen!', color: '#fb923c' });
    }
    this.emit('sound', { type: 'gateOpen' });
    return { ok: true };
  }

  toggleGate() {
    if (!this.hasGate()) return { ok: false };
    return this.gateClosed ? this.openGate(true) : this.closeGate();
  }

  // --- Towers ---
  canBuildAt(col, row) {
    if (this.gameOver || this.victory) return false;
    if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return false;
    if (this.pathCells.has(`${col},${row}`)) return false;
    if (this.towers.some(t => t.col === col && t.row === row)) return false;
    return true;
  }

  getEnergyStats() {
    let used = 0;
    let produced = 0;
    for (const tw of this.towers) {
      if (tw.def.isGenerator) produced += (tw.energyOutput || 0);
      else used += (tw.energyCost || 0);
    }
    const capacity = STARTING_ENERGY + produced;
    const free = capacity - used;
    const ratio = capacity > 0 ? used / capacity : 1;
    return { used, capacity, free, ratio };
  }

  hasEnergyFor(additionalCost) {
    if (!additionalCost || additionalCost <= 0) return true;
    return this.getEnergyStats().free >= additionalCost;
  }

  canSellTower(tw) {
    if (!tw || !this.towers.includes(tw)) return { ok: false, deficit: 0 };
    if (!tw.def.isGenerator) return { ok: true, deficit: 0 };
    const e = this.getEnergyStats();
    const remainingCap = e.capacity - (tw.energyOutput || 0);
    if (remainingCap < e.used) {
      return { ok: false, deficit: e.used - remainingCap };
    }
    return { ok: true, deficit: 0 };
  }

  _initialFacingAngle(x, y) {
    let bestDist = Infinity;
    let bestAngle = 0;
    for (const cellKey of this.pathCells) {
      const [cStr, rStr] = cellKey.split(',');
      const px = parseInt(cStr, 10) + 0.5;
      const py = parseInt(rStr, 10) + 0.5;
      const d = Math.hypot(px - x, py - y);
      if (d < bestDist) {
        bestDist = d;
        bestAngle = Math.atan2(py - y, px - x);
      }
    }
    return bestAngle;
  }

  buildTower(col, row, typeId) {
    if (!this.canBuildAt(col, row)) return { ok: false, reason: 'blocked' };
    const def = TOWER_TYPES.find(t => t.id === typeId);
    if (!def) return { ok: false, reason: 'invalid_type' };
    if (this.gold < def.cost) {
      this.emit('feedback', { text: `Nicht genug Gold für ${def.name} (${this.gold}/${def.cost}💰)!`, color: '#fb7185' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_gold' };
    }
    const energyCost = getTowerEnergyCost(def, 1);
    if (!def.isGenerator && !this.hasEnergyFor(energyCost)) {
      const e = this.getEnergyStats();
      this.emit('feedback', {
        text: `⚡ Energiemangel (${e.used}/${e.capacity} ⚡, benötigt +${energyCost} ⚡) – baue oder verbessere einen Generator!`,
        color: '#fbbf24'
      });
      this.emit('sound', { type: 'bad' });
      this.emit('energyShortage', { needed: energyCost, used: e.used, capacity: e.capacity });
      return { ok: false, reason: 'no_energy', needed: energyCost, free: e.free };
    }

    this.gold -= def.cost;
    const rangeMult = this.hasPerk('optics') ? 1.10 : 1.0;
    const tx = col + 0.5;
    const ty = row + 0.5;
    const tw = {
      id: this.nextTowerId++,
      col, row,
      x: tx, y: ty,
      def,
      lvl: 1,
      branch: null,
      branchDef: null,
      spent: def.cost,
      dmg: def.dmg,
      range: def.isGenerator ? 0 : def.range * rangeMult,
      rate: def.rate,
      slow: def.slow || 0,
      turnSpeed: getTowerTurnSpeed(def, 1),
      aimTolerance: ((def.aimToleranceDeg ?? 14) * Math.PI) / 180,
      energyCost,
      energyOutput: def.isGenerator ? getGeneratorOutput(1) : 0,
      targetMode: 'first',
      lockedTarget: null,
      kills: 0,
      recoil: 0,
      cd: 0,
      angle: def.omnidirectional ? 0 : this._initialFacingAngle(tx, ty),
      pulseCount: 0,
      heavyShotCount: 0
    };
    this.towers.push(tw);
    this.particles.push({ x: tw.x, y: tw.y, maxR: 0.65, life: 0.22, color: def.color, ring: true });
    if (def.isGenerator) {
      this.addFloatText(tw.x, tw.y - 0.3, `+${tw.energyOutput} ⚡`, '#34d399', 0.9);
      this.emit('feedback', { text: `🔋 Generator gebaut (+${tw.energyOutput} ⚡ Kapazität)!`, color: '#4ade80' });
    }
    this.emit('sound', { type: 'build' });
    return { ok: true, tower: tw };
  }

  upgradeTower(tw, branchId = null) {
    if (!tw || !this.towers.includes(tw)) return { ok: false, reason: 'missing' };
    if (tw.lvl >= MAX_TOWER_LVL) return { ok: false, reason: 'maxed' };

    const cost = getUpgradeCost(tw);
    if (cost === null || this.gold < cost) {
      this.emit('feedback', { text: `Nicht genug Gold für Upgrade (${this.gold}/${cost}💰)!`, color: '#fb7185' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_gold' };
    }

    // Generator upgrades (no branch split, increases energy capacity per build slot)
    if (tw.def.isGenerator) {
      const nextLvl = tw.lvl + 1;
      const prevOut = tw.energyOutput || 0;
      const nextOut = getGeneratorOutput(nextLvl);
      const gain = nextOut - prevOut;
      this.gold -= cost;
      tw.spent += cost;
      tw.lvl = nextLvl;
      tw.energyOutput = nextOut;

      this.particles.push({ x: tw.x, y: tw.y, maxR: nextLvl === 3 ? 0.92 : 0.72, life: 0.28, color: '#34d399', ring: true });
      this.addSparkBurst(tw.x, tw.y, '#34d399', nextLvl === 3 ? 12 : 8, 2.6);
      this.addFloatText(tw.x, tw.y - 0.35, `+${gain} ⚡`, '#34d399', 1.0);
      this.emit('sound', { type: 'upgrade' });
      this.emit('feedback', {
        text: nextLvl === 3
          ? `★ Fusions-Generator Stufe 3/3: liefert jetzt +${nextOut} ⚡!`
          : `⬆ Generator Stufe 2/3: liefert jetzt +${nextOut} ⚡!`,
        color: '#4ade80'
      });
      return { ok: true, tower: tw, cost };
    }

    // Energy cap check for weapon tower upgrades
    const nextEnergyCost = getTowerEnergyCost(tw.def, tw.lvl + 1);
    const extraEnergy = Math.max(0, nextEnergyCost - (tw.energyCost || 0));
    if (extraEnergy > 0 && !this.hasEnergyFor(extraEnergy)) {
      const e = this.getEnergyStats();
      this.emit('feedback', {
        text: `⚡ Energiemangel für Upgrade (${e.used}/${e.capacity} ⚡, benötigt +${extraEnergy} ⚡) – Generator bauen/upgraden!`,
        color: '#fbbf24'
      });
      this.emit('sound', { type: 'bad' });
      this.emit('energyShortage', { needed: extraEnergy, used: e.used, capacity: e.capacity });
      return { ok: false, reason: 'no_energy', needed: extraEnergy, free: e.free };
    }

    if (tw.lvl === 1) {
      const nxt = getNextLevel2Stats(tw);
      this.gold -= cost;
      tw.spent += cost;
      tw.lvl = 2;
      tw.dmg = nxt.dmg;
      tw.range = nxt.range;
      tw.rate = nxt.rate;
      tw.turnSpeed = nxt.turnSpeed;
      tw.energyCost = nextEnergyCost;
      if (tw.def.id === 'frost') tw.slow = nxt.slow;

      this.particles.push({ x: tw.x, y: tw.y, maxR: 0.72, life: 0.24, color: '#4ade80', ring: true });
      this.addSparkBurst(tw.x, tw.y, '#fbbf24', 8, 2.5);
      this.emit('sound', { type: 'upgrade' });
      const extraHint = tw.def.id === 'pulse' ? ' (deckt jetzt Tarnung auf!)' : '';
      this.emit('feedback', { text: `⬆ Stufe 2/3 erreicht${extraHint} – Pfadwahl auf Stufe 3 frei!`, color: '#4ade80' });
      return { ok: true, tower: tw, cost };
    }

    const branch = getBranchById(tw.def.id, branchId);
    if (!branch) return { ok: false, reason: 'branch_required' };

    const nxt = getBranchStatsPreview(tw, branch);
    this.gold -= cost;
    tw.spent += cost;
    tw.lvl = 3;
    tw.branch = branch.id;
    tw.branchDef = branch;
    tw.dmg = nxt.dmg;
    tw.range = nxt.range;
    tw.rate = nxt.rate;
    tw.turnSpeed = nxt.turnSpeed;
    tw.energyCost = nextEnergyCost;
    if (tw.def.id === 'frost') tw.slow = nxt.slow;

    this.particles.push({ x: tw.x, y: tw.y, maxR: 0.92, life: 0.30, color: branch.color, ring: true });
    this.addSparkBurst(tw.x, tw.y, branch.color, 12, 3.0);
    this.addFloatText(tw.x, tw.y - 0.35, `${branch.icon} ${branch.name.toUpperCase()}!`, branch.color, 1.05);
    this.emit('sound', { type: 'upgrade' });
    this.emit('feedback', { text: `★ Spezialisierung gewählt: ${branch.icon} ${branch.name}!`, color: '#4ade80' });
    return { ok: true, tower: tw, branch, cost };
  }

  sellTower(tw) {
    if (!tw || !this.towers.includes(tw)) return { ok: false, reason: 'missing' };
    const sellCheck = this.canSellTower(tw);
    if (!sellCheck.ok) {
      this.emit('feedback', {
        text: `⚡ Verkauf blockiert: ${sellCheck.deficit} ⚡ werden noch von aktiven Türmen benötigt!`,
        color: '#fb7185'
      });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'energy_in_use', deficit: sellCheck.deficit };
    }
    const refund = getSellValue(tw);
    this.gold += refund;
    this.towers = this.towers.filter(t => t !== tw);
    const label = tw.def.isGenerator ? 'Generator' : 'Turm';
    this.emit('feedback', { text: `💸 ${label} verkauft (+${refund}💰)`, color: '#7dd3fc' });
    this.emit('sound', { type: 'sell' });
    return { ok: true, refund };
  }

  // --- Bonus Cards (between waves 4, 8, 12, 16) ---
  pickBonusCard(cardId) {
    if (!this.pendingCardOffer) return { ok: false, reason: 'no_offer' };
    const card = this.pendingCardOffer.cards.find(c => c.id === cardId);
    if (!card) return { ok: false, reason: 'invalid_card' };

    this.activePerks.push(card.id);
    this.pendingCardOffer = null;

    if (card.id === 'optics') {
      for (const tw of this.towers) {
        if (!tw.def.isGenerator) tw.range *= 1.10;
      }
    } else if (card.id === 'vault') {
      this.gold += 35;
    } else if (card.id === 'ordnance') {
      this.gold += 30;
      this.empCooldown *= 0.5;
      this.mineCooldown *= 0.5;
    } else if (card.id === 'capacitor') {
      this.overdriveCooldown *= 0.5;
      this.beamCooldown *= 0.5;
    } else if (card.id === 'fortify') {
      this.lives = Math.min(MAX_LIVES, this.lives + 5);
    }

    this.emit('sound', { type: 'cardPick' });
    this.emit('feedback', { text: `🃏 Taktik-Karte aktiv: ${card.icon} ${card.name} (${card.short})!`, color: '#4ade80' });
    this.emit('cardPicked', { card });
    return { ok: true, card };
  }

  skipBonusCard() {
    if (!this.pendingCardOffer) return false;
    this.pendingCardOffer = null;
    return true;
  }

  // --- 4 Active Abilities ---
  triggerOverdrive() {
    if (this.gameOver || this.victory || this.overdriveTimer > 0 || this.overdriveCooldown > 0) {
      return false;
    }
    const cdMult = this.hasPerk('capacitor') ? 0.75 : 1.0;
    this.overdriveTimer = OVERDRIVE_DUR;
    this.overdriveCooldown = OVERDRIVE_CD * cdMult;
    this.triggerShake(3.8, 0.22, 0, -1);
    this.emit('sound', { type: 'overdrive' });

    const bastion = this.getBastionPos();
    this.overdriveWaves.push({
      x: bastion.x, y: bastion.y,
      maxR: 15.5, life: 0.95, maxLife: 0.95,
      color: '#fde047'
    });

    for (const tw of this.towers) {
      this.particles.push({ x: tw.x, y: tw.y, maxR: 0.95, life: 0.28, color: '#fbbf24', ring: true, subtle: true });
      this.addSparkBurst(tw.x, tw.y, '#fde047', 8, 2.8);
    }
    if (this.towers.length > 0) {
      this.addFloatText(this.towers[0].x, Math.max(0.8, this.towers[0].y - 0.5), '⚡ OVERDRIVE!', '#fde047', 1.25);
    } else {
      this.emit('feedback', { text: '⚡ Overdrive aktiv (+65% Feuerrate & +20% Schaden)!', color: '#fde047' });
    }
    return true;
  }

  triggerEmp() {
    if (this.gameOver || this.victory || this.empCooldown > 0) return { ok: false, reason: 'cooldown' };
    const cdMult = this.hasPerk('ordnance') ? 0.75 : 1.0;
    this.empCooldown = EMP_CD * cdMult;

    const bastion = this.getBastionPos();
    this.overdriveWaves.push({
      x: bastion.x, y: bastion.y,
      maxR: 16.0, life: 0.85, maxLife: 0.85,
      color: '#22d3ee'
    });
    this.triggerShake(3.2, 0.20, -1, 0);
    this.emit('sound', { type: 'emp' });

    let affected = 0;
    let revealed = 0;
    for (const en of this.enemies) {
      if (en.hp <= 0) continue;
      affected++;
      if (en.stealth && en.revealedTimer <= 0) revealed++;
      if (en.stealth) this.revealEnemy(en, EMP_REVEAL_DUR, false);

      if (en.shield > 0) {
        const shred = en.shield * EMP_SHIELD_SHRED;
        en.shield = Math.max(0, en.shield - shred);
        this.addSparkBurst(en.x, en.y, '#22d3ee', 5, 2.5);
      }
      if (en.kind === 'boss') {
        en.slowTimer = Math.max(en.slowTimer, EMP_BOSS_SLOW_DUR);
        en.slowFactor = Math.min(en.slowFactor || 1, 0.55);
      } else {
        en.stunTimer = Math.max(en.stunTimer || 0, EMP_STUN_DUR);
      }
    }

    this.addFloatText(bastion.x - 1.2, Math.max(1.0, bastion.y - 0.4), `🌀 EMP-STOSS!`, '#22d3ee', 1.2);
    this.emit('feedback', {
      text: revealed > 0
        ? `🌀 EMP-Stoß: ${affected} Gegner gelähmt, Schilde geschwächt & ${revealed} Phantome enttarnt!`
        : `🌀 EMP-Stoß: ${affected} Gegner kurzzeitig gelähmt & Schilde geschwächt!`,
      color: '#22d3ee'
    });
    return { ok: true, affected, revealed };
  }

  canPlaceMineAt(col, row) {
    if (this.gameOver || this.victory) return false;
    if (this.mineCooldown > 0) return false;
    if (this.mines.length >= MAX_ACTIVE_MINES) return false;
    if (!this.pathCells.has(`${col},${row}`)) return false;
    if (this.mines.some(m => m.col === col && m.row === row)) return false;
    return true;
  }

  placeMine(col, row) {
    if (this.mineCooldown > 0) return { ok: false, reason: 'cooldown' };
    if (this.mines.length >= MAX_ACTIVE_MINES) {
      this.emit('feedback', { text: `Maximal ${MAX_ACTIVE_MINES} Plasma-Minen gleichzeitig aktiv!`, color: '#fb923c' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'max_mines' };
    }
    if (!this.canPlaceMineAt(col, row)) {
      this.emit('feedback', { text: 'Plasma-Minen müssen auf ein freies Pfadfeld gesetzt werden!', color: '#fb923c' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'invalid_tile' };
    }
    const cdMult = this.hasPerk('ordnance') ? 0.75 : 1.0;
    this.mineCooldown = MINE_CD * cdMult;
    const mine = {
      id: this.nextMineId++,
      col, row,
      x: col + 0.5,
      y: row + 0.5,
      radius: 1.75,
      triggerRadius: 0.72,
      dmg: 140 + Math.max(1, this.wave) * 28
    };
    this.mines.push(mine);
    this.particles.push({ x: mine.x, y: mine.y, maxR: 0.75, life: 0.26, color: '#fb923c', ring: true });
    this.addFloatText(mine.x, mine.y - 0.3, '💣 MINE SCHARF', '#fb923c', 0.92);
    this.emit('sound', { type: 'minePlant' });
    this.emit('feedback', { text: '💣 Plasma-Mine auf dem Pfad platziert!', color: '#fb923c' });
    return { ok: true, mine };
  }

  _detonateMine(mine) {
    let hitCount = 0;
    for (const en of this.enemies) {
      if (en.hp <= 0 || en.flying) continue;
      if (Math.hypot(en.x - mine.x, en.y - mine.y) <= mine.radius) {
        this.applyDamageToEnemy(en, mine.dmg, 'ability', null, { ignoreArmor: true });
        hitCount++;
      }
    }
    this.particles.push({ x: mine.x, y: mine.y, maxR: mine.radius, life: 0.34, color: '#f97316', ring: true });
    this.addSparkBurst(mine.x, mine.y, '#fbbf24', 18, 4.0);
    this.addDebrisBurst(mine.x, mine.y, '#fb923c', 10, 1.15);
    this.addCrater(mine.x, mine.y, 1.15, false);
    this.addFloatText(mine.x, mine.y - 0.35, `💥 MINEN-TREFFER!`, '#fde047', 1.1);
    this.triggerShake(4.2, 0.20, 0, -1);
    this.emit('sound', { type: 'mineBlast' });
    return hitCount;
  }

  triggerBastionBeam() {
    if (this.gameOver || this.victory || this.beamCooldown > 0) return { ok: false, reason: 'cooldown' };
    // Pick highest-priority target (Boss > Armored > closest to Bastion)
    let target = null;
    let bestScore = -Infinity;
    for (const en of this.enemies) {
      if (en.hp <= 0) continue;
      const prog = this.getEnemyPathProgress(en);
      const prio = (en.kind === 'boss' ? 100 : (en.kind === 'armored' ? 40 : 0)) + prog * 10;
      if (prio > bestScore) {
        bestScore = prio;
        target = en;
      }
    }
    if (!target) {
      this.emit('feedback', { text: '☀️ Bastion-Strahl braucht mindestens ein Ziel auf dem Feld!', color: '#fb923c' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_target' };
    }

    const cdMult = this.hasPerk('capacitor') ? 0.75 : 1.0;
    this.beamCooldown = BEAM_CD * cdMult;
    const bastion = this.getBastionPos();
    const dmg = 220 + Math.max(1, this.wave) * 42;
    const blastR = 1.45;
    let hitCount = 0;

    for (const en of this.enemies) {
      if (en.hp <= 0) continue;
      if (Math.hypot(en.x - target.x, en.y - target.y) <= blastR) {
        if (en.stealth) this.revealEnemy(en, 4.0, false);
        this.applyDamageToEnemy(en, dmg, 'ability', null, { ignoreArmor: true });
        hitCount++;
      }
    }

    this.beams.push({
      x0: bastion.x, y0: bastion.y,
      x1: target.x, y1: target.y,
      life: 0.34, maxLife: 0.34,
      color: '#fde047',
      wide: true,
      fromBastion: true
    });
    this.particles.push({ x: target.x, y: target.y, maxR: blastR, life: 0.34, color: '#fde047', ring: true });
    this.addSparkBurst(target.x, target.y, '#fde047', 20, 4.2);
    this.addDebrisBurst(target.x, target.y, '#fbbf24', 8, 1.1);
    this.addCrater(target.x, target.y, 1.10, false);
    this.addFloatText(target.x, target.y - 0.4, '☀️ BASTION-STRAHL!', '#fde047', 1.25);
    this.triggerShake(4.8, 0.24, target.x - bastion.x, target.y - bastion.y);
    this.emit('sound', { type: 'bastionBeam' });
    this.emit('feedback', { text: `☀️ Bastion-Strahl feuert (${hitCount} Ziele, bricht Rüstung)!`, color: '#fde047' });
    return { ok: true, target, hitCount, dmg };
  }

  // --- Waves ---
  sendNextWave() {
    if (this.gameOver || this.victory) return false;
    if (this.mode === 'campaign' && this.wave >= CAMPAIGN_WAVES) return false;
    const isOngoing = this.isWaveOngoing();
    if (isOngoing && this.earlyWaveLockTimer > 0) return false;

    // Starting next wave dismisses any unpicked card offer cleanly
    if (this.pendingCardOffer) this.pendingCardOffer = null;

    if (isOngoing) {
      const bonus = getEarlyWaveBonus(this.wave);
      this.gold += bonus;
      this.addFloatText(this.waypoints[0].x + 1.2, this.waypoints[0].y, `⚡ +${bonus}💰 VORZIEH-BONUS`, '#fde047', 1.15);
      this.emit('feedback', { text: `⚡ Welle vorgezogen! +${bonus} Gold Bonus!`, color: '#fde047' });
      this.emit('sound', { type: 'perkGood' });
    } else {
      // A fresh wave from the build phase readies every special action.
      // Early-calling the next wave (isOngoing) keeps the clocks running.
      this.overdriveCooldown = 0;
      this.empCooldown = 0;
      this.mineCooldown = 0;
      this.beamCooldown = 0;
      this.overdriveTimer = 0;
    }

    this.wave++;
    this.autoWaveTimer = 0;
    this.earlyWaveLockTimer = 1.05;
    const nextList = buildWaveQueue(this.wave);
    this.waveQueue.push(...nextList);
    this.waveWasOngoing = true;
    this.spawnCooldown = Math.min(this.spawnCooldown, 0.14);

    const isBoss = this.wave % 5 === 0;
    this.emit('sound', { type: 'waveStart', isBoss });

    const preview = getWavePreview(this.wave);
    let headline = `🌊 Welle ${this.wave}${this.mode === 'campaign' ? ` / ${CAMPAIGN_WAVES}` : ''}`;
    let sub = `${nextList.length} Einheiten · ${preview.tip}`;
    let bColor = '#38bdf8';

    if (isBoss) {
      const bossTpl = nextList.find(t => t.kind === 'boss');
      const bp = bossTpl?.bossProfile;
      headline = bp ? bp.title : `💀 Welle ${this.wave} · BOSS!`;
      sub = bp ? bp.sub : 'Boss im Anmarsch!';
      bColor = this.wave === 20 ? '#fbbf24' : '#fb7185';
      this.triggerShake(this.wave === 20 ? 4.8 : 3.4, 0.22, -1, 0);
    } else if (this.wave === 9) {
      headline = '🦾 Welle 9 · Titan-Panzer!';
      sub = '68 % Rüstung – Railgun, Schildbrecher & Bastion-Strahl knacken sie!';
      bColor = '#f59e0b';
    } else if (this.wave === 8) {
      headline = '👻 Welle 8 · Phantom-Späher!';
      sub = 'Getarnt! Frost-Prisma, Puls Stufe 2/3 oder EMP decken sie auf!';
      bColor = '#a78bfa';
    } else if (this.wave === 7) {
      headline = '✈️ Welle 7 · Luft-Drohnen!';
      sub = 'Fliegen über Mörser hinweg – Puls (+25 % Anti-Air) & Railgun kontern!';
      bColor = '#38bdf8';
    } else if (this.wave === 6) {
      headline = '🛡️ Welle 6 · Aegis-Kreuzer!';
      sub = 'Energieschilde brechen Railguns – Puls (Schildbrecher), Mörser & EMP kontern!';
      bColor = '#22d3ee';
    } else if (this.wave === 4) {
      headline = '🔥 Welle 4 · Thermo-Sprinter!';
      sub = 'Frost-immun – Puls, Mörser oder Kryo-Aura halten sie auf!';
      bColor = '#fb923c';
    } else if (this.wave === 3) {
      headline = '⚡ Welle 3 · Drohnen-Schwarm!';
      sub = 'Frost + Mörser löst Kältebruch (+45 %) gegen Schwärme aus!';
      bColor = '#a3e635';
    } else if (this.wave === 2) {
      headline = '🟣 Welle 2 · Abfangjäger!';
      sub = 'Schnelle Einheiten testen deine Kurven-Abdeckung!';
      bColor = '#c084fc';
    }

    this.waveBanner = { text: headline, sub, color: bColor, timer: 2.8, maxTimer: 2.8 };
    this.emit('waveStarted', { wave: this.wave, isBoss, count: nextList.length });
    return true;
  }

  continueEndless() {
    if (!this.victory) return false;
    this.mode = 'endless';
    this.victory = false;
    this.emit('feedback', { text: '♾️ Endlos-Modus gestartet – zeig wie weit deine Bastion hält!', color: '#7dd3fc' });
    return true;
  }

  chooseSpawnLane() {
    if (this.lanes.length <= 1) return 0;
    const g = this.mapConfig.gate;
    if (g && this.gateClosed) return g.fallbackLane;
    const lane = this._laneSpawnCounter % this.lanes.length;
    this._laneSpawnCounter++;
    return lane;
  }

  spawnEnemyFromTemplate(tpl, customPos = null) {
    const laneIdx = customPos && customPos.lane !== undefined ? customPos.lane : this.chooseSpawnLane();
    const lane = this.getLane(laneIdx);
    const startWp = lane.waypoints[0];
    const bp = tpl.bossProfile || null;

    const en = {
      id: this.nextEnemyId++,
      lane: laneIdx,
      x: customPos ? customPos.x : startWp.x,
      y: customPos ? customPos.y : startWp.y,
      wp: customPos ? customPos.wp : 1,
      hp: tpl.hp,
      maxHp: tpl.hp,
      shield: tpl.shield || 0,
      maxShield: tpl.shield || 0,
      speed: tpl.speed,
      baseSpeed: tpl.speed,
      reward: tpl.reward,
      kind: tpl.kind,
      slowResist: tpl.slowResist || 0,
      frostImmune: !!tpl.frostImmune,
      flying: !!tpl.flying,
      stealth: !!tpl.stealth,
      revealedTimer: 0,
      armor: tpl.armor || 0,
      noSplit: !!tpl.noSplit,
      slowTimer: 0,
      slowFactor: 1,
      rootTimer: 0,
      stunTimer: 0,
      chillAccum: 0,
      thawTimer: 0,
      rendTimer: 0,
      rendMult: 1,
      markTimer: 0,
      burnTimer: 0,
      cryoDotTimer: 0,
      cryoDotDps: 0,
      cryoDotTower: null,
      immunTextCd: 0,
      armorTextCd: 0,
      progress: customPos ? customPos.progress : 0,
      _countedKill: false,
      bossProfile: bp,
      phase: 1,
      enraged: false
    };
    this.enemies.push(en);

    if (en.kind === 'boss' && bp) {
      this.bossIntro = {
        name: bp.name,
        title: bp.title,
        sub: bp.sub,
        role: bp.role,
        spawnX: startWp.x,
        spawnY: startWp.y,
        timer: 1.75,
        maxTimer: 1.75
      };
      this.emit('bossSpawned', { enemy: en, profile: bp });
    }
    return en;
  }

  _checkBossPhaseTransition(en) {
    if (!en || en.kind !== 'boss' || !en.bossProfile || en.hp <= 0) return;
    const thresholds = en.bossProfile.phaseThresholds || [];
    const hpFrac = en.hp / Math.max(1, en.maxHp);

    while (en.phase <= thresholds.length && hpFrac <= thresholds[en.phase - 1]) {
      en.phase++;
      const phaseName = en.bossProfile.phaseNames?.[en.phase - 1] || `Phase ${en.phase}`;
      const isFinalPhase = en.phase === thresholds.length + 1 && thresholds.length >= 2;

      if (en.phase === 2) {
        const shieldBoost = en.maxHp * (en.bossProfile.role === 'endboss' || en.bossProfile.role === 'midboss' ? 0.34 : 0.22);
        en.shield = Math.max(en.shield, shieldBoost);
        en.maxShield = Math.max(en.maxShield, en.shield);
        en.speed = en.baseSpeed * 1.14;

        this.particles.push({ x: en.x, y: en.y, maxR: 1.65, life: 0.38, color: '#22d3ee', ring: true });
        this.addSparkBurst(en.x, en.y, '#67e8f9', 16, 3.8);
        this.addFloatText(en.x, en.y - 0.5, `⚡ ${phaseName.toUpperCase()}!`, '#67e8f9', 1.25);
        this.triggerShake(4.2, 0.22, 0, 1);
        this.emit('sound', { type: 'bossPhase' });

        const escortKind = en.bossProfile.role === 'miniboss' && this.wave >= 15 ? 'splitter' : 'fast';
        const escortCount = en.bossProfile.role === 'endboss' ? 4 : (en.bossProfile.role === 'midboss' ? 4 : 2);
        this._spawnEscortsNear(en, escortKind, escortCount);
      } else if (isFinalPhase) {
        en.enraged = true;
        en.speed = en.baseSpeed * 1.30;
        en.slowResist = Math.min(0.88, (en.slowResist || 0.7) + 0.10);
        this.particles.push({ x: en.x, y: en.y, maxR: 2.0, life: 0.44, color: '#f43f5e', ring: true });
        this.addSparkBurst(en.x, en.y, '#fb7185', 22, 4.4);
        this.addFloatText(en.x, en.y - 0.55, '🔥 LETZTER STURM!', '#fb7185', 1.35);
        this.triggerShake(5.4, 0.26, 1, 0);
        this.emit('sound', { type: 'bossPhase' });
      }

      this.waveBanner = {
        text: `${en.bossProfile.name} · ${phaseName}`,
        sub: en.phase === 2 ? 'Energieschild aufgeladen & Eskorten gestartet!' : 'Kritische Überlast – erhöhtes Tempo zur Bastion!',
        color: en.phase === 2 ? '#22d3ee' : '#fb7185',
        timer: 2.4,
        maxTimer: 2.4
      };
      this.emit('bossPhase', { enemy: en, phase: en.phase, phaseName });
    }
  }

  _spawnEscortsNear(boss, kind, count) {
    const lane = this.getLane(boss.lane);
    const prevWp = lane.waypoints[Math.max(0, boss.wp - 1)];
    const backDx = prevWp.x - boss.x;
    const backDy = prevWp.y - boss.y;
    const backLen = Math.hypot(backDx, backDy) || 1;
    const ux = backDx / backLen;
    const uy = backDy / backLen;
    for (let k = 0; k < count; k++) {
      const distBack = Math.min(backLen * 0.85, 0.22 * (k + 1));
      const isSplitter = kind === 'splitter';
      this.spawnEnemyFromTemplate(
        {
          kind,
          hp: Math.max(25, boss.maxHp * (isSplitter ? 0.08 : 0.055)),
          shield: 0,
          speed: isSplitter ? 1.32 : 2.55,
          reward: 6,
          slowResist: 0.1,
          frostImmune: false,
          noSplit: !isSplitter
        },
        {
          lane: boss.lane,
          x: boss.x + ux * distBack,
          y: boss.y + uy * distBack,
          wp: boss.wp,
          progress: Math.max(0, boss.progress - distBack)
        }
      );
    }
  }

  applyDamageToEnemy(en, rawDmg, sourceType, sourceTower, opts = {}) {
    if (!en || en.hp <= 0) return 0;
    const branch = sourceTower?.branch || null;
    const branchBeh = sourceTower?.branchDef?.behavior || null;

    let dmg = rawDmg * (this.overdriveTimer > 0 ? 1.2 : 1.0);

    // Fortify bonus card: +12% vs Bosses & Armored
    if (this.hasPerk('fortify') && (en.kind === 'boss' || en.kind === 'armored')) {
      dmg *= 1.12;
    }

    // Pulse Anti-Air bonus (+25% vs flying)
    if (sourceType === 'pulse' && en.flying) {
      dmg *= 1.25;
    }

    // --- VISIBLE SYNERGIES ---
    // 1. Kältebruch: Frost (slowed/rooted) + Mortar -> +45% (+20% with amp)
    if (sourceType === 'mortar' && (en.slowTimer > 0 || en.rootTimer > 0) && !opts.isBurnTick) {
      const synBonus = this._triggerSynergy('shatter', en);
      dmg *= (1 + synBonus);
      this.addSparkBurst(en.x, en.y, '#67e8f9', 5, 2.6);
    }
    // 2. Ziel-Lock: Pulse marks target -> Railgun consumes mark for +40% (+20% with amp)
    if (sourceType === 'rail' && en.markTimer > 0) {
      const synBonus = this._triggerSynergy('lock', en);
      dmg *= (1 + synBonus);
      en.markTimer = 0;
      this.addSparkBurst(en.x, en.y, '#fde047', 7, 3.0);
    }
    // 3. Hitzeschock: Burning target (from Mortar Napalm) + Pulse -> +30% (+20% with amp)
    if (sourceType === 'pulse' && en.burnTimer > 0) {
      const synBonus = this._triggerSynergy('thermal', en);
      dmg *= (1 + synBonus);
    }

    // Apply Pulse Sensor-Mark for Railgun Ziel-Lock & Shieldbreaker armor-rend
    if (sourceType === 'pulse') {
      en.markTimer = Math.max(en.markTimer, 3.6);
      if (branch === 'breaker' && branchBeh) {
        en.rendTimer = Math.max(en.rendTimer, branchBeh.rendDur);
        en.rendMult = 1 + branchBeh.rendBonus;
      }
    }

    if (en.rendTimer > 0) {
      dmg *= (en.rendMult || 1.25);
    }
    if (opts.critMult && opts.critMult > 1) {
      dmg *= opts.critMult;
    }

    // --- HEAVY ARMOR REDUCTION (Titan-Panzer) ---
    if (en.armor > 0 && en.shield <= 0 && !opts.ignoreArmor) {
      let effArmor = en.armor;
      if (en.rendTimer > 0) effArmor = Math.min(effArmor, 0.20); // Shieldbreaker cracks armor!
      if (sourceType === 'rail') {
        effArmor = 0; // Railgun pierces 100% of armor!
      } else if (sourceType === 'mortar') {
        effArmor *= 0.45; // Mortar ignores 55% of armor
      } else if (sourceType === 'pulse' && branch === 'breaker') {
        effArmor *= 0.40; // Shieldbreaker ignores 60% of armor
      }
      if (effArmor > 0.35 && en.armorTextCd <= 0) {
        en.armorTextCd = 1.6;
        this.addFloatText(en.x, en.y - 0.32, '🦾 PANZER!', '#cbd5e1', 0.82);
        this.addSparkBurst(en.x, en.y, '#e2e8f0', 3, 1.8);
      }
      dmg *= (1 - effArmor);
    }

    let dealt = 0;
    if (en.shield > 0) {
      if (sourceType === 'rail' && branch === 'precision' && branchBeh?.shieldBypass) {
        const bypassDmg = dmg * branchBeh.shieldBypass;
        en.hp -= bypassDmg;
        dealt += bypassDmg;
        dmg *= (1 - branchBeh.shieldBypass);
      }

      let shieldMult = sourceType === 'pulse' ? 1.28 : (sourceType === 'mortar' ? 1.15 : 1.0);
      if (sourceType === 'pulse' && branch === 'breaker' && branchBeh?.shieldMult) {
        shieldMult = branchBeh.shieldMult;
      }

      let sDmg = dmg * shieldMult;
      if (sourceType === 'rail' && branch !== 'precision') sDmg = Math.min(sDmg, 46);

      if (en.shield > sDmg) {
        en.shield -= sDmg;
        dealt += sDmg;
        this.addSparkBurst(en.x, en.y, '#22d3ee', 2, 1.8);
      } else {
        const spill = sourceType === 'rail' ? 0 : (sDmg - en.shield) * 0.55;
        dealt += en.shield;
        en.shield = 0;
        this.emit('sound', { type: 'shieldBreak' });
        const empR = branch === 'breaker' ? 1.15 : 0.72;
        this.particles.push({ x: en.x, y: en.y, maxR: empR, life: 0.25, color: '#22d3ee', ring: true });
        this.addSparkBurst(en.x, en.y, '#67e8f9', branch === 'breaker' ? 12 : 8, 3.2);
        this.addFloatText(en.x, en.y - 0.3, branch === 'breaker' ? '💥 SCHILD ZERFETZT!' : 'SCHILD WEG!', '#67e8f9', 0.92);
        if (spill > 0) {
          en.hp -= spill;
          dealt += spill;
        }
      }
    } else {
      if (sourceType === 'rail' && (en.kind === 'tank' || en.kind === 'boss' || en.kind === 'armored')) {
        dmg *= 1.20;
      }
      en.hp -= dmg;
      dealt += dmg;
    }

    if (en.hp > 0 && en.kind === 'boss') {
      this._checkBossPhaseTransition(en);
    }

    if (en.hp <= 0 && !en._countedKill) {
      en._countedKill = true;
      if (sourceTower) sourceTower.kills = (sourceTower.kills || 0) + 1;
    }
    return dealt;
  }

  _spawnSplitChildren(en) {
    const lane = this.getLane(en.lane);
    const splitCount = this.wave >= 9 ? 3 : 2;
    const prevWp = lane.waypoints[Math.max(0, en.wp - 1)];
    const backDx = prevWp.x - en.x;
    const backDy = prevWp.y - en.y;
    const backLen = Math.hypot(backDx, backDy) || 1;
    const ux = backDx / backLen;
    const uy = backDy / backLen;
    for (let k = 0; k < splitCount; k++) {
      const distBack = Math.min(backLen * 0.85, 0.15 * k);
      this.spawnEnemyFromTemplate(
        {
          kind: 'swarm',
          hp: Math.max(12, en.maxHp * 0.24),
          shield: 0,
          speed: 2.38,
          reward: 4,
          slowResist: 0,
          frostImmune: false,
          noSplit: true
        },
        {
          lane: en.lane,
          x: en.x + ux * distBack,
          y: en.y + uy * distBack,
          wp: en.wp,
          progress: Math.max(0, en.progress - distBack)
        }
      );
    }
    this.emit('sound', { type: 'enemySplit' });
    this.particles.push({ x: en.x, y: en.y, maxR: 0.65, life: 0.24, color: '#e879f9', ring: true });
    this.addSparkBurst(en.x, en.y, '#e879f9', 8, 2.8);
    this.addFloatText(en.x, en.y - 0.35, `🧬 SPALTUNG ×${splitCount}!`, '#f0abfc', 0.9);
  }

  _firePulseChain(originEnemy, baseDmg, sourceTower) {
    const beh = sourceTower.branchDef?.behavior;
    if (!beh) return;
    const visited = new Set([originEnemy]);
    let prev = originEnemy;
    let curDmg = baseDmg;

    for (let hop = 0; hop < beh.chainCount; hop++) {
      let best = null;
      let bestDist = beh.chainRange;
      for (const cand of this.enemies) {
        if (cand.hp <= 0 || visited.has(cand)) continue;
        if (!this.canTowerTarget(sourceTower, cand)) continue;
        const d = Math.hypot(cand.x - prev.x, cand.y - prev.y);
        if (d <= bestDist) {
          bestDist = d;
          best = cand;
        }
      }
      if (!best) break;
      visited.add(best);
      curDmg *= beh.chainFalloff;
      this.applyDamageToEnemy(best, curDmg, 'pulse', sourceTower);
      this.lightningArcs.push({
        x0: prev.x, y0: prev.y,
        x1: best.x, y1: best.y,
        color: this.overdriveTimer > 0 ? '#fde047' : '#38bdf8',
        life: 0.19,
        maxLife: 0.19,
        seed: Math.floor(this.rng() * 1000)
      });
      this.addSparkBurst(best.x, best.y, '#7dd3fc', 4, 2.2);
      prev = best;
    }
    if (visited.size > 1) {
      this.emit('sound', { type: 'chainLightning' });
    }
  }

  _fireRailgun(tw, primary) {
    const branch = tw.branch;
    const beh = tw.branchDef?.behavior;
    const isOver = this.overdriveTimer > 0;
    this.addMuzzleFlash(tw, isOver ? '#fde047' : (branch === 'precision' ? '#fbbf24' : '#f472b6'));

    if (branch === 'pierce' && beh) {
      const dx = primary.x - tw.x;
      const dy = primary.y - tw.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const rayLen = tw.range + 0.75;

      const hits = [];
      for (const en of this.enemies) {
        if (!this.canTowerTarget(tw, en)) continue;
        const rx = en.x - tw.x;
        const ry = en.y - tw.y;
        const along = rx * ux + ry * uy;
        if (along < 0 || along > rayLen) continue;
        const perp = Math.abs(rx * (-uy) + ry * ux);
        if (perp <= beh.pierceWidth) {
          hits.push({ en, along });
        }
      }
      hits.sort((a, b) => a.along - b.along);
      const pierced = hits.slice(0, beh.pierceCount);
      const falloffs = [1.0, 0.86, 0.76, 0.68];
      let endX = primary.x;
      let endY = primary.y;
      pierced.forEach((h, idx) => {
        this.applyDamageToEnemy(h.en, tw.dmg * (falloffs[idx] || 0.65), 'rail', tw);
        this.addSparkBurst(h.en.x, h.en.y, '#f472b6', 5, 2.8);
        endX = h.en.x;
        endY = h.en.y;
      });
      endX = tw.x + ux * Math.min(rayLen, Math.hypot(endX - tw.x, endY - tw.y) + 0.45);
      endY = tw.y + uy * Math.min(rayLen, Math.hypot(endX - tw.x, endY - tw.y) + 0.45);
      this.beams.push({ x0: tw.x, y0: tw.y, x1: endX, y1: endY, life: 0.20, maxLife: 0.20, color: isOver ? '#fde047' : '#e879f9', wide: true });
      if (pierced.length >= 2) {
        this.addFloatText(primary.x, primary.y - 0.3, `⚡ ×${pierced.length} DURCHSCHLAG`, '#f0abfc', 0.88);
      }
      this.triggerShake(1.6, 0.08, -ux, -uy);
      this.emit('sound', { type: 'railShot' });
      return;
    }

    if (branch === 'precision' && beh) {
      let isCrit = false;
      if (primary.kind === 'boss' || primary.kind === 'tank' || primary.kind === 'armored') {
        tw.heavyShotCount = (tw.heavyShotCount || 0) + 1;
        if (tw.heavyShotCount % beh.critEveryHeavy === 0) isCrit = true;
      }
      if (!isCrit && this.rng() < beh.critChance) isCrit = true;

      this.applyDamageToEnemy(primary, tw.dmg, 'rail', tw, { critMult: isCrit ? beh.critMult : 1 });
      this.beams.push({
        x0: tw.x, y0: tw.y, x1: primary.x, y1: primary.y,
        life: isCrit ? 0.22 : 0.16,
        maxLife: isCrit ? 0.22 : 0.16,
        color: isCrit ? '#fbbf24' : (isOver ? '#fde047' : '#f472b6'),
        wide: isCrit
      });
      this.addSparkBurst(primary.x, primary.y, isCrit ? '#fbbf24' : '#f472b6', isCrit ? 10 : 5, isCrit ? 3.4 : 2.8);
      if (isCrit) {
        this.addFloatText(primary.x, primary.y - 0.35, '🎯 CRIT!', '#fbbf24', 1.05);
        this.triggerShake(2.2, 0.11, primary.x - tw.x, primary.y - tw.y);
      }
      this.emit('sound', { type: 'railShot' });
      return;
    }

    this.applyDamageToEnemy(primary, tw.dmg, 'rail', tw);
    this.beams.push({ x0: tw.x, y0: tw.y, x1: primary.x, y1: primary.y, life: 0.16, maxLife: 0.16, color: isOver ? '#fde047' : '#f472b6', wide: false });
    this.addSparkBurst(primary.x, primary.y, '#f472b6', 5, 2.8);
    this.emit('sound', { type: 'railShot' });
  }

  _fireFrost(tw) {
    const baseSlow = tw.slow || 0.36;
    const branch = tw.branch;
    const beh = tw.branchDef?.behavior;
    tw.pulseCount = (tw.pulseCount || 0) + 1;
    const doRoot = branch === 'root' && beh && (tw.pulseCount % beh.rootEvery === 0);

    for (const en of this.enemies) {
      if (en.hp <= 0) continue;
      if (Math.hypot(en.x - tw.x, en.y - tw.y) > tw.range) continue;

      // Frost-Prisma reveals cloaked Phantoms!
      if (en.stealth) this.revealEnemy(en, 4.5, true);

      if (en.frostImmune) {
        this.applyDamageToEnemy(en, tw.dmg * (branch === 'aura' ? 0.9 : 0.5), 'frost', tw);
        if (branch === 'aura' && beh?.thermoSlow) {
          en.slowTimer = Math.max(en.slowTimer, 0.85);
          en.slowFactor = Math.min(en.slowFactor || 1, 1 - beh.thermoSlow);
          en.cryoDotTimer = 1.2;
          en.cryoDotDps = beh.auraDps;
          en.cryoDotTower = tw;
        } else if (en.immunTextCd <= 0) {
          en.immunTextCd = 1.6;
          this.addFloatText(en.x, en.y - 0.3, 'IMMUN!', '#fb923c', 0.85);
          this.addSparkBurst(en.x, en.y, '#fb923c', 4, 2.1);
        }
      } else if (en.thawTimer > 0) {
        this.applyDamageToEnemy(en, tw.dmg, 'frost', tw);
      } else {
        this.applyDamageToEnemy(en, tw.dmg, 'frost', tw);
        const bossBonus = (branch === 'root' && en.kind === 'boss' && beh?.bossSlowBonus) ? beh.bossSlowBonus : 0;
        const effSlow = baseSlow * (1 - (en.slowResist || 0)) + bossBonus;
        const slowMult = Math.max(0.36, 1 - effSlow);
        en.slowTimer = en.kind === 'boss' ? 0.75 : 1.18;
        en.slowFactor = Math.min(en.slowFactor || 1, slowMult);

        if (doRoot && en.kind !== 'boss') {
          en.rootTimer = Math.max(en.rootTimer, beh.rootDur);
          this.addSparkBurst(en.x, en.y, '#38bdf8', 5, 2.0);
        }
        if (branch === 'aura' && beh?.auraDps) {
          en.cryoDotTimer = 1.25;
          en.cryoDotDps = beh.auraDps;
          en.cryoDotTower = tw;
        }
      }
    }

    this.particles.push({
      x: tw.x, y: tw.y,
      maxR: tw.range,
      life: 0.24,
      color: doRoot ? '#38bdf8' : '#a5f3fc',
      ring: true,
      subtle: true
    });
    this.emit('sound', { type: 'frostPulse' });
  }

  _handleProjectileImpact(pr) {
    if (pr.splash > 0) {
      let hitCount = 0;
      for (const en of this.enemies) {
        if (en.hp <= 0 || en.flying) continue; // Mortar blasts ground targets only!
        if (Math.hypot(en.x - pr.tx, en.y - pr.ty) <= pr.splash) {
          this.applyDamageToEnemy(en, pr.dmg, pr.sourceType || 'mortar', pr.sourceTower);
          hitCount++;
        }
      }
      const isBurn = !pr.isClusterChild && pr.sourceTower?.branch === 'burn';
      const isCluster = !pr.isClusterChild && pr.sourceTower?.branch === 'cluster';

      this.particles.push({ x: pr.tx, y: pr.ty, maxR: pr.splash, life: 0.26, color: isBurn ? '#ef4444' : '#fb923c', ring: true });
      this.addSparkBurst(pr.tx, pr.ty, isBurn ? '#ef4444' : '#fb923c', pr.isClusterChild ? 5 : 9, 3.2);
      this.addDebrisBurst(pr.tx, pr.ty, '#64748b', pr.isClusterChild ? 2 : 4, 0.75);
      this.addCrater(pr.tx, pr.ty, pr.isClusterChild ? 0.55 : 0.92, isBurn);
      this.emit('sound', { type: 'mortarImpact' });

      if (hitCount >= 3 && !pr.isClusterChild) {
        this.triggerShake(2.4, 0.12, pr.tx - (pr.sourceTower?.x || pr.tx), pr.ty - (pr.sourceTower?.y || pr.ty));
      }

      if (isCluster) {
        const beh = pr.sourceTower.branchDef.behavior;
        for (let k = 0; k < beh.clusterCount; k++) {
          const ang = (k / beh.clusterCount) * Math.PI * 2 + this.rng() * 0.9;
          const dist = 0.75 + this.rng() * 0.55;
          const cx = Math.max(0.5, Math.min(COLS - 0.5, pr.tx + Math.cos(ang) * dist));
          const cy = Math.max(0.5, Math.min(ROWS - 0.5, pr.ty + Math.sin(ang) * dist));
          this.projectiles.push({
            x: pr.tx, y: pr.ty,
            target: null,
            tx: cx, ty: cy,
            speed: 7.4,
            dmg: pr.dmg * beh.clusterDmgRatio,
            splash: beh.clusterSplash,
            color: '#fbbf24',
            sourceType: 'mortar',
            sourceTower: pr.sourceTower,
            isClusterChild: true
          });
        }
      } else if (isBurn) {
        const beh = pr.sourceTower.branchDef.behavior;
        if (this.burnZones.length >= 10) this.burnZones.shift();
        this.burnZones.push({
          x: pr.tx, y: pr.ty,
          radius: beh.burnRadius,
          dps: pr.dmg * beh.burnDpsRatio,
          life: beh.burnDur,
          maxLife: beh.burnDur,
          sourceTower: pr.sourceTower
        });
      }
      return;
    }

    // Single-target projectile (Pulse)
    if (pr.target && pr.target.hp > 0) {
      this.applyDamageToEnemy(pr.target, pr.dmg, pr.sourceType || 'pulse', pr.sourceTower);
      this.addSparkBurst(pr.tx, pr.ty, pr.color, 4, 2.0);
      if (pr.sourceType === 'pulse' && pr.sourceTower?.branch === 'chain') {
        this._firePulseChain(pr.target, pr.dmg, pr.sourceTower);
      }
    }
  }

  step(rawDt) {
    if (this.gameOver || this.victory) return { changedStats: false, hudTickDirty: false };
    const dt = rawDt * this.speedMult;
    let hudTickDirty = false;
    let changedStats = false;

    if (this.wave > 0) this.elapsedTime += dt;
    if (this._comboTextCd > 0) this._comboTextCd = Math.max(0, this._comboTextCd - rawDt);
    if (this.lastCombo) {
      this.lastCombo.timer -= rawDt;
      if (this.lastCombo.timer <= 0) {
        this.lastCombo = null;
        hudTickDirty = true;
      }
    }

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - rawDt);
      if (this.shakeTime === 0) {
        this.shakeMag = 0;
        this.shakeDirX = 0;
        this.shakeDirY = 0;
      }
    }
    if (this.waveBanner) {
      this.waveBanner.timer -= rawDt;
      if (this.waveBanner.timer <= 0) this.waveBanner = null;
    }
    if (this.bossIntro) {
      this.bossIntro.timer -= rawDt;
      if (this.bossIntro.timer <= 0) this.bossIntro = null;
    }
    if (this.earlyWaveLockTimer > 0) {
      this.earlyWaveLockTimer = Math.max(0, this.earlyWaveLockTimer - dt);
      hudTickDirty = true;
    }
    if (this.overdriveTimer > 0) {
      this.overdriveTimer = Math.max(0, this.overdriveTimer - dt);
      hudTickDirty = true;
    }
    // Ability cooldowns only advance during a running wave. Build phase,
    // the gap between waves, and the end screens (step returns early) do not.
    if (this.isWaveOngoing()) {
      if (this.overdriveCooldown > 0) {
        this.overdriveCooldown = Math.max(0, this.overdriveCooldown - dt);
        hudTickDirty = true;
      }
      if (this.empCooldown > 0) {
        this.empCooldown = Math.max(0, this.empCooldown - dt);
        hudTickDirty = true;
      }
      if (this.mineCooldown > 0) {
        this.mineCooldown = Math.max(0, this.mineCooldown - dt);
        hudTickDirty = true;
      }
      if (this.beamCooldown > 0) {
        this.beamCooldown = Math.max(0, this.beamCooldown - dt);
        hudTickDirty = true;
      }
    }

    // Spawn queued enemies
    if (this.waveQueue.length > 0) {
      this.spawnCooldown -= dt;
      while (this.waveQueue.length > 0 && this.spawnCooldown <= 0) {
        const tpl = this.waveQueue.shift();
        this.spawnEnemyFromTemplate(tpl);
        this.spawnCooldown += (tpl.delay || 0.42);
      }
    }

    // Passive stealth reveal by upgraded Pulse towers (L2/L3 radome)
    for (const tw of this.towers) {
      if (tw.def.id === 'pulse' && tw.lvl >= 2) {
        for (const en of this.enemies) {
          if (en.stealth && en.hp > 0 && Math.hypot(en.x - tw.x, en.y - tw.y) <= tw.range) {
            this.revealEnemy(en, 2.5, true);
          }
        }
      }
    }

    // Tick Napalm burn zones (sets burnTimer for Hitzeschock synergy!)
    for (let i = this.burnZones.length - 1; i >= 0; i--) {
      const bz = this.burnZones[i];
      bz.life -= dt;
      for (const en of this.enemies) {
        if (en.hp <= 0 || en.flying) continue;
        if (Math.hypot(en.x - bz.x, en.y - bz.y) <= bz.radius) {
          en.burnTimer = Math.max(en.burnTimer, 1.4);
          this.applyDamageToEnemy(en, bz.dps * dt, 'mortar', bz.sourceTower, { isBurnTick: true });
        }
      }
      if (this.rng() < dt * 8) {
        this.addSparkBurst(
          bz.x + (this.rng() - 0.5) * bz.radius,
          bz.y + (this.rng() - 0.5) * bz.radius,
          '#fb923c', 1, 1.4
        );
      }
      if (bz.life <= 0) this.burnZones.splice(i, 1);
    }

    // Check active Plasma Mines for proximity detonation
    for (let i = this.mines.length - 1; i >= 0; i--) {
      const mine = this.mines[i];
      const triggered = this.enemies.some(
        en => en.hp > 0 && !en.flying && Math.hypot(en.x - mine.x, en.y - mine.y) <= mine.triggerRadius
      );
      if (triggered) {
        this._detonateMine(mine);
        this.mines.splice(i, 1);
        hudTickDirty = true;
      }
    }

    // Move & update enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const en = this.enemies[i];
      en.immunTextCd = Math.max(0, en.immunTextCd - dt);
      en.armorTextCd = Math.max(0, en.armorTextCd - dt);
      if (en.rendTimer > 0) en.rendTimer = Math.max(0, en.rendTimer - dt);
      if (en.markTimer > 0) en.markTimer = Math.max(0, en.markTimer - dt);
      if (en.burnTimer > 0) en.burnTimer = Math.max(0, en.burnTimer - dt);
      if (en.revealedTimer > 0) en.revealedTimer = Math.max(0, en.revealedTimer - dt);

      if (en.cryoDotTimer > 0) {
        en.cryoDotTimer = Math.max(0, en.cryoDotTimer - dt);
        this.applyDamageToEnemy(en, en.cryoDotDps * dt, 'frost', en.cryoDotTower);
      }

      if (en.stunTimer > 0) {
        en.stunTimer = Math.max(0, en.stunTimer - dt);
      } else if (en.rootTimer > 0) {
        en.rootTimer = Math.max(0, en.rootTimer - dt);
      } else if (en.thawTimer > 0) {
        en.thawTimer = Math.max(0, en.thawTimer - dt);
        en.slowTimer = 0;
        en.slowFactor = 1;
      } else if (en.slowTimer > 0) {
        en.slowTimer = Math.max(0, en.slowTimer - dt);
        if (en.kind !== 'boss') {
          en.chillAccum += dt;
          if (en.chillAccum >= 2.8) {
            en.chillAccum = 0;
            en.slowTimer = 0;
            en.slowFactor = 1;
            en.thawTimer = 2.4;
            this.particles.push({ x: en.x, y: en.y, maxR: 0.45, life: 0.20, color: '#fbbf24', ring: true, subtle: true });
            this.addFloatText(en.x, en.y - 0.28, 'TAUEN!', '#fbbf24', 0.85);
          }
        }
        if (en.slowTimer === 0) en.slowFactor = 1;
      }

      const immobilized = (en.stunTimer > 0) || (en.rootTimer > 0);
      const spd = immobilized ? 0 : en.speed * (en.slowTimer > 0 ? (en.slowFactor || 0.64) : 1);
      let rem = spd * dt;
      en.progress += rem;

      const lane = this.getLane(en.lane || 0);
      const wps = lane.waypoints;
      while (rem > 0 && en.wp < wps.length) {
        const tgt = wps[en.wp];
        const dx = tgt.x - en.x;
        const dy = tgt.y - en.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= rem) {
          en.x = tgt.x;
          en.y = tgt.y;
          en.wp++;
          rem -= dist;
        } else {
          en.x += (dx / dist) * rem;
          en.y += (dy / dist) * rem;
          rem = 0;
        }
      }

      if (en.wp >= wps.length) {
        this.enemies.splice(i, 1);
        const dmgLives = en.kind === 'boss' ? (en.bossProfile?.livesDmg || 5) : 1;
        this.lives = Math.max(0, this.lives - dmgLives);
        const endWp = wps[wps.length - 1];
        this.addFloatText(endWp.x - 0.35, endWp.y - 0.2, `-${dmgLives}❤️`, '#fb7185', 1.15);
        this.triggerShake(en.kind === 'boss' ? 6.2 : 3.5, 0.20, 1, 0);
        this.emit('sound', { type: 'bad' });
        changedStats = true;
        if (this.lives <= 0) {
          this.gameOver = true;
          this.emit('sound', { type: 'fail' });
          this.emit('gameOver', {
            wave: this.wave,
            score: this.score,
            mode: this.mode,
            elapsedTime: this.elapsedTime,
            mapIdx: this.mapIdx
          });
          return { changedStats: true, hudTickDirty: true };
        }
      }
    }

    // Towers track, rotate & fire
    const rateMult = this.overdriveTimer > 0 ? 1.65 : 1.0;
    const turnMult = this.overdriveTimer > 0 ? 1.25 : 1.0;
    for (const tw of this.towers) {
      if (tw.def.isGenerator) continue;
      tw.recoil = Math.max(0, (tw.recoil || 0) - dt * 6.5);
      tw.cd = Math.max(0, tw.cd - dt);

      let best = null;
      let bestProg = -Infinity;
      let bestUnslowed = null;
      let bestUnslowedProg = -Infinity;
      const mode = tw.targetMode || 'first';
      const isFrost = tw.def.id === 'frost';

      for (const en of this.enemies) {
        if (en.hp <= 0) continue;
        if (!this.canTowerTarget(tw, en)) continue;
        if (Math.hypot(en.x - tw.x, en.y - tw.y) > tw.range) continue;
        const prog = this.getEnemyPathProgress(en);
        if (isFrost && mode === 'first' && en.slowTimer <= 0 && !en.frostImmune && en.thawTimer <= 0) {
          if (!bestUnslowed || prog > bestUnslowedProg) {
            bestUnslowed = en;
            bestUnslowedProg = prog;
          }
        }
        if (!best) {
          best = en;
          bestProg = prog;
          continue;
        }
        if (mode === 'strong') {
          const effBest = best.hp + best.shield;
          const effEn = en.hp + en.shield;
          if (effEn > effBest || (effEn === effBest && prog > bestProg)) {
            best = en;
            bestProg = prog;
          }
        } else if (mode === 'fast') {
          if (en.speed > best.speed || (en.speed === best.speed && prog > bestProg)) {
            best = en;
            bestProg = prog;
          }
        } else if (prog > bestProg) {
          best = en;
          bestProg = prog;
        }
      }

      if (isFrost && mode === 'first' && bestUnslowed) {
        best = bestUnslowed;
      }

      // Target-Sticky hysteresis for rotatable turrets so slow barrels don't oscillate
      let target = best;
      const locked = tw.lockedTarget;
      if (!tw.def.omnidirectional && locked && locked.hp > 0 && this.enemies.includes(locked) &&
          this.canTowerTarget(tw, locked) && Math.hypot(locked.x - tw.x, locked.y - tw.y) <= tw.range) {
        if (!best || best === locked) {
          target = locked;
        } else {
          const isSlowTurret = (tw.turnSpeed || 0) <= 130;
          let shouldSwitch = false;
          if (mode === 'strong') {
            const margin = isSlowTurret ? 1.25 : 1.15;
            shouldSwitch = (best.hp + best.shield) > (locked.hp + locked.shield) * margin;
          } else if (mode === 'fast') {
            const margin = isSlowTurret ? 1.20 : 1.15;
            shouldSwitch = best.speed > locked.speed * margin;
          } else {
            const margin = isSlowTurret ? 1.20 : 0.50;
            const lockedProg = this.getEnemyPathProgress(locked);
            shouldSwitch = bestProg > lockedProg + margin;
          }
          target = shouldSwitch ? best : locked;
        }
      }
      tw.lockedTarget = target || null;

      if (!target) continue;

      // Physical angular rotation on shortest ±180° arc (exempt for omnidirectional towers like Frost)
      let aligned = true;
      if (!tw.def.omnidirectional && tw.turnSpeed > 0) {
        const desiredAngle = Math.atan2(target.y - tw.y, target.x - tw.x);
        const diff = normalizeAngleDiff(desiredAngle, tw.angle);
        const maxStep = ((tw.turnSpeed * Math.PI) / 180) * turnMult * dt;
        if (Math.abs(diff) <= maxStep) {
          tw.angle = desiredAngle;
          aligned = true;
        } else {
          tw.angle = normalizeAngle(tw.angle + Math.sign(diff) * maxStep);
          const rem = Math.abs(normalizeAngleDiff(desiredAngle, tw.angle));
          aligned = rem <= (tw.aimTolerance ?? 0.22);
        }
      }

      // Fire gate: only fire when cooldown ready AND barrel is aligned within tolerance
      if (tw.cd > 0 || !aligned) continue;

      tw.cd = 1 / (tw.rate * rateMult);
      tw.recoil = 1.0;

      if (tw.def.id === 'frost') {
        this._fireFrost(tw);
      } else if (tw.def.id === 'rail') {
        this._fireRailgun(tw, target);
      } else {
        const pCol = this.overdriveTimer > 0
          ? '#fde047'
          : (tw.branchDef?.color || tw.def.color);
        this.addMuzzleFlash(tw, pCol);
        const muz = this.getTowerMuzzlePos(tw);
        this.projectiles.push({
          x: muz.x, y: muz.y,
          target,
          tx: target.x, ty: target.y,
          speed: tw.def.id === 'mortar' ? 8.2 : 11.4,
          dmg: tw.dmg,
          splash: tw.def.splash,
          color: pCol,
          sourceType: tw.def.id,
          sourceTower: tw
        });
        this.emit('sound', { type: tw.def.id === 'mortar' ? 'mortarLaunch' : 'pulseShot' });
      }
    }

    // Move projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      if (pr.target && pr.target.hp > 0) {
        pr.tx = pr.target.x;
        pr.ty = pr.target.y;
      }
      const dx = pr.tx - pr.x;
      const dy = pr.ty - pr.y;
      const dist = Math.hypot(dx, dy);
      if (dist < pr.speed * dt + 0.12) {
        this._handleProjectileImpact(pr);
        this.projectiles.splice(i, 1);
      } else {
        pr.x += (dx / dist) * pr.speed * dt;
        pr.y += (dy / dist) * pr.speed * dt;
      }
    }

    // Collect enemy kills
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const en = this.enemies[i];
      if (en.hp <= 0) {
        this.gold += en.reward;
        this.score += en.reward * 5;
        const isBoss = en.kind === 'boss';
        const killColor = isBoss ? '#fbbf24'
          : (en.kind === 'thermo' ? '#fb923c'
          : (en.kind === 'shield' ? '#38bdf8'
          : (en.kind === 'flying' ? '#38bdf8'
          : (en.kind === 'stealth' ? '#a78bfa'
          : (en.kind === 'armored' ? '#cbd5e1'
          : (en.kind === 'splitter' ? '#e879f9' : '#4ade80'))))));
        this.particles.push({
          x: en.x, y: en.y,
          maxR: isBoss ? 1.55 : (en.kind === 'tank' || en.kind === 'armored' ? 0.78 : 0.48),
          life: isBoss ? 0.36 : 0.24,
          color: killColor,
          ring: true
        });
        this.addSparkBurst(en.x, en.y, isBoss ? '#fb7185' : killColor, isBoss ? 22 : 8, isBoss ? 4.5 : 2.6);
        this.addDebrisBurst(en.x, en.y, killColor, isBoss ? 16 : (en.kind === 'tank' || en.kind === 'armored' ? 9 : 4), isBoss ? 1.4 : 0.9);
        if (isBoss) {
          this.addCrater(en.x, en.y, 1.35, false);
          this.emit('sound', { type: 'bossDefeat' });
          this.triggerShake(5.8, 0.28, 0, -1);
          this.addFloatText(en.x, en.y - 0.35, `💀 +${en.reward}💰 ${en.bossProfile?.name || 'BOSS'}!`, '#fde047', 1.3);
        } else if (en.reward >= 13) {
          this.addFloatText(en.x, en.y - 0.2, `+${en.reward}💰`, '#fde047', 0.9);
        }
        this.enemies.splice(i, 1);
        if (en.kind === 'splitter' && !en.noSplit) this._spawnSplitChildren(en);
        changedStats = true;
      }
    }

    // Check wave completion / interest / bonus cards / campaign victory / gate duration
    const isOngoingNow = this.isWaveOngoing();
    if (isOngoingNow) this.waveWasOngoing = true;
    if (!isOngoingNow && this.wave > 0) {
      if (this.waveWasOngoing) {
        this.waveWasOngoing = false;

        // Tick gate waves remaining
        if (this.gateClosed && this.gateWavesLeft > 0) {
          this.gateWavesLeft--;
          if (this.gateWavesLeft <= 0) this.openGate(false);
        }

        // Pay Capped Wave Interest on unspent Gold!
        const interest = this.getProjectedInterest();
        this.lastInterestEarned = interest.amount;
        if (interest.amount > 0) {
          this.gold += interest.amount;
          this.totalInterestEarned += interest.amount;
          const bPos = this.getBastionPos();
          this.addFloatText(bPos.x - 0.4, Math.max(0.8, bPos.y - 0.4), `📈 +${interest.amount}💰 ZINS`, '#4ade80', 1.0);
          this.emit('interestPaid', interest);
        }

        // Campaign Victory check at Wave 20
        if (this.mode === 'campaign' && this.wave >= CAMPAIGN_WAVES && !this.campaignCleared) {
          this.campaignCleared = true;
          this.victory = true;
          this.autoWave = false;
          const clearBonus = this.lives * 50;
          this.score += clearBonus;
          this.emit('sound', { type: 'victory' });
          this.emit('victory', {
            wave: this.wave,
            score: this.score,
            clearBonus,
            lives: this.lives,
            elapsedTime: this.elapsedTime,
            mapIdx: this.mapIdx
          });
          return { changedStats: true, hudTickDirty: true };
        }

        // Tactical Bonus Card Draft after milestone waves (4, 8, 12, 16)
        if (CARD_OFFER_WAVES.includes(this.wave) && !this.offeredCardWaves.has(this.wave)) {
          this.offeredCardWaves.add(this.wave);
          const cards = getBonusCardChoices(this.wave, this.activePerks, this.rng);
          if (cards.length > 0) {
            this.pendingCardOffer = { wave: this.wave, cards };
            this.emit('cardOffer', this.pendingCardOffer);
          }
        }

        this.emit('waveCleared', { wave: this.wave, score: this.score, mode: this.mode, interest: interest.amount });
        changedStats = true;
      }

      // Pause auto-wave while tactical bonus card choice is open
      if (this.autoWave && !this.victory && !this.pendingCardOffer) {
        this.autoWaveTimer += dt;
        if (this.autoWaveTimer >= 0.65) {
          this.autoWaveTimer = 0;
          this.sendNextWave();
        }
      }
    }

    // Decay transient VFX
    for (let i = this.beams.length - 1; i >= 0; i--) {
      this.beams[i].life -= dt;
      if (this.beams[i].life <= 0) this.beams.splice(i, 1);
    }
    for (let i = this.lightningArcs.length - 1; i >= 0; i--) {
      this.lightningArcs[i].life -= dt;
      if (this.lightningArcs[i].life <= 0) this.lightningArcs.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].life -= dt;
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.muzzleFlashes.length - 1; i >= 0; i--) {
      this.muzzleFlashes[i].life -= rawDt;
      if (this.muzzleFlashes[i].life <= 0) this.muzzleFlashes.splice(i, 1);
    }
    for (let i = this.overdriveWaves.length - 1; i >= 0; i--) {
      this.overdriveWaves[i].life -= rawDt;
      if (this.overdriveWaves[i].life <= 0) this.overdriveWaves.splice(i, 1);
    }
    for (let i = this.craters.length - 1; i >= 0; i--) {
      this.craters[i].life -= dt;
      if (this.craters[i].life <= 0) this.craters.splice(i, 1);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.92;
      s.vy *= 0.92;
      s.life -= dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      d.vz -= 9.5 * dt;
      if (d.z < 0.08) {
        d.z = 0.08;
        d.vz = Math.abs(d.vz) * 0.35;
        d.vx *= 0.7;
        d.vy *= 0.7;
      }
      d.rx += d.vrot * dt;
      d.ry += d.vrot * 0.7 * dt;
      d.life -= dt;
      if (d.life <= 0) this.debris.splice(i, 1);
    }
    for (let i = this.floatTexts.length - 1; i >= 0; i--) {
      const ft = this.floatTexts[i];
      ft.y -= 0.72 * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatTexts.splice(i, 1);
    }

    return { changedStats, hudTickDirty };
  }
}
