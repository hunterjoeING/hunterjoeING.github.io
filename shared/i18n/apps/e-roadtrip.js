// English i18n dictionary for e-Roadtrip: Pixel Europe
// Covers index.html, src/data/**, src/ui/**, src/sim/**, src/main.ts, and Phaser canvas labels.
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const WEATHER_EN = {
    klar: 'clear',
    Regen: 'Rain',
    Sturm: 'Storm',
    Schnee: 'Snow',
    Nebel: 'Fog'
  };

  const TRAFFIC_EN = {
    Hoch: 'High',
    Mittel: 'Medium',
    Niedrig: 'Low'
  };

  const ELEVATION_EN = {
    Flachland: 'Flat',
    'Hügelig': 'Hilly',
    'Bergig / Pässe': 'Mountainous / Passes'
  };

  const DENSITY_EN = {
    'Sehr dicht': 'Very dense',
    Ausgewogen: 'Balanced',
    'Dünn / Anspruchsvoll': 'Sparse / Challenging'
  };

  const ROUTE_SHORT_EN = {
    'Ruhr-Klassik': 'Ruhr Classic',
    'Nord-Flachland': 'North Flatlands',
    'Sauerland-Süd': 'Sauerland South',
    'Lux–Lyon': 'Lux–Lyon',
    'Reims–Nevers': 'Reims–Nevers',
    'Frankfurt–Elsass': 'Frankfurt–Alsace',
    'Brenner-Autobahn': 'Brenner Motorway',
    'Fernpass & Reschen': 'Fernpass & Reschen',
    Jaufenpass: 'Jaufenpass',
    'Eurotunnel M1': 'Eurotunnel M1',
    'Hoek + Lake Dist.': 'Hoek + Lake Dist.',
    'Fähre Newcastle': 'Newcastle Ferry',
    'A3 / A9 Klassik': 'A3 / A9 Classic',
    'A61 / A8 Alb': 'A61 / A8 Swabian Jura',
    'A45 / A7 Berge': 'A45 / A7 Mountains',
    'A22 / A1 Direkt': 'A22 / A1 Direct',
    'Venedig / Adria': 'Venice / Adriatic',
    'Reschen–Mailand': 'Reschen–Milan',
    'Hirtshals + E6': 'Hirtshals + E6',
    'Schweden E45': 'Sweden E45',
    'DK Westküste': 'DK West Coast'
  };

  const SUB_NAME_EN = {
    'Ohne Abo (Ad-hoc / Kreditkarte)': 'No Subscription (Ad-hoc / Credit Card)',
    'Tesla Supercharger Pass': 'Tesla Supercharger Pass',
    'Tesla Supercharger Fahrzeugtarif': 'Tesla Supercharger Vehicle Tariff',
    'Tesla Fahrzeug-Tarif (inklusive)': 'Tesla Vehicle Tariff (included)',
    'Supercharger gratis (Model S)': 'Free Supercharging (Model S)',
    'Ad-hoc Kartenzahlung': 'Ad-hoc Card Payment',
    'AC-Dorfladen Ad-hoc': 'Village Shop AC Ad-hoc',
    'EnBW mobility+ M': 'EnBW mobility+ M',
    'EnBW mobility+ L': 'EnBW mobility+ L',
    'EWE Go (inkl. McDonald’s Partner)': 'EWE Go (incl. McDonald’s Partner)',
    'Electra+ Fast Pass': 'Electra+ Fast Pass',
    'IONITY Passport Power': 'IONITY Passport Power',
    'Euro-AC Dorf & Stadt Pass': 'Euro-AC Village & City Pass',
    'Atlante Go': 'Atlante Go',
    'ENGIE Vianeo': 'ENGIE Vianeo'
  };

  const NETWORK_EN = {
    'AC Dorf': 'Village AC',
    'AC-Dorfladen': 'Village Shop AC'
  };

  const LEVEL_TITLE_EN = {
    'Level 1: Aachen ↔ Hannover Messe': 'Level 1: Aachen ↔ Hanover Fair',
    'Level 2: Familien-Sommerurlaub': 'Level 2: Family Summer Vacation',
    'Level 3: Winter-Alpenüberquerung': 'Level 3: Winter Alpine Crossing',
    'Level 4: Scotland Highlands': 'Level 4: Scottish Highlands',
    'Level 5: e-Cannonball Rally': 'Level 5: e-Cannonball Rally',
    'Level 6: Wohnwagen nach Italien': 'Level 6: Caravan to Italy',
    'Level 7: Ultimate Nordkapp – Lofoten': 'Level 7: Ultimate North Cape – Lofoten'
  };

  const GRADE_EN = {
    'S-Rang · Langstrecken-Meister!': 'S-Rank · Long-Distance Master!',
    'A-Rang · Souverän geplant': 'A-Rank · Masterfully Planned',
    'B-Rang · Sicher angekommen': 'B-Rank · Safe Arrival',
    'Solide E-Fahrt': 'Solid EV Trip',
    'C-Rang · Nervenaufreibend': 'C-Rank · Nerve-Wracking',
    'Fahrt abgebrochen': 'Trip Aborted'
  };

  const BAR_LABEL_EN = {
    'Zeit-Performance': 'Time Performance',
    Gesamtkosten: 'Total Cost',
    'Beifahrer-Stress & Peaks': 'Passenger Stress & Peaks',
    'Effizienz & Ladekurve': 'Efficiency & Charging Curve',
    'Dynamische Entscheidungen & Parken': 'Dynamic Decisions & Parking'
  };

  const BUDGET_KIND_EN = {
    Startsaldo: 'Opening Balance',
    Kauf: 'Purchase',
    Inzahlungnahme: 'Trade-in',
    'Fahrtprämie': 'Trip Prize'
  };

  const POLICE_TITLE_EN = {
    'Rote Ampel überfahren': 'Ran a Red Light',
    'Zebrastreifen missachtet': 'Failed to Yield at Crosswalk',
    'Kollision mit einem Auto': 'Collision with a Car',
    'Unfall mit einem Fußgänger': 'Accident with a Pedestrian',
    'Unfall mit einem Radfahrer': 'Accident with a Cyclist'
  };

  const POLICE_RESULT_EN = {
    'Die Polizei stellt fest, dass du den Unfall nicht verursacht hast.': 'Police confirmed you did not cause the accident.',
    'Vor Ort kooperativ geklärt.': 'Resolved cooperatively on site.',
    'Teilschuld anerkannt.': 'Shared liability accepted.',
    'Die Polizei bleibt bei ihrer Einschätzung.': 'Police stood by their assessment.',
    'Die Streife belässt es bei einer Verwarnung.': 'Officers let you off with a warning.',
    'Die Streife bleibt beim Bußgeld.': 'Officers stuck with the fine.',
    'Die Diskussion führt zu einer längeren Kontrolle.': 'Arguing led to a longer inspection.',
    'Nach der Diskussion bleibt es bei einer Verwarnung.': 'After some discussion, it remained a warning.'
  };

  const COLLISION_LABEL_EN = {
    'Kollision im Stadtverkehr': 'City Traffic Collision',
    'Kontakt / Beinahe-Unfall mit Fußgänger': 'Pedestrian Contact / Near Miss',
    'Kontakt am Radweg mit Radfahrer': 'Bike Lane Contact with Cyclist',
    'Kontakt mit einem parkenden Fahrzeug': 'Contact with a Parked Vehicle'
  };

  const COLLISION_REASON_EN = {
    'Du hast ein Hindernis bzw. eine Baustellen-Absperrung gestreift.': 'You grazed an obstacle or construction barrier.',
    'Dein Fahrzeug stand vorschriftsmäßig – der andere Verkehrsteilnehmer ist aufgefahren.': 'Your vehicle was properly stopped — the other road user ran into you.',
    'Du bist im Fußgänger-/Zebrastreifen-Bereich zu schnell an einem Passanten vorbeigefahren.': 'You drove too fast past a pedestrian in a crosswalk zone.',
    'Zu geringer Seitenabstand beim Überholen bzw. Kreuzen des Radwegs.': 'Too little side clearance while overtaking or crossing the bike lane.',
    'Ein anderer Pkw ist dir hinten/seitlich aufgefahren, während du bereits abgebremst hast.': 'Another car hit you from the rear/side while you were already braking.',
    'Der kreuzende Verkehr hat deine Vorfahrt missachtet.': 'Cross traffic failed to yield to your right of way.',
    'Du bist mit zu hoher Geschwindigkeit in das andere Fahrzeug gefahren.': 'You drove into the other vehicle at too high a speed.'
  };

  const BREAK_LABEL_EN = {
    '🍔 Etwas gegessen': '🍔 Had a meal',
    '🚻 Toilettenpause': '🚻 Restroom break',
    '🐕 Mit Hund Gassi gegangen': '🐕 Walked the dog',
    '🛝 Kinder auf dem Spielplatz': '🛝 Kids at the playground',
    '🛍️ Shoppen': '🛍️ Shopping'
  };

  const MESSE_REPORTS_EN = {
    'Halle 12: Der Kaffee war stärker als der Pitch. Drei Visitenkarten, ein Kuli, der nicht schreibt.':
      'Hall 12: The coffee was stronger than the pitch. Three business cards, one pen that does not write.',
    'Am Stand gegenüber lief den ganzen Vormittag dasselbe Video. Nach der dritten Schleife hat die Partnerin den Ton ausgemacht.':
      'The booth across the aisle played the same video all morning. After the third loop, your partner muted the sound.',
    'Jemand hat dir eine Tasche voller Kataloge in die Hand gedrückt. Die Tasche war das beste Produkt des Tages.':
      'Someone handed you a tote bag full of brochures. The tote bag was the best product of the day.',
    'In der Mittagsschlange stand ein Roboterarm und hat Brötchen belegt. Die Brötchen waren besser als der Roboter.':
      'In the lunch line, a robotic arm was making sandwiches. The sandwiches were better than the robot.',
    'Der Vortrag „Zukunft der Ladekurve“ endete, als der Beamer ausging. Alle haben trotzdem geklatscht.':
      'The talk “Future of the Charging Curve” ended when the projector died. Everyone clapped anyway.',
    'Du hast denselben Vertriebler dreimal getroffen. Beim dritten Mal habt ihr so getan, als wärt ihr alte Freunde.':
      'You bumped into the same sales rep three times. By the third time, you pretended to be old friends.',
    'Halle 27 roch nach Teppich und neuen Reifen. Der Hund wäre begeistert gewesen.':
      'Hall 27 smelled of carpet and fresh tires. The dog would have loved it.',
    'Ein Startup hat eine App gezeigt, die genau das kann, was dein Notizbuch schon kann. Nur mit Login.':
      'A startup demoed an app that does the exact same thing as your notebook. Just with a login.',
    'Am Ausgang gab es eine Tombola. Gewonnen hat der Stand, der die meisten Kulis verschenkt hat.':
      'There was a raffle at the exit. The booth that gave away the most pens won.',
    'Die Partnerin fasst die Messe in einem Satz zusammen: „Schön laut, und der Kaffee war umsonst.“':
      'Your partner sums up the fair in one sentence: “Nice and loud, and the coffee was free.”'
  };

  function trPlace(text) {
    if (!text) return text;
    let out = String(text);
    const replacements = [
      [/^Ziel\s+/, 'Destination '],
      [/\bHannover Messe\b/g, 'Hanover Fair'],
      [/\bMesseparkplatz Hannover\b/g, 'Hanover Fair Parking'],
      [/\bAC-Lader Messeparkplatz Hannover\b/g, 'AC Charger Hanover Fair Parking'],
      [/\bAC-Ladepunkt\b/g, 'AC Charger'],
      [/\bAC-Dorfladen\b/g, 'Village Shop AC'],
      [/\bNorthumberland Dorflader\b/g, 'Northumberland Village Charger'],
      [/\bLappland-Lader\b/g, 'Lapland Charger'],
      [/\bArktis-Hub\b/g, 'Arctic Hub'],
      [/\bEnBW Ladepark\b/g, 'EnBW Charging Park'],
      [/\bElectra\+ Ladepark\b/g, 'Electra+ Charging Park'],
      [/\bMesse-Hub\b/g, 'Fair Hub'],
      [/\bMesse-Süd\b/g, 'Fair South'],
      [/\bMesse-Nord\b/g, 'Fair North'],
      [/\bMesse E-Parkplatz\b/g, 'Fair EV Parking'],
      [/\bStrandhotel\b/g, 'Beach Hotel'],
      [/\bFährterminal\b/g, 'Ferry Terminal'],
      [/\bHirtshals Fähre\b/g, 'Hirtshals Ferry'],
      [/\bSchlafpause\b/g, 'Overnight Stop'],
      [/\bPassausgang\b/g, 'Pass Exit'],
      [/\bPasshöhe\b/g, 'Pass Summit'],
      [/\bZuhause\b/g, 'Home'],
      [/\bKöln\b/g, 'Cologne'],
      [/\bMünchen\b/g, 'Munich'],
      [/\bNürnberg\b/g, 'Nuremberg'],
      [/\bStraßburg\b/g, 'Strasbourg'],
      [/\bBrüssel\b/g, 'Brussels'],
      [/\bLüttich\b/g, 'Liège'],
      [/\bLuxemburg\b/g, 'Luxembourg'],
      [/\bNizza\b/g, 'Nice'],
      [/\bMailand\b/g, 'Milan'],
      [/\bVenedig\b/g, 'Venice'],
      [/\bFlorenz\b/g, 'Florence'],
      [/\bRom\b/g, 'Rome'],
      [/\bKopenhagen\b/g, 'Copenhagen'],
      [/\bGöteborg\b/g, 'Gothenburg'],
      [/\bNordkapp\b/g, 'North Cape'],
      [/\bPolarkreis\b/g, 'Arctic Circle'],
      [/\bSüdtirol\b/g, 'South Tyrol'],
      [/\bSchweden Inland\b/g, 'Inland Sweden'],
      [/\bSchottland-Grenze\b/g, 'Scottish Border'],
      [/\bPo-Ebene\b/g, 'Po Valley'],
      [/\bWestküste\b/g, 'West Coast'],
      [/\bKüstenstraße\b/g, 'Coastal Road'],
      [/\bAusfahrt\b/g, 'Exit'],
      [/\bRastanlage\b/g, 'Service Area'],
      [/\bFlughafen\b/g, 'Airport'],
      [/\bDFDS Fähre Nordsee\b/g, 'DFDS North Sea Ferry'],
      [/\bFehmarn Fähre\b/g, 'Fehmarn Ferry'],
      [/\bStena Fähre\b/g, 'Stena Ferry'],
      [/\bFähre\b/g, 'Ferry'],
      [/\bAtomstrom, 22 kW AC, 0,29 €\/kWh\b/g, 'Nuclear power, 22 kW AC, 0.29 €/kWh'],
      [/\bHannover Messe \/ Laatzen, von der A2\b/g, 'Hanover Fair / Laatzen, from A2'],
      [/\bHannover Messe \/ Laatzen, von der A30\b/g, 'Hanover Fair / Laatzen, from A30'],
      [/\bHannover Messe \/ Laatzen, von Kassel\b/g, 'Hanover Fair / Laatzen, from Kassel'],
      [/\bsüdlich von Reims\b/g, 'south of Reims'],
      [/\bNord Frankreich\b/g, 'Northern France'],
      [/\bMesse Hannover\b/g, 'Hanover Fair'],
      [/\bAlbaufstieg\b/g, 'Swabian Jura Ascent'],
      [/\bSchwäbische Alb\b/g, 'Swabian Jura']
    ];
    for (let i = 0; i < replacements.length; i++) {
      out = out.replace(replacements[i][0], replacements[i][1]);
    }
    return out;
  }

  function trSubName(name) {
    return SUB_NAME_EN[name] || trPlace(name);
  }

  function trRouteShort(name) {
    return ROUTE_SHORT_EN[name] || trPlace(name);
  }

  function trNetworkList(list) {
    return list
      .split(', ')
      .map(item => NETWORK_EN[item] || item)
      .join(', ');
  }

  function trWhere(where) {
    if (where === 'Frankreich (Abstand / Nötigung)') return 'France (tailgating / coercion)';
    if (where === 'Deutschland (Abstandsverstoß)') return 'Germany (tailgating violation)';
    return where;
  }

  function trFineLabel(label) {
    if (label === 'Anzeige') return 'Criminal complaint';
    if (label === 'Blitzer') return 'Speed camera';
    if (label === 'Trajectcontrole Niederlande') return 'Netherlands average speed check';
    if (label === 'ASFINAG Mautkamera') return 'ASFINAG toll camera';
    if (label === 'Verbale Carabinieri (Gespann)') return 'Carabinieri fine (trailer)';
    return label
      .replace(/^Blitzer \(\+(\d+) km\/h\)$/, 'Speed camera (+$1 km/h)')
      .replace(/^Radarkontrolle \(\+(\d+) km\/h\)$/, 'Speed trap (+$1 km/h)');
  }

  function trBreaksList(str) {
    return str
      .split(', ')
      .map(b => BREAK_LABEL_EN[b] || b)
      .join(', ');
  }

  function trOvernightNote(note) {
    let out = note;
    out = out
      .replace(/^Sehr gutes Hotel mit AC, Spa und Buffet/, 'Upscale hotel with AC, spa, and breakfast buffet')
      .replace(/^Budgethotel ohne Laden/, 'Budget hotel without charging')
      .replace(/^Im Auto am Rastplatz schlafen/, 'Sleep in the car at a rest area')
      .replace(/Hotel-AC (\d+) → (\d+) % in (\d+) Min/, 'Hotel AC $1 → $2% in $3 min')
      .replace(/Akku morgens unverändert bei (\d+) %/, 'Morning battery unchanged at $1%')
      .replace(/Einbruch −(\d+) €, \+(\d+(?:\.\d+)?) h Polizei/, 'Break-in −$1 €, +$2 h police');
    return out;
  }

  window.ArcadeI18n.registerDict('e-roadtrip', {
    title: 'e-Roadtrip: Pixel Europe',
    description:
      'Plan realistic EV road trips across Europe with charging curves, charging subscriptions, highway autopilot, top-down city traffic, dynamic events, and vehicle progression.',

    exact: {
      // =========================================================
      // 1. Page Shell, Topbar, Menu & Reset Dialog (index.html, GameControls.ts)
      // =========================================================
      'Zurück zu den Games': 'Back to Games',
      'Hell- oder Dunkelmodus wechseln': 'Toggle light or dark mode',
      'Spielmenü öffnen': 'Open game menu',
      'Spielmenü schließen': 'Close game menu',
      'Spielmenü': 'Game Menu',
      'Polizeikontrolle': 'Police Stop',
      'Fahrzeugauswahl': 'Vehicle Selection',
      'Vorheriges Auto': 'Previous car',
      'Position in der Fahrzeugauswahl': 'Position in vehicle selection',
      'Nächstes Auto': 'Next car',
      'Ladeanbieter-Filter & Reichweite': 'Charging Provider Filter & Range',
      'Karten-Steuerung': 'Map Controls',
      'Hineinzoomen': 'Zoom in',
      'Herauszoomen': 'Zoom out',
      'Route zentrieren': 'Center route',
      'Ganz Europa': 'All of Europe',
      'Autohändler': 'Car Dealer',
      'Roadtrip-Planung': 'Roadtrip Planner',
      'Name': 'Name',
      'Touch-Steuerung': 'Touch Controls',
      'Touch-Steuerung an': 'Touch Controls On',
      'Touch-Steuerung aus': 'Touch Controls Off',
      'Ton an': 'Sound On',
      'Ton aus': 'Sound Off',
      'Hell/Dunkel wechseln': 'Toggle Light/Dark',
      'Zum Autohändler': 'Go to Car Dealer',
      'Neu': 'New',
      'Kampagne löschen?': 'Delete Campaign?',
      'Fortschritt, Auto und gespeicherte Ladestopps werden zurückgesetzt.':
        'Progress, vehicle, and saved charging stops will be reset.',
      'Kampagne löschen': 'Delete Campaign',

      // =========================================================
      // 2. Dealer & Vehicles (DealerUI.ts, VehicleOwnership.ts, vehicles.ts)
      // =========================================================
      'Wähle dein erstes Auto.': 'Choose your first car.',
      'Akku': 'Battery',
      'Basisreichweite im Spiel': 'Base In-Game Range',
      'Basisverbrauch': 'Base Consumption',
      'Ladeleistung': 'Charging Power',
      'Ladezeit DC 10–80 %': 'DC Charge Time 10–80%',
      'An einer idealen Schnellladesäule inklusive Anschlusszeit':
        'At an ideal fast charger including plug-in setup time',
      'Vmax': 'Top Speed',
      'Anhängelast': 'Towing Capacity',
      'Antrieb': 'Drivetrain',
      'Komfort': 'Comfort',
      'Mehr Komfort bremst den Stressaufbau.': 'Higher comfort slows down stress buildup.',
      'Packspannung': 'Pack Voltage',
      'Supercharging': 'Supercharging',
      'Kostenlos': 'Free',
      'DC-Ladekurve': 'DC Charging Curve',
      'DC-Ladekurve des Fahrzeugs in SoC-Prozent und Kilowatt':
        'Vehicle DC charging curve in state of charge (%) and kilowatts',
      'Budget': 'Budget',
      'So rechnet der Händler': 'How the dealer calculates it',
      'Kauflevel unbekannt': 'Purchase level unknown',
      'Kaufpreis': 'Purchase Price',
      'Händlerabschlag': 'Dealer Margin',
      'Restwert (Mindestwert)': 'Trade-in Value (Minimum)',
      'Restwert (auf 50 € gerundet)': 'Trade-in Value (rounded to 50 €)',
      'Fehlbetrag': 'Shortfall',
      'Bleiben nach dem Kauf': 'Remaining after purchase',
      'Zum Planer': 'Back to Planner',
      'Budget-Historie': 'Budget History',
      'Gebraucht': 'Used',
      'Startsaldo': 'Opening Balance',
      'Kauf': 'Purchase',
      'Inzahlungnahme': 'Trade-in',
      'Fahrtprämie': 'Trip Prize',
      'Für dieses Level gesperrt': 'Locked for this level',
      'Im Besitz': 'Owned',
      'Budget reicht nicht': 'Insufficient budget',
      'Du hast noch kein eigenes Auto.': "You don't own a car yet.",
      'Wähle ein Auto beim Händler': 'Choose a car at the dealer',

      // Vehicle taglines (vehicles.ts)
      'Preiswerter LFP-Einsteiger: flache Ladekurve bis 60 %, kompakt & wendig. AC-Lader Serie 6,6 kW.':
        'Affordable LFP entry EV: flat charging curve up to 60%, compact & agile. Standard 6.6 kW AC onboard charger.',
      '71,3 kWh nach 5 % Degradation. Supercharger wirklich 0,00 €/kWh. Ab etwa 80 % nur noch rund 100 − SoC kW. AC: Dual Charger 22 kW.':
        '71.3 kWh after 5% degradation. Supercharging truly 0.00 €/kWh. Above ~80% tapers to about (100 − SoC) kW. AC: 22 kW Dual Charger.',
      'Kompakter Fronttriebler mit 52 kWh (NMC), 1.200 kg Anhängelast und 11 kW AC.':
        'Compact front-wheel-drive EV with 52 kWh (NMC), 1,200 kg towing capacity, and 11 kW AC.',
      '60-kWh-LFP-Effizienzwunder (cW 0,219): 172-kW-Peak, starke LFP-Ladekurve & Supercharger inkl. AC 11 kW.':
        '60 kWh LFP efficiency champion (Cd 0.219): 172 kW peak, strong LFP curve & Supercharger access incl. 11 kW AC.',
      'Effizienteres Model Y Juniper mit Allradantrieb, 1.600 kg Anhängelast und 11 kW AC.':
        'Refined Model Y Juniper with all-wheel drive, 1,600 kg towing capacity, and 11 kW AC.',
      '800-Volt-Crossover: 84 kWh Netto, bis 280 kW Peak (10–80 % in <20 Min) & 1.500 kg Anhängelast. AC 11 kW.':
        '800V crossover: 84 kWh usable, up to 280 kW peak (10–80% in <20 min) & 1,500 kg towing capacity. 11 kW AC.',
      '800-Volt-Lademonster: 10–80 % in nur 18 Minuten auf der gesamten Kurve. AC 11 kW.':
        '800V charging beast: 10–80% in just 18 minutes across the curve. 11 kW AC.',
      'GTX-Langstreckenkombi mit Allradantrieb, 1.800 kg Anhängelast und 11 kW AC.':
        'GTX long-distance touring wagon with all-wheel drive, 1,800 kg towing capacity, and 11 kW AC.',
      'Gebrauchter Turbo mit 79,5 kWh nach 5 % Degradation, Allradantrieb, 800 V und serienmäßig 22 kW AC.':
        'Used Turbo with 79.5 kWh after 5% degradation, all-wheel drive, 800V architecture, and standard 22 kW AC.',

      // =========================================================
      // 3. Planner, Tabs, Filter Bar, Routes & Subscriptions
      // =========================================================
      'Level auswählen': 'Select level',
      'Kuratiertes Level · Vorschau': 'Curated Level · Preview',
      'Aktuell verfügbares Geld': 'Currently available funds',
      '💶 Budget:': '💶 Budget:',
      'Planungsschritte': 'Planning Steps',
      'Route': 'Route',
      'Auto & Abo': 'Car & Tariff',
      'Stopps': 'Stops',
      'Weiter zu Route →': 'Next: Route →',
      'Weiter zu Auto & Abo →': 'Next: Car & Tariff →',
      'Weiter zu Stopps →': 'Next: Stops →',
      'Ladetarif': 'Charging Tariff',
      'Abo-Vorschlag': 'Tariff Tip',
      'Weitere Ladetarife': 'More Charging Tariffs',
      'Ladeanbieter': 'Charging Providers',
      '🔌 Alle Ladestationen': '🔌 All Charging Stations',
      'An: alle Ladestationen entlang der gewählten Route, farbig mit Abo und grau bei Ad-hoc. Aus (Standard): nur die angehakten Anbieter auf der aktuellen Etappe und deine geplanten Stopps.':
        'On: all charging stations along the selected route, colored with subscription and gray for ad-hoc. Off (default): only checked providers on the current leg plus your planned stops.',
      'Reichweite:': 'Range:',
      '➡️ Hinweg': '➡️ Outbound',
      '🛣️ Route': '🛣️ Route',
      '⬅️ Rückweg': '⬅️ Return',
      'Winterregeln im Reiseplan': 'Winter Rules in Trip Plan',
      'Winterregeln': 'Winter Rules',
      'Reiseplan': 'Trip Plan',
      'Zurück zur Planung': 'Back to Planner',
      'Zurück ans Steuer': 'Back to Driving',
      'Keine DC-Parks': 'No DC Parks',
      'AC Dorf': 'Village AC',
      'AC-Dorfladen': 'Village Shop AC',
      'Eigenes Netz:': 'Own network:',
      '· Roaming:': '· Roaming:',
      '(fest je Anbieter)': '(fixed per provider)',
      '· Ad-hoc immer möglich': '· Ad-hoc always available',
      'Immer aktiv': 'Always active',
      '0,00 € (Tesla inkl.)': '0.00 € (Tesla incl.)',
      'Für dieses Fahrzeug inklusive.': 'Included with this vehicle.',
      'Tesla Supercharger Fahrzeugtarif': 'Tesla Supercharger Vehicle Tariff',
      'Tesla Fahrzeug-Tarif (inklusive)': 'Tesla Vehicle Tariff (included)',
      'Supercharger gratis (Model S)': 'Free Supercharging (Model S)',
      'Ad-hoc Kartenzahlung': 'Ad-hoc Card Payment',
      'AC-Dorfladen Ad-hoc': 'Village Shop AC Ad-hoc',
      'Ohne Abo (Ad-hoc / Kreditkarte)': 'No Subscription (Ad-hoc / Credit Card)',
      'EWE Go (inkl. McDonald’s Partner)': 'EWE Go (incl. McDonald’s Partner)',
      'Euro-AC Dorf & Stadt Pass': 'Euro-AC Village & City Pass',

      // Subscription descriptions & bestFor (subscriptions.ts)
      'Spontanes Laden ohne Grundgebühr, aber teuer pro kWh.':
        'Spontaneous charging with no monthly fee, but expensive per kWh.',
      'Immer angehakt und nicht abwählbar. Spontanes Laden ohne Grundgebühr, aber teuer pro kWh.':
        'Always active and cannot be deselected. Spontaneous charging with no monthly fee, but expensive per kWh.',
      'Immer aktiv und nicht abwählbar. Keine Grundgebühr, der Säulen-Ad-hoc-Preis liegt meist bei 0,69–0,89 €/kWh.':
        'Always active and cannot be deselected. No monthly fee; station ad-hoc rates are usually 0.69–0.89 €/kWh.',
      'Für Fremdmarken buchbar. Tesla-Fahrzeuge haben einen eigenen Tarif.':
        'Available for non-Tesla EVs. Tesla vehicles have their own built-in tariff.',
      'Mit Tesla automatisch ohne Monatsgebühr inklusive (0,39 €/kWh). Model S lädt an Superchargern für 0,00 €. Für Fremdmarken 9,99 €/Monat, Roaming etwa 0,20 €/kWh über dem Abo-Preis (0,61 €). 800-V-Autos bleiben an der 400-V-Säule auf 150 kW begrenzt.':
        'Automatically included for Tesla vehicles with no monthly fee (0.39 €/kWh). Model S charges at Superchargers for 0.00 €. For other brands 9.99 €/month; roaming is ~0.20 €/kWh above the pass rate (0.61 €). 800V cars are capped at 150 kW on 400V stalls.',
      'Starke Autobahn-Abdeckung (EnBW-Hubs) bei geringer Grundgebühr.':
        'Strong motorway coverage (EnBW hubs) for a low monthly fee.',
      '0,49 €/kWh an EnBW. Roaming ist fest 0,79 €/kWh – identisch mit Tarif L, das Abo-Level ändert den Roamingpreis nicht.':
        '0.49 €/kWh at EnBW. Roaming is fixed at 0.79 €/kWh — identical to Tariff L; tier does not change roaming rates.',
      'Vielfahrer auf deutschen Autobahnen: bester EnBW-kWh-Preis (0,39 €).':
        'Frequent drivers on German motorways: best EnBW kWh rate (0.39 €).',
      'Höhere Grundgebühr, 0,39 €/kWh im eigenen Netz. Roaming bleibt 0,79 €/kWh wie bei Tarif M.':
        'Higher monthly fee, 0.39 €/kWh on own network. Roaming remains 0.79 €/kWh as in Tariff M.',
      '0 € Grundgebühr + McDonald’s-Ladeparks mit WC/Snack-Bonus (-10 Stress!).':
        '0 € monthly fee + McDonald’s charging parks with restroom/snack bonus (-10 stress!).',
      'Kein Monatsbeitrag! Starkes Ladenetz direkt bei McDonald’s – senkt Kinder-/Partner-Stress.':
        'No monthly fee! Strong charging network right at McDonald’s — lowers family/partner stress.',
      'Moderne 300–400 kW Urban/Autobahn-Hubs mit Buchungs-Sicherheit.':
        'Modern 300–400 kW urban/motorway hubs with reliable availability.',
      '0,41 €/kWh an Electra-Hubs (z. B. Hannover/Ruhrgebiet), niedrige Belegungsquote.':
        '0.41 €/kWh at Electra hubs (e.g. Hanover/Ruhr area) with low occupancy rates.',
      '350-kW-Autobahnkorridor quer durch Europa für 800V-Fahrzeuge.':
        '350 kW motorway corridor across Europe built for 800V vehicles.',
      'Ideal für Kia EV6, Porsche Taycan und europäische Fernstrecken.':
        'Ideal for Kia EV6, Porsche Taycan, and long-distance European trips.',
      'Langsame 11/22-kW-Dorflader in Schottland, Alpen & ländlichen Regionen.':
        'Slow 11/22 kW village chargers in Scotland, the Alps, and rural areas.',
      'Verhindert Wucherpreise an AC-Säulen abseits der Autobahn.':
        'Prevents steep ad-hoc rates at rural AC chargers off the motorway.',
      'Frankreich: 0,29 €/kWh an Atlante-HPC statt 0,54 € Ad-hoc.':
        'France: 0.29 €/kWh at Atlante HPCs instead of 0.54 € ad-hoc.',
      'Aktionspreis 4,99 €/Monat (regulär 9,99 €) für Abschlüsse bis 31.12.2026, 0,29 €/kWh an Atlante in Frankreich. Quelle: atlante.energy/fr/myatlante-app. Ad-hoc DC 0,54 €/kWh nach meilleurecharge.fr, Stand Oktober 2026.':
        'Promo rate 4.99 €/month (regular 9.99 €) through Dec 31, 2026, 0.29 €/kWh at Atlante in France. Source: atlante.energy/fr/myatlante-app. Ad-hoc DC 0.54 €/kWh per meilleurecharge.fr, Oct 2026.',
      'Französische Autobahn: 0,33 €/kWh mit Abo, ab 0,54 € ohne.':
        'French motorways: 0.33 €/kWh with pass, from 0.54 € without.',
      'Mit Abonnement 0,33 €/kWh, ohne Abonnement ab 0,54 €/kWh auf Autobahnen, Kartenzahlung ab 0,60 €/kWh (Durchschnitt Karte 0,59 €). Eine feste Monatspauschale weist die Tarifseite nicht aus, im Spiel daher 0 €. Quelle: engie-vianeo.com/tarifs-recharge-voiture-electrique, Stand November 2026.':
        '0.33 €/kWh with subscription, from 0.54 €/kWh without on motorways, card payment from 0.60 €/kWh (card avg 0.59 €). No fixed monthly fee listed on tariff page, so 0 € in-game. Source: engie-vianeo.com, Nov 2026.',

      // Subscription advice (PlanningAdvice.ts)
      'Für die geplanten Ladestopps rechnet sich derzeit kein einzelnes Zusatzabo.':
        'No single add-on subscription currently pays off for your planned charging stops.',
      'Sobald du einen Ladestopp mit Energiebedarf planst, prüfen wir die Tarife.':
        'As soon as you plan a charging stop that adds energy, we will compare tariffs for you.',

      // Leg cards & forecast (PlanningUI.ts, PlanningForecast.ts, TripDisplay.ts, RoutePlanner.ts)
      'Stopps leeren': 'Clear Stops',
      'Alle Ladestopps der Reise entfernen': 'Remove all charging stops from this trip',
      'Reiseprognose': 'Trip Forecast',
      'Distanz': 'Distance',
      'Strom + Abos': 'Charging + Passes',
      'Bei freiem Messe-Ladepunkt': 'If a fair AC charger is free',
      'Reicht nicht': 'Not enough range',
      'Planung ist knapp': 'Tight margin',
      'Reicht · Hinweise': 'Feasible · Warnings',
      'Planung stabil': 'Plan looks solid',
      '✓ Planung stabil': '✓ Plan looks solid',
      '⚠️ Reicht nicht': '⚠️ Not enough range',
      '⚠️ Planung ist knapp': '⚠️ Tight margin',
      '⚠️ Reicht · Hinweise': '⚠️ Feasible · Warnings',
      'Level-Vorschau': 'Level Preview',
      'Roadtrip starten': 'Start Roadtrip',
      'Trotz Reichweiten-Warnung starten': 'Start Despite Range Warning',
      '📸 Hohes Blitzer-Risiko': '📸 High Speed-Camera Risk',
      '⚠️ Erhöhtes Blitzer-Risiko': '⚠️ Elevated Speed-Camera Risk',
      '🟢 Geringes Blitzer-Risiko': '🟢 Low Speed-Camera Risk',
      'Zieltempo': 'Target Speed',
      'über dem Temposchild': 'above the speed limit sign',
      '· Vorschlag · Ankunft': '· Suggested · Arrive',
      '· Ankunft': '· Arrive',
      '→ Abfahrt': '→ Depart',
      '· Abfahrt bei freiem Platz (50 %):': '· Depart if spot free (50%):',
      'Ladeziel': 'Charge Target',
      'Stopp entfernen': 'Remove stop',
      'Ladestopp empfohlen': 'Charging stop recommended',
      'Auf dieser Etappe liegen keine Ladepunkte.': 'There are no charging stations on this leg.',
      '(ohne Abo:': '(no pass:',
      '✓ Eingeplant': '✓ Planned',
      '+ Messe-AC einplanen': '+ Plan Fair AC',
      '+ Stopp einplanen': '+ Add Stop',
      'Dorfladen-AC, 0,29 €/kWh Ad-hoc. Langsam, dafür günstiger Atomstrom aus dem französischen Netz.':
        'Village shop AC, 0.29 €/kWh ad-hoc. Slow, but cheap nuclear power from the French grid.',
      'Sind alle Messe-Ladepunkte belegt, reicht der Akku mit diesem Plan nicht bis zum Ziel.':
        'If all fair AC chargers are occupied, your battery will not reach the destination with this plan.',
      'Kein zusätzlicher Ladepunkt auf der Route mit dem aktuellen Akku erreichbar.':
        'No additional charging station on the route is reachable with your current battery.',

      // =========================================================
      // 4. Levels, Routes, Briefings & Special Rules (levels.ts, alpsToGarda.ts)
      // =========================================================
      'Level 1: Aachen ↔ Hannover Messe': 'Level 1: Aachen ↔ Hanover Fair',
      'Tages-Geschäftstrip hin & zurück · 3 Routen-Alternativen':
        'Same-day business round trip · 3 route alternatives',
      'Spielbar · Vollversion': 'Playable · Full Version',
      'Aachen ↔ Hannover (3 Korridore)': 'Aachen ↔ Hanover (3 Corridors)',
      'Route A · Ruhr-Klassik (A4 → A1 → A2)': 'Route A · Ruhr Classic (A4 → A1 → A2)',
      'Ruhr-Klassik': 'Ruhr Classic',
      'Kürzeste Strecke mit maximaler Schnelllader-Dichte (8 Parks, inkl. 24-Stall EnBW & Tesla V4), aber hohes Staurisiko am Kamener Kreuz.':
        'Shortest route with maximum fast-charger density (8 parks, incl. 24-stall EnBW & Tesla V4), but high traffic jam risk at Kamener Kreuz.',
      'Route B · Nord-Flachland (A44 → A43 → A30 → A2)': 'Route B · North Flatlands (A44 → A43 → A30 → A2)',
      'Nord-Flachland': 'North Flatlands',
      'Topfebenes Flachland für Minimalverbrauch! Umgeht das Kamener Kreuz, bietet günstige Tesla/EWE Go/Electra-Parks.':
        'Dead-flat terrain for minimal consumption! Bypasses Kamener Kreuz with affordable Tesla, EWE Go, and Electra parks.',
      'Route C · Sauerland & Kasseler Berge (A4 → A45 → A7)': 'Route C · Sauerland & Kassel Hills (A4 → A45 → A7)',
      'Sauerland-Süd': 'Sauerland South',
      'Freie Fahrt mit geringstem Staurisiko, aber kräftige Steigungen (+2.200 hm). IONITY- & EnBW-lastige Ladeinfrastruktur.':
        'Open highway with the lowest jam risk, but steep climbs (+2,200 m elevation). IONITY- & EnBW-heavy charging network.',
      'Du & Partnerin (Co-Pilot per Freisprechanlage / Rückfahrt)':
        'You & Partner (Co-pilot via hands-free / return trip)',
      'Fahrzeugwahl zum Einstieg: MG4 Standard (LFP) oder gebrauchter Tesla Model S 85 (2015)':
        'Starter vehicle choice: MG4 Standard (LFP) or used Tesla Model S 85 (2015)',
      '3 wählbare Routen: Ruhr-Klassik (Stau/Top-Lader), Nord-Flachland (Eco) oder Sauerland-Süd (Berge/frei)':
        '3 selectable routes: Ruhr Classic (traffic/top chargers), North Flatlands (eco), or Sauerland South (hills/clear)',
      'Rückfahrt am Abend mit Regenfront & Nachtfahrt-Finale nach Aachen':
        'Evening return leg with a rain front & night-driving finale back to Aachen',
      'Planer und Autobahn zeigen den voraussichtlichen Akku am nächsten Halt und am Ziel.':
        'Planner and highway cockpit show your projected battery at the next stop and final destination.',
      'Um 7:00 Uhr startest du am Aachener Dom zur Hannover Messe.':
        'At 7:00 AM you depart from Aachen Cathedral for the Hanover Fair.',
      'Um 7:00 Uhr startest du am Aachener Dom zur Hannover Messe. Wähle eine der drei alternativen Routen und plane Ladestopps, Abos und Reisetempo so, dass Zeit, Kosten, Effizienz und Nerven perfekt balanciert sind!':
        'At 7:00 AM you depart from Aachen Cathedral for the Hanover Fair. Pick one of three routes and plan stops, tariffs, and cruising speed to balance time, cost, efficiency, and nerves!',

      'Level 2: Familien-Sommerurlaub': 'Level 2: Family Summer Vacation',
      'Ehefrau, 2 Kinder & Hund · Köln → Montpellier': 'Wife, 2 kids & dog · Cologne → Montpellier',
      'Köln → Montpellier (3 Korridore)': 'Cologne → Montpellier (3 Corridors)',
      'Route A · Luxemburg & Lyon (A4 → A31 → A6 → A7/A9)': 'Route A · Luxembourg & Lyon (A4 → A31 → A6 → A7/A9)',
      'Köln → Aachen → Luxemburg → Dijon → Lyon → Montpellier':
        'Cologne → Aachen → Luxembourg → Dijon → Lyon → Montpellier',
      'Von Köln auf der A4 nach Aachen, dann durch Lothringen bis Lyon. Nach der Hotelnacht geht es über A7 und A9 ans Mittelmeer. Maut etwa 75 €.':
        'From Cologne on the A4 to Aachen, then through Lorraine to Lyon. After the hotel stay, continue via A7 and A9 to the Mediterranean. Tolls approx. 75 €.',
      'Route Mitte · Reims & Nevers (A4 → A77 → A71 → A75)': 'Central Route · Reims & Nevers (A4 → A77 → A71 → A75)',
      'Köln → Aachen → Reims → Nevers → Clermont-Ferrand → Montpellier':
        'Cologne → Aachen → Reims → Nevers → Clermont-Ferrand → Montpellier',
      'Von Köln über Aachen durch Belgien nach Reims, dann über Nevers nach Clermont-Ferrand zur Hotelnacht. Am nächsten Morgen über die A75 und das Millau-Viadukt ans Meer. Maut etwa 94 €.':
        'From Cologne via Aachen through Belgium to Reims, then via Nevers to Clermont-Ferrand for the overnight stop. Next morning over the A75 and Millau Viaduct to the sea. Tolls approx. 94 €.',
      'Route B · Frankfurt & Elsass (A3 → A5 → A35)': 'Route B · Frankfurt & Alsace (A3 → A5 → A35)',
      'Frankfurt–Elsass': 'Frankfurt–Alsace',
      'Köln → Frankfurt → Straßburg → Lyon → Montpellier':
        'Cologne → Frankfurt → Strasbourg → Lyon → Montpellier',
      'Über Frankfurt und Straßburg durchs Elsass bis Mulhouse. Über A36, A39 und A6 geht es zur Hotelnacht nach Lyon, dann über A7 und A9 ans Meer. Maut etwa 60 €.':
        'Via Frankfurt and Strasbourg through Alsace to Mulhouse. Continue via A36, A39, and A6 to Lyon for the hotel night, then A7 and A9 to the coast. Tolls approx. 60 €.',
      'Ehefrau + 2 kleine Kinder + Hund': 'Wife + 2 young kids + dog',
      'Starke Stress-Gewichtung (35 %) durch Kinder, Hund & Ehefrau':
        'Heavy stress weighting (35%) with kids, dog & wife on board',
      'Drei Korridore ab Köln: Lux–Lyon und Reims–Nevers über Aachen, Frankfurt–Elsass über Straßburg':
        'Three corridors from Cologne: Lux–Lyon and Reims–Nevers via Aachen, Frankfurt–Alsace via Strasbourg',
      'In Frankreich gibt es Ladepunkte von Atlante und ENGIE Vianeo.':
        'France features chargers from Atlante and ENGIE Vianeo.',
      'Frankreich: 130 km/h, bei Regen 110. Einige Autoroutes sind mautpflichtig.':
        'France: 130 km/h speed limit, 110 in rain. Several autoroutes charge tolls.',
      'Blitzer nach dem gefahrenen Tempo gegen das Schild. In Frankreich: Radar automatique':
        'Speed cameras check your actual speed against the posted limit. In France: Radar automatique.',
      'Eine Übernachtung in Lyon oder Clermont-Ferrand: 16 Stunden im Hotel, 14 Stunden am Rastplatz im Auto':
        'One overnight stay in Lyon or Clermont-Ferrand: 16 hours at a hotel, or 14 hours sleeping in the car at a rest area.',
      'AC-Dorfladen: 0,29 €/kWh Atomstrom, aber nur 22 kW':
        'Village shop AC: 0.29 €/kWh nuclear power, but limited to 22 kW',
      'Mit Frau, zwei Kindern und Hund geht es von Köln ans Mittelmeer. Ihr fahrt um 12:00 Uhr von Zuhause los und übernachtet unterwegs.':
        'Head from Cologne to the Mediterranean with your wife, two kids, and dog. You leave home at 12:00 and stay overnight along the way.',
      'Mit Frau, zwei Kindern und Hund geht es von Köln ans Mittelmeer. Ihr fahrt um 12:00 Uhr von Zuhause los und übernachtet unterwegs. Nach der Hotelnacht erreicht ihr Montpellier am Nachmittag. Wer am Rastplatz im Auto schläft, ist früher am Ziel.':
        'Head from Cologne to the Mediterranean with your wife, two kids, and dog. You leave home at 12:00 and stay overnight along the way. After a hotel stay you reach Montpellier in the afternoon; sleeping in the car at a rest area gets you there earlier.',

      'Level 3: Winter-Alpenüberquerung': 'Level 3: Winter Alpine Crossing',
      'München → Sirmione (3 Alpenrouten)': 'Munich → Sirmione (3 Alpine Routes)',
      'Spielbar · Winterfahrt an den Gardasee': 'Playable · Winter Trip to Lake Garda',
      'Route A · Brenner-Autobahn': 'Route A · Brenner Motorway',
      'Brenner-Autobahn': 'Brenner Motorway',
      'Über den Brenner fährst du mit Vignette ab Kufstein, Licht im Inntal-Tunnel und Streckenmaut auf der A13.':
        'Crossing the Brenner requires a vignette from Kufstein, headlights in the Inntal tunnel, and a route toll on the A13.',
      'Route B · Fernpass & Reschenpass': 'Route B · Fernpass & Reschen Pass',
      'Am Fernpass gilt vor der ersten Kehre Kettenpflicht, und die Maut beginnt erst auf der A22 hinter dem Reschenpass.':
        'Snow chains are mandatory before the first hairpin on Fernpass, and tolls only start on the A22 past Reschen Pass.',
      'Route C · Jaufenpass': 'Route C · Jaufenpass',
      'Nach Vignette und Inntal-Tunnel beginnt am Jaufenpass die Kettenpflicht vor den ersten engen Kehren.':
        'After the vignette and Inntal tunnel, snow chains become mandatory on Jaufenpass before the first tight hairpins.',
      'Familienausflug an den Gardasee': 'Family trip to Lake Garda',
      'Start in München: Winterreifen sind montiert. Vorwärmen kostet Zeit und Akku. Beim Kaltstart steigt der Verbrauch, und die Familie friert.':
        'Start in Munich: winter tires are fitted. Preconditioning costs time and battery. A cold start increases consumption and leaves the family chilly.',
      'Fernpass und Jaufenpass: In der Bucht vor den Kehren kannst du Schneeketten anlegen. Ohne Ketten droht eine Kontrolle.':
        'Fernpass and Jaufenpass: you can fit snow chains in the lay-by before the hairpins. Going without risks a police check.',
      'Glatteis liegt auch in den Kehren. Überhole Lkw nur bei freier Sicht und gestrichelter Mittellinie. Achte auf Warndreiecke.':
        'Black ice also lurks in the hairpins. Only overtake trucks with clear visibility and a dashed center line. Watch for warning triangles.',
      'Bergab bestimmst du die Rekuperation. Ein voller Akku nimmt wenig Energie auf, und die Bremsen können heiß werden.':
        'Downhill you choose the regen level. A nearly full battery absorbs little energy, causing the brakes to overheat faster.',
      'Am Berglader kannst du bei einer Schlange warten, weiterfahren oder einen langsameren Ladepunkt wählen.':
        'If there is a queue at a mountain charger, you can wait, drive on, or divert to a slower station.',
      'Inntal-Tunnel: Licht an. Die Abschnittskontrolle misst das Durchschnittstempo. Bei Sperrung kannst du warten oder ausweichen.':
        'Inntal Tunnel: headlights on. Section control measures your average speed. If closed, you can wait or take the detour.',
      'Vor Kufstein: Für die Inntal-Autobahn brauchst du eine Vignette. Stau, Schneepflüge und Lawinensperren können Zeit kosten.':
        'Before Kufstein: you need a vignette for the Inntal motorway. Traffic jams, snowploughs, and avalanche closures can cost time.',
      'Um 6:30 Uhr startet ihr bei −8 °C am Marienplatz. Fahrt über den Brenner, über Fernpass und Reschen oder über den Jaufenpass.':
        'At 6:30 AM you depart from Marienplatz in −8 °C frost. Cross via the Brenner, Fernpass & Reschen, or Jaufenpass.',
      'Um 6:30 Uhr startet ihr bei −8 °C am Marienplatz. Fahrt über den Brenner, über Fernpass und Reschen oder über den Jaufenpass. Oben warten Schnee und Kehren, unten die Wintersonne am Gardasee. Euer Ziel ist die Scaligerburg in Sirmione.':
        'At 6:30 AM you depart from Marienplatz in −8 °C frost. Cross via the Brenner, Fernpass & Reschen, or Jaufenpass. Snow and hairpins await up high, winter sunshine at Lake Garda below. Your destination is Scaligero Castle in Sirmione.',

      'Level 4: Scotland Highlands': 'Level 4: Scottish Highlands',
      'DC-Ladewüste & langsame 22-kW-Dorflader': 'DC charging desert & slow 22 kW village chargers',
      'Kuratiertes Szenario · Struktur bereit': 'Curated Scenario · Structure Ready',
      'Amsterdam → Highlands (3 Überfahrten)': 'Amsterdam → Highlands (3 Crossings)',
      'Route A · Eurotunnel & Ostküste (Calais → London → York)': 'Route A · Eurotunnel & East Coast (Calais → London → York)',
      'Flacher Korridor mit guten IONITY/Tesla-Hubs, aber hoher Maut (95 €) & London-Stau.':
        'Flat corridor with strong IONITY/Tesla hubs, but high tolls (95 €) & London traffic.',
      'Route B · Fähre Hoek & Lake District (M6 Westküste)': 'Route B · Hoek Ferry & Lake District (M6 West Coast)',
      'Hügeliger Lake District (+1.420 hm) und ab der Grenze fast nur noch 22-kW-Dorflader!':
        'Hilly Lake District (+1,420 m climb) and past the border almost exclusively 22 kW village chargers!',
      'Route C · DFDS Fähre IJmuiden → Newcastle & Küste': 'Route C · DFDS Ferry IJmuiden → Newcastle & Coast',
      'Fähre Newcastle': 'Newcastle Ferry',
      'Nordsee-Fähre → Newcastle → A1 Küste': 'North Sea Ferry → Newcastle → A1 Coast',
      'Kaum Stau und kurze Restfahrt, aber auf dem letzten Abschnitt nur ein kleiner 22-kW-Dorflader.':
        'Hardly any traffic and a short final leg, but only one small 22 kW village charger near the end.',
      'Entdecker-Duo': 'Explorer Duo',
      'Kaum DC-Schnelllader im Norden: oft nur langsame Dorflader (AC 22 kW)':
        'Few DC fast chargers in the north: often only slow village AC chargers (22 kW)',
      'Maximale Reichweitenangst & Effizienz-Optimierung (25 % Gewicht!)':
        'Maximum range anxiety & efficiency optimization (25% weight!)',
      'Im Nebel der schottischen Highlands zählt jedes gesparte Watt – sonst hängst du stundenlang am Dorflader.':
        'In the mist of the Scottish Highlands every saved watt counts — or you will spend hours stuck at a village charger.',

      'Level 5: e-Cannonball Rally': 'Level 5: e-Cannonball Rally',
      'Vollgas, 800V-Ladekurve & Null Stress-Gewicht': 'Full throttle, 800V charging curve & zero stress weight',
      'Köln → München (3 Sprint-Korridore)': 'Cologne → Munich (3 Sprint Corridors)',
      'Route A · Klassik-Sprint (A3 Frankfurt → A9 Nürnberg)': 'Route A · Classic Sprint (A3 Frankfurt → A9 Nuremberg)',
      'A3 / A9 Klassik': 'A3 / A9 Classic',
      'A3 Spessart → Würzburg → A9 München': 'A3 Spessart → Würzburg → A9 Munich',
      'Kürzester Weg (582 km) mit 350-kW-IONITY & Tesla V4, aber hohes Staurisiko rund um Frankfurt/Würzburg.':
        'Shortest route (582 km) with 350 kW IONITY & Tesla V4, but high traffic risk around Frankfurt/Würzburg.',
      'Route B · Südwest-Sprint (A61 → Stuttgart → A8 Alb)': 'Route B · Southwest Sprint (A61 → Stuttgart → A8 Swabian Jura)',
      'A61 / A8 Alb': 'A61 / A8 Swabian Jura',
      'A61 → Stuttgart → A8 Merklingen → München': 'A61 → Stuttgart → A8 Merklingen → Munich',
      '400-kW-Mega-Ladepark Merklingen auf der Alb, jedoch steiler Albaufstieg & A8-Stau bei Stuttgart.':
        '400 kW mega charging park at Merklingen, but steep Jura climb & A8 congestion near Stuttgart.',
      'Route C · Sauerland–Rhön Express (A45 → Kassel → A7)': 'Route C · Sauerland–Rhön Express (A45 → Kassel → A7)',
      'A45 / A7 Berge': 'A45 / A7 Mountains',
      'Freie Bahn für 200+ km/h ohne Ballungsraum-Staus, aber bergiges Höhenprofil (+3.300 hm)!':
        'Wide open for 200+ km/h without metro congestion, but mountainous elevation (+3,300 m climb)!',
      'Rallye Co-Pilot (Chronometer)': 'Rally Co-Pilot (Chronometer)',
      'Stress-Gewicht = 0 %: Maximale Geschwindigkeit & kürzeste Ladefenster (10–60 % SoC)!':
        'Stress weight = 0%: maximum speed & shortest charging windows (10–60% SoC)!',
      'Porsche Taycan, XPeng G6 (800V) oder Kia EV6 glänzen auf diesen Kurven':
        'Porsche Taycan, XPeng G6 (800V), and Kia EV6 shine on these charging curves',
      'Vorgegebene Rallye-Strecke auf Bestzeit. Wähle den schnellsten Korridor und reite die 800V-Ladekurve perfekt aus!':
        'Timed rally stage for fastest arrival. Pick the quickest corridor and ride the 800V charging curve to perfection!',

      'Level 6: Wohnwagen nach Italien': 'Level 6: Caravan to Italy',
      'Gespann-Verbrauch, Abkuppeln & Carabinieri-Kontrolle': 'Towing consumption, unhitching & Carabinieri checks',
      'Innsbruck → Rom (3 Italien-Routen)': 'Innsbruck → Rome (3 Italy Routes)',
      'Route A · Brenner & A1 Direttissima (Verona → Bologna → Florenz)':
        'Route A · Brenner & A1 Direttissima (Verona → Bologna → Florence)',
      'A22 / A1 Direkt': 'A22 / A1 Direct',
      'Brenner → Verona → Bologna → Florenz → Rom': 'Brenner → Verona → Bologna → Florence → Rome',
      'Gespann-taugliche Durchfahrts-Supercharger (Affi, Valdichiana), aber Apennin-Steigung & Stau bei Bologna.':
        'Trailer-friendly pull-through Superchargers (Affi, Valdichiana), but Apennine climb & Bologna traffic.',
      'Route B · Po-Ebene & Adria (Venedig → Bologna → E45)': 'Route B · Po Valley & Adriatic (Venice → Bologna → E45)',
      'Venedig / Adria': 'Venice / Adriatic',
      'Bozen → Venedig → Po-Ebene → Umbrien': 'Bolzano → Venice → Po Valley → Umbria',
      'Flachste Gespann-Route durch die Po-Ebene, weniger Stau, aber Abkuppel-Risiko an kleineren Ladesäulen.':
        'Flattest towing route across the Po Valley with less traffic, but risk of unhitching at tighter chargers.',
      'Route C · Reschenpass → Mailand → Toskana-Korridor': 'Route C · Reschen Pass → Milan → Tuscany Corridor',
      'Reschen–Mailand': 'Reschen–Milan',
      'Reschenpass → Mailand → Parma → Florenz': 'Reschen Pass → Milan → Parma → Florence',
      'Steiler Reschen- & Cisa-Pass mit riesiger Rekuperation, kaum Urlaubsstau, Gespann-taugliche IONITY-Parks.':
        'Steep Reschen & Cisa passes with massive regen, little holiday traffic, trailer-friendly IONITY hubs.',
      'Familie mit 1.350 kg Wohnwagen': 'Family with 1,350 kg caravan',
      'Wohnwagen (+55 % Verbrauch, max 95 km/h) – Durchfahrts-Ladeparks sparen Stress!':
        'Caravan (+55% consumption, max 95 km/h) — pull-through charging bays save stress!',
      '3 Italien-Korridore: Direttissima vs. flache Adria vs. Reschenpass':
        '3 Italian corridors: Direttissima vs. flat Adriatic vs. Reschen Pass',
      'Mit 1.350 kg am Haken sind Durchfahrts-Ladeparks Gold wert. Achte auf das Anhängerlimit und die Topografie Italiens!':
        'With 1,350 kg on the hitch, pull-through chargers are pure gold. Watch trailer speed limits and Italian terrain!',

      'Level 7: Ultimate Nordkapp – Lofoten': 'Level 7: Ultimate North Cape – Lofoten',
      'Fähre Hirtshals / Schweden-Inland + Arktis-Expedition': 'Hirtshals Ferry / Inland Sweden + Arctic Expedition',
      'Finales Groß-Szenario · Struktur bereit': 'Final Grand Scenario · Structure Ready',
      'Hannover → Nordkapp (3 Skandinavien-Routen)': 'Hanover → North Cape (3 Scandinavia Routes)',
      'Route A · A7 → Hirtshals Fähre → Norwegen E6 Fjorde': 'Route A · A7 → Hirtshals Ferry → Norway E6 Fjords',
      'A7 → Hirtshals → Oslo → Trondheim → Nordkapp': 'A7 → Hirtshals → Oslo → Trondheim → North Cape',
      'Top-Ladenetz in Norwegen (Tesla/IONITY), aber steile Fjorde (+6.000 hm!) & Hamburger Elbtunnel-Stau.':
        'Top charging network in Norway (Tesla/IONITY), but steep fjords (+6,000 m!) & Hamburg Elbtunnel jams.',
      'Route B · Fehmarn → Øresund → Schweden Inland E45': 'Route B · Fehmarn → Øresund → Inland Sweden E45',
      'Schweden E45': 'Sweden E45',
      'Lübeck → Kopenhagen → Göteborg → Östersund': 'Lübeck → Copenhagen → Gothenburg → Östersund',
      'Flacheres Inland und stauärmer als der Elbtunnel, aber extrem weite Abstände zwischen Ladern in Lappland!':
        'Flatter inland route with less congestion than the Elbtunnel, but huge gaps between chargers in Lapland!',
      'Route C · Dänemark Westküste (Esbjerg → Hirtshals → E6)': 'Route C · Denmark West Coast (Esbjerg → Hirtshals → E6)',
      'DK Westküste': 'DK West Coast',
      'Umgeht Jütland-Baustellen an der Westküste, längere Landstraße, kaum Schnelllader vor Hirtshals.':
        'Bypasses Jutland roadworks along the west coast; longer country roads and few fast chargers before Hirtshals.',
      'Expeditions-Team (Partnerin)': 'Expedition Team (Partner)',
      'Fähr-Einparksequenz in Hirtshals oder Øresund-Route durch Schweden':
        'Ferry boarding sequence in Hirtshals or Øresund route through Sweden',
      'Extreme Höhenmeter in Norwegen vs. dünne Ladeinfrastruktur in Schweden':
        'Extreme elevation in Norway vs. sparse charging infrastructure in Sweden',
      'Die ultimative E-Auto-Prüfung bis ans Nordkapp. Wähle zwischen Norwegen-Fjorden, Schweden-Inland oder dänischer Westküste!':
        'The ultimate EV endurance test to the North Cape. Choose between Norwegian fjords, inland Sweden, or the Danish west coast!',

      // =========================================================
      // 5. Highway Cockpit, Driving HUD, Stop Skip Card & Controls
      // =========================================================
      'Nächster Halt': 'Next Stop',
      'Tempo': 'Speed',
      'Zeitraffer': 'Time Scale',
      'Navi': 'Nav',
      'Früher laden': 'Charge Earlier',
      'WC Stop': 'Restroom Stop',
      'Navi schließen': 'Close nav',
      'Verbleibende Etappen': 'Remaining legs',
      'Zieltempo einstellen': 'Set target speed',
      'Zieltempo um 5 km/h senken': 'Decrease target speed by 5 km/h',
      'Zieltempo um 5 km/h erhöhen': 'Increase target speed by 5 km/h',
      'Lichthupe': 'Flash Headlights',
      'Unbeschränkt': 'Unrestricted',
      'Geplanter Ladestopp': 'Planned Charging Stop',
      'Anfahren': 'Keep Stop',
      'Auslassen': 'Skip',
      'Rückgängig': 'Undo',
      'Links lenken': 'Steer left',
      'Rechts lenken': 'Steer right',
      'Hupen': 'Horn',
      'Rückwärts': 'Reverse',
      'Gas geben': 'Accelerate',
      'Fahrtstatus beim Öffnen': 'Trip status when opened',
      'Hunger': 'Hunger',
      'Stress': 'Stress',
      'Ausgaben': 'Expenses',
      'Toilettendrang': 'Bladder',
      'Segeln': 'Coast',
      'Normal': 'Normal',
      'B-Modus': 'B-Mode',
      'Baustelle': 'Roadworks',
      'Schneepflug-Kolonne': 'Snowplough Convoy',
      'Tunnel · Abschnittskontrolle · Licht an': 'Tunnel · Average Speed Check · Lights On',
      '🎮 Stadtfahrt:': '🎮 City Driving:',
      '🎮 Passfahrt:': '🎮 Mountain Pass:',
      'WASD / Pfeile': 'WASD / Arrows',
      'fahren ·': 'drive ·',
      'Leertaste': 'Space',
      'bremsen ·': 'brake ·',
      'hupen · Ampeln, Radler & Kinder beachten!': 'horn · Watch traffic lights, cyclists & children!',
      'hupen · Gestrichelte Linie zum Überholen beachten!': 'horn · Watch the dashed line for overtaking!',

      // =========================================================
      // 6. Charging Dialog & Break Activities (ChargingDialog.ts)
      // =========================================================
      'AC-Laden': 'AC Charging',
      'DC-Schnellladen': 'DC Fast Charging',
      'Ladestopp': 'Charging Stop',
      'Du stehst am': 'You are plugged in at',
      'DC-Ladekurve: SoC in Prozent, Ladeleistung in Kilowatt':
        'DC charging curve: SoC in percent, charging power in kilowatts',
      'Bei Abfahrt jetzt': 'If departing now',
      'Aktueller Pausenbedarf': 'Current break needs',
      'Pausen vor Ort': 'On-site breaks',
      '🔒 Pause läuft – Laden nicht unterbrechbar': '🔒 Break in progress — cannot interrupt charging',
      '🍔 Etwas essen (20 Min · 20 €)': '🍔 Grab a meal (20 min · 20 €)',
      '✓ 🍔 Etwas essen (20 Min · 20 €)': '✓ 🍔 Grab a meal (20 min · 20 €)',
      '🚻 Toilette (5 Min)': '🚻 Restroom (5 min)',
      '✓ 🚻 Toilette (5 Min)': '✓ 🚻 Restroom (5 min)',
      '🐕 Hund Gassi (8 Min)': '🐕 Walk the dog (8 min)',
      '✓ 🐕 Hund Gassi (8 Min)': '✓ 🐕 Walk the dog (8 min)',
      '🛝 Kinder Spielplatz (10 Min)': '🛝 Kids playground (10 min)',
      '✓ 🛝 Kinder Spielplatz (10 Min)': '✓ 🛝 Kids playground (10 min)',
      '🛍️ Shoppen · 10 Min · 50 €': '🛍️ Shopping · 10 min · 50 €',
      '✓ 🛍️ Shoppen · 10 Min · 50 €': '✓ 🛍️ Shopping · 10 min · 50 €',
      '⏳ Pause aktiv – Abstecken gesperrt…': '⏳ Break active — unplugging locked…',
      'Ladeziel erreicht – weiterfahren': 'Charge target reached — continue',
      'Nicht laden – weiterfahren': 'Skip charging — continue',
      'Jetzt abstecken und weiterfahren': 'Unplug now and continue',
      '🍔 EWE Go @ McDonald’s Partner-Standort: Komfort-Bonus (−12 Stress)':
        '🍔 EWE Go @ McDonald’s Partner Location: Comfort Bonus (−12 Stress)',

      // =========================================================
      // 7. Dynamic, Winter & Alpine Events, Wife Dialogues, Messe (events.ts, winterEvents.ts, alpineEvents.ts, EventModal.ts)
      // =========================================================
      'Unterwegs-Ereignis': 'Road Event',
      'Weiterfahren →': 'Continue Driving →',
      'Fahrt fortsetzen →': 'Continue Trip →',
      'Routenstatus': 'Route Status',
      'Aktuelle Etappen & Restakku': 'Current Legs & Remaining Battery',
      'Schneeketten aufziehen': 'Fit Snow Chains',
      'Raste die linke Schneekette ein.': 'Latch the left snow chain.',
      'Linke Kette einrasten': 'Latch left chain',
      'Rechte Kette einrasten': 'Latch right chain',
      'Linke Kette sitzt. Jetzt die rechte einrasten.': 'Left chain secured. Now latch the right one.',

      // Hannover Messe modal (EventModal.ts, main.ts)
      'Hannover Messe · etwa 4 Stunden': 'Hanover Fair · approx. 4 hours',
      'Messebesuch': 'Trade Fair Visit',
      'Der Termin dauert etwa 4 Stunden. Die Toilette ist automatisch dabei.':
        'The appointment takes about 4 hours. Restroom break is automatically included.',
      'AC am Messeparkplatz': 'AC at Fair Parking',
      'In der Messe essen': 'Eat at the Fair',
      '−50 €, Hunger sinkt deutlich.': '−50 €, hunger drops significantly.',
      'Vier Stunden bleiben': 'Stay for Four Hours',

      // Event: evt_accident_help
      'Auffahrunfall auf der Nebenspur': 'Rear-End Collision on the Shoulder',
      'Auf dem Standstreifen der A2 hat ein Kleinwagen eine Panne/Kollision mit Warnblinker, noch kein Rettungswagen vor Ort. Du kannst anhalten, absichern und Hilfe anbieten.':
        'A compact car has broken down/collided on the A2 shoulder with hazards on and no ambulance yet. You can stop, secure the scene, and help.',
      'Anhalten, Warndreieck aufstellen & helfen': 'Stop, set up warning triangle & help',
      '+22 Dynamik-Punkte · -14 Min Zeit · -2 % Akku (Warnblinker/Heizung)':
        '+22 Decision pts · +14 min time · −2% battery (hazards/heater)',
      'Vorbildlich! Der Fahrer ist unverletzt, die Polizei übernimmt nach 14 Minuten. Starke Aktion!':
        'Exemplary! The driver is unharmed and police take over after 14 minutes. Great job!',
      'Notruf 112 per Freisprecheinrichtung absetzen & weiterrollen':
        'Call 112 via hands-free & keep moving',
      '+8 Dynamik-Punkte · +2 Min Zeit': '+8 Decision pts · +2 min time',
      'Du meldest den genauen Autobahnkilometer sofort an die Leitstelle.':
        'You immediately report the exact motorway kilometer marker to emergency dispatch.',
      'Mit dem Handy filmen und live auf YouTube streamen':
        'Film with your phone and livestream on YouTube',
      '+500 € · +5 Min · −10 Stress · 30 % Risiko einer Anzeige (−1000 €, +45 Min, +50 Stress)':
        '+500 € · +5 min · −10 Stress · 30% risk of criminal charges (−1,000 €, +45 min, +50 Stress)',
      'Der Stream läuft. 500 € kommen in den ersten Minuten rein, das Gefühl bleibt schal.':
        'The stream is live. 500 € rolls in during the first few minutes, though it leaves a bitter taste.',

      // Event: evt_stau_kamen
      'Vollsperrung / Stau vor dem Kreuz': 'Full Closure / Jam Before the Interchange',
      'Vor dir stehen 8 km Rückstau wegen einer Tagesbaustelle. Das Navi schlägt eine Umleitung über kurvige Landstraßen (B1/B61) vor.':
        'An 8 km tailback stretches ahead due to daytime roadworks. Your nav suggests a detour via winding country roads (B1/B61).',
      'Im Stau bleiben & Rekuperation nutzen': 'Stay in traffic & use regen braking',
      '+24 Min Zeit · geringer Verbrauch · +14 Stress': '+24 min time · low consumption · +14 Stress',
      'Stop-and-Go kostet 24 Minuten Nerven, aber der Verbrauch bleibt im Schneckentempo minimal.':
        'Stop-and-go costs 24 minutes of nerves, but consumption stays minimal at crawl speed.',
      'Umleitung über die Landstraße (70 km/h)': 'Take the country road detour (70 km/h)',
      '+11 Min Zeit · 70 km/h bis zum Etappenende · -3 % Akku · -2 Stress':
        '+11 min time · 70 km/h until end of leg · −3% battery · −2 Stress',
      'Gute Entscheidung! Über die Dörfer rollst du mit 70 km/h am Stau vorbei.':
        'Smart choice! Rolling through the villages at 70 km/h gets you past the jam.',

      // Event: evt_rain_front
      'Starkregen-Front im Weserbergland': 'Heavy Rain Front in Weserbergland',
      'Dichter Regen setzt ein. Der Rollwiderstand steigt und die Scheibenwischer laufen auf Hochtouren (+12 % Verbrauch bei hohem Tempo).':
        'Heavy rain sets in. Rolling resistance rises and wipers run at full speed (+12% consumption at high speed).',
      'Richtgeschwindigkeit auf 115 km/h senken': 'Lower cruising speed to 115 km/h',
      'Sicher & effizient · +8 Effizienz-Punkte · -6 Stress':
        'Safe & efficient · +8 efficiency pts · −6 Stress',
      'Vernünftig! Bei 115 km/h schwimmt nichts auf und der Akku dankt es dir spürbar.':
        'Sensible! No aquaplaning at 115 km/h, and your battery visibly thanks you.',
      'Reisetempo beibehalten': 'Keep current cruising speed',
      'Kein Zeitverlust · -4 % Extra-Akku · +10 Stress':
        'No time lost · −4% extra battery · +10 Stress',
      'Du hältst den Schnitt hoch, aber die Verbrauchsanzeige klettert merklich nach oben.':
        'You keep your average up, but the consumption gauge climbs noticeably.',

      // Event: evt_wc_coffee
      'Kaffee- & WC-Bedarf an Bord': 'Coffee & Restroom Break Needed',
      'Nach zweieinhalb Stunden auf der Autobahn meldet sich der Harndrang. Eine Raststätte mit Schnelllader liegt direkt voraus.':
        'After two and a half hours on the highway, nature calls. A service area with a fast charger lies straight ahead.',
      'Kurzer 8-Min-Raststätten-Stopp (ohne Laden)': 'Quick 8-min service area stop (no charging)',
      '+8 Min · 5,50 € Kaffee · WC · −18 Stress': '+8 min · 5.50 € coffee · Restroom · −18 Stress',
      'Toilette, frischer Kaffee und kurz die Beine vertreten: Die Stimmung bessert sich.':
        'Restroom, fresh coffee, and a quick stretch: the mood lifts immediately.',
      'Direkt nächsten Schnelllader ansteuern': 'Head straight to the next fast charger',
      'Fügt Ladestopp ein · spart Gesamtzeit · -12 Stress':
        'Adds a charging stop · saves overall time · −12 Stress',
      'Der Ladestopp ist eingeplant. Dort könnt ihr in der Ladepause aufs WC.':
        'The charging stop is scheduled. Everyone can use the restroom while charging.',
      '„Wir halten durch bis zum nächsten Plan-Stopp!“': '“We’ll hold on until the next planned stop!”',
      '0 Min · +16 Stress': '0 min · +16 Stress',
      'Die Stimmung im Cockpit wird deutlich angespannter…': 'The mood inside the cabin grows noticeably tenser…',

      // Event: evt_speed_trap & dynamic variants
      'Blitzer am Fahrbahnrand': 'Roadside Speed Camera',
      'Radar automatique / Gendarmerie': 'Radar Automatique / Gendarmerie',
      'Radarkontrolle': 'Speed Trap',
      'Ein Blitzer steht an der Strecke. Du liegst deutlich über dem Schild.':
        'There is a speed camera ahead. You are well above the posted limit.',
      'Sofort vom Strom und sanft auf das Schild rekuperieren':
        'Lift off immediately and smoothly regen down to the limit',
      'Kein Bußgeld · +3 Min · +8 Dynamik-Punkte': 'No fine · +3 min · +8 Decision pts',
      'Rechtzeitig abgebremst – kein Blitz.': 'Slowed down in time — no flash.',
      'Laufen lassen – vielleicht ist der Blitzer aus': 'Keep rolling — maybe the camera is off',
      'Weiterfahren – vielleicht ist das Radar aus': 'Keep driving — maybe the radar is off',
      '65 % Risiko auf ein Bußgeld · 0 Min': '65% risk of a fine · 0 min',
      'Du hältst das Tempo…': 'You hold your speed…',
      'Du lässt das Tempo stehen…': 'You keep your speed up…',

      // Event: evt_charger_defect
      'Ladesäule meldet eine Störung!': 'Charger Reports a Fault!',
      'Beim Anschließen meldet deine Ladesäule „Störung – Kommunikation fehlgeschlagen“. Die Hotline kann die Säule neu starten.':
        'Upon plugging in, the charger displays “Fault — Communication failed”. The support hotline can reboot the unit.',
      'Hotline anrufen und auf Neustart warten': 'Call support hotline and wait for reboot',
      '+11 Min Wartezeit · +6 Stress': '+11 min wait · +6 Stress',
      'Nach 11 Minuten ist deine Ladesäule wieder bereit.': 'After 11 minutes, your charger is back online.',
      'Sofort weiter zum nächsten großen Ladepark': 'Drive on to the next major charging park',
      'Nutzt Restakku · +14 Dynamik-Punkte · Risiko bei niedrigem SoC':
        'Uses remaining battery · +14 Decision pts · Risky at low SoC',
      'Du fährst zügig weiter zum Ausweich-Standort.': 'You head briskly toward the backup charging hub.',

      // Event: evt_border_nl_limit
      'Grenze Niederlande: Tempo 100 km/h': 'Netherlands Border: 100 km/h Limit',
      'Willkommen in den Niederlanden! Tagsüber (6–19 Uhr) gilt strikt Tempo 100 km/h auf Autobahnen mit hohen Strafen.':
        'Welcome to the Netherlands! Daytime (06:00–19:00) enforces a strict 100 km/h motorway limit with hefty fines.',
      'Tempomat exakt auf 100 km/h stellen': 'Set cruise control to exactly 100 km/h',
      'Extrem sparsam · 0 € Strafe · +12 Punkte': 'Super efficient · 0 € fine · +12 pts',
      'Entspanntes Gleiten durch Holland bei Rekordverbrauch!':
        'Relaxed gliding through the Netherlands with record-low consumption!',
      'Mit 125 km/h mitschwimmen': 'Cruise along at 125 km/h',
      '55 % Risiko auf 165 € NL-Bußgeld': '55% risk of a 165 € Dutch fine',
      'Hoffentlich waren die Abschnittskameras gnädig…': 'Hopefully the average-speed cameras were merciful…',

      // Event: evt_vignette_check
      'Maut & Vignette / Pickerl-Entscheidung': 'Toll & Vignette Decision',
      'Vignette vor Kufstein': 'Vignette Before Kufstein',
      'Die österreichische Inntal-Autobahn beginnt gleich. Für die Weiterfahrt brauchst du eine Vignette.':
        'The Austrian Inntal motorway starts just ahead. You need a vignette to continue.',
      'Vor der Landesgrenze benötigst du eine Autobahn-Vignette (11,50 €). Alternativ lockt eine mautfreie Passstraße.':
        'Before crossing the border you need a motorway vignette (11.50 €). Alternatively, a toll-free mountain pass beckons.',
      'Digitale Vignette kaufen (11,50 €)': 'Buy digital vignette (11.50 €)',
      'Schnell & legal · keine Strafe': 'Fast & legal · no fine',
      'Digital-Vignette in 2 Minuten aktiviert – freie Fahrt auf der Autobahn.':
        'Digital vignette activated in 2 minutes — clear sailing on the motorway.',
      'Ohne Vignette durchschlüpfen': 'Slip through without a vignette',
      '75 % Risiko auf 120 € Ersatzmaut': '75% risk of a 120 € penalty toll',
      'Die Kamerabrücke blitzt grün über der Spur…': 'The toll gantry camera flashes green overhead…',

      // Event: evt_family_tablet
      'Rückbank-Alarm: „Sie hat mein Tablet genommen!“': 'Backseat Alert: “She took my tablet!”',
      'Auf der Rückbank eskaliert ein Streit ums Tablet und der Hund bellt im Kofferraum.':
        'A fight over the tablet breaks out in the backseat while the dog barks in the trunk.',
      'Kurzer Eis-/Snack-Stopp zur Schlichtung': 'Quick ice cream / snack stop to calm things down',
      '+15 Min · 12 € · -24 Stress': '+15 min · 12 € · −24 Stress',
      'Nach 15 Minuten und zwei Kugeln Eis herrscht wieder himmlische Ruhe.':
        'After 15 minutes and two scoops of ice cream, blissful peace returns.',
      'Klar & ruhig ein Machtwort sprechen (weiterfahren)': 'Settle it firmly & calmly (keep driving)',
      'Nur bei niedrigem Stress sicher · 0 Min': 'Only safe at low stress · 0 min',
      'Es grummelt noch etwas hinten, aber die Fahrt geht ohne Zeitverlust weiter.':
        'There is still some grumbling in the back, but you keep moving with no time lost.',

      // Event: evt_carabinieri_trailer
      'Carabinieri-Kontrolle am Brenner / Italien': 'Carabinieri Inspection at Brenner / Italy',
      'Die italienische Polizei winkt dein Gespann heraus und prüft Stützlast, Anhängergewicht und Reifenprofil.':
        'Italian police wave your caravan rig over to inspect tongue weight, trailer mass, and tire tread.',
      'Freundlich Papiere zeigen & ruhiges Gespräch auf Englisch/Italienisch':
        'Show papers politely & chat calmly in English/Italian',
      '+10 Min · +15 Punkte · minimiert Bußgeldrisiko': '+10 min · +15 pts · minimizes fine risk',
      '„Tutto bene, buona strada!“ – Die Kontrolle endet freundlich ohne Bußgeld.':
        '“Tutto bene, buona strada!” — The check ends amicably with no fine.',
      'Ungeduldig diskutieren & auf deutsche Vorschriften verweisen':
        'Argue impatiently & cite German regulations',
      '60 % Risiko auf 180 € Vor-Ort-Strafe · +18 Stress':
        '60% risk of a 180 € on-the-spot fine · +18 Stress',
      'Die Carabinieri ziehen das volle Prüfprogramm durch…':
        'The Carabinieri run the full inspection checklist…',

      // Event: evt_dirty_toilets
      'Dreckige Toiletten an der Aire': 'Filthy Restrooms at the Aire',
      'An der französischen Raststätte sind die WCs in einem üblen Zustand. Ehefrau und Kinder sind angewidert und wollen hier nicht bleiben.':
        'The restrooms at this French service area are in awful shape. Your wife and kids are disgusted and refuse to stay.',
      'Zur nächsten saubereren Aire weiterfahren': 'Drive on to the next cleaner Aire',
      '+14 Min · etwas Stress, weil die Kinder warten müssen':
        '+14 min · some stress since the kids have to wait',
      'Die nächste Aire ist erträglich. Frau und Kinder sind trotzdem genervt von der Warterei.':
        'The next Aire is bearable, though your wife and kids are still annoyed from waiting.',
      'Trotzdem diese Toiletten benutzen': 'Use these restrooms anyway',
      '+6 Min · Toilettendrang auf 0 % · Stress steigt deutlich':
        '+6 min · bladder to 0% · stress rises sharply',
      'Frau und Kinder kommen wütend zurück. Die Stimmung im Auto ist spürbar schlechter.':
        'Your wife and kids come back furious. The mood in the car is noticeably worse.',
      'Nur die Kinder schnell, Erwachsene halten durch': 'Only the kids quickly, adults hold on',
      '+8 Min · mittlerer Stress': '+8 min · moderate stress',
      'Die Kinder sind durch, die Erwachsenen beißen die Zähne zusammen. Der Stress bleibt.':
        'The kids are taken care of while the adults grit their teeth. Stress lingers.',

      // Event: evt_hotel_overnight
      'Sehr gutes Hotel mit AC, Spa und Buffet': 'Upscale hotel with AC, spa, and breakfast buffet',
      '289 € · 16 Stunden · AC bis 11 kW inklusive · Spa und Frühstücksbuffet':
        '289 € · 16 hours · AC up to 11 kW included · Spa and breakfast buffet',
      'Suite, Spa und Frühstücksbuffet. Frau und Kinder sind satt und erholt. Der Preis ist gesalzen.':
        'Suite, spa, and breakfast buffet. Your wife and kids are fed and rested. The bill stings, though.',
      'Budgethotel ohne Laden': 'Budget hotel without charging',
      '84 € · 16 Stunden · Stress neutral · Akku bleibt, wie er ist':
        '84 € · 16 hours · Stress neutral · Battery stays as is',
      'Im schlichten Zimmer könnt ihr in Ruhe schlafen. Stimmung und Akkustand bleiben gleich.':
        'You get a quiet night in a simple room. Mood and battery level remain unchanged.',
      'Im Auto am Rastplatz schlafen': 'Sleep in the car at a rest area',
      '0 € · 14 Stunden · Stress steigt · 10 % Risiko auf Einbruch':
        '0 € · 14 hours · Stress rises · 10% risk of break-in',
      'Kostenlos, aber eng und stickig. Frau und Kinder schlafen schlecht. Hoffentlich bleibt das Auto während der Pause unangetastet.':
        'Free, but cramped and stuffy. Your wife and kids sleep poorly. Hopefully the car stays undisturbed overnight.',

      // Event: evt_rest_area_robbery
      'Einbruch an der Aire': 'Break-In at the Aire',
      'Nach der Schlafpause ist die Seitenscheibe eingeschlagen und die Geldbörse weg. Die Gendarmerie will ein Protokoll. Das kostet Geld, Nerven und Zeit.':
        'After sleeping, a side window is smashed and your wallet is gone. The Gendarmerie requires a report — costing money, nerves, and time.',
      'Anzeige aufnehmen und auf die Gendarmerie warten': 'File a police report and wait for the Gendarmerie',
      '−500 € · +2 Stunden Bürokratie · Stress steigt noch einmal':
        '−500 € · +2 hours paperwork · Stress rises again',
      'Die Börse ist weg (−500 €). Zwei Stunden Formulare, Fotos und Warten auf den Protokollbogen. Frau und Kinder sind fertig mit den Nerven.':
        'The wallet is gone (−500 €). Two hours of forms, photos, and waiting for the report. Your wife and kids are completely frayed.',
      'Kurzprotokoll, Scheibe notdürftig abkleben, weiter': 'Quick report, tape up the window, move on',
      '−500 € · trotzdem +2 Stunden · etwas weniger Streit':
        '−500 € · still +2 hours · slightly less arguing',
      'Das Geld ist weg (−500 €). Auch das Kurzprotokoll dauert zwei Stunden. Danach rollt ihr mit Pappe in der Scheibe weiter.':
        'The cash is gone (−500 €). Even the short report takes two hours. You drive on with cardboard taped over the window.',
      'Versicherung anrufen und alles zu Protokoll geben': 'Call insurance and document everything',
      '−500 € · +2 Stunden · höchster Stress': '−500 € · +2 hours · highest stress',
      'Hotline, Aktenzeichen, Gendarmerie. −500 € und zwei Stunden. Die Stimmung im Auto ist am Boden.':
        'Hotline, claim number, Gendarmerie. −500 € and two hours lost. Morale in the car hits rock bottom.',

      // Event: evt_tailgate
      'Lichthupe und zu dicht': 'Flashing Lights & Tailgating',
      'Du hast dem Vordermann aus kurzer Distanz Lichthupe gegeben. Die Polizei hat es gesehen.':
        'You flashed your high beams from close range at the car ahead. The police saw it.',
      'Bußgeld zahlen und Abstand halten': 'Pay the fine and keep safe distance',
      'Betrag und Zeit stehen im Hinweis': 'Amount and delay shown in details',
      'Abstand zu gering. Das Bußgeld ist fällig.': 'Following distance too short. Fine issued.',

      // Event: section control
      'Abschnittskontrolle im Tunnel': 'Tunnel Average Speed Check',
      'Bußgeld bestätigen': 'Acknowledge fine',

      // Winter events (winterEvents.ts)
      'Kaltstart in München · 6:30 Uhr · −8 °C': 'Cold Start in Munich · 06:30 · −8 °C',
      'Die Winterreifen sind montiert. Vor der Abfahrt kannst du Akku und Innenraum vorwärmen. Kalt braucht der Akku anfangs mehr Energie.':
        'Winter tires are fitted. Before departing, you can precondition the battery and cabin. A cold battery draws more energy at first.',
      'Vorkonditionieren': 'Precondition',
      'Akku und Innenraum sind warm. Ihr fahrt entspannt los.':
        'Battery and cabin are warm. You set off comfortably.',
      'Kalt losfahren': 'Start Cold',
      'Ihr seid sofort unterwegs. Der Akku braucht noch eine Weile, bis er warm ist.':
        'You are on the road immediately. The battery will take a while to warm up.',
      '„Mir ist kalt“': '“I’m cold”',
      'Dein Kind zieht hinten die Jacke enger. Machst du die Heizung stärker an?':
        'Your child pulls their jacket tighter in the back. Do you turn up the cabin heat?',
      'Innenraum heizen': 'Heat the cabin',
      '−2 % Akku · weniger Stress': '−2% battery · less stress',
      'Warme Luft kommt hinten an. Dein Kind entspannt sich.':
        'Warm air reaches the backseat. Your child relaxes.',
      'Akku sparen': 'Save battery',
      'Akku unverändert · mehr Stress': 'Battery unchanged · more stress',
      'Dein Kind bibbert weiter und fragt, wann ihr endlich ankommt.':
        'Your child keeps shivering and asks when you will finally arrive.',
      'Stau am Inntaldreieck': 'Traffic Jam at Inntaldreieck',
      'Skiurlauber stauen sich am Autobahndreieck. Über die Nebenstraße kommst du zur nächsten Auffahrt.':
        'Ski vacationers are backed up at the motorway junction. A side road leads to the next on-ramp.',
      'Auf der Autobahn bleiben': 'Stay on the motorway',
      '+18 Min · kein Mehrverbrauch': '+18 min · no extra consumption',
      'Nach 18 Minuten löst sich der Stau auf.': 'After 18 minutes, the jam clears.',
      'Über die Nebenstraße fahren': 'Take the side road',
      '+6 km · +9 Min · braucht Akku': '+6 km · +9 min · uses battery',
      'Nach 6 Kilometern auf der Nebenstraße bist du wieder auf der geplanten Route.':
        'After 6 kilometers on the side road, you are back on your planned route.',
      'Vor euch räumen Schneepflüge die Passstraße. Dahinter ist die Fahrbahn frisch geräumt.':
        'Snowploughs are clearing the pass road ahead. Behind them, the lane is freshly plowed.',
      'Hinter den Schneepflügen bleiben': 'Stay behind the snowploughs',
      'Ihr folgt der Kolonne, bis die Räumfahrzeuge abbiegen.':
        'You follow the convoy until the ploughs turn off.',
      'In der Ausbuchtung warten': 'Wait in the lay-by',
      '+16 Min · danach im eigenen Tempo': '+16 min · drive at your own pace afterward',
      'Die Pflüge ziehen weiter. Du kannst in deinem Tempo weiterfahren.':
        'The ploughs move ahead. You can continue at your own speed.',
      'Lawinensperrung': 'Avalanche Closure',
      'Die Passstraße ist vorübergehend gesperrt. Der Räumdienst lotst euch über eine ausgeschilderte Umleitung.':
        'The pass road is temporarily closed. Road crews direct you along a signed detour.',
      'Umleitung nehmen': 'Take the detour',
      '+12 km · +14 Min · braucht Akku': '+12 km · +14 min · uses battery',
      'Die Umleitung führt euch hinter der Sperrung auf die Passstraße zurück.':
        'The detour brings you back onto the pass road past the closure.',
      'Auf die Freigabe warten': 'Wait for reopening',
      '+25 Min · kein Mehrverbrauch': '+25 min · no extra consumption',
      'Nach 25 Minuten gibt der Räumdienst die Passstraße wieder frei.':
        'After 25 minutes, crews reopen the pass road.',
      'Tunnelsperrung im Inntal': 'Inntal Tunnel Closure',
      'Die Ampel am Tunnelportal steht auf Rot. Ihr könnt auf die Freigabe warten oder über die Landstraße fahren.':
        'The signal at the tunnel portal is red. You can wait for reopening or detour via the country road.',
      '+18 Min Wartezeit': '+18 min wait',
      'Nach 18 Minuten springt die Ampel auf Grün.': 'After 18 minutes, the light turns green.',
      'Der Umleitung folgen': 'Follow the detour',
      '9 km Landstraße · 12 Min · braucht Akku': '9 km country road · 12 min · uses battery',
      'Hinter dem Tunnel fahrt ihr wieder auf die Autobahn.':
        'Past the tunnel, you rejoin the motorway.',
      'Warten': 'Wait',
      'Weiterfahren': 'Keep Driving',
      'Ladestopp auslassen': 'Skip charging stop',
      'Ihr fahrt ohne diesen Ladestopp weiter.': 'You continue without this charging stop.',
      'Langsameren Lader nehmen': 'Use slower charger',

      // Alpine events (alpineEvents.ts)
      'In der Bucht Ketten aufziehen': 'Fit snow chains in the lay-by',
      'Beide Schneeketten sitzen. Auf Schnee hast du vollen Grip. Auf Glatteis bleibt der Bremsweg länger.':
        'Both snow chains are fitted. You have full grip on snow, though stopping distances stay long on black ice.',
      'Ab hier sind Schneeketten vorgeschrieben. Vor der ersten Kehre gibt es eine Haltebucht.':
        'Snow chains are mandatory from here on. There is a lay-by before the first hairpin.',
      'Du hältst in der Bucht. Raste die beiden Ketten ein, bevor du losfährst.':
        'You pull into the lay-by. Latch both chains before heading up.',
      'Ohne Ketten weiter': 'Continue without chains',
      'Deutlich weniger Grip · Polizeikontrolle möglich':
        'Much less grip · Police inspection possible',
      'Fahr vorsichtig. Auf Eis schiebt der Wagen beim Lenken nach außen.':
        'Drive carefully. On ice, the car understeers toward the outside.',
      'Polizeikontrolle am Pass': 'Police Check at the Pass',
      'Die Polizei kontrolliert am Passausgang die Schneeketten. Du bist ohne Ketten hochgefahren.':
        'Police are checking snow chains at the pass exit. You climbed without chains.',
      'Kontrolle abwarten': 'Wait out inspection',
      'Rekuperation bergab': 'Downhill Regen Braking',
      'Wähle die Rekuperation für das Gefälle. Bei fast vollem Akku passt kaum noch Energie hinein. Dann müssen die Bremsen mehr arbeiten.':
        'Choose your regen level for the descent. A nearly full battery accepts little energy, forcing the friction brakes to work harder.',
      'Wenig Rekuperation · Bremsen werden schneller heiß':
        'Low regen · Brakes heat up faster',
      'Du segelst bergab. Die Bremsen übernehmen den größten Teil der Verzögerung.':
        'You coast downhill. The friction brakes handle most of the slowing.',
      'Mittlere Rekuperation und Bremswirkung': 'Moderate regen and engine braking',
      'Du fährst mit mittlerer Rekuperation bergab.': 'You descend with moderate regenerative braking.',
      'Stärkste Rekuperation · Entlastet die Bremsen': 'Strongest regen · Takes load off the brakes',
      'Du rekuperierst so stark, wie es der Akkustand zulässt.':
        'You regenerate as strongly as the battery level allows.',
      'Bremsen überhitzt': 'Brakes Overheated',
      'Die Bremsen sind im Gefälle zu heiß geworden. Halte in der nächsten Bucht und lass sie abkühlen.':
        'Your brakes overheated on the descent. Pull into the next lay-by and let them cool down.',
      'Bremsen abkühlen lassen': 'Let brakes cool down',

      // Wife dialogues (events.ts, EventModal.ts)
      'Beifahrer- & Stress-Dialog': 'Passenger & Stress Dialogue',
      'Partnerin (Beifahrer / Telefon)': 'Partner (Co-pilot / Phone)',
      'Partnerin (Zeitdruck-Check)': 'Partner (Schedule Check)',
      '„Mit einem Diesel wäre das viel besser gegangen! Jetzt fällt der Akku und vorne staut es sich auch noch!“':
        '“A diesel would have been so much easier! Now the battery is dropping and traffic is backing up ahead too!”',
      'Du kannst während dieses Dialogs rechts/unten die Alternativen auf der Karte prüfen (z. B. +15 Min Sicherheits-Zwischenladung vs. optimierte Geschwindigkeit) und dann ruhig antworten.':
        'During this conversation you can review alternatives (e.g. a +15 min safety top-up vs. optimized cruising speed) and respond calmly.',
      '„Ich verstehe dich total – schau, die Kurve ist exakt berechnet. Wenn es dir lieber ist, machen wir kurz einen 14-Min-Kaffeestopp am nächsten Schnelllader.“':
        '“I totally understand — look, the charging curve is calculated to the minute. If it puts your mind at ease, let’s make a quick 14-min coffee stop at the next fast charger.”',
      '„Okay… danke, dass du meine Sorge ernst nimmst und einen klaren Plan hast. Dann trinken wir kurz einen Kaffee.“':
        '“Okay… thank you for taking my concern seriously and having a clear plan. Let’s grab a quick coffee then.”',
      '„Kein Grund zur Sorge: Mit 120 km/h verbrauchen wir 25 % weniger und kommen sicher mit Puffer an. Ich habe jede Ladesäule im Blick.“':
        '“No need to worry: at 120 km/h we use 25% less energy and arrive safely with buffer. I have every charger covered.”',
      '„Na gut, du hast die Zahlen im Griff. Aber fahr bitte nicht wieder unnötig 160!“':
        '“All right, you’ve got the numbers under control. Just don’t go blasting 160 again for no reason!”',
      '„Der Diesel hätte heute auch nicht gezaubert – die Reichweite reicht locker, vertrau mir einfach!“':
        '“A diesel wouldn’t have worked miracles today either — we have plenty of range, just trust me!”',
      '„Na toll, wehe wir bleiben nachher mit 0 % auf dem Standstreifen stehen!“':
        '“Great, just you wait if we end up stranded on the shoulder at 0%!”',
      '„Wir haben kaum noch Puffer bis zum Termin! Wenn die nächste Ladesäule voll ist, wird das richtig eng!“':
        '“We barely have any buffer left before our appointment! If the next charger is full, it’s going to be super tight!”',
      'Prüfe die Belegungsrisiken der nächsten Stationen auf der Karte oder justiere dein Reisetempo.':
        'Check occupancy risks at upcoming stations on the map or adjust your cruising speed.',
      '„Ich habe bewusst den großen 20-Stall-Ladepark gewählt – kaum Wartezeit, und wir laden nur genau so viel, wie wir bis zum Ziel brauchen.“':
        '“I specifically picked the big 20-stall charging park — barely any wait, and we only charge what we actually need to reach our destination.”',
      '„Stimmt, so verlieren wir keine Zeit beim Vollladen auf 100 %. Gute Strategie!“':
        '“True, that way we don’t waste time topping up to 100%. Smart strategy!”',
      '„Dann fahren wir jetzt schneller und laden dafür später kürzer nach – das holen wir locker auf!“':
        '“Then let’s drive faster now and take a quick splash-and-dash later — we’ll easily make up the time!”',
      '„Mir wird bei dem Tempo und niedrigem Akku echt mulmig…“':
        '“Driving this fast with low battery really makes me uneasy…”',
      '🗺️ Alternativen live prüfen (während des Gesprächs)':
        '🗺️ Check live alternatives (during conversation)',
      '🐢 Tempo auf 115 km/h senken (-22 % Verbrauch)':
        '🐢 Lower speed to 115 km/h (−22% consumption)',
      'Tonfall: Verständnisvoll & ruhig': 'Tone: Empathetic & calm',
      'Tonfall: Souverän & faktenbasiert': 'Tone: Confident & fact-based',
      'Tonfall: Riskant': 'Tone: Risky',
      'Tonfall: Gereizt': 'Tone: Defensive',
      'Antwort Partnerin:': 'Partner’s reply:',
      'Aktueller Stresspegel:': 'Current stress level:',
      'Stress-Dialog Partnerin': 'Partner Stress Dialogue',

      // =========================================================
      // 8. City Traffic, Collisions, Police & Roadside Assistance
      // =========================================================
      'Rote Ampel überfahren': 'Ran a Red Light',
      'Zebrastreifen missachtet': 'Failed to Yield at Crosswalk',
      'Kollision mit einem Auto': 'Collision with a Car',
      'Unfall mit einem Fußgänger': 'Accident with a Pedestrian',
      'Unfall mit einem Radfahrer': 'Accident with a Cyclist',
      'Die Streife hat gesehen, wie du bei Rot in die Kreuzung gefahren bist.':
        'The patrol car saw you enter the intersection on a red light.',
      'Die Streife hat gesehen, dass am Zebrastreifen gerade jemand die Straße überquert hat.':
        'The patrol car saw someone crossing the street at the crosswalk.',
      'Ruhig bleiben und bei der Klärung helfen': 'Stay calm and help clarify what happened',
      'Freundlich entschuldigen und zahlen': 'Apologize politely and pay',
      '0 € · +1 Min · +2 Stress · +4 Punkte': '0 € · +1 min · +2 Stress · +4 pts',
      'Erklären, wie es zum Unfall kam': 'Explain how the accident occurred',
      'Mit der Bordkamera auf Teilschuld hoffen': 'Use dashcam footage to seek shared liability',
      'Auf Ortsfremdheit berufen und um Nachsicht bitten': 'Explain you are unfamiliar with the area and ask for leniency',
      '50 %: 20 € und +8 Punkte. Sonst 95 € und +2 Punkte · +7 Min · +8 Stress':
        '50%: 20 € and +8 pts. Otherwise 95 € and +2 pts · +7 min · +8 Stress',
      '45 %: 35 € und +8 Punkte. Sonst 110 € und 0 Punkte · +10 Min · +10 Stress':
        '45%: 35 € and +8 pts. Otherwise 110 € and 0 pts · +10 min · +10 Stress',
      'Der Darstellung widersprechen': 'Dispute their account',
      'Diskutieren („Die Ampel war doch noch gelb!“)': 'Argue (“The light was still yellow!”)',
      'Diskutieren („Da war doch noch genug Platz!“)': 'Argue (“There was plenty of room!”)',
      'Diskutieren und die Schuld bestreiten': 'Argue and deny fault',
      '75 %: 165 €. Sonst 55 € · +14 Min · +18 Stress · −8 Punkte':
        '75%: 165 €. Otherwise 55 € · +14 min · +18 Stress · −8 pts',

      // Collisions (EventModal.ts, CityTraffic.ts, PropertyDamage.ts, main.ts)
      'Kollision im Stadtverkehr': 'City Traffic Collision',
      'Kontakt / Beinahe-Unfall mit Fußgänger': 'Pedestrian Contact / Near Miss',
      'Kontakt am Radweg mit Radfahrer': 'Bike Lane Contact with Cyclist',
      'Kontakt mit einem parkenden Fahrzeug': 'Contact with a Parked Vehicle',
      'Stadtverkehr · Keine Schuld': 'City Traffic · Not at Fault',
      'Stadtverkehr · Eigenverschulden': 'City Traffic · At Fault',
      '✅ Keine Strafe!': '✅ No penalty!',
      'Du warst ordnungsgemäß gestoppt bzw. hattest Vorfahrt – die gegnerische Versicherung übernimmt alles (0 € · 0 Strafpunkte).':
        'You were properly stopped or had right of way — the other party’s insurance covers everything (0 € · 0 penalty points).',
      '🤝 Ruhig aussteigen, entschuldigen & sauber klären': '🤝 Step out calmly, apologize & settle cleanly',
      '📹 Mit E-Auto-Kamera ruhig auf Teilschuld verhandeln': '📹 Use dashcam calmly to negotiate shared liability',
      '50/50 Chance: 20 € (sonst 95 €) · +7 Min Zeit · +8 Stress · +4 Punkte':
        '50/50 chance: 20 € (else 95 €) · +7 min · +8 Stress · +4 pts',
      '💶 Schnelle Bar-Einigung anbieten & sofort weiter': '💶 Offer a quick cash settlement & move on',
      'Zeitsparend · nur +2 Min · 150 € Kosten · +4 Stress · 0 Punkte':
        'Time-saving · only +2 min · 150 € cost · +4 Stress · 0 pts',
      '💨 Hektisch abwimmeln & einfach weiterfahren (Risiko!)': '💨 Brush it off & drive away (Risky!)',
      '+1 Min, aber 70 % Risiko auf 240 € Anzeige (+15 Min Polizei, +22 Stress) · -10 Punkte':
        '+1 min, but 70% risk of a 240 € report (+15 min police, +22 Stress) · −10 pts',
      'Teilschuld anerkannt! Nur 20 € Bagatellbetrag (+7 Min).':
        'Shared liability accepted! Only a 20 € minor fee (+7 min).',
      'Gegner blieb hart – 95 € Regulierung nötig (+7 Min).':
        'Other driver stood firm — 95 € settlement required (+7 min).',
      'Sofortige Bar-Einigung (150 €) – kaum Zeitverlust (+2 Min)!':
        'Instant cash settlement (150 €) — barely any delay (+2 min)!',
      '🚨 Kennzeichen notiert & Polizei gestoppt! +240 € Bußgeld, +16 Min, +22 Stress!':
        '🚨 Plate noted & pulled over by police! +240 € fine, +16 min, +22 Stress!',
      'Glück gehabt – der andere winkt ab und es bleibt bei +1 Min & +12 Stress.':
        'Lucky break — the other driver waves it off; just +1 min & +12 Stress.',
      'Stadtverkehr-Zwischenfall (Eigenverschulden)': 'City Traffic Incident (At Fault)',
      'Unverschuldeter Kontakt': 'No-Fault Contact',
      'Kratzer am Auto': 'Car Scratched',
      'Beule am Auto': 'Car Dented',
      'Harter Stoß am Auto': 'Heavy Impact on Car',

      // Battery depleted & live map peek (main.ts)
      'Akku 0 % – Mobiler Pannenservice!': 'Battery 0% — Mobile Roadside Service!',
      'ADAC Notladung bis 28 % (+45 Min, 145 € Servicegebühr).':
        'Roadside emergency charge to 28% (+45 min, 145 € service fee).',
      '🪫 Batterie leer (0 %)!': '🪫 Battery Depleted (0%)!',
      'Der mobile Pannenservice hat dich auf': 'Mobile roadside assistance recharged you to',
      'nachgeladen (+45 Min Zeitverlust, 145 € Gebühr). Plane am besten sofort einen Schnelllader ein!':
        '(+45 min delay, 145 € fee). Best to plan a fast charger right away!',
      'Aktuelle Etappe:': 'Current Leg:',
      'Akku:': 'Battery:',
      '🏁 Prognose Endziel:': '🏁 Final Destination Forecast:',
      'Bei belegtem Messeparkplatz:': 'If fair parking is full:',
      'Geplante verbleibende Ladestopps:': 'Remaining Planned Stops:',
      'Keine mehr bis zum Ziel': 'None remaining before destination',
      'Prognose Schnittverbrauch:': 'Projected Avg Consumption:',
      'Umplanung während Fahrt': 'In-Trip Replanning',
      'Stopp wieder auf der Route.': 'Stop restored to route.',
      'Ungeplanter WC-Stopp': 'Unplanned Restroom Stop',

      // City driving guidance & titles (AachenCity.ts, RegionalCity.ts, WinterCity.ts, CityDriveScene.ts)
      'Ladepark → Freie Ladebucht': 'Charging Park → Free Bay',
      'Alpenpass': 'Alpine Pass',
      'Aachen · Europaplatz → Zuhause': 'Aachen · Europaplatz → Home',
      'Nach Hause · Pontviertel': 'Head Home · Pontviertel',
      'Zum Strandhotel · Palavas': 'To Beach Hotel · Palavas',
      'Strandhotel erreicht': 'Reached Beach Hotel',
      'Strandhotel nach einem Zwischenfall erreicht.': 'Reached Beach Hotel after an incident.',
      'Zum Messe E-Parkplatz': 'To Fair EV Parking',
      'Messe E-Parkplatz erreicht': 'Reached Fair EV Parking',
      'Köln-Ring → A4 Olpe': 'Cologne Ring → A4 Olpe',
      'Köln-Ring → A1 Dortmund': 'Cologne Ring → A1 Dortmund',
      'Zum Fährterminal': 'To Ferry Terminal',
      'Fähre erreicht': 'Reached Ferry',
      'Hirtshals → Fährterminal': 'Hirtshals → Ferry Terminal',
      'Zum Hotelparkplatz': 'To Hotel Parking',
      'Auffahrt erreicht · Gute Fahrt!': 'On-ramp reached · Safe travels!',
      'Ziel ohne Zwischenfall erreicht.': 'Destination reached without incident.',
      'Ziel nach einem Zwischenfall erreicht.': 'Destination reached after an incident.',
      'Passhöhe erreicht.': 'Pass summit reached.',
      'Passhöhe nach einem Zwischenfall erreicht.': 'Pass summit reached after an incident.',
      'Passausgang erreicht.': 'Pass exit reached.',
      'Passausgang nach einem Zwischenfall erreicht.': 'Pass exit reached after an incident.',
      'Zum Passausgang': 'To Pass Exit',
      'Zur Passhöhe': 'To Pass Summit',
      'Zu einer freien Ladebucht': 'To a Free Charging Bay',
      'Alle Ladebuchten belegt': 'All charging bays occupied',
      'Ins Ziel einparken': 'Park at Destination',
      '🚶 Fahrer steigt aus & steckt Ladekabel an…': '🚶 Driver steps out & plugs in the cable…',

      // =========================================================
      // 9. Results Screen & Leaderboard (ResultsUI.ts, ScoringEngine.ts)
      // =========================================================
      '/ 1.000 Pkt': '/ 1,000 pts',
      'S-Rang · Langstrecken-Meister!': 'S-Rank · Long-Distance Master!',
      'A-Rang · Souverän geplant': 'A-Rank · Masterfully Planned',
      'B-Rang · Sicher angekommen': 'B-Rank · Safe Arrival',
      'Solide E-Fahrt': 'Solid EV Trip',
      'C-Rang · Nervenaufreibend': 'C-Rank · Nerve-Wracking',
      'Fahrt abgebrochen': 'Trip Aborted',
      '⏱️ Gesamtzeit:': '⏱️ Total Time:',
      '· ⚡ Verbrauch:': '· ⚡ Consumption:',
      '· 😰 Stress-Peak:': '· 😰 Peak Stress:',
      '· Rest-Akku': '· Remaining Battery',
      'Wertverlust Auto': 'Car Depreciation',
      '🏆 Prämie erhalten:': '🏆 Prize Earned:',
      '· Neues Kapital:': '· New Balance:',
      '📊 Detail-Auswertung': '📊 Detailed Breakdown',
      '📝 Fahrtbuch & Ereignisse': '📝 Trip Log & Events',
      '✅ Reibungslose Fahrt ohne Zwischenfälle!': '✅ Smooth trip with zero incidents!',
      'Testmodus: Score wird nicht gesendet': 'Preview mode: score will not be submitted',
      'Platz': 'Rank',
      'Ergebnis': 'Result',
      '👤 Name ändern': '👤 Change Name',
      '🏆 Alle Level': '🏆 All Levels',
      'Fahrzeug': 'Vehicle',
      'Auto behalten und weiterplanen': 'Keep Car & Plan Next Trip',
      '🗺️ Freigeschaltete & kuratierte Kampagnen-Stufen': '🗺️ Unlocked & Curated Campaign Stages',
      '✅ Voll spielbar (Planung öffnen)': '✅ Fully playable (open planner)',
      '🔓 Struktur freigeschaltet (Vorschau)': '🔓 Structure unlocked (preview)',
      'Bestenliste gerade nicht erreichbar.': 'Leaderboard is currently unavailable.',
      'Noch keine Einträge – sichere dir Platz 1!': 'No entries yet — claim #1!',
      'Speichere dein Ergebnis…': 'Saving your score…',
      'Dein Ergebnis konnte nicht gespeichert werden.': 'Could not save your score.',

      // =========================================================
      // 10. Phaser Canvas Strings (for explicit ArcadeI18n.tr() hooks)
      // =========================================================
      'AKKU': 'BATT',
      'AUTOBAHN': 'HIGHWAY',
      'BAUSTELLE': 'ROADWORKS',
      'LKW-WÄSCHE': 'TRUCK WASH',
      'RASTSTÄTTE': 'SERVICE AREA',
      'DORFLADEN': 'VILLAGE SHOP',
      'GASTHOF': 'INN',
      'LADE-HUB': 'CHARGE HUB',
      'RASTPAVILLON': 'REST PAVILION',
      'TANKSTELLE': 'GAS STATION',
      'RASTPLATZ': 'REST AREA',
      'AUTOBAHNKIRCHE': 'WAYFARERS CHAPEL',
      'SPIELPLATZ': 'PLAYGROUND',
      '★ TRUCKER-CASINO ★': '★ TRUCKER ARCADE ★',
      'Alpengasthof': 'Alpine Inn',
      'LKW': 'TRUCK',
      'E-PARKPLATZ': 'EV PARKING',
      'MESSE\nE-PARKPLATZ': 'FAIR\nEV PARKING',
      'Zuhause': 'Home',
      'Passausgang': 'Pass Exit',
      'Passhöhe': 'Pass Summit',
      'Jaufenpass · 2.094 m': 'Jaufenpass · 2,094 m',
      'EUROPA E-AUTO NETZ\nZoom: Mausrad / Pinch': 'EUROPEAN EV NETWORK\nZoom: Scroll / Pinch',
      'Messe-AC': 'Fair AC',
      'Tippen oder Taste drücken · Überspringen': 'Tap or press any key · Skip',
      'SIRMIONE · GARDASEE': 'SIRMIONE · LAKE GARDA',
      'Längs in der grünen Bucht neben der Säule halten':
        'Stop parallel in the green bay next to the charger',
      'In einer grünen Bucht mit dem Heck zur Säule halten':
        'Stop in a green bay with the rear facing the charger',
      'In der grünen Bucht mit dem Heck zur Säule halten':
        'Stop in the green bay with the rear facing the charger',
      'Glatteis · sanft lenken und bremsen': 'Black ice · steer and brake gently',
      'Gegenverkehr · rechts bleiben': 'Oncoming traffic · keep right',
      'Panne voraus · langsam vorbei': 'Breakdown ahead · pass slowly',
      'Lkw voraus · Überholen möglich': 'Truck ahead · overtaking clear',
      'Lkw voraus · Überholverbot': 'Truck ahead · no overtaking',
      'Gestrichelte Linie · Überholzone': 'Dashed line · overtaking zone',
      'Falsche Auffahrt · bitte wenden': 'Wrong on-ramp · please turn around',
      'Falsche Ausfahrt · bitte wenden': 'Wrong exit · please turn around',
      'Zurück auf die Fahrspur': 'Return to your lane',
      '🔌 Kabel wird angeschlossen…': '🔌 Connecting cable…',
      '⚡ Verbunden! Ladekurve startet…': '⚡ Connected! Charging curve starting…',
      '🎉 Sauber eingeparkt! „Super Fahrt!“': '🎉 Cleanly parked! “Great drive!”'
    },

    patterns: [
      // Index changelog aria-label
      [/^Changelog zu e-Roadtrip v([\d.]+) öffnen$/, 'Open e-Roadtrip v$1 changelog'],

      // Level select options & unlocked status & results kicker
      [
        /^(Level \d+: .+?)(\s*🔒)?$/,
        (_, title, lock) => `${LEVEL_TITLE_EN[title] || title}${lock ? ' 🔒' : ''}`
      ],
      [
        /^(Level \d+: .+?) (abgeschlossen!|abgebrochen)$/,
        (_, title, status) =>
          `${LEVEL_TITLE_EN[title] || title} ${status === 'abgebrochen' ? 'aborted' : 'completed!'}`
      ],
      [/^Spielbar nach Abschluss von Level (\d+)\.$/, 'Playable after completing Level $1.'],
      [/^Spielbar nach Level (\d+)$/, 'Playable after Level $1'],
      [/^🔒 Erst Level (\d+) meistern$/, '🔒 Complete Level $1 first'],
      [/^Freigeschaltet ab Level (\d+)$/, 'Unlocked at Level $1'],

      // Dealer specs & trade-in & buttons
      [/^DC bis (\d+) kW · AC (\d+) kW$/, 'DC up to $1 kW · AC $2 kW'],
      [/^Gutschrift für (.+)$/, 'Trade-in credit for $1'],
      [/^Inzahlungnahme · (.+)$/, 'Trade-in · $1'],
      [/^Gekauft in Level (\d+)$/, 'Purchased in Level $1'],
      [/^Für ([\d.,]+) km$/, 'For $1 km'],
      [/^Eintauschen und (.+) kaufen$/, 'Trade in & buy $1'],
      [/^(.+) kaufen$/, 'Buy $1'],
      [/^3D-Ansicht: (.+)$/, '3D View: $1'],
      [
        /^(Startsaldo|Kauf|Inzahlungnahme|Fahrtprämie)(?: · (.+))?$/,
        (_, kind, car) => `${BUDGET_KIND_EN[kind] || kind}${car ? ` · ${car}` : ''}`
      ],
      [/^(.+) · Restwert$/, '$1 · Trade-in Value'],

      // Planner: map filter, routes, advice, comparison, stops, leg cards, forecast
      [
        /^(.+) \((Abo aktiv|kein Abo)\)$/,
        (_, net, st) => `${NETWORK_EN[net] || net} (${st === 'Abo aktiv' ? 'pass active' : 'no pass'})`
      ],
      [
        /^Aktiv: (.+)$/,
        (_, route) => `Active: ${trRouteShort(route)}`
      ],
      [
        /^🚦 Stau: (Hoch|Mittel|Niedrig)$/,
        (_, risk) => `🚦 Traffic: ${TRAFFIC_EN[risk] || risk}`
      ],
      [
        /^⛰️ (Flachland|Hügelig|Bergig \/ Pässe) \(\+(\d+)m\)$/,
        (_, elev, m) => `⛰️ ${ELEVATION_EN[elev] || elev} (+${m}m)`
      ],
      [
        /^⚡ (Sehr dicht|Ausgewogen|Dünn \/ Anspruchsvoll) \((\d+)\)$/,
        (_, dens, n) => `⚡ ${DENSITY_EN[dens] || dens} (${n})`
      ],
      [
        /^(.+?) spart an deinen Stopps bei (.+?) ca\. ([\d.,]+) € inklusive Grundgebühr-Anteil\.$/,
        (_, sub, nets, eur) =>
          `${trSubName(sub)} saves approx. ${eur.replace(',', '.')} € at your ${nets.replace(/ und /g, ' and ').replace(/\bAC Dorf\b/g, 'Village AC').replace(/\bAC-Dorfladen\b/g, 'Village Shop AC')} stops including prorated fee.`
      ],
      [
        /^(.+?) ist (auf dem Hinweg )?gegenüber (.+?) (gleich lang|[\d.,]+ km (?:länger|kürzer)), führt (mit gleichem Anstieg|[\d.,]+ Höhenmeter (?:mehr|weniger) bergauf) und braucht bei vorgeschlagenem Tempo etwa (gleich viel Energie|[\d.,]+ kWh (?:mehr|weniger))\.$/,
        (_, alt, outOnly, cur, dist, asc, en) => {
          const d = dist
            .replace(/^gleich lang$/, 'the same distance')
            .replace(/^([\d.,]+) km länger$/, '$1 km longer')
            .replace(/^([\d.,]+) km kürzer$/, '$1 km shorter');
          const a = asc
            .replace(/^mit gleichem Anstieg$/, 'has the same elevation gain')
            .replace(/^([\d.,]+) Höhenmeter mehr bergauf$/, 'climbs $1 m more')
            .replace(/^([\d.,]+) Höhenmeter weniger bergauf$/, 'climbs $1 m less');
          const e = en
            .replace(/^gleich viel Energie$/, 'the same energy')
            .replace(/^([\d.,]+) kWh mehr$/, '$1 kWh more')
            .replace(/^([\d.,]+) kWh weniger$/, '$1 kWh less');
          return `Compared to ${trRouteShort(cur)}${outOnly ? ' outbound' : ''}, ${trRouteShort(alt)} is ${d}, ${a}, and uses about ${e} at suggested speeds.`;
        }
      ],
      [
        /^([\d.]+) €\/Mt · Trip-Anteil ([\d.]+) €$/,
        '$1 €/mo · Trip share $2 €'
      ],
      [
        /^(➡️ Hinweg|⬅️ Rückweg) · (.+)$/,
        (_, dir, route) => `${dir === '➡️ Hinweg' ? '➡️ Outbound' : '⬅️ Return'} · ${trRouteShort(route)}`
      ],
      [
        /^(Vorschlag · )?(\d+) geplante[r]? Ladestopp(s)? insgesamt$/,
        (_, sug, n) => `${sug ? 'Suggested · ' : ''}${n} planned charging ${n === '1' ? 'stop' : 'stops'} total`
      ],
      [
        /^Etappe (\d+): (.+)$/,
        (_, n, label) => `Leg ${n}: ${trPlace(label)}`
      ],
      [
        /^(.+?) · (\d+) km · ⛰️ \+(\d+)\/−(\d+) m · 🚦 Stau (\d+) % · (klar|Regen|Sturm|Schnee|Nebel)(?: · Maut ([\d.]+) €)?$/,
        (_, hwy, km, up, dn, jam, weather, toll) =>
          `${trPlace(hwy)} · ${km} km · ⛰️ +${up}/−${dn} m · 🚦 Traffic ${jam}% · ${WEATHER_EN[weather] || weather}${toll ? ` · Toll ${toll} €` : ''}`
      ],
      [
        /^\(max\. (\d+)\) · Ø (\d+) km\/h im Verkehr \(([\d.]+ kWh\/100km)\)$/,
        '(max $1) · Avg $2 km/h in traffic ($3)'
      ],
      [
        /^🌧️ Frankreich: (\d+) km\/h, bei Regen (\d+) km\/h\.( Auf dieser Etappe gilt das Regenlimit\.)?$/,
        (_, dry, wet, active) =>
          `🌧️ France: ${dry} km/h, ${wet} km/h in rain.${active ? ' Rain limit applies on this leg.' : ''}`
      ],
      [
        /^🏨 Abends Übernachtung\. Hotel mit AC, Spa und Frühstücksbuffet: (\d+) €\. (.+) Die Hauptprognose rechnet mit der Hotelnacht und der Akkuladung bei Ankunft, wie im Budgethotel ohne AC\. Schlafen im Auto kostet 2 % Akku und birgt ein Einbruchrisiko von 10 %\.$/,
        (_, price, mid) => {
          const m = mid
            .replace(
              /^Akku ([^→]+) → ([^(]+) \((\d+) Min\. Ladezeit\)\. Am Reiseziel: ([^.]+)\.( Die Reichweite reicht auch mit Hotel-AC nicht bis ans Ziel\.)?$/,
              (_, a, d, min, fin, unreach) =>
                `Battery ${a.trim()} → ${d.trim()} (${min} min charging). At destination: ${fin}.${unreach ? ' Range is still insufficient for the destination even with hotel AC.' : ''}`
            )
            .replace(
              /^Das Hotel ist mit dem aktuellen Ladeplan nicht erreichbar\.$/,
              'The hotel is not reachable with the current charging plan.'
            );
          return `🏨 Overnight stay. Hotel with AC, spa, and breakfast buffet: ${price} €. ${m} Main forecast assumes the hotel night with arrival SoC (same as budget hotel without AC). Sleeping in the car costs 2% battery and carries a 10% break-in risk.`;
        }
      ],
      [/^\(~(\d+) Min · ([\d.]+) €\)$/, '(~$1 min · $2 €)'],
      [/^\((\d+) Min · ([\d.]+) €\) · bei Belegung:$/, '($1 min · $2 €) · if occupied:'],
      [/^Ladepunkte \((\d+)\)$/, 'Chargers ($1)'],
      [
        /^\[(.+?)\] (.+)$/,
        (_, net, name) => `[${NETWORK_EN[net] || net}] ${trPlace(name)}`
      ],
      [/^(\d+) kW · (\d+) Stalls$/, '$1 kW · $2 stalls'],
      [
        /^\(([^)]+)\)$/,
        (m, inner) => (SUB_NAME_EN[inner] ? `(${SUB_NAME_EN[inner]})` : m)
      ],
      [
        /^· Auslastung (\d+)%(.*)$/,
        (_, occ, rest) =>
          `· Occupancy ${occ}%${rest
            .replace(/· 🚐 Durchfahrt/g, '· 🚐 Pull-through')
            .replace(/· AC langsam/g, '· Slow AC')}`
      ],
      [
        /^Optional beim Messebesuch\. Bis zu (\d+) Min AC-Laden innerhalb des Besuchs\.$/,
        'Optional during trade fair visit. Up to $1 min of AC charging while attending.'
      ],
      [/^Zeit \(Ziel (\d+h \d+m)\)$/, 'Time (Target $1)'],
      [/^Abfahrt (\d+:\d+) · Ankunft ca\. (\d+:\d+)$/, 'Depart $1 · Arrive ~ $2'],
      [/^Abfahrt (\d+:\d+)$/, 'Depart $1'],
      [/^Maut ([\d.]+) €$/, 'Tolls $1 €'],
      [/^Gesamt ([\d.]+) €$/, 'Total $1 €'],
      [/^Ankunft: (.+)$/, (_, name) => `Arrive: ${trPlace(name)}`],
      [/^· Min\. SoC ([^·]+) · Schnitt ([\d.]+ kWh\/100km)$/, '· Min SoC $1 · Avg $2'],
      [/^Ziel ([\u2212-]?\d+ %)$/, 'Destination $1'],
      [/^Ohne Messe-AC: ([\u2212-]?\d+ %) am Ziel\.$/, 'Without fair AC: $1 at destination.'],
      [
        /^Schaffst du so nicht – vor (.+) ist der Akku leer\.$/,
        (_, tgt) => `Won't make it — battery runs empty before ${trPlace(tgt)}.`
      ],
      [
        /^Schaffst du so nicht – dir fehlen ca\. (\d+) kWh vor (.+)\.$/,
        (_, kwh, tgt) => `Won't make it — you're short by about ${kwh} kWh before ${trPlace(tgt)}.`
      ],
      [
        /^Sehr knappe Restreichweite am Ziel \((\d+) %\)!$/,
        'Very tight remaining range at destination ($1%)!'
      ],
      [
        /^Hohes Blitzer-Risiko auf Etappe (\d+) \(Ø (\d+) km\/h bei Schild (\d+)\)!$/,
        'High speed-camera risk on Leg $1 (avg $2 km/h in a $3 zone)!'
      ],
      [
        /^Geplante Reisezeit \((\d+) Min\) überschreitet das Ziel \((\d+) Min\)\.$/,
        'Planned trip duration ($1 min) exceeds target ($2 min).'
      ],

      // Highway cockpit, speed signs, nav, stop skip card, driving HUD
      [/^Tempolimit (\d+) km\/h$/, 'Speed limit $1 km/h'],
      [/^Ziel (\d+) km\/h$/, 'Target $1 km/h'],
      [/^Ankunft mit ([\u2212-]?\d+%)$/, 'Arrive with $1'],
      [/^Regenlimit (\d+)$/, 'Rain limit $1'],
      [/^Tunnel voraus · (\d+) km\/h · Licht an$/, 'Tunnel ahead · $1 km/h · Lights on'],
      [
        /^(Segeln|Normal|B-Modus) · \+([\d.]+) kWh$/,
        (_, mode, kwh) => `${mode === 'Segeln' ? 'Coast' : mode === 'B-Modus' ? 'B-Mode' : 'Normal'} · +${kwh} kWh`
      ],
      [
        /^Maut bisher ([\d.]+) € · Etappe ([\d.]+) €$/,
        'Tolls so far $1 € · This leg $2 €'
      ],
      [/^Pausen bisher ([\d.]+) €$/, 'Break expenses so far $1 €'],
      [
        /^(.+?) · (\d+) km · ca\. (\d+) Min$/,
        (_, dest, km, min) => `${trPlace(dest)} · ${km} km · ~${min} min`
      ],
      [
        /^Nächster Halt: (.+?), Ankunft mit ([\u2212-]?\d+%), (\d+) Kilometer, (\d+:\d+) Uhr$/,
        (_, stop, soc, km, clk) => `Next stop: ${trPlace(stop)}, arrive with ${soc}, ${km} kilometers, ${clk}`
      ],
      [
        /^Ist-Tempo (\d+) km\/h\. (Tempolimit \d+ km\/h|Unbeschränkt)\. Zieltempo einstellen$/,
        (_, spd, sign) =>
          `Current speed ${spd} km/h. ${sign === 'Unbeschränkt' ? 'Unrestricted' : sign.replace('Tempolimit', 'Speed limit')}. Adjust target speed`
      ],
      [/^Zeitraffer (\d+×)\. Zeitraffer wechseln$/, 'Time scale $1. Switch time scale'],
      [
        /^Akku ([^.]+)\. Aktuelle Uhrzeit (\d+:\d+) Uhr\. Nächster Halt: (.+?), Ankunft mit ([\u2212-]?\d+%), (\d+) Kilometer, (\d+:\d+) Uhr\. Ist-Tempo (\d+) km\/h\. (Tempolimit \d+ km\/h|Unbeschränkt)\. Zeitraffer (\d+×)\.(.*)$/,
        (_, soc, clk, stop, arr, km, arrClk, spd, sign, scale, needs) =>
          `Battery ${soc}. Current time ${clk}. Next stop: ${trPlace(stop)}, arrive with ${arr}, ${km} km, ${arrClk}. Speed ${spd} km/h. ${sign === 'Unbeschränkt' ? 'Unrestricted' : sign.replace('Tempolimit', 'Speed limit')}. Time scale ${scale}.${needs}`
      ],
      [/^Ausgelassen · (.+)$/, (_, st) => `Skipped · ${trPlace(st)}`],
      [/^Ladestopp (.+) in (\d+) km$/, (_, st, km) => `Charging stop ${trPlace(st)} in ${km} km`],
      [
        /^Ohne Laden: Ankunft (.+) ≈ ([\u2212-]?[\d,]+ %)$/,
        (_, tgt, soc) => `Without charging: arrive ${trPlace(tgt)} ≈ ${soc.replace(',', '.')}`
      ],
      [
        /^Reicht nicht – nur noch ≈ ([\u2212-]?[\d,]+ %) bei (.+)$/,
        (_, soc, tgt) => `Not enough — only ≈ ${soc.replace(',', '.')} at ${trPlace(tgt)}`
      ],
      [/^Schäden am Fahrzeug −(\d+)$/, 'Vehicle damage −$1 pts'],

      // Charging dialog dynamic strings
      [/^Ladeziel auf (\d+ %) erhöhen$/, 'Raise charge target to $1'],
      [/^Akku (\d+ %) · Ladeziel (\d+ %)$/, 'Battery $1 · Charge target $2'],
      [
        /^\((.+?)\), (\d+) kW, ([\d,]+) €\/kWh\. Bis (\d+ %) dauert das ca\. (\d+) Min und kostet ca\. ([\d,]+) €\. Essen und Toilette laufen parallel zum Laden\.$/,
        (_, net, kw, price, tgt, min, cost) =>
          `(${NETWORK_EN[net] || net}), ${kw} kW, ${price.replace(',', '.')} €/kWh. Reaching ${tgt} takes approx. ${min} min and costs approx. ${cost.replace(',', '.')} €. Food and restroom breaks run in parallel with charging.`
      ],
      [
        /^\((.+?)\), (\d+) kW, ([\d,]+) €\/kWh\. Der Akku hat (\d+ %)\. Das Ladeziel ist bereits erreicht\.$/,
        (_, net, kw, price, soc) =>
          `(${NETWORK_EN[net] || net}), ${kw} kW, ${price.replace(',', '.')} €/kWh. Battery is at ${soc}. Your charge target is already reached.`
      ],
      [
        /^(?:Geladen ([\d,]+) kWh · )?Vor Ort (\d+) Min · Bisher ([\d,]+) € · (.+)$/,
        (_, kwh, min, cost, sub) =>
          `${kwh ? `Charged ${kwh.replace(',', '.')} kWh · ` : ''}On site ${min} min · Spent ${cost.replace(',', '.')} € · ${trSubName(sub)}`
      ],
      [
        /^Ankunft am Ziel (.+) \((\d+) km\): ([\u2212-]?\d+ %)$/,
        (_, dest, km, soc) => `Arrive at destination ${trPlace(dest)} (${km} km): ${soc}`
      ],
      [
        /^Ankunft (.+) \((\d+) km\): ([\u2212-]?\d+ %)$/,
        (_, stop, km, soc) => `Arrive at ${trPlace(stop)} (${km} km): ${soc}`
      ],
      [
        /^Ankunft am Ziel (.+): ([\u2212-]?\d+ %)$/,
        (_, dest, soc) => `Arrive at destination ${trPlace(dest)}: ${soc}`
      ],
      [
        /^(.+?) \((\d+) Min\)\. Toilettendrang (\d+) → (\d+) %, Hunger (\d+) → (\d+) %, Stress (\d+) → (\d+) %\.$/,
        (_, lbl, min, b1, b2, h1, h2, s1, s2) =>
          `${BREAK_LABEL_EN[lbl] || lbl} (${min} min). Bladder ${b1} → ${b2}%, Hunger ${h1} → ${h2}%, Stress ${s1} → ${s2}%.`
      ],

      // Dynamic Events: speed trap, section control, tailgate, winter queue, alpine, overnight, messe, wife
      [
        /^Vor dir steht ein Radar automatique\. Du fährst (\d+) km\/h, erlaubt sind (\d+) km\/h\.$/,
        'There is a Radar automatique speed camera ahead. You are doing $1 km/h in a $2 km/h zone.'
      ],
      [
        /^Du siehst vor dir ein Radargerät\. Du fährst (\d+) km\/h, erlaubt sind (\d+) km\/h\.$/,
        'You spot a speed camera ahead. You are doing $1 km/h in a $2 km/h zone.'
      ],
      [
        /^Sofort vom Strom und sanft auf (\d+) km\/h rekuperieren$/,
        'Lift off immediately and smoothly regen down to $1 km/h'
      ],
      [/^65 % Risiko auf (\d+) € · 0 Min$/, '65% risk of a $1 € fine · 0 min'],
      [
        /^Dein Schnitt im Tunnel lag (knapp über \d+|bei [\d,]+) km\/h\. Erlaubt sind (\d+) km\/h\.$/,
        (_, avg, lim) =>
          `Your average speed in the tunnel was ${avg.replace(/^knapp über /, 'just over ').replace(/^bei /, '').replace(',', '.')} km/h. The limit is ${lim} km/h.`
      ],
      [/^Bußgeld: (\d+) €$/, 'Fine: $1 €'],
      [
        /^Die Abschnittskontrolle hat eine Überschreitung gemessen\. Das Bußgeld beträgt (\d+) €\.$/,
        'Average speed control recorded a speeding violation. The fine is $1 €.'
      ],
      [
        /^Du hast dem Vordermann aus kurzer Distanz Lichthupe gegeben\. Kontrolle: (.+)\.$/,
        (_, where) =>
          `You flashed your high beams from close range at the car ahead. Enforcement: ${trWhere(where)}.`
      ],
      [/^\+(\d+) € · \+8 Min · \+10 Stress$/, '+$1 € · +8 min · +10 Stress'],
      [
        /^Kontrolle \((.+)\): (\d+) € wegen zu geringem Abstand\.$/,
        (_, where, amt) => `Enforcement (${trWhere(where)}): ${amt} € fine for tailgating.`
      ],
      [/^Übernachtung in (.+)$/, (_, place) => `Overnight Stay in ${trPlace(place)}`],
      [
        /^Ihr macht in (.+) über Nacht Halt\. Wo wollt ihr schlafen\? Im guten Hotel kann das Auto laden, während ihr euch im Spa und am Frühstücksbuffet erholt\.$/,
        (_, place) =>
          `You are stopping overnight in ${trPlace(place)}. Where do you want to stay? At the upscale hotel, the car can charge while you unwind at the spa and breakfast buffet.`
      ],
      [
        /^289 € · 16 Stunden · AC bis 11 kW inklusive · Spa und Frühstücksbuffet · Akku morgens (\d+) %$/,
        '289 € · 16 hours · AC up to 11 kW included · Spa and breakfast buffet · Morning battery $1%'
      ],
      [/^Warteschlange · (.+)$/, (_, st) => `Charging Queue · ${trPlace(st)}`],
      [
        /^(\d+) Autos warten vor euch\. (Laut Prognose ist das nächste Ziel erreichbar\.|Für die Weiterfahrt ohne Ladestopp reicht die Akku-Reserve laut Prognose nicht\.)$/,
        (_, n, tail) =>
          `${n} ${n === '1' ? 'car is' : 'cars are'} waiting ahead of you. ${
            tail.startsWith('Laut')
              ? 'According to the forecast, the next stop is still reachable.'
              : 'According to the forecast, your battery reserve is not enough to skip this stop.'
          }`
      ],
      [/^\+(\d+) Min bis zur Einfahrt$/, '+$1 min until bay opens'],
      [/^Nach (\d+) Minuten seid ihr dran\.$/, 'After $1 minutes, it is your turn.'],
      [/^Ihr fahrt stattdessen zu „(.+)“\.$/, (_, st) => `You head to “${trPlace(st)}” instead.`],
      [/^\+(\d+) Min · (−?\d+) % Akku · warmer Innenraum$/, '+$1 min · $2% battery · warm cabin'],
      [
        /^Sofort los · Mehrverbrauch auf den ersten (\d+) km · Kind friert$/,
        'Leave immediately · higher consumption for the first $1 km · child gets cold'
      ],
      [
        /^12 km mit höchstens (\d+) km\/h · weniger Verbrauch und Stress$/,
        '12 km at max $1 km/h · lower consumption and stress'
      ],
      [/^Kettenpflicht · (.+)$/, 'Snow Chains Required · $1'],
      [/^Haltebucht · \+(\d+) Min$/, 'Lay-by · +$1 min'],
      [/^\+(\d+) Min · Mehr Halt in den Kehren$/, '+$1 min · Better grip in hairpins'],
      [/^(\d+) € Bußgeld · \+(\d+) Min · \+(\d+) Stress$/, '$1 € fine · +$2 min · +$3 Stress'],
      [/^Die Kontrolle kostet (\d+) € und (\d+) Min\.$/, 'The inspection costs $1 € and $2 min.'],
      [/^\+(\d+) Min · \+(\d+) Stress$/, '+$1 min · +$2 Stress'],
      [/^Nach (\d+) Min sind die Bremsen wieder einsatzbereit\.$/, 'After $1 min, the brakes are ready again.'],
      [
        /^(\d+) Min Ladezeit, 6 Ladepunkte mit je 22 kW, 50 % Chance auf einen freien Platz\.$/,
        '$1 min charging time, 6 bays at 22 kW each, 50% chance of a free spot.'
      ],
      [
        /^Vier Stunden Messe\. Toilette automatisch\. (Essen in der Halle: −50 €, Hunger deutlich runter\.|Ohne Essen\.) (.+?) (Halle 12:.+|Am Stand.+|Jemand hat.+|In der Mittagsschlange.+|Der Vortrag.+|Du hast denselben.+|Halle 27.+|Ein Startup.+|Am Ausgang.+|Die Partnerin.+)$/,
        (_, food, chg, rep) => {
          const foodEn =
            food === 'Ohne Essen.' ? 'No meal.' : 'Lunch in the hall: −50 €, hunger drops sharply.';
          const chgEn = chg
            .replace(/^AC am Parkplatz ausgelassen\.$/, 'Skipped parking-lot AC charging.')
            .replace(/^Alle 6 AC-Punkte waren belegt\. Geladen wurde nicht\.$/, 'All 6 AC bays were occupied. No charging.')
            .replace(
              /^Einer von 6 AC-Punkten war frei: \+([\d.]+) kWh auf (\d+) % für ([\d.]+) € \(Onboard-Lader (\d+) kW\)\.$/,
              'One of 6 AC bays was free: +$1 kWh to $2% for $3 € (onboard charger $4 kW).'
            );
          return `Four hours at the trade fair. Restroom included. ${foodEn} ${chgEn} ${MESSE_REPORTS_EN[rep] || rep}`;
        }
      ],

      // Event modal composed outcomes (hotel AC, fine risk, inserted stop)
      [
        /^Suite, Spa und Frühstücksbuffet\. Frau und Kinder sind satt und erholt\. Der Preis ist gesalzen\. Hotel-AC (\d+) → (\d+) % in (\d+) Min\.$/,
        'Suite, spa, and breakfast buffet. Your wife and kids are fed and rested. The bill stings, though. Hotel AC $1 → $2% in $3 min.'
      ],
      [
        /^Suite, Spa und Frühstücksbuffet\. Frau und Kinder sind satt und erholt\. Der Preis ist gesalzen\. Akku morgens unverändert bei (\d+) %\.$/,
        'Suite, spa, and breakfast buffet. Your wife and kids are fed and rested. The bill stings, though. Morning battery unchanged at $1%.'
      ],
      [
        /^(Der Ladestopp ist eingeplant\. Dort könnt ihr in der Ladepause aufs WC\.|Du fährst zügig weiter zum Ausweich-Standort\.) Zwischenstopp „(.+)“ auf Etappe (\d+) eingeplant\.$/,
        (_, lead, st, leg) =>
          `${
            lead.startsWith('Der Ladestopp')
              ? 'The charging stop is scheduled. Everyone can use the restroom while charging.'
              : 'You head briskly toward the backup charging hub.'
          } Added stop “${trPlace(st)}” on Leg ${leg}.`
      ],
      [
        /^Zwischenstopp „(.+)“ auf Etappe (\d+) eingeplant\.$/,
        (_, st, leg) => `Added stop “${trPlace(st)}” on Leg ${leg}.`
      ],
      [
        /^(.+?) ⚠️ Pech gehabt: (.+?) \(\+(\d+) € Bußgeld\)!$/,
        (_, base, lbl, amt) => {
          const baseTr = window.ArcadeI18n.tr(base);
          return `${baseTr} ⚠️ Bad luck: ${trFineLabel(lbl)} (+${amt} € fine)!`;
        }
      ],
      [
        /^(.+?) ⚠️ (.+?): −(\d+) €, \+(\d+) Min, \+(\d+) Stress\.$/,
        (_, base, lbl, amt, min, stress) => {
          const baseTr = window.ArcadeI18n.tr(base);
          return `${baseTr} ⚠️ ${trFineLabel(lbl)}: −${amt} €, +${min} min, +${stress} Stress.`;
        }
      ],

      // Wife modal dynamic lines
      [
        /^Aktuell: (\d+ %) SoC · Ankunft (.+):$/,
        (_, soc, stop) => `Current: ${soc} SoC · Arrive ${trPlace(stop)}:`
      ],
      [
        /^⚡ \+(\d+) Min Zwischenstopp: (.+)$/,
        (_, min, st) => `⚡ +${min} min quick stop: ${trPlace(st)}`
      ],
      [
        /^✅ Zieltempo auf (\d+) km\/h Eco-Modus gesenkt!$/,
        '✅ Target speed lowered to $1 km/h Eco mode!'
      ],
      [
        /^✅ Zwischenstopp „(.+)“ auf Etappe (\d+) eingeplant\.$/,
        (_, st, leg) => `✅ Added stop “${trPlace(st)}” on Leg ${leg}.`
      ],
      [
        /^Zieltempo auf (\d+) km\/h Eco-Modus gesenkt!$/,
        'Target speed lowered to $1 km/h Eco mode!'
      ],

      // Police & collision modal dynamic strings
      [
        /^(\d+) € · \+(\d+) Min · \+(\d+) Stress · \+(\d+) Punkte$/,
        '$1 € · +$2 min · +$3 Stress · +$4 pts'
      ],
      [
        /^(.+) · (\d+) € · \+(\d+) Min$/,
        (_, res, eur, min) => `${POLICE_RESULT_EN[res] || res} · ${eur} € · +${min} min`
      ],
      [
        /^Polizei · (.+)$/,
        (_, title) => `Police · ${POLICE_TITLE_EN[title] || title}`
      ],
      [
        /^(.+?) Wähle deine Reaktion mit klarem Risiko\/Nutzen-Verhältnis:$/,
        (_, reason) => `${COLLISION_REASON_EN[reason] || reason} Choose how to respond:`
      ],
      [
        /^Sicher · \+10 Min Zeit · (\d+) € Schaden · \+5 Stress · \+6 Entscheidungs-Punkte$/,
        'Safe · +10 min · $1 € damage · +5 Stress · +6 Decision pts'
      ],
      [
        /^(.+) ruhig & vorbildlich geklärt \((\d+) €, \+10 Min\)\.$/,
        (_, lbl, dmg) => `${COLLISION_LABEL_EN[lbl] || lbl} settled calmly & cleanly (${dmg} €, +10 min).`
      ],
      [
        /^Unverschuldeter Kontakt \((.+)\) – 0 € Schaden\.$/,
        (_, reason) => `No-fault contact (${COLLISION_REASON_EN[reason] || reason}) — 0 € damage.`
      ],

      // Live map peek dynamic lines (main.ts)
      [
        /^🎯 Prognose nächstes Ziel \((.+), (\d+) km\):$/,
        (_, stop, km) => `🎯 Next Stop Forecast (${trPlace(stop)}, ${km} km):`
      ],
      [/^(\d+ %) SoC am Ziel\.$/, '$1 SoC at destination.'],

      // Incident log & results screen dynamic lines (ResultsUI.ts, main.ts)
      [/^\(Ziel (\d+h \d+m)\) · 💶 Kosten:$/, '(Target $1) · 💶 Cost:'],
      [
        /^Laden ([\d.]+) € · Abos ([\d.]+) € · Maut ([\d.]+) € · Pausen ([\d.]+) € · Sonstige Kosten ([\d.]+) €$/,
        'Charging $1 € · Passes $2 € · Tolls $3 € · Breaks $4 € · Other $5 €'
      ],
      [
        /^🏨 Schlafpause: (.+) · Unterkunft ([\d.,]+) €$/,
        (_, note, cost) => `🏨 Overnight: ${trOvernightNote(note)} · Lodging ${cost.replace(',', '.')} €`
      ],
      [
        /^(Zeit-Performance|Gesamtkosten|Beifahrer-Stress & Peaks|Effizienz & Ladekurve|Dynamische Entscheidungen & Parken) \((\d+)%\)$/,
        (_, lbl, pct) => `${BAR_LABEL_EN[lbl] || lbl} (${pct}%)`
      ],
      [/^🌍 Globale Bestenliste · Level (\d+)$/, '🌍 Global Leaderboard · Level $1'],
      [/^Dein Platz: #(\d+) von (\d+)$/, 'Your rank: #$1 of $2'],
      [/^Laden: (.+)$/, (_, st) => `Charging: ${trPlace(st)}`],
      [
        /^\+([\d.]+) kWh \((\d+)% → (\d+)%\) in (\d+) Min · ([\d.]+) €(?: · Pausen: (.+))?$/,
        (_, kwh, s1, s2, min, cost, brk) =>
          `+${kwh} kWh (${s1}% → ${s2}%) in ${min} min · ${cost} €${brk ? ` · Breaks: ${trBreaksList(brk)}` : ''}`
      ],
      [
        /^\+(\d+) Min · −(\d+) % SoC · Harndrang 0 % · Stress (−?\d+) %$/,
        '+$1 min · −$2% SoC · Bladder 0% · Stress $3%'
      ],
      [/^Ladestopp wieder eingeplant: (.+)$/, (_, st) => `Charging stop restored: ${trPlace(st)}`],
      [/^Ladestopp ausgelassen: (.+)$/, (_, st) => `Charging stop skipped: ${trPlace(st)}`],
      [/^Prognose ≈ (\d+) % am nächsten Ziel$/, 'Forecast ≈ $1% at next stop'],
      [
        /^(.+)… → Stress jetzt (\d+)%$/,
        (_, snippet, pct) => `${snippet}… → Stress now ${pct}%`
      ],
      [
        /^(\d+) Pkt · (.+?) · (\d+h \d+m) · (.+)$/,
        (_, pts, grade, dur, car) => `${pts} pts · ${GRADE_EN[grade] || grade} · ${dur} · ${car}`
      ],

      // City driving guidance, completion & pass logs
      [/^Zur (A\d+) · (.+)$/, (_, road, jct) => `To ${road} · ${trPlace(jct)}`],
      [/^Zur (.+)$/, (_, dest) => `To ${trPlace(dest)}`],
      [/^Weiter auf die (A\d+) · (.+)$/, (_, road, dir) => `Continue onto ${road} · ${trPlace(dir)}`],
      [/^Weiter auf der (A\d+) Richtung (.+)\.$/, (_, road, dir) => `Continue on ${road} toward ${trPlace(dir)}.`],
      [/^Nach einem Zwischenfall weiter Richtung (.+)\.$/, (_, dir) => `Continuing toward ${trPlace(dir)} after an incident.`],
      [/^(.+) erreicht · Gute Fahrt!$/, (_, road) => `${trPlace(road)} reached · Safe travels!`],
      [/^(.+) nach einem Zwischenfall erreicht\.$/, (_, place) => `Reached ${trPlace(place)} after an incident.`],
      [/^(.+) erreicht$/, (_, place) => `${trPlace(place)} reached`],
      [/^Aachen · Zuhause → (.+)$/, (_, dest) => `Aachen · Home → ${trPlace(dest)}`],
      [/^Köln · Zuhause → (.+)$/, (_, dest) => `Cologne · Home → ${trPlace(dest)}`],
      [/^München · Marienplatz → (.+)$/, (_, dest) => `Munich · Marienplatz → ${trPlace(dest)}`],
      [/^Hannover · (Messe-Süd|Messe-Nord) → E-Parkplatz$/, (_, ramp) => `Hanover · ${trPlace(ramp)} → EV Parking`],
      [/^(.+) → Strandhotel$/, (_, from) => `${trPlace(from)} → Beach Hotel`],
      [/^(Fernpass|Jaufenpass) · (Passhöhe|Passausgang)$/, (_, p, lm) => `${p} · ${lm === 'Passausgang' ? 'Pass Exit' : 'Pass Summit'}`],
      [
        /^(Zum Strandhotel · Palavas|Zum Messe E-Parkplatz|Zum Fährterminal|Zum Hotelparkplatz|Zum Passausgang|Zur Passhöhe|Zu einer freien Ladebucht|Ins Ziel einparken|Nach Hause · Pontviertel|Zur .+) · (\d+ k?m)$/,
        (_, lbl, dist) => `${window.ArcadeI18n.tr(lbl)} · ${dist}`
      ],

      // Phaser canvas dynamic strings (for ArcadeI18n.tr() hooks)
      [
        /^(.+?) · (Hoch|Mittel|Niedrig) Stau$/,
        (_, route, risk) => `${trRouteShort(route)} · ${TRAFFIC_EN[risk] || risk} traffic`
      ],
      [
        /^Etappe (\d+): (.+?) → (.+?) \((\d+) km\)$/,
        (_, n, from, to, km) => `Leg ${n}: ${trPlace(from)} → ${trPlace(to)} (${km} km)`
      ],
      [/^ohne Abo: ([\d.]+) €\/kWh$/, 'no pass: $1 €/kWh'],
      [
        /^Glatteis · sanft lenken und bremsen · (.+)$/,
        (_, hint) => `Black ice · steer and brake gently · ${window.ArcadeI18n.tr(hint)}`
      ],

      // Network list in route option cards (e.g. "Tesla Supercharger, EnBW, AC Dorf")
      [
        /^((?:Tesla Supercharger|EnBW|EWE Go|Electra\+|IONITY|AC Dorf|Fastned|TotalEnergies|AC-Dorfladen|Atlante|ENGIE Vianeo|Autobrennero|Neogy)(?:, (?:Tesla Supercharger|EnBW|EWE Go|Electra\+|IONITY|AC Dorf|Fastned|TotalEnergies|AC-Dorfladen|Atlante|ENGIE Vianeo|Autobrennero|Neogy))*)$/,
        m => trNetworkList(m)
      ],

      // City hints & station names with German tokens (fallback for standalone text nodes)
      [
        /^(.+?) ·$/,
        (m, hint) => {
          const translated = trPlace(hint);
          return translated !== hint ? `${translated} ·` : m;
        }
      ],
      [
        /^(?:AC-Lader Messeparkplatz Hannover|AC-Ladepunkt .+|AC-Dorfladen .+|EnBW Ladepark .+|Electra\+ Ladepark .+|Northumberland Dorflader .+|Lappland-Lader .+|Arktis-Hub .+|Schlafpause · .+|Fährterminal · .+|Ziel .+|Innsbruck · .+|.+ → .+)$/,
        m => trPlace(m)
      ]
    ]
  });
})();
