import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  COLS, ROWS, CAMPAIGN_WAVES, STARTING_GOLD, STARTING_ENERGY, MAX_LIVES, GATE_CLOSE_COST, GATE_CLOSE_WAVES,
  EMP_CD, MINE_CD, MAX_ACTIVE_MINES, BEAM_CD, CARD_OFFER_WAVES,
  INTEREST_BASE_RATE, INTEREST_BASE_CAP, INTEREST_UPGRADED_RATE, INTEREST_UPGRADED_CAP,
  MAPS, TOWER_TYPES, TOWER_BRANCHES, SYNERGIES, BONUS_CARDS,
  buildMapPaths, buildWaveQueue, getWavePreview, getUpgradeCost, getSellValue,
  getEarlyWaveBonus, computeWaveInterest, getBonusCardChoices
} from '../td-data.js';
import { TowerSim, normalizeAngleDiff } from '../td-sim.js';
import {
  SETTINGS_STORAGE_KEY, loadTDSettings, saveTDSettings, resolveGraphicsProfile
} from '../td-settings.js';

describe('Bastion TD v0.2.0 – Maps, Fork & Energy Gate', () => {
  it('defines 4 distinct biome maps with valid in-bounds waypoints', () => {
    assert.equal(MAPS.length, 4);
    const biomes = new Set(MAPS.map(m => m.biome));
    assert.equal(biomes.size, 4);

    for (let idx = 0; idx < MAPS.length; idx++) {
      const data = buildMapPaths(idx);
      assert.ok(data.pathCells.size >= 20, `Map ${idx} path too short`);
      for (const lane of data.lanes) {
        assert.ok(lane.waypoints.length >= 4);
        for (const [c, r] of lane.points) {
          assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `Out-of-bounds waypoint (${c},${r}) on map ${idx}`);
        }
      }
    }
  });

  it('Zwillings-Tor splits enemies across both lanes when gate is open and funnels South when closed', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.reset(3, 'campaign');
    assert.equal(sim.hasGate(), true);
    assert.equal(sim.lanes.length, 2);
    assert.ok(sim.lanes[1].totalLen > sim.lanes[0].totalLen, 'South canyon must be longer than North shortcut');

    // Spawn 6 enemies while gate is open -> alternates Lane 0 and Lane 1
    const tpl = { kind: 'normal', hp: 100, shield: 0, speed: 1.4, reward: 10, delay: 0.2 };
    for (let i = 0; i < 6; i++) sim.spawnEnemyFromTemplate(tpl);
    const lane0Open = sim.enemies.filter(e => e.lane === 0).length;
    const lane1Open = sim.enemies.filter(e => e.lane === 1).length;
    assert.equal(lane0Open, 3);
    assert.equal(lane1Open, 3);

    // Close gate -> costs GATE_CLOSE_COST gold, reroutes approaching enemies to Lane 1
    const goldBefore = sim.gold;
    const res = sim.closeGate();
    assert.equal(res.ok, true);
    assert.equal(sim.gateClosed, true);
    assert.equal(sim.gateWavesLeft, GATE_CLOSE_WAVES);
    assert.equal(sim.gold, goldBefore - GATE_CLOSE_COST);
    assert.equal(sim.enemies.filter(e => e.lane === 0).length, 0, 'Approaching North enemies must reroute South');

    // New spawns go 100% to South lane (Lane 1)
    for (let i = 0; i < 4; i++) sim.spawnEnemyFromTemplate(tpl);
    assert.equal(sim.enemies.filter(e => e.lane === 1).length, 10);

    // Gate stays closed across wave 1 clear and reopens after wave 2 clear
    sim.enemies = [];
    sim.wave = 1;
    sim.waveWasOngoing = true;
    sim.step(0.05);
    assert.equal(sim.gateClosed, true);
    assert.equal(sim.gateWavesLeft, 1);

    sim.wave = 2;
    sim.waveWasOngoing = true;
    sim.step(0.05);
    assert.equal(sim.gateClosed, false);
    assert.equal(sim.gateWavesLeft, 0);
  });
});

describe('Bastion TD v0.2.0 – Waves & Wave Preview', () => {
  it('builds consistent wave previews matching actual wave queues for waves 1..25', () => {
    for (let w = 1; w <= 25; w++) {
      const q = buildWaveQueue(w);
      const pv = getWavePreview(w);
      assert.equal(pv.wave, w);
      assert.equal(pv.total, q.length);
      assert.ok(pv.tip.length > 10);
      assert.equal(pv.isBoss, w % 5 === 0);
      const sum = pv.groups.reduce((acc, g) => acc + g.count, 0);
      assert.equal(sum, q.length);
    }

    const pv10 = getWavePreview(10);
    assert.equal(pv10.bossRole, 'midboss');
    assert.equal(pv10.bossName, 'Aegis-Kolloss');

    const pv20 = getWavePreview(20);
    assert.equal(pv20.bossRole, 'endboss');
    assert.equal(pv20.bossName, 'Bastion-Zerstörer Ω');
  });
});

describe('Bastion TD v0.2.0 – Branching Tower Upgrades (8 Paths) & Economy', () => {
  it('requires branch choice at Level 2->3 and supports selling & rebuilding cleanly', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 2000;
    const built = sim.buildTower(2, 2, 'pulse');
    assert.equal(built.ok, true);
    const tw = built.tower;

    // L1 -> L2
    const u2Cost = getUpgradeCost(tw);
    assert.equal(sim.upgradeTower(tw).ok, true);
    assert.equal(tw.lvl, 2);

    // L2 -> L3 without branch must fail
    const fail = sim.upgradeTower(tw);
    assert.equal(fail.ok, false);
    assert.equal(fail.reason, 'branch_required');

    // L2 -> L3 with valid branch succeeds
    const u3Cost = getUpgradeCost(tw);
    const ok3 = sim.upgradeTower(tw, 'chain');
    assert.equal(ok3.ok, true);
    assert.equal(tw.lvl, 3);
    assert.equal(tw.branch, 'chain');
    assert.equal(tw.spent, 50 + u2Cost + u3Cost);

    // Sell refunds 75% of total spent and frees tile for rebuild
    const expectedRefund = getSellValue(tw);
    const goldBeforeSell = sim.gold;
    const sold = sim.sellTower(tw);
    assert.equal(sold.ok, true);
    assert.equal(sold.refund, expectedRefund);
    assert.equal(sim.gold, goldBeforeSell + expectedRefund);
    assert.equal(sim.towers.length, 0);
    assert.equal(sim.canBuildAt(2, 2), true);
    assert.equal(sim.buildTower(2, 2, 'mortar').ok, true);
  });

  it('Pulse Kettenblitz chains lightning across nearby enemies while Schildbrecher shreds shields & applies rend', () => {
    // 1. Chain lightning test
    const simChain = new TowerSim({ rng: () => 0.5 });
    simChain.gold = 2000;
    const { tower: twC } = simChain.buildTower(4, 2, 'pulse');
    simChain.upgradeTower(twC);
    simChain.upgradeTower(twC, 'chain');

    const e1 = simChain.spawnEnemyFromTemplate({ kind: 'normal', hp: 200, shield: 0, speed: 0, reward: 10 }, { x: 4.5, y: 1.5, wp: 1, progress: 1 });
    const e2 = simChain.spawnEnemyFromTemplate({ kind: 'normal', hp: 200, shield: 0, speed: 0, reward: 10 }, { x: 5.5, y: 1.5, wp: 1, progress: 0.8 });
    const e3 = simChain.spawnEnemyFromTemplate({ kind: 'normal', hp: 200, shield: 0, speed: 0, reward: 10 }, { x: 6.3, y: 1.5, wp: 1, progress: 0.6 });
    simChain._handleProjectileImpact({
      x: e1.x, y: e1.y, tx: e1.x, ty: e1.y, target: e1,
      dmg: twC.dmg, splash: 0, color: '#38bdf8', sourceType: 'pulse', sourceTower: twC
    });
    assert.ok(e1.hp < 200 && e2.hp < 200 && e3.hp < 200, 'Kettenblitz must damage primary and chained enemies');
    assert.ok(simChain.lightningArcs.length >= 2, 'Kettenblitz must emit 3D lightning arcs');

    // 2. Shieldbreaker test
    const simBrk = new TowerSim({ rng: () => 0.5 });
    simBrk.gold = 2000;
    const { tower: twB } = simBrk.buildTower(4, 2, 'pulse');
    simBrk.upgradeTower(twB);
    simBrk.upgradeTower(twB, 'breaker');

    const shielded = simBrk.spawnEnemyFromTemplate({ kind: 'shield', hp: 200, shield: 200, speed: 0, reward: 15 }, { x: 4.5, y: 1.5, wp: 1, progress: 1 });
    simBrk.applyDamageToEnemy(shielded, twB.dmg, 'pulse', twB);
    assert.ok(shielded.rendTimer > 2.5, 'Schildbrecher must apply rend debuff');
    assert.ok(200 - shielded.shield > twB.dmg * 2.0, 'Schildbrecher must deal >2x shield damage');
  });

  it('Frost Tiefen-Wurzel roots enemies every 2nd pulse while Kryo-Aura slows Thermo & applies cryo DoT', () => {
    const simRoot = new TowerSim({ rng: () => 0.5 });
    simRoot.gold = 2000;
    const { tower: twR } = simRoot.buildTower(4, 2, 'frost');
    simRoot.upgradeTower(twR);
    simRoot.upgradeTower(twR, 'root');
    const en = simRoot.spawnEnemyFromTemplate({ kind: 'normal', hp: 300, shield: 0, speed: 1.5, reward: 10 }, { x: 4.5, y: 1.5, wp: 1, progress: 1 });
    simRoot._fireFrost(twR);
    assert.equal(en.rootTimer, 0, '1st pulse slows without rooting');
    simRoot._fireFrost(twR);
    assert.ok(en.rootTimer > 0.5, '2nd pulse roots target');

    const simAura = new TowerSim({ rng: () => 0.5 });
    simAura.gold = 2000;
    const { tower: twA } = simAura.buildTower(4, 2, 'frost');
    const rangeL1 = twA.range;
    simAura.upgradeTower(twA);
    simAura.upgradeTower(twA, 'aura');
    assert.ok(twA.range >= rangeL1 + 0.85, 'Kryo-Aura gains large range bonus');
    const thermo = simAura.spawnEnemyFromTemplate({ kind: 'thermo', hp: 250, shield: 0, speed: 2.0, reward: 12, frostImmune: true }, { x: 4.5, y: 1.5, wp: 1, progress: 1 });
    simAura._fireFrost(twA);
    assert.ok(thermo.slowTimer > 0 && thermo.slowFactor < 0.85, 'Kryo-Aura partially slows frost-immune Thermo');
    assert.ok(thermo.cryoDotTimer > 0, 'Kryo-Aura applies cryo DoT');
  });

  it('Mortar Streu-Salve spawns 3 cluster bomblets while Napalm-Brand spawns persistent burn zone', () => {
    const simCl = new TowerSim({ rng: () => 0.5 });
    simCl.gold = 2000;
    const { tower: twCl } = simCl.buildTower(4, 2, 'mortar');
    simCl.upgradeTower(twCl);
    simCl.upgradeTower(twCl, 'cluster');
    simCl._handleProjectileImpact({
      x: 5, y: 2, tx: 5, ty: 2, target: null, dmg: twCl.dmg, splash: twCl.def.splash,
      color: '#fb923c', sourceType: 'mortar', sourceTower: twCl
    });
    assert.equal(simCl.projectiles.filter(p => p.isClusterChild).length, 3);
    assert.ok(simCl.craters.length >= 1);

    const simBn = new TowerSim({ rng: () => 0.5 });
    simBn.gold = 2000;
    const { tower: twBn } = simBn.buildTower(4, 2, 'mortar');
    simBn.upgradeTower(twBn);
    simBn.upgradeTower(twBn, 'burn');
    simBn._handleProjectileImpact({
      x: 5, y: 2, tx: 5, ty: 2, target: null, dmg: twBn.dmg, splash: twBn.def.splash,
      color: '#ef4444', sourceType: 'mortar', sourceTower: twBn
    });
    assert.equal(simBn.burnZones.length, 1);
    const victim = simBn.spawnEnemyFromTemplate({ kind: 'normal', hp: 200, shield: 0, speed: 0, reward: 10 }, { x: 5.2, y: 2.0, wp: 1, progress: 1 });
    simBn.step(0.5);
    assert.ok(victim.hp < 200, 'Napalm burn zone must deal DoT to enemies inside it');
  });

  it('Railgun Durchschlag pierces collinear targets while Präzision crits & bypasses shields', () => {
    const simP = new TowerSim({ rng: () => 0.5 });
    simP.gold = 2000;
    simP.buildTower(0, 0, 'generator');
    const { tower: twP } = simP.buildTower(2, 2, 'rail');
    simP.upgradeTower(twP);
    simP.upgradeTower(twP, 'pierce');
    const a = simP.spawnEnemyFromTemplate({ kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 }, { x: 3.5, y: 2.5, wp: 1, progress: 1 });
    const b = simP.spawnEnemyFromTemplate({ kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 }, { x: 4.5, y: 2.5, wp: 1, progress: 2 });
    const c = simP.spawnEnemyFromTemplate({ kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 }, { x: 5.5, y: 2.5, wp: 1, progress: 3 });
    simP._fireRailgun(twP, a);
    assert.ok(a.hp < 500 && b.hp < 500 && c.hp < 500, 'Durchschlag must hit all 3 collinear enemies');

    const simPr = new TowerSim({ rng: () => 0.99 }); // force non-random crit to test guaranteed heavy crit
    simPr.gold = 2000;
    simPr.buildTower(0, 0, 'generator');
    const { tower: twPr } = simPr.buildTower(2, 2, 'rail');
    simPr.upgradeTower(twPr);
    simPr.upgradeTower(twPr, 'precision');
    const boss = simPr.spawnEnemyFromTemplate({ kind: 'boss', hp: 5000, shield: 2000, speed: 0, reward: 100 }, { x: 4.5, y: 2.5, wp: 1, progress: 1 });
    simPr._fireRailgun(twPr, boss);
    assert.ok(boss.hp < 5000, 'Präzision must bypass part of shield straight to HP');
    const hpAfter1 = boss.hp;
    simPr._fireRailgun(twPr, boss); // 2nd heavy shot = guaranteed 2.15x crit!
    const dmg2 = hpAfter1 - boss.hp;
    assert.ok(dmg2 > (5000 - hpAfter1) * 1.8, '2nd heavy shot must deal guaranteed precision crit');
  });
});

describe('Bastion TD v0.2.0 – Boss Phases, Campaign Victory & Endless Postgame', () => {
  it('triggers Midboss Phase 2 shield surge & escort spawns at <=50% HP and Endboss 3 phases', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    const q10 = buildWaveQueue(10);
    const midTpl = q10.find(t => t.kind === 'boss');
    const mid = sim.spawnEnemyFromTemplate(midTpl);
    mid.shield = 0;
    assert.equal(mid.phase, 1);

    sim.applyDamageToEnemy(mid, mid.maxHp * 0.55, 'pulse', null);
    assert.equal(mid.phase, 2, 'Midboss must enter Phase 2 at <=50% HP');
    assert.ok(mid.shield > 0, 'Midboss Phase 2 must restore shield barrier');
    assert.ok(sim.enemies.length >= 5, 'Midboss Phase 2 must spawn fast escorts');

    // Endboss Wave 20: 3 phases
    const sim20 = new TowerSim({ rng: () => 0.5 });
    const q20 = buildWaveQueue(20);
    const endTpl = q20.find(t => t.kind === 'boss');
    const endBoss = sim20.spawnEnemyFromTemplate(endTpl);
    endBoss.shield = 0;
    sim20.applyDamageToEnemy(endBoss, endBoss.maxHp * 0.40, 'pulse', null);
    assert.equal(endBoss.phase, 2);
    endBoss.shield = 0;
    sim20.applyDamageToEnemy(endBoss, endBoss.maxHp * 0.35, 'pulse', null);
    assert.equal(endBoss.phase, 3);
    assert.equal(endBoss.enraged, true, 'Endboss Phase 3 must enrage');
  });

  it('wins Campaign after Wave 20 with clear bonus and seamlessly transitions to Endless Wave 21+', () => {
    let victoryPayload = null;
    const sim = new TowerSim({
      rng: () => 0.5,
      hooks: {
        victory: (data) => { victoryPayload = data; }
      }
    });
    sim.wave = CAMPAIGN_WAVES;
    sim.waveWasOngoing = true;
    sim.score = 1000;
    sim.lives = 18;
    sim.step(0.05);

    assert.equal(sim.victory, true);
    assert.equal(sim.campaignCleared, true);
    assert.ok(victoryPayload !== null);
    assert.equal(victoryPayload.clearBonus, 18 * 50);
    assert.equal(sim.score, 1900);
    assert.equal(sim.sendNextWave(), false, 'Cannot start wave 21 while victory screen is active');

    // Transition to Endless Postgame
    assert.equal(sim.continueEndless(), true);
    assert.equal(sim.mode, 'endless');
    assert.equal(sim.victory, false);
    assert.equal(sim.sendNextWave(), true);
    assert.equal(sim.wave, 21);
    assert.ok(sim.waveQueue.length > 0);
  });

  it('tracks economy & Overdrive cleanly without NaN or negative gold', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    assert.equal(sim.gold, STARTING_GOLD);
    assert.equal(getEarlyWaveBonus(1), 15);
    assert.equal(getEarlyWaveBonus(10), 42);

    assert.equal(sim.triggerOverdrive(), true);
    assert.ok(sim.overdriveTimer > 4.0);
    assert.equal(sim.overdriveWaves.length, 1);
    assert.equal(sim.triggerOverdrive(), false, 'Cannot double-trigger while active');

    // Verify all 4 weapon tower types have 2 distinct branches
    for (const def of TOWER_TYPES.filter(t => !t.isGenerator)) {
      assert.equal(TOWER_BRANCHES[def.id].length, 2);
    }
  });
});

describe('Bastion TD v0.2.0 – Graphics Settings & Quality Profiles', () => {
  it('disables AO on Low quality and persists settings cleanly in localStorage', () => {
    const store = new Map();
    const fakeWin = {
      innerWidth: 1280,
      navigator: { hardwareConcurrency: 8 },
      localStorage: {
        getItem: (k) => store.get(k) ?? null,
        setItem: (k, v) => store.set(k, v)
      }
    };

    const lowProf = resolveGraphicsProfile({ quality: 'low', shadows: false, bloom: false, ao: true }, fakeWin);
    assert.equal(lowProf.ao, false, 'AO must be forced off on Low quality');
    assert.equal(lowProf.allowAo, false);
    assert.equal(lowProf.bloom, false);
    assert.ok(lowProf.particleScale < 0.6);

    saveTDSettings(fakeWin, { quality: 'medium', shadows: true, bloom: false, ao: true });
    assert.ok(store.has(SETTINGS_STORAGE_KEY));
    const reloaded = loadTDSettings(fakeWin);
    assert.deepEqual(reloaded, { quality: 'medium', shadows: true, bloom: false, ao: true });
  });
});

describe('Bastion TD v0.3.0 – Visible Tower Synergies', () => {
  it('triggers Kältebruch (+45%), Ziel-Lock (+40%) & Hitzeschock (+30%) and amplifies with synergy_amp card', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    const baseTpl = { kind: 'normal', hp: 1000, shield: 0, speed: 1.0, reward: 10 };

    // 1. Kältebruch: Frost slowed -> Mortar deals +45%
    const e1 = sim.spawnEnemyFromTemplate(baseTpl, { x: 4, y: 2, wp: 1, lane: 0, progress: 0.2 });
    e1.slowTimer = 2.0;
    const dealtShatter = sim.applyDamageToEnemy(e1, 100, 'mortar', null);
    assert.ok(Math.abs(dealtShatter - 145) < 0.01, `Expected 145 shatter dmg, got ${dealtShatter}`);
    assert.equal(sim.comboStats.shatter, 1);
    assert.equal(sim.lastCombo.id, 'shatter');

    // 2. Ziel-Lock: Pulse marks -> Railgun consumes mark for +40%
    const e2 = sim.spawnEnemyFromTemplate(baseTpl, { x: 5, y: 2, wp: 1, lane: 0, progress: 0.25 });
    sim.applyDamageToEnemy(e2, 20, 'pulse', null);
    assert.ok(e2.markTimer > 0, 'Pulse must apply sensor mark');
    const dealtLock = sim.applyDamageToEnemy(e2, 100, 'rail', null);
    assert.ok(Math.abs(dealtLock - 140) < 0.01, `Expected 140 Ziel-Lock dmg, got ${dealtLock}`);
    assert.equal(e2.markTimer, 0, 'Railgun must consume Ziel-Lock mark');
    assert.equal(sim.comboStats.lock, 1);

    // 3. Hitzeschock: Burning target (Napalm) -> Pulse deals +30%
    const e3 = sim.spawnEnemyFromTemplate(baseTpl, { x: 6, y: 2, wp: 1, lane: 0, progress: 0.3 });
    e3.burnTimer = 2.0;
    const dealtThermal = sim.applyDamageToEnemy(e3, 100, 'pulse', null);
    assert.ok(Math.abs(dealtThermal - 130) < 0.01, `Expected 130 Hitzeschock dmg, got ${dealtThermal}`);
    assert.equal(sim.comboStats.thermal, 1);

    // 4. Synergy Amp perk (+20% on top -> Kältebruch becomes +65%)
    sim.activePerks.push('synergy_amp');
    const e4 = sim.spawnEnemyFromTemplate(baseTpl, { x: 7, y: 2, wp: 1, lane: 0, progress: 0.35 });
    e4.slowTimer = 2.0;
    const dealtAmp = sim.applyDamageToEnemy(e4, 100, 'mortar', null);
    assert.ok(Math.abs(dealtAmp - 165) < 0.01, `Expected 165 amplified shatter dmg, got ${dealtAmp}`);
  });
});

describe('Bastion TD v0.3.0 – Flying, Stealth & Heavy Armored Enemies', () => {
  it('announces flying (W7+), stealth (W8+) and armored (W9+) in wave queues & wave previews', () => {
    const pv7 = getWavePreview(7);
    assert.ok(pv7.groups.some(g => g.kind === 'flying'), 'Wave 7 preview must list flying drones');
    const pv8 = getWavePreview(8);
    assert.ok(pv8.groups.some(g => g.kind === 'stealth'), 'Wave 8 preview must list stealth phantoms');
    const pv9 = getWavePreview(9);
    assert.ok(pv9.groups.some(g => g.kind === 'armored'), 'Wave 9 preview must list armored titans');
  });

  it('prevents Mortar from hitting flying enemies while Pulse (+25% AA) and Railgun engage them', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    sim.buildTower(0, 0, 'generator');
    const mortar = sim.buildTower(1, 0, 'mortar').tower;
    const pulse = sim.buildTower(2, 0, 'pulse').tower;
    const rail = sim.buildTower(3, 0, 'rail').tower;
    assert.ok(mortar && pulse && rail);

    const flyTpl = buildWaveQueue(7).find(t => t.kind === 'flying');
    const flier = sim.spawnEnemyFromTemplate(flyTpl, { x: 2.5, y: 1.5, wp: 1, lane: 0, progress: 0.2 });

    assert.equal(sim.canTowerTarget(mortar, flier), false, 'Mortar must not target flying units');
    assert.equal(sim.canTowerTarget(pulse, flier), true, 'Pulse must target flying units');
    assert.equal(sim.canTowerTarget(rail, flier), true, 'Railgun must target flying units');

    const dealtAA = sim.applyDamageToEnemy(flier, 100, 'pulse', pulse);
    assert.ok(Math.abs(dealtAA - 125) < 0.01, `Pulse Anti-Air must deal +25% (125), got ${dealtAA}`);
  });

  it('cloaks stealth enemies from L1 Pulse/Mortar/Rail until revealed by Frost, L2 Pulse, or EMP', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    sim.buildTower(0, 0, 'generator');
    const pulseL1 = sim.buildTower(1, 0, 'pulse').tower;
    const rail = sim.buildTower(2, 0, 'rail').tower;
    const mortar = sim.buildTower(3, 0, 'mortar').tower;
    const frost = sim.buildTower(4, 0, 'frost').tower;
    assert.ok(pulseL1 && rail && mortar && frost);

    const stealthTpl = buildWaveQueue(8).find(t => t.kind === 'stealth');
    const phantom = sim.spawnEnemyFromTemplate(stealthTpl, { x: 2.5, y: 1.5, wp: 1, lane: 0, progress: 0.2 });

    assert.equal(sim.canTowerTarget(pulseL1, phantom), false, 'L1 Pulse cannot see cloaked stealth');
    assert.equal(sim.canTowerTarget(rail, phantom), false, 'Railgun cannot see cloaked stealth');
    assert.equal(sim.canTowerTarget(mortar, phantom), false, 'Mortar cannot see cloaked stealth');
    assert.equal(sim.canTowerTarget(frost, phantom), true, 'Frost-Prisma detects stealth');

    // Upgrading Pulse to L2 grants stealth detection
    sim.upgradeTower(pulseL1);
    assert.equal(pulseL1.lvl, 2);
    assert.equal(sim.canTowerTarget(pulseL1, phantom), true, 'L2 Pulse must detect stealth');

    // Frost reveal makes phantom targetable by Railgun & Mortar
    sim.revealEnemy(phantom, 4.0);
    assert.ok(phantom.revealedTimer > 0);
    assert.equal(sim.canTowerTarget(rail, phantom), true, 'Revealed stealth must be targetable by Railgun');
  });

  it('heavily reduces standard L1 Pulse damage on Titan-Panzer while Railgun, Shieldbreaker & Beam shred it', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    const pulse = sim.buildTower(1, 0, 'pulse').tower;
    const rail = sim.buildTower(2, 0, 'rail').tower;
    assert.ok(pulse && rail);

    const armorTpl = buildWaveQueue(9).find(t => t.kind === 'armored');
    assert.ok(armorTpl.armor >= 0.65);
    const titan = sim.spawnEnemyFromTemplate(armorTpl, { x: 3, y: 2, wp: 1, lane: 0, progress: 0.2 });
    titan.hp = 2000;
    titan.maxHp = 2000;

    const pulseDealt = sim.applyDamageToEnemy(titan, 100, 'pulse', pulse);
    assert.ok(pulseDealt < 35, `Expected heavy armor reduction (<35), got ${pulseDealt}`);

    // Railgun ignores 100% armor and gets +20% anti-heavy bonus (+40% Ziel-Lock since pulse marked it!)
    const railDealt = sim.applyDamageToEnemy(titan, 100, 'rail', rail);
    assert.ok(railDealt >= 120, `Railgun must ignore armor and hit hard (>=120), got ${railDealt}`);
  });
});

describe('Bastion TD v0.3.0 – Active Tactical Abilities (EMP, Plasma-Mine, Bastion-Beam)', () => {
  it('EMP stuns enemies, shreds 35% shields, reveals stealth and starts cooldown', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    const shTpl = buildWaveQueue(6).find(t => t.kind === 'shield');
    const stTpl = buildWaveQueue(8).find(t => t.kind === 'stealth');
    const shEn = sim.spawnEnemyFromTemplate(shTpl, { x: 4, y: 2, wp: 1, lane: 0, progress: 0.2 });
    const stEn = sim.spawnEnemyFromTemplate(stTpl, { x: 5, y: 2, wp: 1, lane: 0, progress: 0.25 });
    const shieldBefore = shEn.shield;

    const res = sim.triggerEmp();
    assert.equal(res.ok, true);
    assert.equal(res.revealed, 1);
    assert.ok(shEn.stunTimer >= 1.5);
    assert.ok(shEn.shield < shieldBefore * 0.70, 'EMP must shred ~35% of shield');
    assert.ok(stEn.revealedTimer >= 5.0, 'EMP must reveal stealth');
    assert.equal(sim.empCooldown, EMP_CD);
    assert.equal(sim.triggerEmp().ok, false, 'EMP must respect cooldown');
  });

  it('Plasma-Mine only places on path tiles, enforces cap of 3, ignores flying, and detonates on ground', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    const firstPathKey = Array.from(sim.pathCells)[2];
    const [pc, pr] = firstPathKey.split(',').map(Number);

    // Off-path placement must fail
    assert.equal(sim.placeMine(0, 0).ok, false);

    // Valid path placement succeeds & starts cooldown
    const p1 = sim.placeMine(pc, pr);
    assert.equal(p1.ok, true);
    assert.equal(sim.mines.length, 1);
    assert.equal(sim.mineCooldown, MINE_CD);

    // Flying enemy flying directly over mine must NOT trigger it
    const flyTpl = buildWaveQueue(7).find(t => t.kind === 'flying');
    sim.spawnEnemyFromTemplate(flyTpl, { x: pc + 0.5, y: pr + 0.5, wp: 1, lane: 0, progress: 0.2 });
    sim.step(0.05);
    assert.equal(sim.mines.length, 1, 'Flying unit must not detonate ground mine');

    // Armored ground enemy walking onto mine detonates it & takes full armor-ignoring damage
    const armorTpl = buildWaveQueue(9).find(t => t.kind === 'armored');
    const titan = sim.spawnEnemyFromTemplate(armorTpl, { x: pc + 0.5, y: pr + 0.5, wp: 1, lane: 0, progress: 0.2 });
    titan.hp = 1000;
    titan.maxHp = 1000;
    sim.step(0.05);
    assert.equal(sim.mines.length, 0, 'Ground enemy must detonate mine');
    assert.ok(titan.hp <= 1000 - 140, 'Mine must deal full armor-ignoring damage');

    // Max active mines cap (3)
    const keys = Array.from(sim.pathCells);
    for (let i = 0; i < MAX_ACTIVE_MINES; i++) {
      sim.mineCooldown = 0;
      const [c, r] = keys[i + 3].split(',').map(Number);
      assert.equal(sim.placeMine(c, r).ok, true);
    }
    sim.mineCooldown = 0;
    const [c4, r4] = keys[MAX_ACTIVE_MINES + 4].split(',').map(Number);
    assert.equal(sim.placeMine(c4, r4).reason, 'max_mines');
  });

  it('Bastion-Beam prioritizes Boss > Armored > furthest progress and ignores armor', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    assert.equal(sim.triggerBastionBeam().reason, 'no_target');

    const norm = sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 500, shield: 0, speed: 1, reward: 10 },
      { x: 10, y: 5, wp: 1, lane: 0, progress: 0.8 }
    );
    const armorTpl = buildWaveQueue(9).find(t => t.kind === 'armored');
    const titan = sim.spawnEnemyFromTemplate(armorTpl, { x: 4, y: 2, wp: 1, lane: 0, progress: 0.2 });
    titan.hp = 1000;
    titan.maxHp = 1000;

    const res = sim.triggerBastionBeam();
    assert.equal(res.ok, true);
    assert.equal(res.target, titan, 'Bastion-Beam must prioritize armored Titan over normal unit');
    assert.ok(titan.hp <= 1000 - 220, 'Bastion-Beam must ignore armor');
    assert.equal(norm.hp, 500);
    assert.equal(sim.beamCooldown, BEAM_CD);
  });
});

describe('Bastion TD v0.3.0 – Capped Wave Interest & Tactical Bonus Cards', () => {
  it('caps wave interest strictly so unspent gold never explodes exponentially', () => {
    const low = computeWaveInterest(100, []);
    assert.equal(low.rate, INTEREST_BASE_RATE);
    assert.equal(low.cap, INTEREST_BASE_CAP);
    assert.equal(low.amount, 6);

    const huge = computeWaveInterest(10000, []);
    assert.equal(huge.amount, INTEREST_BASE_CAP, 'Base interest must strictly respect cap even at 10,000 gold');

    const vaultHuge = computeWaveInterest(10000, ['vault']);
    assert.equal(vaultHuge.rate, INTEREST_UPGRADED_RATE);
    assert.equal(vaultHuge.cap, INTEREST_UPGRADED_CAP);
    assert.equal(vaultHuge.amount, INTEREST_UPGRADED_CAP, 'Upgraded vault interest must strictly respect 65 cap');
  });

  it('pays capped wave interest on wave clear, offers 3 unique bonus cards after milestone waves, and pauses auto-wave', () => {
    let offered = null;
    const sim = new TowerSim({
      rng: () => 0.4,
      hooks: {
        cardOffer: (o) => { offered = o; }
      }
    });
    sim.gold = 300;
    sim.wave = CARD_OFFER_WAVES[0]; // Wave 4
    sim.waveWasOngoing = true;
    sim.autoWave = true;
    sim.lives = 16;

    sim.step(0.05);

    // 6% of 300 = 18 gold interest
    assert.equal(sim.lastInterestEarned, 18);
    assert.equal(sim.totalInterestEarned, 18);
    assert.equal(sim.gold, 318);

    // Bonus card modal offered with 3 unique cards & pauses auto-wave
    assert.ok(offered !== null, 'Milestone wave 4 must trigger tactical card offer');
    assert.equal(offered.cards.length, 3);
    assert.equal(new Set(offered.cards.map(c => c.id)).size, 3);
    sim.step(1.2);
    assert.equal(sim.wave, 4, 'Auto-wave must remain paused while bonus card choice is pending');

    // Picking a card applies effect & unlocks auto-wave
    const pickId = offered.cards[0].id;
    const res = sim.pickBonusCard(pickId);
    assert.equal(res.ok, true);
    assert.ok(sim.hasPerk(pickId));
    assert.equal(sim.pendingCardOffer, null);

    // Verify optics + fortify directly as well
    sim.pendingCardOffer = { wave: 8, cards: BONUS_CARDS };
    const tw = sim.buildTower(1, 0, 'pulse').tower;
    assert.ok(tw);
    const rangeBefore = tw.range;
    sim.pickBonusCard('optics');
    assert.ok(Math.abs(tw.range - rangeBefore * 1.10) < 0.001, 'Optics card must boost existing tower range by +10%');

    sim.pendingCardOffer = { wave: 12, cards: BONUS_CARDS };
    const livesBefore = sim.lives;
    sim.pickBonusCard('fortify');
    assert.equal(sim.lives, Math.min(MAX_LIVES, livesBefore + 5), 'Fortify card must heal +5 lives');
    sim.lives = MAX_LIVES - 2;
    sim.pendingCardOffer = { wave: 16, cards: BONUS_CARDS };
    sim.pickBonusCard('fortify');
    assert.equal(sim.lives, MAX_LIVES, 'Fortify card must never exceed MAX_LIVES');
    assert.equal(getBonusCardChoices(16, ['optics', 'fortify'], () => 0.5).every(c => c.id !== 'optics' && c.id !== 'fortify'), true);
  });
});

describe('Bastion TD v0.3.1 – Abilities dock only during a running wave', () => {
  it('hides the dock before the first wave, between waves, and on end overlays; shows it during campaign and endless waves', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    assert.equal(sim.isWaveOngoing(), false);
    assert.equal(sim.abilitiesDockVisible(), false, 'build phase before wave 1');

    assert.equal(sim.sendNextWave(), true);
    assert.equal(sim.isWaveOngoing(), true);
    assert.equal(sim.abilitiesDockVisible(), true, 'campaign wave in progress');

    sim.mode = 'endless';
    assert.equal(sim.abilitiesDockVisible(), true, 'endless wave in progress');

    sim.waveQueue = [];
    sim.enemies = [];
    assert.equal(sim.isWaveOngoing(), false);
    assert.equal(sim.abilitiesDockVisible(), false, 'build phase between waves');

    sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 40, shield: 0, speed: 1, reward: 5, delay: 0.2 },
      { x: 3, y: 2, wp: 1, lane: 0, progress: 0.2 }
    );
    assert.equal(sim.abilitiesDockVisible(), true, 'enemies still on the field keep the wave running');

    sim.gameOver = true;
    assert.equal(sim.isWaveOngoing(), true);
    assert.equal(sim.abilitiesDockVisible(), false, 'game-over overlay hides the dock');

    sim.gameOver = false;
    sim.victory = true;
    assert.equal(sim.abilitiesDockVisible(), false, 'victory overlay hides the dock');

    // Build phase does not advance ability cooldowns.
    sim.victory = false;
    sim.enemies = [];
    sim.waveQueue = [];
    sim.waveWasOngoing = false;
    sim.empCooldown = 4;
    sim.step(0.5);
    assert.equal(sim.abilitiesDockVisible(), false);
    assert.equal(sim.isWaveOngoing(), false);
    assert.equal(sim.empCooldown, 4, 'cooldown must not tick between waves');
  });

  it('shows the dock for an endless wave started from the build phase', () => {
    const sim = new TowerSim({ rng: () => 0 });
    sim.reset(0, 'endless');
    assert.equal(sim.abilitiesDockVisible(), false);
    assert.equal(sim.sendNextWave(), true);
    assert.equal(sim.mode, 'endless');
    assert.equal(sim.wave, 1);
    assert.equal(sim.abilitiesDockVisible(), true);
  });
});

describe('Bastion TD v0.3.1 – Ability cooldowns only while a wave is running', () => {
  function armCooldowns(sim) {
    sim.overdriveCooldown = 10;
    sim.empCooldown = 11;
    sim.mineCooldown = 12;
    sim.beamCooldown = 13;
    sim.overdriveTimer = 3;
  }

  function assertCooldowns(sim, overdrive, emp, mine, beam, timer) {
    assert.equal(sim.overdriveCooldown, overdrive);
    assert.equal(sim.empCooldown, emp);
    assert.equal(sim.mineCooldown, mine);
    assert.equal(sim.beamCooldown, beam);
    if (timer !== undefined) assert.equal(sim.overdriveTimer, timer);
  }

  it('does not decrease cooldowns before wave 1, between waves, or on victory and game over', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    armCooldowns(sim);
    sim.step(1);
    assert.equal(sim.isWaveOngoing(), false);
    assertCooldowns(sim, 10, 11, 12, 13);

    assert.equal(sim.sendNextWave(), true);
    sim.waveQueue = [];
    sim.enemies = [];
    sim.waveWasOngoing = false;
    assert.equal(sim.isWaveOngoing(), false);
    armCooldowns(sim);
    sim.step(1);
    assertCooldowns(sim, 10, 11, 12, 13);

    sim.victory = true;
    sim.step(1);
    assertCooldowns(sim, 10, 11, 12, 13);

    sim.victory = false;
    sim.gameOver = true;
    sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 40, shield: 0, speed: 1, reward: 5 },
      { x: 3, y: 2, wp: 1, lane: 0, progress: 0.2 }
    );
    assert.equal(sim.isWaveOngoing(), true);
    sim.step(1);
    assertCooldowns(sim, 10, 11, 12, 13);
  });

  it('readies all four actions when a campaign or endless wave starts from the build phase and keeps placed mines', () => {
    const campaign = new TowerSim({ rng: () => 0.5 });
    const pathKey = Array.from(campaign.pathCells)[2];
    const [col, row] = pathKey.split(',').map(Number);
    assert.equal(campaign.placeMine(col, row).ok, true);
    armCooldowns(campaign);
    const minesBefore = campaign.mines.length;
    assert.equal(campaign.isWaveOngoing(), false);
    assert.equal(campaign.sendNextWave(), true);
    assertCooldowns(campaign, 0, 0, 0, 0, 0);
    assert.equal(campaign.mines.length, minesBefore, 'placed mines stay on the path');
    assert.equal(campaign.mode, 'campaign');

    const endless = new TowerSim({ rng: () => 0 });
    endless.reset(0, 'endless');
    armCooldowns(endless);
    assert.equal(endless.sendNextWave(), true);
    assert.equal(endless.mode, 'endless');
    assert.equal(endless.wave, 1);
    assertCooldowns(endless, 0, 0, 0, 0, 0);
  });

  it('keeps cooldowns and overdrive when the next wave is called while combat is still running', () => {
    const sim = new TowerSim({ rng: () => 0.2 });
    assert.equal(sim.sendNextWave(), true);
    assert.equal(sim.isWaveOngoing(), true);
    sim.earlyWaveLockTimer = 0;
    armCooldowns(sim);
    const minesBefore = sim.mines.length;
    assert.equal(sim.sendNextWave(), true);
    assert.equal(sim.wave, 2);
    assert.equal(sim.isWaveOngoing(), true);
    assertCooldowns(sim, 10, 11, 12, 13, 3);
    assert.equal(sim.mines.length, minesBefore);
  });

  it('decreases all four cooldowns during a running wave', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    assert.equal(sim.sendNextWave(), true);
    armCooldowns(sim);
    sim.overdriveTimer = 0;
    sim.step(0.5);
    assert.equal(sim.isWaveOngoing(), true);
    assert.ok(Math.abs(sim.overdriveCooldown - 9.5) < 1e-9, `overdrive ${sim.overdriveCooldown}`);
    assert.ok(Math.abs(sim.empCooldown - 10.5) < 1e-9, `emp ${sim.empCooldown}`);
    assert.ok(Math.abs(sim.mineCooldown - 11.5) < 1e-9, `mine ${sim.mineCooldown}`);
    assert.ok(Math.abs(sim.beamCooldown - 12.5) < 1e-9, `beam ${sim.beamCooldown}`);
  });
});

describe('Bastion TD v0.4.0 – Physical Turret Rotation, Fire Gate & Target-Sticky', () => {
  it('computes shortest angular path across the ±180° wrap boundary', () => {
    const diffCCW = normalizeAngleDiff(-Math.PI * 0.9, Math.PI * 0.9);
    assert.ok(diffCCW > 0 && diffCCW < 0.7, `Expected short positive wrap across ±π, got ${diffCCW}`);
    const diffCW = normalizeAngleDiff(Math.PI * 0.9, -Math.PI * 0.9);
    assert.ok(diffCW < 0 && diffCW > -0.7, `Expected short negative wrap across ±π, got ${diffCW}`);
  });

  it('enforces angular turn speed & fire-gate on Railgun while exempting omnidirectional Frost', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    sim.buildTower(0, 0, 'generator');
    const { tower: rail } = sim.buildTower(4, 3, 'rail');
    const { tower: frost } = sim.buildTower(5, 3, 'frost');

    // Point Railgun completely away (west = π) from target to the east (0 rad)
    rail.angle = Math.PI;
    const target = sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 },
      { x: 6.5, y: 3.5, wp: 1, progress: 1 }
    );

    // After 0.25s, Railgun (75°/s = 18.75° in 0.25s) must still be turning and NOT fire
    sim.step(0.25);
    assert.equal(sim.beams.length, 0, 'Railgun must NOT fire while still turning toward target');
    assert.ok(Math.abs(rail.angle) < Math.PI, 'Railgun angle must have rotated toward target');
    // Frost-Prisma is omnidirectional and fires immediately on its first step
    assert.ok(frost.cd > 0, 'Omnidirectional Frost-Prisma must fire immediately without barrel rotation');

    // After enough time to complete the ~180° turn (180 / 75 = 2.4s), Railgun aligns and fires
    for (let i = 0; i < 12; i++) sim.step(0.25);
    assert.ok(target.hp < 500 - 50, 'Railgun must fire once aligned within tolerance');
  });

  it('keeps locked target via target-sticky hysteresis so slow turrets do not oscillate', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    const { tower: rail } = sim.buildTower(4, 3, 'rail');
    const enA = sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 },
      { x: 5.5, y: 3.5, wp: 1, progress: 2.0 }
    );
    const enB = sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 500, shield: 0, speed: 0, reward: 10 },
      { x: 3.5, y: 3.5, wp: 1, progress: 2.4 }
    );
    // Lock onto enA first
    rail.lockedTarget = enA;
    rail.angle = Math.atan2(enA.y - rail.y, enA.x - rail.x);
    rail.cd = 1.0;

    // enB is only 0.4 tiles ahead (< 1.2 sticky margin for slow turret) -> must stay locked on enA
    sim.step(0.1);
    assert.equal(rail.lockedTarget, enA, 'Slow turret must stay sticky on current target within hysteresis margin');
  });
});

describe('Bastion TD v0.4.0 – Energy Generator, Capacity Cap & Sell Protection', () => {
  it('starts with base energy capacity, enforces build & upgrade caps, and emits energyShortage', () => {
    let shortageEvents = 0;
    const sim = new TowerSim({
      rng: () => 0.5,
      hooks: { energyShortage: () => { shortageEvents++; } }
    });
    sim.gold = 999;
    assert.equal(sim.getEnergyStats().capacity, STARTING_ENERGY);
    assert.equal(sim.getEnergyStats().used, 0);

    // Railgun (7 ⚡) + Pulse (3 ⚡) = 10/10 ⚡ -> fits exact starting capacity
    assert.equal(sim.buildTower(1, 0, 'rail').ok, true);
    assert.equal(sim.buildTower(2, 0, 'pulse').ok, true);
    assert.equal(sim.getEnergyStats().free, 0);

    // Building another weapon tower must fail with no_energy
    const blockedBuild = sim.buildTower(3, 0, 'pulse');
    assert.equal(blockedBuild.ok, false);
    assert.equal(blockedBuild.reason, 'no_energy');
    assert.equal(shortageEvents, 1);

    // Upgrading Pulse L1->L2 (+1 ⚡) must also fail with no_energy
    const pulse = sim.towers.find(t => t.def.id === 'pulse');
    const blockedUpg = sim.upgradeTower(pulse);
    assert.equal(blockedUpg.ok, false);
    assert.equal(blockedUpg.reason, 'no_energy');
    assert.equal(shortageEvents, 2);

    // Build Generator on a standard build tile -> +10 ⚡ capacity (total 20 ⚡)
    const genRes = sim.buildTower(4, 0, 'generator');
    assert.equal(genRes.ok, true);
    assert.equal(sim.getEnergyStats().capacity, STARTING_ENERGY + 10);

    // Upgrade Generator L1->L2 (+20 ⚡ total) and L2->L3 (+34 ⚡ total)
    assert.equal(sim.upgradeTower(genRes.tower).ok, true);
    assert.equal(genRes.tower.energyOutput, 20);
    assert.equal(sim.upgradeTower(genRes.tower).ok, true);
    assert.equal(genRes.tower.energyOutput, 34);
    assert.equal(sim.getEnergyStats().capacity, STARTING_ENERGY + 34);

    // Now Pulse upgrade succeeds!
    assert.equal(sim.upgradeTower(pulse).ok, true);
    assert.equal(pulse.energyCost, 4);
  });

  it('blocks selling a Generator when active towers require its energy and allows selling once freed', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    const { tower: gen } = sim.buildTower(0, 0, 'generator'); // cap = 20
    const { tower: r1 } = sim.buildTower(1, 0, 'rail'); // 7
    const { tower: r2 } = sim.buildTower(2, 0, 'rail'); // 14 (needs generator!)
    assert.equal(sim.getEnergyStats().used, 14);

    // Attempting to sell generator would drop capacity to 10 (< 14) -> blocked!
    const blockedSell = sim.sellTower(gen);
    assert.equal(blockedSell.ok, false);
    assert.equal(blockedSell.reason, 'energy_in_use');
    assert.equal(blockedSell.deficit, 4);
    assert.ok(sim.towers.includes(gen), 'Generator must remain on board when sell is blocked');

    // Sell one Railgun (used drops to 7 <= 10) -> Generator can now be sold cleanly!
    assert.equal(sim.sellTower(r2).ok, true);
    const okSell = sim.sellTower(gen);
    assert.equal(okSell.ok, true);
    assert.equal(sim.towers.includes(gen), false);
    assert.equal(sim.getEnergyStats().capacity, STARTING_ENERGY);
    assert.ok(sim.towers.includes(r1));
  });

  it('fires Pulse and Mortar projectiles from getTowerMuzzlePos without throwing', () => {
    const sim = new TowerSim({ rng: () => 0.5 });
    sim.gold = 999;
    const pulseRes = sim.buildTower(2, 0, 'pulse');
    const mortarRes = sim.buildTower(3, 0, 'mortar');
    assert.equal(pulseRes.ok, true);
    assert.equal(mortarRes.ok, true);
    const pulse = pulseRes.tower;
    const mortar = mortarRes.tower;
    sim.spawnEnemyFromTemplate(
      { kind: 'normal', hp: 30, shield: 0, speed: 0, reward: 10 },
      { x: 2.5, y: 1.5, wp: 1, progress: 1 }
    );

    for (let i = 0; i < 40; i++) {
      sim.step(0.1);
    }

    assert.ok(pulse.kills + mortar.kills > 0 || sim.score > 0, 'Pulse/Mortar must fire, hit and kill enemy');
    assert.ok(Number.isFinite(pulse.angle) && Number.isFinite(mortar.angle));
  });
});
