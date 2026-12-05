// Zentraler Katalog für das Games-Untermenü (games.html & Hub-Sammelkarte)
(function () {
  'use strict';

  const GAME_CATEGORIES = [
    { id: 'all', label: 'Alle Games' },
    { id: 'logic', label: '3D & Logik' },
    { id: 'action', label: 'Action & Arcade' },
    { id: 'strategy', label: 'Strategie & Karten' }
  ];

  const GAMES = [
    {
      id: 'podracer',
      href: './games/podracer/index.html',
      preview: './shared/game-previews/podracer.webp',
      shortLabel: 'Podracer 3D',
      hubPreview: true,
      cat: 'action',
      catLabel: '3D Action &amp; Racing',
      featured: true,
      cta: 'Canyon starten',
      title: 'Canyon Podracer 3D',
      desc: 'Rasantes 3D-Wüsten-Canyon-Rennen mit Doppelturbinen, knisternden Energie-Blitzen, Steinbögen, Boost-Pads, Felsbrocken, Energie-Pickups &amp; lokalem + globalem Leaderboard.',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.30)'
    },
    {
      id: 'eroadtrip',
      href: './games/e-roadtrip/index.html',
      preview: './shared/game-previews/eroadtrip.webp',
      shortLabel: 'e-Roadtrip',
      hubPreview: true,
      cat: 'strategy',
      catLabel: 'Strategie · Action',
      featured: true,
      cta: 'Roadtrip starten',
      title: 'e-Roadtrip: Pixel Europe',
      desc: 'Plane E-Auto-Langstrecken mit realen Ladekurven, Lade-Abos, Zeitraffer-Autobahn und Top-Down-Stadtverkehr. In Level 3 fährst du auf drei Winterrouten von München nach Sirmione am Gardasee.',
      accent: '#2563eb',
      glow: 'rgba(37, 99, 235, 0.30)'
    },
    {
      id: 'tower',
      href: './games/tower/index.html',
      preview: './shared/game-previews/tower.webp?v=2',
      shortLabel: 'Bastion TD',
      hubPreview: true,
      cat: 'strategy',
      catLabel: 'Strategie &amp; Taktik',
      featured: true,
      cta: 'Spielen',
      title: 'Bastion Tower Defense',
      desc: 'Baue und spezialisiere Puls-, Frost-, Mörser- und Railgun-Türme in 4 Schauplätzen inkl. Pfadgabelung &amp; Energietor – mit 20-Wellen-Kampagne, Phasen-Bossen &amp; Endlosmodus.',
      accent: '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.25)'
    },
    {
      id: 'solitaire3d',
      href: './games/solitaire3d/index.html',
      preview: './shared/game-previews/solitaire3d.webp',
      shortLabel: 'Spider Solitär',
      hubPreview: true,
      cat: 'strategy',
      catLabel: '3D Tabletop · Karten',
      featured: true,
      cta: 'Am Tisch spielen',
      title: '3D Spider Solitär (4 Farben)',
      desc: 'Klassisches 3D Spider Solitär mit 4 Farben (104 Karten) auf ruhigem, kontrastreichem Filztisch: extra scharfe High-DPI-Karten, 10 Spalten, 5×10 Stock, automatisches K–A-Abräumen &amp; 3D-Wasserfall.',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.28)'
    },
    {
      id: 'minesweeper',
      href: './games/minesweeper/index.html',
      preview: './shared/game-previews/minesweeper.webp?v=2',
      shortLabel: 'Minesweeper 3D',
      hubPreview: true,
      cat: 'logic',
      catLabel: '3D &amp; Logik',
      featured: true,
      cta: 'Spielen',
      title: 'Minesweeper 3D – Tech Demo KI-Agent <span class="card-subtitle-note">Danke an Verstand2Go · minesweeper3d.online</span>',
      desc: 'Tech Demo KI-Agent — Danke an Verstand2Go (minesweeper3d.online)! Räumliches Logik-Puzzle in echtem 3D über 13 wählbare Geometrien und Skulpturen — wahlweise klassisch oder mit Solver-Assistenz.',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.28)'
    },
    {
      id: 'zombie',
      href: './games/zombie/index.html',
      preview: './shared/game-previews/zombie.webp?v=2',
      shortLabel: 'Zombie Horde',
      hubPreview: true,
      cat: 'action',
      catLabel: 'Action &amp; Arcade',
      cta: 'Spielen',
      title: 'Zombie Horde: Gate Runner',
      desc: 'Weiche Zombie-Wellen auf der Perspektiv-Brücke aus, schieße Energietore hoch (+Soldaten, +Feuerrate, Streuschuss) und sprenge Fässer.',
      accent: '#4ade80',
      glow: 'rgba(74, 222, 128, 0.24)'
    },
    {
      id: 'minesweeper_3d_prompt_test',
      href: './games/minesweeper-3d-prompt-test/index.html',
      preview: './shared/game-previews/minesweeper-3d-prompt-test.webp',
      shortLabel: 'Cube 3D',
      cat: 'logic',
      catLabel: '3D &amp; Logik',
      featured: true,
      cta: 'Spielen',
      title: 'Minesweeper 3d prompt Version',
      desc: 'Komplett unabhängig entwickeltes 3D-Würfel-Minesweeper: Drehe den Würfel frei mit der Maus und ziehe ihn mit dem Mausrad stufenlos auseinander.',
      accent: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.28)'
    },
    {
      id: 'roadster',
      href: './games/roadster/index.html',
      preview: './shared/game-previews/roadster.webp',
      shortLabel: 'Hyper-Roadster',
      cat: 'action',
      catLabel: 'Action &amp; Arcade',
      cta: 'Spielen',
      title: 'Hyper-Roadster',
      desc: 'Starte über die Mega-Rampe in den Himmel und steuere den Hyper-Roadster mit eiskalten Stickstoff-Düsen und Gyro-Hilfe präzise auf die Landeplattform.',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.26)'
    },
    {
      id: 'p2048',
      href: './games/2048/index.html',
      preview: './shared/game-previews/p2048.webp',
      shortLabel: '2048 Prism',
      hubPreview: false,
      cat: 'logic',
      catLabel: 'Logik &amp; Zahlen',
      cta: 'Spielen',
      title: '2048 Prism',
      desc: 'Kombiniere leuchtende Zahlen-Prismen flüssig per Wischgeste oder Pfeiltasten bis 2048 und darüber hinaus – spielbar im klassischen 4×4- oder erweiterten 5×5-Modus mit Rückgängig.',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.28)'
    },
    {
      id: 'p2048_expert',
      href: './games/2048-expert/index.html',
      preview: './shared/game-previews/p2048-expert.webp',
      shortLabel: '2048 Expert',
      hubPreview: false,
      cat: 'logic',
      catLabel: 'Taktik &amp; Expert',
      featured: true,
      cta: 'Herausforderung starten',
      title: '2048 Prism Expert',
      desc: 'Die harte Taktik-Edition ohne Undo: Feste Obsidian-Kerne brechen die Corner-Strategie auf, Frost-Anker frieren Kacheln ein (+25 % Eisbrecher-Bonus), dazu Vorschau &amp; Combo-Multiplikator bis ×2.0.',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.30)'
    },
    {
      id: 'hexaprism',
      href: './games/hexaprism/index.html',
      preview: './shared/game-previews/hexaprism.webp',
      shortLabel: 'HexaPrism',
      hubPreview: false,
      cat: 'logic',
      catLabel: 'Hex-Merge-Puzzle',
      featured: true,
      cta: 'Spielen',
      title: 'HexaPrism',
      desc: 'Taktisches Waben-Merge-Puzzle auf 19 Hex-Feldern: Drehe und platziere Prismen-Steine, löse ab 3 gleichen Nachbarn Kettenreaktionen aus und zünde mit 3× 7★ die Supernova.',
      accent: '#14b8a6',
      glow: 'rgba(20, 184, 166, 0.28)'
    }
  ];

  window.ARCADE_GAMES = {
    categories: GAME_CATEGORIES,
    items: GAMES
  };
})();
