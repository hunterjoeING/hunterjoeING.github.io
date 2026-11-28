// Pure game data, maps, branching upgrades, wave builder & preview for Bastion 3D Tower Defense
// Zero DOM or Three.js dependencies so unit tests and headless simulation import this directly.

export const COLS = 14;
export const ROWS = 9;
export const MAX_TOWER_LVL = 3;
export const CAMPAIGN_WAVES = 20;
export const STARTING_GOLD = 165;
export const STARTING_LIVES = 20;
export const OVERDRIVE_DUR = 4.5;
export const OVERDRIVE_CD = 18.0;
export const GATE_CLOSE_COST = 45;
export const GATE_CLOSE_WAVES = 2;

export const MAPS = [
  {
    id: 'citadel',
    name: 'Cyber-Serpentinen',
    biome: 'citadel',
    subtitle: 'Zitadellen-Hochplateau',
    lanes: [
      [[0, 1], [3, 1], [3, 4], [1, 4], [1, 7], [6, 7], [6, 2], [10, 2], [10, 6], [13, 6]]
    ],
    gate: null
  },
  {
    id: 'glacier',
    name: 'Doppel-Schleife',
    biome: 'glacier',
    subtitle: 'Arktis-Außenposten',
    lanes: [
      [[0, 4], [2, 4], [2, 1], [6, 1], [6, 7], [10, 7], [10, 2], [12, 2], [12, 5], [13, 5]]
    ],
    gate: null
  },
  {
    id: 'foundry',
    name: 'Spiral-Bastion',
    biome: 'foundry',
    subtitle: 'Basalt-Gießerei',
    lanes: [
      [[0, 0], [12, 0], [12, 8], [1, 8], [1, 2], [10, 2], [10, 6], [3, 6], [3, 4], [7, 4]]
    ],
    gate: null
  },
  {
    id: 'canyon',
    name: 'Zwillings-Tor',
    biome: 'canyon',
    subtitle: 'Gabelung & Energietor',
    lanes: [
      // Lane 0: Kurze Nord-Passage (durch das schließbare Energietor)
      [[0, 4], [2, 4], [2, 1], [10, 1], [10, 4], [13, 4]],
      // Lane 1: Langer Süd-Canyon (Engpass-Schleife)
      [[0, 4], [2, 4], [2, 8], [5, 8], [5, 5], [8, 5], [8, 8], [11, 8], [11, 4], [13, 4]]
    ],
    gate: {
      col: 6,
      row: 1,
      blockedLane: 0,
      fallbackLane: 1,
      forkWpIndex: 1, // Junction at [2, 4]
      cost: GATE_CLOSE_COST,
      durationWaves: GATE_CLOSE_WAVES
    }
  }
];

export const TOWER_TYPES = [
  { id: 'pulse', icon: '🔵', name: 'Puls-Turm', cost: 50, range: 2.55, rate: 2.8, dmg: 15, color: '#38bdf8', splash: 0, slow: 0, desc: 'Schnellfeuer · bricht Schilde' },
  { id: 'frost', icon: '❄️', name: 'Frost-Prisma', cost: 75, range: 2.1, rate: 1.15, dmg: 7, color: '#a5f3fc', splash: 0, slow: 0.36, desc: 'Kurz-Slow (kein Dauerfrost!)' },
  { id: 'mortar', icon: '💥', name: 'Plasma-Mörser', cost: 110, range: 3.05, rate: 0.85, dmg: 40, color: '#fb923c', splash: 1.45, slow: 0, desc: 'Flächen-Explosion vs Schwärme' },
  { id: 'rail', icon: '⚡', name: 'Railgun', cost: 150, range: 4.0, rate: 0.48, dmg: 78, color: '#f472b6', splash: 0, slow: 0, desc: 'Sniper vs Panzer (Schwach vs Schwarm)' }
];

// Branching Level 3 Specializations (two behavior-changing paths per tower)
export const TOWER_BRANCHES = {
  pulse: [
    {
      id: 'chain',
      slot: 'A',
      icon: '⚡',
      name: 'Kettenblitz',
      short: 'Springt auf 3 Ziele',
      desc: 'Schüsse springen als Blitzbogen auf bis zu 3 nahe Gegner über (ideal gegen Schwärme).',
      dmgMult: 1.32,
      rangeAdd: 0.30,
      rateMult: 1.12,
      color: '#38bdf8',
      behavior: { chainCount: 3, chainRange: 2.25, chainFalloff: 0.68 }
    },
    {
      id: 'breaker',
      slot: 'B',
      icon: '🛡️',
      name: 'Schildbrecher',
      short: '2,3× Schild · +25% Bruch',
      desc: 'Zerschmettert Schilde (2,3×) und markiert getroffene Ziele für +25% Schaden aller Türme.',
      dmgMult: 1.54,
      rangeAdd: 0.25,
      rateMult: 1.18,
      color: '#f59e0b',
      behavior: { shieldMult: 2.3, rendBonus: 0.25, rendDur: 3.2 }
    }
  ],
  frost: [
    {
      id: 'root',
      slot: 'A',
      icon: '🧊',
      name: 'Tiefen-Wurzel',
      short: 'Friert Ziele kurz fest',
      desc: 'Jeder 2. Impuls friert Gegner kurzzeitig fest (0,85 s) und bremst Bosse stärker.',
      dmgMult: 1.42,
      rangeAdd: 0.22,
      rateMult: 1.08,
      slowAdd: 0.10,
      color: '#38bdf8',
      behavior: { rootEvery: 2, rootDur: 0.85, bossSlowBonus: 0.14 }
    },
    {
      id: 'aura',
      slot: 'B',
      icon: '❄️',
      name: 'Kryo-Aura',
      short: 'Weite Aura · Kälte-DoT',
      desc: 'Großes Kältefeld (+0,70 Reichw.) mit Kälte-Schaden/s – verlangsamt sogar Thermo-Sprinter leicht.',
      dmgMult: 1.25,
      rangeAdd: 0.70,
      rateMult: 1.45,
      slowAdd: 0.04,
      color: '#67e8f9',
      behavior: { auraDps: 14, thermoSlow: 0.22 }
    }
  ],
  mortar: [
    {
      id: 'cluster',
      slot: 'A',
      icon: '🎆',
      name: 'Streu-Salve',
      short: '3 Zusatz-Bomblets',
      desc: 'Granaten zerplatzen beim Aufprall in 3 Streubomben für massive Flächenwirkung.',
      dmgMult: 1.34,
      rangeAdd: 0.30,
      rateMult: 1.10,
      color: '#fb923c',
      behavior: { clusterCount: 3, clusterDmgRatio: 0.44, clusterSplash: 1.05 }
    },
    {
      id: 'burn',
      slot: 'B',
      icon: '🔥',
      name: 'Napalm-Brand',
      short: 'Brennender Krater (3,8s)',
      desc: 'Hinterlässt 3,8 s lang brennendes Plasma auf dem Pfad gegen nachrückende Gegner.',
      dmgMult: 1.40,
      rangeAdd: 0.25,
      rateMult: 1.14,
      color: '#ef4444',
      behavior: { burnDur: 3.8, burnDpsRatio: 0.50, burnRadius: 1.35 }
    }
  ],
  rail: [
    {
      id: 'pierce',
      slot: 'A',
      icon: '⚡',
      name: 'Durchschlag',
      short: 'Durchbohrt 4 Gegner',
      desc: 'Hochenergie-Strahl durchschlägt bis zu 4 Gegner in einer Linie entlang des Pfads.',
      dmgMult: 1.36,
      rangeAdd: 0.35,
      rateMult: 1.12,
      color: '#f472b6',
      behavior: { pierceCount: 4, pierceWidth: 0.54 }
    },
    {
      id: 'precision',
      slot: 'B',
      icon: '🎯',
      name: 'Präzision',
      short: '+1,05 Reichw. · 2,15× Crit',
      desc: 'Extremreichweite mit kritischen Treffern (2,15×), garantiertem Boss-Crit & 40% Schild-Durchbruch.',
      dmgMult: 1.52,
      rangeAdd: 1.05,
      rateMult: 1.08,
      color: '#fbbf24',
      behavior: { critChance: 0.35, critMult: 2.15, critEveryHeavy: 2, shieldBypass: 0.40 }
    }
  ]
};

export const TARGET_MODES = [
  { id: 'first', label: '🎯 Erste' },
  { id: 'strong', label: '💪 Stärkste' },
  { id: 'fast', label: '🏃 Schnellste' }
];

export const ENEMY_META = {
  normal: { label: 'Aufklärer', icon: '🔴', short: 'Standard' },
  fast: { label: 'Abfangjäger', icon: '🟣', short: 'Schnell' },
  swarm: { label: 'Schwarm', icon: '🟢', short: 'Viele, wenig HP' },
  tank: { label: 'Panzer', icon: '🟠', short: 'Viel HP, langsam' },
  thermo: { label: 'Thermo', icon: '🔥', short: 'Frost-immun' },
  splitter: { label: 'Spalter', icon: '🧬', short: 'Teilt sich' },
  shield: { label: 'Aegis', icon: '🛡️', short: 'Energieschild' },
  boss: { label: 'Boss', icon: '💀', short: 'Phasen-Boss' }
};

export function getBossProfile(w) {
  if (w === 20) {
    return {
      role: 'endboss',
      name: 'Bastion-Zerstörer Ω',
      title: '👑 ENDBOSS · BASTION-ZERSTÖRER Ω',
      sub: '3 Phasen: Aegis-Schild → Escort-Ausstoß → Letzter Sturm!',
      phaseThresholds: [0.66, 0.33],
      phaseNames: ['Phase I · Belagerung', 'Phase II · Aegis & Eskorte', 'Phase III · Letzter Sturm'],
      livesDmg: 10
    };
  }
  if (w === 10) {
    return {
      role: 'midboss',
      name: 'Aegis-Kolloss',
      title: '⚠️ MITTELBOSS · AEGIS-KOLLOSS',
      sub: '2 Phasen: Bei 50% HP lädt er den Schild & ruft Abfangjäger!',
      phaseThresholds: [0.50],
      phaseNames: ['Phase I · Schildwall', 'Phase II · Überladung & Eskorte'],
      livesDmg: 6
    };
  }
  if (w === 15) {
    return {
      role: 'miniboss',
      name: 'Hydra-Dreadnought',
      title: '💀 BOSS · HYDRA-DREADNOUGHT',
      sub: '2 Phasen: Wirft bei 50% HP Spalter-Kapseln ab!',
      phaseThresholds: [0.50],
      phaseNames: ['Phase I · Vormarsch', 'Phase II · Hydra-Ausstoß'],
      livesDmg: 5
    };
  }
  if (w === 5) {
    return {
      role: 'miniboss',
      name: 'Dreadnought Mk.I',
      title: '💀 BOSS · DREADNOUGHT MK.I',
      sub: '2 Phasen: Aktiviert bei 50% HP Notfall-Schild & Tempo-Schub!',
      phaseThresholds: [0.50],
      phaseNames: ['Phase I · Vorstoß', 'Phase II · Notfall-Schild'],
      livesDmg: 5
    };
  }
  return {
    role: 'endlessboss',
    name: `Omega-Titan W${w}`,
    title: `💀 ENDLOS-BOSS · OMEGA-TITAN W${w}`,
    sub: '3 Phasen mit Schild-Überladung, Eskorten & Enrage!',
    phaseThresholds: [0.66, 0.33],
    phaseNames: ['Phase I · Titan-Marsch', 'Phase II · Schild-Schub', 'Phase III · Überlast'],
    livesDmg: 8
  };
}

export function getMapConfig(idx) {
  const safe = Number.isInteger(idx) && idx >= 0 && idx < MAPS.length ? idx : 0;
  return MAPS[safe];
}

export function buildMapPaths(idx) {
  const cfg = getMapConfig(idx);
  const pathCells = new Set();
  const lanes = cfg.lanes.map((pts) => {
    const waypoints = pts.map(([c, r]) => ({ x: c + 0.5, y: r + 0.5 }));
    const cumDist = [0];
    for (let i = 1; i < waypoints.length; i++) {
      cumDist[i] = cumDist[i - 1] + Math.hypot(waypoints[i].x - waypoints[i - 1].x, waypoints[i].y - waypoints[i - 1].y);
    }
    for (let i = 0; i < pts.length - 1; i++) {
      let [c0, r0] = pts[i];
      const [c1, r1] = pts[i + 1];
      const dc = Math.sign(c1 - c0);
      const dr = Math.sign(r1 - r0);
      pathCells.add(`${c0},${r0}`);
      while (c0 !== c1 || r0 !== r1) {
        c0 += dc;
        r0 += dr;
        pathCells.add(`${c0},${r0}`);
      }
    }
    return {
      points: pts,
      waypoints,
      cumDist,
      totalLen: cumDist[cumDist.length - 1] || 1
    };
  });

  return {
    mapIndex: MAPS.indexOf(cfg),
    config: cfg,
    pathCells,
    lanes,
    waypoints: lanes[0].waypoints
  };
}

export function getUpgradeCost(tw) {
  if (!tw || tw.lvl >= MAX_TOWER_LVL) return null;
  return Math.round(tw.def.cost * (0.75 * tw.lvl));
}

export function getNextLevel2Stats(tw) {
  const id = tw.def.id;
  const dmgMult = id === 'mortar' ? 1.50 : (id === 'pulse' ? 1.48 : (id === 'rail' ? 1.44 : 1.42));
  const rangeAdd = id === 'mortar' ? 0.28 : (id === 'pulse' ? 0.25 : 0.22);
  const rateMult = id === 'pulse' ? 1.15 : (id === 'mortar' ? 1.13 : 1.10);
  const nextSlow = id === 'frost' ? Math.min(0.46, (tw.slow || 0.36) + 0.06) : 0;
  return {
    dmg: tw.dmg * dmgMult,
    range: tw.range + rangeAdd,
    rate: tw.rate * rateMult,
    slow: nextSlow
  };
}

export function getBranchList(towerTypeId) {
  return TOWER_BRANCHES[towerTypeId] || [];
}

export function getBranchById(towerTypeId, branchId) {
  return getBranchList(towerTypeId).find(b => b.id === branchId) || null;
}

export function getBranchStatsPreview(tw, branch) {
  return {
    dmg: tw.dmg * branch.dmgMult,
    range: tw.range + branch.rangeAdd,
    rate: tw.rate * branch.rateMult,
    slow: tw.def.id === 'frost' ? Math.min(0.56, (tw.slow || 0.42) + (branch.slowAdd || 0)) : 0
  };
}

export function getSellValue(tw) {
  if (!tw) return 0;
  return Math.round((tw.spent || 0) * 0.75);
}

export function getEarlyWaveBonus(currentWave) {
  return 12 + currentWave * 3;
}

export function buildWaveQueue(w) {
  const list = [];
  const lateSurge = Math.max(0, w - 5);
  const baseHp = 26 + w * 18 + Math.pow(w, 1.48) * 4.2 + Math.pow(lateSurge, 1.92) * 11;
  const baseSpacing = Math.max(0.20, 0.50 - w * 0.024);
  const spdMult = Math.min(1.48, 1 + lateSurge * 0.032);
  const count = 8 + w * 3;
  const isBossWave = w % 5 === 0;
  const goldBonus = Math.min(7, Math.floor(w * 0.4));
  let swarmStreak = 0;

  for (let i = 0; i < count; i++) {
    let kind = 'normal';
    if (w >= 6 && i % 6 === 5) {
      kind = 'shield';
    } else if (w >= 5 && i % 7 === 3) {
      kind = 'splitter';
    } else if (w >= 4 && i % 5 === 1) {
      kind = 'thermo';
    } else if (w >= 3 && (i % 8 === 4 || swarmStreak > 0)) {
      kind = 'swarm';
      swarmStreak = swarmStreak > 0 ? swarmStreak - 1 : (w >= 8 ? 3 : 2);
    } else if (w >= 3 && i % 6 === 4) {
      kind = 'tank';
    } else if (w >= 2 && i % 4 === 2) {
      kind = 'fast';
    }

    if (kind === 'swarm') {
      list.push({
        kind: 'swarm', hp: baseHp * 0.35, shield: 0, speed: 2.38 * spdMult,
        reward: 4 + Math.min(4, Math.floor(w * 0.25)), slowResist: 0, frostImmune: false,
        delay: Math.max(0.15, 0.21 - lateSurge * 0.005)
      });
    } else if (kind === 'thermo') {
      list.push({
        kind: 'thermo', hp: baseHp * 1.0, shield: 0, speed: 2.18 * spdMult,
        reward: 12 + goldBonus, slowResist: 1, frostImmune: true, delay: baseSpacing * 0.88
      });
    } else if (kind === 'splitter') {
      list.push({
        kind: 'splitter', hp: baseHp * 1.48, shield: 0, speed: 1.18 * spdMult,
        reward: 14 + goldBonus, slowResist: 0.15, frostImmune: false, delay: baseSpacing * 1.15
      });
    } else if (kind === 'shield') {
      const sh = baseHp * (0.9 + Math.min(0.45, lateSurge * 0.04));
      list.push({
        kind: 'shield', hp: baseHp * 1.28, shield: sh, speed: 1.08 * spdMult,
        reward: 16 + goldBonus, slowResist: 0.25, frostImmune: false, delay: baseSpacing * 1.25
      });
    } else if (kind === 'tank') {
      list.push({
        kind: 'tank', hp: baseHp * 2.28, shield: 0, speed: 0.94 * spdMult,
        reward: 14 + goldBonus, slowResist: w >= 5 ? 0.35 : 0.15, frostImmune: false,
        delay: Math.max(0.42, baseSpacing * 1.3)
      });
    } else if (kind === 'fast') {
      list.push({
        kind: 'fast', hp: baseHp * 0.68, shield: 0, speed: 2.25 * spdMult,
        reward: 9 + Math.min(5, Math.floor(w * 0.35)), slowResist: 0, frostImmune: false,
        delay: baseSpacing * 0.76
      });
    } else {
      list.push({
        kind: 'normal', hp: baseHp, shield: 0, speed: 1.42 * spdMult,
        reward: 9 + Math.min(5, Math.floor(w * 0.35)), slowResist: 0, frostImmune: false,
        delay: baseSpacing
      });
    }
  }

  if (isBossWave) {
    const profile = getBossProfile(w);
    const isSingleHeroBoss = w === 10 || w === 20;
    const bossCount = isSingleHeroBoss ? 1 : (w >= 15 ? 2 : 1);
    const heroMult = w === 20 ? 1.42 : (w === 10 ? 1.18 : 1.0);
    const bossHp = Math.max((30 + w * 21) * 7.0, baseHp * 7.6) * heroMult;
    const bossShield = w >= 10 ? bossHp * (w === 20 ? 0.52 : 0.42) : bossHp * 0.18;
    for (let b = 0; b < bossCount; b++) {
      list.push({
        kind: 'boss',
        hp: bossHp,
        shield: bossShield,
        speed: (w === 20 ? 0.74 : 0.78) * Math.min(1.28, spdMult),
        reward: (w === 20 ? 220 : (w === 10 ? 130 : 65)) + Math.min(80, w * 4),
        slowResist: w === 20 ? 0.74 : 0.68,
        frostImmune: false,
        delay: 0.9,
        bossProfile: profile
      });
    }
  }
  return list;
}

export function getWavePreview(w) {
  const queue = buildWaveQueue(w);
  const counts = {};
  let bossProfile = null;
  for (const tpl of queue) {
    counts[tpl.kind] = (counts[tpl.kind] || 0) + 1;
    if (tpl.kind === 'boss' && tpl.bossProfile) bossProfile = tpl.bossProfile;
  }

  const order = ['boss', 'shield', 'splitter', 'thermo', 'tank', 'swarm', 'fast', 'normal'];
  const groups = order
    .filter(k => counts[k] > 0)
    .map(k => ({
      kind: k,
      count: counts[k],
      icon: ENEMY_META[k].icon,
      label: ENEMY_META[k].label
    }));

  let tip = 'Puls-Türme an Kurven sichern eine günstige Grunddeckung.';
  if (w === 20) {
    tip = 'Endboss mit 3 Phasen! Schildbrecher + Präzisions-Railgun + Overdrive aufsparen.';
  } else if (w === 10) {
    tip = 'Mittelboss! Schildbrecher für den Aegis-Wall & Mörser gegen seine Eskorten.';
  } else if (counts.boss > 0) {
    tip = 'Boss-Welle! Starker Einzelziel-Schaden (Railgun/Schildbrecher) + Frost-Wurzel.';
  } else if (w === 6 || (counts.shield >= 4 && w <= 9)) {
    tip = 'Aegis-Schilde fangen Railguns ab – Puls (Schildbrecher) & Mörser brechen sie.';
  } else if (w === 5 || counts.splitter >= 3) {
    tip = 'Hydra-Spalter platzen in Drohnen – Mörser (Streu/Brand) oder Kettenblitz stellen!';
  } else if (w === 4) {
    tip = 'Thermo-Sprinter sind Frost-immun – Puls, Mörser oder Kryo-Aura kontern!';
  } else if (w === 3) {
    tip = 'Schneller Drohnen-Schwarm – Plasma-Mörser oder Kettenblitz-Puls glänzen!';
  } else if (w === 2) {
    tip = 'Schnelle Abfangjäger – Frost-Prisma an einer Doppelkurve verschafft Zeit.';
  } else if (w > 20) {
    tip = 'Endlos-Eskalation! Nutze verzweigte Max-Türme & Overdrive für dichte Gruppen.';
  } else if (counts.shield > 0 && counts.thermo > 0) {
    tip = 'Gemischte Front: Schildbrecher-Puls + Mörser-Brand decken Schilde, Thermo & Schwärme.';
  }

  return {
    wave: w,
    total: queue.length,
    counts,
    groups,
    isBoss: !!counts.boss,
    bossName: bossProfile ? bossProfile.name : null,
    bossRole: bossProfile ? bossProfile.role : null,
    tip
  };
}
