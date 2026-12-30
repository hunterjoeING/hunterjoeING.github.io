// English dictionary for HexaPrism (games/hexaprism/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('hexaprism', {
    title: 'HexaPrism · HunterJoe Arcade',
    description: 'Tactical hex merge-3 number puzzle: rotate and place prism pieces on the 19-cell honeycomb board, trigger chain reactions, and ignite the 7★ Supernova.',
    exact: {
      // HUD & Controls
      'Max Kette:': 'Max Chain:',
      'Supernovas:': 'Supernovas:',
      '🔄 Neu': '🔄 New',
      '🔄 Neues Spiel': '🔄 New Game',

      // Dock: Hold / Current / Next
      'Reserve (H)': 'Hold (H)',
      'Reserve tauschen (Taste H)': 'Swap hold slot (Key H)',
      'Tippen': 'Tap',
      'Merken': 'Hold',
      'Tauschen': 'Swap',
      'Genutzt': 'Used',
      'Leer': 'Empty',
      'Aktueller Stein · Ziehen oder Tippen': 'Current Piece · Drag or Tap',
      '↻ Drehen (R)': '↻ Rotate (R)',
      'Nächster': 'Next',
      'Vorschau': 'Preview',

      // Status Toasts & Game Over
      '💥 Kein Platz mehr': '💥 No Space Left',
      'Endstand: 0 Punkte': 'Final Score: 0 pts',
      'Platziere 3 gleiche Zahlen nebeneinander für einen Upgrade-Merge!': 'Place 3 matching numbers side by side for an upgrade merge!',
      '⚠ Aktueller Stein passt nicht – nutze Reserve (H) zum Tauschen!': '⚠ Current piece doesn’t fit — use Hold (H) to swap!',
      'Reserve getauscht!': 'Hold piece swapped!',

      // 10-Second Rule Footer (text nodes split around <b> tags)
      '10-Sekunden-Regel:': '10-Second Rule:',
      'Stein drehen (': 'Rotate piece (',
      'R / Leertaste / Tippen': 'R / Space / Tap',
      ') & aufs Wabenbrett legen (': ') & place on the honeycomb board (',
      'Klick / Drag': 'Click / Drag',
      '). Ab': '). Match',
      '3 gleichen Nachbarn': '3+ identical neighbors',
      'verschmelzen sie zu': 'to merge them into',
      '– Kettenreaktionen multiplizieren deine Punkte,': '— chain reactions multiply your score, and',
      'zündet die Supernova!': 'triggers a Supernova!'
    },
    patterns: [
      [/^\+([\d.,]+) Pkt · Bereit für den nächsten Stein\.$/, '+$1 pts · Ready for the next piece.'],
      [/^✦ SUPERNOVA! \+([\d.,]+) Pkt \(Kette ×(\d+)\)$/, '✦ SUPERNOVA! +$1 pts (Chain ×$2)'],
      [/^🔥 KETTENREAKTION ×(\d+)! \+([\d.,]+) Pkt$/, '🔥 CHAIN REACTION ×$1! +$2 pts'],
      [/^✨ Merge zu (.+) · \+([\d.,]+) Pkt$/, '✨ Merged to $1 · +$2 pts'],
      [/^Endstand: ([\d.,]+) Punkte · Höchste Stufe: (.+) · Max Kette: ×(\d+)$/, 'Final Score: $1 pts · Highest Tier: $2 · Max Chain: ×$3'],
      [/^Endstand: ([\d.,]+) Punkte · Höchste Stufe: (.+)$/, 'Final Score: $1 pts · Highest Tier: $2'],
      [/^Endstand: ([\d.,]+) Punkte$/, 'Final Score: $1 pts'],
      [/^([\d.,]+) Pkt \(Stufe (.+)\)$/, '$1 pts (Tier $2)']
    ]
  });
})();
