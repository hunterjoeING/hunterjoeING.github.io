// English dictionary for 2048 Prism (games/2048/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('2048', {
    title: '2048 Prism · HunterJoe Arcade',
    description: 'Smoothly merge glowing number prisms by swiping or using arrow keys to reach 2048 and beyond — playable in classic 4×4 or expanded 5×5 mode.',
    exact: {
      // Controls & Modes
      '4×4 Klassik': '4×4 Classic',
      '5×5 Mega': '5×5 Mega',
      '↺ Zurück': '↺ Undo',
      '🔄 Neu': '🔄 New',
      '🔄 Neues Spiel': '🔄 New Game',
      'Weiterspielen': 'Keep Playing',

      // Overlays & Status
      '🎉 2048 erreicht!': '🎉 2048 Reached!',
      'Starker Run! Du kannst weiterspielen oder neu starten.': 'Great run! You can keep playing or start a new game.',
      'Du kannst endlos weiterspielen oder eine neue Runde starten.': 'You can keep playing endlessly or start a new round.',
      '💥 Keine Züge mehr': '💥 No Moves Left',

      // Hints & Directional Pad ARIA Labels
      'Wischen (Handy) oder Pfeiltasten / WASD nutzen, um Prismen zu verschmelzen.': 'Swipe (mobile) or use Arrow keys / WASD to merge prisms.',
      'Richtungstasten': 'Directional buttons',
      'Hoch': 'Up',
      'Links': 'Left',
      'Runter': 'Down',
      'Rechts': 'Right'
    },
    patterns: [
      [/^Endstand: ([\d.,]+) Punkte · Höchstes Prisma: (\d+)$/, 'Final Score: $1 pts · Highest Prism: $2'],
      [/^Fantastisch – 2048 auf dem letzten Zug! Endstand: ([\d.,]+) Punkte\.$/, 'Fantastic — 2048 on the final move! Final Score: $1 pts.'],
      [/^([\d.,]+) Pkt \((.+)\)$/, '$1 pts ($2)']
    ]
  });
})();
