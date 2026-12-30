// English dictionary for Canyon Podracer 3D (games/podracer/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const QUALITY_MAP = {
    Niedrig: 'Low',
    Mittel: 'Medium',
    Hoch: 'High'
  };

  const AO_MAP = {
    Aus: 'Off',
    Niedrig: 'Low',
    Mittel: 'Medium',
    Stark: 'Strong'
  };

  const SECTION_MAP = {
    'Offener Canyon': 'Open Canyon',
    'Nadelklamm': 'Needle Gorge',
    'Bogen-Allee': 'Arch Alley',
    'Bernsteinhöhle': 'Amber Cavern',
    'Adlersprung': 'Eagle Leap',
    'Geteilter Tafelberg': 'Split Mesa',
    'Zielgerade': 'Home Straight'
  };

  window.ArcadeI18n.registerDict('podracer', {
    title: 'Canyon Podracer 3D · HunterJoe Arcade',
    description: 'Fast-paced 3D podracer racing game in Three.js: twin turbines, crackling energy arcs, winding desert canyon track, boost pads, stone arches, UnrealBloom & leaderboard.',
    exact: {
      // Topbar & Common UI
      'Änderungen anzeigen': 'View changelog',
      'Ton AN/AUS': 'Sound ON/OFF',
      'Rennstrecke': 'Race track',
      'Rennanzeigen': 'Race telemetry',
      'Rumpfschaden': 'Hull damage',
      'Rennen neu starten': 'Restart race',
      'Grafikeinstellungen': 'Graphics settings',
      'Touch-Boost': 'Touch boost',
      'Boost aktivieren': 'Activate boost',
      'Zieleinlauf': 'Race finish order',
      'Optional: Pilotenname für Bestenliste…': 'Optional: Pilot name for leaderboard…',

      // HUD Labels
      'Tempo': 'Speed',
      'Runde': 'Lap',
      'Position': 'Position',
      'Punkte': 'Score',
      'Combo': 'Combo',
      'Schild': 'Shield',
      'Boost': 'Boost',
      'Neustart': 'Restart',
      'Windschatten': 'Slipstream',

      // Graphics & Settings Panel
      'Grafik & Rennen': 'Graphics & Race',
      'Grafikqualität': 'Graphics quality',
      'Automatisch': 'Auto',
      'Niedrig': 'Low',
      'Mittel': 'Medium',
      'Hoch': 'High',
      'Kontaktschatten': 'Contact shadows',
      'Aus': 'Off',
      'Stark': 'Strong',
      'Sonnenschatten': 'Sun shadows',
      'Ghost der Bestrunde': 'Best-lap ghost',
      'FPS anzeigen': 'Show FPS',

      // Course Sections (pod-course.js)
      'Offener Canyon': 'Open Canyon',
      'Nadelklamm': 'Needle Gorge',
      'Bogen-Allee': 'Arch Alley',
      'Bernsteinhöhle': 'Amber Cavern',
      'Adlersprung': 'Eagle Leap',
      'Geteilter Tafelberg': 'Split Mesa',
      'Zielgerade': 'Home Straight',

      // Start & Results Overlay
      '3 Runden · 3,96 km pro Runde': '3 Laps · 3.96 km per lap',
      'Drei Rivalen stehen am Start. Zieh im Windschatten vorbei und nimm genug Tempo für den Sprung mit.': 'Three rivals line up on the grid. Draft past them in the slipstream and carry enough speed for the jump.',
      '💾 Eintragen': '💾 Save Entry',
      '✅ Gespeichert': '✅ Saved',
      'Lokale Bestenliste': 'Local Leaderboard',
      'Noch keine lokalen Einträge — starte deinen ersten Canyon-Lauf!': 'No local entries yet — start your first canyon run!',
      'Rennen starten': 'Start Race',
      'Nochmal': 'Race Again',
      'Rennergebnis': 'Race Result',
      '~ Hochgerechnete Zielzeit': '~ Estimated finish time',
      'Ausgeschieden': 'DNF',
      'Fahrzeit': 'Drive Time',
      'Gesamtzeit': 'Total Time',
      'Neue Bestrunde': 'New Best Lap',
      'Schnellste Runde': 'Fastest Lap',
      'Top-Speed': 'Top Speed',

      // Controls Hint (fallback text nodes)
      'Steuerung:': 'Controls:',
      'Finger / Maus links & rechts ziehen oder': 'Drag finger / mouse left & right or',
      '(oder Boost-Button links)': '(or Boost button on the left)',

      // Race Toasts (pod-game.js)
      'Start · Offener Canyon': 'Go · Open Canyon',
      'Gabelung voraus · links weit, rechts kurz': 'Fork ahead · wide left, short right',
      'Knapp vorbei!': 'Close call!',
      'Spalte · Zurück am Rand': 'Chasm · Reset to track edge',

      // Track Gantry Canvas Signs (pod-props.js)
      'START / ZIEL': 'START / FINISH',
      'NADELKLAMM': 'NEEDLE GORGE',
      'BERNSTEINHÖHLE': 'AMBER CAVERN',
      '← WEITE SPUR · ABKÜRZUNG →': '← WIDE LINE · SHORTCUT →'
    },
    html: {
      '.pod-controls-hint': '<strong>Controls:</strong> Drag finger / mouse left &amp; right or <code>A</code>/<code>D</code> · <code>←</code>/<code>→</code> · <code>W</code>/<code>Space</code> (or Boost button on the left)'
    },
    patterns: [
      [/^🏁 Im Ziel · P(\d+)$/, '🏁 Finished · P$1'],
      [/^Im Ziel auf P(\d+)$/, 'Finished in P$1'],
      [/^Ausgeschieden in Runde (\d+)$/, 'Retired on Lap $1'],
      [/^Bestrunde · (.+) · P(\d+)$/, 'Best Lap · $1 · P$2'],
      [/^Rundenzeit · (.+) · P(\d+)$/, 'Lap Time · $1 · P$2'],
      [/^Runde (\d+:\d+[.,]\d+)$/, 'Lap $1'],
      [/^Sektor (\d+:\d+[.,]\d+)$/, 'Sector $1'],
      [/^Sprungkante · ab (\d+) km\/h$/, 'Jump crest · $1+ km/h'],
      [/^Überholt · P(\d+) · \+(\d+)$/, 'Overtake · P$1 · +$2'],
      [/^Zurück auf P(\d+)$/, 'Back to P$1'],
      [/^Rumpfschaden (\d+) %$/, 'Hull damage $1%'],
      [
        /^(Offener Canyon|Nadelklamm|Bogen-Allee|Bernsteinhöhle|Adlersprung|Geteilter Tafelberg|Zielgerade) · Spur wählen$/,
        (_, sec) => `${SECTION_MAP[sec] || sec} · Choose lane`
      ],
      [
        /^Aktiv · (Niedrig|Mittel|Hoch) \/ AO (Aus|Niedrig|Mittel|Stark)( \(URL\))? · (\d+) FPS$/,
        (_, q, ao, url, fps) => `Active · ${QUALITY_MAP[q] || q} / AO ${AO_MAP[ao] || ao}${url || ''} · ${fps} FPS`
      ],
      [/^DNF R(\d+) · (.+)$/, 'DNF L$1 · $2'],
      [/^R(\d+) · (\d+) km\/h$/, 'L$1 · $2 km/h'],
      [/^([\d.,]+) Pkt · DNF R(\d+) · (.+)$/, '$1 pts · DNF L$2 · $3'],
      [/^([\d.,]+) Pkt · (P\d+) · (.+)$/, '$1 pts · $2 · $3']
    ]
  });
})();
