// Pure game data, maps, branching upgrades, synergies, special enemies, active abilities,
// wave interest & bonus cards for Bastion 3D Tower Defense v0.3.0.
// Zero DOM or Three.js dependencies so unit tests and headless simulation import this directly.

export const COLS = 14;
export const ROWS = 9;
export const MAX_TOWER_LVL = 3;
export const CAMPAIGN_WAVES = 20;
export const STARTING_GOLD = 165;
export const STARTING_ENERGY = 10;
export const STARTING_LIVES = 20;
export const MAX_LIVES = 25;
export const OVERDRIVE_DUR = 4.5;
export const OVERDRIVE_CD = 18.0;
export const EMP_CD = 22.0;
export const EMP_STUN_DUR = 1.6;
export const EMP_BOSS_SLOW_DUR = 1.8;
export const EMP_SHIELD_SHRED = 0.35;
export const EMP_REVEAL_DUR = 6.0;
export const MINE_CD = 16.0;
export const MAX_ACTIVE_MINES = 3;
export const BEAM_CD = 26.0;
export const GATE_CLOSE_COST = 45;
export const GATE_CLOSE_WAVES = 2;

export const INTEREST_BASE_RATE = 0.06;
export const INTEREST_BASE_CAP = 45;
export const INTEREST_UPGRADED_RATE = 0.10;
export const INTEREST_UPGRADED_CAP = 65;
export const CARD_OFFER_WAVES = [4, 8, 12, 16];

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
      [[0, 4], [2, 4], [2, 1], [10, 1], [10, 4], [13, 4]],
      [[0, 4], [2, 4], [2, 8], [5, 8], [5, 5], [8, 5], [8, 8], [11, 8], [11, 4], [13, 4]]
    ],
    gate: {
      col: 6,
      row: 1,
      blockedLane: 0,
      fallbackLane: 1,
      forkWpIndex: 1,
      cost: GATE_CLOSE_COST,
      durationWaves: GATE_CLOSE_WAVES
    }
  }
];

export const TOWER_TYPES = [
  {
    id: 'pulse', icon: '🔵', name: 'Puls-Turm', cost: 50, range: 2.55, rate: 2.8, dmg: 15,
    color: '#38bdf8', splash: 0, slow: 0, canTargetAir: true,
    turnSpeed: 240, turnSpeedTier: 'Schnell', aimToleranceDeg: 14, omnidirectional: false,
    energyCost: [3, 4, 5], energyOutput: [0, 0, 0], isGenerator: false,
    desc: 'Anti-Air · schnell drehend · markiert für Railgun'
  },
  {
    id: 'frost', icon: '❄️', name: 'Frost-Prisma', cost: 75, range: 2.1, rate: 1.15, dmg: 7,
    color: '#a5f3fc', splash: 0, slow: 0.36, canTargetAir: true,
    turnSpeed: 0, turnSpeedTier: '360° Rundum', aimToleranceDeg: 180, omnidirectional: true,
    energyCost: [3, 4, 5], energyOutput: [0, 0, 0], isGenerator: false,
    desc: '360° Slow · enttarnt · Mörser-Kombo'
  },
  {
    id: 'mortar', icon: '💥', name: 'Plasma-Mörser', cost: 110, range: 3.05, rate: 0.85, dmg: 40,
    color: '#fb923c', splash: 1.45, slow: 0, canTargetAir: false,
    turnSpeed: 95, turnSpeedTier: 'Träge', aimToleranceDeg: 12, omnidirectional: false,
    energyCost: [5, 7, 9], energyOutput: [0, 0, 0], isGenerator: false,
    desc: 'Nur Boden · träges Geschütz · +45% auf Gefrorene'
  },
  {
    id: 'rail', icon: '⚡', name: 'Railgun', cost: 150, range: 4.0, rate: 0.48, dmg: 78,
    color: '#f472b6', splash: 0, slow: 0, canTargetAir: true,
    turnSpeed: 75, turnSpeedTier: 'Sehr träge', aimToleranceDeg: 8, omnidirectional: false,
    energyCost: [7, 10, 13], energyOutput: [0, 0, 0], isGenerator: false,
    desc: 'Panzerbrecher & Air · sehr träge · +40% auf Markierte'
  },
  {
    id: 'generator', icon: '🔋', name: 'Generator', cost: 60, range: 0, rate: 0, dmg: 0,
    color: '#10b981', splash: 0, slow: 0, canTargetAir: false,
    turnSpeed: 0, turnSpeedTier: '—', aimToleranceDeg: 180, omnidirectional: true,
    energyCost: [0, 0, 0], energyOutput: [10, 20, 34], upgradeCosts: [null, 75, 120], isGenerator: true,
    desc: 'Liefert +10 / +20 / +34 ⚡ · belegt Bauplatz'
  }
];

export const SYNERGIES = {
  shatter: {
    id: 'shatter',
    name: 'Kältebruch',
    icons: '❄️💥',
    bonus: 0.45,
    color: '#67e8f9',
    short: 'Frost + Mörser (+45%)'
  },
  lock: {
    id: 'lock',
    name: 'Ziel-Lock',
    icons: '🔵⚡',
    bonus: 0.40,
    color: '#f472b6',
    short: 'Puls + Railgun (+40%)'
  },
  thermal: {
    id: 'thermal',
    name: 'Hitzeschock',
    icons: '🔥🔵',
    bonus: 0.30,
    color: '#fb923c',
    short: 'Brand + Puls (+30%)'
  }
};

export const BONUS_CARDS = [
  {
    id: 'optics',
    icon: '🔭',
    name: 'Optik-Netz',
    desc: 'Alle Türme erhalten dauerhaft +10 % Reichweite.',
    short: '+10% Reichweite'
  },
  {
    id: 'vault',
    icon: '📈',
    name: 'Zins-Tresor',
    desc: 'Zinsrate steigt von 6 % auf 10 % (Cap 65 💰/Welle) + sofort +35 💰.',
    short: '10% Zins (Cap 65)'
  },
  {
    id: 'ordnance',
    icon: '💣',
    name: 'Minen-Depot',
    desc: 'EMP & Plasma-Mine laden 25 % schneller auf + sofort +30 💰.',
    short: '-25% EMP/Mine CD'
  },
  {
    id: 'synergy_amp',
    icon: '✨',
    name: 'Kombo-Katalysator',
    desc: 'Alle Turm-Synergien (Kältebruch, Ziel-Lock, Hitzeschock) +20 % stärker.',
    short: '+20% Kombo-Bonus'
  },
  {
    id: 'capacitor',
    icon: '⚡',
    name: 'Kondensator-Kern',
    desc: 'Overdrive & Bastion-Strahl laden 25 % schneller auf.',
    short: '-25% OD/Strahl CD'
  },
  {
    id: 'fortify',
    icon: '🛡️',
    name: 'Bastion-Verstärkung',
    desc: '+5 ❤️ Leben (max. 25) & +12 % Schaden gegen Bosse und Gepanzerte.',
    short: '+5❤️ · +12% vs Panzer'
  }
];

export const TOWER_BRANCHES = {
  pulse: [
    {
      id: 'chain',
      slot: 'A',
      icon: '⚡',
      name: 'Kettenblitz',
      short: 'Springt auf 3 Ziele',
      desc: 'Schüsse springen als Blitzbogen auf bis zu 3 nahe Gegner über (auch Luft-Drohnen).',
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
      short: '2,3× Schild · bricht Panzer',
      desc: 'Zerschmettert Schilde (2,3×), knackt schwere Panzerung und erhöht Folgeschaden um +25 %.',
      dmgMult: 1.54,
      rangeAdd: 0.25,
      rateMult: 1.18,
      color: '#f59e0b',
      behavior: { shieldMult: 2.3, rendBonus: 0.25, rendDur: 3.4 }
    }
  ],
  frost: [
    {
      id: 'root',
      slot: 'A',
      icon: '🧊',
      name: 'Tiefen-Wurzel',
      short: 'Friert Ziele kurz fest',
      desc: 'Jeder 2. Impuls friert Gegner kurzzeitig fest (0,85 s), enttarnt Phantome und bremst Bosse.',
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
      short: 'Weite Aura · Enttarnung',
      desc: 'Großes Kältefeld (+0,70 Reichw.) mit DoT – enttarnt Phantome weitflächig & bremst Thermo.',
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
      desc: 'Granaten zerplatzen beim Aufprall in 3 Streubomben (profitiert voll von Kältebruch!).',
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
      short: 'Brand-Krater · Puls-Kombo',
      desc: 'Brennendes Plasma (3,8 s) löst Hitzeschock (+30 %) für Puls-Türme aus.',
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
      desc: 'Strahl durchschlägt bis zu 4 Boden- oder Luftziele in einer Linie und ignoriert Panzerung.',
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
      desc: 'Extremreichweite mit 2,15× Crit, garantiertem Boss-/Panzer-Crit & 40 % Schild-Durchbruch.',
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
  flying: { label: 'Luft-Drohne', icon: '✈️', short: 'Fliegend (Mörser trifft nicht!)' },
  stealth: { label: 'Phantom', icon: '👻', short: 'Getarnt (Frost/Puls L2+/EMP)' },
  armored: { label: 'Titan-Panzer', icon: '🦾', short: '68% Rüstung (Railgun/Brecher)' },
  boss: { label: 'Boss', icon: '💀', short: 'Phasen-Boss' }
};

export function computeWaveInterest(currentGold, activePerks = []) {
  const hasVault = Array.isArray(activePerks)
    ? activePerks.includes('vault')
    : !!(activePerks && activePerks.has && activePerks.has('vault'));
  const rate = hasVault ? INTEREST_UPGRADED_RATE : INTEREST_BASE_RATE;
  const cap = hasVault ? INTEREST_UPGRADED_CAP : INTEREST_BASE_CAP;
  const safeGold = Math.max(0, Math.floor(currentGold || 0));
  const amount = Math.min(cap, Math.floor(safeGold * rate));
  return { amount, rate, cap };
}

export function getBonusCardChoices(wave, pickedIds = [], rng = Math.random) {
  const picked = new Set(pickedIds || []);
  const pool = BONUS_CARDS.filter(c => !picked.has(c.id));
  if (pool.length <= 3) return pool;
  // Deterministic-friendly Fisher-Yates shuffle on copy
  const arr = pool.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 3);
}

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

export function getTowerDef(defOrId) {
  if (!defOrId) return null;
  if (typeof defOrId === 'string') return TOWER_TYPES.find(t => t.id === defOrId) || null;
  return defOrId;
}

export function getTowerEnergyCost(defOrId, lvl = 1) {
  const def = getTowerDef(defOrId);
  if (!def || def.isGenerator) return 0;
  const idx = Math.max(0, Math.min(MAX_TOWER_LVL - 1, (lvl || 1) - 1));
  return Array.isArray(def.energyCost) ? (def.energyCost[idx] || 0) : 0;
}

export function getGeneratorOutput(lvl = 1) {
  const def = getTowerDef('generator');
  if (!def || !Array.isArray(def.energyOutput)) return 0;
  const idx = Math.max(0, Math.min(MAX_TOWER_LVL - 1, (lvl || 1) - 1));
  return def.energyOutput[idx] || 0;
}

export function getTowerTurnSpeed(defOrId, lvl = 1, branchId = null) {
  const def = getTowerDef(defOrId);
  if (!def || def.omnidirectional || !def.turnSpeed) return 0;
  const base = def.turnSpeed;
  if (lvl <= 1) return base;
  const l2Bonus = def.id === 'pulse' ? 25 : (def.id === 'mortar' ? 12 : 10);
  if (lvl === 2) return base + l2Bonus;
  // Level 3 modest branch-aware bonus (preserves role identity!)
  let l3Bonus = 10;
  if (def.id === 'pulse') l3Bonus = branchId === 'chain' ? 25 : 15;
  else if (def.id === 'mortar') l3Bonus = branchId === 'cluster' ? 13 : 10;
  else if (def.id === 'rail') l3Bonus = branchId === 'precision' ? 15 : 10;
  return base + l2Bonus + l3Bonus;
}

export function getTurnSpeedLabel(turnSpeed, omnidirectional = false) {
  if (omnidirectional || !turnSpeed) return '360° Rundum';
  if (turnSpeed >= 200) return `Schnell (${Math.round(turnSpeed)}°/s)`;
  if (turnSpeed >= 130) return `Mittel (${Math.round(turnSpeed)}°/s)`;
  if (turnSpeed >= 90) return `Träge (${Math.round(turnSpeed)}°/s)`;
  return `Sehr träge (${Math.round(turnSpeed)}°/s)`;
}

export function getUpgradeCost(tw) {
  if (!tw || tw.lvl >= MAX_TOWER_LVL) return null;
  if (tw.def.isGenerator && Array.isArray(tw.def.upgradeCosts)) {
    return tw.def.upgradeCosts[tw.lvl] ?? null;
  }
  return Math.round(tw.def.cost * (0.75 * tw.lvl));
}

export function getNextLevel2Stats(tw) {
  const id = tw.def.id;
  if (tw.def.isGenerator) {
    return {
      dmg: 0,
      range: 0,
      rate: 0,
      slow: 0,
      turnSpeed: 0,
      energyCost: 0,
      energyOutput: getGeneratorOutput(2)
    };
  }
  const dmgMult = id === 'mortar' ? 1.50 : (id === 'pulse' ? 1.48 : (id === 'rail' ? 1.44 : 1.42));
  const rangeAdd = id === 'mortar' ? 0.28 : (id === 'pulse' ? 0.25 : 0.22);
  const rateMult = id === 'pulse' ? 1.15 : (id === 'mortar' ? 1.13 : 1.10);
  const nextSlow = id === 'frost' ? Math.min(0.46, (tw.slow || 0.36) + 0.06) : 0;
  return {
    dmg: tw.dmg * dmgMult,
    range: tw.range + rangeAdd,
    rate: tw.rate * rateMult,
    slow: nextSlow,
    turnSpeed: getTowerTurnSpeed(tw.def, 2),
    energyCost: getTowerEnergyCost(tw.def, 2),
    energyOutput: 0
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
    slow: tw.def.id === 'frost' ? Math.min(0.56, (tw.slow || 0.42) + (branch.slowAdd || 0)) : 0,
    turnSpeed: getTowerTurnSpeed(tw.def, 3, branch.id),
    energyCost: getTowerEnergyCost(tw.def, 3),
    energyOutput: 0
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
    if (w >= 9 && i % 9 === 8) {
      kind = 'armored';
    } else if (w >= 8 && i % 8 === 6) {
      kind = 'stealth';
    } else if (w >= 7 && i % 7 === 5) {
      kind = 'flying';
    } else if (w >= 6 && i % 6 === 5) {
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

    if (kind === 'flying') {
      list.push({
        kind: 'flying', hp: baseHp * 0.88, shield: 0, speed: 2.05 * spdMult,
        reward: 14 + goldBonus, slowResist: 0.20, frostImmune: false,
        flying: true, stealth: false, armor: 0,
        delay: baseSpacing * 0.90
      });
    } else if (kind === 'stealth') {
      list.push({
        kind: 'stealth', hp: baseHp * 0.95, shield: 0, speed: 2.08 * spdMult,
        reward: 16 + goldBonus, slowResist: 0.15, frostImmune: false,
        flying: false, stealth: true, armor: 0,
        delay: baseSpacing * 0.95
      });
    } else if (kind === 'armored') {
      list.push({
        kind: 'armored', hp: baseHp * 2.15, shield: 0, speed: 0.92 * spdMult,
        reward: 20 + goldBonus, slowResist: 0.40, frostImmune: false,
        flying: false, stealth: false, armor: 0.68,
        delay: Math.max(0.45, baseSpacing * 1.35)
      });
    } else if (kind === 'swarm') {
      list.push({
        kind: 'swarm', hp: baseHp * 0.35, shield: 0, speed: 2.38 * spdMult,
        reward: 4 + Math.min(4, Math.floor(w * 0.25)), slowResist: 0, frostImmune: false,
        flying: false, stealth: false, armor: 0,
        delay: Math.max(0.15, 0.21 - lateSurge * 0.005)
      });
    } else if (kind === 'thermo') {
      list.push({
        kind: 'thermo', hp: baseHp * 1.0, shield: 0, speed: 2.18 * spdMult,
        reward: 12 + goldBonus, slowResist: 1, frostImmune: true,
        flying: false, stealth: false, armor: 0,
        delay: baseSpacing * 0.88
      });
    } else if (kind === 'splitter') {
      list.push({
        kind: 'splitter', hp: baseHp * 1.48, shield: 0, speed: 1.18 * spdMult,
        reward: 14 + goldBonus, slowResist: 0.15, frostImmune: false,
        flying: false, stealth: false, armor: 0,
        delay: baseSpacing * 1.15
      });
    } else if (kind === 'shield') {
      const sh = baseHp * (0.9 + Math.min(0.45, lateSurge * 0.04));
      list.push({
        kind: 'shield', hp: baseHp * 1.28, shield: sh, speed: 1.08 * spdMult,
        reward: 16 + goldBonus, slowResist: 0.25, frostImmune: false,
        flying: false, stealth: false, armor: 0,
        delay: baseSpacing * 1.25
      });
    } else if (kind === 'tank') {
      list.push({
        kind: 'tank', hp: baseHp * 2.28, shield: 0, speed: 0.94 * spdMult,
        reward: 14 + goldBonus, slowResist: w >= 5 ? 0.35 : 0.15, frostImmune: false,
        flying: false, stealth: false, armor: 0,
        delay: Math.max(0.42, baseSpacing * 1.3)
      });
    } else if (kind === 'fast') {
      list.push({
        kind: 'fast', hp: baseHp * 0.68, shield: 0, speed: 2.25 * spdMult,
        reward: 9 + Math.min(5, Math.floor(w * 0.35)), slowResist: 0, frostImmune: false,
        flying: false, stealth: false, armor: 0,
        delay: baseSpacing * 0.76
      });
    } else {
      list.push({
        kind: 'normal', hp: baseHp, shield: 0, speed: 1.42 * spdMult,
        reward: 9 + Math.min(5, Math.floor(w * 0.35)), slowResist: 0, frostImmune: false,
        flying: false, stealth: false, armor: 0,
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
        flying: false,
        stealth: false,
        armor: 0,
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

  const order = ['boss', 'armored', 'stealth', 'flying', 'shield', 'splitter', 'thermo', 'tank', 'swarm', 'fast', 'normal'];
  const groups = order
    .filter(k => counts[k] > 0)
    .map(k => ({
      kind: k,
      count: counts[k],
      icon: ENEMY_META[k].icon,
      label: ENEMY_META[k].label
    }));

  let tip = 'Puls-Türme an Kurven sichern eine günstige Grunddeckung & Ziel-Lock für Railguns.';
  if (w === 20) {
    tip = 'Endboss (3 Phasen)! Schildbrecher + Ziel-Lock-Railgun + Bastion-Strahl & Overdrive bereithalten.';
  } else if (w === 10) {
    tip = 'Mittelboss! Schildbrecher & EMP gegen Aegis-Wall, Frost + Mörser (Kältebruch) gegen Eskorten.';
  } else if (counts.boss > 0) {
    tip = 'Boss-Welle! Ziel-Lock (Puls + Railgun) & Bastion-Strahl liefern maximalen Boss-Schaden.';
  } else if (w === 9) {
    tip = '🦾 Titan-Panzer (68 % Rüstung)! Railgun, Schildbrecher-Puls oder Bastion-Strahl durchschlagen sie.';
  } else if (w === 8) {
    tip = '👻 Phantom-Späher sind getarnt! Frost-Prisma, Puls Stufe 2/3 oder EMP-Stoß decken sie auf.';
  } else if (w === 7) {
    tip = '✈️ Luft-Drohnen überfliegen Mörser! Puls-Türme (+25 % Anti-Air) & Railguns holen sie runter.';
  } else if (w === 6) {
    tip = '🛡️ Aegis-Schilde fangen Railguns ab – Puls (Schildbrecher), Mörser & EMP kontern.';
  } else if (w === 5 || counts.splitter >= 3) {
    tip = '🧬 Hydra-Spalter platzen in Drohnen – Frost + Mörser (Kältebruch +45 %) oder Kettenblitz stellen!';
  } else if (w === 4) {
    tip = '🔥 Thermo-Sprinter sind Frost-immun – Puls, Mörser oder Kryo-Aura halten sie auf!';
  } else if (w === 3) {
    tip = '⚡ Schneller Schwarm – kombiniere Frost + Mörser für +45 % Kältebruch-Kombo!';
  } else if (w === 2) {
    tip = '🟣 Abfangjäger – Frost-Prisma an einer Kurve schafft Zeit & aktiviert Kältebruch.';
  } else if (counts.armored > 0 && counts.stealth > 0) {
    tip = 'Gemischte Spezialwelle: Frost/Puls L2+ enttarnt Phantome, Railgun/Brecher knackt Titan-Panzer!';
  } else if (w > 20) {
    tip = 'Endlos-Eskalation! Nutze Synergien (Kältebruch/Ziel-Lock), EMP, Minen & Bastion-Strahl.';
  }

  return {
    wave: w,
    total: queue.length,
    counts,
    groups,
    isBoss: !!counts.boss,
    bossName: bossProfile ? bossProfile.name : null,
    bossRole: bossProfile ? bossProfile.role : null,
    hasSpecials: !!(counts.flying || counts.stealth || counts.armored),
    tip
  };
}
