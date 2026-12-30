// Public release history. Releases are grouped by app, newest version first within each app.
const arcadeReleases = {
  apps: {
    arcade: { title: "HunterJoe Arcade", href: "./index.html", kind: "arcade" },
    wind_turbine: { title: "Windkraftanlage 3D – Interaktiver Explainer", href: "./games/wind-turbine/index.html", kind: "game" },
    combustion_engine: { title: "Verbrennungsmotor 3D – Interaktiver Explainer", href: "./games/combustion-engine/index.html", kind: "game" },
    big_boy: { title: "Union Pacific Big Boy 4014 – 3D-Technik-Explainer", href: "./games/big-boy/index.html", kind: "game" },
    pistenbully_800w: { title: "PistenBully 800 W – 3D-Steilhang-Simulation", href: "./games/pistenbully-800w/index.html", kind: "game" },
    gondola_station: { title: "2-Etagen-Funitel – 4 Riesenräder & Doppelseil 3D", href: "./games/gondola-station/index.html", kind: "game" },
    f14_tomcat: { title: "Grumman F-14D Super Tomcat – 3D-Technik-Explainer", href: "./games/f14-tomcat/index.html", kind: "game" },
    nimitz_carrier: { title: "USS Nimitz (CVN-68) – 3D-Technik-Explainer & Trägerlandung", href: "./games/nimitz-carrier/index.html", kind: "game" },
    podracer: { title: "Canyon Podracer 3D", href: "./games/podracer/index.html", kind: "game" },
    eroadtrip: { title: "e-Roadtrip: Pixel Europe", href: "./games/e-roadtrip/index.html", kind: "game" },
    solitaire3d: { title: "3D Spider Solitär (4 Farben)", href: "./games/solitaire3d/index.html", kind: "game" },
    minesweeper_3d_prompt_test: { title: "Minesweeper 3d prompt Version", href: "./games/minesweeper-3d-prompt-test/index.html", kind: "game" },
    minesweeper: { title: "Minesweeper 3D – Tech Demo KI-Agent", href: "./games/minesweeper/index.html", kind: "game" },
    roadster: { title: "Hyper-Roadster", href: "./games/roadster/index.html", kind: "game" },
    zombie: { title: "Zombie Horde: Gate Runner", href: "./games/zombie/index.html", kind: "game" },
    tower: { title: "Bastion Tower Defense", href: "./games/tower/index.html", kind: "game" },
    p2048: { title: "2048 Prism", href: "./games/2048/index.html", kind: "game" },
    p2048_expert: { title: "2048 Prism Expert", href: "./games/2048-expert/index.html", kind: "game" },
    hexaprism: { title: "HexaPrism", href: "./games/hexaprism/index.html", kind: "game" },
    quiz_fussball: { title: "Fußball – Das große Quiz", href: "./games/quiz-fussball/index.html", kind: "quiz" },
    quiz_pferde: { title: "Pferde – Das große XXL-Quiz", href: "./games/quiz-pferde/index.html", kind: "quiz" },
    quiz_kaffee: { title: "Kaffee – Das große XXL-Quiz", href: "./games/quiz-kaffee/index.html", kind: "quiz" },
    quiz_american_football: { title: "American Football – Das große NFL-Quiz", href: "./games/quiz-american-football/index.html", kind: "quiz" },
    quiz_golf: { title: "Golf – Das große Quiz", href: "./games/quiz-golf/index.html", kind: "quiz" },
    quiz_mil_air: { title: "Militärflugzeuge Quiz: Kampfjets bis Pionierzeit", href: "./games/quiz-military-aircraft/index.html", kind: "quiz" },
    quiz_airliners: { title: "Passagierflugzeuge Quiz: A380 bis Concorde", href: "./games/quiz-airliners/index.html", kind: "quiz" },
    quiz_etfs: { title: "Passives Investieren & ETFs Quiz", href: "./games/quiz-etfs/index.html", kind: "quiz" },
    quiz_bitcoin: { title: "Bitcoin Mega-Quiz: Protokoll bis Lightning", href: "./games/quiz-bitcoin/index.html", kind: "quiz" },
    quiz_porsche: { title: "Porsche & Taycan Quiz (75 Fragen)", href: "./games/quiz-porsche/index.html", kind: "quiz" },
    quiz_f1: { title: "Formel 1 – Legenden, Technik & Königsklasse", href: "./games/quiz-f1/index.html", kind: "quiz" },
    quiz_apple: { title: "Apple – Produkte, Kult & Technikgeschichte", href: "./games/quiz-apple/index.html", kind: "quiz" },
    quiz_md11: { title: "McDonnell Douglas MD-11 Quiz", href: "./games/quiz-md11/index.html", kind: "quiz" },
    quiz_naildesign: { title: "Nageldesign Quiz: Finger- & Fußnägel", href: "./games/quiz-naildesign/index.html", kind: "quiz" },
    quiz_torten: { title: "Torten Quiz: Klassiker & Patisserie", href: "./games/quiz-torten/index.html", kind: "quiz" },
    quiz_geburt: { title: "Bewusste Schwangerschaft & sanfte Geburt", href: "./games/quiz-geburt/index.html", kind: "quiz" },
    quiz_ai: { title: "KI: Entstehung & Funktionsweise Quiz", href: "./games/quiz-ai/index.html", kind: "quiz" },
    quiz_movies: { title: "Kino & Filme Quiz (ohne RomComs)", href: "./games/quiz-movies/index.html", kind: "quiz" },
    quiz_egypt: { title: "Ägyptische Geschichte Quiz", href: "./games/quiz-egypt/index.html", kind: "quiz" },
    quiz_diving: { title: "Tauchen & Scuba Diving Quiz", href: "./games/quiz-diving/index.html", kind: "quiz" },
    quiz_cpus: { title: "Prozessoren-Quiz (2000–Heute)", href: "./games/quiz-cpus/index.html", kind: "quiz" },
    quiz_gpus: { title: "Grafikkarten-Quiz (2000–Heute)", href: "./games/quiz-gpus/index.html", kind: "quiz" },
    quiz_phones: { title: "Handys & Smartphones Quiz (25 Jahre)", href: "./games/quiz-phones/index.html", kind: "quiz" },
    quiz_pilze_aachen: { title: "Pilz-Sammler-Quiz: Region Aachen & Eifel", href: "./games/quiz-pilze-aachen/index.html", kind: "quiz" },
    quiz_swiss_trains: { title: "Schweizer Eisenbahnloks (ca. 1970–Heute)", href: "./games/quiz-swiss-trains/index.html", kind: "quiz" },
    quiz_emob: { title: "E-Mobilität & Tesla Nerd-Quiz", href: "./games/quiz-emobility/index.html", kind: "quiz" },
    quiz_pol: { title: "Politik & Ökonomie: Freiheitliches Denken", href: "./games/quiz-politics/index.html", kind: "quiz" },
    quiz_hist: { title: "Geschichte & Weltereignisse", href: "./games/quiz-history/index.html", kind: "quiz" },
    quiz_china: { title: "Neuere Chinesische Geschichte Quiz", href: "./games/quiz-china/index.html", kind: "quiz" },
    quiz: { title: "Quiz Arena: Klassik", href: "./games/quiz/index.html", kind: "quiz" },
  },
  releases: [
    {
      app: "arcade",
      author: "Joe",
      version: "0.18.0",
      date: "2026-12-30",
      type: "feature",
      title: "Bestenlisten-Eintrag direkt nach Rundenende auch ohne Login",
      highlights: [
        "Alle 33 Quizze zeigen auf dem Ergebnisbildschirm jetzt direkt ein Eingabefeld, um ohne Login und ohne Account-Verknüpfung einen Namen für die Bestenliste einzutragen.",
        "Im globalen Bestenlisten-Fenster aller Spiele und Quizze gibt es nun ebenfalls eine direkte Namenseingabe für Gäste mit sofortiger Aktualisierung der Rangliste.",
        "Nach einer Runde bleibt die Namensänderung jetzt 30 Minuten lang möglich und aktualisiert bei Themen-Quizzen sowohl die Kategorie- als auch die Gesamt-Bestenliste."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      model: "Neon",
      version: "0.17.0",
      date: "2026-12-30",
      type: "feature",
      title: "Neues XXL-Kaffee-Quiz mit 375 Fragen auf Deutsch & Englisch",
      highlights: [
        "Neues großes Kaffee-Quiz mit fünf Themenwelten (Herkunft, Röstung & Sensorik, Espresso, Filterkaffee & Wasser, Kaffeekultur) sowie XXL-Mix in der Quiz-Übersicht und im Seitenmenü integriert.",
        "Vollständig zweisprachig (DE/EN) inklusive englischer Oberfläche und aller 375 Fragen direkt zum Start verfügbar.",
        "Eigenes Vorschaubild, sechs getrennte Bestenlisten sowie aktualisierte Sitemap und Quiz-Zähler (30 öffentliche Quizze, 3.396 Fragen)."
      ]
    },
    {
      app: "quiz_kaffee",
      author: "Joe",
      model: "Neon",
      version: "0.1.0",
      date: "2026-12-30",
      type: "feature",
      title: "Erste Version",
      highlights: [
        "Fünf eigenständige Themenwelten plus XXL-Mix mit insgesamt 375 handverlesenen Fachfragen zu Herkunft, Röstung, Espresso, Filterkaffee & Kaffeekultur.",
        "Direkt komplett zweisprachig auf Deutsch und Englisch spielbar — 12 zufällige Fragen pro Runde ohne Wiederholung, direkte Erklärungen und umschaltbarer Zeitbonus.",
        "Eigene Bestenliste je Themenwelt sowie vollständige Unterstützung für helles und dunkles Design."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      version: "0.16.0",
      date: "2026-12-30",
      type: "feature",
      title: "Englische Sprachunterstützung (DE/EN) für die gesamte Arcade",
      highlights: [
        "Neuer DE/EN-Sprachumschalter in Kopfzeile und Menü mit Deutsch als Standard; Englisch wird erst bei Auswahl nachgeladen.",
        "Startseite, Übersichten, Rechtliches (mit Hinweis auf die verbindliche deutsche Fassung) sowie alle 7 3D-Technik-Explainer sind jetzt auch auf Englisch nutzbar.",
        "Alle 10 eigenständigen Spiele sowie alle 29 öffentlichen Quizzes mit 3.021 Fragen stehen vollständig auf Englisch bereit."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      model: "Neon",
      version: "0.15.2",
      date: "2026-12-26",
      type: "patch",
      title: "Alle Webfonts lokal gehostet (kein externer Google-Fonts-Abruf)",
      highlights: [
        "Alle Schriftarten (Outfit, Plus Jakarta Sans und Modulspezifische Schriften unter OFL 1.1) werden jetzt als lokale WOFF2-Dateien direkt vom eigenen Server geladen.",
        "Alle externen Google-Fonts-Verbindungen entfernt, die Content-Security-Policy auf lokale Schrift- und Stilquellen verschärft und die Datenschutzerklärung entsprechend aktualisiert."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      model: "Neon",
      version: "0.15.1",
      date: "2026-12-26",
      type: "patch",
      title: "Impressum-Markenhinweis, aktualisierte Datenschutzerklärung & einheitliche Rechtliches-Footer",
      highlights: [
        "Impressum um einen klaren Hinweis zu Marken-, Produkt- und Urheberrechten sowie prozeduralen 3D-Modellen ergänzt.",
        "Datenschutzerklärung exakt auf die tatsächlich genutzten Dienste (GitHub Pages, Cloudflare Workers/D1, Cloudflare Turnstile, Google Fonts, Telegram-Benachrichtigungen, lokale Bibliotheken & Bilder) abgestimmt.",
        "Direkte Links zu Impressum und Datenschutz einheitlich auch auf allen 3D-Explainern, Foto-Quizzes und in Canyon Podracer 3D ergänzt."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      model: "Neon",
      version: "0.15.0",
      date: "2026-12-26",
      type: "feature",
      title: "Klarere Startseite & aufgeräumte 3D-Explainer-Übersicht ohne Doppelungen",
      highlights: [
        "Alle drei Bereiche (3D-Explainer, Browser-Games und Quiz-Welten) stehen jetzt direkt oben auf der Startseite und sind auch auf dem Smartphone sofort vollständig im Blick.",
        "Neuer gemischter Direktstart-Bereich mit sechs vollflächig klickbaren Highlights aus allen drei Welten sowie eine globale Schnellsuche über alle 47 Inhalte.",
        "Aufgeräumte 3D-Explainer-Übersicht ohne doppelte Vorschau-Bühne: jedes der sieben 3D-Modelle erscheint genau einmal und startet zuverlässig bei jedem Klick auf Bild oder Karte.",
        "Kopfzeile entschlackt, damit alle vier Bereichs-Tabs auch auf schmalen Smartphone-Displays vollständig ohne Abschneiden sichtbar sind."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      model: "Neon",
      version: "0.14.0",
      date: "2026-12-25",
      type: "feature",
      title: "Neue Startseite mit 3D-Hero-Bühne, Direktstart & Quiz-Schnellsuche",
      highlights: [
        "Neue Startseite mit großer 3D-Hero-Bühne und direktem Umschalter für USS Nimitz, F-14D Super Tomcat und Big Boy 4014.",
        "Aufgeräumte Kopfzeile mit integrierter Bereichs-Navigation sowie drei ruhigeren Bereichskarten mit großen 16:9-Vorschauen.",
        "Neue Direktstart-Leiste für einen 1-Klick-Einstieg in beliebte Spiele und Quizze sowie integrierte Quiz-Schnellsuche mit Kategorie-Filtern.",
        "Präzisere Technik-Metadaten in Festbreitenziffern sowie verfeinerte Darstellung im hellen und dunklen Modus auf Desktop und Smartphone."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      version: "0.13.0",
      date: "2026-12-18",
      type: "feature",
      title: "Neues XXL-Pferde-Quiz mit 375 Fragen",
      highlights: [
        "Neues großes Pferde-Quiz mit fünf Themenwelten und XXL-Mix in der Quiz-Übersicht und im Seitenmenü integriert.",
        "Eigenes Vorschaubild sowie sechs getrennte Bestenlisten für alle Themenwelten ergänzt.",
        "Sitemap, Feedback-Ziele und Gesamtzahl der öffentlichen Quizfragen auf 3.021 aktualisiert."
      ]
    },
    {
      app: "quiz_pferde",
      author: "Joe",
      model: "Neon",
      version: "0.1.1",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_pferde",
      author: "Joe",
      version: "0.1.0",
      date: "2026-12-18",
      type: "feature",
      title: "Erste Version",
      highlights: [
        "Fünf eigenständige Themenwelten plus XXL-Mix mit insgesamt 375 handverlesenen Fachfragen für Pferdefans.",
        "12 zufällige Fragen pro Runde ohne Wiederholung, direkte Erklärungen und umschaltbarer Zeitbonus.",
        "Eigene Bestenliste je Themenwelt sowie vollständige Unterstützung für helles und dunkles Design."
      ]
    },
    {
      app: "arcade",
      author: "Joe",
      version: "0.12.5",
      date: "2026-12-06",
      type: "patch",
      title: "Globale Android-/Mobile-WebGL-Stabilität für alle 3D-Modelle",
      highlights: [
        "Neues gemeinsames WebGL-Recovery-Modul sichert prozedurale 3D-Texturen gegen das Leeren im Hintergrund auf Android Chrome ab.",
        "Sauberes Pausieren, automatisches Wiederherstellen von Licht, Schatten und Effekten sowie eine 3-Sekunden-Schutzfrist nach Tab- und App-Wechseln in allen 3D-Spielen und Explainers."
      ]
    },
    {
      app: "arcade", version: "0.12.4", date: "2026-12-06", type: "patch", title: "Neues F-14D-Vorschaubild & aktualisierte Beschreibung für Bewaffnung und Raketenabschuss",
      author: "Joe",
      highlights: [
        "Vorschaukarte und Beschreibung der F-14D Super Tomcat um Waffen-Loadouts, interaktiven Fox-3-Raketenabschuss und direkte Schwenkflügel-Steuerung ergänzt.",
        "Neues 3D-Vorschaubild der F-14D im Kurvenflug von schräg unten mit CAP-2-2-2-Bewaffnung und versiegelten Lufteinläufen eingebunden.",
      ],
    },
    {
      app: "arcade", version: "0.12.3", date: "2026-12-06", type: "patch", title: "Beschreibung der USS Nimitz um aktive Phalanx-CIWS-Raketenabwehr ergänzt",
      author: "Joe",
      highlights: [
        "Kachel- und Übersichtstext der USS Nimitz (CVN-68) nennen jetzt auch die aktive Mk-15-Phalanx-CIWS-Raketenabwehr (Radar-Automatik & manuelles Zielen).",
      ],
    },
    {
      app: "arcade", version: "0.12.2", date: "2026-12-06", type: "patch", title: "Aktualisierte 3D-Vorschaubilder für Nimitz, F-14D & Galzigbahn",
      author: "Joe",
      highlights: [
        "Neue, helle 3D-Vorschaubilder für 2-Etagen-Funitel (Galzigbahn im alpinen Tageslicht mit freiem Blick auf alle 4 roten 8,56-m-Riesenräder), F-14D Super Tomcat (im Höhenflug über dem Alpen-Fjord) und USS Nimitz (CVN-68) mit neuem Clipper-Bug.",
      ],
    },
    {
      app: "arcade", version: "0.12.1", date: "2026-12-05", type: "patch", title: "Aktualisiertes 3D-Vorschaubild für PistenBully 800 W",
      author: "Joe", model: "Neon",
      highlights: [
        "Vorschaubild in der 3D-Explainer-Übersicht auf das überarbeitete PistenBully-800-W-Modell (v0.2.0) aktualisiert.",
      ],
    },
    {
      app: "arcade", version: "0.12.0", date: "2026-12-05", type: "feature", title: "Neuer 3D-Explainer: USS Nimitz (CVN-68)",
      author: "Joe", model: "Gemini 4 Neon",
      highlights: [
        "Neuer 3D-Technik-Explainer USS Nimitz (CVN-68) im 3D-Explainer-Katalog und im Seitenmenü integriert.",
        "Neues Anker-Icon für Marine- & Träger-Module ergänzt.",
        "Sitemap, Feedback-Ziele und Versionsverlauf um den Flugzeugträger erweitert.",
      ],
    },
    {
      app: "arcade", version: "0.11.1", date: "2026-12-05", type: "patch", title: "Wiederverwendbare Live-Bestenliste für Prism-Spiele",
      author: "Joe",
      highlights: [
        "Gemeinsame Live-Bestenlisten-Komponente für Desktop-Seitenleiste und mobile Rang-Leiste ergänzt.",
        "Lokale Echtzeit-Sortierung mit flüssiger Positions-Animation ohne zusätzliche Server-Anfragen pro Zug.",
      ],
    },
    {
      app: "arcade", version: "0.11.0", date: "2026-12-05", type: "feature", title: "2048 Prism ist zurück – plus Expert-Edition & HexaPrism",
      author: "Joe",
      highlights: [
        "2048 Prism ist im Originalzustand inklusive bisheriger Bestenliste wieder spielbar.",
        "Neu: 2048 Prism Expert mit festen Obsidian-Kernen, Frost-Ankern, Vorschau, Combo-Kette und eigener Bestenliste.",
        "Neu: HexaPrism – eigenständiges Waben-Merge-3-Zahlenpuzzle mit Kettenreaktionen, Reserve-Slot und 7★-Supernova.",
      ],
    },
    {
      app: "p2048",
      author: "Joe",
      model: "Neon",
      version: "0.2.1",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "p2048", version: "0.2.0", date: "2026-12-05", type: "feature", title: "Live-Bestenliste während des Spielens",
      author: "Joe",
      highlights: [
        "Sieh Zug für Zug deinen eigenen Live-Aufstieg in der Bestenliste direkt neben dem Spielfeld (Desktop) oder als aufklappbare Rang-Leiste (Mobil).",
        "Beim Überholen wandert dein Eintrag flüssig animiert nach oben und zeigt den Punktabstand zum nächsten Platz.",
        "Gleitendes Rang-Fenster (Top 3 plus dein direktes Umfeld) und rein lokale Sortierung ohne Server-Abfrage pro Zug.",
      ],
    },
    {
      app: "p2048", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Wiederhergestellt mit Games-Navigation & Bestenliste",
      author: "Joe",
      highlights: [
        "2048 Prism ist unverändert wieder in der Games-Übersicht verfügbar – bisherige Highscores bleiben erhalten.",
        "Der Zurück-Knopf oben links führt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "p2048", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sicherheits-Header ergänzt",
      author: "Joe", model: "Neon",
      highlights: [
        "Content-Security-Policy und Referrer-Schutz für die Spielseite ergänzt.",
      ],
    },
    {
      app: "p2048", version: "0.1.1", date: "2026-11-27", type: "patch", title: "2048-Abschluss, Rückgängig & große Zahlen",
      author: "Joe", model: "Neon",
      highlights: [
        "Wird 2048 mit dem allerletzten möglichen Zug erreicht, erkennt das Spiel den Endstand sauber ohne Hänger.",
        "Rückgängig ist nach dem Spielende gesperrt und 5-stellige Kacheln skalieren ihre Schriftgröße automatisch.",
      ],
    },
    {
      app: "p2048", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Zahlenpuzzle mit 4×4- und 5×5-Feldern, Wischgesten und Pfeiltasten"],
    },
    {
      app: "p2048_expert",
      author: "Joe",
      model: "Neon",
      version: "0.2.1",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "p2048_expert", version: "0.2.0", date: "2026-12-05", type: "feature", title: "Live-Bestenliste im Expert-Modus",
      author: "Joe",
      highlights: [
        "Verfolge deinen laufenden Expert-Run live in der Bestenliste direkt neben dem Brett (Desktop) oder als kompakte aufklappbare Leiste (Mobil).",
        "Flüssige Überhol-Animation mit Highlight-Puls und Punktabstand zum nächsthöheren Platz.",
        "Eigene Expert-Bestenliste bleibt komplett getrennt von 2048 Prism und sortiert rein lokal ohne API-Aufruf pro Zug.",
      ],
    },
    {
      app: "p2048_expert", version: "0.1.0", date: "2026-12-05", type: "feature", title: "Erste Version",
      author: "Joe",
      highlights: [
        "Kompromisslose 4×4-Taktik-Edition ohne Undo in den Modi Obsidian (1 Kern) und Shatter (2 Kerne, ×1.3).",
        "Zyklische Frost-Anker frieren Kacheln für 2 Züge ein – Zerschlagen mit gleicher Kachel gibt +25 % Eisbrecher-Bonus.",
        "Nächste-Kachel-Vorschau, Combo-Multiplikator bis ×2.0 und eigene Bestenliste.",
      ],
    },
    {
      app: "hexaprism",
      author: "Joe",
      model: "Neon",
      version: "0.1.1",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "hexaprism", version: "0.1.0", date: "2026-12-05", type: "feature", title: "Erste Version",
      author: "Joe",
      highlights: [
        "Eigenständiges 19-Felder-Wabenpuzzle: Drehe und platziere Prismen-Steine per Klick oder Drag-and-Drop.",
        "Ab 3 gleichen Nachbarn verschmelzen Kacheln zu +1 und lösen Kettenreaktionen mit Multiplikator aus.",
        "Reserve-Slot zum taktischen Tauschen, 7★-Supernova-Explosion und eigene Bestenliste.",
      ],
    },
    {
      app: "arcade", version: "0.10.2", date: "2026-12-05", type: "patch", title: "Neues Vorschaubild für e-Roadtrip",
      author: "Joe",
      highlights: [
        "Das Vorschaubild von e-Roadtrip zeigt jetzt die neuen 3D-Fahrzeuge im Autobahnverkehr.",
      ],
    },
    {
      app: "arcade", version: "0.10.1", date: "2026-12-05", type: "patch", title: "Neues F-14-Vorschaubild & lokaler 3D-Modell-Loader",
      author: "Joe",
      highlights: [
        "Die Kachel der Grumman F-14D Super Tomcat in der 3D-Explainer-Galerie zeigt jetzt das neue, realistische 3D-Modell im Technik-Schnitt.",
        "Lokaler Three.js-GLTFLoader ohne externe CDN-Abhängigkeiten für detailgetreue 3D-Modelle ergänzt.",
      ],
    },
    {
      app: "arcade", version: "0.10.0", date: "2026-12-05", type: "feature", title: "Neue Startseite mit Bild-Vorschauen, Games- & Quiz-Untermenüs",
      author: "Joe", model: "Neon",
      highlights: [
        "Startseite, Games (8) und Quiz-Welten (28) erstrahlen im einheitlichen Design mit vollflächigen 3×2-Vorschaubildern, echten Spiel-Screenshots und eigenen Themen- & Foto-Covern.",
        "Games und Quiz-Welten haben eigene Übersichtsseiten mit Bereichsfiltern und Live-Suche – dazu ersetzen durchgehend klare Linien-Icons alle alten System-Emojis.",
        "Der Zurück-Knopf oben links benennt überall einheitlich die direkte Elternebene („Startseite“, „3D-Explainer“, „Games“ bzw. „Quizze“).",
        "Klondike Solitaire und 2048 Prism wurden entfernt; im Verbrennungsmotor 3D ist jetzt zusätzlich der 6-Zylinder-Boxer (B6) verfügbar.",
      ],
    },
    {
      app: "arcade", version: "0.9.1", date: "2026-12-03", type: "patch", title: "Neue Big-Boy-Kachel mit Lok auf der Brücke",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Die Big-Boy-Kachel zeigt die Lok auf der Brücke mit Spiegelung im Fluss und den neuen Text „Interaktive Tour führt durch viele technische Details“.",
      ],
    },
    {
      app: "arcade", version: "0.9.0", date: "2026-12-03", type: "feature", title: "Neuer 3D-Explainer: Grumman F-14D Super Tomcat",
      author: "Joe", model: "Neon",
      highlights: [
        "Neuer interaktiver 3D-Technik-Explainer der Grumman F-14D Super Tomcat mit Schwenkflügeln, Überschall-Lufteinläufen und zwei F110-Nachbrenner-Triebwerken.",
        "Neue Kategorie „Luftfahrt“ sowie frische 3D-Vorschau in der 3D-Explainer-Galerie (jetzt 6 Modelle) und auf der Hub-Sammelkarte.",
        "Im Burger-Menü, in der Sitemap und im Feedback-System vollständig verknüpft.",
      ],
    },
    {
      app: "arcade", version: "0.8.0", date: "2026-12-01", type: "feature", title: "Eigenes 3D-Explainer-Untermenü mit Vorschau-Galerie",
      author: "Joe", model: "Neon",
      highlights: [
        "Alle fünf 3D-Technik-Explainer sind auf der Startseite jetzt in einer kompakten Sammelkarte mit Vorschau-Streifen gebündelt.",
        "Die neue Unterseite „3D-Technik-Explainer“ präsentiert alle 3D-Modelle mit großer Spotlight-Vorschau, echten 3D-Ansichten, Kurzbeschreibung und Technik-Eckdaten.",
        "Filter nach Bereichen (Energie & Antrieb, Schienen & Bahn, Alpin & Spezial) sowie ein aufgeräumter Eintrag im Burger-Menü erleichtern den schnellen Einstieg.",
      ],
    },
    {
      app: "arcade", version: "0.7.3", date: "2026-11-29", type: "patch", title: "Mobiler Button-Abstand in der Topbar korrigiert",
      author: "Joe", model: "Hydrogen",
      highlights: [
        "Oberer Rand und Fokus-Umrandung der Topbar- und Header-Buttons (z. B. Hell-/Dunkel-Schalter) werden auf schmalen Bildschirmen nach dem Antippen nicht mehr abgeschnitten.",
      ],
    },
    {
      app: "arcade", version: "0.7.2", date: "2026-11-28", type: "patch", title: "Hub-Beschreibung für Bastion Tower Defense v0.2.0 aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Spielkarte für Bastion Tower Defense im Hub um den vierten Schauplatz, verzweigte Upgrades und die 20-Wellen-Kampagne ergänzt.",
      ],
    },
    {
      app: "arcade", version: "0.7.1", date: "2026-11-27", type: "patch", title: "Hub-Karte auf Funitel-Doppelseil & 4 Riesenräder aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Hub-Karte und Icon der 2-Etagen-Gondelstation auf das echte Galzigbahn-Funitel-Prinzip (Doppelseil & 4 Vertikal-Riesenräder) aktualisiert.",
      ],
    },
    {
      app: "arcade", version: "0.7.0", date: "2026-11-27", type: "feature", title: "Neuer 3D-Explainer: 2-Etagen-Gondelstation",
      author: "Joe", model: "Neon",
      highlights: [
        "Neuer interaktiver 3D-Technik-Explainer einer hochmodernen 2-Etagen-Gondelstation mit Vertikal-Riesenrädern, Level Walk-In EG und D-Line-Kuppeltechnik.",
        "Im Hub, im Burger-Menü, in der Sitemap und im Feedback-System nahtlos verknüpft.",
        "Modul- und Spielezähler im Hub auf 43 Module (15 Spiele & 3D-Explainer) aktualisiert.",
      ],
    },
    {
      app: "arcade", version: "0.6.0", date: "2026-11-27", type: "feature", title: "Neuer 3D-Explainer: PistenBully 800 W",
      author: "Joe", model: "Neon",
      highlights: [
        "Neuer interaktiver 3D-Technik-Explainer des Kässbohrer PistenBully 800 W im Steilhang-Einsatz (bis 45° / 100 % Steigung).",
        "Im Hub, im Burger-Menü, in der Sitemap und im Feedback-System nahtlos verknüpft.",
        "Modul- und Spielezähler im Hub auf 42 Module (14 Spiele & 3D-Explainer) aktualisiert.",
      ],
    },
    {
      app: "arcade", version: "0.5.0", date: "2026-11-27", type: "feature", title: "Neuer 3D-Explainer: Union Pacific Big Boy 4014",
      author: "Joe", model: "Neon",
      highlights: [
        "Neuer interaktiver 3D-Technik-Explainer der Union Pacific Big Boy 4014 (4-8-8-4-Gelenkdampflok) unter Games.",
        "Im Hub, im Burger-Menü, in der Sitemap und im Feedback-System nahtlos verknüpft.",
        "Modul- und Spielezähler im Hub auf 41 Module (13 Spiele & 3D-Explainer) aktualisiert.",
      ],
    },
    {
      app: "arcade", version: "0.4.4", date: "2026-11-27", type: "patch", title: "Serverseitig signierte Sicherheitsprüfung",
      author: "Joe", model: "Neon",
      highlights: [
        "Anmeldung, Registrierung und Community-Beiträge nutzen jetzt eine serverseitig signierte Einmal-Sicherheitsaufgabe statt eines öffentlichen Demo-Schlüssels.",
        "Fehlgeschlagene Anmeldeversuche laden automatisch eine neue Aufgabe nach.",
      ],
    },
    {
      app: "arcade", version: "0.4.3", date: "2026-11-27", type: "patch", title: "Sicherheits-Härtung, lokales 3D-Hosting & Schutz-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Plausibilitätsgrenzen für alle Bestenlisten, 8-KB-Anfragelimit, stärkere Passwort-Absicherung und kürzere Sitzungsdauer im Backend ergänzt.",
        "Alle 3D-Bibliotheken werden jetzt direkt lokal statt über externe Skript-CDNs ausgeliefert.",
        "Content-Security-Policy, Referrer-Schutz und automatischer Sitzungsabgleich auf allen Seiten ergänzt.",
      ],
    },
    {
      app: "arcade", version: "0.4.2", date: "2026-11-27", type: "patch", title: "Sicherheit, Bestenlisten-Schutz & Hub-Pflege",
      author: "Joe", model: "Neon",
      highlights: [
        "Bestenlisten-API gegen unbefugte Überschreibungen abgesichert, Ladezeit der Übersicht stark beschleunigt und Ratenbegrenzung ergänzt.",
        "Burger-Menü um American Football und Golf ergänzt sowie Modul- und Fragenzähler im Hub aktualisiert.",
        "Kontrast im Hell-Modus für Fehlermeldungen und leere Feedback-Karten verbessert sowie Datenschutzerklärung vervollständigt.",
      ],
    },
    {
      app: "arcade", version: "0.4.1", date: "2026-11-25", type: "patch", title: "Bestenlisten für kürzere Fahrten",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Die e-Roadtrip-Bestenlisten akzeptieren kürzere Fahrzeiten in Level 2 und gewertete Zieleinläufe ab 0 Punkten.",
        "Eigene Bestenliste und Bestwert auf der Spielkarte für e-Roadtrip Level 3.",
      ],
    },
    {
      app: "arcade", version: "0.4.0", date: "2026-11-25", type: "feature", title: "Zwei interaktive 3D-Technik-Explainer",
      author: "Joe", model: "Neon",
      highlights: [
        "Neuer 3D-Explainer „Windkraftanlage 3D“ unter Games mit Cutaway, X-Ray, Explosionsansicht und Leistungskurve",
        "Neuer 3D-Explainer „Verbrennungsmotor 3D“ mit 4-Takt-Kinematik, Prüfstandskurve und Schritt-für-Schritt-Tour",
        "Beide 3D-Explainer sind im Hub, im Burger-Menü und im Feedback-System verknüpft",
      ],
    },
    {
      app: "wind_turbine",
      author: "Joe",
      model: "Neon",
      version: "0.3.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "wind_turbine",
      author: "Joe",
      model: "Neon",
      version: "0.3.2",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "wind_turbine",
      author: "Joe",
      version: "0.3.1",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für 3D-Texturen und Schatten",
      highlights: [
        "Prozedurale Gondel-, Rotorblatt- und Metalltexturen bleiben nach dem Minimieren auf Android-Smartphones dauerhaft im Arbeitsspeicher erhalten.",
        "Automatische Wiederherstellung von Umgebungslicht, Schatten und Kontaktschatten nach Tab- oder App-Wechsel ohne Qualitätsverlust."
      ]
    },
    {
      app: "wind_turbine", version: "0.3.0", date: "2026-12-06", type: "feature", title: "RAL-7035-Optik, Kontur-Details & echtes Self-Shadowing",
      author: "Joe",
      highlights: [
        "Realistisches RAL-7035-Lichtgrau mit klarer Material-Differenzierung zwischen GFK-Gondel, lackiertem Stahlturm und profilierten Rotorblättern.",
        "Kontrastreicheres schräges Sonnenlicht mit echtem Self-Shadowing: Rotierende Rotorblätter werfen jetzt saubere Schatten über Gondel und Turm.",
        "Neue mechanische Trennfugen an Spinner-Ringspalt, Azimut-Lagerring und dunklen Blattwurzel-Dichtringen.",
        "Feine Gondel-Oberflächendetails mit GFK-Schalenfugen, Wartungsklappen, Seiten-/Heck-Lüftungsgittern, Dachgeländer, Wartungsluke und Kühler-Aufsatz – sauber integriert in alle Ansichtsmodi.",
      ],
    },
    {
      app: "wind_turbine", version: "0.2.1", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Übersicht der 3D-Explainer.",
      ],
    },
    {
      app: "wind_turbine", version: "0.2.0", date: "2026-11-28", type: "feature", title: "Wind am Rotor sichtbar machen",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Am Felsufer und Sandstrand biegt der Wind das Gras. Draußen auf See brechen bei Sturm die Wellenkämme.",
        "Helle Striche zeigen die Anströmung, violette den langsameren Nachlauf. An den Blattspitzen siehst du, wie sich Wirbel lösen.",
        "Die Tour erklärt die Betz-Grenze an drei Messebenen. Am Windregler vergleichst du mögliche und tatsächlich erzeugte Leistung.",
        "Dreh den Wind und schau den Azimutritzeln bei der Arbeit zu. Die Tour zeigt den Weg vom Service-Lift durch die Luke ins Maschinenhaus.",
        "Beim Sturmstopp siehst du, wie die Blätter bremsen und die Parkbremse greift. Im Betrieb folgst du dem blauen Schimmer der Leistungskabel bis zum Umrichter.",
      ],
    },
    {
      app: "wind_turbine", version: "0.1.3", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "wind_turbine", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Bauteil-Fokus & Sturmschutz-Physik",
      author: "Joe", model: "Neon",
      highlights: [
        "Ausgewählte Baugruppen leuchten jetzt isoliert ohne ungewolltes Mitleuchten anderer Teile.",
        "Bei 0,0 m/s Wind steht das Anemometer still und bei aktiver Sturmbremse (> 25 m/s) stoppt der Rotor vollständig.",
        "Diagramm-Steuerung reagiert sauber auf abgebrochene Touch-Gesten.",
      ],
    },
    {
      app: "wind_turbine", version: "0.1.1", date: "2026-11-25", type: "patch", title: "Drehachse im Triebstrang & mobiles Menü",
      author: "Joe", model: "Neon",
      highlights: [
        "Rotationsachse von Bremsscheibe, schneller Welle und Kupplung sowie Verzahnung im Getriebe und Blattausrichtung korrigiert",
        "Mobiles Steuerungsmenü hat jetzt einen festen Schließen-Knopf und schließt beim Tippen außerhalb",
      ],
    },
    {
      app: "wind_turbine", version: "0.1.0", date: "2026-11-25", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktive 3,6-MW-Windkraftanlage in 3D mit Cutaway-Aufschnitt, X-Ray-Röntgenblick und Explosionsansicht mit 12 beschrifteten Baugruppen",
        "Windgeschwindigkeits-Regler (0–28 m/s) mit aktiver Pitch-Blattverstellung, verzahntem Getriebe und Sturmabschaltung",
        "Interaktive Live-Leistungskurve P(v) sowie geführte 6-Schritte-Tour von Wind bis Stromnetz",
      ],
    },
    {
      app: "combustion_engine",
      author: "Joe",
      model: "Neon",
      version: "0.7.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "combustion_engine",
      author: "Joe",
      model: "Neon",
      version: "0.7.2",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "combustion_engine",
      author: "Joe",
      version: "0.7.1",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für 3D-Darstellung",
      highlights: [
        "Prozedurale Metalltexturen werden gegen das Leeren im mobilen Hintergrund abgesichert.",
        "Vollständige Wiederherstellung von Umgebungslicht, Öl-Reflexion, Schatten und Post-Processing nach dem Zurückkehren aus anderen Apps."
      ]
    },
    {
      app: "combustion_engine", version: "0.7.0", date: "2026-12-05", type: "feature", title: "Neuer 6-Zylinder-Boxermotor (180° Boxer-6)",
      author: "Joe", model: "Neon",
      highlights: [
        "Zusätzliche Bauform Boxer-6 (3,0 l, 24V DOHC) mit sechs gegenläufigen Zylindern, sieben Hauptlagern, 60°-Hubzapfen-Teilung und 120°-Zündfolge (1–6–3–2–5–4).",
        "Verfügbar als Otto-Sauger, Otto-Turbo (Wastegate & VTG) sowie als Common-Rail-Turbodiesel inklusive angepasster Kamera und Tour-Ansichten.",
        "Der Zurück-Knopf oben links führt jetzt direkt in die Übersicht der 3D-Explainer.",
      ],
    },
    {
      app: "combustion_engine", version: "0.6.0", date: "2026-11-29", type: "feature", title: "VTG-Lader im Detail, R6 sowie Bugatti W16 & V16",
      author: "Joe", model: "Neon",
      highlights: [
        "Wähle zwischen Sauger, Standard-Turbolader (Wastegate) und VTG-Lader mit animierten 3D-Leitschaufeln, Verstellring und Druckdose – inklusive eigener „VTG-Detail“-Nahaufnahme.",
        "Neuer 3,0-Liter-Reihensechszylinder (R6) als Otto oder Turbodiesel mit klassischer 1-5-3-6-2-4-Zündfolge.",
        "Neu als Otto-Motor: 8,0-Liter-W16 Quad-Turbo mit vier synchron laufenden Turboladern (Standard oder 4× VTG) und bis zu 1.600 Nm.",
        "Neu als Otto-Motor: 8,3-Liter-V16-Hochdrehzahl-Sauger aus dem Tourbillon mit 9.000 U/min Nenndrehzahl und 64 Ventilen.",
      ],
    },
    {
      app: "combustion_engine", version: "0.5.2", date: "2026-11-27", type: "patch", title: "Vom Zündfunken zur Flammenfront",
      author: "Michi", model: "Astra 6.2", banner: false,
      highlights: [
        "An Rohrverzweigungen bleibt der Gasstrom breit. Im rauchgrauen Röntgenblick siehst du auch das Motoröl, dessen Oberfläche mit der Drehzahl vibriert.",
        "Beim Otto springt ein weißblauer Funke über. Beim Diesel entzünden sich mehrere Einspritzstrahlen. In beiden Motoren breitet sich die Flamme bis zur Kolbenkrone aus.",
        "Im Zahnradmenü wählst du die Stärke der Kontaktschatten, schaltest Schatten ein oder aus und regelst die Gasdichte. Dort siehst du auch die Bildrate (FPS).",
      ],
    },
    {
      app: "combustion_engine", version: "0.5.1", date: "2026-11-27", type: "patch", title: "Kurbeltrieb, Luftstrom und Zündung",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Die Pleuel laufen auf den versetzten Hubzapfen. Das Zahnriemenrad sitzt mit Abstand vor der ersten Kurbelwange.",
        "Jeder Motor läuft mit passendem Leerlauf. Dichtere Gaspartikel zeigen beim Otto, wie die Drosselklappe den Luftstrom dosiert.",
        "Bei jeder Zündung leuchtet der Brennraum kurz auf. In der Tour siehst du, wie sich die Flamme von der Zündkerze oder vom Dieselstrahl bis zur Kolbenkrone ausbreitet.",
      ],
    },
    {
      app: "combustion_engine", version: "0.5.0", date: "2026-11-27", type: "feature", title: "Den Weg der Gase verfolgen",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Verfolge Luft, Kraftstoff und Abgas als farbige Kügelchen vom Luftfilter bis zum Auspuff.",
        "Sieh, wie Zahnriemen, Nocken und Tassenstößel die Ventile in allen vier Bauformen öffnen.",
        "Vergleiche die Gemischbildung im Saugrohr des Benziners mit der Direkteinspritzung und Selbstzündung beim Diesel.",
        "Entdecke in der Tour den Turbolader, den Ladeluftkühler und beide Wege der Abgasrückführung.",
      ],
    },
    {
      app: "combustion_engine", version: "0.4.1", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "combustion_engine", version: "0.4.0", date: "2026-11-27", type: "feature", title: "Turbodiesel & vier Motor-Bauformen",
      author: "Joe", model: "Neon",
      highlights: [
        "Wähle jederzeit zwischen klassischem Otto-Saugmotor (Saugrohreinspritzung) und Common-Rail-Turbodiesel mit 3D-Turbolader, Direkteinspritzung und Ladedruck-Anzeige.",
        "Vier animierte Bauformen mit exakter Zündfolge und Kurbelwellen-Kinematik: Reihen-4, 180°-Boxer, 60°-V6 und 90°-Crossplane-V8.",
        "Prüfstandskurve, Muschelkurve, Getriebe, Live-Zylinderanzeige und geführte Tour passen sich live an Motor und Bauform an.",
        "Nockenwellen-Phasen auf Zylinder 2 und 3 sowie die Bauteil-Hervorhebung im 3D-Inspektor korrigiert.",
      ],
    },
    {
      app: "combustion_engine", version: "0.3.1", date: "2026-11-27", type: "patch", title: "Kennfeld eines Saugmotors",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Das Beispielkennfeld beschreibt jetzt einen klassischen 2,0-l-Saugmotor mit Saugrohreinspritzung.",
        "Drehmoment, Leistung, Verbrauch, Voreinstellungen und Tour-Beispiele passen zum neuen Kennfeld.",
        "Im 3D-Modell siehst du die Kraftstoffleiste und die vier Einspritzventile am Ansaugkrümmer.",
      ],
    },
    {
      app: "combustion_engine", version: "0.3.0", date: "2026-11-27", type: "feature", title: "Getriebe und Tour zur Fahrlogik",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Die Gangwahlanzeige unter dem Gaspedal zeigt den aktiven Gang und seine Übersetzung.",
        "Der Momentanverbrauch erscheint auch beim Beschleunigen und im Schub in l/100km.",
        "Die Tour zeigt live, wie sich Gaspedal, Fahrwiderstand und Hochschalten auf die Fahrt auswirken.",
        "Vergleiche verschiedene Gänge bei gleichem Tempo und lerne, die Muschelkurve zu lesen.",
      ],
    },
    {
      app: "combustion_engine", version: "0.2.0", date: "2026-11-27", type: "feature", title: "Gaspedal und Muschelkurve",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Mit dem Gaspedal stellst du die Motorlast ein.",
        "Ein Beispielkennfeld liefert Wirkungsgrad und spezifischen Verbrauch für den gewählten Betriebspunkt.",
        "Drehzahl und Gaspedal bestimmen Gang, Geschwindigkeit und Verbrauch eines Beispielautos.",
        "In der interaktiven Muschelkurve siehst und verschiebst du den aktuellen Betriebspunkt.",
        "Die Voreinstellungen setzen Drehzahl und Last gemeinsam.",
      ],
    },
    {
      app: "combustion_engine", version: "0.1.1", date: "2026-11-25", type: "patch", title: "Mobiles Steuerungsmenü schließen",
      author: "Joe", model: "Neon",
      highlights: [
        "Mobiles Steuerungsmenü hat jetzt einen festen „Zurück zu 3D“-Knopf und schließt beim Tippen auf den Hintergrund oder per Escape",
      ],
    },
    {
      app: "combustion_engine", version: "0.1.0", date: "2026-11-25", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktiver 2,0-Liter-4-Takt-Reihenvierzylinder (DOHC 16V, Zündfolge 1-3-4-2) mit Cutaway, X-Ray und Explosionsansicht mit 12 Baugruppen",
        "Drehzahl- und Zeitlupensteuerung mit synchronen Kolben, Pleueln, 16 Ventilen, Zündfunken und volumetrischen Brennräumen",
        "Interaktives Prüfstandsdiagramm (Drehmoment & Leistung) sowie 6-Schritte-Tour durch alle 4 Takte",
      ],
    },
    {
      app: "big_boy",
      author: "Joe",
      model: "Neon",
      version: "0.3.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "big_boy",
      author: "Joe",
      model: "Neon",
      version: "0.3.3",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "big_boy",
      author: "Joe",
      version: "0.3.2",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für Beschriftungen, Himmel & Schatten",
      highlights: [
        "Lok-Beschriftungen, Kesseltexturen, Schilder und Himmelspanorama bleiben nach dem Minimieren auf Android vollständig erhalten.",
        "Sauberes Wiederherstellen von Umgebungslicht, Schatten und Nachbearbeitung ohne automatische Qualitätsabsenkung beim App-Wechsel."
      ]
    },
    {
      app: "big_boy", version: "0.3.1", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Übersicht der 3D-Explainer.",
      ],
    },
    {
      app: "big_boy", version: "0.3.0", date: "2026-12-03", type: "feature", title: "Explosionsansicht, Führerhaus-Tour und neue Grafikstufen",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Die Explosionsansicht ist eine Kinosequenz: Ein Lehrbeispiel zeigt in rund 50 Sekunden, wie Wassermangel und ausgefallene Sicherungen zum Kesselbruch führen, mit Feuerball, Druckwelle, Trümmerflug, brennendem Wrack und Klaviermusik. Die Kamera lässt sich begrenzt schwenken, im Schlussbild frei.",
        "Eine neue Führerhaus-Tour erklärt in 22 Stationen jedes Bedienelement mit Technik, Physik und Anekdoten.",
        "Die Feuerbüchse ist korrekt aufgebaut, mit gewölbter Decke, Stehbolzen, Wasser darüber und Schmelzpfropfen. Das Feuer darin brennt als räumliches Volumen, und der Schmelzpfropfen hat eine eigene Station in der Technik-Tour.",
        "Unter dem Führerhausboden arbeitet jetzt der Stoker mit Dampfmaschine, Förderschnecke, Kugelgelenken, Steigrohr und Verteiltisch mit Dampfdüsen.",
        "Das Grafikmenü schaltet Echtzeitschatten ein oder aus und bietet fünf Kantenglättungs-Stufen: Aus, FXAA, MSAA 4×, TAA und Supersampling 4×.",
      ],
    },
    {
      app: "big_boy", version: "0.2.0", date: "2026-12-03", type: "feature", title: "Neues Modell, Wüstenstrecke und große Technik-Tour",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Die Lok ist komplett neu und deutlich detaillierter modelliert, mit sauber verbundenen Rohrleitungen, gemauertem Feuergewölbe, schönerem Führerhaus und gekuppeltem Tender. Ein Grafikmenü schaltet Schatten, Umgebungsverdeckung und FPS-Anzeige.",
        "Die Fahrt führt durch eine endlose Wüste mit Hügeln und Tafelbergen, über einen Fluss mit spiegelnder Fachwerkbrücke und an einem Nebengleis mit zwei Weichen, Wasserturm und einer kleinen Westernstadt mit Bahnhof vorbei.",
        "Ein Licht-Knopf schaltet in die Dämmerung oder Nacht, mit Stirnlampe, glühender Feuerbüchse und erleuchteten Fenstern in der Stadt.",
        "Neu sind eine Druckluftbremse, die die Lok echt abbremst, und ein bedienbarer Führerstand mit Regler, Umsteuerung, Bremsventilen, Pfeife und Glocke.",
        "Die Technik-Tour hat jetzt 12 Stationen, unter anderem zu Bremse, Führerstand, Stromerzeugung und Tender mit schwappendem Wasser und Kohleförderung.",
      ],
    },
    {
      app: "big_boy", version: "0.1.0", date: "2026-11-27", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktive 3D-Simulation der Union Pacific Big Boy 4014 (4-8-8-4 Simple Articulated) mit 16 Boxpok-Treibrädern, 4 identischen 603-mm-Frischdampfzylindern und exakter Walschaerts-Steuerung an beiden Triebwerken.",
        "Schaltbarer Kessel- und Zylinderschnitt (Stoker-Förderschnecke, Elesco-Überhitzer, Doppel-Blasrohr, Kolbenschieber), Thermodynamik-Overlay und 20°-Kurvenfahrt-Demo mit beweglichen Kugelgelenk-Dampfrohren.",
        "Live-p-V-Indikatordiagramm mit 75-%-/25-%-Referenzkurven, Echtzeit-Telemetrie, optionalem 8-Schlag-Dampf-Audio mit Pfeife sowie geführter 8-Stationen-Technik-Tour.",
      ],
    },
    {
      app: "pistenbully_800w",
      author: "Joe",
      model: "Neon",
      version: "0.2.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "pistenbully_800w",
      author: "Joe",
      model: "Neon",
      version: "0.2.2",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "pistenbully_800w",
      author: "Joe",
      version: "0.2.1",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für 3D-Piste & Fahrzeugtexturen",
      highlights: [
        "Alle prozeduralen Fahrzeug-, Ketten- und Pistentexturen sind nun gegen schwarze Flächen nach dem Minimieren auf Android abgesichert.",
        "Automatischer Wiederaufbau von Tag-/Nacht-Umgebungslicht, Schatten und Bloom-Effekt nach Tab- oder App-Wechsel."
      ]
    },
    {
      app: "pistenbully_800w", version: "0.2.0", date: "2026-12-05", type: "feature", title: "Neues 3D-Modell, Blaue-Stunde-Beleuchtung & Alpen-Panorama",
      author: "Joe", model: "Neon",
      highlights: [
        "Authentische PistenBully-800-W-Geometrie mit abgerundeter Karosserie, nach vorne geneigter Panorama-Frontscheibe, beleuchtetem Cockpit (Instrumenten-Display & SNOWsat), profilierten Alu-Kombiketten, 5 Laufrollen mit Schwingarmen und 360°-Seilwinde.",
        "Neu aufgebaute AlpinFlexFräse über die volle Kettenbreite inkl. klappbarer roter Seitenflügel, rotierender Fräswelle und bündig aufliegendem, segmentiertem schwarzem Gummi-Finisher.",
        "12-Wege-Räumschild mit offenem Schneeschutzgitter, verchromten Hydraulikzylindern und geschobener 3D-Schneewelle direkt vor dem Schild.",
        "Stimmungsvolle Blaue Stunde mit echten LED-Arbeitsscheinwerfern, weichen Lichtkegeln, zwei animierten orangefarbenen Rundumleuchten sowie separaten Tag-/Nacht-PBR-Reflexionen.",
        "Überarbeiteter Vorher/Nachher-Pisten-Shader mit gestochen scharfen Corduroy-Rillen hinter dem Finisher, nahtlosem Alpengipfel-Panorama, realistischen Pistenrandstangen, Bergstation-Lichtern und feiner Schneestaub-Fahne.",
      ],
    },
    {
      app: "pistenbully_800w", version: "0.1.1", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Übersicht der 3D-Explainer.",
      ],
    },
    {
      app: "pistenbully_800w", version: "0.1.0", date: "2026-11-27", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktive 3D-Steilhang-Simulation des Kässbohrer PistenBully 800 W (0–45° / 100 % Steigung) mit exakter X-Track-Aluketten- & 13-Zahn-Sternrad-Kinematik, 12-Wege-Räumschild (8 Hydraulikzylinder), AlpinFlexFräse, elastischem gelben Finisher (Cord-Rillen) und aktiver 4,7-t-Seilwinde.",
        "Schaltbarer 450-bar-Hydraulik-X-Ray (MAN D3876, Axialkolbenpumpen, pulsierende Hoch-/Niederdruck-Kreise), Fräsen-/Sinter-Längsschnitt („Schnee-Mikroskop“), 3D-Kraftvektoren, SNOWsat-Schneehöhen-Heatmap und Beleuchtungswechsel (Blaue Stunde vs. Alpiner Sonnentag).",
        "Live-Diagnostik für Hangphysik, 400-kW-Leistungsverteilung und Bodendruck-Vergleich, Echtzeit-Telemetrie, optionales 6-Zylinder-Diesel-/Hydraulik-Audio sowie geführte 8-Stationen-Technik-Tour.",
      ],
    },
    {
      app: "gondola_station",
      author: "Joe",
      model: "Neon",
      version: "0.4.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "gondola_station",
      author: "Joe",
      model: "Neon",
      version: "0.4.3",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "gondola_station",
      author: "Joe",
      version: "0.4.2",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für 3D-Station, Pistenplan & Bäume",
      highlights: [
        "Alle Stations-, Beschilderungs-, Pistenplan- und Fichtentexturen bleiben nach dem Minimieren auf Mobilgeräten zuverlässig sichtbar.",
        "Automatisches Wiederherstellen von Tag-/Blaue-Stunde-Umgebungslicht, Schatten und Bloom nach Tab- oder App-Wechsel."
      ]
    },
    {
      app: "gondola_station", version: "0.4.1", date: "2026-12-06", type: "patch", title: "Hellere Tageslicht-Innenbeleuchtung & freier Riesenrad-Schnitt",
      author: "Joe",
      highlights: [
        "Innenbeleuchtung und Kabinen-Ausleuchtung im Modus „Alpiner Tag“ angehoben, damit Riesenräder und Kabinen im Stationsinneren noch klarer hervorstechen.",
        "Im Schnittmodus „Dach Offen“ klappen jetzt auch die vorderen Fassaden-Stahlpfeiler weg – für einen komplett unverdeckten Blick auf alle vier 8,56-m-Riesenräder.",
      ],
    },
    {
      app: "gondola_station", version: "0.4.0", date: "2026-12-05", type: "feature", title: "Echter Alpen-Maßstab, Alpha-Cutout-Fichten, Warteschlange & Pisten-Skifahrer",
      author: "Joe",
      highlights: [
        "Nahe Bergstation und schwebende Fangnetze entfernt: Die 4 Förderseile laufen jetzt steil über 3 immer weiter entfernte Stützen (Stütze 1–3) und 13 umlaufende 24er-Kabinen bis hinter einen verschneiten Alpengrat im Distanznebel.",
        "Komplett neu gebaute Gebirgsfichten ohne Kegel-Geometrie: prozedurale 512×512-Ast-Karten mit feinen Nadeln, Alpha-Ausschnitten und weichen Schneehauben in natürlichen Waldrand-Gruppen bei freiem Vorplatz.",
        "Belebter Talstations-Vorplatz mit Zickzack-Absperrschleusen, Pistenplan-Infotafel, 32 animierten, schrittweise vorrückenden Skifahrern & Snowboardern in der Warteschlange sowie wartenden Fahrgästen im beleuchteten EG.",
        "Animierte Talabfahrt neben der Seilbahntrasse mit 10 Skifahrern und Snowboardern in flüssigen Carving-Schwüngen, Kurvenlage (Banking), exakter Gelände-Anpassung und weißem Schneestaub (Spray).",
      ],
    },
    {
      app: "gondola_station", version: "0.3.0", date: "2026-12-05", type: "feature", title: "Alpen-Realismus-Upgrade: Moderne Bergstation, Stütze 2 & GLSL-Terrain",
      author: "Joe",
      highlights: [
        "Neue moderne Tiroler Alpen-Bergstation (2.185 m) im Stahl-Glas-Lärchenholz-Mix mit massivem Naturstein-Fundament im Berggipfel, sichtbarer oberer Doppel-Umlenkscheibe, Panoramaterrasse, Pisten-Wegweisern und warmer Innenbeleuchtung.",
        "Zweite detaillierte Funitel-Stütze (Stütze 2 mit 4×8 = 32 Rollen) entlang eines dreifeldrigen Kettenlinien-Seildurchhangs (Catenary) sowie aufgewertete Stütze 1 mit Schneesporn, Wartungspodesten und Rückenschutz-Leitern.",
        "Nahtloses hochaufgelöstes Alpen-Terrain mit Height-&-Slope-Shader (Schnee mit Mikro-Glitzern, schroffer Alpenfels an Steilflanken, präparierte Skipiste in Corduroy-Optik mit Markierungsstangen und Fangnetzen), 360°-Gipfelpanorama und mehrstufige instanzierte Gebirgsfichten.",
        "Aufgewerteter Talstations-Vorplatz mit Granitpflaster, RFID-Drehkreuzen, Außenpoller-Beleuchtung und Schneefang am Flachdach sowie dynamische Alpen-PMREM-Umgebungsreflexionen (Tag vs. Blaue Stunde) und abgerundete 24er-Funitel-Kabinen mit Dachlüftern.",
      ],
    },
    {
      app: "gondola_station", version: "0.2.1", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Übersicht der 3D-Explainer.",
      ],
    },
    {
      app: "gondola_station", version: "0.2.0", date: "2026-11-27", type: "feature", title: "Echtes Galzigbahn-Funitel: Doppelseil & 4 Vertikal-Riesenräder",
      author: "Joe", model: "Neon",
      highlights: [
        "Technisch korrekt auf das echte Galzigbahn-Funitel-Prinzip umgebaut: 4 parallele 54-mm-Förderseile (2 je Fahrbahn) mit koaxialer Doppel-Antriebsscheibe (Ø 5,9 m) und Ablenkscheiben.",
        "4 gigantische Vertikal-Riesenräder (2 Zwillingspaare, Ø 8,56 m) heben und senken die Kabinen beidseitig kippfrei zwischen EG und OG.",
        "Neue kobaltblaue 24er-Funitel-Panoramakabinen mit breitem Doppelgehänge und 4 kuppelbaren Federklemmen pro Kabine (2×2 = 112 kN Klemmkraft) sowie 4 parallelen Kuppelrampen und 48 Stützenrollen (4×12) an Stütze 1.",
        "Alle 8 Tour-Stationen, 10 Hotspots, Telemetrie (1.350 kW / 640 kN Doppelseilspannung) und Diagnostik komplett auf Funitel-Technik aktualisiert.",
      ],
    },
    {
      app: "gondola_station", version: "0.1.0", date: "2026-11-27", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktive 3D-Simulation einer modernen 2-Etagen-Gondelstation nach dem Galzigbahn-Riesenrad-Prinzip & D-Line-Technik: barrierefreier Level-Walk-In-Einstieg im EG (0,30 m/s), zwei 8,5-m-Vertikal-Riesenräder mit exakter Parallelführung, 40 gestufte Reifenförderer, 10 Panoramakabinen und Stütze 1 mit 12er-Rollenbatterien.",
        "Schaltbare Schnittansichten für Dach/Glasfassade, Makro-Federklemmen-Schnitt (Tellerfederpaket, Kuppelrampe & 28-kN-Kraftpfeile), DirectDrive- & Hydraulik-X-Ray (900 kW / 400.000 Nm / 420 kN Seilspannung), Zonen-Overlay v(s) und Beleuchtungswechsel (Blaue Stunde vs. Alpiner Tag).",
        "Interaktive Klemmfehler-Sicherheitsdemo mit Prüfstrecke & automatischer Bullwheel-Sicherheitsbremse, Gondel-Folgekamera, Super-Zeitlupe (0,02×) mit Einzelschritt, 3-Tab-Live-Diagnostik, optionalem Web-Audio sowie geführter 8-Stationen-Technik-Tour.",
      ],
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      model: "Neon",
      version: "0.6.7",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      model: "Neon",
      version: "0.6.6",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links im Footer",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung im Modell-Footer der Seitenleiste ergänzt."
      ]
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      model: "Neon",
      version: "0.6.5",
      date: "2026-12-25",
      type: "patch",
      title: "Schlanke Überschall-Airfoil-Pylone & modularer Unteradapter",
      highlights: [
        "Die Wing-Glove-Waffenpylone wurden als schlanke, leicht schräg angesetzte Überschall-Airfoil-Profile mit gepfeilter Vorderkante in matter Rumpffarbe neu modelliert.",
        "Im Standard-Loadout (CAP 2-2-2) endet der kompakte Schulterpylon sauber neben der Sidewinder-Schiene – ohne leeren Klotz darunter.",
        "Der stromlinienförmige Unteradapter für Phoenix-Raketen (6× Phoenix) bzw. LANTIRN-Zielbehälter (Bombcat) wird vorbildgetreu nur auf beladenen Stationen eingeblendet."
      ]
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      model: "Neon",
      version: "0.6.4",
      date: "2026-12-25",
      type: "patch",
      title: "Bündige Wing-Glove-Waffenpylone ohne Schwebelücke",
      highlights: [
        "Beide seitlichen Wing-Glove-Waffenpylone (Stationen 1A/1B und 8A/8B) wurden konturiert neu aufgebaut und sitzen jetzt ohne Luftspalt bündig unter der festen Flügelwurzel.",
        "Sidewinder-Startschienen (LAU-7) sowie unterhängende Phoenix-Raketen und der LANTIRN-Zielbehälter sind sauber ohne Überschneidung an den Pylonen ausgerichtet.",
        "Im Technik-Schnitt werden aufgeschnittene Pylone samt zugehörigen Außenlasten ausgeblendet, sodass kein Halter mehr frei in der Luft schwebt."
      ]
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      version: "0.6.3",
      date: "2026-12-06",
      type: "patch",
      title: "Clipping-Fix an den Lufteinläufen & saubere weiße Außenhaut",
      highlights: [
        "Die dunkle Lufteinlauf-Innenkammer und der raked Innenkanal sitzen jetzt strikt eingerückt innerhalb der weißen Einlauf-Verkleidung – ohne Überstand vorne oder an den Flanken und ohne Z-Fighting.",
        "Die Oberseiten beider Lufteinläufe sind in der Außenansicht bündig in der regulären weißen/hellgrauen Rumpffarbe mit feinen Bypass-Lamellen geschlossen, ohne Durchblick auf den Himmel.",
        "Interne Hydraulik-Stellstangen bleiben in der Außenansicht und auf der geschlossenen Seite im Technik-Schnitt zuverlässig ausgeblendet."
      ]
    },
    {
      app: "f14_tomcat",
      author: "Joe",
      version: "0.6.2",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für alle 3D-Texturen und Effekte",
      highlights: [
        "Prozedurale Flugzeug-, Rauch- und Glüheffekte bleiben nach dem Minimieren auf Android Chrome dauerhaft erhalten.",
        "Umstellung auf das zentrale WebGL-Recovery-System für zuverlässiges Wiederherstellen von Licht, Schatten und Bloom ohne schwarze Flächen."
      ]
    },
    {
      app: "f14_tomcat", version: "0.6.1", date: "2026-12-06", type: "patch", title: "Vollständig blickdichte Außenhaut & versiegeltes Lufteinlauf-Plenum",
      author: "Joe",
      highlights: [
        "Die rechteckigen Bypass- und Rampen-Öffnungen links und rechts neben dem Cockpit sind in der Außenansicht jetzt durch eine massiv geschlossene, dunkelanthrazitfarbene Innenkammer (Plenum) lichtdicht versiegelt – aus keinem Blickwinkel scheint mehr Himmel durch den Rumpf.",
        "Interne Schnitt-Komponenten (Rampen-Scharniere, Stoßwellen, Aktuatoren) bleiben in der geschlossenen Außenansicht verborgen und erscheinen beim Wechsel in Technik-Schnitt, Röntgen oder Skelett wieder vollständig.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.6.0", date: "2026-12-06", type: "feature", title: "Realistische Schwenkflügel-Hydraulik, volumetrischer Raketen-Rauch & Android-WebGL-Recovery",
      author: "Joe",
      highlights: [
        "Realistisch gedrosselte Schwenkflügel-Hydraulik (~4,8 s für den vollen Schwenk von 20° auf 68° mit schwerem Ease-In und Ease-Out statt ruckartiger Bewegung).",
        "Komplett erneuerter Fox-3-Raketenabschuss mit hellem Zündblitz, mehrstufigem orange-weißem Triebwerksstrahl, kurzem dynamischem Punktlicht auf Rumpf & Flügel sowie weichem, rotierendem Billboard-Rauchschweif.",
        "Saubere WebGL-Context-Loss-/Restore-Wiederherstellung (PMREM-Umgebung, Schatten, Texturen & Bloom) sowie Pausierung bei Tab-/App-Wechsel auf Android Chrome.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.5.1", date: "2026-12-06", type: "patch", title: "Geschlossene Außenansicht als Startzustand",
      author: "Joe",
      highlights: [
        "F-14D Super Tomcat startet nun standardmäßig vollständig geschlossen mit intakter Außenhaut und geschlossenem Cockpit.",
        "Technik-Schnitt (Cutaway) und Röntgenansicht werden erst aktiviert, wenn der Nutzer sie explizit einschaltet.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.5.0", date: "2026-12-06", type: "feature", title: "Waffen-Loadouts, interaktiver Fox-3-Raketenabschuss, M61A1 Vulcan & direktes Schwenkflügel-HUD",
      author: "Joe",
      highlights: [
        "4 umschaltbare Bewaffnungs-Loadouts an den festen Rumpf- und Wing-Glove-Stationen (CAP 2-2-2, Heavy Intercept mit 6× AIM-54C Phoenix, Bombcat mit GBU & LANTIRN sowie Clean) – kollisionsfrei über 20°–75° Flügelpfeilung.",
        "Interaktiver Raketenabschuss („Rakete abfeuern“ / Taste F) mit realistischem Tunnel-Ausstoß, Zündflamme, Rauchspur, Status-Callout und automatischem Nachladen.",
        "Direkte Schwenkflügel-Steuerung (Schieberegler, 20°/45°/68°/75°-Schnellwahl & CADC-Auto) jetzt prominent im Haupt-HUD für Mobilgeräte und Desktop.",
        "Lichtdicht versiegelte, matt-dunkelgraue Überschall-Lufteinläufe mit F110-Verdichterscheibe, gut sichtbaren AICS-Rampen sowie interner 6-läufiger M61A1-Vulcan-Bordkanone samt Munitionstrommel.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.4.0", date: "2026-12-05", type: "feature", title: "Ruhige Panorama-Landschaft mit statischen World-Space-Chunks & Höhenflug",
      author: "Joe", model: "Neon",
      highlights: [
        "Statische, recycelbare 9×9-World-Space-Terrain-Chunks (25,2 × 25,2 km) mit identischen Rand-Normalen, Kanten-Skirts und gestaffeltem Nachladen komplett ohne Wabbeln, Vertex-Swimming oder Aufploppen.",
        "Deutlich weiter horizontaler Maßstab mit breiten Fjord-Becken, organischen Buchten, Küsteninseln, gestaffelten Gebirgszügen sowie höherer Standard-Flughöhe (380 m, Regler 80–1.200 m) und ruhigem Panorama-Autopilot.",
        "Neuer GLSL-Geländeshader mit weichen Übergängen (Ufer, Nadelwald, alpine Matten, geschichteter Fels, Schnee nach Höhe/Neigung/Sonnenausrichtung), ziehenden Wolkenschatten und zweistufigem Nebel (Talnebel + bläulicher Ferndunst).",
        "Aufgelockerte Wolkenschicht auf Gipfelniveau teils unterhalb der Flughöhe, tiefenabhängiges Wasser mit ruhiger Fresnel-Spiegelung und Uferschaum sowie optimierte Tiefenpuffer-Präzision ohne Z-Fighting.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.3.0", date: "2026-12-05", type: "feature", title: "Endlose 3D-Fjord- & Alpen-Landschaft mit Tiefflug-Autopilot",
      author: "Joe",
      highlights: [
        "Endlos generierte 3D-Landschaft mit Floating-Origin-Technik und 7-stufigem GPU-Clipmap-Terrain ohne Pop-in oder Jitter bei bis zu Mach 2,34.",
        "Eigenes Terrain- & Wasser-Shading mit feuchtem Felsufer, Bergwäldern, geschichteten Felswänden, schneebedeckten Gipfeln, Fresnel-Himmelsreflexion und Ufer-Gischt.",
        "Atmosphärischer Himmel mit höhenabhängigem Distanznebel, vorbeiziehenden Wolkenclustern, dynamischem Geschwindigkeits-FOV, Flügelspitzen-Kondensstreifen und abschaltbarem Terrain-Autopilot mit Kurven-Banking.",
        "Drei umschaltbare Licht- und Biom-Stimmungen (Alpen-Fjord Golden Hour, Desert Canyon Sunset, Nordmeer Morgendunst) sowie Regler für Fluggeschwindigkeit und Flughöhe.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.2.0", date: "2026-12-05", type: "feature", title: "Realistisches 3D-Außenmodell (VF-103) mit echtem Cutaway & Röntgen-Shader",
      author: "Joe",
      highlights: [
        "Hochwertiges, realistisch proportioniertes 3D-Außenmodell der Grumman F-14 Tomcat in US-Navy-VF-103-Lackierung (Jolly Rogers) komplett lokal eingebunden.",
        "Vollständig gekoppelte Schwenkflügel (20°–75°), Pendel-Höhenruder (Tailerons), geneigte Seitenruder, Beaver-Tail-Luftbremsen und Fanghaken.",
        "Echter 3D-Technik-Schnitt schneidet gezielt nur die Außenhaut auf, sodass Titan-Zentralkasten, Überschall-Einlauframpen, APG-71-Radar und F110-Triebwerke ungeschnitten sichtbar bleiben.",
        "Neuer Fresnel-Röntgen-Modus für Hell- und Dunkelmodus, kalibrierte Kamera-Fokusse und exakt platzierte 3D-Hotspots.",
      ],
    },
    {
      app: "f14_tomcat", version: "0.1.0", date: "2026-12-03", type: "feature", title: "Erste Version",
      author: "Joe", model: "Neon",
      highlights: [
        "Interaktive 3D-Technik-Simulation der Grumman F-14D Super Tomcat mit Ti-6Al-4V-Titan-Zentralkasten, gekoppelten Hydraulik-Spindelantrieben (20°–75° Schwenkflügel), variablen Überschall-Lufteinläufen (3 Rampen mit schrägen Verdichtungsstößen) und komprimierbaren Dichtkissen.",
        "Zwei General Electric F110-GE-400 Nachbrenner-Triebwerke im technischen Längsschnitt (3-Stufen-Fan, Bypass, 6-Stufen-Hochdruckverdichter, Ringbrennkammer, koaxiale N1-/N2-Wellen, Flammenhalter und 16-Lamellen-Schubdüse) mit durchgehender thermodynamischer Gasströmung und pulsierenden Mach-Diamanten.",
        "Vier Ansichtsmodi (Außenansicht, Technik-Schnitt, Röntgen, Skelett & Strömung), fünf Flugzustand-Presets von Trägerlandung bis Mach 2,34, fünf Kamera-Fokusse mit Infokarten, Zeitlupe (0,1× / 0,25× / 1×) sowie optionales F110-Turbinen-Audio.",
      ],
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      model: "Neon",
      version: "0.7.7",
      date: "2026-12-26",
      type: "patch",
      title: "Zuverlässige Ein-Finger-Kamerasteuerung auf Touch-Geräten",
      highlights: [
        "Ein-Finger-Drehen und -Neigen funktioniert jetzt zuverlässig, auch nach Pinch-Zoom, über Hotspot-Markierungen und bei CIWS-Einblendungen.",
        "Auf dem Smartphone startet die Info-Karte eingeklappt und die Werkzeugleiste ist einreihig, damit mehr 3D-Fläche bedienbar bleibt.",
        "Die Kamera lässt sich weiter neigen und bleibt dabei stets über dem Wasser."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      model: "Neon",
      version: "0.7.6",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      model: "Neon",
      version: "0.7.5",
      date: "2026-12-26",
      type: "patch",
      title: "Rechtlicher Hinweis & direkte Impressum-/Datenschutz-Links in der Seitenleiste",
      highlights: [
        "Dezenten Marken-Hinweis sowie direkte Links zu Impressum und Datenschutzerklärung am unteren Ende der Seitenleiste ergänzt."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      version: "0.7.4",
      date: "2026-12-11",
      type: "patch",
      title: "CIWS-Plattformen kollisionsfrei außerhalb der Flugdeck-Kante",
      highlights: [
        "Alle drei Phalanx-CIWS-Sponsons sauber nach außen vor die Flugdeck-Kante versetzt, sodass das Flugdeck nicht mehr durch Sockel oder Geschützträger schneidet.",
        "Kamera-Preset und 3D-Hotspot für Phalanx 1 auf die neue Position nachgezogen."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      version: "0.7.3",
      date: "2026-12-11",
      type: "patch",
      title: "CIWS-No-Fire-Zone & seewärtiger Anflugsektor korrigiert",
      highlights: [
        "Strikte seewärtige Azimut- und Elevations-Begrenzung (No-Fire-Zone) für alle drei Phalanx-CIWS-Geschütze eingebaut – kein Zielen oder Feuern mehr über Flugdeck, geparkte F-14 oder Richtung Insel.",
        "Spawn- und Anflugkorridor aller Raketenwellen im CIWS-Abwehrmodus auf den freien, seewärtigen Feuerbereich begrenzt."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      version: "0.7.2",
      date: "2026-12-07",
      type: "patch",
      title: "Heckspiegel-Normalen & Backface Culling am Rumpf korrigiert",
      highlights: [
        "Dreiecks-Reihenfolge (CCW) am Heckspiegel der Rumpf-Geometrie korrigiert, sodass die Außenhaut von hinten sauber geschlossen dargestellt wird."
      ]
    },
    {
      app: "nimitz_carrier",
      author: "Joe",
      version: "0.7.1",
      date: "2026-12-06",
      type: "patch",
      title: "Kein schwarzes Flugdeck nach Minimieren auf Android Chrome",
      highlights: [
        "Flugdeck-, Rumpf-, Nummerierungs- und Partikeltexturen werden direkt im Arbeitsspeicher gesichert und bleiben nach App-Wechseln auf Android jederzeit sichtbar.",
        "Zentrale WebGL-Wiederherstellung erneuert Umgebungslicht, Schatten, Ozean-Shader und Bloom sauber ohne Detailverlust."
      ]
    },
    {
      app: "nimitz_carrier", version: "0.7.0", date: "2026-12-06", type: "feature", title: "Rumpf-verankerte CIWS-Sponsons, bündige Deckrand-Aufzüge & 3D-Bugwelle mit Gischt",
      author: "Joe",
      highlights: [
        "Alle drei Phalanx-CIWS-Plattformen sitzen jetzt realistisch nah am Deckrand mit massiven, direkt in die schräge Rumpfwand eingelassenen Stahlkonsolen und Diagonalstreben – ohne freischwebende Streben oder Deckrand-Artefakte.",
        "Alle vier Deckrand-Aufzüge (25,0 × 15,8 m) sind wieder authentisch bündig in die Flugdeck-Silhouette eingelassen: Die F-14D-Fahrwerke stehen sicher auf der Plattform, während Nase bzw. Heck vorbildgetreu leicht über die offene Wasserseite ragen.",
        "Komplett überarbeitete Bugwelle und Kielwasser: plastisch aufgeworfener 3D-Wellenkamm am Clipper-Bug, fein vernetzter organischer Schaum-Shader mit türkisem Luftblasen-Übergang, 19°-Kelvin-V-Welle, aufgewühlte Schraubenwasser-Spur und animierte Gischt-Partikel am Bugsteven.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.6.0", date: "2026-12-06", type: "feature", title: "Freie CIWS-Autonom-Kamera (OrbitControls) & mobiles Trackpad-Zielen mit Multi-Touch-Feuerbutton",
      author: "Joe",
      highlights: [
        "Freie, stufenlose Kamera im CIWS-Autonom-Modus: Ausgehend von der 3/4-Startperspektive lässt sich das Phalanx-Geschütz per Maus/Touch frei umkreisen und stufenlos vom Gatling-Laufbündel bis zur Träger-Gesamtübersicht zoomen (inkl. Wasseroberflächen-Limit und ↺-Kamera-Reset).",
        "Relatives Trackpad-Zielen auf Touch-Geräten im CIWS-Manuell-Modus: Wischen irgendwo auf dem Spielfeld bewegt das Fadenkreuz relativ zur Daumenbewegung ohne Sprung unter den Finger, sodass das Sichtfeld auf anfliegende Raketen komplett frei bleibt.",
        "Dedizierter, halbtransparenter FEUER-Button unten rechts mit strikter Multi-Touch-Trennung (pointerId) für gleichzeitiges Zielen und Feuern, aktivem Feuer-/Überhitzungs-Status sowie kurzem Bedienhinweis beim Wechsel.",
        "Saubere Modus-Übergänge zwischen Autonom, Manuell, Technik-Explainer und Flugmodus ohne hängende Feuer- oder Pointer-Zustände.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.5.0", date: "2026-12-06", type: "feature", title: "Android-Chrome-Fix, Hero-3/4-CIWS-Kamera, hydraulischer Fangseil-Rückzug & ruhigerer Flugbetrieb",
      author: "Joe",
      highlights: [
        "Android-/Mobile-Chrome-Fix gegen schwarzes Flugdeck & Detailverlust nach Tab-/App-Wechsel: vollständige WebGL-Context-Loss-/Restore-Wiederherstellung (PMREM, Shadow-Maps, CanvasTexture-Re-Upload, Bloom-Composer) sowie saubere Pausierung & Clock-Reset bei visibilitychange/pageshow.",
        "Neue responsive Hero-3/4-Gun-Deck-Kamera für die CIWS-Abwehr (Desktop & Smartphone-Hochformat ohne Abschneiden), markantere 6-läufige M61A1-Vulcan-Gatling mit Hitzeglühen, unterbrochene schnelle Leuchtspursalven, Abfang-Druckwelle, Rückstoß-Rütteln & aufgeräumte Mobile-UI (kein X-Ray-Überlappen, kompakter 2-s-Toast).",
        "Durchgehend ruckelfreies Rangieren auf Aufzügen & Hangardeck ohne 180°-Richtungs-Snaps: F-14Ds fahren in fester Ausrichtung auf den Aufzügen, parken ruhig in Hangar Bay 2 und wechseln im realistischen Wendekreis nach Bay 1.",
        "Realistischer hydraulischer Fangseil-Rückzug über ~3,2 Sekunden nach dem Ausklinken samt Nachschwingen sowie spürbar entzerrter 120-Sekunden-Flugbetrieb (40 s Taktung).",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.4.0", date: "2026-12-06", type: "feature", title: "Kollisionsfreie Aufzüge, Hangar-Schlepper-Ablauf & aufgewertete Phalanx-CIWS-VFX",
      author: "Joe",
      highlights: [
        "Vergrößerte, exakt ausgerichtete Deckrand-Aufzüge (24 × 22,4 m) mit voller F-14D-Clearance im 75°-Oversweep, echten offenen Rumpf-Hangartoren und null Clipping am Oberdeck.",
        "Realistischer Hangardeck-Ablauf ohne Verschwinden: Ein animierter gelber Deckschlepper (Tow Tractor) zieht gelandete Jets über die geöffneten Hangartore tief ins beleuchtete Hangardeck und zurück auf Aufzug 1.",
        "Detailreiches Mk-15-Phalanx-CIWS-Modell mit markanter, rotierender 6-läufiger 20-mm-M61A1-Vulcan-Gatling, Munitionstrommel und deutlich näherer Action-Kameraperspektive.",
        "Komplett überarbeitete weiche Partikel-Effekte für Geschützrauch, Raketen-Rauchschweif, dichte Leuchtspursalven, pulsierendes Mündungsfeuer und überzeugende Abfang-Explosionen.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.3.0", date: "2026-12-06", type: "feature", title: "Bewaffnete F-14Ds, präzise Katapult-Ausrichtung, lebendige Deck-Crew & verfeinerte Insel",
      author: "Joe",
      highlights: [
        "Startende, fliegende und landende F-14D Tomcats tragen jetzt das CAP-2-2-2-Einsatz-Loadout (AIM-54, AIM-7, AIM-9 & Zusatztanks), während geparkte Deck-Maschinen im 75°-Oversweep mit leichtem Deck-Setup kollisionsfrei in ihren Boxen stehen.",
        "Katapult-Schlitten rastet exakt am F-14-Bugfahrwerk mittig auf der Spur vor dem JBD ein; die große Bug-Nummer „68“ steht nun korrekt ausgerichtet in Fahrtrichtung.",
        "Lebendige, kollisionsfreie Rainbow-Shirts-Deck-Crew außerhalb aller Gefahrenzonen mit duckender Katapult-Crew, winkenden Einwinkern, blickfolgenden Beobachtern und patrouillierenden Soldaten.",
        "Schlankere, längere 70er-Jahre-Insel mit auskragender Brücke, abgeschrägter Pri-Fly-Verglasung, Laufgängen, Doppel-Mast-Radarsilhouette (SPS-48E & Gitter-SPS-49) und „68“ an der Stirnseite.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.2.1", date: "2026-12-06", type: "patch", title: "Beschreibung um aktive Phalanx-CIWS-Raketenabwehr ergänzt",
      author: "Joe",
      highlights: [
        "Seitenbeschreibung um die aktive Mk-15-Phalanx-CIWS-Raketenabwehr ergänzt.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.2.0", date: "2026-12-06", type: "feature", title: "Hydrodynamischer Clipper-Bug, Shooter-Startanimation & nahtlose Deck-Logistik",
      author: "Joe",
      highlights: [
        "Neu modellierter, strömungsgünstiger Rumpf mit scharfem Clipper-Bug, angedeutetem Wulstbug, geschwungenem Ausfall unter dem Bugüberhang, Stützschotten, Ankerklüsen und sauberen US-Navy-Haze-Grey-Bordwänden samt Hangaröffnungen, Sponsons und Laufgängen.",
        "Animierter Catapult Officer („Shooter“) mit gelber Schwimmweste und grünem Helm mit roten Streifen neben Katapult 1: synchronisierte 5-Phasen-Startsequenz vom Run-up-Kreisen über den Salut-Check bis zum tiefen Ausfallschritt mit Deck-Tippen und Startsignal.",
        "Durchgängige, nahtlose 3-Jet-Deck-Logistik ohne Aufploppen: Landung am 9°-Winkeldeck, 75°-Oversweep-Flügelklappen, Yellow-Shirt-Abtransport über Steuerbord-Aufzug 2 ins Hangardeck und parallele Startvorbereitung über Aufzug 1 auf Katapult 1.",
        "Volle Kompatibilität mit X-Ray-Modus, Hotspots, Mk-15-Phalanx-CIWS-Abwehr und kollisionsfreiem Spiel-Modus „Landen & Starten“.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.1.1", date: "2026-12-05", type: "patch", title: "Realistischer Flugbetrieb im Wechsel (Katapultstart & Fangseil-Landung)",
      author: "Joe", model: "Gemini 4 Neon",
      highlights: [
        "Automatischer Flugbetrieb wechselt jetzt zuverlässig 1:1 zwischen Katapultstarts (C-13) und Fangseil-Landungen (Wire 3) statt in einer Endlos-Startschleife zu hängen.",
        "Realistische 18-Sekunden-Taktung nach vollständig abgeschlossenem Manöver samt eingefahrenem Jet Blast Deflector – nach dem ersten Start folgt die erste Landung direkt kurz darauf.",
        "Landende Jets kommen sichtbar im Endanflug rein, fangen Wire 3 inklusive Seildehnung, lösen das Seil und rollen mit angelegten Schwenkflügeln sauber vom Winkeldeck.",
      ],
    },
    {
      app: "nimitz_carrier", version: "0.1.0", date: "2026-12-05", type: "feature", title: "Erste Version",
      author: "Joe", model: "Gemini 4 Neon",
      highlights: [
        "Maßstabsgetreuer 333-m-Flugzeugträger USS Nimitz (CVN-68) auf animiertem Custom-Ozean mit Bugwelle, Wasserlinien-Gischt, Kielwasser und wählbarer Lichtstimmung (Tag, Sunset, Nordatlantik-Seegang).",
        "X-Ray-Flugdeck-Transparenz legt C-13-Dampfkatapult-Doppelzylinder samt Dampfströmung sowie Mk-7-Fangseil-Hydraulikzylinder unter Deck synchron zu Katapultstart- und Fangseil-Sequenzen der F-14D frei.",
        "Optionaler Spiel-Modus „Selbst landen & starten“ ab 1,35 km Endanflug mit IFLOLS-Meatball-HUD, Fangseil-1–4- & LSO-Bewertung (OK 3-WIRE, FAIR, BOLTER), anschließendem Katapultstart sowie Desktop- und Touch-Steuerung.",
      ],
    },
    {
      app: "arcade", version: "0.3.0", date: "2026-11-25", type: "feature", title: "Bestenlisten pro Level",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Eigene Bestenlisten für die ersten beiden e-Roadtrip-Level",
        "Tabs für Level 1, Level 2 und die Gesamtbestenliste",
        "Level-Bestwerte auf der e-Roadtrip-Spielkarte",
        "Plausibilitätsprüfung für eingereichte e-Roadtrip-Ergebnisse",
      ],
    },
    {
      app: "arcade", version: "0.2.0", date: "2026-11-25", type: "feature", title: "Versionen und Changelogs",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Versionsnummern und Changelogs für jedes öffentliche Spiel und Quiz",
        "Update-Hinweis mit blauem Punkt auf der Spielkarte",
        "Neue Seite „Changelogs“ mit Filter nach Spiel und Quiz sowie Angabe, wer die Änderung gemacht hat",
        "Link „Changelogs“ im Footer und im Menü",
      ],
    },
    {
      app: "arcade", version: "0.1.0", date: "2026-11-13", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false,
      highlights: [
        "Der Start des Web-Projekts HunterJoe Arcade",
      ],
    },
    {
      app: "eroadtrip",
      author: "Joe",
      version: "0.9.3",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Oberfläche, Planer, Autohaus und Beschriftungen im Spiel werden beim Wechsel auf Englisch vollständig übersetzt."
      ]
    },
    {
      app: "eroadtrip",
      author: "Joe",
      model: "Neon",
      version: "0.9.2",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "eroadtrip",
      author: "Joe",
      version: "0.9.1",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität im 3D-Autohaus",
      highlights: [
        "Die 3D-Fahrzeugvorschau im Autohaus sowie in Auto & Abo stellt Umgebungslicht und Texturen nach Tab- oder App-Wechseln auf Mobilgeräten automatisch wieder her.",
        "Schatten- und Lichttexturen im 3D-Showroom sind gegen das Leeren im Hintergrund abgesichert."
      ]
    },
    {
      app: "eroadtrip", version: "0.9.0", date: "2026-12-05", type: "feature", title: "Neue 3D-Automodelle im Autohaus und im Verkehr",
      author: "Joe",
      highlights: [
        "Sechs E-Autos im Autohaus und in „Auto & Abo“ (MG4, Tesla Model S, Model 3 Highland, Model Y Juniper, VW Polo/ID. Polo und Porsche Taycan Turbo) erscheinen jetzt als vorbildgetreue 3D-Modelle mit glänzendem Klarlack, dunklem Glas, Alufelgen und leuchtenden Scheinwerfern sowie Rücklichtern.",
        "Jedes 3D-Modell steht maßstabsgetreu auf dem drehbaren Podest mit weichem Bodenschatten, passend zu Hell- und Dunkelmodus sowie Wisch-Drehen und Zoom.",
        "Auf der Autobahn, in den Städten, an Autohöfen, auf der Europakarte und am Alpenpass fahren jetzt hochauflösende Top-Down-Fahrzeuge aus denselben 3D-Modellen – inklusive neuem Sattelzug, Lieferwagen und europäischem Polizeiwagen.",
        "Dynamische Bremslichter beim Verzögern auf der Autobahn und präzise abgestimmte Fahrzeuggrößen für saubere Fahrspuren und Ladebuchten.",
      ],
    },
    {
      app: "eroadtrip", version: "0.8.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "eroadtrip", version: "0.8.1", date: "2026-12-01", type: "patch", title: "Neues Model Y Juniper im Autohaus",
      author: "Michi", model: "Grok 4.7",
      highlights: [
        "Das Model Y Juniper im Autohaus ist komplett neu und detaillierter modelliert, mit Lichtleisten vorn und hinten, Aero-Felgen und Spiegeln an den Türen.",
        "Lack, Glas und Felgen des Juniper zeigen beim Drehen Lichtreflexe aus dem Showroom.",
      ],
    },
    {
      app: "eroadtrip", version: "0.8.0", date: "2026-11-30", type: "feature", title: "Eigene Ladeparks, Baustellen und drehbares Auto",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Ladeparks, Autohöfe und Dorfstopps sehen je Ort anders aus, mit eigenen Gebäuden, Rampen und Buchten. Auf den Höfen läuft ein bisschen Betrieb.",
        "In Auto & Abo siehst du dein Auto als drehbares 3D-Modell. Im Händler dreht es weiter von allein, per Wischen drehst du selbst. Der Zoom ist in beiden Ansichten begrenzt.",
        "Vor Baustellen fädelst du früher ein. Manchmal stehen Bauarbeiter, Bagger oder Muldenkipper neben der Fahrbahn.",
        "In der Stadt bleibt Norden oben, die Minimap ist weg. Am Touch fährst du mit den Tasten, quer Wischen lenkt. Die Handbremse ist entfallen.",
        "Das Model Y Juniper im Autohaus folgt stärker der echten Form: Dach über der Kabine, dann ein kurzes, steiles Heck.",
      ],
    },
    {
      app: "eroadtrip", version: "0.7.1", date: "2026-11-29", type: "patch", title: "Schärfere Autos im Pixel-Autohaus",
      author: "Michi", model: "Astra 6.2",
      highlights: [
        "Im Pixel-Autohaus sind die neun Autos schärfer gezeichnet. Scheinwerfer und Rückleuchten folgen den Originalen, das Model Y Juniper steht höher und hat eine kürzere C-Säule.",
      ],
    },
    {
      app: "eroadtrip", version: "0.7.0", date: "2026-11-29", type: "feature", title: "Autohändler, Reiseplaner und Bordcomputer",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Im Pixel-Autohaus stehen der kompakte ID. Polo, das Model Y Juniper mit Lichtbändern und der ID.7 Tourer GTX als Neuwagen. Model S und Taycan Turbo sind gebraucht. Der Händler zeigt Antrieb, Komfort und DC-Ladezeit von 10 bis 80 %. Händlerabschlag und Kilometer mindern den Restwert.",
        "Der Familien-Sommerurlaub startet in Köln und bietet eine neue Route über Frankfurt und Straßburg. Plane nacheinander in drei Schritten mit klarerer Reichweitenampel, negativen Akku-Prognosen und Wetter auf Deutsch. Unter „Stopps“ stellst du je Etappe das Tempo ein und klappst die Ladepunkte auf. Der Akkustand am Ziel kostet keine Punkte mehr.",
        "Der Bordcomputer zeigt Tempo und Tempolimit und lässt dich Zieltempo und Zeitraffer ändern. ⚡ markiert einen Ladestopp, 🏁 ein Zwischen- oder Levelziel. Solange der Ladestopp als Nächstes ansteht, kannst du zwischen Anfahren und Auslassen wechseln. „Ankunft mit“ zeigt den Akkustand am nächsten Halt. Darunter stehen die Restkilometer und die Ankunftsuhrzeit, zum Beispiel „27km • 8:25“. Die aktuelle Uhr steht unten links. Spieluhrzeiten zeigen die Stunde ohne führende Null. Im Halt-Menü findest du Navi, Reiseplan, früheres Laden und WC-Stopp.",
        "Ladestopps zeigen Dauer und Kosten bis zum Ladeziel. Beim Schnellladen siehst du die Ladekurve.",
        "Der erste harte Stoß in Aachen gibt dir Zeit zur Orientierung. Bei Treffern an Gebäuden und Gegenständen fährst du weiter und bekommst nur Minuspunkte für „Schäden am Fahrzeug“. In der Stadt fahren ab und zu Streifen ohne Blaulicht. Beobachtet eine Streife einen Unfall, eine überfahrene rote Ampel oder einen missachteten Zebrastreifen, verfolgt sie dich bis zum Halt und klärt den Vorfall vor Ort. Winterhinweise erscheinen unterwegs. AWD bringt mehr Grip auf Pässen und bei Regen oder Sturm in der Stadt.",
      ],
    },
    {
      app: "eroadtrip", version: "0.6.0", date: "2026-11-25", type: "feature", title: "Winterfahrt an den Gardasee",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Neues Level 3 mit drei Winterrouten von München nach Sirmione, Glatteis in den Passkehren und Hindernissen. Level 2 startet mittags und endet nach einer langen Hotelnacht am frühen Nachmittag in Montpellier.",
        "Stadtfahrten in Aachen, Hannover, Montpellier und München nach echten Stadtplänen. Du startest auf deiner Fahrspur und blinkst im Stand mit der Lenkung.",
        "Leichter rückwärts in jeder freien Ladebucht einparken und Anbieter an den Säulen erkennen. Rempler an Gebäuden und Säulen verursachen Wertverlust. Sehr langsame Rempler bleiben folgenlos. Der Airbag öffnet sich erst bei einem sehr schnellen Aufprall.",
        "Planungskarte mit echten Küstenlinien und mehr Städten, abgedunkelte Dialoge und ein Navi mit allen Straßen bis zum nächsten Halt. Unnötige Ladestopps lassen sich auslassen.",
        "Restakku am Ziel kann Punkte kosten. Essen in der Ladepause kostet 20 €.",
      ],
    },
    {
      app: "eroadtrip", version: "0.5.0", date: "2026-11-25", type: "feature", title: "Globale Bestenlisten pro Level",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Eigene globale Bestenlisten für Level 1 und Level 2",
        "Top 10 und deine Platzierung direkt nach der Fahrt",
        "Bestenlisten-Knopf im Spiel mit Tabs für beide Level und die Gesamtwertung",
        "Abgeschlossene Fahrten zählen auch für die Gesamtbestenliste",
        "Einheitlicher Name „e-Roadtrip: Pixel Europe“ auf Karte, Spielseite und Bestenlisten",
      ],
    },
    {
      app: "eroadtrip", version: "0.4.0", date: "2026-11-25", type: "feature", title: "Ladeplanung und mobiles HUD",
      author: "Michi", model: "Sol 6.2",
      ref: "PR #4",
      highlights: [
        "Derselbe Ladepark ist auf Hin- und Rückweg nutzbar",
        "Maut wird pro Etappe abgebucht",
        "KI-Autos fahren rechts und kreisen nicht mehr",
        "Die Bremse hat Vorrang vor dem Gas. Das Hotel lädt acht Stunden lang mit 11 kW",
        "Überarbeitetes Handy-HUD",
      ],
    },
    {
      app: "eroadtrip", version: "0.3.0", date: "2026-11-25", type: "feature", title: "Auf nach Montpellier",
      author: "Michi", model: "Grok 4.7",
      ref: "PR #3",
      highlights: [
        "Level 2 nach Montpellier mit Hotel-Übernachtung",
        "Getrennte Planung für Hin- und Rückweg",
        "Vierfarbiger Reichweitenring",
        "Messe-Besuch mit Essen und AC-Laden",
        "Neue Autohöfe, Blitzer nach echter Geschwindigkeit und Unfall-Event mit Streaming-Option",
      ],
    },
    {
      app: "eroadtrip", version: "0.2.0", date: "2026-11-21", type: "feature", title: "Mehr Routen und bessere Übersicht",
      author: "Joe", model: "Hydrogen",
      highlights: [
        "Drei alternative Routen pro Level mit Vergleich",
        "Detaillierte Pixel-Europakarte mit Zoom und Anbieter-Logos",
        "Prognose des Akkustands bei Ankunft",
        "Etappenwahl, Anbieter-Filter und Reichweitenringe",
        "Pausen-Animationen, Stadtverkehr mit Regeln und Polizei sowie bessere Touch-Steuerung",
      ],
    },
    {
      app: "eroadtrip", version: "0.1.0", date: "2026-11-20", type: "feature", title: "Erste spielbare Version",
      author: "Joe", model: "Hydrogen",
      ref: "b6a44e4",
      banner: false,
      highlights: [
        "Level 1 Aachen ↔ Hannover Messe",
        "Ladeplanung mit echten Ladekurven und Lade-Abos",
        "Zeitraffer-Autobahn und Top-Down-Stadtfahrt",
        "Fahrzeug-Upgrades",
      ],
    },

    {
      app: "podracer",
      author: "Joe",
      version: "0.2.5",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Spieloberfläche und 3D-Torbeschriftung unterstützen jetzt den Wechsel zwischen Deutsch und Englisch."
      ]
    },
    {
      app: "podracer",
      author: "Joe",
      model: "Neon",
      version: "0.2.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "podracer",
      author: "Joe",
      model: "Neon",
      version: "0.2.3",
      date: "2026-12-26",
      type: "patch",
      title: "Direkte Links zu Impressum & Datenschutz im Start- und Ziel-Dialog",
      highlights: [
        "Direkte Links zu Impressum und Datenschutzerklärung dezent im Start- und Ergebnis-Dialog ergänzt."
      ]
    },
    {
      app: "podracer",
      author: "Joe",
      version: "0.2.2",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für Canyon-Texturen & Effekte",
      highlights: [
        "Sand-, Metall-, Boost-Pad- und Tor-Texturen bleiben nach dem Minimieren auf Android vollständig erhalten.",
        "Saubere WebGL-Wiederherstellung mit 3-Sekunden-Schutzfrist verhindert ungewollte Qualitätsabsenkungen beim Zurückkehren ins Rennen."
      ]
    },
    {
      app: "podracer", version: "0.2.1", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "podracer", version: "0.2.0", date: "2026-11-28", type: "feature", title: "Drei Runden unter zwei Sonnen",
      author: "Michi", model: "Sol 6.2",
      highlights: [
        "Fahre drei Runden gegen drei Rivalen und vergleiche eure Zeiten im Zieleinlauf.",
        "Pod-Kollisionen können Fahrer aus dem Rennen werfen. Kratzer, Funken und Rauch zeigen Schäden an.",
        "Über dem Sandstein-Canyon stehen zwei Sonnen und ein Ringplanet. Die Triebwerke wirbeln Sand auf.",
        "Vergleiche Zwischenzeiten, jage den Ghost deiner Bestrunde und passe Grafik und Schatten im Cockpit an.",
      ],
    },

    // Retrospective debut entries do not show update banners.
    {
      app: "podracer", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "podracer", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Kollisionsabfrage & Steuerungs-Fixes",
      author: "Joe", model: "Neon",
      highlights: [
        "Durchgängige Kollisionsprüfung bei hohem Boost-Tempo verhindert Überspringen von Felsen und Energie-Pickups.",
        "Unterboden-Leuchten richtet sich präzise nach dem aktuellen Streckenabschnitt aus.",
        "Stumm-Anzeige beim Start, Fokusverlust beim Boost und Tastenkürzel bei geöffneten Dialogen korrigiert.",
      ],
    },
    {
      app: "podracer", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["3D-Rennen durch einen Wüsten-Canyon mit Boost-Pads und Hindernissen"],
    },
    {
      app: "solitaire3d",
      author: "Joe",
      model: "Neon",
      version: "0.1.5",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "solitaire3d",
      author: "Joe",
      version: "0.1.4",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für Karten- und Tischtexturen",
      highlights: [
        "Alle 52 Spielkarten, Kartenrücken, Ablagefelder und Tischoberflächen bleiben nach dem Minimieren auf Android scharf und richtig ausgerichtet.",
        "Sauberes Pausieren und automatisches Wiederherstellen von Licht und Schatten nach Tab- oder App-Wechseln."
      ]
    },
    {
      app: "solitaire3d", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "solitaire3d", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "solitaire3d", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Hell-Modus, Speicher-Optimierung & Touch-Fixes",
      author: "Joe", model: "Neon",
      highlights: [
        "HUD, Menüs und Sieges-Overlay unterstützen jetzt auch den Hell-Modus mit hohem Kontrast.",
        "Karten-Texturen benötigen deutlich weniger Grafikspeicher für stabileres Spiel auf Mobilgeräten.",
        "Abgebrochene Touch-Gesten lösen keine ungewollten Züge mehr aus und ein Neustart bricht laufende Sieges-Timer sauber ab.",
      ],
    },
    {
      app: "solitaire3d", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Spider Solitär mit vier Farben auf einem 3D-Kartentisch"],
    },
    {
      app: "minesweeper_3d_prompt_test",
      author: "Joe",
      model: "Neon",
      version: "0.1.5",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "minesweeper_3d_prompt_test",
      author: "Joe",
      version: "0.1.4",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für Zahlen- und Flaggen-Sprites",
      highlights: [
        "Zahlen- und Flaggen-Symbole auf den 3D-Würfeln bleiben nach dem Minimieren auf Android Chrome sichtbar.",
        "Automatische WebGL-Wiederherstellung nach Tab- oder App-Wechseln."
      ]
    },
    {
      app: "minesweeper_3d_prompt_test", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "minesweeper_3d_prompt_test", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "minesweeper_3d_prompt_test", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Grafikspeicher & Dialog-Scrollen",
      author: "Joe", model: "Neon",
      highlights: [
        "Unaufgedeckte Blöcke teilen sich ein gemeinsames Material und wechseln sauber zwischen Hell- und Dunkelmodus.",
        "Mausrad und Touch-Scrollen funktionieren wieder ungehindert in geöffneten Menüs und Bestenlisten.",
      ],
    },
    {
      app: "minesweeper_3d_prompt_test", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Minesweeper auf einem frei drehbaren und auffächerbaren 3D-Würfel"],
    },
    {
      app: "minesweeper",
      author: "Joe",
      version: "0.1.6",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Oberfläche und Telemetrie-Anzeige unterstützen jetzt den Wechsel zwischen Deutsch und Englisch."
      ]
    },
    {
      app: "minesweeper",
      author: "Joe",
      model: "Neon",
      version: "0.1.5",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "minesweeper",
      author: "Joe",
      version: "0.1.4",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für 3D-Würfel, Zahlen & Flaggen",
      highlights: [
        "Zahlen-, Minen-, Flaggen- und Kanten-Texturen bleiben nach dem Minimieren auf Android Chrome dauerhaft erhalten.",
        "Vollständige WebGL-Wiederherstellung inklusive Schatten und saubere Pausierung im Hintergrund."
      ]
    },
    {
      app: "minesweeper", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "minesweeper", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "minesweeper", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Spielstand-Sicherheit & Grafikspeicher",
      author: "Joe", model: "Neon",
      highlights: [
        "Lokale Spielstände werden beim Anzeigen und Laden strikt bereinigt und sicher wiederhergestellt.",
        "Geometrien von Portalen und Ikosaeder-Brettern werden beim Levelwechsel sauber freigegeben.",
      ],
    },
    {
      app: "minesweeper", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Räumliches Minensuchrätsel mit 13 Geometrien und optionaler Assistenz"],
    },
    {
      app: "roadster",
      author: "Joe",
      version: "0.1.5",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Oberfläche, Landeplattform-Beschriftung und Visier-Anzeige unterstützen jetzt Deutsch und Englisch."
      ]
    },
    {
      app: "roadster",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "roadster", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "roadster", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sicherheits-Header ergänzt",
      author: "Joe", model: "Neon",
      highlights: [
        "Content-Security-Policy und Referrer-Schutz für die Spielseite ergänzt.",
      ],
    },
    {
      app: "roadster", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Landeschwellen, Drohnenschiff & Steuerdüsen",
      author: "Joe", model: "Neon",
      highlights: [
        "Landewinkel nach vollen Drehungen sowie die grünen/roten Grenzwerte in HUD und Visier sind jetzt vollständig einheitlich.",
        "Das bewegliche Drohnenschiff stoppt nach einer erfolgreichen Landung unter dem Roadster.",
        "Kaltgas-Strahlen der seitlichen Steuerdüsen zeigen jetzt physikalisch korrekt entgegen der Schubrichtung.",
      ],
    },
    {
      app: "roadster", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Landespiel mit Rampe, Stickstoffdüsen und Gyro-Hilfe"],
    },
    {
      app: "zombie",
      author: "Joe",
      version: "0.1.6",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Spieloberfläche, Torbeschriftungen und Kampftexte unterstützen jetzt Deutsch und Englisch."
      ]
    },
    {
      app: "zombie",
      author: "Joe",
      model: "Neon",
      version: "0.1.5",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "zombie",
      author: "Joe",
      version: "0.1.4",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für Brücke, Tore & Figuren",
      highlights: [
        "Straßen-, Brücken-, Fässer- und Figurentexturen bleiben nach dem Minimieren auf Android zuverlässig sichtbar; Tor-Beschriftungen und Kampftexte werden sauber neu gezeichnet.",
        "Automatische Wiederherstellung von Schatten und Bloom-Effekt nach Tab- oder App-Wechseln."
      ]
    },
    {
      app: "zombie", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "zombie", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "zombie", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Tore, Salven-Limit & Touch-Steuerung",
      author: "Joe", model: "Neon",
      highlights: [
        "Die Lücke zwischen linkem und rechtem Tor in der Fahrbahnmitte wurde geschlossen.",
        "Schuss-Limit auf 320 Projektile erhöht und Spielende durch rote Tore beendet den Frame sofort sauber.",
        "Touch-Steuerung hält den Fingerkontakt zuverlässiger und Namensänderungen aktualisieren den letzten Lauf.",
      ],
    },
    {
      app: "zombie", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Brückenspiel mit Zombie-Wellen, Energietoren und Verstärkungen"],
    },
    {
      app: "tower",
      author: "Joe",
      version: "0.4.4",
      date: "2026-12-30",
      type: "patch",
      title: "Englische Sprachunterstützung ergänzt",
      highlights: [
        "Oberfläche und schwebende Kampftexte unterstützen jetzt Deutsch und Englisch."
      ]
    },
    {
      app: "tower",
      author: "Joe",
      model: "Neon",
      version: "0.4.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "tower",
      author: "Joe",
      model: "Neon",
      version: "0.4.2",
      date: "2026-12-07",
      type: "patch",
      title: "Freeze-Fix beim ersten Schuss von Puls-Turm und Plasma-Mörser",
      highlights: [
        "Behebt ein Einfrieren der Spiel- und 3D-Render-Schleife, sobald ein neu platzierter Puls-Turm oder Plasma-Mörser seinen ersten Schuss abgibt.",
        "Die Mündungsposition wird nun einheitlich über getTowerMuzzlePos() berechnet und per Regressionstest abgesichert."
      ]
    },
    {
      app: "tower",
      author: "Joe",
      version: "0.4.1",
      date: "2026-12-06",
      type: "patch",
      title: "Android- & Tab-Wechsel-Stabilität für alle 4 Biome & Effekte",
      highlights: [
        "Alle prozeduralen Kachel-, Pfad-, Mauer-, Himmel- und Krater-Texturen bleiben nach dem Minimieren auf Android erhalten; schwebende Kampftexte werden beim Zurückkehren sauber neu gezeichnet.",
        "Automatische Wiederherstellung von Schatten und Bloom-Effekt nach Tab- oder App-Wechseln."
      ]
    },
    {
      app: "tower", version: "0.4.0", date: "2026-12-05", type: "feature", title: "Turmdrehgeschwindigkeit & Energie-Generatoren",
      author: "Joe",
      highlights: [
        "Physikalische Turmdrehung mit Feuerfreigabe: Schneller Puls-Turm (240°/s) für Kurven, träger Mörser (95°/s) & Railgun (75°/s) für lange Geraden; Frost-Prisma bleibt 360° rundum.",
        "Neuer Energie-Generator (+10 / +20 / +34 ⚡ in 3 Stufen) belegt dieselben Bauplätze wie Geschütztürme – starke Kurven für Waffen freihalten, Randplätze für Strom nutzen.",
        "Live-Energieanzeige im HUD, Energiemangel-Hinweis mit Generator-Markierung und Verkaufsschutz bei laufendem Strombedarf.",
      ],
    },
    {
      app: "tower", version: "0.3.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Games-Übersicht.",
      ],
    },
    {
      app: "tower", version: "0.3.1", date: "2026-11-29", type: "patch", title: "Spezialaktionen nur während der Welle",
      author: "Michi", model: "Grok 4.7",
      highlights: [
        "Overdrive, EMP-Stoß, Plasma-Mine und Bastion-Strahl erscheinen nur, solange eine Welle läuft.",
        "Jede neue Welle startet mit allen vier Aktionen bereit. Die Abklingzeit läuft nur während der Welle.",
        "Vor der ersten Welle, zwischen den Wellen und auf dem Sieg- oder Niederlagenbild bleiben die vier Aktionen ausgeblendet.",
      ],
    },
    {
      app: "tower", version: "0.3.0", date: "2026-11-28", type: "feature", title: "Turm-Synergien, Spezialgegner, 4 Fähigkeiten & Taktik-Karten",
      author: "Joe", model: "Neon",
      highlights: [
        "Drei sichtbare Turm-Synergien belohnen clevere Kombinationen: Kältebruch (Frost + Mörser), Ziel-Lock (Puls + Railgun) und Hitzeschock (Napalm-Brand + Puls) mit Live-Kombo-Anzeige.",
        "Drei neue Spezialgegner fordern gezielte Konter: fliegende Luft-Drohnen (ab W7), getarnte Phantom-Späher (ab W8) und schwer gepanzerte Titan-Panzer (ab W9), frühzeitig in der Wellen-Vorschau sichtbar.",
        "Neue Taktik-Leiste mit vier aktiven Fähigkeiten neben dem Spielfeld: Overdrive, EMP-Stoß (Lähmung, Schildbruch & Enttarnen), platzierbare Plasma-Minen und panzerbrechender Bastion-Strahl.",
        "Gedeckelter Wellen-Zins auf ungenutztes Gold sowie einmalige Taktik-Bonuskarten nach den Wellen 4, 8, 12 und 16 bringen echte Spar- und Ausbau-Entscheidungen.",
      ],
    },
    {
      app: "tower", version: "0.2.0", date: "2026-11-28", type: "feature", title: "Zitadellen-Diorama, verzweigte Upgrades & 20-Wellen-Kampagne",
      author: "Joe", model: "Neon",
      highlights: [
        "Vier eigene 3D-Schauplätze mit Zitadellen-Mauern, Nachthimmel, Portal-Torhaus, Bastion-Kern und der neuen Gabelungskarte „Zwillings-Tor“ mit schließbarem Energietor.",
        "Verzweigte Stufe-3-Upgrades geben jedem der vier Türme zwei unterschiedliche Spielstile (z. B. Kettenblitz oder Schildbrecher, Streu-Salve oder Napalm-Brand).",
        "Neue 20-Wellen-Kampagne mit Sieg-Bildschirm, mehrphasigen Mittel- und Endbossen, Wellen-Vorschau mit Konter-Tipp sowie anschließendem Endlosmodus.",
        "Neues Grafikmenü (⚙) für Qualitätsstufen, Schatten, Bloom, Kontaktschatten und Live-FPS – plus schärfere Modelle, Mündungsfeuer, Krater, Trümmer und spürbarem Overdrive-Schub.",
        "Karten-Auswahl synchronisiert sich nun auch beim direkten Kartenwechsel zuverlässig.",
      ],
    },
    {
      app: "tower", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Lokales 3D-Hosting & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "3D-Engine wird jetzt direkt lokal ohne externes JavaScript-CDN geladen.",
        "Content-Security-Policy und Referrer-Schutz für die Seite ergänzt.",
      ],
    },
    {
      app: "tower", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Wellen-Balance, Banner & Grafikspeicher",
      author: "Joe", model: "Neon",
      highlights: [
        "Vorziehen von Wellen gewährt jetzt fair ausschließlich Gold-Bonus ohne Punkte-Farming.",
        "Der spezielle Hydra-Spalter-Banner in Welle 5 wird nun zuverlässig angezeigt.",
        "Kartenwechsel geben Portal- und Bastion-Ressourcen frei; abgebrochene Touch-Gesten bauen keine Türme mehr.",
      ],
    },
    {
      app: "tower", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Turmverteidigung mit drei Routen, ausbaubaren Türmen und Boss-Wellen"],
    },
    {
      app: "quiz_fussball",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_fussball", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_fussball", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_fussball", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fußball-Guru-Stufe & fairer Zeitbonus",
      author: "Joe", model: "Neon",
      highlights: [
        "Schwierigkeitsfilter „Fußball-Guru“ findet jetzt alle 120 kniffligen Fragen mit vollem 1,5×-Punktemultiplikator und 35 s Zeitbonus.",
        "Umschalten des Zeitmodus während einer Frage setzt den Zeitbonus nicht mehr zurück.",
      ],
    },
    {
      app: "quiz_fussball", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Fußballquiz mit Vereins-Special und Bestenlisten je Themenbereich"],
    },
    {
      app: "quiz_american_football",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_american_football", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_american_football", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_american_football", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_american_football", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Footballquiz zu Spielregeln, Ligageschichte und Fankultur"],
    },
    {
      app: "quiz_golf",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_golf", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_golf", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_golf", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_golf", version: "0.1.0", date: "2026-11-22", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Golfquiz zu Spielregeln, Ausrüstung, Turnieren und Plätzen"],
    },
    {
      app: "quiz_mil_air",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_mil_air", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_mil_air", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_mil_air", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_mil_air", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Geschichte und Technik der militärischen Luftfahrt"],
    },
    {
      app: "quiz_airliners",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_airliners", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_airliners", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_airliners", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_airliners", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Verkehrsflugzeugen und der Technik an Bord"],
    },
    {
      app: "quiz_etfs",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_etfs", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_etfs", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_etfs", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Profi-Filter & fairer Zeitbonus",
      author: "Joe", model: "Neon",
      highlights: [
        "Schwierigkeitsfilter „Steuer- & Quant-Profi“ berücksichtigt jetzt auch alle Expertenfragen mit 1,5×-Wertung.",
        "Umschalten des Zeitmodus während einer Frage setzt den Zeitbonus nicht mehr zurück.",
      ],
    },
    {
      app: "quiz_etfs", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Indexfonds, langfristigem Sparen und Besteuerung"],
    },
    {
      app: "quiz_bitcoin",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_bitcoin", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_bitcoin", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_bitcoin", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_bitcoin", version: "0.1.0", date: "2026-11-16", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Geschichte und Funktionsweise digitaler Währungen"],
    },
    {
      app: "quiz_porsche",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_porsche", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_porsche", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_porsche", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_porsche", version: "0.1.0", date: "2026-11-16", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Modellgeschichte und Technik von Sportwagen"],
    },
    {
      app: "quiz_f1",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_f1", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_f1", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_f1", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_f1", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Fahrern, Rennstrecken und Technik der Formel 1"],
    },
    {
      app: "quiz_apple",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_apple", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_apple", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_apple", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Start-Fix, Fragenverlauf & fairer Zeitbonus",
      author: "Joe", model: "Neon",
      highlights: [
        "Fehler beim Laden von Fragen und beim Umschalten zwischen Zeitbonus und Entspannt behoben.",
        "Gespielte Fragen werden nun korrekt im Anti-Wiederholungs-Verlauf gespeichert und der Überspringen-Joker ist abgesichert.",
        "Umschalten des Zeitmodus während einer Frage setzt den Zeitbonus nicht mehr zurück.",
      ],
    },
    {
      app: "quiz_apple", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Geschichte eines Technikunternehmens und seiner Produkte"],
    },
    {
      app: "quiz_md11",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_md11", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_md11", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_md11", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_md11", version: "0.1.0", date: "2026-11-16", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Konstruktion und Einsatzgeschichte eines dreistrahligen Verkehrsflugzeugs"],
    },
    {
      app: "quiz_naildesign",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_naildesign", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_naildesign", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_naildesign", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_naildesign", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Nagelpflege, Gestaltung und Materialkunde"],
    },
    {
      app: "quiz_torten",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_torten", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_torten", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_torten", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_torten", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Backtechniken, Tortendekoration und internationalen Klassikern"],
    },
    {
      app: "quiz_geburt",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_geburt", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_geburt", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_geburt", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Timer-Stabilität, Zeitmodus & Joker-Status",
      author: "Joe", model: "Neon",
      highlights: [
        "Timer-Anzeige im Sekundentakt und Umschalten des Entspannt-Modus während der Runde repariert.",
        "Der +10-Sekunden-Joker wird nach dem Einsatz sichtbar deaktiviert.",
        "Umschalten des Zeitmodus während einer Frage setzt den Zeitbonus nicht mehr zurück.",
      ],
    },
    {
      app: "quiz_geburt", version: "0.1.0", date: "2026-11-21", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Geburtsvorbereitung und der ersten Zeit nach der Entbindung"],
    },
    {
      app: "quiz_ai",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_ai", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_ai", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_ai", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_ai", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Geschichte und Funktionsweise künstlicher Intelligenz"],
    },
    {
      app: "quiz_movies",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_movies", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_movies", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_movies", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_movies", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Filmquiz zu unterschiedlichen Genres und Kinotechnik"],
    },
    {
      app: "quiz_egypt",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_egypt", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_egypt", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_egypt", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_egypt", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur Geschichte Ägyptens von der Frühzeit bis zur Moderne"],
    },
    {
      app: "quiz_diving",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_diving", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_diving", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_diving", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_diving", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Tauchpraxis, Ausrüstung und Physik unter Wasser"],
    },
    {
      app: "quiz_cpus",
      author: "Joe",
      model: "Neon",
      version: "0.1.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_cpus", version: "0.1.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_cpus", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Sicherheits-Header & sichere Lizenzlinks",
      author: "Joe", model: "Neon",
      highlights: [
        "Lizenzlinks werden vor der Ausgabe strikt auf HTTPS geprüft.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_cpus", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Bilderquiz zur Geschichte von Computerprozessoren"],
    },
    {
      app: "quiz_gpus",
      author: "Joe",
      model: "Neon",
      version: "0.1.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_gpus", version: "0.1.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_gpus", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Sicherheits-Header & sichere Lizenzlinks",
      author: "Joe", model: "Neon",
      highlights: [
        "Lizenzlinks werden vor der Ausgabe strikt auf HTTPS geprüft.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_gpus", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Bilderquiz zu PC-Grafikkarten aus verschiedenen Jahren"],
    },
    {
      app: "quiz_phones",
      author: "Joe",
      model: "Neon",
      version: "0.1.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_phones", version: "0.1.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_phones", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Sicherheits-Header & sichere Lizenzlinks",
      author: "Joe", model: "Neon",
      highlights: [
        "Lizenzlinks werden vor der Ausgabe strikt auf HTTPS geprüft.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_phones", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Bilderquiz zu Mobiltelefonen aus mehreren Generationen"],
    },
    {
      app: "quiz_pilze_aachen",
      author: "Joe",
      model: "Neon",
      version: "0.1.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_pilze_aachen", version: "0.1.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_pilze_aachen", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Sicherheits-Header & sichere Lizenzlinks",
      author: "Joe", model: "Neon",
      highlights: [
        "Lizenzlinks werden vor der Ausgabe strikt auf HTTPS geprüft.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_pilze_aachen", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Bilderquiz zur Bestimmung regionaler Pilzarten und ihrer Giftigkeit"],
    },
    {
      app: "quiz_swiss_trains",
      author: "Joe",
      model: "Neon",
      version: "0.1.3",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_swiss_trains", version: "0.1.2", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_swiss_trains", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Sicherheits-Header & sichere Lizenzlinks",
      author: "Joe", model: "Neon",
      highlights: [
        "Lizenzlinks werden vor der Ausgabe strikt auf HTTPS geprüft.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_swiss_trains", version: "0.1.0", date: "2026-11-15", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Bilderquiz zu Fahrzeugen der Schweizer Eisenbahn"],
    },
    {
      app: "quiz_emob",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_emob", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_emob", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_emob", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_emob", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu Elektroautos, Batterietechnik und Schnellladen"],
    },
    {
      app: "quiz_pol",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_pol", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_pol", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_pol", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_pol", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu wirtschaftspolitischen Ideen und Denkschulen"],
    },
    {
      app: "quiz_hist",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_hist", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_hist", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_hist", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_hist", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zu historischen Meilensteinen verschiedener Epochen"],
    },
    {
      app: "quiz_china",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz_china", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz_china", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz_china", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz_china", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Quiz zur neueren Geschichte Chinas"],
    },
    {
      app: "quiz",
      author: "Joe",
      model: "Neon",
      version: "0.1.4",
      date: "2026-12-26",
      type: "patch",
      title: "Lokale Schriftarten ohne externen Font-Abruf",
      highlights: [
        "Schriftarten werden jetzt lokal vom eigenen Server geladen, externe Font-Links wurden entfernt und die Sicherheits-Header entsprechend verschärft."
      ]
    },
    {
      app: "quiz", version: "0.1.3", date: "2026-12-05", type: "patch", title: "Zurück-Navigation auf Elternebene aktualisiert",
      author: "Joe", model: "Neon",
      highlights: [
        "Der Zurück-Knopf oben links führt jetzt direkt in die Quiz-Übersicht.",
      ],
    },
    {
      app: "quiz", version: "0.1.2", date: "2026-11-27", type: "patch", title: "Sichere Textausgabe & Sicherheits-Header",
      author: "Joe", model: "Neon",
      highlights: [
        "Antwortoptionen und Erklärtexte werden jetzt ausschließlich als sicherer Klartext gerendert.",
        "Content-Security-Policy und Referrer-Schutz für die Quiz-Seite ergänzt.",
      ],
    },
    {
      app: "quiz", version: "0.1.1", date: "2026-11-27", type: "patch", title: "Fairer Zeitbonus beim Moduswechsel",
      author: "Joe", model: "Neon",
      highlights: [
        "Umschalten zwischen „Ohne Zeitlimit“ und Zeitbonus während einer laufenden Frage füllt den Zeitbonus nicht mehr neu auf.",
      ],
    },
    {
      app: "quiz", version: "0.1.0", date: "2026-11-14", type: "feature", title: "Erste Version",
      author: "Joe", model: "Hydrogen",
      banner: false, highlights: ["Allgemeinwissen oder Themenmix mit optionalem Zeitlimit"],
    },
  ],
};

if (typeof window !== "undefined") window.ARCADE_RELEASES = arcadeReleases;
if (typeof module !== "undefined") module.exports = arcadeReleases;
