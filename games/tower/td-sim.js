// Pure simulation engine for Bastion 3D Tower Defense
// Handles multi-lane routing, closable gate, branching upgrades, boss phases, campaign victory & economy.
// Zero DOM or Three.js dependencies.

import {
  COLS, ROWS, MAX_TOWER_LVL, CAMPAIGN_WAVES, STARTING_GOLD, STARTING_LIVES,
  OVERDRIVE_DUR, OVERDRIVE_CD,
  TOWER_TYPES, getMapConfig, buildMapPaths,
  getUpgradeCost, getNextLevel2Stats, getBranchById, getBranchStatsPreview,
  getSellValue, getEarlyWaveBonus, buildWaveQueue, getWavePreview
} from './td-data.js';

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
    this.mapIdx = Number.isFinite(parsedIdx) ? getMapConfig(parsedIdx).id ? Math.max(0, Math.min(3, parsedIdx)) : 0 : 0;
    this.mode = newMode === 'endless' ? 'endless' : 'campaign';

    const mapData = buildMapPaths(this.mapIdx);
    this.mapIdx = mapData.mapIndex;
    this.mapConfig = mapData.config;
    this.pathCells = mapData.pathCells;
    this.lanes = mapData.lanes;
    this.waypoints = mapData.waypoints;

    // Gate state (active on forked maps with gate config)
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
    this.overdriveTimer = 0;
    this.overdriveCooldown = 0;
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

    this.towers = [];
    this.enemies = [];
    this.projectiles = [];
    this.beams = [];
    this.lightningArcs = [];
    this.particles = [];
    this.sparks = [];
    this.debris = [];
    this.craters = [];
    this.burnZones = [];
    this.muzzleFlashes = [];
    this.overdriveWaves = [];
    this.floatTexts = [];
  }

  emit(name, payload) {
    if (this.hooks && typeof this.hooks[name] === 'function') {
      this.hooks[name](payload);
    }
  }

  isWaveOngoing() {
    return this.wave > 0 && (this.waveQueue.length > 0 || this.enemies.length > 0);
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

  getEnemyPathProgress(en) {
    const lane = this.getLane(en.lane || 0);
    const wps = lane.waypoints;
    const wpIdx = Math.max(1, Math.min(wps.length - 1, en.wp || 1));
    const targetWp = wps[wpIdx];
    if (!targetWp) return en.progress || 0;
    const distFromStart = (lane.cumDist[wpIdx] || 0) - Math.hypot(targetWp.x - en.x, targetWp.y - en.y);
    // Normalize by lane length so targeting "first" compares closeness to Bastion fairly across forked lanes
    return distFromStart / Math.max(1, lane.totalLen);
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

  addMuzzleFlash(tw, color) {
    if (this.muzzleFlashes.length >= 24) this.muzzleFlashes.shift();
    const dist = tw.def.id === 'rail' ? 0.54 : (tw.def.id === 'mortar' ? 0.36 : 0.42);
    this.muzzleFlashes.push({
      towerId: tw.id,
      x: tw.x + Math.cos(tw.angle) * dist,
      y: tw.y + Math.sin(tw.angle) * dist,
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

    // Reroute enemies approaching the junction onto the fallback South Canyon lane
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

  buildTower(col, row, typeId) {
    if (!this.canBuildAt(col, row)) return { ok: false, reason: 'blocked' };
    const def = TOWER_TYPES.find(t => t.id === typeId);
    if (!def) return { ok: false, reason: 'invalid_type' };
    if (this.gold < def.cost) {
      this.emit('feedback', { text: `Nicht genug Gold für ${def.name} (${this.gold}/${def.cost}💰)!`, color: '#fb7185' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_gold' };
    }
    this.gold -= def.cost;
    const tw = {
      id: this.nextTowerId++,
      col, row,
      x: col + 0.5, y: row + 0.5,
      def,
      lvl: 1,
      branch: null,
      branchDef: null,
      spent: def.cost,
      dmg: def.dmg,
      range: def.range,
      rate: def.rate,
      slow: def.slow || 0,
      targetMode: 'first',
      kills: 0,
      recoil: 0,
      cd: 0,
      angle: 0,
      pulseCount: 0,
      heavyShotCount: 0
    };
    this.towers.push(tw);
    this.particles.push({ x: tw.x, y: tw.y, maxR: 0.65, life: 0.22, color: def.color, ring: true });
    this.emit('sound', { type: 'build' });
    return { ok: true, tower: tw };
  }

  upgradeTower(tw, branchId = null) {
    if (!tw || !this.towers.includes(tw)) return { ok: false, reason: 'missing' };
    if (tw.lvl >= MAX_TOWER_LVL) {
      return { ok: false, reason: 'maxed' };
    }

    const cost = getUpgradeCost(tw);
    if (cost === null || this.gold < cost) {
      this.emit('feedback', { text: `Nicht genug Gold für Upgrade (${this.gold}/${cost}💰)!`, color: '#fb7185' });
      this.emit('sound', { type: 'bad' });
      return { ok: false, reason: 'no_gold' };
    }

    if (tw.lvl === 1) {
      const nxt = getNextLevel2Stats(tw);
      this.gold -= cost;
      tw.spent += cost;
      tw.lvl = 2;
      tw.dmg = nxt.dmg;
      tw.range = nxt.range;
      tw.rate = nxt.rate;
      if (tw.def.id === 'frost') tw.slow = nxt.slow;

      this.particles.push({ x: tw.x, y: tw.y, maxR: 0.72, life: 0.24, color: '#4ade80', ring: true });
      this.addSparkBurst(tw.x, tw.y, '#fbbf24', 8, 2.5);
      this.emit('sound', { type: 'upgrade' });
      this.emit('feedback', { text: `⬆ Stufe 2/3 erreicht – Pfadwahl auf Stufe 3 freigeschaltet!`, color: '#4ade80' });
      return { ok: true, tower: tw, cost };
    }

    // Level 2 -> Level 3: Requires branch specialization!
    const branch = getBranchById(tw.def.id, branchId);
    if (!branch) {
      return { ok: false, reason: 'branch_required' };
    }
    const nxt = getBranchStatsPreview(tw, branch);
    this.gold -= cost;
    tw.spent += cost;
    tw.lvl = 3;
    tw.branch = branch.id;
    tw.branchDef = branch;
    tw.dmg = nxt.dmg;
    tw.range = nxt.range;
    tw.rate = nxt.rate;
    if (tw.def.id === 'frost') tw.slow = nxt.slow;

    this.particles.push({ x: tw.x, y: tw.y, maxR: 0.92, life: 0.30, color: branch.color, ring: true });
    this.addSparkBurst(tw.x, tw.y, branch.color, 12, 3.0);
    this.addFloatText(tw.x, tw.y - 0.35, `${branch.icon} ${branch.name.toUpperCase()}!`, branch.color, 1.05);
    this.emit('sound', { type: 'upgrade' });
    this.emit('feedback', { text: `★ Spezialisierung gewählt: ${branch.icon} ${branch.name}!`, color: '#4ade80' });
    return { ok: true, tower: tw, branch, cost };
  }

  sellTower(tw) {
    if (!tw || !this.towers.includes(tw)) return { ok: false };
    const refund = getSellValue(tw);
    this.gold += refund;
    this.towers = this.towers.filter(t => t !== tw);
    this.emit('feedback', { text: `💸 Turm verkauft (+${refund}💰)`, color: '#7dd3fc' });
    this.emit('sound', { type: 'sell' });
    return { ok: true, refund };
  }

  // --- Overdrive ---
  triggerOverdrive() {
    if (this.gameOver || this.victory || this.overdriveTimer > 0 || this.overdriveCooldown > 0) {
      return false;
    }
    this.overdriveTimer = OVERDRIVE_DUR;
    this.overdriveCooldown = OVERDRIVE_CD;
    this.triggerShake(3.8, 0.22, 0, -1);
    this.emit('sound', { type: 'overdrive' });

    const bastion = this.lanes[0].waypoints[this.lanes[0].waypoints.length - 1];
    this.overdriveWaves.push({
      x: bastion.x,
      y: bastion.y,
      maxR: 15.5,
      life: 0.95,
      maxLife: 0.95
    });

    for (const tw of this.towers) {
      this.particles.push({ x: tw.x, y: tw.y, maxR: 0.95, life: 0.28, color: '#fbbf24', ring: true, subtle: true });
      this.addSparkBurst(tw.x, tw.y, '#fde047', 8, 2.8);
    }
    if (this.towers.length > 0) {
      this.addFloatText(this.towers[0].x, Math.max(0.8, this.towers[0].y - 0.5), '⚡ OVERDRIVE-SCHUB!', '#fde047', 1.25);
    } else {
      this.emit('feedback', { text: '⚡ Overdrive aktiv (+65% Feuerrate & +20% Schaden)!', color: '#fde047' });
    }
    return true;
  }

  // --- Waves ---
  sendNextWave() {
    if (this.gameOver || this.victory) return false;
    if (this.mode === 'campaign' && this.wave >= CAMPAIGN_WAVES) return false;
    const isOngoing = this.isWaveOngoing();
    if (isOngoing && this.earlyWaveLockTimer > 0) return false;

    if (isOngoing) {
      const bonus = getEarlyWaveBonus(this.wave);
      this.gold += bonus;
      this.addFloatText(this.waypoints[0].x + 1.2, this.waypoints[0].y, `⚡ +${bonus}💰 VORZIEH-BONUS`, '#fde047', 1.15);
      this.emit('feedback', { text: `⚡ Welle vorgezogen! +${bonus} Gold Bonus!`, color: '#fde047' });
      this.emit('sound', { type: 'perkGood' });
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
    } else if (this.wave === 6) {
      headline = '🛡️ Welle 6 · Aegis-Kreuzer!';
      sub = 'Energieschilde brechen Railguns – Puls (Schildbrecher) & Mörser kontern!';
      bColor = '#22d3ee';
    } else if (this.wave === 4) {
      headline = '🔥 Welle 4 · Thermo-Sprinter!';
      sub = 'Frost-immun – Puls, Mörser oder Kryo-Aura halten sie auf!';
      bColor = '#fb923c';
    } else if (this.wave === 3) {
      headline = '⚡ Welle 3 · Drohnen-Schwarm!';
      sub = 'Schnelle Gruppen – Plasma-Mörser & Kettenblitz glänzen!';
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
    if (g && this.gateClosed) {
      return g.fallbackLane;
    }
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
      noSplit: !!tpl.noSplit,
      slowTimer: 0,
      slowFactor: 1,
      rootTimer: 0,
      chillAccum: 0,
      thawTimer: 0,
      rendTimer: 0,
      rendMult: 1,
      cryoDotTimer: 0,
      cryoDotDps: 0,
      cryoDotTower: null,
      immunTextCd: 0,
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
        // Phase 2: Aegis Shield Surge + Escort Adds!
        const shieldBoost = en.maxHp * (en.bossProfile.role === 'endboss' || en.bossProfile.role === 'midboss' ? 0.34 : 0.22);
        en.shield = Math.max(en.shield, shieldBoost);
        en.maxShield = Math.max(en.maxShield, en.shield);
        en.speed = en.baseSpeed * 1.14;

        this.particles.push({ x: en.x, y: en.y, maxR: 1.65, life: 0.38, color: '#22d3ee', ring: true });
        this.addSparkBurst(en.x, en.y, '#67e8f9', 16, 3.8);
        this.addFloatText(en.x, en.y - 0.5, `⚡ ${phaseName.toUpperCase()}!`, '#67e8f9', 1.25);
        this.triggerShake(4.2, 0.22, 0, 1);
        this.emit('sound', { type: 'bossPhase' });

        // Spawn escort squad safely along the boss's lane
        const escortKind = en.bossProfile.role === 'miniboss' && this.wave >= 15 ? 'splitter' : 'fast';
        const escortCount = en.bossProfile.role === 'endboss' ? 4 : (en.bossProfile.role === 'midboss' ? 4 : 2);
        this._spawnEscortsNear(en, escortKind, escortCount);
      } else if (isFinalPhase) {
        // Phase 3 (Endboss / Endless): Crimson Enrage + Bastion Pressure!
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
    if (en.rendTimer > 0) {
      dmg *= (en.rendMult || 1.25);
    }
    if (opts.critMult && opts.critMult > 1) {
      dmg *= opts.critMult;
    }

    // Pulse Shieldbreaker applies armor-rend vulnerability on hit
    if (sourceType === 'pulse' && branch === 'breaker' && branchBeh) {
      en.rendTimer = Math.max(en.rendTimer, branchBeh.rendDur);
      en.rendMult = 1 + branchBeh.rendBonus;
    }

    let dealt = 0;
    if (en.shield > 0) {
      // Railgun Precision bypasses part of shields straight to HP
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
      if (sourceType === 'rail' && (en.kind === 'tank' || en.kind === 'boss')) {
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
        if (en.hp <= 0) continue;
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
      // Extend beam slightly past last hit for visual punch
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
      if (primary.kind === 'boss' || primary.kind === 'tank') {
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

    // Standard Level 1/2 Railgun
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

      if (en.frostImmune) {
        this.applyDamageToEnemy(en, tw.dmg * (branch === 'aura' ? 0.9 : 0.5), 'frost', tw);
        if (branch === 'aura' && beh?.thermoSlow) {
          // Kryo-Aura overcomes partial Thermo immunity!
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
        if (en.hp <= 0) continue;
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
    if (this.overdriveCooldown > 0) {
      this.overdriveCooldown = Math.max(0, this.overdriveCooldown - dt);
      hudTickDirty = true;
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

    // Tick Napalm burn zones
    for (let i = this.burnZones.length - 1; i >= 0; i--) {
      const bz = this.burnZones[i];
      bz.life -= dt;
      for (const en of this.enemies) {
        if (en.hp <= 0) continue;
        if (Math.hypot(en.x - bz.x, en.y - bz.y) <= bz.radius) {
          this.applyDamageToEnemy(en, bz.dps * dt, 'mortar', bz.sourceTower);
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

    // Move & update enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const en = this.enemies[i];
      en.immunTextCd = Math.max(0, en.immunTextCd - dt);
      if (en.rendTimer > 0) en.rendTimer = Math.max(0, en.rendTimer - dt);

      if (en.cryoDotTimer > 0) {
        en.cryoDotTimer = Math.max(0, en.cryoDotTimer - dt);
        this.applyDamageToEnemy(en, en.cryoDotDps * dt, 'frost', en.cryoDotTower);
      }

      if (en.rootTimer > 0) {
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

      const spd = en.rootTimer > 0 ? 0 : en.speed * (en.slowTimer > 0 ? (en.slowFactor || 0.64) : 1);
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

    // Towers fire
    const rateMult = this.overdriveTimer > 0 ? 1.65 : 1.0;
    for (const tw of this.towers) {
      tw.recoil = Math.max(0, (tw.recoil || 0) - dt * 6.5);
      tw.cd = Math.max(0, tw.cd - dt);
      if (tw.cd > 0) continue;

      let best = null;
      let bestProg = -Infinity;
      let bestUnslowed = null;
      let bestUnslowedProg = -Infinity;
      const mode = tw.targetMode || 'first';
      const isFrost = tw.def.id === 'frost';

      for (const en of this.enemies) {
        if (en.hp <= 0) continue;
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
      if (!best) continue;

      tw.angle = Math.atan2(best.y - tw.y, best.x - tw.x);
      tw.cd = 1 / (tw.rate * rateMult);
      tw.recoil = 1.0;

      if (tw.def.id === 'frost') {
        this._fireFrost(tw);
      } else if (tw.def.id === 'rail') {
        this._fireRailgun(tw, best);
      } else {
        const pCol = this.overdriveTimer > 0
          ? '#fde047'
          : (tw.branchDef?.color || tw.def.color);
        this.addMuzzleFlash(tw, pCol);
        this.projectiles.push({
          x: tw.x, y: tw.y,
          target: best,
          tx: best.x, ty: best.y,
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
          : (en.kind === 'splitter' ? '#e879f9' : '#4ade80')));
        this.particles.push({
          x: en.x, y: en.y,
          maxR: isBoss ? 1.55 : (en.kind === 'tank' ? 0.72 : 0.48),
          life: isBoss ? 0.36 : 0.24,
          color: killColor,
          ring: true
        });
        this.addSparkBurst(en.x, en.y, isBoss ? '#fb7185' : killColor, isBoss ? 22 : 8, isBoss ? 4.5 : 2.6);
        this.addDebrisBurst(en.x, en.y, killColor, isBoss ? 16 : (en.kind === 'tank' ? 8 : 4), isBoss ? 1.4 : 0.9);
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

    // Check wave completion / campaign victory / gate duration
    const isOngoingNow = this.isWaveOngoing();
    if (isOngoingNow) this.waveWasOngoing = true;
    if (!isOngoingNow && this.wave > 0) {
      if (this.waveWasOngoing) {
        this.waveWasOngoing = false;

        // Tick gate waves remaining
        if (this.gateClosed && this.gateWavesLeft > 0) {
          this.gateWavesLeft--;
          if (this.gateWavesLeft <= 0) {
            this.openGate(false);
          }
        }

        // Campaign Victory check at Wave 20!
        if (this.mode === 'campaign' && this.wave >= CAMPAIGN_WAVES && !this.campaignCleared) {
          this.campaignCleared = true;
          this.victory = true;
          this.autoWave = false;
          // Campaign clear bonus based on remaining lives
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

        this.emit('waveCleared', { wave: this.wave, score: this.score, mode: this.mode });
        changedStats = true;
      }

      if (this.autoWave && !this.victory) {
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
