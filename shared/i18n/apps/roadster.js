// English dictionary for Hyper-Roadster: Cold-Gas Landing (games/roadster/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  window.ArcadeI18n.registerDict('roadster', {
    title: 'Hyper-Roadster – Cold-Gas Landing',
    description: 'Browser arcade flight game: launch the Hyper-Roadster off the mega ramp into the sky and touch down on the target pad using cold-gas thrusters and gyro controls.',
    exact: {
      // Topbar & HUD
      '🚗💨 Hyper-Roadster: Kaltgas-Landung': '🚗💨 Hyper-Roadster: Cold-Gas Landing',
      'Ton AN/AUS': 'Sound ON/OFF',
      'Mission': 'Mission',
      'Punkte:': 'Score:',
      'Sinken:': 'Descent:',
      'Winkel:': 'Angle:',
      '🛰️ Stabilisator: AN': '🛰️ Stabilizer: ON',
      '⚡ Profi-Modus (Frei)': '⚡ Pro Mode (Manual)',
      '🎮 Bild-Pads: AN': '🎮 Screen Pads: ON',
      '🎮 Bild-Pads: AUS': '🎮 Screen Pads: OFF',
      '🔄 Neu': '🔄 Retry',

      // Mission Names
      'Canyon-Rampe': 'Canyon Ramp',
      'Wolkenkratzer-Sprung': 'Skyscraper Leap',
      'Drohnenschiff (Ozean)': 'Drone Ship (Ocean)',
      'Mondbasis-Sprung': 'Lunar Base Jump',
      'Sturm-Schlucht (Finale)': 'Storm Canyon (Finale)',

      // Start Overlay
      'Kaltgas-Rampe bereit!': 'Cold-Gas Ramp Ready!',
      'Der Roadster rast die Rampe hinauf und hebt ab! Nutze die': 'The Roadster tears up the ramp and launches skyward! Use the',
      'Kaltluftdüsen': 'cold-gas thrusters',
      ', um ihn weich und gerade auf dem grünen Landefeld aufzusetzen.': ', touching down softly and level on the green landing pad.',
      'Steuerung:': 'Controls:',
      'Leertaste / W / ↑': 'Space / W / ↑',
      'oder': 'or',
      'Bild-Pad rechts': 'Right screen pad',
      '= Brems-Schub nach oben': '= Upward retro-thrust',
      'Bild-Pads links': 'Left screen pads',
      '= In der Luft leicht neigen & lenken': '= Tilt & steer gently in mid-air',
      '🚀 Rampe starten!': '🚀 Launch Ramp!',
      'Von Mission 1': 'From Mission 1',

      // On-Screen Touch Pads & Desktop Controls Bar
      'Bildschirm-Steuerung': 'On-screen controls',
      'Links neigen': 'Tilt left',
      'Rechts neigen': 'Tilt right',
      'Kaltluft-Schub': 'Cold-gas thrust',
      'LINKS': 'LEFT',
      'RECHTS': 'RIGHT',
      'SCHUB': 'THRUST',
      '↺ Links': '↺ Left',
      'Rechts ↻': 'Right ↻',
      'Tastatur:': 'Keyboard:',
      'Neigen & Lenken ·': 'Tilt & Steer ·',
      'Leertaste / ↑': 'Space / ↑',
      'Kaltluft-Bodendüsen': 'Cold-gas vertical thrusters',
      '💨 KALT-SCHUB (BREMSEN)': '💨 COLD THRUST (BRAKE)',

      // Landing & Crash Overlays
      'Alle 5 Missionen gemeistert!': 'All 5 Missions Completed!',
      'Sinkgeschwindigkeit:': 'Descent rate:',
      '· Winkel:': '· Angle:',
      '· Rest-Gas:': '· Fuel left:',
      'Gesamt-Highscore:': 'Total High Score:',
      'Bereit für die nächste Rampe:': 'Ready for the next ramp:',
      '🔄 Neue Runde ab Mission 1': '🔄 New Run from Mission 1',
      '🚀 Nächste Mission ▶': '🚀 Next Mission ▶',
      'Bruchlandung!': 'Crash Landing!',
      '🔄 Mission wiederholen': '🔄 Retry Mission',
      'In die Tiefe gestürzt – Zielplattform verfehlt!': 'Plunged into the abyss – missed the landing pad!',
      'Zurück auf der Rampe abgestürzt!': 'Crashed back onto the ramp!',
      'In die Tiefe gestürzt – Zielplattform verfehlt! Tipp: Mit Leertaste/Kalt-Schub frühzeitig vor dem Pad abbremsen!':
        'Plunged into the abyss – missed the landing pad! Tip: Use Space/Cold Thrust early to slow down before the pad!',
      'Zurück auf der Rampe abgestürzt! Tipp: Mit Leertaste/Kalt-Schub frühzeitig vor dem Pad abbremsen!':
        'Crashed back onto the ramp! Tip: Use Space/Cold Thrust early to slow down before the pad!',

      // Canvas HUD Labels (if routed through tr)
      'ASDS // LANDUNG': 'ASDS // LANDING',
      'ZIELZONE': 'LANDING ZONE'
    },
    patterns: [
      [/^Saubere Landung! \(\+(\d+) Pkt\)$/, 'Clean Landing! (+$1 pts)'],
      [/^(\d+) Punkte$/, '$1 points'],
      [/^(\d+) Pkt \(Mission (\d+)\)$/, '$1 pts (Mission $2)'],
      [
        /^Zu hart oder schräg aufgesetzt \(([\d.]+) m\/s, (-?\d+)°\)! Tipp: Mit Leertaste\/Kalt-Schub frühzeitig vor dem Pad abbremsen!$/,
        'Touchdown too hard or angled ($1 m/s, $2°)! Tip: Use Space/Cold Thrust early to slow down before the pad!'
      ],
      [
        /^Zu hart oder schräg aufgesetzt \(([\d.]+) m\/s, (-?\d+)°\)!$/,
        'Touchdown too hard or angled ($1 m/s, $2°)!'
      ],
      [/^ZIEL: (\d+)m voraus ->$/, 'TARGET: $1m ahead ->'],
      [/^ZIEL: (\d+)m zurueck <-$/, 'TARGET: $1m back <-'],
      [/^SPEED: ([\d.]+) m\/s · LAGE OK$/, 'SPEED: $1 m/s · ATTITUDE OK'],
      [/^SPEED: ([\d.]+) m\/s · ABBREMSEN \/ NEIGEN$/, 'SPEED: $1 m/s · BRAKE / LEVEL']
    ]
  });
})();
