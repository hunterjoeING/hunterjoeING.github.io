// English dictionary for Bastion TD – 3D Tower Defense (games/tower/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const TOWER_NAME_MAP = {
    'Puls-Turm': 'Pulse Turret',
    'Frost-Prisma': 'Frost Prism',
    'Plasma-Mörser': 'Plasma Mortar',
    'Railgun': 'Railgun',
    'Generator': 'Generator'
  };

  const TURN_MAP = {
    '360° Rundum': '360° Omni',
    'Schnell': 'Fast',
    'Mittel': 'Medium',
    'Träge': 'Slow',
    'Sehr träge': 'Very Slow'
  };

  const SYNERGY_MAP = {
    'Kältebruch': 'Shatter',
    'Ziel-Lock': 'Target Lock',
    'Hitzeschock': 'Thermal Shock',
    'KÄLTEBRUCH': 'SHATTER',
    'ZIEL-LOCK': 'TARGET LOCK',
    'HITZESCHOCK': 'THERMAL SHOCK'
  };

  const BRANCH_MAP = {
    'Kettenblitz': 'Chain Lightning',
    'Schildbrecher': 'Shieldbreaker',
    'Tiefen-Wurzel': 'Deep Freeze',
    'Kryo-Aura': 'Cryo Aura',
    'Streu-Salve': 'Cluster Salvo',
    'Napalm-Brand': 'Napalm Burn',
    'Durchschlag': 'Piercing Shot',
    'Präzision': 'Precision'
  };

  const CARD_NAME_MAP = {
    'Optik-Netz': 'Optics Grid',
    'Zins-Tresor': 'Interest Vault',
    'Minen-Depot': 'Mine Depot',
    'Kombo-Katalysator': 'Combo Catalyst',
    'Kondensator-Kern': 'Capacitor Core',
    'Bastion-Verstärkung': 'Bastion Reinforce'
  };

  const CARD_SHORT_MAP = {
    '+10% Reichweite': '+10% Range',
    '10% Zins (Cap 65)': '10% Interest (Cap 65)',
    '-25% EMP/Mine CD': '-25% EMP/Mine CD',
    '+20% Kombo-Bonus': '+20% Combo Bonus',
    '-25% OD/Strahl CD': '-25% OD/Beam CD',
    '+5❤️ · +12% vs Panzer': '+5❤️ · +12% vs Armor'
  };

  const BOSS_NAME_MAP = {
    'Bastion-Zerstörer Ω': 'Bastion Destroyer Ω',
    'Aegis-Kolloss': 'Aegis Colossus',
    'Hydra-Dreadnought': 'Hydra Dreadnought',
    'Dreadnought Mk.I': 'Dreadnought Mk.I'
  };

  const PHASE_MAP = {
    'Phase I · Belagerung': 'Phase I · Siege',
    'Phase II · Aegis & Eskorte': 'Phase II · Aegis & Escort',
    'Phase III · Letzter Sturm': 'Phase III · Final Assault',
    'Phase I · Schildwall': 'Phase I · Shield Wall',
    'Phase II · Überladung & Eskorte': 'Phase II · Overcharge & Escort',
    'Phase I · Vormarsch': 'Phase I · Advance',
    'Phase II · Hydra-Ausstoß': 'Phase II · Hydra Deploy',
    'Phase I · Vorstoß': 'Phase I · Vanguard',
    'Phase II · Notfall-Schild': 'Phase II · Emergency Shield',
    'Phase I · Titan-Marsch': 'Phase I · Titan March',
    'Phase II · Schild-Schub': 'Phase II · Shield Surge',
    'Phase III · Überlast': 'Phase III · Overload'
  };

  const WAVE_TIPS = {
    'Puls-Türme an Kurven sichern eine günstige Grunddeckung & Ziel-Lock für Railguns.':
      'Pulse Turrets on corners give affordable coverage & Target Lock for Railguns.',
    'Endboss (3 Phasen)! Schildbrecher + Ziel-Lock-Railgun + Bastion-Strahl & Overdrive bereithalten.':
      'Final Boss (3 phases)! Keep Shieldbreaker + Target-Lock Railgun + Bastion Beam & Overdrive ready.',
    'Mittelboss! Schildbrecher & EMP gegen Aegis-Wall, Frost + Mörser (Kältebruch) gegen Eskorten.':
      'Mid-Boss! Use Shieldbreaker & EMP against the Aegis Wall, and Frost + Mortar (Shatter) for escorts.',
    'Boss-Welle! Ziel-Lock (Puls + Railgun) & Bastion-Strahl liefern maximalen Boss-Schaden.':
      'Boss wave! Target Lock (Pulse + Railgun) & Bastion Beam deal maximum boss damage.',
    '🦾 Titan-Panzer (68 % Rüstung)! Railgun, Schildbrecher-Puls oder Bastion-Strahl durchschlagen sie.':
      '🦾 Titan Tanks (68% armor)! Railgun, Shieldbreaker Pulse, or Bastion Beam pierce them.',
    '👻 Phantom-Späher sind getarnt! Frost-Prisma, Puls Stufe 2/3 oder EMP-Stoß decken sie auf.':
      '👻 Phantom Scouts are cloaked! Frost Prism, Lv. 2/3 Pulse, or EMP Blast reveals them.',
    '✈️ Luft-Drohnen überfliegen Mörser! Puls-Türme (+25 % Anti-Air) & Railguns holen sie runter.':
      '✈️ Air Drones fly over Mortars! Pulse Turrets (+25% Anti-Air) & Railguns shoot them down.',
    '🛡️ Aegis-Schilde fangen Railguns ab – Puls (Schildbrecher), Mörser & EMP kontern.':
      '🛡️ Aegis shields block Railguns – counter with Pulse (Shieldbreaker), Mortar & EMP.',
    '🧬 Hydra-Spalter platzen in Drohnen – Frost + Mörser (Kältebruch +45 %) oder Kettenblitz stellen!':
      '🧬 Hydra Splitters burst into drones – deploy Frost + Mortar (Shatter +45%) or Chain Lightning!',
    '🔥 Thermo-Sprinter sind Frost-immun – Puls, Mörser oder Kryo-Aura halten sie auf!':
      '🔥 Thermo Sprinters are frost-immune – Pulse, Mortar, or Cryo Aura stop them!',
    '⚡ Schneller Schwarm – kombiniere Frost + Mörser für +45 % Kältebruch-Kombo!':
      '⚡ Fast swarm – combine Frost + Mortar for the +45% Shatter combo!',
    '🟣 Abfangjäger – Frost-Prisma an einer Kurve schafft Zeit & aktiviert Kältebruch.':
      '🟣 Interceptors – a Frost Prism on a corner buys time & triggers Shatter.',
    'Gemischte Spezialwelle: Frost/Puls L2+ enttarnt Phantome, Railgun/Brecher knackt Titan-Panzer!':
      'Mixed special wave: Frost/Lv. 2+ Pulse reveals Phantoms, Railgun/Shieldbreaker cracks Titan Tanks!',
    'Endlos-Eskalation! Nutze Synergien (Kältebruch/Ziel-Lock), EMP, Minen & Bastion-Strahl.':
      'Endless escalation! Leverage synergies (Shatter/Target Lock), EMP, Mines & Bastion Beam.'
  };

  function translateTurn(str) {
    if (!str) return str;
    if (TURN_MAP[str]) return TURN_MAP[str];
    return str.replace(/^(Schnell|Mittel|Träge|Sehr träge) \((\d+°\/s)\)$/, (_, t, deg) => `${TURN_MAP[t] || t} (${deg})`);
  }

  function translateTip(tip) {
    return WAVE_TIPS[tip] || tip;
  }

  const exact = {
    // Topbar & HUD
    'Ton AN/AUS': 'Sound ON/OFF',
    '💰 Gold:': '💰 Gold:',
    '⚡ Energie:': '⚡ Power:',
    '📈 Zins:': '📈 Interest:',
    '❤️ Leben:': '❤️ Lives:',
    '🌊 Welle:': '🌊 Wave:',
    '⭐ Punkte:': '⭐ Score:',
    'Energieverbrauch / Kapazität – Generatoren liefern +10/+20/+34 ⚡': 'Power usage / capacity – Generators supply +10/+20/+34 ⚡',
    'Wellen-Zins auf ungenutztes Gold (gedeckelt)': 'Wave interest on unspent gold (capped)',
    'Karte wählen': 'Select map',
    'Spielmodus wählen': 'Select game mode',
    'Spielgeschwindigkeit umschalten (1x / 2x / 3x)': 'Toggle game speed (1x / 2x / 3x)',
    'Nächste Welle automatisch sofort nach Wellenende starten': 'Automatically start the next wave right after wave clear',
    'Nord-Tor schließen, um alle Gegner in den längeren Süd-Canyon umzuleiten': 'Close the North Gate to reroute all enemies through the longer South Canyon',
    'Spielfeld-Status': 'Board status',
    'Grafik-Einstellungen': 'Graphics settings',
    '3D-Kamera-Steuerung': '3D camera controls',
    'Heranzoomen': 'Zoom in',
    'Herauszoomen': 'Zoom out',
    'Kamerawinkel wechseln': 'Switch camera angle',
    'Kamera zurücksetzen': 'Reset camera',

    // Maps & Modes
    '🗺️ Cyber-Serpentinen': '🗺️ Cyber Serpentines',
    '❄️ Doppel-Schleife': '❄️ Double Loop',
    '🌋 Spiral-Bastion': '🌋 Spiral Bastion',
    '🚧 Zwillings-Tor (Gabelung)': '🚧 Twin Gate (Fork)',
    'Cyber-Serpentinen': 'Cyber Serpentines',
    'Zitadellen-Hochplateau': 'Citadel High Plateau',
    'Doppel-Schleife': 'Double Loop',
    'Arktis-Außenposten': 'Arctic Outpost',
    'Spiral-Bastion': 'Spiral Bastion',
    'Basalt-Gießerei': 'Basalt Foundry',
    'Zwillings-Tor': 'Twin Gate',
    'Gabelung & Energietor': 'Fork & Energy Gate',
    '🏆 Kampagne (20 W)': '🏆 Campaign (20 W)',
    '♾️ Endlos': '♾️ Endless',
    'Kampagne': 'Campaign',
    'Endlos': 'Endless',
    '🔁 Auto AN': '🔁 Auto ON',
    '🔁 Auto': '🔁 Auto',
    '🔄 Neu': '🔄 Reset',
    '🏆 Kampagne geschafft': '🏆 Campaign Complete',

    // Graphics Settings Panel
    'Grafik & Leistung': 'Graphics & Performance',
    'Qualitätsstufe': 'Quality preset',
    'Niedrig': 'Low',
    'Mittel': 'Medium',
    'Hoch': 'High',
    'Schatten': 'Shadows',
    'Bloom / Nachbearbeitung': 'Bloom / Post-processing',
    'Kontaktschatten (AO)': 'Contact shadows (AO)',
    'Bildrate': 'Frame rate',

    // Camera Hint & Game Over / Victory Overlay
    'Klick/Tap: Bauen · Ziehen: Schwenken · Rechtsklick/Pinch: Drehen & Zoom': 'Click/Tap: Build · Drag: Pan · Right-click/Pinch: Rotate & Zoom',
    'Basis gefallen!': 'Base Fallen!',
    'Basis überrannt!': 'Base Overrun!',
    'Neuer Bastion-Rekord!': 'New Bastion Record!',
    'Bastion gerettet – Kampagnensieg!': 'Bastion Saved – Campaign Victory!',
    '♾️ Endlos weiterspielen (Welle 21+)': '♾️ Continue Endless (Wave 21+)',
    '🔄 Neue Verteidigung starten': '🔄 Start New Defense',
    'Wellen': 'Waves',
    'Welle': 'Wave',
    'Zeit': 'Time',
    'Punkte': 'Score',
    'Best (Kampagne)': 'Best (Campaign)',
    'Beste Welle (Kampagne)': 'Best Wave (Campaign)',
    'Beste Welle (Endlos)': 'Best Wave (Endless)',

    // Active Tactical Abilities
    'Aktive Taktik-Fähigkeiten': 'Active Tactical Abilities',
    '⚡ Overdrive': '⚡ Overdrive',
    '+65% Tempo · Bereit': '+65% Speed · Ready',
    'Alle Türme 4,5 Sek. lang auf +65 % Feuerrate & +20 % Schaden überladen!': 'Overcharge all towers for 4.5s with +65% fire rate & +20% damage!',
    '🌀 EMP-Stoß': '🌀 EMP Blast',
    'Stun + Enttarnen': 'Stun + Reveal',
    'Lähmt Gegner 1,6 Sek., reißt 35 % Energieschilde auf und enttarnt alle Phantome!': 'Stuns enemies for 1.6s, strips 35% of energy shields, and reveals all Phantoms!',
    '💣 Plasma-Mine': '💣 Plasma Mine',
    'Auf Pfad (0/3)': 'On path (0/3)',
    'Pfadfeld wählen (ESC)': 'Pick path tile (ESC)',
    'Platziere eine Plasma-Mine auf einem Pfadfeld (max. 3 aktiv, ignoriert Panzerung)': 'Place a Plasma Mine on a path tile (max 3 active, ignores armor)',
    '☀️ Bastion-Strahl': '☀️ Bastion Beam',
    'Wartet auf Ziel': 'Awaiting target',
    'Bricht Rüstung · Bereit': 'Armor-piercing · Ready',
    'Feuert einen schweren Bastion-Strahl auf Boss, Titan-Panzer oder vorderstes Ziel (ignoriert Panzerung)': 'Fires a heavy Bastion Beam at Boss, Titan Tank, or front-most enemy (ignores armor)',

    // Wave Preview, Shop, Inspector
    'Aktive Taktik-Karten': 'Active Tactical Cards',
    'Wellen-Vorschau': 'Wave Preview',
    '🏆 Kampagne abgeschlossen (20/20)': '🏆 Campaign Complete (20/20)',
    'Alle Kampagnen-Wellen geschafft! Wechsle in den Endlos-Modus für Welle 21+.': 'All campaign waves cleared! Switch to Endless mode for Wave 21+.',
    '🛠️ Türme bauen (Feld anklicken)': '🛠️ Build Towers (click a tile)',
    '🛠️ Neuen Turm / Generator wählen': '🛠️ Choose New Tower / Generator',
    '🛠️ Bauen (Feld anklicken)': '🛠️ Build (click a tile)',
    '💣 Plasma-Mine: Pfadfeld anklicken': '💣 Plasma Mine: Click path tile',
    'Wähle einen Turm und klicke/tippe auf ein freies Gitterfeld neben dem Pfad — oder wähle einen gebauten Turm für': 'Select a tower and click/tap an empty grid tile beside the path — or select an existing tower for',
    'Upgrade / Pfadwahl / Verkauf': 'Upgrade / Specialization / Sell',
    'Klicke oder tippe auf ein freies': 'Click or tap an empty',
    'Pfadfeld': 'path tile',
    '. Die Mine detoniert bei Bodengegnern und durchschlägt Rüstung!': '. The mine detonates on ground enemies and pierces armor!',
    '✕ Minen-Modus beenden': '✕ Exit Mine Mode',
    '✕ Abbrechen': '✕ Cancel',
    'Zurück in den Bau-Modus': 'Return to build mode',
    'Zielpriorität': 'Target priority',
    '🎯 Erste': '🎯 First',
    '💪 Stärkste': '💪 Strongest',
    '🏃 Schnellste': '🏃 Fastest',
    '★ Max-Stufe': '★ Max Level',
    '★ Fusions-Reaktor (Max)': '★ Fusion Reactor (Max)',
    'Produktion:': 'Output:',
    '· Upgrades:': '· Upgrades:',
    '· Netz:': '· Grid:',
    'Schaden:': 'Damage:',
    '· Reichw.:': '· Range:',
    '· Drehung:': '· Rotation:',
    'Drehung:': 'Rotation:',
    '· Energie:': '· Power:',
    '· ⚡ Energie:': '· ⚡ Power:',
    '⟳ Drehung:': '⟳ Rotation:',
    'Liefert': 'Supplies',
    'Stufen: +10 / +20 / +34 ⚡': 'Levels: +10 / +20 / +34 ⚡',

    // Towers & Turn Speeds
    '🔵 Puls-Turm': '🔵 Pulse Turret',
    '❄️ Frost-Prisma': '❄️ Frost Prism',
    '💥 Plasma-Mörser': '💥 Plasma Mortar',
    '⚡ Railgun': '⚡ Railgun',
    '🔋 Generator': '🔋 Generator',
    'Puls-Turm': 'Pulse Turret',
    'Frost-Prisma': 'Frost Prism',
    'Plasma-Mörser': 'Plasma Mortar',
    'Anti-Air · schnell drehend · markiert für Railgun': 'Anti-Air · fast tracking · marks for Railgun',
    '360° Slow · enttarnt · Mörser-Kombo': '360° Slow · reveals stealth · Mortar combo',
    'Nur Boden · träges Geschütz · +45% auf Gefrorene': 'Ground only · slow turret · +45% vs Frozen',
    'Panzerbrecher & Air · sehr träge · +40% auf Markierte': 'Armor-piercing & Air · very slow · +40% vs Marked',
    'Liefert +10 / +20 / +34 ⚡ · belegt Bauplatz': 'Supplies +10 / +20 / +34 ⚡ · uses build slot',
    '360° Rundum': '360° Omni',
    '⟳ 360° Rundum': '⟳ 360° Omni',
    'Schnell': 'Fast',
    'Träge': 'Slow',
    'Sehr träge': 'Very Slow',

    // Level 3 Specializations (TOWER_BRANCHES)
    '⚡ Kettenblitz': '⚡ Chain Lightning',
    'Kettenblitz': 'Chain Lightning',
    'Springt auf 3 Ziele': 'Arcs to 3 targets',
    '· Springt auf 3 Ziele': '· Arcs to 3 targets',
    'Schüsse springen als Blitzbogen auf bis zu 3 nahe Gegner über (auch Luft-Drohnen).': 'Shots arc as lightning bolts to up to 3 nearby enemies (including Air Drones).',

    '🛡️ Schildbrecher': '🛡️ Shieldbreaker',
    'Schildbrecher': 'Shieldbreaker',
    '2,3× Schild · bricht Panzer': '2.3× Shield · breaks armor',
    '· 2,3× Schild · bricht Panzer': '· 2.3× Shield · breaks armor',
    'Zerschmettert Schilde (2,3×), knackt schwere Panzerung und erhöht Folgeschaden um +25 %.': 'Shatters shields (2.3×), cracks heavy armor, and boosts follow-up damage by +25%.',

    '🧊 Tiefen-Wurzel': '🧊 Deep Freeze',
    'Tiefen-Wurzel': 'Deep Freeze',
    'Friert Ziele kurz fest': 'Briefly freezes targets',
    '· Friert Ziele kurz fest': '· Briefly freezes targets',
    'Jeder 2. Impuls friert Gegner kurzzeitig fest (0,85 s), enttarnt Phantome und bremst Bosse.': 'Every 2nd pulse briefly freezes enemies (0.85s), reveals Phantoms, and slows Bosses.',

    '❄️ Kryo-Aura': '❄️ Cryo Aura',
    'Kryo-Aura': 'Cryo Aura',
    'Weite Aura · Enttarnung': 'Wide aura · Stealth reveal',
    '· Weite Aura · Enttarnung': '· Wide aura · Stealth reveal',
    'Großes Kältefeld (+0,70 Reichw.) mit DoT – enttarnt Phantome weitflächig & bremst Thermo.': 'Wide cold field (+0.70 range) with DoT – reveals Phantoms over a wide area & slows Thermo.',

    '🎆 Streu-Salve': '🎆 Cluster Salvo',
    'Streu-Salve': 'Cluster Salvo',
    '3 Zusatz-Bomblets': '3 extra bomblets',
    '· 3 Zusatz-Bomblets': '· 3 extra bomblets',
    'Granaten zerplatzen beim Aufprall in 3 Streubomben (profitiert voll von Kältebruch!).': 'Shells split on impact into 3 cluster bomblets (gets full Shatter bonus!).',

    '🔥 Napalm-Brand': '🔥 Napalm Burn',
    'Napalm-Brand': 'Napalm Burn',
    'Brand-Krater · Puls-Kombo': 'Burn crater · Pulse combo',
    '· Brand-Krater · Puls-Kombo': '· Burn crater · Pulse combo',
    'Brennendes Plasma (3,8 s) löst Hitzeschock (+30 %) für Puls-Türme aus.': 'Burning plasma (3.8s) triggers Thermal Shock (+30%) for Pulse Turrets.',

    '⚡ Durchschlag': '⚡ Piercing Shot',
    'Durchschlag': 'Piercing Shot',
    'Durchbohrt 4 Gegner': 'Pierces 4 enemies',
    '· Durchbohrt 4 Gegner': '· Pierces 4 enemies',
    'Strahl durchschlägt bis zu 4 Boden- oder Luftziele in einer Linie und ignoriert Panzerung.': 'Beam pierces up to 4 ground or air targets in a line and ignores armor.',

    '🎯 Präzision': '🎯 Precision',
    'Präzision': 'Precision',
    '+1,05 Reichw. · 2,15× Crit': '+1.05 Range · 2.15× Crit',
    '· +1,05 Reichw. · 2,15× Crit': '· +1.05 Range · 2.15× Crit',
    'Extremreichweite mit 2,15× Crit, garantiertem Boss-/Panzer-Crit & 40 % Schild-Durchbruch.': 'Extreme range with 2.15× crit, guaranteed Boss/Armor crit & 40% shield bypass.',

    // Synergies & Threat Counter Panel
    'Turm-Synergien': 'Tower Synergies',
    'Gegner-Konter': 'Enemy Counters',
    '⚡ Turm-Synergien (automatisch)': '⚡ Tower Synergies (automatic)',
    'Kältebruch:': 'Shatter:',
    'Frost + Mörser': 'Frost + Mortar',
    'Ziel-Lock:': 'Target Lock:',
    'Puls + Railgun': 'Pulse + Railgun',
    'Hitzeschock:': 'Thermal Shock:',
    'Mörser-Brand + Puls': 'Mortar Burn + Pulse',
    '✈️ Luft (W7+):': '✈️ Air (W7+):',
    'Mörser trifft nicht → Puls & Rail': 'Mortar misses → Pulse & Rail',
    '👻 Phantom (W8+):': '👻 Phantom (W8+):',
    'Getarnt → Frost, Puls L2+ & EMP': 'Cloaked → Frost, Lv. 2+ Pulse & EMP',
    '🦾 Titan (W9+):': '🦾 Titan (W9+):',
    '68 % Panzer → Rail, Brecher & Strahl': '68% Armor → Rail, Shieldbreaker & Beam',
    '🛡️ Aegis (W6+):': '🛡️ Aegis (W6+):',
    'Schild → Schildbrecher & EMP': 'Shield → Shieldbreaker & EMP',
    '🔥 Thermo (W4+):': '🔥 Thermo (W4+):',
    'Frost-immun (außer Aura!)': 'Frost-immune (except Aura!)',
    '⚡ Schwarm (W3+):': '⚡ Swarm (W3+):',
    'Kältebruch & Kettenblitz': 'Shatter & Chain Lightning',

    // Tactical Bonus Cards
    '🃏 Taktik-Bonus': '🃏 Tactical Bonus',
    '🃏 Aktiv:': '🃏 Active:',
    'Wähle 1 dauerhafte Verstärkung für diese Partie:': 'Choose 1 permanent boost for this run:',
    'Wähle 1 dauerhafte Verstärkung für diese Partie (einmalig):': 'Choose 1 permanent boost for this run (one-time):',
    'Auswählen': 'Select',
    'Überspringen': 'Skip',
    'Optik-Netz': 'Optics Grid',
    'Alle Türme erhalten dauerhaft +10 % Reichweite.': 'All towers permanently gain +10% range.',
    '+10% Reichweite': '+10% Range',
    '· +10% Reichweite': '· +10% Range',
    'Zins-Tresor': 'Interest Vault',
    'Zinsrate steigt von 6 % auf 10 % (Cap 65 💰/Welle) + sofort +35 💰.': 'Interest rate rises from 6% to 10% (Cap 65 💰/wave) + instant +35 💰.',
    '10% Zins (Cap 65)': '10% Interest (Cap 65)',
    '· 10% Zins (Cap 65)': '· 10% Interest (Cap 65)',
    'Minen-Depot': 'Mine Depot',
    'EMP & Plasma-Mine laden 25 % schneller auf + sofort +30 💰.': 'EMP & Plasma Mine recharge 25% faster + instant +30 💰.',
    '-25% EMP/Mine CD': '-25% EMP/Mine CD',
    '· -25% EMP/Mine CD': '· -25% EMP/Mine CD',
    'Kombo-Katalysator': 'Combo Catalyst',
    'Alle Turm-Synergien (Kältebruch, Ziel-Lock, Hitzeschock) +20 % stärker.': 'All tower synergies (Shatter, Target Lock, Thermal Shock) +20% stronger.',
    '+20% Kombo-Bonus': '+20% Combo Bonus',
    '· +20% Kombo-Bonus': '· +20% Combo Bonus',
    'Kondensator-Kern': 'Capacitor Core',
    'Overdrive & Bastion-Strahl laden 25 % schneller auf.': 'Overdrive & Bastion Beam recharge 25% faster.',
    '-25% OD/Strahl CD': '-25% OD/Beam CD',
    '· -25% OD/Strahl CD': '· -25% OD/Beam CD',
    'Bastion-Verstärkung': 'Bastion Reinforce',
    '+5 ❤️ Leben (max. 25) & +12 % Schaden gegen Bosse und Gepanzerte.': '+5 ❤️ Lives (max 25) & +12% damage vs Bosses and Armored enemies.',
    '+5❤️ · +12% vs Panzer': '+5❤️ · +12% vs Armor',
    '· +5❤️ · +12% vs Panzer': '· +5❤️ · +12% vs Armor',

    // Enemy Types & Bosses
    'Aufklärer': 'Scout',
    'Abfangjäger': 'Interceptor',
    'Schwarm': 'Swarm',
    'Panzer': 'Tank',
    'Thermo': 'Thermo',
    'Spalter': 'Splitter',
    'Aegis': 'Aegis',
    'Luft-Drohne': 'Air Drone',
    'Phantom': 'Phantom',
    'Titan-Panzer': 'Titan Tank',
    'Dreadnought Boss': 'Dreadnought Boss',
    'Bastion-Zerstörer Ω': 'Bastion Destroyer Ω',
    '👑 ENDBOSS · BASTION-ZERSTÖRER Ω': '👑 FINAL BOSS · BASTION DESTROYER Ω',
    '3 Phasen: Aegis-Schild → Escort-Ausstoß → Letzter Sturm!': '3 Phases: Aegis Shield → Escort Deploy → Final Assault!',
    'Aegis-Kolloss': 'Aegis Colossus',
    '⚠️ MITTELBOSS · AEGIS-KOLLOSS': '⚠️ MID-BOSS · AEGIS COLOSSUS',
    '2 Phasen: Bei 50% HP lädt er den Schild & ruft Abfangjäger!': '2 Phases: At 50% HP it recharges its shield & calls Interceptors!',
    'Hydra-Dreadnought': 'Hydra Dreadnought',
    '💀 BOSS · HYDRA-DREADNOUGHT': '💀 BOSS · HYDRA DREADNOUGHT',
    '2 Phasen: Wirft bei 50% HP Spalter-Kapseln ab!': '2 Phases: Launches Splitter pods at 50% HP!',
    'Dreadnought Mk.I': 'Dreadnought Mk.I',
    '💀 BOSS · DREADNOUGHT MK.I': '💀 BOSS · DREADNOUGHT MK.I',
    '2 Phasen: Aktiviert bei 50% HP Notfall-Schild & Tempo-Schub!': '2 Phases: Activates emergency shield & speed burst at 50% HP!',
    '3 Phasen mit Schild-Überladung, Eskorten & Enrage!': '3 Phases with shield overcharge, escorts & enrage!',
    'Boss im Anmarsch!': 'Boss incoming!',
    'Energieschild aufgeladen & Eskorten gestartet!': 'Energy shield recharged & escorts deployed!',
    'Kritische Überlast – erhöhtes Tempo zur Bastion!': 'Critical overload – increased speed toward the Bastion!',

    // Boss Phases
    ...PHASE_MAP,

    // Wave Banners (special intro waves)
    '🦾 Welle 9 · Titan-Panzer!': '🦾 Wave 9 · Titan Tanks!',
    '68 % Rüstung – Railgun, Schildbrecher & Bastion-Strahl knacken sie!': '68% Armor – Railgun, Shieldbreaker & Bastion Beam crack them!',
    '👻 Welle 8 · Phantom-Späher!': '👻 Wave 8 · Phantom Scouts!',
    'Getarnt! Frost-Prisma, Puls Stufe 2/3 oder EMP decken sie auf!': 'Cloaked! Frost Prism, Lv. 2/3 Pulse, or EMP reveals them!',
    '✈️ Welle 7 · Luft-Drohnen!': '✈️ Wave 7 · Air Drones!',
    'Fliegen über Mörser hinweg – Puls (+25 % Anti-Air) & Railgun kontern!': 'Fly right over Mortars – counter with Pulse (+25% Anti-Air) & Railgun!',
    '🛡️ Welle 6 · Aegis-Kreuzer!': '🛡️ Wave 6 · Aegis Cruisers!',
    'Energieschilde brechen Railguns – Puls (Schildbrecher), Mörser & EMP kontern!': 'Energy shields deflect Railguns – counter with Pulse (Shieldbreaker), Mortar & EMP!',
    '🔥 Welle 4 · Thermo-Sprinter!': '🔥 Wave 4 · Thermo Sprinters!',
    'Frost-immun – Puls, Mörser oder Kryo-Aura halten sie auf!': 'Frost-immune – Pulse, Mortar, or Cryo Aura stop them!',
    '⚡ Welle 3 · Drohnen-Schwarm!': '⚡ Wave 3 · Drone Swarm!',
    'Frost + Mörser löst Kältebruch (+45 %) gegen Schwärme aus!': 'Frost + Mortar triggers Shatter (+45%) against swarms!',
    '🟣 Welle 2 · Abfangjäger!': '🟣 Wave 2 · Interceptors!',
    'Schnelle Einheiten testen deine Kurven-Abdeckung!': 'Fast units test your corner coverage!',

    // Feedback Toasts & Status Messages
    '🗺️ Zwillings-Tor: Tippe auf das Nord-Tor oder den Tor-Button, um Gegner in den Süd-Canyon umzuleiten!': '🗺️ Twin Gate: Tap the North Gate or Gate button to reroute enemies into the South Canyon!',
    '💣 Minen-Modus aktiv: Klicke/tippe auf ein Pfadfeld zum Platzieren!': '💣 Mine Mode active: Click/tap a path tile to place!',
    'Auf dem Gegner-Pfad kann kein Turm stehen.': 'Cannot place a tower on the enemy path.',
    '🔓 Nord-Tor geöffnet – Gegner teilen sich wieder auf beide Spuren.': '🔓 North Gate opened – enemies split across both lanes again.',
    '🔓 Energie-Sperre abgelaufen: Nord-Tor wieder offen!': '🔓 Energy barrier expired: North Gate is open again!',
    '⚡ Overdrive aktiv (+65% Feuerrate & +20% Schaden)!': '⚡ Overdrive active (+65% fire rate & +20% damage)!',
    'Plasma-Minen müssen auf ein freies Pfadfeld gesetzt werden!': 'Plasma Mines must be placed on an empty path tile!',
    '💣 Plasma-Mine auf dem Pfad platziert!': '💣 Plasma Mine placed on the path!',
    '☀️ Bastion-Strahl braucht mindestens ein Ziel auf dem Feld!': '☀️ Bastion Beam needs at least one target on the field!',
    '♾️ Endlos-Modus gestartet – zeig wie weit deine Bastion hält!': '♾️ Endless mode started – see how long your Bastion holds!',
    '⬆ Stufe 2/3 erreicht – Pfadwahl auf Stufe 3 frei!': '⬆ Reached Level 2/3 – Specialization unlocked at Level 3!',
    '⬆ Stufe 2/3 erreicht (deckt jetzt Tarnung auf!) – Pfadwahl auf Stufe 3 frei!': '⬆ Reached Level 2/3 (now reveals stealth!) – Specialization unlocked at Level 3!',

    // Canvas Floating Texts (td-sim.js -> td-effects.js fillText)
    '👁️ ENTDECKT!': '👁️ REVEALED!',
    '🔓 TOR OFFEN': '🔓 GATE OPEN',
    '⚡ OVERDRIVE!': '⚡ OVERDRIVE!',
    '🌀 EMP-STOSS!': '🌀 EMP BLAST!',
    '💣 MINE SCHARF': '💣 MINE ARMED',
    '💥 MINEN-TREFFER!': '💥 MINE HIT!',
    '☀️ BASTION-STRAHL!': '☀️ BASTION BEAM!',
    '🔥 LETZTER STURM!': '🔥 FINAL ASSAULT!',
    '🦾 PANZER!': '🦾 ARMORED!',
    '💥 SCHILD ZERFETZT!': '💥 SHIELD SHATTERED!',
    'SCHILD WEG!': 'SHIELD DOWN!',
    'IMMUN!': 'IMMUNE!',
    'TAUEN!': 'THAWED!'
  };

  // Add all wave tips both bare and with '💡 ' prefix
  for (const [de, en] of Object.entries(WAVE_TIPS)) {
    exact[de] = en;
    exact['💡 ' + de] = '💡 ' + en;
  }

  window.ArcadeI18n.registerDict('tower', {
    title: 'Bastion TD – 3D Tower Defense',
    description: 'Tactical 3D tower defense in your browser: 4 battlegrounds, 3 tower synergies, air, stealth & armored enemies, 4 active abilities, wave interest, tactical cards & a 20-wave campaign.',
    exact,
    patterns: [
      // Wave & Action Buttons
      [/^▶ Welle (\d+) starten$/, '▶ Start Wave $1'],
      [/^👑 Finale Welle (\d+)\/(\d+)$/, '👑 Final Wave $1/$2'],
      [/^🌊 Welle (\d+) läuft\.\.\.$/, '🌊 Wave $1 in progress...'],
      [/^⚡ W(\d+) vorziehen \(\+(\d+)💰\)$/, '⚡ Call W$1 early (+$2💰)'],
      [/^🚧 Nord-Tor zu \((\d+)💰\)$/, '🚧 Close North Gate ($1💰)'],
      [/^🔒 Nord-Tor zu \((\d+)W\) · Öffnen$/, '🔒 North Gate Closed ($1W) · Open'],

      // Ability Sub-labels
      [/^Aktiv · ([\d.]+)s$/, 'Active · $1s'],
      [/^Lädt · (\d+)s$/, 'Cooldown · $1s'],
      [/^Lädt · (\d+)s \((\d+)\/(\d+)\)$/, 'Cooldown · $1s ($2/$3)'],
      [/^Max aktiv \((\d+)\/(\d+)\)$/, 'Max active ($1/$2)'],
      [/^Auf Pfad \((\d+)\/(\d+)\)$/, 'On path ($1/$2)'],

      // Wave Preview Header & Banner
      [/^🔭 Vorschau W(\d+)$/, '🔭 Preview W$1'],
      [
        /^🔭 Vorschau W(\d+) \((\d+)×\)(?: · (👑 ENDBOSS|⚠️ MITTELBOSS|💀 BOSS))?$/,
        (_, w, cnt, tag) => {
          const tMap = { '👑 ENDBOSS': ' · 👑 FINAL BOSS', '⚠️ MITTELBOSS': ' · ⚠️ MID-BOSS', '💀 BOSS': ' · 💀 BOSS' };
          return `🔭 Preview W${w} (${cnt}×)${tag ? (tMap[tag] || '') : ''}`;
        }
      ],
      [/^🌊 Welle (\d+)( \/ \d+)?$/, '🌊 Wave $1$2'],
      [/^💀 Welle (\d+) · BOSS!$/, '💀 Wave $1 · BOSS!'],
      [/^(\d+) Einheiten · (.+)$/, (_, n, tip) => `${n} units · ${translateTip(tip)}`],
      [/^Omega-Titan W(\d+)$/, 'Omega Titan W$1'],
      [/^💀 ENDLOS-BOSS · OMEGA-TITAN W(\d+)$/, '💀 ENDLESS BOSS · OMEGA TITAN W$1'],
      [
        /^(Bastion-Zerstörer Ω|Aegis-Kolloss|Hydra-Dreadnought|Dreadnought Mk\.I|Omega-Titan W\d+) · (.+)$/,
        (_, boss, phase) => `${BOSS_NAME_MAP[boss] || boss.replace('Omega-Titan', 'Omega Titan')} · ${PHASE_MAP[phase] || phase}`
      ],

      // Synergy Pill & Bonus Card Modal
      [
        /^(.+?) (Kältebruch|Ziel-Lock|Hitzeschock) \+(\d+)% · (\d+)×$/,
        (_, ic, name, pct, cnt) => `${ic} ${SYNERGY_MAP[name] || name} +${pct}% · ${cnt}×`
      ],
      [/^🃏 Taktik-Bonus · Welle (\d+) gemeistert!$/, '🃏 Tactical Bonus · Wave $1 cleared!'],
      [
        /^🃏 Taktik-Karte aktiv: (.+?) (Optik-Netz|Zins-Tresor|Minen-Depot|Kombo-Katalysator|Kondensator-Kern|Bastion-Verstärkung) \((.+)\)!$/,
        (_, ic, name, sh) => `🃏 Tactical card active: ${ic} ${CARD_NAME_MAP[name] || name} (${CARD_SHORT_MAP[sh] || sh})!`
      ],

      // Shop & Inspector Tooltips & Headers
      [/^⟳ (Schnell|Mittel|Träge|Sehr träge) \((\d+°\/s)\)$/, (_, t, deg) => `⟳ ${TURN_MAP[t] || t} (${deg})`],
      [
        /^(Schnell|Mittel|Träge|Sehr träge) \((\d+°\/s)\)( → \d+°\/s)?$/,
        (_, t, deg, nxt) => `${TURN_MAP[t] || t} (${deg})${nxt || ''}`
      ],
      [
        /^Generator: \+(\d+) ⚡ \(Stufe 2: \+20 ⚡, Stufe 3: \+34 ⚡\) · Belegt denselben Bauplatz wie Geschütztürme$/,
        'Generator: +$1 ⚡ (Lv. 2: +20 ⚡, Lv. 3: +34 ⚡) · Uses the same build tile as turrets'
      ],
      [
        /^(Puls-Turm|Frost-Prisma|Plasma-Mörser|Railgun): Schaden (\d+) · Reichweite ([\d.]+) · Drehung (.+) · Energie (\d+) ⚡$/,
        (_, name, dmg, rng, turn, en) => `${TOWER_NAME_MAP[name] || name}: Damage ${dmg} · Range ${rng} · Rotation ${translateTurn(turn)} · Power ${en} ⚡`
      ],
      [/^💣 Plasma-Mine platzieren \((\d+)\/(\d+)\)$/, '💣 Place Plasma Mine ($1/$2)'],
      [
        /^📍 Bauplatz \((\d+), (\d+)\): (.+?) (Puls-Turm|Frost-Prisma|Plasma-Mörser|Railgun|Generator)$/,
        (_, c, r, ic, name) => `📍 Build Site (${c}, ${r}): ${ic} ${TOWER_NAME_MAP[name] || name}`
      ],
      [
        /^Bau-Modus: (.+?) (Puls-Turm|Frost-Prisma|Plasma-Mörser|Railgun|Generator)$/,
        (_, ic, name) => `Build Mode: ${ic} ${TOWER_NAME_MAP[name] || name}`
      ],
      [
        /^(.+?) (Puls-Turm|Frost-Prisma|Plasma-Mörser|Railgun|Generator) \(Stufe (\d+)\/(\d+)\)$/,
        (_, ic, name, lvl, max) => `${ic} ${TOWER_NAME_MAP[name] || name} (Lv. ${lvl}/${max})`
      ],
      [/^⚡ Zu wenig Energie \(\+(\d+) ⚡ nötig\)$/, '⚡ Not enough power (+$1 ⚡ needed)'],
      [/^✅ Hier bauen \((\d+)💰\)$/, '✅ Build Here ($1💰)'],
      [/^\(bis \+34 ⚡ auf Stufe 3\) für (\d+) Gold\. Belegt einen Bauplatz – ideal für Rand- oder Nischenfelder!$/, '(up to +34 ⚡ at Lv. 3) for $1 Gold. Uses a build tile – ideal for edge or corner tiles!'],
      [/^· Klicke auf ein freies Gitterfeld zum Bauen \((\d+)💰\)\.$/, '· Click an empty grid tile to build ($1💰).'],
      [/^⬆ Stufe (\d+) \(\+(\d+) ⚡ · (\d+)💰\)$/, '⬆ Level $1 (+$2 ⚡ · $3💰)'],
      [/^⬆ Stufe 2 \((\d+)💰 · \+(\d+) ⚡\)$/, '⬆ Level 2 ($1💰 · +$2 ⚡)'],
      [/^⚡ \+(\d+) ⚡ nötig \((\d+)💰\)$/, '⚡ +$1 ⚡ needed ($2💰)'],
      [
        /^🔀 Spezialisierung wählen \(Stufe 3 · (\d+)💰 · \+(\d+) ⚡( · ⚠️ Energiemangel)?\):$/,
        (_, cost, en, lack) => `🔀 Choose Specialization (Lv. 3 · ${cost}💰 · +${en} ⚡${lack ? ' · ⚠️ Low Power' : ''}):`
      ],
      [/^Generator für \+(\d+) Gold verkaufen$/, 'Sell generator for +$1 Gold'],
      [/^Verkauf blockiert: (\d+) ⚡ werden noch von aktiven Türmen benötigt$/, 'Sale blocked: $1 ⚡ still required by active towers'],
      [/^🔒 Verkauf gesperrt \((\d+) ⚡ in Nutzung\)$/, '🔒 Sale locked ($1 ⚡ in use)'],
      [/^💸 Verkaufen \(\+(\d+)\)$/, '💸 Sell (+$1)'],
      [/^(→ [+\d.,]+(?: ?⚡|%)?\s*)· Reichw\.:$/, '$1· Range:'],
      [/^(→ [+\d.,]+(?: ?⚡|%)?\s*)· Netz:$/, '$1· Grid:'],

      // HUD Tooltips
      [
        /^Energie: (\d+) von (\d+) ⚡ belegt \((\d+) ⚡ frei\) – Generatoren liefern \+10\/\+20\/\+34 ⚡$/,
        'Power: $1 of $2 ⚡ used ($3 ⚡ free) – Generators supply +10/+20/+34 ⚡'
      ],
      [
        /^Wellen-Zins: (\d+) % auf ungenutztes Gold nach Wellenende \(Deckel: max\. (\d+)💰\/Welle\)$/,
        'Wave interest: $1% on unspent gold after wave clear (Cap: max $2💰/wave)'
      ],

      // Victory / Game Over Stats
      [/^Alle (\d+) Wellen besiegt! \(\+(\d+) Lebens-Bonus\)$/, 'All $1 waves defeated! (+$2 life bonus)'],
      [
        /^(Kampagne|Endlos) beendet in Welle (\d+)\.$/,
        (_, m, w) => `${m === 'Endlos' ? 'Endless' : 'Campaign'} ended on Wave ${w}.`
      ],
      [
        /^(\d+) Pkt \((Kampagne|Endlos) W(\d+)\)$/,
        (_, s, m, w) => `${s} pts (${m === 'Endlos' ? 'Endless' : 'Campaign'} W${w})`
      ],

      // Dynamic Simulation Feedback Toasts
      [/^⏳ Plasma-Mine lädt noch \((\d+)s\)!$/, '⏳ Plasma Mine recharging ($1s)!'],
      [/^💣 Maximal (\d+) Plasma-Minen gleichzeitig aktiv!$/, '💣 Max $1 Plasma Mines active at once!'],
      [/^Maximal (\d+) Plasma-Minen gleichzeitig aktiv!$/, 'Max $1 Plasma Mines active at once!'],
      [
        /^Nicht genug Gold für (Puls-Turm|Frost-Prisma|Plasma-Mörser|Railgun|Generator|Turm) \((\d+)\/(\d+)💰\)!$/,
        (_, name, have, need) => `Not enough gold for ${TOWER_NAME_MAP[name] || 'Tower'} (${have}/${need}💰)!`
      ],
      [/^Vorschau: Nochmal tippen oder "Hier bauen" \((\d+)💰\)$/, 'Preview: Tap again or press "Build Here" ($1💰)'],
      [/^Nicht genug Gold für Energietor \((\d+)\/(\d+)💰\)!$/, 'Not enough gold for Energy Gate ($1/$2💰)!'],
      [/^Nicht genug Gold für Upgrade \((\d+)\/(\d+)💰\)!$/, 'Not enough gold for upgrade ($1/$2💰)!'],
      [/^🚧 Nord-Tor versiegelt \((\d+) Wellen\) – Gegner weichen in den Süd-Canyon aus!$/, '🚧 North Gate sealed ($1 waves) – enemies rerouted to South Canyon!'],
      [/^⚡ Energiemangel \((\d+)\/(\d+) ⚡, benötigt \+(\d+) ⚡\) – baue oder verbessere einen Generator!$/, '⚡ Insufficient power ($1/$2 ⚡, needs +$3 ⚡) – build or upgrade a Generator!'],
      [/^⚡ Energiemangel für Upgrade \((\d+)\/(\d+) ⚡, benötigt \+(\d+) ⚡\) – Generator bauen\/upgraden!$/, '⚡ Insufficient power for upgrade ($1/$2 ⚡, needs +$3 ⚡) – build/upgrade a Generator!'],
      [/^🔋 Generator gebaut \(\+(\d+) ⚡ Kapazität\)!$/, '🔋 Generator built (+$1 ⚡ capacity)!'],
      [/^★ Fusions-Generator Stufe 3\/3: liefert jetzt \+(\d+) ⚡!$/, '★ Fusion Generator Lv. 3/3: now supplies +$1 ⚡!'],
      [/^⬆ Generator Stufe 2\/3: liefert jetzt \+(\d+) ⚡!$/, '⬆ Generator Lv. 2/3: now supplies +$1 ⚡!'],
      [
        /^★ Spezialisierung gewählt: (.+?) (Kettenblitz|Schildbrecher|Tiefen-Wurzel|Kryo-Aura|Streu-Salve|Napalm-Brand|Durchschlag|Präzision)!$/,
        (_, ic, br) => `★ Specialization chosen: ${ic} ${BRANCH_MAP[br] || br}!`
      ],
      [/^⚡ Verkauf blockiert: (\d+) ⚡ werden noch von aktiven Türmen benötigt!$/, '⚡ Sale blocked: $1 ⚡ still needed by active towers!'],
      [/^💸 (Generator|Turm) verkauft \(\+(\d+)💰\)$/, (_, lbl, ref) => `💸 ${lbl === 'Turm' ? 'Tower' : 'Generator'} sold (+${ref}💰)`],
      [/^🌀 EMP-Stoß: (\d+) Gegner gelähmt, Schilde geschwächt & (\d+) Phantome enttarnt!$/, '🌀 EMP Blast: $1 enemies stunned, shields weakened & $2 Phantoms revealed!'],
      [/^🌀 EMP-Stoß: (\d+) Gegner kurzzeitig gelähmt & Schilde geschwächt!$/, '🌀 EMP Blast: $1 enemies briefly stunned & shields weakened!'],
      [/^☀️ Bastion-Strahl feuert \((\d+) Ziele, bricht Rüstung\)!$/, '☀️ Bastion Beam fires ($1 targets, armor-piercing)!'],
      [/^⚡ Welle vorgezogen! \+(\d+) Gold Bonus!$/, '⚡ Wave called early! +$1 Gold bonus!'],

      // Floating Canvas Texts (if passed through tr)
      [/^🚧 TOR ZU \((\d+)W\)$/, '🚧 GATE CLOSED ($1W)'],
      [/^⚡ \+(\d+)💰 VORZIEH-BONUS$/, '⚡ +$1💰 EARLY BONUS'],
      [/^🧬 SPALTUNG ×(\d+)!$/, '🧬 SPLIT ×$1!'],
      [/^⚡ ×(\d+) DURCHSCHLAG$/, '⚡ ×$1 PIERCE'],
      [/^📈 \+(\d+)💰 ZINS$/, '📈 +$1💰 INTEREST'],
      [
        /^(.+?) (KÄLTEBRUCH|ZIEL-LOCK|HITZESCHOCK) \+(\d+)%$/,
        (_, ic, syn, pct) => `${ic} ${SYNERGY_MAP[syn] || syn} +${pct}%`
      ]
    ]
  });
})();
