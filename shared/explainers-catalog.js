// Zentraler Katalog für das 3D-Technik-Explainer-Untermenü (explainers.html & Hub-Vorschau)
(function () {
  'use strict';

  const EXPLAINER_CATEGORIES = [
    { id: 'all', label: 'Alle 3D-Explainer' },
    { id: 'aviation', label: 'Luftfahrt' },
    { id: 'energy', label: 'Energie & Antrieb' },
    { id: 'rail', label: 'Schienen & Bahn' },
    { id: 'alpine', label: 'Alpin & Spezial' }
  ];

  const EXPLAINERS = [
    {
      id: 'nimitz_carrier',
      href: './games/nimitz-carrier/index.html',
      category: 'aviation',
      categoryLabel: 'Luftfahrt',
      icon: '⚓',
      title: 'USS Nimitz (CVN-68)',
      fullTitle: 'USS Nimitz (CVN-68) – 3D-Technik-Explainer & Trägerlandung',
      subtitle: '333 m Flugzeugträger · Katapult, Fangseile & Phalanx-CIWS-Raketenabwehr',
      desc: 'Erlebe den Atom-Flugzeugträger im 1:1-Maßstab mit F-14D Super Tomcat: 9°-Winkeldeck, X-Ray-Unterdeck mit A4W-Reaktoren, C-13-Katapult & Mk-7-Fangseilen, spielbare Trägerlandung mit IFLOLS Meatball sowie aktive Mk-15-Phalanx-CIWS-Raketenabwehr (Radar-Automatik & manuelles Zielen).',
      preview: './shared/explainer-previews/nimitz-carrier.webp?v=0.2.0',
      previewAlt: '3D-Ansicht der USS Nimitz (CVN-68) auf hoher See mit Clipper-Bug, Haze-Grey-Rumpf, 9°-Winkeldeck, F-14D Super Tomcat und Kielwasser',
      accent: '#0284c7',
      glow: 'rgba(2, 132, 199, 0.34)',
      specs: ['332,8 m · 100.020 t', 'X-Ray Reaktor & C-13', 'Landen & CIWS-Abwehr'],
      chips: ['9°-Winkeldeck', 'Dampfkatapult C-13', 'Phalanx-CIWS-Abwehr', 'Spiel-Modus'],
      cta: '3D-Träger starten →'
    },
    {
      id: 'f14_tomcat',
      href: './games/f14-tomcat/index.html',
      category: 'aviation',
      categoryLabel: 'Luftfahrt',
      icon: '✈️',
      title: 'F-14D Super Tomcat',
      fullTitle: 'Grumman F-14D Super Tomcat – 3D-Technik-Explainer',
      subtitle: 'Mach 2,34 · Bewaffnung, Fox-3-Abschuss & direkte Schwenkflügel',
      desc: 'Wähle 4 Waffen-Loadouts (AIM-54 Phoenix, Sparrow, Sidewinder & Bombcat), feuere interaktiv Raketen („Fox 3“) mit Rauchspur ab und steuere die Schwenkflügel (20°–75°) direkt im HUD – samt M61A1 Vulcan, AIC-Lufteinläufen und F110-Längsschnitt.',
      preview: './shared/explainer-previews/f14-tomcat.webp?v=0.5.0',
      previewAlt: '3D-Front-3/4-Ansicht der Grumman F-14D Super Tomcat im Kurvenflug von schräg unten mit 45°-Schwenkflügeln, CAP-2-2-2-Bewaffnung (AIM-54 Phoenix, Sparrow, Sidewinder, Zusatztanks) und dunklen Lufteinläufen',
      accent: '#2563eb',
      glow: 'rgba(37, 99, 235, 0.34)',
      specs: ['4 Loadouts · Fox 3', 'Direkte 20°–75° Flügel', 'M61A1 & 2× F110'],
      chips: ['AIM-54 Phoenix', 'Raketenabschuss', 'Schwenkflügel-HUD', 'F110 Längsschnitt'],
      cta: '3D-Tomcat starten →'
    },
    {
      id: 'wind_turbine',
      href: './games/wind-turbine/index.html',
      category: 'energy',
      categoryLabel: 'Energie & Antrieb',
      icon: '🌬️',
      title: 'Windkraftanlage 3D',
      fullTitle: 'Windkraftanlage 3D – Interaktiver Explainer',
      subtitle: '3,6-MW-Küstenanlage · Aerodynamik & Triebstrang',
      desc: 'Erlebe in Echtzeit-3D, wie Windkraft zu Netzstrom wird: Cutaway-Maschinenhaus, Planetengetriebe, Azimutnachführung, Blattspitzenwirbel, Betz-Messung & Froude-Tour.',
      preview: './shared/explainer-previews/wind-turbine.webp',
      previewAlt: '3D-Vorschau der Windkraftanlage an der Küste mit drehendem Rotor und Windströmung',
      accent: '#0ea5e9',
      glow: 'rgba(14, 165, 233, 0.30)',
      specs: ['3,6 MW Nennleistung', '12 Baugruppen', '6-Schritte-Tour'],
      chips: ['Cutaway & X-Ray', 'Spitzenwirbel', 'Leistungskurve P(v)', 'Sturmstopp'],
      cta: '3D-Anlage starten →'
    },
    {
      id: 'combustion_engine',
      href: './games/combustion-engine/index.html',
      category: 'energy',
      categoryLabel: 'Energie & Antrieb',
      icon: '🔥',
      title: 'Verbrennungsmotor 3D',
      fullTitle: 'Verbrennungsmotor 3D – Interaktiver Explainer',
      subtitle: 'Otto & Diesel · R4, R6, Boxer-4, Boxer-6, V6, V8, W16 & V16',
      desc: 'Vom 4-Takt-Reihenvierzylinder über 6-Zylinder-Boxer bis zum 8,0-l-W16 Quad-Turbo & 9.000-U/min-V16: bewegter Ventiltrieb, Gas- & Flammenfronten, VTG-Turbolader & interaktive Muschelkurve.',
      preview: './shared/explainer-previews/combustion-engine.webp',
      previewAlt: '3D-Vorschau des Verbrennungsmotors mit Schnittansicht, Kolben, Ventilen und Turbolader',
      accent: '#ea580c',
      glow: 'rgba(234, 88, 12, 0.30)',
      specs: ['8 Bauformen', 'VTG & Quad-Turbo', 'Live-Muschelkurve'],
      chips: ['Cutaway & X-Ray', 'Gasstrom & Flamme', 'Prüfstand', 'VTG-Detail'],
      cta: '3D-Motor starten →'
    },
    {
      id: 'big_boy',
      href: './games/big-boy/index.html',
      category: 'rail',
      categoryLabel: 'Schienen & Bahn',
      icon: '🚂',
      title: 'Union Pacific Big Boy 4014',
      fullTitle: 'Union Pacific Big Boy 4014 – 3D-Technik-Explainer',
      subtitle: '4-8-8-4-Gelenkdampflok · 4 Frischdampfzylinder',
      desc: 'Die größte betriebsfähige Dampflok der Welt in Echtzeit-3D: exakte Walschaerts-Steuerung, Kessel- & Zylinderschnitt, 20°-Kurvengelenk und Live-p-V-Diagramm.',
      preview: './shared/explainer-previews/big-boy.webp',
      previewAlt: 'Union Pacific Big Boy 4014 mit Tender auf einer Fachwerkbrücke und Spiegelung im Fluss',
      accent: '#d97706',
      glow: 'rgba(217, 119, 6, 0.30)',
      specs: ['4-8-8-4 Gelenklok', 'Interaktive Tour führt durch viele technische Details', '20°-Kurvenfahrt'],
      chips: ['Kesselschnitt', 'Walschaerts', 'p-V-Diagramm', 'Dampf-Audio'],
      cta: '3D-Dampflok starten →'
    },
    {
      id: 'pistenbully_800w',
      href: './games/pistenbully-800w/index.html',
      category: 'alpine',
      categoryLabel: 'Alpin & Spezial',
      icon: '❄️',
      title: 'PistenBully 800 W',
      fullTitle: 'PistenBully 800 W – 3D-Steilhang-Simulation',
      subtitle: '540-PS-Steilhang-Pistenraupe · bis 45° / 100 %',
      desc: 'Pistenpräparierung am extremen Steilhang: 450-bar-Hydrostatik-X-Ray, 4,7-t-Seilwinde, 12-Wege-Schild, AlpinFlexFräse mit Cord-Finisher, SNOWsat-Heatmap & Hangphysik.',
      preview: './shared/explainer-previews/pistenbully-800w.webp',
      previewAlt: '3D-Vorschau des PistenBully 800 W am steilen Schneehang mit Schild, Seilwinde und Fräse',
      accent: '#c8102e',
      glow: 'rgba(200, 16, 46, 0.30)',
      specs: ['540 PS · 450 bar', '45° Steilhang', '8-Stationen-Tour'],
      chips: ['Hydraulik-X-Ray', 'Schnee-Mikroskop', '4,7-t-Winde', 'SNOWsat'],
      cta: '3D-Pistenraupe starten →'
    },
    {
      id: 'gondola_station',
      href: './games/gondola-station/index.html',
      category: 'alpine',
      categoryLabel: 'Alpin & Spezial',
      icon: '🚡',
      title: '2-Etagen-Funitel (Galzigbahn)',
      fullTitle: '2-Etagen-Funitel – 4 Riesenräder & Doppelseil 3D',
      subtitle: '4 Vertikal-Riesenräder · 4 parallele Förderseile',
      desc: 'Hochmoderne 2-Etagen-Funitel-Talstation nach dem Vorbild St. Anton: 4 gigantische 8,56-m-Riesenräder, Level Walk-In EG, 24er-Kabinen, 112-kN-Federklemmen & Nothalt-Demo.',
      preview: './shared/explainer-previews/gondola-station.webp?v=0.4.1',
      previewAlt: 'Helle Tageslicht-3D-Vorschau der 2-Etagen-Funitel-Gondelstation mit vier roten 8,56-m-Riesenrädern, Kabinen und verschneiter Alpenlandschaft',
      accent: '#2563eb',
      glow: 'rgba(37, 99, 235, 0.30)',
      specs: ['4× Ø 8,56 m Räder', '112 kN Klemmen', '8-Stationen-Tour'],
      chips: ['Doppelseil-Funitel', 'Klemmen-Makro', 'DirectDrive-X-Ray', 'Nothalt-Demo'],
      cta: '3D-Seilbahn starten →'
    }
  ];

  window.ARCADE_EXPLAINERS = {
    categories: EXPLAINER_CATEGORIES,
    items: EXPLAINERS
  };
})();
