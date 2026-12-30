// English dictionary for Minesweeper 3D Prompt Version (games/minesweeper-3d-prompt-test/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('minesweeper-3d-prompt-test', {
    title: 'Minesweeper 3D Prompt Version',
    description: 'Independently built 3D cube Minesweeper in the browser: freely rotate the cube with the mouse, smoothly expand layers with the scroll wheel, and clear mines in 3D.',
    exact: {
      // Header & Badges
      'Minesweeper 3d prompt Version': 'Minesweeper 3D Prompt Version',
      '📄 Nachweis-PDF': '📄 Verification PDF',
      'Unabhängigkeits-Nachweis als PDF öffnen': 'Open independence verification PDF',

      // HUD Counters & Tooltips
      '💣 Minen:': '💣 Mines:',
      'Verbleibende Minen': 'Remaining mines',
      '🧊 Offen:': '🧊 Left:',
      'Verbleibende sichere Felder': 'Remaining safe cells',
      '⏱️ Zeit:': '⏱️ Time:',
      'Spielzeit': 'Elapsed time',

      // Size Selector
      'Würfelgröße wählen': 'Select cube size',
      '3×3×3 Würfel (5 Minen)': '3×3×3 Cube (5 Mines)',
      '4×4×4 Würfel (10 Minen)': '4×4×4 Cube (10 Mines)',
      '5×5×5 Würfel (20 Minen)': '5×5×5 Cube (20 Mines)',

      // Mode & Action Buttons
      '🚩 Flaggen-Modus: AUS': '🚩 Flag Mode: OFF',
      '🚩 Flaggen-Modus: AN': '🚩 Flag Mode: ON',
      'Umschalten zwischen Aufdecken und Flagge setzen': 'Toggle between revealing cells and placing flags',
      '👁️‍🗨️ Verbergen: AUS': '👁️‍🗨️ Hide: OFF',
      '👁️‍🗨️ Verbergen: AN': '👁️‍🗨️ Hide: ON',
      'Blöcke einzeln ausblenden / wiederherstellen (Taste H · oder Alt+Klick)': 'Hide / restore individual blocks (Key H · or Alt+Click)',
      '🔄 Neues Spiel': '🔄 New Game',
      '💬 Wünsche': '💬 Feedback',
      'Verbesserungswunsch oder Bug melden': 'Submit feedback or report a bug',
      'Zum Dunkel-Modus wechseln': 'Switch to dark mode',
      'Zum Hell-Modus wechseln': 'Switch to light mode',

      // Hide-Blocks Floating Bar
      'Blöcke ausblenden & wiederherstellen': 'Hide & restore blocks',
      '0 verborgen': '0 hidden',
      '1 verborgen': '1 hidden',
      '↩ Zurück': '↩ Undo',
      'Letzten ausgeblendeten Block zurückholen (U / Strg+Z)': 'Restore last hidden block (U / Ctrl+Z)',
      '👻 Geister': '👻 Ghosts',
      'Ausgeblendete Blöcke als Geister anzeigen & einzeln zurückholen (Taste G)': 'Show hidden blocks as ghosts & restore individually (Key G)',
      '👁 Alle': '👁 All',
      'Alle ausgeblendeten Blöcke sofort wieder einblenden (Shift+H)': 'Immediately restore all hidden blocks (Shift+H)',
      'Verbergen-Modus beenden (Blöcke bleiben unsichtbar)': 'Exit hide mode (blocks stay hidden)',

      // Spread Bar & Controls Footer
      '🔍 Spreizen:': '🔍 Spread:',
      'Kompakt': 'Compact',
      '1 Finger / Maus': '1 Finger / Mouse',
      'Drehen': 'Rotate',
      '2 Finger / Mausrad': '2 Fingers / Wheel',
      'Auseinanderziehen': 'Expand',
      'Tippen / Klick': 'Tap / Click',
      'Aufdecken': 'Reveal',
      'Rechtsklick': 'Right-click',
      'Flagge 🚩': 'Flag 🚩',
      'H / Alt+Klick': 'H / Alt+Click',
      'Verbergen': 'Hide'
    },
    patterns: [
      [/^(\d+) verborgen$/, '$1 hidden'],
      [/^💥 Mine getroffen! 🟢✓ Flagge = Mine \((\d+)\) · 🟠✕ Keine Mine \((\d+)\) · 💣 Übersehen \((\d+)\)$/, '💥 Hit a mine! 🟢✓ Flag = Mine ($1) · 🟠✕ Not a Mine ($2) · 💣 Missed ($3)'],
      [/^🏆 Gelöst! Alle sicheren Felder in (.+) aufgedeckt!$/, '🏆 Solved! All safe cells cleared in $1!'],
      [/^(XYZ: \([^)]+\)) · 👻 Einblenden$/, '$1 · 👻 Show'],
      [/^(XYZ: \([^)]+\)) · 👁️ Verbergen$/, '$1 · 👁️ Hide'],
      [/^(XYZ: \([^)]+\)) · ✅ Mine$/, '$1 · ✅ Mine'],
      [/^(XYZ: \([^)]+\)) · ❌ Keine Mine$/, '$1 · ❌ Not a Mine'],
      [/^(\d+)s · (\d+)³ \((\d+) Minen\)$/, '$1s · $2³ ($3 Mines)']
    ]
  });
})();
