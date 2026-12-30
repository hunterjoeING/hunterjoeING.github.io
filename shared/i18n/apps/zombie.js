// English dictionary for Zombie Horde: Gate Runner 3D (games/zombie/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('zombie', {
    title: 'Zombie Horde: Gate Runner 3D',
    description: 'Fast-paced 3D browser action game: dodge zombie hordes on the perspective bridge, upgrade your squad through energy gates (+troops, spread shot, fire rate) and blast barrels.',
    exact: {
      // Topbar & HUD
      'Ton AN/AUS': 'Sound ON/OFF',
      'Kamerawinkel wechseln': 'Switch camera angle',
      '👥 Trupp:': '👥 Squad:',
      '🌊 Welle:': '🌊 Wave:',
      '⚡ Kadenz:': '⚡ Fire Rate:',
      '🔥 Waffe:': '🔥 Weapon:',
      '🛡️ Schild:': '🛡️ Shield:',
      '⭐ Punkte:': '⭐ Score:',
      '📐 Kamera': '📐 Camera',
      '🔄 Neustart': '🔄 Restart',

      // Weapon Labels (HUD)
      'Karabiner': 'Carbine',
      '3× Streu': '3× Spread',
      '5× Streu': '5× Spread',
      'Explosiv': 'Explosive',
      'Mega-Expl': 'Mega-Expl',

      // Start Overlay & Footer Hint
      'Dein Trupp schießt automatisch nach vorn! Steuere': 'Your squad fires forward automatically! Steer',
      'links & rechts': 'left & right',
      'über die 3D-Brücke, lade schießbare Energietore mit Dauerfeuer hoch und weiche gepanzerten': 'across the 3D bridge, shoot upgradeable energy gates to charge them up, and dodge armored',
      '🔒-Fallen': '🔒 traps',
      '& schnellen Flanken-Horden aus!': '& fast flanking hordes!',
      'Steuerung:': 'Controls:',
      'Finger / Maus direkt ziehen': 'Drag directly with finger / mouse',
      'oder': 'or',
      '🔥 Welle starten!': '🔥 Start Wave!',
      'Steuerung: Maus / Finger nach links & rechts ziehen oder Tasten': 'Controls: Drag mouse / finger left & right or use keys',
      '· Nur Tore ohne 🔒 lassen sich hochschießen!': '· Only gates without 🔒 can be shot to upgrade!',

      // Game Over Overlay
      'Neuer Zombie-Rekord!': 'New Zombie Record!',
      'Überrannt!': 'Overrun!',
      '🔄 Nochmal kämpfen!': '🔄 Fight Again!',
      'Trupp durch rotes Tor auf 0 gefallen!': 'Squad wiped out by a red gate!',
      'Die Zombie-Horde hat deinen Trupp überrannt!': 'The zombie horde overran your squad!',
      'Welle:': 'Wave:',
      '· Erledigte Zombies:': '· Zombies Eliminated:',
      '· Punkte:': '· Score:',

      // Gate Labels & Floating Canvas Messages (zb-game.js -> zb-scene.js / zb-effects.js)
      '⚡ +25% Kadenz': '⚡ +25% Fire Rate',
      '🔥 Streuschuss': '🔥 Spread Shot',
      '⚡ Rail-Durchschlag': '⚡ Rail Pierce',
      '🚀 Explosiv-Plasma': '🚀 Explosive Plasma',
      '💥 +30% Schaden': '💥 +30% Damage',
      '🛡️ +1 EMP-Schild': '🛡️ +1 EMP Shield',
      '🔒 -20% Kadenz': '🔒 -20% Fire Rate',
      '🔒 ÷2 Trupp!': '🔒 ÷2 Squad!',
      '⚡ Feuerrate!': '⚡ Fire Rate!',
      '⚠️ -20% Kadenz!': '⚠️ -20% Fire Rate!',
      '🔥 3× Streuschuss!': '🔥 3× Spread Shot!',
      '🔥 5× Mega-Streu!': '🔥 5× Mega Spread!',
      '⚡ Rail-Durchschlag!': '⚡ Rail Pierce!',
      '⚡ 2× Rail-Laser!': '⚡ 2× Rail Laser!',
      '🚀 Explosiv-Plasma!': '🚀 Explosive Plasma!',
      '🚀 Mega-Explosiv!': '🚀 Mega Explosive!',
      '💥 Stärkere Munition!': '💥 Stronger Ammo!',
      '🛡️ EMP-Schild bereit!': '🛡️ EMP Shield Ready!',
      '🛡️ EMP-SCHILD!': '🛡️ EMP SHIELD!'
    },
    patterns: [
      // Combined Weapon HUD Strings (e.g. '3× Streu + Rail + Explosiv')
      [/\b([35])× Streu\b/g, '$1× Spread'],
      [/\bExplosiv\b/g, 'Explosive'],

      // Score / Wave Patterns
      [/^(\d+) Pkt \(Welle (\d+)\)$/, '$1 pts (Wave $2)'],

      // Floating Canvas Messages (if routed through tr)
      [/^⚠️ BOSS WELLE (\d+)!$/, '⚠️ BOSS WAVE $1!'],
      [/^🌊 WELLE (\d+)!$/, '🌊 WAVE $1!'],
      [/^🏆 BOSS BESIEGT \+(\d+)$/, '🏆 BOSS DEFEATED +$1'],
      [/^([+-]?\d+) Schützen$/, '$1 Troopers'],
      [/^\+(\d+) Trupp \(×(\d+)\)!$/, '+$1 Squad (×$2)!'],
      [/^÷2 \(-(\d+) Schützen\)!$/, '÷2 (-$1 Troopers)!'],
      [/^-(\d+) Trupp!$/, '-$1 Squad!']
    ]
  });
})();
