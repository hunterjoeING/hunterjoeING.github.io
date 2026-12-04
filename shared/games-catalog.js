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
      cat: 'action',
      catLabel: '3D Action &amp; Racing',
      featured: true,
      cta: 'Canyon starten →',
      title: 'Canyon Podracer 3D',
      desc: 'Rasantes 3D-Wüsten-Canyon-Rennen mit Doppelturbinen, knisternden Energie-Blitzen, Steinbögen, Boost-Pads, Felsbrocken, Energie-Pickups &amp; lokalem + globalem Leaderboard.',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="7" width="8" height="17" rx="3.2" fill="#e2e8f0" stroke="#f59e0b" stroke-width="1.5"/>
        <rect x="26" y="7" width="8" height="17" rx="3.2" fill="#e2e8f0" stroke="#f59e0b" stroke-width="1.5"/>
        <path d="M14 11l3-1.5 3 2 3-2 3 1.5" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11 24l6 6M29 24l-6 6" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="20" cy="31" rx="4.5" ry="5.5" fill="#1e3a8a" stroke="#f59e0b" stroke-width="1.5"/>
        <circle cx="10" cy="26" r="2" fill="#38bdf8"/>
        <circle cx="30" cy="26" r="2" fill="#38bdf8"/>
      </svg>`
    },
    {
      id: 'eroadtrip',
      href: './games/e-roadtrip/index.html',
      cat: 'strategy',
      catLabel: 'Strategie - Action',
      featured: true,
      cta: 'Roadtrip starten →',
      title: 'e-Roadtrip: Pixel Europe',
      desc: 'Plane E-Auto-Langstrecken mit realen Ladekurven, Lade-Abos, Zeitraffer-Autobahn und Top-Down-Stadtverkehr. In Level 3 fährst du auf drei Winterrouten von München nach Sirmione am Gardasee.',
      accent: '#2563eb',
      glow: 'rgba(37, 99, 235, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="13" width="28" height="14" rx="4" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.8"/>
        <rect x="11" y="16" width="12" height="8" rx="2" fill="#38bdf8" opacity="0.85"/>
        <circle cx="13" cy="28" r="3.4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.5"/>
        <circle cx="27" cy="28" r="3.4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.5"/>
        <polygon points="22,6 18,12 21,12 19,17 24,10 21,10" fill="#facc15"/>
      </svg>`
    },
    {
      id: 'solitaire3d',
      href: './games/solitaire3d/index.html',
      cat: 'strategy',
      catLabel: '3D Tabletop · Karten',
      featured: true,
      cta: 'Am Tisch spielen →',
      title: '3D Spider Solitär (4 Farben)',
      desc: 'Klassisches 3D Spider Solitär mit 4 Farben (104 Karten) auf ruhigem, kontrastreichem Filztisch: extra scharfe High-DPI-Karten, 10 Spalten, 5×10 Stock, automatisches K–A-Abräumen &amp; 3D-Wasserfall.',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="5" y="7" width="30" height="26" rx="5" fill="#114230" stroke="#c59f52" stroke-width="1.8"/>
        <rect x="10" y="11" width="14" height="19" rx="2.8" fill="#fcfaf4" stroke="#d4af64" stroke-width="1.2" transform="rotate(-8 17 20)"/>
        <rect x="16" y="10" width="14" height="19" rx="2.8" fill="#ffffff" stroke="#e2d5b5" stroke-width="1.2" transform="rotate(6 23 19)"/>
        <text x="23" y="24" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="900">♥</text>
      </svg>`
    },
    {
      id: 'minesweeper_3d_prompt_test',
      href: './games/minesweeper-3d-prompt-test/index.html',
      cat: 'logic',
      catLabel: '3D & Logik',
      featured: true,
      cta: 'Spielen →',
      title: 'Minesweeper 3d prompt Version',
      desc: 'Komplett unabhängig entwickeltes 3D-Würfel-Minesweeper: Drehe den Würfel frei mit der Maus und ziehe ihn mit dem Mausrad stufenlos auseinander.',
      accent: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="7" y="7" width="11" height="11" rx="2.5" fill="#22d3ee" opacity="0.9"/>
        <rect x="22" y="7" width="11" height="11" rx="2.5" fill="#0284c7" opacity="0.9"/>
        <rect x="7" y="22" width="11" height="11" rx="2.5" fill="#0369a1" opacity="0.9"/>
        <rect x="22" y="22" width="11" height="11" rx="2.5" fill="#38bdf8" opacity="0.9"/>
        <circle cx="20" cy="20" r="4.2" fill="#f43f5e" stroke="#fff" stroke-width="1.4"/>
      </svg>`
    },
    {
      id: 'minesweeper',
      href: './games/minesweeper/index.html',
      cat: 'logic',
      catLabel: '3D & Logik',
      featured: true,
      cta: 'Spielen →',
      title: 'Minesweeper 3D – Tech Demo KI-Agent <span class="card-subtitle-note">🙏 Danke an Verstand2Go · minesweeper3d.online</span>',
      desc: 'Tech Demo KI-Agent — Danke an Verstand2Go (minesweeper3d.online)! Räumliches Logik-Puzzle in echtem 3D über 13 wählbare Geometrien und Skulpturen — wahlweise klassisch oder mit Solver-Assistenz.',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <polygon points="20,4 34,12 20,20 6,12" fill="#38bdf8" opacity="0.9"/>
        <polygon points="6,12 20,20 20,36 6,28" fill="#0284c7" opacity="0.92"/>
        <polygon points="34,12 20,20 20,36 34,28" fill="#0369a1" opacity="0.95"/>
        <circle cx="20" cy="12" r="3" fill="#fde047"/>
        <path d="M27 21v-7l5 2.4-5 2.3" stroke="#fb7185" stroke-width="2" fill="#fb7185" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'roadster',
      href: './games/roadster/index.html',
      cat: 'action',
      catLabel: 'Action & Arcade',
      cta: 'Spielen →',
      title: 'Hyper-Roadster',
      desc: 'Starte über die Mega-Rampe in den Himmel und steuere den Hyper-Roadster mit eiskalten Stickstoff-Düsen und Gyro-Hilfe präzise auf die Landeplattform.',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M6 25c2-5 7-8 14-8h8c3.5 0 6 2 7 5l-2 3H6z" fill="#f43f5e" stroke="#fda4af" stroke-width="1.4"/>
        <path d="M13 17l5-4h6l3 4" fill="#38bdf8" opacity="0.85"/>
        <circle cx="13" cy="26" r="3.4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.6"/>
        <circle cx="29" cy="26" r="3.4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.6"/>
        <path d="M5 31l5-3M16 33l3-4M27 33l2-4" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'zombie',
      href: './games/zombie/index.html',
      cat: 'action',
      catLabel: 'Action & Arcade',
      cta: 'Spielen →',
      title: 'Zombie Horde: Gate Runner',
      desc: 'Weiche Zombie-Wellen auf der Perspektiv-Brücke aus, schieße Energietore hoch (+Soldaten, +Feuerrate, Streuschuss) und sprenge Fässer.',
      accent: '#4ade80',
      glow: 'rgba(74, 222, 128, 0.24)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="7" width="12" height="19" rx="3" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="12" y="19" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="900" font-family="sans-serif">+2</text>
        <circle cx="29" cy="14" r="4.5" fill="#4ade80"/>
        <path d="M23 32l3-10h6l2 10" fill="#22c55e"/>
        <circle cx="15" cy="31" r="3.5" fill="#38bdf8"/>
        <path d="M15 27V21" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'tower',
      href: './games/tower/index.html',
      cat: 'strategy',
      catLabel: 'Strategie & Karten',
      cta: 'Spielen →',
      title: 'Bastion Tower Defense',
      desc: 'Baue und spezialisiere Puls-, Frost-, Mörser- und Railgun-Türme in 4 Schauplätzen inkl. Pfadgabelung & Energietor – mit 20-Wellen-Kampagne, Phasen-Bossen & Endlosmodus.',
      accent: '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.25)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <polygon points="20,5 32,12 32,26 20,34 8,26 8,12" fill="rgba(139,92,246,0.25)" stroke="#a78bfa" stroke-width="2"/>
        <rect x="14" y="15" width="12" height="11" rx="3" fill="#8b5cf6"/>
        <rect x="18" y="8" width="4" height="10" rx="1.5" fill="#38bdf8"/>
        <circle cx="20" cy="20" r="2.6" fill="#f8fafc"/>
      </svg>`
    }
  ];

  window.ARCADE_GAMES = {
    categories: GAME_CATEGORIES,
    items: GAMES
  };
})();
