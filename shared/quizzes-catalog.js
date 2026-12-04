// Zentraler Katalog für das Quiz-Welten-Untermenü (quizzes.html & Hub-Sammelkarte)
(function () {
  'use strict';

  const QUIZ_CATEGORIES = [
    { id: 'all', label: 'Alle Quizze' },
    { id: 'sport', label: 'Sport & Motorsport' },
    { id: 'aviation_tech', label: 'Luftfahrt & Technik' },
    { id: 'finance_history', label: 'Finanzen & Geschichte' },
    { id: 'lifestyle', label: 'Kino & Lifestyle' },
    { id: 'photo', label: 'Foto- & Exkursions-Quizze' }
  ];

  const QUIZZES = [
    {
      id: 'quiz_fussball',
      href: './games/quiz-fussball/index.html',
      cat: 'sport',
      catLabel: 'Sport &amp; Fankultur · 6 Kategorien',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Fußball – Das große Quiz',
      desc: '375 kuratierte Fragen in 6 Bereichen: Bundesliga &amp; DFB-Pokal, WM &amp; EM, Champions League &amp; Weltfußball, Regeln &amp; Kurioses sowie das große SV Werder Bremen Vereins-Special mit jeweils eigener Bestenliste.',
      accent: '#16a34a',
      glow: 'rgba(22, 163, 74, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="#14532d" stroke="#22c55e" stroke-width="1.8"/>
        <polygon points="20,11 26,15.5 24,22.5 16,22.5 14,15.5" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
        <line x1="20" y1="11" x2="20" y2="4.5" stroke="#86efac" stroke-width="1.4"/>
        <line x1="26" y1="15.5" x2="33.5" y2="12.5" stroke="#86efac" stroke-width="1.4"/>
        <line x1="24" y1="22.5" x2="31" y2="29" stroke="#86efac" stroke-width="1.4"/>
        <line x1="16" y1="22.5" x2="9" y2="29" stroke="#86efac" stroke-width="1.4"/>
        <line x1="14" y1="15.5" x2="6.5" y2="12.5" stroke="#86efac" stroke-width="1.4"/>
        <circle cx="20" cy="20" r="1.5" fill="#22c55e"/>
      </svg>`
    },
    {
      id: 'quiz_american_football',
      href: './games/quiz-american-football/index.html',
      cat: 'sport',
      catLabel: 'Sport &amp; Fankultur · 6 Kategorien',
      featured: true,
      cta: 'Quiz starten →',
      title: 'American Football – Das große NFL-Quiz',
      desc: '375 handverlesene Fragen in 6 Bereichen: Regeln &amp; Taktik, Super Bowl &amp; Historie, Teams &amp; Fankultur, Legenden &amp; Kurioses sowie das Green Bay Packers Special mit jeweils eigener Bestenliste.',
      accent: '#2563eb',
      glow: 'rgba(37, 99, 235, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <g transform="rotate(-30 20 20)">
          <ellipse cx="20" cy="20" rx="17" ry="11" fill="#78350f" stroke="#fbbf24" stroke-width="1.8"/>
          <path d="M7 13.5C8 17 8 23 7 26.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M33 13.5C32 17 32 23 33 26.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="10" y1="20" x2="30" y2="20" stroke="#ffffff" stroke-width="1.6"/>
          <line x1="16" y1="16.5" x2="16" y2="23.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
          <line x1="20" y1="16.5" x2="20" y2="23.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
          <line x1="24" y1="16.5" x2="24" y2="23.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        </g>
      </svg>`
    },
    {
      id: 'quiz_golf',
      href: './games/quiz-golf/index.html',
      cat: 'sport',
      catLabel: 'Sport &amp; Präzision · 4 Kategorien',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Golf – Das große Quiz',
      desc: '300 handverlesene Fragen in 4 Bereichen: Offizielle Regeln (ab 2023) &amp; Etikette, Majors &amp; Legenden, Schläger- &amp; Ball-Technik sowie weltberühmte Plätze mit jeweils eigener Bestenliste.',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="#064e3b" stroke="#10b981" stroke-width="1.8"/>
        <path d="M20 7V29" stroke="#ecfdf5" stroke-width="2" stroke-linecap="round"/>
        <path d="M20 8L29 12.5L20 17Z" fill="#ef4444" stroke="#f87171" stroke-width="1.2" stroke-linejoin="round"/>
        <ellipse cx="20" cy="29" rx="6" ry="2.5" fill="#022c22" stroke="#34d399" stroke-width="1.2"/>
        <circle cx="26" cy="28.5" r="2.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
      </svg>`
    },
    {
      id: 'quiz_mil_air',
      href: './games/quiz-military-aircraft/index.html',
      cat: 'aviation_tech',
      catLabel: 'Militärluftfahrt · Jets &amp; Historie',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Militärflugzeuge Quiz: Kampfjets bis Pionierzeit',
      desc: '75 kuratierte Fragen über moderne Kampfjets (F-22, F-35, Eurofighter, Rafale, Gripen), WK-I/WK-II- &amp; Kalter-Krieg-Legenden (Spitfire, Me 262, SR-71), Bomber/AWACS/Drohnen sowie Radar, Stealth &amp; Luft-Luft-Waffen.',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M20 4L24.5 14L36 23L35 26.5L24.5 23.5L23.5 31L28 34.5V37L20 35L12 37V34.5L16.5 31L15.5 23.5L5 26.5L4 23L15.5 14L20 4Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M20 9.5C21.2 9.5 22 12 22 15.5H18C18 12 18.8 9.5 20 9.5Z" fill="#7dd3fc"/>
        <circle cx="20" cy="36" r="1.8" fill="#fb923c"/>
      </svg>`
    },
    {
      id: 'quiz_airliners',
      href: './games/quiz-airliners/index.html',
      cat: 'aviation_tech',
      catLabel: 'Zivilluftfahrt · Airbus, Boeing &amp; Co.',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Passagierflugzeuge Quiz: A380 bis Concorde',
      desc: '75 kuratierte Fragen zu Widebodies (A350, A380, B777, B787, B747), Narrowbodies &amp; Regionaljets (A320neo, 737, E195-E2, A220), ikonischen Klassikern (Concorde, Ju 52, 707) sowie Avionik, Mantelstromtriebwerken, ETOPS &amp; ATC.',
      accent: '#0ea5e9',
      glow: 'rgba(14, 165, 233, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
        <path d="M33 9L24.5 17.5L32 30L28.5 32.5L19.5 22.5L14 28L15 33L12.5 34.5L9.5 29.5L4.5 26.5L6 24L11 25L16.5 19.5L6.5 10.5L9 7L21.5 14.5L30 6C31.5 4.8 34.2 7.5 33 9Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'quiz_etfs',
      href: './games/quiz-etfs/index.html',
      cat: 'finance_history',
      catLabel: 'Finanzbildung · Weltportfolio (DE)',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Passives Investieren &amp; ETFs Quiz',
      desc: '75 kuratierte Fragen rund um ETF-Mechanik (TER, Tracking Difference, UCITS-Sondervermögen, Swap vs. Physisch), Weltindizes (MSCI ACWI, FTSE All-World, Faktoren), Zinseszins &amp; Entsparphase sowie deutsches Steuerrecht (InvStG, Vorabpauschale, TFS, Pauschbetrag).',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="5" y="7" width="30" height="26" rx="4" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/>
        <path d="M9 27L16 21L22 23.5L30 13" stroke="#a7f3d0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M25.5 13H30V17.5" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="16" cy="21" r="2" fill="#34d399"/>
        <circle cx="22" cy="23.5" r="2" fill="#34d399"/>
      </svg>`
    },
    {
      id: 'quiz_bitcoin',
      href: './games/quiz-bitcoin/index.html',
      cat: 'finance_history',
      catLabel: 'Kryptografie &amp; Geldpolitik · 21 Mio.',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Bitcoin Mega-Quiz: Protokoll bis Lightning',
      desc: '75 kuratierte Fragen zu Bitcoin-Protokoll &amp; Kryptografie (UTXO, ECDSA, Schnorr, Taproot, BIP39), Mining &amp; Konsens (SHA-256, Difficulty, Halving, Block-Header), Layer 2 &amp; Skalierung (Lightning, HTLC, SegWit, BitVM) sowie Historie &amp; Ökonomie (Genesis-Block, 21 Mio., Hard Caps, ETFs).',
      accent: '#f7931a',
      glow: 'rgba(247, 147, 26, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="#7c2d12" stroke="#f7931a" stroke-width="2"/>
        <circle cx="20" cy="20" r="12.5" stroke="#fdba74" stroke-width="1" stroke-dasharray="2 2" opacity="0.65"/>
        <path d="M16 12v16M21.5 10.5v2.5M21.5 27v2.5M18 10.5v2.5M18 27v2.5" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M14.5 13h6.8a3.6 3.6 0 0 1 0 7.2H14.5h7.6a3.8 3.8 0 0 1 0 7.6H14.5" stroke="#fff7ed" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'quiz_porsche',
      href: './games/quiz-porsche/index.html',
      cat: 'aviation_tech',
      catLabel: 'Sportwagen &amp; E-Technik · Weissach',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Porsche &amp; Taycan Quiz (75 Fragen)',
      desc: '75 kuratierte Fragen zu Porsche Allgemein (356, alle 911-Generationen, GT3/GT2 RS, Le Mans &amp; Transaxle) plus Porsche Taycan (800V-Architektur, 2-Gang-Getriebe, 320-kW-Ladekurve, Active Ride &amp; Turbo GT).',
      accent: '#e11d48',
      glow: 'rgba(225, 29, 72, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M5 25c2-5.5 7.5-9 15-9h7.5c4 0 7 2.2 7.5 5.5l-1.5 3.5H5z" fill="#e11d48" stroke="#fda4af" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M12.5 16l5.5-4.5h6l3.5 4.5" fill="#38bdf8" opacity="0.88"/>
        <circle cx="12.5" cy="26" r="3.6" fill="#0f172a" stroke="#f8fafc" stroke-width="1.6"/>
        <circle cx="28.5" cy="26" r="3.6" fill="#0f172a" stroke="#f8fafc" stroke-width="1.6"/>
        <polygon points="21,6 17.5,12 20.5,12 19,16 23.5,10 20.5,10" fill="#fde047"/>
      </svg>`
    },
    {
      id: 'quiz_f1',
      href: './games/quiz-f1/index.html',
      cat: 'sport',
      catLabel: 'Motorsport &amp; Königsklasse · 5 Welten',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Formel 1 – Legenden, Technik &amp; Königsklasse',
      desc: '75 handverlesene Fragen in 5 Welten: Weltmeister &amp; Duelle (Schumacher, Senna, Lauda, Hamilton, Verstappen), Aerodynamik &amp; Hybrid-Antrieb, legendäre Strecken, Regeln &amp; Rennstrategie sowie Traditionsteams &amp; Kurioses.',
      accent: '#ef4444',
      glow: 'rgba(239, 68, 68, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M3 25h7l3.5-7h10l3.5 7h9v2H3v-2z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
        <path d="M13.5 18h9l-2.5-5h-4l-2.5 5z" fill="#ef4444" stroke="#fecaca" stroke-width="1"/>
        <rect x="2" y="22" width="4.5" height="4" rx="1" fill="#1e293b" stroke="#94a3b8" stroke-width="1"/>
        <rect x="33.5" y="19" width="3.5" height="7" rx="1" fill="#dc2626" stroke="#fca5a5" stroke-width="1"/>
        <circle cx="10" cy="27" r="3.5" fill="#0f172a" stroke="#f8fafc" stroke-width="1.5"/>
        <circle cx="27" cy="27" r="3.5" fill="#0f172a" stroke="#f8fafc" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: 'quiz_apple',
      href: './games/quiz-apple/index.html',
      cat: 'aviation_tech',
      catLabel: 'Kultmarke &amp; Technikgeschichte · 5 Welten',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Apple – Produkte, Kult &amp; Technikgeschichte',
      desc: '75 handverlesene Fragen in 5 Welten: iPhone &amp; iPad Meilensteine, Mac &amp; Apple Silicon, Audio &amp; Wearables (iPod, AirPods, Apple Watch), Geschichte &amp; Design (Jobs, Wozniak, Ive, Rams) sowie kuriose Flops &amp; Insider-Wissen.',
      accent: '#0284c7',
      glow: 'rgba(2, 132, 199, 0.32)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M25.5 8c-.2-2.8-2.5-5-5-5-.3 2.9 2.1 5.3 5 5z" fill="#38bdf8"/>
        <path d="M29.5 24.5c-.8 1.8-1.8 3.5-3.2 4.9-1.3 1.3-2.6 2.6-4.5 2.6s-2.4-1.1-4.6-1.1-2.7 1.1-4.5 1.1c-1.9 0-3.3-1.4-4.6-2.8-2.6-2.8-4.5-7.9-4.5-12.4 0-7.2 4.7-11 9.1-11 2.3 0 4.2 1.5 5.7 1.5 1.4 0 3.6-1.6 6.2-1.4 1.1.1 4.2.4 6.2 3.3-5.4 3.2-4.5 9.8 0.4 12.1-.8 2.2-1.9 4.3-3.2 6.2z" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.2"/>
      </svg>`
    },
    {
      id: 'quiz_md11',
      href: './games/quiz-md11/index.html',
      cat: 'aviation_tech',
      catLabel: 'Trijet · Langstrecke &amp; Cargo',
      featured: true,
      cta: 'Quiz starten →',
      title: 'McDonnell Douglas MD-11 Quiz',
      desc: '75 kuratierte Fragen zum legendären Dreistrahler: Split-Winglets &amp; 6-Screen-Glascockpit, das ikonische Nr.-2-Hecktriebwerk im Seitenleitwerk, CF6/PW4460, Lufthansa Cargo („Thank you, MD-11“) &amp; FedEx sowie LSAS &amp; Flugsicherheit.',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M18 6h4l1 10h-6l1-10z" fill="#f59e0b" stroke="#fde68a" stroke-width="1.2"/>
        <circle cx="20" cy="11" r="2.2" fill="#0f172a" stroke="#bae6fd" stroke-width="1.2"/>
        <path d="M5 24l15-5 15 5-2 3-13-2.5L7 27l-2-3z" fill="#e2e8f0" stroke="#38bdf8" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="12" cy="27.5" r="2.6" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.4"/>
        <circle cx="28" cy="27.5" r="2.6" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.4"/>
        <ellipse cx="20" cy="22.5" rx="3.2" ry="4.4" fill="#38bdf8" stroke="#f8fafc" stroke-width="1.3"/>
      </svg>`
    },
    {
      id: 'quiz_naildesign',
      href: './games/quiz-naildesign/index.html',
      cat: 'lifestyle',
      catLabel: 'Maniküre &amp; Pediküre · Studio-Wissen',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Nageldesign Quiz: Finger- &amp; Fußnägel',
      desc: '75 kuratierte Fragen rund um Maniküre &amp; Pediküre: Gel, Acryl, Polygel &amp; Shellac, angesagte Nagelformen &amp; Trends, Podologie &amp; Fußpflege, Anatomie, hartnäckige Mythen sowie Geschichte &amp; Weltrekorde.',
      accent: '#db2777',
      glow: 'rgba(219, 39, 119, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="15.5" y="5" width="9" height="10" rx="2" fill="#1e293b" stroke="#f472b6" stroke-width="1.5"/>
        <path d="M12 18.5C12 16.6 13.6 15 15.5 15H24.5C26.4 15 28 16.6 28 18.5V31.5C28 33.4 26.4 35 24.5 35H15.5C13.6 35 12 33.4 12 31.5V18.5Z" fill="#9d174d" stroke="#fbcfe8" stroke-width="1.6"/>
        <path d="M15.5 22.5C17 20.5 23 20.5 24.5 22.5V30.5C24.5 31.6 23.6 32.5 22.5 32.5H17.5C16.4 32.5 15.5 31.6 15.5 30.5V22.5Z" fill="#f472b6" opacity="0.82"/>
        <circle cx="29.5" cy="10.5" r="1.6" fill="#fde68a"/>
      </svg>`
    },
    {
      id: 'quiz_torten',
      href: './games/quiz-torten/index.html',
      cat: 'lifestyle',
      catLabel: 'Patisserie &amp; Konditorei · Backkunst',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Torten Quiz: Klassiker &amp; Patisserie',
      desc: '75 handverlesene Fragen zu Schwarzwälder, Sacher &amp; Prinzregent, weltweiten Ikonen wie Cheesecake, Pavlova &amp; Opéra sowie Teigen, Buttercremes, Backphysik, Deko-Handwerk &amp; Rekorden.',
      accent: '#e11d48',
      glow: 'rgba(225, 29, 72, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M7 25h26v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z" fill="#f43f5e" stroke="#fda4af" stroke-width="1.4"/>
        <path d="M10 16h20v9H10v-9z" fill="#fb7185" stroke="#fecdd3" stroke-width="1.3"/>
        <path d="M10 21c2.5 1.5 5-1.5 7.5 0s5 1.5 7.5 0 3.5 1 5 0" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="16" cy="11" r="2.2" fill="#be123c"/>
        <circle cx="20" cy="10" r="2.4" fill="#e11d48"/>
        <circle cx="24" cy="11" r="2.2" fill="#be123c"/>
        <path d="M20 7v3" stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M20 5c-.6 0-1 .4-1 .8 0 .8 1 1.4 1 1.4s1-.6 1-1.4c0-.4-.4-.8-1-.8z" fill="#f59e0b"/>
      </svg>`
    },
    {
      id: 'quiz_geburt',
      href: './games/quiz-geburt/index.html',
      cat: 'lifestyle',
      catLabel: 'Schwangerschaft &amp; Geburt · Wissen &amp; Entspannung',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Bewusste Schwangerschaft &amp; sanfte Geburt',
      desc: '75 handverlesene Fragen zu mentaler Geburtsvorbereitung, Wellenatmung, Hormonen (Oxytocin &amp; Endorphine), Beckenbeweglichkeit, Hebammenvorsorge, Wassergeburt &amp; Wochenbett.',
      accent: '#db2777',
      glow: 'rgba(219, 39, 119, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="#fdf2f8" stroke="#f472b6" stroke-width="1.6"/>
        <path d="M20 10C16 14 13 18 13 22C13 25.9 16.1 29 20 29C23.9 29 27 25.9 27 22C27 18 24 14 20 10Z" fill="#f43f5e" opacity="0.85"/>
        <circle cx="20" cy="21" r="3.5" fill="#fef08a"/>
        <path d="M16 23C16 26 18 27.5 20 27.5C22 27.5 24 26 24 23" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'quiz_ai',
      href: './games/quiz-ai/index.html',
      cat: 'aviation_tech',
      catLabel: 'Künstliche Intelligenz',
      featured: true,
      cta: 'Quiz starten →',
      title: 'KI: Entstehung &amp; Funktionsweise Quiz',
      desc: '75 kuratierte Fragen vom Turing-Test &amp; Perzeptron über Backpropagation, Gewichte &amp; Embeddings bis zu Transformern, Self-Attention, RLHF, Diffusion &amp; Hardware.',
      accent: '#8b5cf6',
      glow: 'rgba(139, 92, 246, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <line x1="9" y1="12" x2="20" y2="9" stroke="#a78bfa" stroke-width="1.6"/>
        <line x1="9" y1="12" x2="20" y2="20" stroke="#a78bfa" stroke-width="1.6"/>
        <line x1="9" y1="28" x2="20" y2="20" stroke="#a78bfa" stroke-width="1.6"/>
        <line x1="9" y1="28" x2="20" y2="31" stroke="#a78bfa" stroke-width="1.6"/>
        <line x1="20" y1="9" x2="31" y2="20" stroke="#2dd4bf" stroke-width="1.7"/>
        <line x1="20" y1="20" x2="31" y2="20" stroke="#2dd4bf" stroke-width="1.7"/>
        <line x1="20" y1="31" x2="31" y2="20" stroke="#2dd4bf" stroke-width="1.7"/>
        <circle cx="9" cy="12" r="3" fill="#c4b5fd"/>
        <circle cx="9" cy="28" r="3" fill="#c4b5fd"/>
        <circle cx="20" cy="9" r="3" fill="#8b5cf6" stroke="#ddd6fe" stroke-width="1.2"/>
        <circle cx="20" cy="20" r="3.4" fill="#8b5cf6" stroke="#ddd6fe" stroke-width="1.2"/>
        <circle cx="20" cy="31" r="3" fill="#8b5cf6" stroke="#ddd6fe" stroke-width="1.2"/>
        <circle cx="31" cy="20" r="3.6" fill="#2dd4bf" stroke="#ccfbf1" stroke-width="1.2"/>
      </svg>`
    },
    {
      id: 'quiz_movies',
      href: './games/quiz-movies/index.html',
      cat: 'lifestyle',
      catLabel: 'Kino · Alles ohne RomComs',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Kino &amp; Filme Quiz (ohne RomComs)',
      desc: '75 kuratierte Fragen quer durch Action, Sci-Fi, Thriller, Horror, Drama, Animation &amp; Filmtechnik — von Matrix, Alien &amp; Sieben über Ghibli &amp; Die Verurteilten bis Bullet Time &amp; 70mm IMAX.',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="13" width="28" height="20" rx="3.2" fill="#1e1b2e" stroke="#fb7185" stroke-width="1.8"/>
        <path d="M6 13l28-4-1.2-4.2a1.6 1.6 0 0 0-1.9-1.2L7 7.1A1.6 1.6 0 0 0 5.8 9L6 13z" fill="#e11d48" stroke="#fda4af" stroke-width="1.4"/>
        <path d="M12 6.3l2.2 5.4M20 5.1l2.2 5.4M28 3.9l2.2 5.4" stroke="#fff1f2" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="17,19 26,23.5 17,28" fill="#fbbf24"/>
      </svg>`
    },
    {
      id: 'quiz_egypt',
      href: './games/quiz-egypt/index.html',
      cat: 'finance_history',
      catLabel: 'Geschichte · Ägypten',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Ägyptische Geschichte Quiz',
      desc: '75 kuratierte Fragen aus 5.000 Jahren am Nil: Von Narmer, Djoser &amp; den Pyramiden von Gizeh über Hatschepsut, Tutanchamun &amp; Ramses II. bis zu Kleopatra, Suezkanal und Moderne.',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="29" cy="11" r="4" fill="#fde047" opacity="0.9"/>
        <polygon points="18,8 32,32 4,32" fill="#f59e0b" stroke="#fde68a" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="18,8 32,32 18,32" fill="#b45309" opacity="0.82"/>
        <polygon points="28,17 36,32 20,32" fill="#d97706" stroke="#fde68a" stroke-width="1.1" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'quiz_diving',
      href: './games/quiz-diving/index.html',
      cat: 'sport',
      catLabel: 'Tauchsport · Scuba Diving',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Tauchen &amp; Scuba Diving Quiz',
      desc: '75 kuratierte Fragen zum Gerätetauchen von Open Water bis Divemaster: Atemregler &amp; DIN/INT, Boyle/Dalton/Henry, Nitrox/MOD, Handzeichen, Tarierung &amp; legendäre Tauchspots.',
      accent: '#06b6d4',
      glow: 'rgba(6, 182, 212, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="13" width="24" height="14" rx="5.5" fill="rgba(6,182,212,0.28)" stroke="#38bdf8" stroke-width="2"/>
        <path d="M18 27v-6c0-1.5 1.5-1.5 1.5 0v6" fill="#0ea5e9"/>
        <path d="M32 8v15c0 4-3 6-6 6h-5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <circle cx="13" cy="8" r="2" fill="#7dd3fc"/>
        <circle cx="17" cy="5.5" r="1.4" fill="#bae6fd"/>
      </svg>`
    },
    {
      id: 'quiz_cpus',
      href: './games/quiz-cpus/index.html',
      cat: 'photo',
      catLabel: 'Hardware-Fotos · 25 Jahre',
      featured: true,
      noHighscore: true,
      footerNote: '🔬 Mit Die-Shots & Steckbrief · TULLU-Lizenzlinks',
      cta: 'CPUs testen →',
      title: 'Prozessoren-Quiz (2000–Heute)',
      desc: 'Erkennst du legendäre Prozessoren der letzten 25 Jahre am Foto, Die-Shot oder Package? Vom Athlon „Thunderbird“, Pentium 4 & Core 2 Quad Q6600 bis Ryzen 7 5800X3D, Threadripper & Apple M1.',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="9" y="9" width="22" height="22" rx="4" fill="#0c192c" stroke="#38bdf8" stroke-width="2"/>
        <rect x="14" y="14" width="12" height="12" rx="2" fill="#0284c7" stroke="#bae6fd" stroke-width="1.3"/>
        <path d="M13 5v4M20 5v4M27 5v4M13 31v4M20 31v4M27 31v4M5 13h4M5 20h4M5 27h4M31 13h4M31 20h4M31 27h4" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'quiz_gpus',
      href: './games/quiz-gpus/index.html',
      cat: 'photo',
      catLabel: 'Grafikkarten-Fotos · 25 Jahre',
      featured: true,
      noHighscore: true,
      footerNote: '🎮 GPUs, Die-Shots & Kühler · TULLU-Lizenzlinks',
      cta: 'GPUs testen →',
      title: 'Grafikkarten-Quiz (2000–Heute)',
      desc: '25 Jahre 3D-Beschleuniger im Bild-Quiz: Von 3dfx Voodoo5 5500, GeForce 256, Radeon 9700 Pro & 8800 GTX über R9 290X, GTX 980 Ti & 1080 Ti bis zur Radeon VII & GeForce RTX 3090.',
      accent: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="5" y="11" width="30" height="17" rx="3.5" fill="#18102b" stroke="#c084fc" stroke-width="2"/>
        <circle cx="14" cy="19.5" r="5" fill="#3b0764" stroke="#e9d5ff" stroke-width="1.5"/>
        <circle cx="26" cy="19.5" r="5" fill="#3b0764" stroke="#e9d5ff" stroke-width="1.5"/>
        <path d="M9 28v4h14v-4" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'quiz_phones',
      href: './games/quiz-phones/index.html',
      cat: 'photo',
      catLabel: 'Handys & Smartphones · Fotos',
      featured: true,
      noHighscore: true,
      footerNote: '📱 Vom Nokia 3310 bis zum Foldable · TULLU-Lizenzlinks',
      cta: 'Handys testen →',
      title: 'Handys & Smartphones Quiz (25 Jahre)',
      desc: 'Erkennst du die Kult-Handys & Smartphones der letzten 25 Jahre? Vom Nokia 3310, Ericsson T68m, RAZR V3, N95 & BlackBerry Bold über iPhone 2G/4, HTC Dream (G1) & Nexus 5 bis zum Galaxy Fold.',
      accent: '#2dd4bf',
      glow: 'rgba(45, 212, 191, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="11" y="5" width="18" height="30" rx="4" fill="#0d2629" stroke="#2dd4bf" stroke-width="2"/>
        <rect x="14" y="9" width="12" height="17" rx="1.8" fill="#134e4a" stroke="#99f6e4" stroke-width="1.2"/>
        <circle cx="20" cy="30.5" r="1.8" fill="#5eead4"/>
      </svg>`
    },
    {
      id: 'quiz_pilze_aachen',
      href: './games/quiz-pilze-aachen/index.html',
      cat: 'photo',
      catLabel: 'Pilzbestimmung · Region Aachen',
      featured: true,
      noHighscore: true,
      footerNote: '🍄 Name + Giftigkeits-Check · Ohne Zeitdruck',
      cta: 'Exkursion starten →',
      title: 'Pilz-Sammler-Quiz: Region Aachen & Eifel',
      desc: 'Bild-Quiz für den Aachener Wald (Öcher Bösch), Stolberger Kalktriften, Hürtgenwald & Hohes Venn: Bestimme Pilznamen UND Giftigkeit (Speisepilze, Roh-Giftige, Bitterlinge & tödliche Doppelgänger).',
      accent: '#22c55e',
      glow: 'rgba(34, 197, 94, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M7 21c0-8.5 5.8-14 13-14s13 5.5 13 14H7z" fill="#dc2626" stroke="#fde68a" stroke-width="1.5"/>
        <circle cx="15" cy="14" r="2" fill="#ffffff"/>
        <circle cx="23" cy="12.5" r="1.7" fill="#ffffff"/>
        <circle cx="26.5" cy="17" r="1.5" fill="#ffffff"/>
        <path d="M16 21h8l1.5 11.5c.2 1.4-.9 2.5-2.3 2.5h-6.4c-1.4 0-2.5-1.1-2.3-2.5L16 21z" fill="#fef3c7" stroke="#fde68a" stroke-width="1.4"/>
      </svg>`
    },
    {
      id: 'quiz_swiss_trains',
      href: './games/quiz-swiss-trains/index.html',
      cat: 'photo',
      catLabel: 'Schweizer Eisenbahn · Fotos',
      featured: true,
      noHighscore: true,
      footerNote: '☕ Ohne Zeitdruck · Ohne Highscore',
      cta: 'Entdecken →',
      title: 'Schweizer Eisenbahnloks (ca. 1970–Heute)',
      desc: 'Fotoreise durch 50 Jahre Schweizer Schienengeschichte – von SBB Re 4/4 II, Re 6/6 & BLS Re 4/4 bis Giruno, MIKA & Allegra mit ausführlichem „Was das ist“-Steckbrief.',
      accent: '#ef4444',
      glow: 'rgba(239, 68, 68, 0.24)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <rect x="8" y="7" width="24" height="23" rx="5" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5"/>
        <rect x="11.5" y="10.5" width="17" height="8" rx="2" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.2"/>
        <path d="M20 20.5v5M17.5 23h5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <circle cx="13" cy="26.5" r="1.8" fill="#fde047"/>
        <circle cx="27" cy="26.5" r="1.8" fill="#fde047"/>
        <path d="M12 31l-3 4M28 31l3 4M10 34h20" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'quiz_emob',
      href: './games/quiz-emobility/index.html',
      cat: 'aviation_tech',
      catLabel: 'E-Mobilität & Laden',
      featured: true,
      cta: 'Quiz starten →',
      title: 'E-Mobilität & Tesla Nerd-Quiz',
      desc: '75 kuratierte Fragen zu E-Technik (800V Taycan-Pionier, E-GMP Booster), Tesla-TFF-Insiderwissen (BYD Blade vs. CATL LFP, Octovalve, HW4, MCU, Plaid) &amp; Schnelllade-Protokollen (IEC 61851, ISO 15118, V2–V4).',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="22,7 12,22 19,22 17,33 28,18 21,18" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'quiz_pol',
      href: './games/quiz-politics/index.html',
      cat: 'finance_history',
      catLabel: 'Politik & Ökonomie',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Politik & Ökonomie: Freiheitliches Denken',
      desc: '75 kuratierte Fragen zu Roland Baader („Geldsozialismus“, Wohlstand durch Innovation &amp; weniger Umverteilung), Österreichischer Schule (Mises, Hayek, Cantillon, Bastiat) &amp; Denkschulen im Vergleich.',
      accent: '#fbbf24',
      glow: 'rgba(251, 191, 36, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M20 7v24M11 31h18M9 13h22" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
        <path d="M9 13l-4 8h8l-4-8zM31 13l-4 8h8l-4-8z" fill="rgba(251,191,36,0.35)" stroke="#fbbf24" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'quiz_hist',
      href: './games/quiz-history/index.html',
      cat: 'finance_history',
      catLabel: 'Geschichte',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Geschichte & Weltereignisse',
      desc: '75 historische Meilensteine von Antike &amp; Mittelalter über Neuzeit &amp; Industrialisierung bis zum 20. Jahrhundert (u. a. 1848, Währungsreform 1948, Zwei-plus-Vier &amp; Mauerfall).',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.28)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <polygon points="20,5 6,13 34,13" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="8" y="29" width="24" height="4" rx="1.5" fill="#d97706"/>
        <path d="M12 13v16M20 13v16M28 13v16" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'quiz_china',
      href: './games/quiz-china/index.html',
      cat: 'finance_history',
      catLabel: 'Neuere Geschichte · China',
      featured: true,
      cta: 'Quiz starten →',
      title: 'Neuere Chinesische Geschichte Quiz',
      desc: '75 kuratierte Fragen vom Umbruch im späten Qing-Reich über Republik 1911 &amp; Mao-Ära bis zu Deng Xiaopings Reformen, Sonderwirtschaftszonen &amp; China im 21. Jahrhundert.',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.26)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M7 14c4-4 8-6 13-6s9 2 13 6" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
        <path d="M9 14h22M13 14v15M27 14v15M9 29h22" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="20" cy="21" r="3.6" fill="rgba(244,63,94,0.45)" stroke="#fbbf24" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: 'quiz',
      href: './games/quiz/index.html',
      cat: 'finance_history',
      catLabel: 'Allgemeinwissen',
      cta: 'Quiz starten →',
      title: 'Quiz Arena: Klassik',
      desc: 'Das schnelle Wissensquiz mit entspanntem 25s-Zeitbonus (oder ohne Zeitlimit): 12 Fragen/Runde, Anti-Wiederholungsschutz &amp; „Mega-Mix“ aus allen 9 Themenwelten (675 Fragen) mit Streak-Multiplikator.',
      accent: '#2dd4bf',
      glow: 'rgba(45, 212, 191, 0.24)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <polygon points="20,4 33,20 20,36 7,20" fill="url(#qg)" stroke="#fde68a" stroke-width="1.6"/>
        <path d="M17.5 15.5c0-1.6 1.2-2.7 2.8-2.7 1.7 0 2.8 1.1 2.8 2.5 0 1.4-.9 2-2.1 2.8-.9.6-1.2 1.1-1.2 2.2v.6M19.8 24.8v1.2" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
        <defs><linearGradient id="qg" x1="7" y1="4" x2="33" y2="36"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f97316"/></linearGradient></defs>
      </svg>`
    }
  ];

  const HIDDEN_QUIZZES = [
    {
      id: 'quiz_waldgarten',
      href: './games/quiz-waldgarten/index.html',
      cat: 'lifestyle',
      catLabel: 'Natur &amp; Historie · Heideblick',
      featured: true,
      hidden: true,
      unlisted: true,
      cta: 'Quiz starten →',
      title: 'Waldgarten Quiz · Schwarzenburg (Heideblick)',
      desc: '75 kuratierte Fragen zu heimischen Vögeln, Kranichzug, Rothirschbrunft, Wölfen, Kiefernwald, Pilzen, Waldgarten-Gärtnern &amp; der Geschichte von Schwarzenburg (Heideblick).',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M20 5C13.5 5 8 10.5 8 18C8 23.5 12.5 28 18 30.5V35H22V30.5C27.5 28 32 23.5 32 18C32 10.5 26.5 5 20 5Z" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/>
        <path d="M20 12V28M15 18L20 23M25 18L20 23" stroke="#a7f3d0" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="20" cy="11" r="2" fill="#fbbf24"/>
      </svg>`
    },
    {
      id: 'quiz_napoli72h',
      href: './games/quiz-napoli72h/index.html',
      cat: 'lifestyle',
      catLabel: 'Pizza-Handwerk &amp; Kulinarik · Aachen',
      featured: true,
      hidden: true,
      unlisted: true,
      cta: 'Quiz starten →',
      title: 'Napoli72H Pizza-Quiz (Aachen)',
      desc: '75 kuratierte Fragen rund um authentische neapolitanische Pizza, 72h-Teigfermentation, San-Marzano-Tomaten, 485°C-Kuppelöfen &amp; das Frankenberger Viertel.',
      accent: '#ea580c',
      glow: 'rgba(234, 88, 12, 0.30)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L34 32C34 32 27.5 35 20 35C12.5 35 6 32 6 32L20 6Z" fill="#7c2d12" stroke="#f97316" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="20" cy="18" r="2.8" fill="#ef4444"/>
        <circle cx="15" cy="25" r="2.4" fill="#ef4444"/>
        <circle cx="24" cy="26" r="2.2" fill="#ef4444"/>
        <circle cx="19" cy="29" r="1.6" fill="#22c55e"/>
        <circle cx="22.5" cy="21.5" r="1.4" fill="#fef08a"/>
      </svg>`
    },
    {
      id: 'quiz_herr_tutto',
      href: './games/quiz-herr-tutto/index.html',
      cat: 'lifestyle',
      catLabel: 'Italienische Küche · Eilendorf',
      featured: true,
      hidden: true,
      unlisted: true,
      cta: 'Admin-Quiz öffnen →',
      title: 'Herr Tutto Quiz · Eilendorf',
      desc: 'Verstecktes Restaurant-Quiz für Herr Tutto (Aachen-Eilendorf): 7 Fragen zu Modenas Tradition, Postkarten, Pizza, Pasta, Black Angus &amp; der Von-Coels-Straße.',
      accent: '#111111',
      glow: 'rgba(17, 17, 17, 0.24)',
      icon: `<svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="#ffffff" stroke="#111111" stroke-width="2"/>
        <path d="M12.5 23L15.5 13Q20 15 24.5 13L27.5 23Z" fill="#111111"/>
        <ellipse cx="20" cy="24.5" rx="11.5" ry="2.6" fill="#111111"/>
      </svg>`
    }
  ];

  window.ARCADE_QUIZZES = {
    categories: QUIZ_CATEGORIES,
    items: QUIZZES,
    hiddenItems: HIDDEN_QUIZZES,
    poolTotal: 2646
  };
})();
