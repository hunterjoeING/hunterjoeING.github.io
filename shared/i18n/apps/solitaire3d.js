// English dictionary for 3D Spider Solitaire (games/solitaire3d/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const SUIT_MAP = {
    Pik: 'Spades',
    Herz: 'Hearts',
    Kreuz: 'Clubs',
    Karo: 'Diamonds'
  };

  window.ArcadeI18n.registerDict('solitaire3d', {
    title: '3D Spider Solitaire (4 Suits) · HunterJoe Arcade',
    description: 'Classic 4-suit 3D Spider Solitaire (104 cards) in Three.js: crisp high-DPI cards, calm dark felt table, dynamic tableau layout, Undo, Hints & 8-slot victory cascade.',
    exact: {
      // Topbar & HUD
      '3D Spider Solitär (4 Farben) · HunterJoe Arcade': '3D Spider Solitaire (4 Suits) · HunterJoe Arcade',
      '🕷️ 3D Spider Solitär · 4 Farben': '🕷️ 3D Spider Solitaire · 4 Suits',
      'Ton AN/AUS': 'Sound ON/OFF',
      'Abgeräumte Sequenzen (K–A)': 'Completed sequences (K–A)',
      '↩️ Zurück': '↩️ Undo',
      'Letzten Zug rückgängig (Strg+Z)': 'Undo last move (Ctrl+Z)',
      '💡 Tipp': '💡 Hint',
      'Sinnvollen Zug anzeigen (H)': 'Show a helpful move (H)',
      '🎯 Hilfe aktivieren': '🎯 Enable Assist',
      '🎯 Hilfe aktiv': '🎯 Assist On',
      'Zielkarten-Hilfe bei langem Drücken': 'Long-press target-pile assist',
      '🃏 Geben': '🃏 Deal',
      '10 Karten aus dem Stock austeilen (D / Leertaste)': 'Deal 10 cards from stock (D / Space)',
      'Kamera-Zoom anpassen (+ / -)': 'Adjust camera zoom (+ / -)',
      'Herauszoomen': 'Zoom out',
      'Heranzoomen': 'Zoom in',
      'Kamerawinkel wechseln': 'Switch camera angle',
      '📐 3D': '📐 3D',
      '📐 Steil': '📐 Top',
      '🎨 Tisch': '🎨 Table',
      'Tisch-Design & Farbe anpassen': 'Customize table finish & color',
      '⛶ Vollbild': '⛶ Fullscreen',
      '✕ Beenden': '✕ Exit',
      'Vollbild ein/aus (F)': 'Toggle fullscreen (F)',
      '⚙️ Spiel': '⚙️ Game',
      'Neues Spiel & Regeln': 'New game & rules',
      '3D Spider Solitär Spieltisch': '3D Spider Solitaire table',

      // Table Theme Popover
      'Tisch-Design & Farben': 'Table Design & Colors',
      '🎨 Tisch-Design': '🎨 Table Design',
      'Oberfläche': 'Surface',
      'Filz': 'Felt',
      'Holz': 'Wood',
      'Leder': 'Leather',
      'Matt': 'Matte',
      'Farbe & Helligkeit': 'Color & Brightness',
      'Eigene Farbe:': 'Custom color:',
      'Eigene Farbe wählen': 'Choose custom color',
      'Helles Poker-Grün': 'Light Poker Green',
      'Klassisches Kasino-Grün': 'Classic Casino Green',
      'Salbei-Grün': 'Sage Green',
      'Helles Naturholz / Eiche': 'Light Natural Wood / Oak',
      'Warmes Sand / Creme': 'Warm Sand / Cream',
      'Helles Steingrau': 'Light Stone Gray',
      'Helles Rauchblau': 'Light Slate Blue',
      'Dunkles Anthrazit': 'Dark Charcoal',

      // Game Menu & Rules Popover
      'Spiel-Menü': 'Game Menu',
      'Partie': 'Game',
      '🃏 Neues Spiel (Zufällig)': '🃏 New Game (Random)',
      '🔁 Gleichen Deal wiederholen': '🔁 Replay Same Deal',
      'Spider Solitär · 4 Farben': 'Spider Solitaire · 4 Suits',
      '2 Decks (104 Karten) auf 10 Spalten.': '2 decks (104 cards) across 10 columns.',
      'Ablegen auf den nächsthöheren Wert (egal welche Farbe).': 'Place on the next higher rank (any suit).',
      'Mehrere Karten nur als lückenlose, gleichfarbige Folge (z. B. ♥9–8–7) verschieben.': 'Move multiple cards together only as an unbroken same-suit run (e.g. ♥9–8–7).',
      'Leere Spalten akzeptieren jede Einzelkarte oder gleichfarbige Folge.': 'Empty columns accept any single card or same-suit run.',
      'Stock gibt 10 Karten aus (nur wenn keine Spalte leer ist).': 'Stock deals 10 cards (only when no column is empty).',
      'Vollständige K–A-Folgen einer Farbe werden automatisch abgeräumt (8× zum Sieg).': 'Complete K–A sequences of one suit are cleared automatically (8× to win).',

      // Victory Modal
      'Spiel gewonnen': 'Game won',
      '🏆 Alle 8 Sequenzen gelöst!': '🏆 All 8 Sequences Completed!',
      '🃏 Neues Spiel': '🃏 New Game',
      '🔁 Gleicher Deal': '🔁 Replay Deal',
      '👀 Wasserfall': '👀 Waterfall',
      'Zeit': 'Time',
      'Züge': 'Moves',
      'Zeitbonus': 'Time Bonus',
      'Gesamt': 'Total',

      // Dynamic Toasts (sol3d-main.js)
      'Stock austeilen nicht möglich: Bitte zuerst alle leeren Spalten belegen.': 'Cannot deal from stock: fill all empty columns first.',
      'Der Nachziehstapel ist bereits aufgebraucht.': 'No cards remaining in the stock pile.',
      'Kein offensichtlicher Zug gefunden – prüfe leere Spalten oder nutze Zurück.': 'No obvious move found – check empty columns or use Undo.',
      'Nur lückenlos absteigende Folgen derselben Farbe können zusammen verschoben werden.': 'Only unbroken descending same-suit runs can be moved together.',
      '🎯 Hilfe aktiv: Langes Drücken auf eine Karte zeigt mögliche Zielstapel.': '🎯 Assist active: Long-press a card to highlight valid target piles.',

      // Suit Names
      'Pik': 'Spades',
      'Herz': 'Hearts',
      'Kreuz': 'Clubs',
      'Karo': 'Diamonds'
    },
    patterns: [
      [
        /^✨ ([♠♥♣♦]) (Pik|Herz|Kreuz|Karo)-Sequenz \(K–A\) abgeräumt! \((\d+)\/8\)$/,
        (_, sym, suit, done) => `✨ ${sym} ${SUIT_MAP[suit] || suit} sequence (K–A) cleared! (${done}/8)`
      ],
      [/^(\d+) Pkt · (\d{2}:\d{2})$/, '$1 pts · $2']
    ]
  });
})();
