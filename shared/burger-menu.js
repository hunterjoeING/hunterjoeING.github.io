// Modular Top-Right Burger Menu & Slide-Over Navigation Drawer (Dark & Light Mode)
(function () {
  if (window.ArcadeBurger) return;

  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  function resolveRootHref() {
    if (SCRIPT_SRC) {
      try {
        return new URL('../', SCRIPT_SRC).href;
      } catch (e) {}
    }
    try {
      const p = (window.location.pathname || '').toLowerCase();
      return p.includes('/games/') ? '../../' : './';
    } catch (e) {
      return './';
    }
  }

  const ABM_ICON_PATHS = {
    'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'box': '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    'gamepad-2': '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
    'brain': '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'volume-2': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    'volume-x': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    'anchor': '<circle cx="12" cy="5" r="3"/><line x1="12" x2="12" y1="22" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',
    'wind': '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    'train-front': '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
    'snowflake': '<line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/>',
    'cable-car': '<path d="m2 9 20-5"/><path d="M12 12V6.5"/><rect width="16" height="10" x="4" y="12" rx="3"/><path d="M4 17h16"/>',
    'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
    'crosshair': '<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>',
    'spade': '<path d="M5 9c-1.5 1.5-3 3.2-3 5.5A5.5 5.5 0 0 0 7.5 20c1.8 0 3-.5 4.5-2 1.5 1.5 2.7 2 4.5 2a5.5 5.5 0 0 0 5.5-5.5c0-2.3-1.5-4-3-5.5l-7-7-7 7Z"/><path d="M12 18v4"/>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'coins': '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L16 10l-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5l-3 5v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    'cpu': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    'film': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 12h18"/>',
    'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    'waves': '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'
  };
  function ico(name, size) {
    if (window.ArcadeIcons && typeof window.ArcadeIcons.svg === 'function') {
      return window.ArcadeIcons.svg(name, { size: size || 15 });
    }
    const s = size || 15;
    const p = ABM_ICON_PATHS[name] || ABM_ICON_PATHS['circle-help'];
    return `<svg class="lucide-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  const EXPLAINERS_NAV = [
    { id: 'nimitz_carrier', icon: 'anchor', title: 'USS Nimitz (CVN-68) · 3D', meta: '3D Explainer', path: 'games/nimitz-carrier/index.html' },
    { id: 'f14_tomcat', icon: 'plane', title: 'F-14D Super Tomcat · 3D', meta: '3D Explainer', path: 'games/f14-tomcat/index.html' },
    { id: 'wind_turbine', icon: 'wind', title: 'Windkraftanlage 3D', meta: '3D Explainer', path: 'games/wind-turbine/index.html' },
    { id: 'combustion_engine', icon: 'flame', title: 'Verbrennungsmotor 3D', meta: '3D Explainer', path: 'games/combustion-engine/index.html' },
    { id: 'big_boy', icon: 'train-front', title: 'Big Boy 4014 · 3D', meta: '3D Explainer', path: 'games/big-boy/index.html' },
    { id: 'pistenbully_800w', icon: 'snowflake', title: 'PistenBully 800 W · 3D', meta: '3D Explainer', path: 'games/pistenbully-800w/index.html' },
    { id: 'gondola_station', icon: 'cable-car', title: '2-Etagen-Funitel · 3D', meta: '3D Explainer', path: 'games/gondola-station/index.html' }
  ];

  const GAMES_NAV = [
    { id: 'podracer', icon: 'rocket', title: 'Canyon Podracer 3D', meta: 'Three.js', path: 'games/podracer/index.html' },
    { id: 'eroadtrip', icon: 'zap', title: 'e-Roadtrip: Pixel Europe', meta: 'Phaser 3', path: 'games/e-roadtrip/index.html' },
    { id: 'tower', icon: 'shield', title: 'Bastion Tower Defense', meta: 'Taktik', path: 'games/tower/index.html' },
    { id: 'solitaire3d', icon: 'spade', title: '3D Spider Solitär', meta: '4 Farben', path: 'games/solitaire3d/index.html' },
    { id: 'minesweeper', icon: 'box', title: '3D Minesweeper', meta: 'Tech Demo', path: 'games/minesweeper/index.html' },
    { id: 'minesweeper_3d_prompt_test', icon: 'box', title: 'Minesweeper 3D Prompt', meta: '3×3–5×5', path: 'games/minesweeper-3d-prompt-test/index.html' },
    { id: 'roadster', icon: 'car', title: 'Hyper-Roadster Lander', meta: 'Arcade', path: 'games/roadster/index.html' },
    { id: 'zombie', icon: 'crosshair', title: 'Zombie Horde: Gate Runner', meta: 'Action', path: 'games/zombie/index.html' },
    { id: 'p2048', icon: 'box', title: '2048 Prism', meta: 'Logik', path: 'games/2048/index.html' },
    { id: 'p2048_expert', icon: 'flame', title: '2048 Prism Expert', meta: 'Taktik', path: 'games/2048-expert/index.html' },
    { id: 'hexaprism', icon: 'sparkles', title: 'HexaPrism', meta: 'Hex-Puzzle', path: 'games/hexaprism/index.html' }
  ];

  const QUIZZES_1000_NAV = [
    { id: 'quiz_waldgarten', icon: 'leaf', title: 'Waldgarten (Heideblick)', meta: '75 Fr.', path: 'games/quiz-waldgarten/index.html', unlisted: true },
    { id: 'quiz_mil_air', icon: 'plane', title: 'Militärflugzeuge', meta: '75 Fr.', path: 'games/quiz-military-aircraft/index.html' },
    { id: 'quiz_airliners', icon: 'plane', title: 'Passagierflugzeuge', meta: '75 Fr.', path: 'games/quiz-airliners/index.html' },
    { id: 'quiz_etfs', icon: 'trending-up', title: 'Passives Investieren & ETFs', meta: '75 Fr.', path: 'games/quiz-etfs/index.html' },
    { id: 'quiz_bitcoin', icon: 'coins', title: 'Bitcoin Mega-Quiz', meta: '75 Fr.', path: 'games/quiz-bitcoin/index.html' },
    { id: 'quiz', icon: 'circle-help', title: 'Quiz Arena: Klassik & Mega', meta: '675 Mega', path: 'games/quiz/index.html' }
  ];

  const QUIZZES_THEMEN_NAV = [
    { id: 'quiz_napoli72h', icon: 'utensils', title: 'Napoli72H Pizza-Quiz (Aachen)', meta: '75 Fr.', path: 'games/quiz-napoli72h/index.html', unlisted: true },
    { id: 'quiz_herr_tutto', icon: 'utensils', title: 'Herr Tutto Quiz (Eilendorf)', meta: '7 Fr.', path: 'games/quiz-herr-tutto/index.html', unlisted: true },
    { id: 'quiz_porsche', icon: 'car', title: 'Porsche & Taycan Quiz', meta: '75 Fr.', path: 'games/quiz-porsche/index.html' },
    { id: 'quiz_f1', icon: 'flag', title: 'Formel 1 Quiz', meta: '75 Fr.', path: 'games/quiz-f1/index.html' },
    { id: 'quiz_apple', icon: 'smartphone', title: 'Apple Quiz', meta: '75 Fr.', path: 'games/quiz-apple/index.html' },
    { id: 'quiz_md11', icon: 'plane', title: 'McDonnell Douglas MD-11', meta: '75 Fr.', path: 'games/quiz-md11/index.html' },
    { id: 'quiz_naildesign', icon: 'sparkles', title: 'Nageldesign (Finger & Fuß)', meta: '75 Fr.', path: 'games/quiz-naildesign/index.html' },
    { id: 'quiz_torten', icon: 'sparkles', title: 'Torten & Patisserie', meta: '75 Fr.', path: 'games/quiz-torten/index.html' },
    { id: 'quiz_geburt', icon: 'heart', title: 'Schwangerschaft & Geburt', meta: '75 Fr.', path: 'games/quiz-geburt/index.html' },
    { id: 'quiz_fussball', icon: 'trophy', title: 'Fußball – Das große Quiz', meta: '375 Fr.', path: 'games/quiz-fussball/index.html' },
    { id: 'quiz_pferde', icon: 'trophy', title: 'Pferde – Das große XXL-Quiz', meta: '375 Fr.', path: 'games/quiz-pferde/index.html' },
    { id: 'quiz_kaffee', icon: 'sparkles', title: 'Kaffee – Das große XXL-Quiz', meta: '375 Fr.', path: 'games/quiz-kaffee/index.html' },
    { id: 'quiz_american_football', icon: 'trophy', title: 'American Football (NFL)', meta: '375 Fr.', path: 'games/quiz-american-football/index.html' },
    { id: 'quiz_golf', icon: 'flag', title: 'Golf – Das große Quiz', meta: '300 Fr.', path: 'games/quiz-golf/index.html' },
    { id: 'quiz_ai', icon: 'brain', title: 'KI: Entstehung & Technik', meta: '75 Fr.', path: 'games/quiz-ai/index.html' },
    { id: 'quiz_movies', icon: 'film', title: 'Kino & Filme (o. RomComs)', meta: '75 Fr.', path: 'games/quiz-movies/index.html' },
    { id: 'quiz_egypt', icon: 'landmark', title: 'Ägyptische Geschichte', meta: '75 Fr.', path: 'games/quiz-egypt/index.html' },
    { id: 'quiz_diving', icon: 'waves', title: 'Tauchen & Scuba Diving', meta: '75 Fr.', path: 'games/quiz-diving/index.html' },
    { id: 'quiz_emob', icon: 'zap', title: 'E-Mobilität & Tesla', meta: '75 Fr.', path: 'games/quiz-emobility/index.html' },
    { id: 'quiz_hist', icon: 'landmark', title: 'Geschichte & Weltereignisse', meta: '75 Fr.', path: 'games/quiz-history/index.html' },
    { id: 'quiz_china', icon: 'landmark', title: 'Neuere Chinesische Gesch.', meta: '75 Fr.', path: 'games/quiz-china/index.html' },
    { id: 'quiz_pol', icon: 'scale', title: 'Politik & Ökonomie', meta: '75 Fr.', path: 'games/quiz-politics/index.html' }
  ];

  const QUIZZES_FOTO_NAV = [
    { id: 'quiz_cpus', icon: 'cpu', title: 'Prozessoren (2000–Heute)', meta: '16 Fotos', path: 'games/quiz-cpus/index.html' },
    { id: 'quiz_gpus', icon: 'camera', title: 'Grafikkarten (2000–Heute)', meta: '16 Fotos', path: 'games/quiz-gpus/index.html' },
    { id: 'quiz_phones', icon: 'smartphone', title: 'Handys & Smartphones', meta: '16 Fotos', path: 'games/quiz-phones/index.html' },
    { id: 'quiz_pilze_aachen', icon: 'leaf', title: 'Pilz-Quiz Region Aachen', meta: '24 Arten', path: 'games/quiz-pilze-aachen/index.html' },
    { id: 'quiz_swiss_trains', icon: 'train-front', title: 'Schweizer Eisenbahnloks', meta: '24 Fotos', path: 'games/quiz-swiss-trains/index.html' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function detectCurrentPage() {
    try {
      const p = (window.location.pathname || '').toLowerCase();
      if (p.endsWith('/explainers.html')) return 'explainers';
      if (p.endsWith('/games.html')) return 'games';
      if (p.endsWith('/quizzes.html')) return 'quizzes';
      if (p.endsWith('/impressum.html')) return 'impressum';
      if (p.endsWith('/datenschutz.html')) return 'datenschutz';
      if (p.endsWith('/changelogs.html')) return 'changelogs';
      const all = [...EXPLAINERS_NAV, ...GAMES_NAV, ...QUIZZES_1000_NAV, ...QUIZZES_THEMEN_NAV, ...QUIZZES_FOTO_NAV];
      for (const item of all) {
        const slug = item.path.replace('/index.html', '').toLowerCase();
        if (p.includes('/' + slug)) return item.id;
      }
      return 'hub';
    } catch (e) {
      return 'hub';
    }
  }

  function injectStyles() {
    if (document.getElementById('arcade-burger-style')) return;
    const style = document.createElement('style');
    style.id = 'arcade-burger-style';
    style.textContent = `
      .abm-trigger { display:inline-flex; align-items:center; justify-content:center; gap:6px; min-width:36px; height:36px; padding:0 10px; border-radius:10px; background:#FFFFFF; border:1px solid rgba(15,23,42,0.14); color:#0F172A; cursor:pointer; flex-shrink:0; transition:all 0.25s cubic-bezier(0.22,1,0.36,1); }
      .abm-trigger:hover { background:#EEF2F8; border-color:#1E3A8A; color:#1E3A8A; transform:translateY(-1px); }
      .abm-trigger svg { display:block; width:18px; height:18px; stroke:currentColor; stroke-width:2; stroke-linecap:round; fill:none; }
      html[data-theme="dark"] .abm-trigger:not(.in-ms) { background:#111827; border-color:rgba(148,163,184,0.20); color:#F8FAFC; }
      html[data-theme="dark"] .abm-trigger:not(.in-ms):hover { background:#1E293B; border-color:#2563EB; color:#60A5FA; }
      #mode-toggle .abm-trigger { height:28px; min-width:30px; padding:0 7px; border-radius:6px; }
      .top-bar { padding-right:62px !important; }
      .top-bar .controls-group .abm-trigger { position:absolute; top:12px; right:14px; height:36px; padding:0 10px; border-radius:10px; }
      @media (max-width:760px) {
        .hub-header { position:relative; }
        .hub-header .brand-block { width:100%; padding-right:48px; box-sizing:border-box; }
        .hub-header .abm-trigger { position:absolute; top:18px; right:18px; }
      }
      @media (max-width:720px) {
        .top-bar { padding-right:52px !important; }
        .top-bar .brand-group { flex-wrap:wrap; }
        .top-bar .controls-group .abm-trigger { top:8px; right:10px; height:30px; min-width:32px; padding:0 7px; }
      }
      @media (max-width:560px) {
        .arcade-topbar { padding-right:calc(54px + env(safe-area-inset-right,0px)) !important; }
        .arcade-topbar .topbar-left { flex:1 1 auto; min-width:0; }
        .arcade-topbar .topbar-right { flex-shrink:1; max-width:100%; margin-left:auto; justify-content:flex-end; flex-wrap:wrap; }
        .arcade-topbar .abm-trigger { position:absolute; top:calc(10px + env(safe-area-inset-top,0px)); right:calc(12px + env(safe-area-inset-right,0px)); }
      }
      .abm-backdrop { position:fixed; inset:0; z-index:9980; background:rgba(15,23,42,0.42); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); opacity:0; pointer-events:none; transition:opacity 0.24s ease; }
      .abm-backdrop.open { opacity:1; pointer-events:auto; }
      .abm-drawer { position:fixed; top:0; right:0; bottom:0; z-index:9985; width:min(380px,92vw); box-sizing:border-box; background:#F6F8FC; border-left:1px solid rgba(15,23,42,0.08); box-shadow:-16px 0 48px rgba(15,23,42,0.14); color:#0F172A; display:flex; flex-direction:column; font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif; transform:translateX(104%); transition:transform 0.28s cubic-bezier(0.22,1,0.36,1); padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px); }
      .abm-drawer.open { transform:translateX(0); }
      .abm-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:18px 20px 14px; border-bottom:1px solid rgba(15,23,42,0.08); background:#FFFFFF; }
      .abm-brand { display:flex; flex-direction:column; min-width:0; }
      .abm-brand strong { font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif; font-size:17px; font-weight:600; color:#0F172A; letter-spacing:-0.02em; }
      .abm-brand span { font-size:12px; color:#475569; }
      .abm-close { width:36px; height:36px; border-radius:10px; border:1px solid rgba(15,23,42,0.12); background:#FFFFFF; color:#0F172A; font-size:16px; font-weight:500; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; transition:all 0.22s cubic-bezier(0.22,1,0.36,1); }
      .abm-close:hover { background:#EEF2F8; border-color:#1E3A8A; color:#1E3A8A; }
      .abm-scroll { flex:1; overflow-y:auto; overscroll-behavior:contain; padding:16px 18px 20px; display:flex; flex-direction:column; gap:14px; }
      .abm-user-card { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 14px; border-radius:14px; background:#FFFFFF; border:1px solid rgba(15,23,42,0.08); box-shadow:0 6px 18px -6px rgba(15,23,42,0.06); }
      .abm-user-info { min-width:0; }
      .abm-user-name { font-size:13.5px; font-weight:600; color:#0F172A; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .abm-user-sub { font-size:11.5px; color:#475569; }
      .abm-mini-btn { padding:6px 12px; border-radius:8px; border:1px solid #1E3A8A; background:#1E3A8A; color:#FFFFFF; font-size:12px; font-weight:500; cursor:pointer; white-space:nowrap; transition:all 0.2s; }
      .abm-mini-btn:hover { background:#172554; }
      .abm-quick-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
      .abm-quick-btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:10px 12px; border-radius:10px; border:1px solid rgba(15,23,42,0.10); background:#FFFFFF; color:#0F172A; font-size:12.5px; font-weight:500; text-decoration:none; cursor:pointer; transition:all 0.25s cubic-bezier(0.22,1,0.36,1); }
      .abm-quick-btn:hover { border-color:#1E3A8A; background:#EEF2F8; color:#1E3A8A; transform:translateY(-1px); }
      .abm-search { width:100%; box-sizing:border-box; padding:10px 14px; border-radius:10px; border:1px solid rgba(15,23,42,0.14); background:#FFFFFF; color:#0F172A; font-family:inherit; font-size:13.5px; outline:none; transition:border-color 0.2s, box-shadow 0.2s; }
      .abm-search:focus { border-color:#1E3A8A; box-shadow:0 0 0 3px rgba(30,58,138,0.10); }
      .abm-sec-title { font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:#2563EB; margin:4px 2px 8px; }
      .abm-list { display:flex; flex-direction:column; gap:4px; }
      .abm-link { display:flex; align-items:center; gap:10px; padding:9px 12px; border-radius:10px; text-decoration:none; color:#0F172A; font-size:13.5px; font-weight:500; border:1px solid transparent; transition:all 0.2s cubic-bezier(0.22,1,0.36,1); }
      .abm-link:hover { background:#EEF2F8; border-color:rgba(30,58,138,0.28); color:#0F172A; }
      .abm-link.active { background:#1E3A8A; border-color:#1E3A8A; color:#FFFFFF; font-weight:600; }
      .abm-link-icon { width:20px; text-align:center; flex-shrink:0; font-size:15px; }
      .abm-link-title { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .abm-link-meta { font-size:11px; font-variant-numeric:tabular-nums; color:#475569; padding:2px 8px; border-radius:999px; background:#EEF2F8; flex-shrink:0; }
      .abm-link.active .abm-link-meta { background:rgba(255,255,255,0.20); color:#FFFFFF; }
      .abm-foot { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:14px 20px; border-top:1px solid rgba(15,23,42,0.08); background:#FFFFFF; font-size:12.5px; }
      .abm-foot a { color:#1E3A8A; text-decoration:none; font-weight:500; }
      .abm-foot a:hover { text-decoration:underline; }
      html[data-theme="dark"] .abm-backdrop { background:rgba(6,10,20,0.72); }
      html[data-theme="dark"] .abm-drawer { background:#0B1120; border-left-color:rgba(148,163,184,0.16); color:#F8FAFC; box-shadow:-16px 0 48px rgba(0,0,0,0.62); }
      html[data-theme="dark"] .abm-head { background:#111827; border-bottom-color:rgba(148,163,184,0.14); }
      html[data-theme="dark"] .abm-brand strong { color:#F8FAFC; }
      html[data-theme="dark"] .abm-brand span { color:#94A3B8; }
      html[data-theme="dark"] .abm-close { background:#1E293B; border-color:rgba(148,163,184,0.20); color:#F8FAFC; }
      html[data-theme="dark"] .abm-close:hover { border-color:#2563EB; color:#60A5FA; }
      html[data-theme="dark"] .abm-user-card { background:#111827; border-color:rgba(148,163,184,0.14); }
      html[data-theme="dark"] .abm-user-name { color:#F8FAFC; }
      html[data-theme="dark"] .abm-user-sub { color:#94A3B8; }
      html[data-theme="dark"] .abm-mini-btn { background:#2563EB; border-color:#2563EB; color:#FFFFFF; }
      html[data-theme="dark"] .abm-quick-btn { background:#111827; border-color:rgba(148,163,184,0.16); color:#F8FAFC; }
      html[data-theme="dark"] .abm-quick-btn:hover { background:#1E293B; border-color:#2563EB; color:#60A5FA; }
      html[data-theme="dark"] .abm-search { background:#111827; border-color:rgba(148,163,184,0.18); color:#F8FAFC; }
      html[data-theme="dark"] .abm-sec-title { color:#60A5FA; }
      html[data-theme="dark"] .abm-link { color:#E2E8F0; }
      html[data-theme="dark"] .abm-link:hover { background:#1E293B; border-color:rgba(37,99,235,0.45); color:#FFFFFF; }
      html[data-theme="dark"] .abm-link.active { background:#2563EB; border-color:#2563EB; color:#FFFFFF; }
      html[data-theme="dark"] .abm-link-meta { background:#1E293B; color:#94A3B8; }
      html[data-theme="dark"] .abm-link.active .abm-link-meta { background:rgba(255,255,255,0.22); color:#FFFFFF; }
      html[data-theme="dark"] .abm-foot { background:#111827; border-top-color:rgba(148,163,184,0.14); }
      html[data-theme="dark"] .abm-foot a { color:#60A5FA; }
      .abm-sub-details { margin:2px 0 6px 10px; padding-left:10px; border-left:2px solid rgba(37,99,235,0.24); }
      .abm-sub-details > summary { list-style:none; cursor:pointer; font-size:12px; font-weight:600; color:#2563EB; padding:5px 8px; border-radius:8px; user-select:none; }
      .abm-sub-details > summary::-webkit-details-marker { display:none; }
      .abm-sub-details > summary:hover { background:#EEF2F8; }
      .abm-sub-details .abm-link { padding:7px 10px; font-size:13px; }
      html[data-theme="dark"] .abm-sub-details { border-left-color:rgba(96,165,250,0.30); }
      html[data-theme="dark"] .abm-sub-details > summary { color:#60A5FA; }
      html[data-theme="dark"] .abm-sub-details > summary:hover { background:#1E293B; }
    `;
    document.head.appendChild(style);
  }

  function findHeaderSlot() {
    const selectors = [
      '.arcade-topbar .topbar-right',
      '.hub-header .header-actions',
      '#mode-toggle',
      'header.top-bar .controls-group'
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  let drawerState = {
    open: false,
    filter: '',
    currentId: 'hub',
    rootHref: './',
    elTrigger: null,
    elBackdrop: null,
    elDrawer: null
  };

  function getPlayerSummary() {
    const authUser = window.ArcadeAuth && window.ArcadeAuth.getUser ? window.ArcadeAuth.getUser() : null;
    if (authUser && authUser.username) {
      return {
        name: authUser.username,
        sub: authUser.role === 'admin' ? 'Betreiber-Account' : 'Angemeldetes Konto'
      };
    }
    const localName = window.ArcadeScores && window.ArcadeScores.getPlayerName ? window.ArcadeScores.getPlayerName() : '';
    if (localName) {
      return { name: localName, sub: 'Lokaler Highscore-Name' };
    }
    return { name: 'Gast-Spieler', sub: 'Namen setzen oder anmelden' };
  }

  function renderSections() {
    const q = drawerState.filter.trim().toLowerCase();
    const isAdmin = !!(window.ArcadeAuth && ((typeof window.ArcadeAuth.isAdmin === 'function' && window.ArcadeAuth.isAdmin()) || (window.ArcadeAuth.getUser && window.ArcadeAuth.getUser()?.role === 'admin')));
    const pub1000 = QUIZZES_1000_NAV.filter(it => !it.unlisted);
    const pubThemen = QUIZZES_THEMEN_NAV.filter(it => !it.unlisted);
    const pubFoto = QUIZZES_FOTO_NAV.filter(it => !it.unlisted);
    const publicQuizzes = [...pub1000, ...pubThemen, ...pubFoto];
    const isOnExplainer = EXPLAINERS_NAV.some(it => it.id === drawerState.currentId);
    const isOnGame = GAMES_NAV.some(it => it.id === drawerState.currentId);
    const isOnQuiz = publicQuizzes.some(it => it.id === drawerState.currentId);

    const overviewGroups = [
      {
        label: `3D-Technik-Explainer (${EXPLAINERS_NAV.length})`,
        overview: { id: 'explainers', icon: 'box', title: 'Alle 3D-Explainer', meta: `${EXPLAINERS_NAV.length} Modelle`, path: 'explainers.html' },
        subLabel: 'Einzelne 3D-Explainer',
        items: EXPLAINERS_NAV,
        openDefault: isOnExplainer
      },
      {
        label: `Games (${GAMES_NAV.length})`,
        overview: { id: 'games', icon: 'gamepad-2', title: 'Alle Games', meta: `${GAMES_NAV.length} Spiele`, path: 'games.html' },
        subLabel: 'Einzelne Games',
        items: GAMES_NAV,
        openDefault: isOnGame
      },
      {
        label: `Quiz-Welten (${publicQuizzes.length})`,
        overview: { id: 'quizzes', icon: 'brain', title: 'Alle Quiz-Welten', meta: `${publicQuizzes.length} Quizze`, path: 'quizzes.html' },
        subLabel: 'Einzelne Quizze',
        items: publicQuizzes,
        openDefault: isOnQuiz
      }
    ];

    let html = '';
    let matches = 0;

    for (const grp of overviewGroups) {
      const overviewMatches = !q || (grp.overview.title + ' ' + grp.overview.meta + ' ' + grp.label).toLowerCase().includes(q);
      const filtered = q
        ? grp.items.filter(it => (it.title + ' ' + it.meta).toLowerCase().includes(q))
        : grp.items;
      if (!overviewMatches && !filtered.length) continue;
      matches += (overviewMatches ? 1 : 0) + (q ? filtered.length : 0);

      html += `<div><div class="abm-sec-title">${esc(grp.label)}</div><div class="abm-list">`;
      if (overviewMatches) {
        const ovActive = drawerState.currentId === grp.overview.id;
        html += `<a class="abm-link${ovActive ? ' active' : ''}" href="${esc(drawerState.rootHref + grp.overview.path)}">`
          + `<span class="abm-link-icon">${ico(grp.overview.icon, 16)}</span>`
          + `<span class="abm-link-title">${esc(grp.overview.title)}</span>`
          + `<span class="abm-link-meta">${ovActive ? 'Aktiv' : esc(grp.overview.meta)}</span>`
          + `</a>`;
      }
      if (filtered.length) {
        html += `<details class="abm-sub-details"${(q || grp.openDefault) ? ' open' : ''}>`
          + `<summary>▸ ${esc(grp.subLabel)} (${filtered.length})</summary><div class="abm-list">`;
        for (const it of filtered) {
          const isActive = drawerState.currentId === it.id;
          html += `<a class="abm-link${isActive ? ' active' : ''}" href="${esc(drawerState.rootHref + it.path)}">`
            + `<span class="abm-link-icon">${ico(it.icon, 15)}</span>`
            + `<span class="abm-link-title">${esc(it.title)}</span>`
            + `<span class="abm-link-meta">${isActive ? 'Aktiv' : esc(it.meta)}</span>`
            + `</a>`;
        }
        html += `</div></details>`;
      }
      html += `</div></div>`;
    }

    if (isAdmin) {
      const hiddenItems = [
        ...QUIZZES_1000_NAV.filter(it => it.unlisted),
        ...QUIZZES_THEMEN_NAV.filter(it => it.unlisted)
      ];
      const filteredHidden = q
        ? hiddenItems.filter(it => (it.title + ' ' + it.meta).toLowerCase().includes(q))
        : hiddenItems;
      if (filteredHidden.length > 0) {
        matches += filteredHidden.length;
        html += `<div><div class="abm-sec-title">${ico('lock', 12)} Versteckte Quizze (${filteredHidden.length})</div><div class="abm-list">`;
        for (const it of filteredHidden) {
          const isActive = drawerState.currentId === it.id;
          html += `<a class="abm-link${isActive ? ' active' : ''}" href="${esc(drawerState.rootHref + it.path)}">`
            + `<span class="abm-link-icon">${ico(it.icon, 15)}</span>`
            + `<span class="abm-link-title">${esc(it.title)}</span>`
            + `<span class="abm-link-meta">${isActive ? 'Aktiv' : esc(it.meta)}</span>`
            + `</a>`;
        }
        html += `</div></div>`;
      }
    }

    if (!matches) {
      html = `<div style="text-align:center;padding:18px 8px;color:#94a3b8;font-size:13px;">Keine Module für „${esc(drawerState.filter)}“ gefunden.</div>`;
    }
    return html;
  }

  function refreshDrawerDynamicParts() {
    if (!drawerState.elDrawer) return;
    const p = getPlayerSummary();
    const uName = drawerState.elDrawer.querySelector('#abm-user-name');
    const uSub = drawerState.elDrawer.querySelector('#abm-user-sub');
    if (uName) uName.textContent = p.name;
    if (uSub) uSub.textContent = p.sub;

    const btnTheme = drawerState.elDrawer.querySelector('#abm-quick-theme');
    if (btnTheme) {
      const isLight = (window.ArcadeTheme && window.ArcadeTheme.get && window.ArcadeTheme.get() === 'light');
      btnTheme.innerHTML = isLight ? `${ico('moon', 15)}<span>Dunkel</span>` : `${ico('sun', 15)}<span>Hell</span>`;
    }
    const btnMute = drawerState.elDrawer.querySelector('#abm-quick-mute');
    if (btnMute && window.ArcadeAudio && window.ArcadeAudio.isMuted) {
      btnMute.innerHTML = window.ArcadeAudio.isMuted() ? `${ico('volume-x', 15)}<span>Stumm</span>` : `${ico('volume-2', 15)}<span>Ton</span>`;
    }
    const navBox = drawerState.elDrawer.querySelector('#abm-nav-groups');
    if (navBox) navBox.innerHTML = renderSections();
  }

  function setDrawerOpen(nextOpen) {
    drawerState.open = !!nextOpen;
    if (drawerState.elBackdrop) drawerState.elBackdrop.classList.toggle('open', drawerState.open);
    if (drawerState.elDrawer) {
      drawerState.elDrawer.classList.toggle('open', drawerState.open);
      drawerState.elDrawer.setAttribute('aria-hidden', drawerState.open ? 'false' : 'true');
    }
    if (drawerState.elTrigger) {
      drawerState.elTrigger.setAttribute('aria-expanded', drawerState.open ? 'true' : 'false');
    }
    if (drawerState.open) {
      refreshDrawerDynamicParts();
      const s = drawerState.elDrawer && drawerState.elDrawer.querySelector('#abm-search-input');
      if (s && window.innerWidth >= 700) {
        setTimeout(() => { try { s.focus(); } catch (e) {} }, 60);
      }
    }
  }

  function buildDrawerDom() {
    if (document.getElementById('abm-drawer')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'abm-backdrop';
    backdrop.className = 'abm-backdrop';
    backdrop.addEventListener('click', () => setDrawerOpen(false));

    const drawer = document.createElement('aside');
    drawer.id = 'abm-drawer';
    drawer.className = 'abm-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'HunterJoe Arcade Navigation');
    drawer.setAttribute('aria-hidden', 'true');

    const root = drawerState.rootHref;
    const fbTarget = (drawerState.currentId === 'hub' || drawerState.currentId === 'explainers' || drawerState.currentId === 'games' || drawerState.currentId === 'quizzes' || drawerState.currentId === 'impressum' || drawerState.currentId === 'datenschutz' || drawerState.currentId === 'changelogs')
      ? 'all'
      : drawerState.currentId;
    const publicQuizCount = QUIZZES_1000_NAV.filter(it => !it.unlisted).length
      + QUIZZES_THEMEN_NAV.filter(it => !it.unlisted).length
      + QUIZZES_FOTO_NAV.filter(it => !it.unlisted).length;
    const standaloneGamesCount = GAMES_NAV.length;

    drawer.innerHTML = `
      <div class="abm-head">
        <div class="abm-brand">
          <strong>HunterJoe Arcade</strong>
          <span>${EXPLAINERS_NAV.length} 3D-Explainer · ${standaloneGamesCount} Games · ${publicQuizCount} Quizze</span>
        </div>
        <button type="button" class="abm-close" id="abm-btn-close" aria-label="Menü schließen">✕</button>
      </div>
      <div class="abm-scroll">
        <div class="abm-user-card">
          <div class="abm-user-info">
            <div class="abm-user-name" id="abm-user-name">Gast-Spieler</div>
            <div class="abm-user-sub" id="abm-user-sub">Highscores &amp; Community</div>
          </div>
          <button type="button" class="abm-mini-btn" id="abm-btn-account">${ico('user', 14)} Profil</button>
        </div>
        <div class="abm-quick-grid">
          <a class="abm-quick-btn" href="${esc(root + 'index.html')}">${ico('home', 15)}<span>Startseite</span></a>
          <button type="button" class="abm-quick-btn" id="abm-quick-board">${ico('trophy', 15)}<span>Bestenliste</span></button>
          <button type="button" class="abm-quick-btn" id="abm-quick-feedback">${ico('message-square', 15)}<span>Wünsche</span></button>
          <button type="button" class="abm-quick-btn" id="abm-quick-theme">${ico('sun', 15)}<span>Hell</span></button>
        </div>
        <div style="display:flex;gap:7px;align-items:center;">
          <input type="search" class="abm-search" id="abm-search-input" placeholder="Spiel oder Quiz suchen..." aria-label="Module filtern" />
          <button type="button" class="abm-quick-btn" id="abm-quick-lang" data-arcade-lang-btn="1" data-lang-mode="drawer" data-no-i18n="1" style="flex-shrink:0;padding:8px 10px;" title="Sprache wechseln">🌐 <span>English</span></button>
          <button type="button" class="abm-quick-btn" id="abm-quick-mute" style="flex-shrink:0;padding:8px 10px;">${ico('volume-2', 15)}</button>
        </div>
        <div id="abm-nav-groups"></div>
      </div>
      <div class="abm-foot">
        <a href="${esc(root + 'impressum.html')}">${ico('scale', 13)} Impressum</a>
        <a href="${esc(root + 'datenschutz.html')}">${ico('shield', 13)} Datenschutz</a>
        <a href="${esc(root + 'changelogs.html')}">${ico('file-text', 13)} Changelogs</a>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    drawerState.elBackdrop = backdrop;
    drawerState.elDrawer = drawer;

    drawer.querySelector('#abm-btn-close').addEventListener('click', () => {
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      setDrawerOpen(false);
    });
    drawer.querySelector('#abm-btn-account').addEventListener('click', () => {
      setDrawerOpen(false);
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      if (window.ArcadeScores && window.ArcadeScores.openPlayerNameModal) window.ArcadeScores.openPlayerNameModal();
    });
    drawer.querySelector('#abm-quick-board').addEventListener('click', () => {
      setDrawerOpen(false);
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      if (window.ArcadeScores && window.ArcadeScores.openLeaderboardModal) window.ArcadeScores.openLeaderboardModal(fbTarget === 'all' ? null : fbTarget);
    });
    drawer.querySelector('#abm-quick-feedback').addEventListener('click', () => {
      setDrawerOpen(false);
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      if (window.ArcadeFeedback && window.ArcadeFeedback.openModal) window.ArcadeFeedback.openModal(fbTarget);
    });
    drawer.querySelector('#abm-quick-theme').addEventListener('click', () => {
      if (window.ArcadeTheme && window.ArcadeTheme.toggle) window.ArcadeTheme.toggle();
      refreshDrawerDynamicParts();
    });
    const langDrawerBtn = drawer.querySelector('#abm-quick-lang');
    if (langDrawerBtn) {
      if (window.ArcadeI18n && window.ArcadeI18n.isHiddenPage && window.ArcadeI18n.isHiddenPage()) {
        langDrawerBtn.style.display = 'none';
      } else {
        langDrawerBtn.dataset.langBound = '1';
        langDrawerBtn.addEventListener('click', () => {
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          if (window.ArcadeI18n && window.ArcadeI18n.toggle) window.ArcadeI18n.toggle();
        });
        if (window.ArcadeI18n && window.ArcadeI18n.syncButtons) window.ArcadeI18n.syncButtons();
      }
    }
    drawer.querySelector('#abm-quick-mute').addEventListener('click', () => {
      const pageMute = document.getElementById('btn-mute');
      if (window.ArcadeAudio && window.ArcadeAudio.toggleMute) window.ArcadeAudio.toggleMute(pageMute);
      refreshDrawerDynamicParts();
    });
    drawer.querySelector('#abm-search-input').addEventListener('input', (e) => {
      drawerState.filter = e.target.value || '';
      const navBox = drawer.querySelector('#abm-nav-groups');
      if (navBox) navBox.innerHTML = renderSections();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerState.open) setDrawerOpen(false);
    });
    window.addEventListener('arcade:auth-changed', () => {
      refreshDrawerDynamicParts();
      if (drawerState.elDrawer) {
        const navBox = drawerState.elDrawer.querySelector('#abm-nav-groups');
        if (navBox) navBox.innerHTML = renderSections();
      }
    });
    window.addEventListener('arcade:langchange', () => {
      refreshDrawerDynamicParts();
      if (window.ArcadeI18n && window.ArcadeI18n.syncButtons) window.ArcadeI18n.syncButtons();
      if (drawerState.elDrawer && window.ArcadeI18n && window.ArcadeI18n.isEn && window.ArcadeI18n.isEn()) {
        window.ArcadeI18n.translateDom(drawerState.elDrawer);
      }
    });
  }

  function mountTrigger() {
    if (document.getElementById('btn-arcade-burger')) return;
    const slot = findHeaderSlot();
    if (!slot) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-arcade-burger';
    btn.className = 'abm-trigger' + (slot.id === 'mode-toggle' ? ' in-ms' : '');
    btn.title = 'Menü & Alle Module (☰)';
    btn.setAttribute('aria-label', 'Hauptmenü öffnen');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'abm-drawer');
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="6.5" x2="20" y2="6.5"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17.5" x2="20" y2="17.5"/></svg>`;
    btn.addEventListener('click', () => {
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      setDrawerOpen(!drawerState.open);
    });
    slot.appendChild(btn);
    drawerState.elTrigger = btn;
  }

  window.ArcadeBurger = {
    init: function () {
      drawerState.rootHref = resolveRootHref();
      drawerState.currentId = detectCurrentPage();
      injectStyles();
      mountTrigger();
      buildDrawerDom();
      refreshDrawerDynamicParts();
    },
    open: function () { setDrawerOpen(true); },
    close: function () { setDrawerOpen(false); },
    toggle: function () { setDrawerOpen(!drawerState.open); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.ArcadeBurger.init());
  } else {
    window.ArcadeBurger.init();
  }
})();
