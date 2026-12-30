// English dictionary for 2048 Prism Expert (games/2048-expert/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('2048-expert', {
    title: '2048 Prism Expert · HunterJoe Arcade',
    description: 'The uncompromising tactical edition of 2048 Prism: fixed Obsidian cores, cyclic Frost anchors with Icebreaker bonuses, combo chains, tile preview & zero undo.',
    exact: {
      // Modes & Top Controls
      'Obsidian (1 Kern)': 'Obsidian (1 Core)',
      'Shatter (2 Kerne)': 'Shatter (2 Cores)',
      'Shatter (2 Kerne · ×1.3)': 'Shatter (2 Cores · ×1.3)',
      'Kein Undo': 'No Undo',
      '🔄 Neu': '🔄 New',
      '🔄 Neues Spiel': '🔄 New Game',
      'Weiterspielen': 'Keep Playing',

      // HUD & Tactical Indicators
      'Nächste:': 'Next:',
      '❄ Frost-Impuls': '❄ Frost Pulse',
      'NÄCHSTER ZUG!': 'NEXT MOVE!',
      'Obsidian-Blocker': 'Obsidian Blocker',

      // Overlays
      '🏆 2048 Expert bezwungen!': '🏆 2048 Expert Conquered!',
      'Meisterhafte Taktik! Du kannst im Endlos-Modus weiterspielen oder neu starten.': 'Masterful tactics! You can keep playing in endless mode or restart.',
      '💥 Keine Züge mehr': '💥 No Moves Left',

      // Toasts & Mode Banners
      'Taktik-Tipp: Schiebe gleiche Kacheln in eingefrorene Prismen für +25 % Eisbrecher-Bonus!': 'Tactical tip: Slide matching tiles into frozen prisms for a +25% Icebreaker bonus!',
      'Shatter-Modus: 2 Obsidian-Kerne · Frost alle 6 Züge · ×1.3 Punkte!': 'Shatter Mode: 2 Obsidian Cores · Frost every 6 moves · ×1.3 score!',
      'Obsidian-Modus: 1 fester Kern · Frost alle 8 Züge · kein Undo!': 'Obsidian Mode: 1 fixed core · Frost every 8 moves · no undo!',

      // Legend / Mechanic Cards
      'Obsidian-Kern': 'Obsidian Core',
      'Fester Blocker bricht Corner-Taktik': 'Fixed blocker disrupts corner strategies',
      'Frost-Anker': 'Frost Anchor',
      'Friert 2 Züge · Zerschlagen = +25 %': 'Freezes for 2 moves · Shatter = +25%',
      'Combo-Kette': 'Combo Chain',
      'Merges in Folge bis ×2.0 Punkte': 'Consecutive merges up to ×2.0 score',

      // Directional Pad ARIA Labels
      'Richtungstasten': 'Directional buttons',
      'Hoch': 'Up',
      'Links': 'Left',
      'Runter': 'Down',
      'Rechts': 'Right'
    },
    patterns: [
      [/^in (\d+) Zügen$/, 'in $1 moves'],
      [/^❄ Eisbrecher! \+([\d.,]+) Pkt \(inkl\. \+25 % Bonus\)$/, '❄ Icebreaker! +$1 pts (incl. +25% bonus)'],
      [/^🔥 Combo ×([\d.]+) · \+([\d.,]+) Pkt$/, '🔥 Combo ×$1 · +$2 pts'],
      [/^❄ Frost-Impuls! Kachel (\d+) für 2 Züge eingefroren\.$/, '❄ Frost Pulse! Tile $1 frozen for 2 moves.'],
      [/^Stark! ([\d.,]+) Punkte im Obsidian \(1 Kern\)\. Weiterspielen für den Highscore\?$/, 'Awesome! $1 pts in Obsidian (1 Core). Keep playing for a high score?'],
      [/^Stark! ([\d.,]+) Punkte im Shatter \(2 Kerne\)\. Weiterspielen für den Highscore\?$/, 'Awesome! $1 pts in Shatter (2 Cores). Keep playing for a high score?'],
      [/^Endstand: ([\d.,]+) Punkte · Höchstes Prisma: (\d+) · Züge: (\d+)$/, 'Final Score: $1 pts · Highest Prism: $2 · Moves: $3'],
      [/^([\d.,]+) Pkt \(2048 Expert\)$/, '$1 pts (2048 Expert)'],
      [/^([\d.,]+) Pkt \(([^·]+) · 2K\)$/, '$1 pts ($2 · 2C)'],
      [/^([\d.,]+) Pkt \(([^·]+) · 1K\)$/, '$1 pts ($2 · 1C)']
    ]
  });
})();
