import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  COLS, ROWS, CAMPAIGN_WAVES, STARTING_GOLD, GATE_CLOSE_COST, GATE_CLOSE_WAVES,
  MAPS, TOWER_TYPES, TOWER_BRANCHES,
  buildMapPaths, buildWaveQueue, getWavePreview, getUpgradeCost, getSellValue, getEarlyWaveBonus
} from '../td-data.js';
import { TowerSim } from '../td-sim.js';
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

    // Verify all 4 tower types have 2 distinct branches
    for (const def of TOWER_TYPES) {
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
