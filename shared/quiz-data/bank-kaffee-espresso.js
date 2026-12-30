// Unified quiz bank for "kaffee_espresso" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "kaffee_espresso",
      "q": "Welcher Brühdruck gilt bei klassischen Siebträgermaschinen als Standardwert am Kaffeepuck?",
      "a": [
        "Rund 9 Bar konstanter Druck",
        "Rund 3 Bar konstanter Druck",
        "Rund 15 Bar konstanter Druck",
        "Rund 20 Bar konstanter Druck"
      ],
      "correctIndex": 0,
      "explanation": "9 Bar sind seit Jahrzehnten der Standard für klassischen Espresso, auch wenn moderne Profile oft zwischen 6 und 9 Bar variieren.",
      "exp": "9 Bar sind seit Jahrzehnten der Standard für klassischen Espresso, auch wenn moderne Profile oft zwischen 6 und 9 Bar variieren."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was bezeichnet die sogenannte Brew Ratio (Brühverhältnis) beim Espressobezug?",
      "a": [
        "Das Verhältnis von Kesselvolumen zu Pumpenleistung",
        "Das Verhältnis von Kaffeemehlgewicht zu Getränkegewicht",
        "Das Verhältnis von Wassertemperatur zu Durchlaufzeit",
        "Das Verhältnis von Dampfdruck zu Milchtemperatur"
      ],
      "correctIndex": 1,
      "explanation": "Eine Brew Ratio von 1:2 bedeutet beispielsweise, dass aus 18 Gramm Kaffeemehl genau 36 Gramm fertiger Espresso in der Tasse entstehen.",
      "exp": "Eine Brew Ratio von 1:2 bedeutet beispielsweise, dass aus 18 Gramm Kaffeemehl genau 36 Gramm fertiger Espresso in der Tasse entstehen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "In welchem Bereich liegt typischerweise die Brew Ratio eines klassischen Ristretto?",
      "a": [
        "Zwischen 1:2,5 und 1:3,0",
        "Zwischen 1:3,5 und 1:4,5",
        "Zwischen 1:1,0 und 1:1,5",
        "Zwischen 1:5,0 und 1:6,0"
      ],
      "correctIndex": 2,
      "explanation": "Ein Ristretto nutzt weniger Wasser pro Gramm Kaffeemehl als ein Normale, wodurch er sirupartiger, intensiver und oft süßer schmeckt.",
      "exp": "Ein Ristretto nutzt weniger Wasser pro Gramm Kaffeemehl als ein Normale, wodurch er sirupartiger, intensiver und oft süßer schmeckt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Brew Ratio dient in modernen Cafés als typischer Ausgangspunkt für einen Espresso Normale?",
      "a": [
        "Etwa 1:0,5 als sehr kurzer Bezug",
        "Etwa 1:4,0 als stark verlängerter Bezug",
        "Etwa 1:6,0 als extrem milder Bezug",
        "Etwa 1:2,0 als ausgewogener Standard"
      ],
      "correctIndex": 3,
      "explanation": "Das Verhältnis 1:2 (z. B. 18 g trocken auf 36 g flüssig) liefert eine verlässliche Basis zum Einstellen neuer Bohnen am Siebträger.",
      "exp": "Das Verhältnis 1:2 (z. B. 18 g trocken auf 36 g flüssig) liefert eine verlässliche Basis zum Einstellen neuer Bohnen am Siebträger."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wodurch unterscheidet sich ein Lungo beim Bezug direkt aus dem Siebträger von einem Americano?",
      "a": [
        "Mehr Wasser läuft direkt durch das Kaffeemehl",
        "Kaltes Wasser wird vor dem Tampen beigemischt",
        "Der Bezug erfolgt ohne Druck über einen Filter",
        "Dampf wird direkt in die fertige Tasse geleitet"
      ],
      "correctIndex": 0,
      "explanation": "Beim Lungo wird das Brühverhältnis auf etwa 1:3 oder mehr gestreckt, während beim Americano ein fertiger Espresso mit heißem Wasser verdünnt wird.",
      "exp": "Beim Lungo wird das Brühverhältnis auf etwa 1:3 oder mehr gestreckt, während beim Americano ein fertiger Espresso mit heißem Wasser verdünnt wird."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Parameter kennzeichnen den wissenschaftlich entwickelten „Turbo Shot“?",
      "a": [
        "Extrem feiner Mahlgrad, 12 Bar und 60 Sekunden",
        "Gröberer Mahlgrad, rund 6 Bar und 15 Sekunden",
        "Doppelte Kaffeemenge, 2 Bar und 90 Sekunden",
        "Kaltes Brühwasser, 9 Bar und 45 Sekunden"
      ],
      "correctIndex": 1,
      "explanation": "Der Turbo Shot vermeidet Verstopfungen durch Feinstpartikel, erzielt hohe, gleichmäßige Extraktionen und reduziert geschmackliche Schwankungen.",
      "exp": "Der Turbo Shot vermeidet Verstopfungen durch Feinstpartikel, erzielt hohe, gleichmäßige Extraktionen und reduziert geschmackliche Schwankungen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Durchlaufzeit gilt als klassischer Richtwert für einen doppelten Espresso im Verhältnis 1:2?",
      "a": [
        "Zwischen 5 und 10 Sekunden",
        "Zwischen 10 und 14 Sekunden",
        "Zwischen 25 und 30 Sekunden",
        "Zwischen 55 und 70 Sekunden"
      ],
      "correctIndex": 2,
      "explanation": "25 bis 30 Sekunden ab Pumpenstart sind ein bewährter Startpunkt; entscheidend bleibt am Ende jedoch immer der Geschmack in der Tasse.",
      "exp": "25 bis 30 Sekunden ab Pumpenstart sind ein bewährter Startpunkt; entscheidend bleibt am Ende jedoch immer der Geschmack in der Tasse."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Woraus besteht die haselnussbraune Crema auf einem frisch bezogenen Espresso hauptsächlich?",
      "a": [
        "Aus karamellisiertem Zucker und feiner Milchstärke",
        "Aus gelöstem Kalk und verdampftem Kesselwasser",
        "Aus reinem Koffein und gerösteter Zellulose",
        "Aus emulgierten Kaffeeölen und feinen CO2-Bläschen"
      ],
      "correctIndex": 3,
      "explanation": "Unter hohem Druck gelöstes Kohlendioxid aus dem Kaffee perlt nach dem Verlassen des Siebs aus und bildet mit den Ölen einen dichten Schaum.",
      "exp": "Unter hohem Druck gelöstes Kohlendioxid aus dem Kaffee perlt nach dem Verlassen des Siebs aus und bildet mit den Ölen einen dichten Schaum."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum wiegen Baristas den Espresso heute lieber in Gramm statt ihn nach Millilitern abzulesen?",
      "a": [
        "Weil Crema das Volumen stark verfälschen kann",
        "Weil digitale Waagen die Temperatur korrigieren",
        "Weil Milliliter nur bei kaltem Wasser gelten",
        "Weil Porzellantassen keine Messskala zulassen"
      ],
      "correctIndex": 0,
      "explanation": "Frische Bohnen erzeugen sehr viel luftige Crema, die das Volumen aufbläht, obwohl kaum mehr Flüssigkeit extrahiert wurde; Gramm bleiben exakt.",
      "exp": "Frische Bohnen erzeugen sehr viel luftige Crema, die das Volumen aufbläht, obwohl kaum mehr Flüssigkeit extrahiert wurde; Gramm bleiben exakt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie hoch ist die typische Kaffeemenge (Dose) für einen modernen doppelten Espresso im 58-mm-Sieb?",
      "a": [
        "Meist zwischen 7 und 9 Gramm",
        "Meist zwischen 18 und 20 Gramm",
        "Meist zwischen 28 und 32 Gramm",
        "Meist zwischen 35 und 40 Gramm"
      ],
      "correctIndex": 1,
      "explanation": "Während klassische italienische Normen oft 14 Gramm für einen Doppio vorsahen, nutzen moderne Cafés meist 18 bis 20 Gramm in tieferen Sieben.",
      "exp": "Während klassische italienische Normen oft 14 Gramm für einen Doppio vorsahen, nutzen moderne Cafés meist 18 bis 20 Gramm in tieferen Sieben."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was misst der Wert TDS (Total Dissolved Solids) bei einer fertigen Tasse Espresso?",
      "a": [
        "Den Anteil an ungelöstem Kaffeesatz am Tassenboden",
        "Den Druckabfall zwischen Pumpe und Brühgruppe",
        "Den prozentualen Anteil gelöster Kaffeestoffe im Getränk",
        "Die durchschnittliche Korngröße des gemahlenen Kaffees"
      ],
      "correctIndex": 2,
      "explanation": "Der TDS-Wert beschreibt die Stärke des Getränks: Bei Espresso liegt er typischerweise zwischen 8 und 12 Prozent gelöster Feststoffe.",
      "exp": "Der TDS-Wert beschreibt die Stärke des Getränks: Bei Espresso liegt er typischerweise zwischen 8 und 12 Prozent gelöster Feststoffe."
    },
    {
      "cat": "kaffee_espresso",
      "q": "In welchem Prozentbereich liegt die klassische Zielzone für die Extraktionsausbeute (EY%) bei Espresso?",
      "a": [
        "Zwischen 5 und 9 Prozent",
        "Zwischen 10 und 14 Prozent",
        "Zwischen 30 und 36 Prozent",
        "Zwischen 18 und 22 Prozent"
      ],
      "correctIndex": 3,
      "explanation": "Die Extraction Yield zeigt, wie viel Prozent des trockenen Kaffeemehls gelöst wurden; zwischen 18 und 22 Prozent gelten als klassische Balance.",
      "exp": "Die Extraction Yield zeigt, wie viel Prozent des trockenen Kaffeemehls gelöst wurden; zwischen 18 und 22 Prozent gelten als klassische Balance."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welches Messgerät verwenden Baristas, um über die Lichtbrechung den TDS-Wert von Espresso zu bestimmen?",
      "a": [
        "Ein optisches Refraktometer",
        "Ein digitales Manometer",
        "Ein kapazitives Hygrometer",
        "Ein induktives Tachometer"
      ],
      "correctIndex": 0,
      "explanation": "Ein Refraktometer misst, wie stark ein Tropfen gefilterter Espresso Licht bricht, und berechnet daraus präzise den TDS-Anteil.",
      "exp": "Ein Refraktometer misst, wie stark ein Tropfen gefilterter Espresso Licht bricht, und berechnet daraus präzise den TDS-Anteil."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie schmeckt ein deutlich unterextrahierter Espresso typischerweise in der Tasse?",
      "a": [
        "Schwer, holzig, adstringierend und trocken",
        "Spitz sauer, dünn, salzig und ohne Süße",
        "Sirupartig süß, rund und schokoladig",
        "Rauchig, aschig und übermäßig bitter"
      ],
      "correctIndex": 1,
      "explanation": "Säuren lösen sich am schnellsten aus dem Kaffeemehl; bricht der Bezug zu früh ab, fehlen ausgleichende Zucker und milde Bitterstoffe.",
      "exp": "Säuren lösen sich am schnellsten aus dem Kaffeemehl; bricht der Bezug zu früh ab, fehlen ausgleichende Zucker und milde Bitterstoffe."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche sensorische Kombination weist klar auf eine Überextraktion beim Espresso hin?",
      "a": [
        "Fruchtige Säure mit kurzer, leichter Textur",
        "Salzige Noten mit ausgesprochen wässrigem Körper",
        "Harsche Bitterkeit und trockener, pelziger Abgang",
        "Ausgeprägte Süße mit seidiger, voller Crema"
      ],
      "correctIndex": 2,
      "explanation": "Werden zu viele schwer lösliche Verbindungen herausgewaschen, dominieren bittere und adstringierende Stoffe, die den Mund austrocknen.",
      "exp": "Werden zu viele schwer lösliche Verbindungen herausgewaschen, dominieren bittere und adstringierende Stoffe, die den Mund austrocknen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum kann ein einzelner Espresso gleichzeitig stechend sauer und unangenehm bitter schmecken?",
      "a": [
        "Weil die Espressotasse vor dem Bezug zu heiß war",
        "Weil zu wenig Frischwasser im Maschinentank war",
        "Weil die digitale Waage nicht richtig tariert war",
        "Weil Channeling teils über- und unterextrahiert"
      ],
      "correctIndex": 3,
      "explanation": "Bei ungleichmäßigem Wasserfluss werden manche Bereiche im Puck extrem ausgelaugt (bitter), während andere kaum benetzt werden (sauer).",
      "exp": "Bei ungleichmäßigem Wasserfluss werden manche Bereiche im Puck extrem ausgelaugt (bitter), während andere kaum benetzt werden (sauer)."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was passiert beim Dialing-in, wenn du die Mühle feiner stellst und alle anderen Parameter gleich lässt?",
      "a": [
        "Der Puckwiderstand steigt und der Bezug läuft langsamer",
        "Der Puckwiderstand sinkt und der Bezug läuft schneller",
        "Die Kesseltemperatur steigt automatisch um fünf Grad",
        "Das Brühverhältnis verdoppelt sich ohne Änderung der Zeit"
      ],
      "correctIndex": 0,
      "explanation": "Feinere Partikel bieten dem Wasser mehr Oberfläche und engere Zwischenräume, was den Fluss bremst und die Kontaktzeit verlängert.",
      "exp": "Feinere Partikel bieten dem Wasser mehr Oberfläche und engere Zwischenräume, was den Fluss bremst und die Kontaktzeit verlängert."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie wirkt sich eine Erhöhung der Brühtemperatur von 90 °C auf 94 °C auf die Extraktion aus?",
      "a": [
        "Sie verlangsamt die Lösung und betont helle Säuren",
        "Sie steigert die Löslichkeit und Extraktion",
        "Sie verhindert vollständig die Bildung von Crema",
        "Sie senkt den Pumpendruck auf unter vier Bar"
      ],
      "correctIndex": 1,
      "explanation": "Heißeres Wasser besitzt mehr thermische Energie und löst Aromastoffe schneller, weshalb helle Röstungen oft höhere Temperaturen benötigen.",
      "exp": "Heißeres Wasser besitzt mehr thermische Energie und löst Aromastoffe schneller, weshalb helle Röstungen oft höhere Temperaturen benötigen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was beobachten Baristas beim sogenannten „Blonding“ gegen Ende eines Espressobezugs?",
      "a": [
        "Die Crema färbt sich plötzlich tiefschwarz",
        "Der Kaffeepuck löst sich hörbar aus dem Sieb",
        "Der Strahl wird deutlich heller und dünner",
        "Die Brühgruppe kühlt unter sechzig Grad ab"
      ],
      "correctIndex": 2,
      "explanation": "Wenn die meisten löslichen Stoffe ausgewaschen sind, wird der Strahl blassgelb („blond“) und wässrig – oft ein Signal, den Bezug zu beenden.",
      "exp": "Wenn die meisten löslichen Stoffe ausgewaschen sind, wird der Strahl blassgelb („blond“) und wässrig – oft ein Signal, den Bezug zu beenden."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Bestandteile verleihen Espresso sein besonders dichtes, öliges Mundgefühl im Vergleich zu Filterkaffee?",
      "a": [
        "Hohe Mengen gelösten Sauerstoffs aus der Pumpe",
        "Künstlich zugesetzte Emulgatoren im Brühwasser",
        "Große Luftblasen aus dem heißen Dampfboiler",
        "Emulgierte Öle, Kolloide und Schwebstoffe"
      ],
      "correctIndex": 3,
      "explanation": "Da das Metallsieb des Siebträgers kein Papier verwendet, gelangen Öltröpfchen und mikroskopische Partikel direkt in die Tasse und erhöhen die Viskosität.",
      "exp": "Da das Metallsieb des Siebträgers kein Papier verwendet, gelangen Öltröpfchen und mikroskopische Partikel direkt in die Tasse und erhöhen die Viskosität."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchem Zweck dient die WDT-Methode (Weiss Distribution Technique) bei der Puck-Vorbereitung?",
      "a": [
        "Klumpen mit Nadeln lösen und Dichte angleichen",
        "Das Sieb vor dem Befüllen mit heißem Dampf trocknen",
        "Den fertigen Puck mit gezielten Schlägen verdichten",
        "Die Wassertemperatur direkt im Siebträger absenken"
      ],
      "correctIndex": 0,
      "explanation": "Mit sehr dünnen Nadeln (0,25 bis 0,4 mm) wird das Kaffeemehl im Sieb durchgerührt, um Klumpen zu beseitigen und Channeling vorzubeugen.",
      "exp": "Mit sehr dünnen Nadeln (0,25 bis 0,4 mm) wird das Kaffeemehl im Sieb durchgerührt, um Klumpen zu beseitigen und Channeling vorzubeugen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was genau versteht man unter dem gefürchteten „Channeling“ im Kaffeepuck?",
      "a": [
        "Das gezielte Ableiten von Restwasser in die Tropfschale",
        "Wasser sucht sich Risse oder lockere Wege im Puck",
        "Das gleichmäßige Aufquellen des Mehls bei Niederdruck",
        "Die parallele Nutzung beider Ausläufe am Siebträger"
      ],
      "correctIndex": 1,
      "explanation": "Beim Channeling schießt das heiße Wasser durch Schwachstellen im Puck statt gleichmäßig durch das ganze Kaffeebett, was die Extraktion ruiniert.",
      "exp": "Beim Channeling schießt das heiße Wasser durch Schwachstellen im Puck statt gleichmäßig durch das ganze Kaffeebett, was die Extraktion ruiniert."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum setzen viele Baristas gezielt einen bodenlosen (naked) Siebträger ein?",
      "a": [
        "Um den Brühdruck mechanisch auf zwölf Bar zu steigern",
        "Um zwei Tassen gleichzeitig ohne Auslauf zu befüllen",
        "Um Channeling und Extraktionsfehler direkt zu sehen",
        "Um das Sieb ohne Reinigung einfach ausspülen zu können"
      ],
      "correctIndex": 2,
      "explanation": "Da kein Auslauf die Sicht verdeckt, zeigen Spritzer, schiefe Strahlen oder helle Flecken am Siebboden sofort Fehler in der Puck-Vorbereitung an.",
      "exp": "Da kein Auslauf die Sicht verdeckt, zeigen Spritzer, schiefe Strahlen oder helle Flecken am Siebboden sofort Fehler in der Puck-Vorbereitung an."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Worauf kommt es beim Tampen des Kaffeemehls laut moderner Barista-Forschung am meisten an?",
      "a": [
        "Auf mindestens dreißig Kilogramm Druck mit Drehbewegung",
        "Auf dreimaliges Klopfen gegen den Rand des Siebträgers",
        "Auf extrem leichtes Andrücken ohne vollständige Verdichtung",
        "Auf ein absolut gerades, ebenes und volles Verdichten"
      ],
      "correctIndex": 3,
      "explanation": "Sobald alle Luft aus dem Puck gedrückt ist, bringt noch mehr Kraft kaum Vorteil; ein schief getampter Puck führt jedoch sofort zu Channeling.",
      "exp": "Sobald alle Luft aus dem Puck gedrückt ist, bringt noch mehr Kraft kaum Vorteil; ein schief getampter Puck führt jedoch sofort zu Channeling."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchen Vorteil bietet ein kalibrierter Tamper mit integrierter Feder und Randführung?",
      "a": [
        "Er liefert konstanten Druck und eine ebene Fläche",
        "Er heizt das Kaffeemehl vor dem Bezug auf neunzig Grad",
        "Er mahlt grobe Restpartikel direkt im Sieb noch feiner",
        "Er misst automatisch das genaue Gewicht im Siebträger"
      ],
      "correctIndex": 0,
      "explanation": "Feder-Tamper mit Selbstnivellierung eliminieren menschliche Schwankungen beim Druck und verhindern, dass der Puck versehentlich schräg gepresst wird.",
      "exp": "Feder-Tamper mit Selbstnivellierung eliminieren menschliche Schwankungen beim Druck und verhindern, dass der Puck versehentlich schräg gepresst wird."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Hauptfunktion hat ein metallisches Puck Screen, das vor dem Bezug auf den Puck gelegt wird?",
      "a": [
        "Es filtert sämtliche Kaffeeöle wie ein Papierfilter heraus",
        "Es verteilt Wasser gleichmäßig und schützt die Dusche",
        "Es ersetzt das Tampen durch sein hohes Eigengewicht",
        "Es senkt die Durchlaufzeit automatisch auf zehn Sekunden"
      ],
      "correctIndex": 1,
      "explanation": "Das feine Edelstahlgitter bricht den Wasserstrahl aus der Dusche, schützt den Puck vor Aufwirbeln und reduziert Kaffeereste am Duschsieb.",
      "exp": "Das feine Edelstahlgitter bricht den Wasserstrahl aus der Dusche, schützt den Puck vor Aufwirbeln und reduziert Kaffeereste am Duschsieb."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wozu dient ein Dosierring (Dosing Funnel), der auf den Rand des Siebträgers gesetzt wird?",
      "a": [
        "Zum dauerhaften Erhöhen des Siebvolumens beim Bezug",
        "Zum schnellen Abkühlen des heißen Metallsiebträgers",
        "Zum sauberen Mahlen und Rühren ohne Überlaufen",
        "Zum Fixieren des Siebs während des Ausklopfens"
      ],
      "correctIndex": 2,
      "explanation": "Besonders beim WDT-Rühren oder bei fluffigem Mahlgut verhindert der magnetische Trichter, dass wertvolles Kaffeemehl neben dem Sieb landet.",
      "exp": "Besonders beim WDT-Rühren oder bei fluffigem Mahlgut verhindert der magnetische Trichter, dass wertvolles Kaffeemehl neben dem Sieb landet."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchen Effekt hat ein rundes Papierfilterblättchen am Boden des Siebs unter dem Kaffeepuck?",
      "a": [
        "Es blockiert den Fluss und verdoppelt die Bezugszeit",
        "Es färbt die Crema dunkler und erhöht den Fettgehalt",
        "Es ersetzt vollständig das Entkalken der Brühgruppe",
        "Es erhöht den Fluss und ermöglicht höhere Extraktion"
      ],
      "correctIndex": 3,
      "explanation": "Ein Bottom Paper Filter verhindert, dass Feinstpartikel die Sieblöcher verstopfen; man kann feiner mahlen und erzielt eine klarere, höhere Extraktion.",
      "exp": "Ein Bottom Paper Filter verhindert, dass Feinstpartikel die Sieblöcher verstopfen; man kann feiner mahlen und erzielt eine klarere, höhere Extraktion."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wodurch zeichnen sich Präzisionssiebe (wie VST oder IMS) gegenüber einfachen Standardsieben aus?",
      "a": [
        "Gleichmäßige, exakt vermessene Löcher für konstanten Fluss",
        "Doppelte Wandstärke zur besseren Wärmeisolierung",
        "Eingebaute Federventile zur künstlichen Crema-Bildung",
        "Deutlich weniger Löcher für längere Durchlaufzeiten"
      ],
      "correctIndex": 0,
      "explanation": "Präzisionssiebe haben nahezu identische Lochdurchmesser bis an den Rand, was gleichmäßigere Extraktionen erlaubt, aber auch saubere Puck-Prep verlangt.",
      "exp": "Präzisionssiebe haben nahezu identische Lochdurchmesser bis an den Rand, was gleichmäßigere Extraktionen erlaubt, aber auch saubere Puck-Prep verlangt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was bezeichnet man beim Siebträger als „Headspace“?",
      "a": [
        "Den Luftbereich oberhalb des Wassers im Dampfkessel",
        "Den Abstand zwischen getamptem Puck und Duschsieb",
        "Den Freiraum unter dem Auslauf für hohe Latte-Gläser",
        "Den Hohlraum zwischen Mühlengehäuse und Bohnenbehälter"
      ],
      "correctIndex": 1,
      "explanation": "Ein sinnvoller Headspace von etwa 2 Millimetern lässt dem Puck Raum zum Quellen; zu wenig Platz drückt ihn gegen die Dusche und erzeugt Risse.",
      "exp": "Ein sinnvoller Headspace von etwa 2 Millimetern lässt dem Puck Raum zum Quellen; zu wenig Platz drückt ihn gegen die Dusche und erzeugt Risse."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum raten Profis strikt davon ab, nach dem Tampen noch mit dem Tamper gegen den Siebträger zu klopfen?",
      "a": [
        "Weil der Edelstahl des Siebs sofort magnetisch wird",
        "Weil die Kaffeemenge dadurch an Gewicht verliert",
        "Weil sich der Puck vom Rand löst und Rand-Channeling droht",
        "Weil die Crema durch Erschütterungen bitterer wird"
      ],
      "correctIndex": 2,
      "explanation": "Das alte „Side-Tapping“ erzeugt feine Haarrisse zwischen Kaffeepuck und Siebwand, durch die das Brühwasser später ungebremst vorbeischießt.",
      "exp": "Das alte „Side-Tapping“ erzeugt feine Haarrisse zwischen Kaffeepuck und Siebwand, durch die das Brühwasser später ungebremst vorbeischießt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Woran erkennt man am bodenlosen Siebträger eine sogenannte „Donut-Extraktion“?",
      "a": [
        "Der Espresso läuft nur exakt aus der Siebmitte heraus",
        "Die Crema bildet zwei streng getrennte Farbschichten",
        "Der Bezug stoppt nach fünf Sekunden und startet neu",
        "Kaffee tritt zuerst als Ring am Rand aus, die Mitte bleibt leer"
      ],
      "correctIndex": 3,
      "explanation": "Bei einer Donut-Extraktion fließt das Wasser bevorzugt entlang der Siebwand, meist wegen unebener Verteilung oder zu geringer Dichte am Rand.",
      "exp": "Bei einer Donut-Extraktion fließt das Wasser bevorzugt entlang der Siebwand, meist wegen unebener Verteilung oder zu geringer Dichte am Rand."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchen Zweck erfüllt die Pre-Infusion (Vorbrühen) zu Beginn eines Espressobezugs?",
      "a": [
        "Sie benetzt den Puck sanft bei wenig Druck gegen Channeling",
        "Sie spült alte Kaffeereste vor dem Bezug in die Tasse",
        "Sie kühlt das Kaffeemehl vor dem hohen Druck herunter",
        "Sie presst die Luft mit zwölf Bar aus dem Kaffeebett"
      ],
      "correctIndex": 0,
      "explanation": "Bei etwa 1 bis 3 Bar saugt sich der trockene Puck gleichmäßig voll und quillt auf, sodass er dem folgenden vollen Brühdruck stabil standhält.",
      "exp": "Bei etwa 1 bis 3 Bar saugt sich der trockene Puck gleichmäßig voll und quillt auf, sodass er dem folgenden vollen Brühdruck stabil standhält."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie funktioniert die sogenannte Leitungsdruck-Pre-Infusion bei festwasserfähigen Maschinen?",
      "a": [
        "Die Pumpe läuft rückwärts und saugt Wasser in den Puck",
        "Der Hauswasserdruck von rund 2 Bar benetzt den Puck vorab",
        "Dampf aus dem Kessel wird direkt auf das Sieb geleitet",
        "Ein Gewicht auf dem Duschsieb drückt Wasser durchs Mehl"
      ],
      "correctIndex": 1,
      "explanation": "Vor dem Einschalten der eigentlichen Pumpe öffnet das Ventil zum Festwasseranschluss, sodass der sanfte Leitungsdruck den Puck durchfeuchtet.",
      "exp": "Vor dem Einschalten der eigentlichen Pumpe öffnet das Ventil zum Festwasseranschluss, sodass der sanfte Leitungsdruck den Puck durchfeuchtet."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum nutzen viele Baristas beim Pressure Profiling ein abfallendes Druckprofil gegen Ende des Bezugs?",
      "a": [
        "Um die Pumpe vor sofortigem Überhitzen zu schützen",
        "Um das Brühwasser am Ende deutlich kälter zu machen",
        "Um den auslaugenden Puck zu schonen und Bitterkeit zu senken",
        "Um die Durchlaufzeit künstlich unter zehn Sekunden zu halten"
      ],
      "correctIndex": 2,
      "explanation": "Während der Extraktion verliert der Puck gelöste Masse und Widerstand; ein fallender Druck (wie bei Handheblern) verhindert spätes Channeling.",
      "exp": "Während der Extraktion verliert der Puck gelöste Masse und Widerstand; ein fallender Druck (wie bei Handheblern) verhindert spätes Channeling."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Worin liegt der Kernunterschied zwischen Flow Profiling und Pressure Profiling?",
      "a": [
        "Flow Profiling regelt die Temperatur, Pressure die Menge",
        "Flow Profiling nutzt Dampf, Pressure nutzt kaltes Wasser",
        "Flow Profiling geht nur bei Pads, Pressure nur bei Bohnen",
        "Flow Profiling steuert die Flussrate, Pressure den Druck"
      ],
      "correctIndex": 3,
      "explanation": "Beim Flow Profiling gibt man eine feste Wassermenge pro Sekunde (ml/s) vor, sodass sich der Druck dynamisch an den jeweiligen Puckwiderstand anpasst.",
      "exp": "Beim Flow Profiling gibt man eine feste Wassermenge pro Sekunde (ml/s) vor, sodass sich der Druck dynamisch an den jeweiligen Puckwiderstand anpasst."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was kennzeichnet einen „Blooming Espresso“, der besonders für helle Röstungen beliebt ist?",
      "a": [
        "Nach dem Benetzen folgt eine Pause ohne Fluss vor dem Druck",
        "Der Espresso wird direkt über Eiswürfel in die Tasse bezogen",
        "Das Kaffeemehl wird vor dem Bezug mit Milch angefeuchtet",
        "Der Bezug läuft ohne Vorbrühen mit konstant elf Bar durch"
      ],
      "correctIndex": 0,
      "explanation": "Während der 20- bis 30-sekündigen Blooming-Pause weicht der Puck vollständig durch, was bei dichten, hellen Bohnen sehr hohe Extraktionen ermöglicht.",
      "exp": "Während der 20- bis 30-sekündigen Blooming-Pause weicht der Puck vollständig durch, was bei dichten, hellen Bohnen sehr hohe Extraktionen ermöglicht."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum beschleunigt sich der Espressofluss gegen Ende eines Bezugs bei konstantem Pumpendruck fast immer?",
      "a": [
        "Weil die Pumpe nach zwanzig Sekunden doppelt so schnell dreht",
        "Weil lösliche Stoffe ausgewaschen werden und Widerstand sinkt",
        "Weil sich die Löcher im Edelstahlsieb durch Hitze verdoppeln",
        "Weil das Brühwasser im Kessel deutlich dünnflüssiger wird"
      ],
      "correctIndex": 1,
      "explanation": "Durch die sogenannte Puck-Erosion gehen rund 20 Prozent der Kaffeemasse in Lösung, wodurch der Puck durchlässiger wird und die Flussrate steigt.",
      "exp": "Durch die sogenannte Puck-Erosion gehen rund 20 Prozent der Kaffeemasse in Lösung, wodurch der Puck durchlässiger wird und die Flussrate steigt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wozu dient ein mechanisches Paddle oder Nadelventil oben auf einer E61-Brühgruppe?",
      "a": [
        "Zum schnellen Umschalten zwischen Espresso und Filterkaffee",
        "Zum direkten Regeln der Dampfstärke an der Dampflanze",
        "Zum stufenlosen Steuern des Wasserflusses während des Bezugs",
        "Zum manuellen Entkalken des Kessels im laufenden Betrieb"
      ],
      "correctIndex": 2,
      "explanation": "Mit einem Flow-Control-Ventil kann der Barista den Wasserzufluss zur Brühgruppe drosseln und manuelle Pre-Infusion sowie abfallende Profile fahren.",
      "exp": "Mit einem Flow-Control-Ventil kann der Barista den Wasserzufluss zur Brühgruppe drosseln und manuelle Pre-Infusion sowie abfallende Profile fahren."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Technik wurde durch die Espressomaschinen-Marke „Slayer“ besonders bekannt?",
      "a": [
        "Kaltwasserbezug mit extrem grobem Mahlgut bei 15 Bar",
        "Automatische Milchschaum-Erzeugung direkt im Siebträger",
        "Vollständiger Verzicht auf Druck mithilfe der Schwerkraft",
        "Sehr lange Niedrigfluss-Vorbrühung vor vollem 9-Bar-Bezug"
      ],
      "correctIndex": 3,
      "explanation": "Das Slayer-Profil nutzt ein Nadelventil für eine sanfte, lange Vorbenetzung bei minimalem Fluss, was extrem feine Mahlgrade und hohe Süße erlaubt.",
      "exp": "Das Slayer-Profil nutzt ein Nadelventil für eine sanfte, lange Vorbenetzung bei minimalem Fluss, was extrem feine Mahlgrade und hohe Süße erlaubt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welcher italienische Erfinder patentierte 1948 die Federhebel-Brühgruppe und begründete den modernen Espresso mit Crema?",
      "a": [
        "Achille Gaggia",
        "Angelo Moriondo",
        "Luigi Bezzera",
        "Ernesto Valente"
      ],
      "correctIndex": 0,
      "explanation": "Gaggias Kolbenmechanismus mit gespannter Feder erzeugte erstmals 8 bis 10 Bar statt nur 1,5 Bar Dampfdruck – die Geburtsstunde der echten Crema.",
      "exp": "Gaggias Kolbenmechanismus mit gespannter Feder erzeugte erstmals 8 bis 10 Bar statt nur 1,5 Bar Dampfdruck – die Geburtsstunde der echten Crema."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie wird der Brühdruck bei einem direkten Handhebler wie der klassischen La Pavoni Europiccola erzeugt?",
      "a": [
        "Durch eine elektrische Rotationspumpe im Sockel",
        "Direkt über die Muskelkraft am Hebel des Baristas",
        "Durch eine starke Stahlfeder im Inneren des Zylinders",
        "Ausschließlich über den Dampfdruck im Hauptkessel"
      ],
      "correctIndex": 1,
      "explanation": "Anders als bei Federheblern bestimmt bei direkten Handheblern allein die Handkraft am Hebel den aktuellen Druckverlauf im Brühzylinder.",
      "exp": "Anders als bei Federheblern bestimmt bei direkten Handheblern allein die Handkraft am Hebel den aktuellen Druckverlauf im Brühzylinder."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welcher Hauptnachteil kennzeichnet eine klassische Einkreiser-Espressomaschine (Single Boiler)?",
      "a": [
        "Sie kann maximal fünf Bar Brühdruck aufbauen",
        "Sie benötigt zwingend einen festen Wasseranschluss",
        "Sie kann nicht gleichzeitig brühen und Milch aufschäumen",
        "Sie besitzt keinen Siebträger aus massivem Metall"
      ],
      "correctIndex": 2,
      "explanation": "Da ein einziger Kessel sowohl Brühwasser (~93 °C) als auch Dampf (~125 °C) liefert, muss zwischen Espressobezug und Schäumen umgeheizt werden.",
      "exp": "Da ein einziger Kessel sowohl Brühwasser (~93 °C) als auch Dampf (~125 °C) liefert, muss zwischen Espressobezug und Schäumen umgeheizt werden."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Nach welchem Prinzip erwärmt eine Zweikreiser-Maschine (Heat Exchanger / HX) das frische Brühwasser?",
      "a": [
        "Über einen separaten zweiten elektrischen Heizkessel",
        "Über eine Mikrowellenspule direkt über dem Siebträger",
        "Über das direkte Beimischen von heißem Dampfwasser",
        "Über ein Rohr im Inneren des heißen Dampfkessels"
      ],
      "correctIndex": 3,
      "explanation": "Der Wärmetauscher führt frisches Wasser durch ein Metallrohr mitten durch den großen Dampfkessel, sodass Brühen und Schäumen parallel klappen.",
      "exp": "Der Wärmetauscher führt frisches Wasser durch ein Metallrohr mitten durch den großen Dampfkessel, sodass Brühen und Schäumen parallel klappen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum führen Baristas bei vielen Zweikreiser-Maschinen nach längerer Standzeit einen „Cooling Flush“ durch?",
      "a": [
        "Um überhitztes Wasser aus dem Wärmetauscher abzulassen",
        "Um den Dampfdruck im Hauptkessel komplett abzubauen",
        "Um den Siebträger vor dem Mahlen abzukühlen",
        "Um die Pumpe mit frischem Schmiermittel zu spülen"
      ],
      "correctIndex": 0,
      "explanation": "Steht Wasser lange im Wärmetauscher, nähert es sich der Kesseltemperatur von über 120 °C an; ein kurzer Leerbezug bringt die Temperatur zurück.",
      "exp": "Steht Wasser lange im Wärmetauscher, nähert es sich der Kesseltemperatur von über 120 °C an; ein kurzer Leerbezug bringt die Temperatur zurück."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchen entscheidenden Vorteil bietet eine Dual-Boiler-Espressomaschine gegenüber einem Zweikreiser?",
      "a": [
        "Sie benötigt überhaupt keine Aufheizzeit vor dem Start",
        "Brüh- und Dampftemperatur lassen sich unabhängig regeln",
        "Sie verzichtet vollständig auf eine elektrische Pumpe",
        "Sie verbraucht nur ein Zehntel des normalen Wassers"
      ],
      "correctIndex": 1,
      "explanation": "Zwei getrennte Kessel erlauben eine punktgenaue PID-Regelung der Brühtemperatur ohne Cooling Flush, während der Dampfkessel volle Kraft liefert.",
      "exp": "Zwei getrennte Kessel erlauben eine punktgenaue PID-Regelung der Brühtemperatur ohne Cooling Flush, während der Dampfkessel volle Kraft liefert."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was ist die größte Stärke moderner Thermoblock- oder Dickfilmheizer-Siebträger im Alltag?",
      "a": [
        "Unbegrenzte Dampfleistung für zwanzig Liter Milch",
        "Ein Kesselvolumen von mehr als fünf Litern Wasser",
        "Sehr kurze Aufheizzeit von meist zwei bis fünf Minuten",
        "Völlige Unempfindlichkeit gegenüber hartem Kalkwasser"
      ],
      "correctIndex": 2,
      "explanation": "Da nur geringe Wassermengen im Durchlaufprinzip erhitzt werden, sind Thermoblock-Maschinen deutlich schneller startklar als schwere Boiler-Boliden.",
      "exp": "Da nur geringe Wassermengen im Durchlaufprinzip erhitzt werden, sind Thermoblock-Maschinen deutlich schneller startklar als schwere Boiler-Boliden."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Durch welches Konstruktionsmerkmal hält die legendäre Faema-E61-Brühgruppe von 1961 ihre Temperatur konstant?",
      "a": [
        "Durch einen integrierten Lüfter im Maschinengehäuse",
        "Durch einen doppelten Keramikmantel ohne Metall",
        "Durch eine elektronische Induktionsspule am Auslauf",
        "Durch schwere Messingmasse und Thermosyphon-Kreislauf"
      ],
      "correctIndex": 3,
      "explanation": "Rund vier Kilogramm massives verchromtes Messing werden ständig von zirkulierendem Heißwasser im Thermosyphon auf Temperatur gehalten.",
      "exp": "Rund vier Kilogramm massives verchromtes Messing werden ständig von zirkulierendem Heißwasser im Thermosyphon auf Temperatur gehalten."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wofür steht die Abkürzung PID bei der Temperatursteuerung von Espressomaschinen?",
      "a": [
        "Proportional-Integral-Derivative-Regler",
        "Pressure-Induction-Distribution-Ventil",
        "Pump-Interval-Delay-Steuerungsmodul",
        "Pre-Infusion-Duration-Temperaturschalter"
      ],
      "correctIndex": 0,
      "explanation": "Ein PID-Regler passt die Heizleistung vorausschauend in feinen Impulsen an und hält die Brühtemperatur meist innerhalb von ±0,5 °C stabil.",
      "exp": "Ein PID-Regler passt die Heizleistung vorausschauend in feinen Impulsen an und hält die Brühtemperatur meist innerhalb von ±0,5 °C stabil."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Aufgabe übernimmt das OPV (Over-Pressure Valve / Expansionsventil) in einer Siebträgermaschine?",
      "a": [
        "Es steigert den Dampfdruck an der Aufschäumdüse",
        "Es begrenzt den Brühdruck auf den Zielwert",
        "Es misst den Wasserstand im herausnehmbaren Tank",
        "Es filtert grobe Kalkpartikel aus dem Zulaufwasser"
      ],
      "correctIndex": 1,
      "explanation": "Da Vibrationspumpen bis zu 15 Bar liefern können, leitet das OPV überschüssigen Druck ab, sodass am Kaffeepuck konstant etwa 9 Bar anliegen.",
      "exp": "Da Vibrationspumpen bis zu 15 Bar liefern können, leitet das OPV überschüssigen Druck ab, sodass am Kaffeepuck konstant etwa 9 Bar anliegen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was bewirkt das 3-Wege-Magnetventil (Solenoid Valve) unmittelbar am Ende eines Espressobezugs?",
      "a": [
        "Es schaltet die Heizung des Dampfboilers sofort ab",
        "Es öffnet den Weg für kaltes Wasser in die Tasse",
        "Es baut den Restdruck über dem Puck in die Tropfschale ab",
        "Es verriegelt den Siebträger sicher gegen das Herausfallen"
      ],
      "correctIndex": 2,
      "explanation": "Durch das schlagartige Entlasten des Restdrucks in die Abtropfschale lässt sich der Siebträger sofort sicher ausspannen und der Puck bleibt trocken.",
      "exp": "Durch das schlagartige Entlasten des Restdrucks in die Abtropfschale lässt sich der Siebträger sofort sicher ausspannen und der Puck bleibt trocken."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wodurch unterscheidet sich eine Rotationspumpe im Vergleich zu einer typischen Vibrationspumpe?",
      "a": [
        "Sie ist deutlich lauter und braucht keinen Strom",
        "Sie kann maximal sechs Bar Druck im System aufbauen",
        "Sie funktioniert nur mit destilliertem Reinstwasser",
        "Sie läuft sehr leise und eignet sich für Festwasser"
      ],
      "correctIndex": 3,
      "explanation": "Rotationspumpen arbeiten mit einem ruhigen, gleichmäßigen Summen, bauen Druck sehr schnell auf und lassen sich direkt ans Festwasser anschließen.",
      "exp": "Rotationspumpen arbeiten mit einem ruhigen, gleichmäßigen Summen, bauen Druck sehr schnell auf und lassen sich direkt ans Festwasser anschließen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was zeichnet eine sogenannte „gesättigte Brühgruppe“ (Saturated Grouphead) technisch aus?",
      "a": [
        "Sie ist direkt mit dem heißen Brühkessel verbunden",
        "Sie besteht komplett aus hitzebeständigem Kunststoff",
        "Sie wird ausschließlich über elektrische Heizpatronen erwärmt",
        "Sie tränkt das Kaffeemehl immer mit reinem Wasserdampf"
      ],
      "correctIndex": 0,
      "explanation": "Bei gesättigten Brühgruppen (etwa von La Marzocco) bildet die Gruppe eine nahtlose Verlängerung des Brühboilers für höchste Temperaturstabilität.",
      "exp": "Bei gesättigten Brühgruppen (etwa von La Marzocco) bildet die Gruppe eine nahtlose Verlängerung des Brühboilers für höchste Temperaturstabilität."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welcher Siebdurchmesser hat sich weltweit als gastronomischer Standard für Siebträger etabliert?",
      "a": [
        "49 Millimeter Durchmesser",
        "58 Millimeter Durchmesser",
        "64 Millimeter Durchmesser",
        "72 Millimeter Durchmesser"
      ],
      "correctIndex": 1,
      "explanation": "Das 58-mm-Format dominiert die Gastronomie und gehobene Heimmaschinen, weshalb es dafür die größte Auswahl an Präzisionssieben und Tampern gibt.",
      "exp": "Das 58-mm-Format dominiert die Gastronomie und gehobene Heimmaschinen, weshalb es dafür die größte Auswahl an Präzisionssieben und Tampern gibt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Funktion erfüllt das Vakuumventil (Anti-Vacuum Valve) oben auf einem Espressokessel?",
      "a": [
        "Es saugt überschüssigen Milchschaum aus der Lanze ab",
        "Es verhindert das Austreten von Kaffee aus dem Sieb",
        "Es lässt beim Heizen Luft ab und schließt bei Dampf",
        "Es reduziert den Brühdruck im Siebträger auf zwei Bar"
      ],
      "correctIndex": 2,
      "explanation": "Ohne Vakuumventil entstünde beim Aufheizen „falscher Druck“ durch eingeschlossene Luft statt echtem Wasserdampf; beim Abkühlen verhindert es Unterdruck.",
      "exp": "Ohne Vakuumventil entstünde beim Aufheizen „falscher Druck“ durch eingeschlossene Luft statt echtem Wasserdampf; beim Abkühlen verhindert es Unterdruck."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum betonen erfahrene Baristas oft, dass die Kaffeemühle wichtiger ist als die Espressomaschine?",
      "a": [
        "Weil Mühlen deutlich mehr Strom als Maschinen benötigen",
        "Weil nur die Mühle den Pumpendruck auf neun Bar regelt",
        "Weil das Kaffeemehl in der Mühle bereits vorgebrüht wird",
        "Weil die Partikelverteilung die Extraktion prägt"
      ],
      "correctIndex": 3,
      "explanation": "Selbst die teuerste Maschine kann aus ungleichmäßig gemahlenem Kaffee keinen guten Espresso zaubern, da Partikelgröße und Homogenität den Fluss steuern.",
      "exp": "Selbst die teuerste Maschine kann aus ungleichmäßig gemahlenem Kaffee keinen guten Espresso zaubern, da Partikelgröße und Homogenität den Fluss steuern."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welches Geschmacksprofil wird modernen Flachscheiben-Mahlwerken (Flat Burrs) im Vergleich zu Kegelmahlwerken oft zugeschrieben?",
      "a": [
        "Mehr Klarheit und feine Aromen bei enger Verteilung",
        "Immer deutlich mehr Säure und überhaupt keine Süße",
        "Ausschließlich rauchige Noten ohne jede Fruchtigkeit",
        "Stets dickerer Sirup mit massivem Feinstaub-Anteil"
      ],
      "correctIndex": 0,
      "explanation": "Viele moderne Flat-Burr-Geometrien erzeugen eine engere Partikelverteilung mit hoher Klarheit, während klassische Konen oft mehr Körper und Textur liefern.",
      "exp": "Viele moderne Flat-Burr-Geometrien erzeugen eine engere Partikelverteilung mit hoher Klarheit, während klassische Konen oft mehr Körper und Textur liefern."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum ist eine stufenlose (stepless) Mahlgradverstellung bei Espressomühlen besonders begehrt?",
      "a": [
        "Weil sie völlig ohne Strom im Handbetrieb funktioniert",
        "Weil minimale Schritte stark auf die Laufzeit wirken",
        "Weil sie automatisch zwischen Filter und Espresso wechselt",
        "Weil sie den Totraum der Mühle vollständig beseitigt"
      ],
      "correctIndex": 1,
      "explanation": "Bei Espresso können wenige Mikrometer Abstand zwischen den Mahlscheiben über 20 oder 35 Sekunden Durchlaufzeit entscheiden – grobe Raster reichen oft nicht.",
      "exp": "Bei Espresso können wenige Mikrometer Abstand zwischen den Mahlscheiben über 20 oder 35 Sekunden Durchlaufzeit entscheiden – grobe Raster reichen oft nicht."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was bezeichnet der Begriff „Totraum“ (Retention) bei einer Espressomühle?",
      "a": [
        "Den leeren Bereich oberhalb der Bohnen im Hopper",
        "Die Lautstärke der Mühle während des Mahlvorgangs",
        "Kaffeemehl, das in Kammer und Auswurf verbleibt",
        "Die maximale Laufzeit des Motors vor einer Überhitzung"
      ],
      "correctIndex": 2,
      "explanation": "Hoher Totraum bedeutet, dass beim nächsten Bezug altes, oxidiertes Kaffeemehl vom Vortag im Siebträger landet und Mahlgradänderungen verzögert wirken.",
      "exp": "Hoher Totraum bedeutet, dass beim nächsten Bezug altes, oxidiertes Kaffeemehl vom Vortag im Siebträger landet und Mahlgradänderungen verzögert wirken."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Was beschreibt das Arbeitsprinzip „Single Dosing“ an der Espressomühle?",
      "a": [
        "Man mahlt immer nur einzelne Bohnen nacheinander",
        "Man füllt den Hopper voll und mahlt nach fester Zeit",
        "Man bezieht pro Tag immer nur genau einen Espresso",
        "Man wiegt eine Portion ab und mahlt sie komplett aus"
      ],
      "correctIndex": 3,
      "explanation": "Single Dosing kombiniert frische Lagerung mit minimalem Totraum und erlaubt es, jederzeit ohne Verlust zwischen verschiedenen Bohnen zu wechseln.",
      "exp": "Single Dosing kombiniert frische Lagerung mit minimalem Totraum und erlaubt es, jederzeit ohne Verlust zwischen verschiedenen Bohnen zu wechseln."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wozu dient die sogenannte RDT-Methode (Ross Droplet Technique) vor dem Mahlen der Bohnen?",
      "a": [
        "Ein Hauch Wasser senkt statische Aufladung und Streuung",
        "Ein Schuss Öl schmiert die Mahlscheiben gegen Verschleiß",
        "Etwas Zitronensaft senkt die Bitterkeit im fertigen Shot",
        "Heißer Dampf weicht die Bohnen vor dem Mahlen auf"
      ],
      "correctIndex": 0,
      "explanation": "Ein bis zwei feine Sprühstöße Wasser auf die abgewogenen Bohnen neutralisieren statische Elektrizität, wodurch weniger Kaffeemehl kleben bleibt.",
      "exp": "Ein bis zwei feine Sprühstöße Wasser auf die abgewogenen Bohnen neutralisieren statische Elektrizität, wodurch weniger Kaffeemehl kleben bleibt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche zwei unerwünschten Extreme in der Partikelgröße eines Mahlguts nennen Baristas „Fines“ und „Boulders“?",
      "a": [
        "Besonders helle und besonders dunkle Kaffeebohnen",
        "Extrem feinen Kaffeestaub und zu grobe Partikelbrocken",
        "Kleine Wassertropfen und große Dampfblasen im Kessel",
        "Leichte Crema-Schichten und schwere Kaffeesatz-Reste"
      ],
      "correctIndex": 1,
      "explanation": "Fines (< 100 µm) können das Sieb verstopfen und überextrahieren, während grobe Boulders unterextrahieren und den Geschmack unausgewogen machen.",
      "exp": "Fines (< 100 µm) können das Sieb verstopfen und überextrahieren, während grobe Boulders unterextrahieren und den Geschmack unausgewogen machen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wodurch unterscheidet sich eine bimodale von einer unimodalen Partikelverteilung beim Mahlen?",
      "a": [
        "Bimodal nutzt zwei verschiedene Bohnensorten gleichzeitig",
        "Bimodal entsteht nur bei manuellen Handmühlen ohne Motor",
        "Bimodal zeigt zwei Größen-Gipfel, unimodal nur einen engen Peak",
        "Bimodal bedeutet doppelt so grobes Mahlgut wie bei Espresso"
      ],
      "correctIndex": 2,
      "explanation": "Klassische Espressomühlen liefern oft eine bimodale Verteilung (Hauptgipfel plus Fines-Gipfel für Textur), moderne High-Clarity-Scheiben eher unimodal.",
      "exp": "Klassische Espressomühlen liefern oft eine bimodale Verteilung (Hauptgipfel plus Fines-Gipfel für Textur), moderne High-Clarity-Scheiben eher unimodal."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Mit welchem einfachen Hausmittel prüfen Heimbaristas oft das „Burr Alignment“ (die Ausrichtung der Mahlscheiben)?",
      "a": [
        "Mit Backpulver auf dem unteren Mahlscheibenträger",
        "Mit einem kleinen Tropfen Speiseöl im Mahlwerk",
        "Mit feinem Sandpapier zwischen den stehenden Scheiben",
        "Mit abwischbarem Whiteboard-Marker auf den Scheiben"
      ],
      "correctIndex": 3,
      "explanation": "Beim Marker-Test werden die Scheiben markiert und kurz bis zum leichten Kontakt gedreht; reibt sich die Farbe rundum gleichmäßig ab, sitzen sie parallel.",
      "exp": "Beim Marker-Test werden die Scheiben markiert und kurz bis zum leichten Kontakt gedreht; reibt sich die Farbe rundum gleichmäßig ab, sitzen sie parallel."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welchen praktischen Vorteil bietet eine Grind-by-Weight-Mühle (GBW) gegenüber einer reinen Timer-Mühle?",
      "a": [
        "Sie hält das Gewicht auch bei Bohnenwechsel exakt",
        "Sie misst automatisch den optimalen Mahlgrad für jede Bohne",
        "Sie mahlt doppelt so schnell wie jede gewöhnliche Mühle",
        "Sie benötigt niemals eine Reinigung der Mahlkammer"
      ],
      "correctIndex": 0,
      "explanation": "Ändert man den Mahlgrad oder die Bohnensorte, ändert sich der Ausstoß pro Sekunde; eine integrierte Wägezelle stoppt dennoch grammgenau.",
      "exp": "Ändert man den Mahlgrad oder die Bohnensorte, ändert sich der Ausstoß pro Sekunde; eine integrierte Wägezelle stoppt dennoch grammgenau."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie heißen die beiden aufeinanderfolgenden Phasen beim professionellen Milchaufschäumen für Latte Art?",
      "a": [
        "Kochen (Erhitzen) und anschließendes Abschrecken",
        "Ziehen (Luft einbringen) und Rollen (Verwirbeln)",
        "Pressen (Verdichten) und anschließendes Filtrieren",
        "Schlagen (Aufschäumen) und anschließendes Ruhen"
      ],
      "correctIndex": 1,
      "explanation": "In der Ziehphase wird an der Oberfläche sanft Luft eingesaugt; in der Rollphase zerkleinert ein gleichmäßiger Wirbel die Blasen zu seidigem Mikroschaum.",
      "exp": "In der Ziehphase wird an der Oberfläche sanft Luft eingesaugt; in der Rollphase zerkleinert ein gleichmäßiger Wirbel die Blasen zu seidigem Mikroschaum."
    },
    {
      "cat": "kaffee_espresso",
      "q": "In welchem Temperaturbereich entfaltet aufgeschäumte Kuhmilch ihre höchste natürliche Süße und optimale Textur?",
      "a": [
        "Zwischen 35 und 42 Grad Celsius",
        "Zwischen 45 und 50 Grad Celsius",
        "Zwischen 60 und 65 Grad Celsius",
        "Zwischen 80 und 90 Grad Celsius"
      ],
      "correctIndex": 2,
      "explanation": "Rund um 60 bis 65 °C schmeckt Laktose am süßesten; über 70 °C denaturieren die Milchproteine, der Schaum fällt zusammen und schmeckt verbrannt.",
      "exp": "Rund um 60 bis 65 °C schmeckt Laktose am süßesten; über 70 °C denaturieren die Milchproteine, der Schaum fällt zusammen und schmeckt verbrannt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Inhaltsstoffe der Milch stabilisieren in erster Linie die feinen Luftbläschen des Mikroschaums?",
      "a": [
        "Vor allem die enthaltenen Mineralstoffe und Kalzium",
        "Ausschließlich der Milchzucker (Laktose) im Wasser",
        "Vor allem das zugesetzte Vitamin D in der Vollmilch",
        "Vor allem Milchproteine wie Molke und Kasein"
      ],
      "correctIndex": 3,
      "explanation": "Proteine legen sich als elastischer Film um die winzigen Luftbläschen und machen den Schaum stabil, während Fett für Glanz und Mundgefühl sorgt.",
      "exp": "Proteine legen sich als elastischer Film um die winzigen Luftbläschen und machen den Schaum stabil, während Fett für Glanz und Mundgefühl sorgt."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum lassen sich „Barista Edition“-Haferdrinks deutlich besser schäumen als normale Hafermilch?",
      "a": [
        "Säureregulatoren und Pflanzenöle verhindern Ausflocken",
        "Sie enthalten doppelt so viel reinen Rohrzucker",
        "Sie werden vor dem Abfüllen mit Stickstoff versetzt",
        "Sie bestehen mindestens zur Hälfte aus echter Kuhmilch"
      ],
      "correctIndex": 0,
      "explanation": "Pufferstoffe wie Dikaliumphosphat verhindern das Gerinnen im sauren Espresso, während etwas Öl und stabilisierte Proteine feinen Mikroschaum ermöglichen.",
      "exp": "Pufferstoffe wie Dikaliumphosphat verhindern das Gerinnen im sauren Espresso, während etwas Öl und stabilisierte Proteine feinen Mikroschaum ermöglichen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Warum muss die Dampflanze sowohl unmittelbar vor als auch direkt nach dem Schäumen kurz durchgepustet werden?",
      "a": [
        "Um den Kesseldruck dauerhaft auf null Bar abzusenken",
        "Vorher gegen Kondenswasser, nachher gegen Milchreste",
        "Um die Metalldüse vor dem Eintauchen abzukühlen",
        "Um frische Luft in den geschlossenen Dampfkessel zu saugen"
      ],
      "correctIndex": 1,
      "explanation": "Vor dem Schäumen wird Kondenswasser entfernt, damit die Milch nicht verwässert; danach verhindert das Ausblasen, dass Milch in die Lanze zieht und verkrustet.",
      "exp": "Vor dem Schäumen wird Kondenswasser entfernt, damit die Milch nicht verwässert; danach verhindert das Ausblasen, dass Milch in die Lanze zieht und verkrustet."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wie steuert die Gießhöhe der Milchkanne das Gelingen von Latte Art beim Eingießen in die Tasse?",
      "a": [
        "Hoch gießen lässt Schaum schwimmen, tief gießen mischt ihn",
        "Die Höhe hat keinerlei Einfluss auf das Muster in der Tasse",
        "Hoch gießen taucht unter, nah gießen legt Muster ab",
        "Man darf die Kanne erst über der Tasse leicht anheben"
      ],
      "correctIndex": 2,
      "explanation": "Ein hoher, dünner Strahl durchdringt die Crema für eine gleichmäßige Basis; erst ganz nah an der Oberfläche gleitet weißer Schaum als Motiv obenauf.",
      "exp": "Ein hoher, dünner Strahl durchdringt die Crema für eine gleichmäßige Basis; erst ganz nah an der Oberfläche gleitet weißer Schaum als Motiv obenauf."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Durch welche typische Handbewegung entsteht beim Latte Art das klassische Blatt-Motiv „Rosetta“?",
      "a": [
        "Durch drei einzelne Punkte, die ohne Bewegung gesetzt werden",
        "Durch schnelles Kreisen der Kanne am äußeren Tassenrand",
        "Durch extrem langsames Eingießen aus zwanzig Zentimetern Höhe",
        "Durch rhythmisches Wackeln beim Zurückziehen plus Durchstrich"
      ],
      "correctIndex": 3,
      "explanation": "Durch gleichmäßiges Pendeln aus dem Handgelenk bilden sich die feinen Blätter der Rosetta, bevor ein hoher, dünner Zug durch die Mitte den Stiel zeichnet.",
      "exp": "Durch gleichmäßiges Pendeln aus dem Handgelenk bilden sich die feinen Blätter der Rosetta, bevor ein hoher, dünner Zug durch die Mitte den Stiel zeichnet."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Wozu dient das regelmäßige Rückspülen (Backflushing) mit einem Blindsieb und Kaffeefettlöser?",
      "a": [
        "Es löst ranzige Kaffeeöle aus Duschsieb und 3-Wege-Ventil",
        "Es entfernt sämtlichen Kalk aus dem großen Dampfkessel",
        "Es schärft die rotierenden Mahlscheiben der Espressomühle",
        "Es erhöht die Heizleistung der Brühgruppe um zehn Prozent"
      ],
      "correctIndex": 0,
      "explanation": "Das geschlossene Blindsieb baut Druck auf, sodass der Reiniger beim Abschalten rückwärts durch Dusche und Magnetventil gespült wird und Öle löst.",
      "exp": "Das geschlossene Blindsieb baut Druck auf, sodass der Reiniger beim Abschalten rückwärts durch Dusche und Magnetventil gespült wird und Öle löst."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Worin besteht der wesentliche Unterschied zwischen Rückspülen und Entkalken einer Siebträgermaschine?",
      "a": [
        "Beide Verfahren nutzen genau dieselbe Säure im Wassertank",
        "Rückspülen löst Kaffeeöle, Entkalken löst Kalk",
        "Rückspülen erfolgt jährlich, Entkalken nach jedem Espresso",
        "Rückspülen reinigt die Dampflanze, Entkalken nur den Auslauf"
      ],
      "correctIndex": 1,
      "explanation": "Kaffeefettlöser wirken alkalisch gegen Fette in der Brühgruppe, während Entkalker sauer sind und Kalk in Kessel und Leitungen abbauen.",
      "exp": "Kaffeefettlöser wirken alkalisch gegen Fette in der Brühgruppe, während Entkalker sauer sind und Kalk in Kessel und Leitungen abbauen."
    },
    {
      "cat": "kaffee_espresso",
      "q": "Welche Gesamthärte des Wassers gilt als idealer Kompromiss aus Kalkschutz und gutem Espressogeschmack?",
      "a": [
        "Exakt 0 °dH wie bei reinem destilliertem Wasser",
        "Rund 18 bis 24 °dH wie bei sehr hartem Leitungswasser",
        "Rund 3 bis 5 °dH bei ausgewogener Pufferkapazität",
        "Mindestens 30 °dH für maximale Crema-Stabilität"
      ],
      "correctIndex": 2,
      "explanation": "Zu hartes Wasser verkalkt Kessel und Ventile und dämpft Aromen; zu weiches Wasser (0 °dH) extrahiert schlecht und kann sogar Metallteile angreifen.",
      "exp": "Zu hartes Wasser verkalkt Kessel und Ventile und dämpft Aromen; zu weiches Wasser (0 °dH) extrahiert schlecht und kann sogar Metallteile angreifen."
    }
  ];
  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('kaffee_espresso', DATA);
  }
})();
