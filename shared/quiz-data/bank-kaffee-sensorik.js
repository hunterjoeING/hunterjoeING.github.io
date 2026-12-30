// Unified quiz bank for "kaffee_sensorik" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "kaffee_sensorik",
      "q": "Was geschieht hauptsächlich während der Trocknungsphase zu Beginn der Kaffeeröstung?",
      "a": [
        "Die Zellwände platzen unter hohem Innendruck auf",
        "Die Bohnenöle treten großflächig an die Oberfläche",
        "Freies Wasser verdampft und die Bohnen vergilben",
        "Die Saccharose zersetzt sich vollständig zu Rauch"
      ],
      "correctIndex": 2,
      "explanation": "In der Trocknungsphase bis etwa 150 °C sinkt die Restfeuchte der Rohbohnen von rund 11 % deutlich ab, während sie von Grün nach Gelb wechseln.",
      "exp": "In der Trocknungsphase bis etwa 150 °C sinkt die Restfeuchte der Rohbohnen von rund 11 % deutlich ab, während sie von Grün nach Gelb wechseln."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche beiden Stoffgruppen reagieren bei der Maillard-Reaktion während des Röstens miteinander?",
      "a": [
        "Aminosäuren und reduzierende Zucker ab rund 150 °C",
        "Koffein und gelöster Sauerstoff ab etwa 230 °C",
        "Chlorogensäuren und Mineralstoffe unter 90 °C",
        "Pflanzliche Wachse und reines Kohlendioxid bei 100 °C"
      ],
      "correctIndex": 0,
      "explanation": "Die nicht-enzymatische Maillard-Reaktion zwischen Aminosäuren und reduzierenden Zuckern erzeugt braune Melanoidine sowie hunderte komplexe Aromavorstufen.",
      "exp": "Die nicht-enzymatische Maillard-Reaktion zwischen Aminosäuren und reduzierenden Zuckern erzeugt braune Melanoidine sowie hunderte komplexe Aromavorstufen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Rolle spielt der Strecker-Abbau innerhalb der chemischen Röstprozesse?",
      "a": [
        "Er kühlt die Bohnen nach dem Auswurf durch Luftstrom",
        "Er bindet überschüssiges Wasser in der Bohnenschale",
        "Er verhindert das Austreten von Kaffeeölen beim Rösten",
        "Er bildet aus Aminosäuren Aldehyde und Pyrazine"
      ],
      "correctIndex": 3,
      "explanation": "Als Folgereaktion der Maillard-Phase spaltet der Strecker-Abbau Aminosäuren mit Dicarbonylen und bildet charakteristische Röst- und Nussaromen.",
      "exp": "Als Folgereaktion der Maillard-Phase spaltet der Strecker-Abbau Aminosäuren mit Dicarbonylen und bildet charakteristische Röst- und Nussaromen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wodurch unterscheidet sich die Karamellisierung chemisch von der Maillard-Reaktion?",
      "a": [
        "Sie benötigt ausschließlich kaltes Wasser und Druck",
        "Sie zersetzt Zucker rein thermisch ohne Aminosäuren",
        "Sie läuft bereits bei Raumtemperatur im Lager ab",
        "Sie verwandelt Koffein direkt in süße Fruchtsäuren"
      ],
      "correctIndex": 1,
      "explanation": "Ab etwa 170 °C beginnt die reine thermische Pyrolyse von Saccharose ohne Beteiligung von Proteinen, was süße, malzige und karamellige Noten liefert.",
      "exp": "Ab etwa 170 °C beginnt die reine thermische Pyrolyse von Saccharose ohne Beteiligung von Proteinen, was süße, malzige und karamellige Noten liefert."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was verursacht das hörbare Knacken beim sogenannten First Crack (erster Knack)?",
      "a": [
        "Das schlagartige Schmelzen der äußeren Wachsschicht",
        "Das Abreißen der Trommelschaufeln am Metallgehäuse",
        "Das Entweichen von Wasserdampf und Gas aus der Bohne",
        "Die spontane Kristallisation von reinem Koffeinpulver"
      ],
      "correctIndex": 2,
      "explanation": "Bei etwa 196 bis 205 °C steigt der Druck durch Wasserdampf und CO2 im Bohneninneren so stark an, dass die Zellstruktur hörbar aufreißt und expandiert.",
      "exp": "Bei etwa 196 bis 205 °C steigt der Druck durch Wasserdampf und CO2 im Bohneninneren so stark an, dass die Zellstruktur hörbar aufreißt und expandiert."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wodurch ist der Second Crack (zweiter Knack) bei etwa 224 bis 230 °C gekennzeichnet?",
      "a": [
        "Durch das erste Verdampfen von oberflächlicher Feuchte",
        "Durch das Brechen der Zellulosematrix und Ölaustritt",
        "Durch den kompletten Verlust aller braunen Farbstoffe",
        "Durch das plötzliche Absinken der Bohnentemperatur"
      ],
      "correctIndex": 1,
      "explanation": "Beim Second Crack frakturiert die spröde gewordene Zellulosewand mit einem feineren, schnelleren Knistern, und Kaffeeöle wandern an die Oberfläche.",
      "exp": "Beim Second Crack frakturiert die spröde gewordene Zellulosewand mit einem feineren, schnelleren Knistern, und Kaffeeöle wandern an die Oberfläche."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche sensorischen Folgen hat eine stark fortschreitende Pyrolyse im dunklen Röstbereich?",
      "a": [
        "Rauchige, verkohlte und zunehmend bittere Röstaromen",
        "Ausgeprägte florale Jasmin- und Zitrusfruchtnoten",
        "Eine deutliche Steigerung der frischen Apfelsäure",
        "Ein völliges Verschwinden von Kohlendioxid in der Bohne"
      ],
      "correctIndex": 0,
      "explanation": "Bei intensiver Pyrolyse oberhalb von 220 °C zersetzen sich organische Verbindungen unter Sauerstoffmangel, wodurch herkunftstypische Aromen durch Röstaromen überdeckt werden.",
      "exp": "Bei intensiver Pyrolyse oberhalb von 220 °C zersetzen sich organische Verbindungen unter Sauerstoffmangel, wodurch herkunftstypische Aromen durch Röstaromen überdeckt werden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie verhält sich der Energieumsatz der Kaffeebohnen über die Phasen einer Röstung?",
      "a": [
        "Die Bohnen geben von Beginn an nur Wärme nach außen ab",
        "Die Bohnen nehmen während der gesamten Röstung keine Wärme auf",
        "Zuerst laufen exotherme und erst am Ende endotherme Schritte ab",
        "Zuerst endotherm, um den First Crack kurzzeitig exotherm"
      ],
      "correctIndex": 3,
      "explanation": "Während Trocknung und früher Maillard-Phase nehmen die Bohnen Wärme auf (endotherm); um den First Crack setzen chemische Reaktionen kurzzeitig Eigenwärme frei.",
      "exp": "Während Trocknung und früher Maillard-Phase nehmen die Bohnen Wärme auf (endotherm); um den First Crack setzen chemische Reaktionen kurzzeitig Eigenwärme frei."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie verändern sich Volumen und Gewicht einer Kaffeebohne typischerweise beim Rösten?",
      "a": [
        "Das Volumen schrumpft stark und das Gewicht steigt leicht",
        "Das Volumen wächst stark und das Gewicht sinkt spürbar",
        "Sowohl Volumen als auch Gewicht verdoppeln sich exakt",
        "Volumen und Gewicht bleiben durch die Zellwand konstant"
      ],
      "correctIndex": 1,
      "explanation": "Durch Wasser- und Gasverlust verliert Rohkaffee etwa 12 bis 20 % Masse, während sich das Bohnenvolumen durch den inneren Dampfdruck um 50 bis 100 % vergrößert.",
      "exp": "Durch Wasser- und Gasverlust verliert Rohkaffee etwa 12 bis 20 % Masse, während sich das Bohnenvolumen durch den inneren Dampfdruck um 50 bis 100 % vergrößert."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was bezeichnet der „Turning Point“ (Umkehrpunkt) in einem Röstprofil?",
      "a": [
        "Den tiefsten gemessenen Temperaturpunkt nach dem Einfüllen",
        "Den exakten Moment des zweiten Knacks bei 225 °C",
        "Die höchste Ablufttemperatur kurz vor dem Abkühlen",
        "Den Zeitpunkt, an dem die Bohnen komplett schwarz werden"
      ],
      "correctIndex": 0,
      "explanation": "Wenn kalte Rohbohnen in die vorgeheizte Trommel fallen, sinkt die gemessene Bohnentemperatur zunächst ab und steigt ab dem Turning Point wieder kontinuierlich an.",
      "exp": "Wenn kalte Rohbohnen in die vorgeheizte Trommel fallen, sinkt die gemessene Bohnentemperatur zunächst ab und steigt ab dem Turning Point wieder kontinuierlich an."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wofür steht die Kennzahl „Rate of Rise“ (RoR) bei der Röststeuerung?",
      "a": [
        "Für den Gewichtsverlust der Bohnen pro Kilogramm Rohware",
        "Für die Drehzahl der Rösttrommel in Umdrehungen pro Minute",
        "Für den Temperaturanstieg der Bohnen pro Minute in °C/min",
        "Für den prozentualen Anteil zerbrochener Bohnen im Sieb"
      ],
      "correctIndex": 2,
      "explanation": "Die Rate of Rise misst, wie schnell die Bohnentemperatur pro Minute steigt; viele Röster streben eine gleichmäßig fallende RoR-Kurve ohne Sprünge an.",
      "exp": "Die Rate of Rise misst, wie schnell die Bohnentemperatur pro Minute steigt; viele Röster streben eine gleichmäßig fallende RoR-Kurve ohne Sprünge an."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was beschreibt die „Development Time Ratio“ (DTR) im Röstprotokoll?",
      "a": [
        "Das Verhältnis von Rohkaffeemenge zu Trommelvolumen",
        "Den Anteil der Kühlzeit an der gesamten Lagerdauer",
        "Die Differenz zwischen Einlass- und Ablufttemperatur",
        "Den prozentualen Anteil der Zeit nach dem First Crack"
      ],
      "correctIndex": 3,
      "explanation": "Die DTR setzt die Entwicklungszeit ab dem Beginn des First Cracks ins Verhältnis zur Gesamtröstzeit und liegt bei Spezialitätenkaffee oft zwischen 12 % und 22 %.",
      "exp": "Die DTR setzt die Entwicklungszeit ab dem Beginn des First Cracks ins Verhältnis zur Gesamtröstzeit und liegt bei Spezialitätenkaffee oft zwischen 12 % und 22 %."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welches unerwünschte Phänomen nennen Röster „Crash and Flick“ in der RoR-Kurve?",
      "a": [
        "Einen RoR-Einbruch am First Crack mit jähem Anstieg",
        "Ein gleichmäßiges Absinken der Temperatur bis zum Auswurf",
        "Das Verstopfen des Zyklons durch zu feuchte Silberhäutchen",
        "Das plötzliche Abschalten des Gasbrenners beim Vorheizen"
      ],
      "correctIndex": 0,
      "explanation": "Beim Crash fällt die RoR am First Crack durch verdampfende Feuchte stark ab, gefolgt von einem schnellen Anstieg (Flick), was oft röstige oder flache Aromen begünstigt.",
      "exp": "Beim Crash fällt die RoR am First Crack durch verdampfende Feuchte stark ab, gefolgt von einem schnellen Anstieg (Flick), was oft röstige oder flache Aromen begünstigt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum müssen frisch geröstete Bohnen im Kühlsieb innerhalb von 3 bis 4 Minuten abkühlen?",
      "a": [
        "Damit das gesamte Kohlendioxid sofort vollständig entweicht",
        "Damit sich die grüne Farbe der Rohbohnen wieder stabilisiert",
        "Damit Restwärme die Bohnen nicht weiter nachröstet",
        "Damit das Koffein nicht bereits bei 60 °C komplett zerfällt"
      ],
      "correctIndex": 2,
      "explanation": "Ohne schnelle Luftkühlung laufen exotherme und thermische Reaktionen weiter, wodurch das sorgfältig getroffene Röstprofil überentwickelt und stumpf schmecken kann.",
      "exp": "Ohne schnelle Luftkühlung laufen exotherme und thermische Reaktionen weiter, wodurch das sorgfältig getroffene Röstprofil überentwickelt und stumpf schmecken kann."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was ist das „Chaff“ (Silberhäutchen), das während des Röstens im Zyklon gesammelt wird?",
      "a": [
        "Verbrannter Zuckerstaub aus der Karamellisierungsschicht",
        "Die dünne pergamentartige Samenhaut der Kaffeebohne",
        "Ein mineralisches Trennmittel aus der Rösttrommel",
        "Ausgetretenes und erstarrtes Bohnenöl vom Second Crack"
      ],
      "correctIndex": 1,
      "explanation": "Das trockene Silberhäutchen löst sich beim Expandieren der Bohne ab und muss über den Luftstrom in einen Abscheider (Zyklon) geführt werden, um Brandgefahr zu vermeiden.",
      "exp": "Das trockene Silberhäutchen löst sich beim Expandieren der Bohne ab und muss über den Luftstrom in einen Abscheider (Zyklon) geführt werden, um Brandgefahr zu vermeiden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welcher Röstgrad liegt extrem hell direkt am Übergang zum First Crack?",
      "a": [
        "French Roast mit stark glänzender Oberfläche",
        "Cinnamon Roast mit sehr heller Zimtfärbung",
        "Vienna Roast mit ersten feinen Ölpunkten",
        "Italian Roast mit tiefschwarzer Karbonisierung"
      ],
      "correctIndex": 1,
      "explanation": "Der Cinnamon Roast endet sehr früh am Beginn des First Cracks, behält eine helle Zimtfarbe und zeigt sehr präsente, teils grasige oder getreidige Säure.",
      "exp": "Der Cinnamon Roast endet sehr früh am Beginn des First Cracks, behält eine helle Zimtfarbe und zeigt sehr präsente, teils grasige oder getreidige Säure."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welches sensorische Ziel verfolgt ein moderner „Nordic Roast“ (sehr helle Röstung)?",
      "a": [
        "Maximale Rauchigkeit und dicke Ölschicht auf den Bohnen",
        "Vollständiger Abbau aller fruchtigen organischen Säuren",
        "Einheitlicher Schokoladen- und Röstaromengeschmack",
        "Erhalt feiner floraler und fruchtiger Terroir-Noten"
      ],
      "correctIndex": 3,
      "explanation": "Nordische Röstungen nutzen eine kurze, präzise Entwicklung nach dem First Crack, damit ursprüngliche Frucht- und Blütenaromen nicht durch Röstnoten überdeckt werden.",
      "exp": "Nordische Röstungen nutzen eine kurze, präzise Entwicklung nach dem First Crack, damit ursprüngliche Frucht- und Blütenaromen nicht durch Röstnoten überdeckt werden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wo liegt der „Full City Roast“ auf der klassischen Skala der Röstgrade?",
      "a": [
        "Im mittel-dunklen Bereich kurz vor Beginn des Second Cracks",
        "Noch vor dem First Crack im hellgelben Trocknungsstadium",
        "Weit hinter dem Second Crack mit stark verkohlter Struktur",
        "Exakt zwischen grüner Rohbohne und dem ersten Vergilben"
      ],
      "correctIndex": 0,
      "explanation": "Während City Roast kurz nach dem First Crack endet, reicht Full City Roast bis knapp an den Second Crack heran und betont Süße, Körper und milde Röstaromen.",
      "exp": "Während City Roast kurz nach dem First Crack endet, reicht Full City Roast bis knapp an den Second Crack heran und betont Süße, Körper und milde Röstaromen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Woran erkennt man typischerweise einen „Vienna Roast“ an den gerösteten Bohnen?",
      "a": [
        "An völlig matten, hellbeigen Bohnen ohne Volumenzunahme",
        "An grünen Einschlüssen in einer ungeöffneten Mittelfurche",
        "An dunkelbrauner Farbe mit ersten leichten Ölspuren",
        "An aschegrauer Oberfläche und zerfallenen Bohnenhälften"
      ],
      "correctIndex": 2,
      "explanation": "Der Vienna Roast erreicht den Beginn des Second Cracks, wodurch die Bohnen dunkelbraun werden, erste glänzende Ölflecken zeigen und kräftige Bitterschokoladennoten entwickeln.",
      "exp": "Der Vienna Roast erreicht den Beginn des Second Cracks, wodurch die Bohnen dunkelbraun werden, erste glänzende Ölflecken zeigen und kräftige Bitterschokoladennoten entwickeln."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welches Geschmacksprofil prägt einen klassischen „French Roast“?",
      "a": [
        "Dominante Rauchnoten, wenig Säure und schlankerer Körper",
        "Spritzige Zitrus- und Johannisbeersäure mit zarter Blütensüße",
        "Rohkaffeeartige Erbsen- und Heunoten ohne jegliche Bitterkeit",
        "Ausgeprägte grüne Apfelnoten durch besonders lange Trocknungszeit"
      ],
      "correctIndex": 0,
      "explanation": "Tief im Second Crack sind organische Säuren und Herkunftsaromen weitgehend abgebaut; der Kaffee schmeckt rauchig, bittersüß und wirkt durch abgebaute Zellstruktur oft schlanker.",
      "exp": "Tief im Second Crack sind organische Säuren und Herkunftsaromen weitgehend abgebaut; der Kaffee schmeckt rauchig, bittersüß und wirkt durch abgebaute Zellstruktur oft schlanker."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was unterscheidet den „Italian Roast“ von helleren Röststufen?",
      "a": [
        "Er bricht den Röstprozess noch vor dem First Crack ab",
        "Er behält die höchste Konzentration an Zitronensäure",
        "Er verzichtet vollständig auf jegliche Wärmezufuhr ab 180 °C",
        "Er ist der dunkelste Standardgrad mit starkem Ölglanz"
      ],
      "correctIndex": 3,
      "explanation": "Der Italian Roast geht über den French Roast hinaus bis tief in die Pyrolyse, wodurch die Bohnen fast schwarz, stark ölig und deutlich röstbitter werden.",
      "exp": "Der Italian Roast geht über den French Roast hinaus bis tief in die Pyrolyse, wodurch die Bohnen fast schwarz, stark ölig und deutlich röstbitter werden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Kombination der Wärmeübertragung nutzt ein klassischer Trommelröster?",
      "a": [
        "Ausschließlich Mikrowellenstrahlung ohne Luftbewegung",
        "Konduktion der Trommel plus Konvektion durch Heißluft",
        "Reine Kühlung über flüssigen Stickstoff und Induktion",
        "Nur direkte Sonnenstrahlung durch eine Quarzglasröhre"
      ],
      "correctIndex": 1,
      "explanation": "Im Trommelröster erwärmt der Metallkontakt (Konduktion) die Bohnen direkt, während heiße Luft (Konvektion) und Wärmestrahlung die Energie gleichmäßig verteilen.",
      "exp": "Im Trommelröster erwärmt der Metallkontakt (Konduktion) die Bohnen direkt, während heiße Luft (Konvektion) und Wärmestrahlung die Energie gleichmäßig verteilen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie werden Kaffeebohnen in einem Wirbelschichtröster (Fluid-Bed Roaster) primär erhitzt?",
      "a": [
        "Durch langsames Wälzen auf einer schweren Gusseisenplatte",
        "Durch Eintauchen in erhitztes neutrales Pflanzenöl",
        "Durch heißen Luftstrom, der die Bohnen schweben lässt",
        "Durch mechanische Reibung in einer geschlossenen Kugelmühle"
      ],
      "correctIndex": 2,
      "explanation": "Wirbelschichtröster arbeiten fast rein konvektiv: Heiße Luft hält die Bohnen in der Schwebe, was schnelle, sehr saubere Röstungen ohne Trommelkontakt-Verbrennungen ermöglicht.",
      "exp": "Wirbelschichtröster arbeiten fast rein konvektiv: Heiße Luft hält die Bohnen in der Schwebe, was schnelle, sehr saubere Röstungen ohne Trommelkontakt-Verbrennungen ermöglicht."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Eigenschaft hat eine massive Gusseisentrommel im Vergleich zu einer perforierten Trommel?",
      "a": [
        "Sie speichert keinerlei Wärme und kühlt sofort ab",
        "Sie überträgt Wärme ausschließlich über kalte Zuluft",
        "Sie verhindert jede Form von Konduktion an der Bohne",
        "Sie hat hohe thermische Masse und reagiert träger"
      ],
      "correctIndex": 3,
      "explanation": "Massive Gusseisentrommeln speichern viel Wärmeenergie und bieten stabile Konduktion, reagieren aber langsamer auf Brenneränderungen als dünnwandige oder perforierte Trommeln.",
      "exp": "Massive Gusseisentrommeln speichern viel Wärmeenergie und bieten stabile Konduktion, reagieren aber langsamer auf Brenneränderungen als dünnwandige oder perforierte Trommeln."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was bedeutet ein hoher Zahlenwert auf der Agtron-Röstfarbskala (z. B. Agtron 75 statt 35)?",
      "a": [
        "Eine deutlich dunklere und stärker verkohlte Röstung",
        "Eine hellere Röstung mit höherer Infrarot-Reflexion",
        "Einen höheren Ölgehalt auf der gesamten Bohnenoberfläche",
        "Einen größeren Anteil an beschädigten Rohkaffeebohnen"
      ],
      "correctIndex": 1,
      "explanation": "Agtron-Geräte messen die Nahinfrarot-Reflexion der Röstfarbe auf einer Skala bis etwa 95–100: Je heller der Kaffee, desto mehr Licht reflektiert er und desto höher ist der Wert.",
      "exp": "Agtron-Geräte messen die Nahinfrarot-Reflexion der Röstfarbe auf einer Skala bis etwa 95–100: Je heller der Kaffee, desto mehr Licht reflektiert er und desto höher ist der Wert."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum messen Röster den Agtron-Wert sowohl an ganzen Bohnen als auch am Mahlgut?",
      "a": [
        "Um die Gleichmäßigkeit außen und innen zu prüfen",
        "Um den genauen Koffeingehalt pro Tasse direkt abzulesen",
        "Um die Herkunftshöhe des Rohkaffees eindeutig zu bestimmen",
        "Um das Alter des verwendeten Röstgases exakt zu berechnen"
      ],
      "correctIndex": 0,
      "explanation": "Die Differenz zwischen Ganzbohnen- und Mahlgut-Agtron zeigt, ob eine Bohne außen deutlich dunkler geröstet wurde als im Kern (großes Delta deutet auf ungleichmäßige Entwicklung hin).",
      "exp": "Die Differenz zwischen Ganzbohnen- und Mahlgut-Agtron zeigt, ob eine Bohne außen deutlich dunkler geröstet wurde als im Kern (großes Delta deutet auf ungleichmäßige Entwicklung hin)."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum reicht die rein visuelle Beurteilung ganzer Bohnen zur Röstgradkontrolle oft nicht aus?",
      "a": [
        "Weil ganze Bohnen unter Kunstlicht immer identisch schwarz wirken",
        "Weil erst beim Mahlen der Zucker wieder sichtbar wird",
        "Weil Lichtbedingungen täuschen und der Bohnenkern anders sein kann",
        "Weil das menschliche Auge Brauntöne gar nicht unterscheiden kann"
      ],
      "correctIndex": 2,
      "explanation": "Unterschiedliche Beleuchtung, Oberflächenöle und ein hellerer Bohnenkern täuschen das Auge leicht; Spektralfotometer am homogenen Mahlgut liefern reproduzierbare Messwerte.",
      "exp": "Unterschiedliche Beleuchtung, Oberflächenöle und ein hellerer Bohnenkern täuschen das Auge leicht; Spektralfotometer am homogenen Mahlgut liefern reproduzierbare Messwerte."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wozu dient ein Probenröster (Sample Roaster) in der Kaffeequalitätssicherung?",
      "a": [
        "Zum industriellen Rösten von mehr als 500 Kilogramm pro Charge",
        "Zum schnellen Rösten kleiner Chargen für das Rohkaffee-Cupping",
        "Zum automatischen Entkoffeinieren einzelner Kaffeesorten",
        "Zum Mahlen und Verpacken fertiger Espresso-Mischungen"
      ],
      "correctIndex": 1,
      "explanation": "Probenröster verarbeiten winzige Mengen von etwa 50 bis 200 Gramm nach standardisierten hellen Profilen, damit Einkäufer und Q-Grader Rohkaffee-Muster fair bewerten können.",
      "exp": "Probenröster verarbeiten winzige Mengen von etwa 50 bis 200 Gramm nach standardisierten hellen Profilen, damit Einkäufer und Q-Grader Rohkaffee-Muster fair bewerten können."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Über welchen biochemischen Mechanismus wirkt Koffein im menschlichen Gehirn wachmachend?",
      "a": [
        "Es liefert sofort große Mengen reiner Glukose an Nervenzellen",
        "Es zerstört dauerhaft alle Schlafhormone in der Blutbahn",
        "Es senkt die Körpertemperatur und verlangsamt den Herzschlag",
        "Es blockiert kompetitiv die Adenosin-Rezeptoren für Müdigkeit"
      ],
      "correctIndex": 3,
      "explanation": "Koffein ähnelt strukturell dem Botenstoff Adenosin und besetzt dessen Rezeptoren (A1 und A2A), ohne sie zu aktivieren, sodass das Müdigkeitssignal vorübergehend ausbleibt.",
      "exp": "Koffein ähnelt strukturell dem Botenstoff Adenosin und besetzt dessen Rezeptoren (A1 und A2A), ohne sie zu aktivieren, sodass das Müdigkeitssignal vorübergehend ausbleibt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie stabil verhält sich Koffein gegenüber der hohen Hitze während des Röstvorgangs?",
      "a": [
        "Es ist weitgehend hitzestabil und bleibt großteils erhalten",
        "Es verdampft schon in der Trocknungsphase zu über 90 %",
        "Es vervierfacht seine Menge ab Beginn des Second Cracks",
        "Es wandelt sich bei 180 °C restlos in Fruchtzucker um"
      ],
      "correctIndex": 0,
      "explanation": "Koffein zersetzt sich bei normalen Rösttemperaturen kaum (nur geringe Sublimation); weil dunkle Bohnen leichter sind, enthalten sie pro Gramm sogar minimal mehr Koffein, pro Messlöffel jedoch weniger.",
      "exp": "Koffein zersetzt sich bei normalen Rösttemperaturen kaum (nur geringe Sublimation); weil dunkle Bohnen leichter sind, enthalten sie pro Gramm sogar minimal mehr Koffein, pro Messlöffel jedoch weniger."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Zu welchen wichtigen Verbindungen zerfällt das Alkaloid Trigonellin beim Rösten?",
      "a": [
        "Zu Niacin (Vitamin B3) sowie aromatischen Pyridinen",
        "Zu reinem Tafelsalz und unlöslichen Mineralstoffen",
        "Zu flüssigem Ethanol und kohlensäurehaltigem Wasser",
        "Zu langkettigen Fettsäuren und geschmacklosem Wachs"
      ],
      "correctIndex": 0,
      "explanation": "Trigonellin macht rund 1 % der Rohbohne aus und zersetzt sich thermisch ab etwa 160 °C unter anderem zu Vitamin B3 (Nicotinsäure) und wichtigen Röst- und Süßearomen.",
      "exp": "Trigonellin macht rund 1 % der Rohbohne aus und zersetzt sich thermisch ab etwa 160 °C unter anderem zu Vitamin B3 (Nicotinsäure) und wichtigen Röst- und Süßearomen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was passiert mit den Chlorogensäuren (CGAs) im Verlauf einer immer dunkleren Röstung?",
      "a": [
        "Sie verbleiben unverändert als Kristalle in der Bohnenmitte",
        "Sie entstehen erst vollständig nach dem Ende des Second Cracks",
        "Sie zerfallen stark in Chinasäure, Kaffeesäure und Lactone",
        "Sie verdichten sich zu einer schützenden äußeren Fettschicht"
      ],
      "correctIndex": 2,
      "explanation": "Chlorogensäuren sind die wichtigsten Polyphenole im Rohkaffee; beim Rösten spalten sie sich ab und bilden unter anderem bittere Chlorogensäure-Lactone und herbe Chinasäure.",
      "exp": "Chlorogensäuren sind die wichtigsten Polyphenole im Rohkaffee; beim Rösten spalten sie sich ab und bilden unter anderem bittere Chlorogensäure-Lactone und herbe Chinasäure."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchen Geschmackseindruck verstärkt ein hoher Anteil an Chinasäure (Quinic Acid) in der Tasse?",
      "a": [
        "Eine milde, sahnige Vanillesüße mit weichem Abgang",
        "Eine adstringierende, herbe Säure und harte Bitterkeit",
        "Ein kühles Menthol-Gefühl wie bei frischer Pfefferminze",
        "Ein deutliches Aroma von reifer Erdbeere und Honig"
      ],
      "correctIndex": 1,
      "explanation": "Chinasäure entsteht beim Abbau von Chlorogensäuren sowohl bei dunkler Röstung als auch bei langem Warmhalten von gebrühtem Kaffee und wirkt schnell kratzig-herb.",
      "exp": "Chinasäure entsteht beim Abbau von Chlorogensäuren sowohl bei dunkler Röstung als auch bei langem Warmhalten von gebrühtem Kaffee und wirkt schnell kratzig-herb."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchen sensorischen Eindruck vermittelt Äpfelsäure (Malic Acid) in hellem Spezialitätenkaffee?",
      "a": [
        "Ein trockenes Aroma von gerösteten Erdnüssen und Tabak",
        "Eine rauchige Holzkohlenote ohne jede Fruchtigkeit",
        "Ein intensiver Geschmack nach salziger Meeresbrise",
        "Eine knackige Säure wie von grünem Apfel oder Steinobst"
      ],
      "correctIndex": 3,
      "explanation": "Äpfelsäure sorgt für eine klare, saftige Fruchtsäure, die Verkoster häufig mit grünen Äpfeln, Birnen, Pflaumen oder Aprikosen assoziieren.",
      "exp": "Äpfelsäure sorgt für eine klare, saftige Fruchtsäure, die Verkoster häufig mit grünen Äpfeln, Birnen, Pflaumen oder Aprikosen assoziieren."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie verändert sich der Gehalt an Zitronensäure (Citric Acid) bei zunehmend dunklerer Röstung?",
      "a": [
        "Er steigt bis zum Italian Roast kontinuierlich auf das Dreifache",
        "Er bleibt unabhängig von Temperatur und Zeit immer exakt gleich",
        "Er nimmt durch thermischen Abbau mit der Rösttiefe stetig ab",
        "Er erreicht sein Maximum erst nach vier Wochen offener Lagerung"
      ],
      "correctIndex": 2,
      "explanation": "Zitronensäure ist bereits im Rohkaffee vorhanden und verleiht hellen Röstungen lebendige Zitrusnoten, wird aber mit steigender Rösttemperatur schrittweise abgebaut.",
      "exp": "Zitronensäure ist bereits im Rohkaffee vorhanden und verleiht hellen Röstungen lebendige Zitrusnoten, wird aber mit steigender Rösttemperatur schrittweise abgebaut."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wofür ist Phosphorsäure (Phosphoric Acid) als anorganische Säure in der Kaffeesensorik bekannt?",
      "a": [
        "Für eine prickelnde, süßliche Brillanz wie bei Beeren oder Cola",
        "Für einen muffigen Kellergeruch und schimmelige Bitterkeit",
        "Für eine ölige, wachsartige Schicht auf der Zungenoberfläche",
        "Für einen stechenden Essiggeruch nach überlanger Lagerung"
      ],
      "correctIndex": 0,
      "explanation": "Obwohl Phosphorsäure in winzigen Mengen vorkommt, prägt sie eine lebendige, fast spritzige Süß-Säure-Struktur, die Verkoster oft mit dunklen Beeren und Grapefruit verbinden.",
      "exp": "Obwohl Phosphorsäure in winzigen Mengen vorkommt, prägt sie eine lebendige, fast spritzige Süß-Säure-Struktur, die Verkoster oft mit dunklen Beeren und Grapefruit verbinden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie wirkt sich Essigsäure (Acetic Acid) je nach Konzentration auf das Tassenprofil aus?",
      "a": [
        "Sie ist völlig geruchlos und beeinflusst nur die Kaffeefarbe",
        "Sie macht jeden Kaffee cremiger, süßer und deutlich milder",
        "Sie neutralisiert sämtliche Bitterstoffe vollständig im Mund",
        "In Spuren wirkt sie weinig-lebendig, im Übermaß stechend sauer"
      ],
      "correctIndex": 3,
      "explanation": "Essigsäure entsteht unter anderem durch Saccharose-Abbau beim Rösten und durch Fermentation; geringe Mengen bringen angenehme Frische, hohe Gehalte wirken unangenehm essigstichig.",
      "exp": "Essigsäure entsteht unter anderem durch Saccharose-Abbau beim Rösten und durch Fermentation; geringe Mengen bringen angenehme Frische, hohe Gehalte wirken unangenehm essigstichig."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchen Charakter verleiht Milchsäure (Lactic Acid) dem Mundgefühl und der Säure eines Kaffees?",
      "a": [
        "Eine metallische Schärfe mit kurzem, trockenem Abgang",
        "Eine weiche, runde und joghurtartig-cremige Säurestruktur",
        "Einen brennenden Rauchgeschmack wie über offenem Feuer",
        "Eine extrem trockene Adstringenz wie bei unreifem Schwarztee"
      ],
      "correctIndex": 1,
      "explanation": "Milchsäure wirkt weicher und runder als Zitronen- oder Essigsäure und wird in der Sensorik oft mit einem cremigen Körper und sanften Milch- oder Joghurtanklängen beschrieben.",
      "exp": "Milchsäure wirkt weicher und runder als Zitronen- oder Essigsäure und wird in der Sensorik oft mit einem cremigen Körper und sanften Milch- oder Joghurtanklängen beschrieben."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie viele flüchtige Aromaverbindungen wurden in geröstetem Kaffee bisher ungefähr identifiziert?",
      "a": [
        "Etwa 800 bis 1.000 verschiedene flüchtige Verbindungen",
        "Genau 12 bis 15 einzelne chemische Grundsubstanzen",
        "Rund 45 bis 60 reine Zucker- und Salzverbindungen",
        "Über 250.000 eigenständige Alkaloid-Moleküle"
      ],
      "correctIndex": 0,
      "explanation": "Gerösteter Kaffee zählt zu den aromatisch komplexesten Lebensmitteln der Welt; von den rund 800 bis 1.000 identifizierten Volatilen prägen etwa 25 bis 40 den Hauptduft besonders stark.",
      "exp": "Gerösteter Kaffee zählt zu den aromatisch komplexesten Lebensmitteln der Welt; von den rund 800 bis 1.000 identifizierten Volatilen prägen etwa 25 bis 40 den Hauptduft besonders stark."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche typischen Aromanoten erzeugen Pyrazine in geröstetem Kaffee?",
      "a": [
        "Frische Noten von weißem Pfirsich, Jasmin und Bergamotte",
        "Kühle Eindrücke von Eukalyptus, Kampfer und Minze",
        "Nussige, geröstete, erdige und kakaohaltige Eindrücke",
        "Rein salzige und mineralische Noten ohne Eigenduft"
      ],
      "correctIndex": 2,
      "explanation": "Pyrazine sind stickstoffhaltige Ringverbindungen aus der Maillard- und Strecker-Reaktion; sie liefern klassische Noten von Haselnuss, gerösteten Mandeln, Kakao und Brotkruste.",
      "exp": "Pyrazine sind stickstoffhaltige Ringverbindungen aus der Maillard- und Strecker-Reaktion; sie liefern klassische Noten von Haselnuss, gerösteten Mandeln, Kakao und Brotkruste."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Duftfamilie prägen Furane und Furanone (wie Furaneol) im Kaffeearoma?",
      "a": [
        "Scharfe, medizinische Noten von Jod und Desinfektionsmittel",
        "Süße, karamellige und malzige Zuckeraromen",
        "Streng schwefelige Gerüche nach faulen Eiern und Knoblauch",
        "Grün-grasige Noten von frischem Heu und rohen Erbsen"
      ],
      "correctIndex": 1,
      "explanation": "Furane und Furanone entstehen beim thermischen Abbau von Zuckern und verleihen geröstetem Kaffee warme, süße Aromen von Karamell, Zuckerwatte und getoastetem Malz.",
      "exp": "Furane und Furanone entstehen beim thermischen Abbau von Zuckern und verleihen geröstetem Kaffee warme, süße Aromen von Karamell, Zuckerwatte und getoastetem Malz."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Schwefelverbindung gilt als Schlüsselaroma für den typischen Duft von frisch geröstetem Kaffee?",
      "a": [
        "Reine Zitronensäure in kristalliner Trockenform",
        "Gewöhnliches Natriumchlorid aus der Zellwand",
        "Unveränderte Rohkaffee-Zellulose nach der Trocknung",
        "2-Furfurylthiol (FFT) schon in winzigsten Spuren"
      ],
      "correctIndex": 3,
      "explanation": "2-Furfurylthiol besitzt eine extrem niedrige Geruchsschwelle im Nanogrammbereich und sorgt maßgeblich für das unverwechselbare Aroma von frisch geröstetem und gemahlenem Kaffee.",
      "exp": "2-Furfurylthiol besitzt eine extrem niedrige Geruchsschwelle im Nanogrammbereich und sorgt maßgeblich für das unverwechselbare Aroma von frisch geröstetem und gemahlenem Kaffee."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche beiden Diterpene kommen in den natürlichen Kaffeeölen (Lipiden) vor?",
      "a": [
        "Asparagin und Saccharose in wasserlöslicher Form",
        "Theobromin und Capsaicin aus der äußeren Schale",
        "Cafestol und Kahweol in der Lipidfraktion der Bohne",
        "Lactose und Fructose aus der Maillard-Phase"
      ],
      "correctIndex": 2,
      "explanation": "Cafestol und Kahweol sind fettlösliche Diterpene im Kaffeeöl; die Lipide tragen erheblich zum satten Mundgefühl bei und dienen als wichtige Träger für fettlösliche Aromastoffe.",
      "exp": "Cafestol und Kahweol sind fettlösliche Diterpene im Kaffeeöl; die Lipide tragen erheblich zum satten Mundgefühl bei und dienen als wichtige Träger für fettlösliche Aromastoffe."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Funktionen erfüllen Melanoidine in geröstetem Kaffee?",
      "a": [
        "Sie geben braune Farbe, vollen Körper und antioxidative Wirkung",
        "Sie bleichen die Bohnen und senken die Viskosität auf Wasserlevel",
        "Sie ersetzen beim Rösten das gesamte enthaltene Koffein",
        "Sie verhindern vollständig das Lösen von Säuren im Wasser"
      ],
      "correctIndex": 0,
      "explanation": "Melanoidine sind hochmolekulare braune Polymere der Maillard-Reaktion, die bis zu 25 % der Trockenmasse von Röstkaffee ausmachen, Farbe und Körper liefern und Aromen binden.",
      "exp": "Melanoidine sind hochmolekulare braune Polymere der Maillard-Reaktion, die bis zu 25 % der Trockenmasse von Röstkaffee ausmachen, Farbe und Körper liefern und Aromen binden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum ist ein hoher Saccharosegehalt im Rohkaffee für die Röstchemie so wertvoll?",
      "a": [
        "Weil Saccharose den Röstvorgang komplett ohne Hitze startet",
        "Weil sie als Basis für Karamellisierung, Süße und Säuren dient",
        "Weil sie das Platzen der Bohnen beim First Crack verhindert",
        "Weil sie alle unerwünschten Röstfehler sofort neutralisiert"
      ],
      "correctIndex": 1,
      "explanation": "Saccharose zersetzt sich beim Rösten schnell und liefert Bausteine für süße Karamell-Aromen sowie angenehme organische Säuren, was komplexe, ausgewogene Tassen begünstigt.",
      "exp": "Saccharose zersetzt sich beim Rösten schnell und liefert Bausteine für süße Karamell-Aromen sowie angenehme organische Säuren, was komplexe, ausgewogene Tassen begünstigt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie verhält sich der Gehalt an Acrylamid im Kaffee bei unterschiedlich starken Röstgraden?",
      "a": [
        "Er ist in ungeröstetem Rohkaffee am allerhöchsten",
        "Er steigt bis zum tiefschwarzen Italian Roast immer weiter an",
        "Er entsteht überhaupt erst nach dem Mahlen an der Luft",
        "Er bildet sich früh und sinkt bei sehr dunklen Röstungen wieder"
      ],
      "correctIndex": 3,
      "explanation": "Acrylamid entsteht als Nebenprodukt der Maillard-Reaktion aus Asparagin und Zuckern im frühen Röststadium, wird aber bei längerer, dunklerer Röstung thermisch wieder abgebaut.",
      "exp": "Acrylamid entsteht als Nebenprodukt der Maillard-Reaktion aus Asparagin und Zuckern im frühen Röststadium, wird aber bei längerer, dunklerer Röstung thermisch wieder abgebaut."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welches Gas entweicht hauptsächlich während der Entgasungsphase (Degassing) nach dem Rösten?",
      "a": [
        "Reiner Sauerstoff aus der äußeren Kühlluft",
        "Kohlendioxid (CO2) aus den Röstprozessen",
        "Flüssiger Stickstoff aus der Verpackungsanlage",
        "Wasserstoffgas aus dem Zerfall von Koffein"
      ],
      "correctIndex": 1,
      "explanation": "Durch Maillard-Reaktionen und Pyrolyse bildet sich viel CO2 in den Poren der Röstbohne, das über Tage bis Wochen allmählich ausgast und in der ersten Zeit die Aromen schützt.",
      "exp": "Durch Maillard-Reaktionen und Pyrolyse bildet sich viel CO2 in den Poren der Röstbohne, das über Tage bis Wochen allmählich ausgast und in der ersten Zeit die Aromen schützt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchen Zweck erfüllt das Einweg-Aromaschutzventil an modernen Kaffeebeuteln?",
      "a": [
        "Es lässt frischen Sauerstoff hinein, um den Kaffee nachreifen zu lassen",
        "Es pumpt aktiv Feuchtigkeit in die Tüte für schwerere Bohnen",
        "Es lässt CO2 aus dem Beutel entweichen und sperrt Sauerstoff aus",
        "Es filtert beim Zusammendrücken Bitterstoffe aus den Bohnen"
      ],
      "correctIndex": 2,
      "explanation": "Ohne Einwegventil würden frisch verpackte Röstbohnen den Beutel durch das entweichende CO2 aufblähen und zum Platzen bringen, während das Ventil gleichzeitig oxidierenden Sauerstoff abhält.",
      "exp": "Ohne Einwegventil würden frisch verpackte Röstbohnen den Beutel durch das entweichende CO2 aufblähen und zum Platzen bringen, während das Ventil gleichzeitig oxidierenden Sauerstoff abhält."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche beiden Hauptprozesse lassen gerösteten Kaffee mit der Zeit alt und schal schmecken?",
      "a": [
        "Verlust flüchtiger Aromen sowie Oxidation der Kaffeeöle",
        "Stetige Zunahme von Koffein und Neubildung von Fruchtsäuren",
        "Nachdunkeln der Zellulose und Anstieg des CO2-Drucks",
        "Spontane Umwandlung von Lipiden in frische Blütenaromen"
      ],
      "correctIndex": 0,
      "explanation": "Staling entsteht durch das Entweichen flüchtiger Duftstoffe und die Reaktion von Sauerstoff mit Lipiden und Thiolen, was zu flachen, pappigen und ranzigen Noten führt.",
      "exp": "Staling entsteht durch das Entweichen flüchtiger Duftstoffe und die Reaktion von Sauerstoff mit Lipiden und Thiolen, was zu flachen, pappigen und ranzigen Noten führt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum verliert gemahlener Kaffee seine Frische um ein Vielfaches schneller als ganze Bohnen?",
      "a": [
        "Weil das Mahlen sämtliches Koffein mechanisch zerstört",
        "Weil die riesige Oberfläche Entgasung und Oxidation beschleunigt",
        "Weil gemahlener Kaffee sofort auf über 150 °C erhitzt wird",
        "Weil ganze Bohnen überhaupt kein Sauerstoffmolekül durchlassen"
      ],
      "correctIndex": 1,
      "explanation": "Beim Mahlen wird die zugängliche Oberfläche drastisch vergrößert, sodass ein Großteil der flüchtigen Aromastoffe und des schützenden CO2 innerhalb von Minuten entweicht.",
      "exp": "Beim Mahlen wird die zugängliche Oberfläche drastisch vergrößert, sodass ein Großteil der flüchtigen Aromastoffe und des schützenden CO2 innerhalb von Minuten entweicht."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Lagerbedingungen erhalten das Aroma von gerösteten Kaffeebohnen am zuverlässigsten?",
      "a": [
        "In einer offenen Glasschale direkt auf der sonnigen Fensterbank",
        "Unverpackt im Kühlschrank neben aromatischem Käse und Gemüse",
        "Luftdicht, lichtgeschützt, trocken und bei stabil kühler Temperatur",
        "Über einer warmen Heizung in einem luftdurchlässigen Stoffbeutel"
      ],
      "correctIndex": 2,
      "explanation": "Sauerstoff, Licht, Wärme und Feuchtigkeit sind die vier Hauptfeinde von Röstkaffee; ein offener Kühlschrank schadet zusätzlich durch Kondenswasser und Fremdgerüche.",
      "exp": "Sauerstoff, Licht, Wärme und Feuchtigkeit sind die vier Hauptfeinde von Röstkaffee; ein offener Kühlschrank schadet zusätzlich durch Kondenswasser und Fremdgerüche."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was bewirkt das sachgerechte, luftdicht vakuumierte Einfrieren von geröstetem Kaffee?",
      "a": [
        "Es zerstört alle Säuren und färbt die Bohnen innerhalb von Tagen weiß",
        "Es verdoppelt den CO2-Verlust und macht die Öle sofort ranzig",
        "Es erhöht die Restfeuchte der Bohnen auf über 30 Prozent",
        "Es verlangsamt chemische Alterung und Oxidation ganz erheblich"
      ],
      "correctIndex": 3,
      "explanation": "Bei rund -18 °C laufen Alterungs- und Oxidationsprozesse drastisch langsamer ab; wichtig ist luftdichtes Portionieren, damit beim Öffnen kein Kondenswasser an kalten Bohnen entsteht.",
      "exp": "Bei rund -18 °C laufen Alterungs- und Oxidationsprozesse drastisch langsamer ab; wichtig ist luftdichtes Portionieren, damit beim Öffnen kein Kondenswasser an kalten Bohnen entsteht."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie funktioniert die Entkoffeinierung beim chemiefreien „Swiss Water Process“?",
      "a": [
        "Mit gesättigtem Rohkaffee-Extrakt (GCE) und Aktivkohlefiltern",
        "Mit flüssigem Ammoniak bei über 300 °C in der Rösttrommel",
        "Durch reines Auswaschen gerösteter Bohnen mit kaltem Leitungswasser",
        "Durch mechanisches Abschleifen der äußeren koffeinhaltigen Haut"
      ],
      "correctIndex": 0,
      "explanation": "Der Green Coffee Extract ist mit allen löslichen Aromastoffen außer Koffein gesättigt, sodass per Osmose gezielt nur Koffein aus den Rohbohnen diffundiert und per Aktivkohle entfernt wird.",
      "exp": "Der Green Coffee Extract ist mit allen löslichen Aromastoffen außer Koffein gesättigt, sodass per Osmose gezielt nur Koffein aus den Rohbohnen diffundiert und per Aktivkohle entfernt wird."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welches Lösungsmittel kommt beim sogenannten „Sugarcane“- bzw. EA-Entkoffeinierungsverfahren zum Einsatz?",
      "a": [
        "Reines Olivenöl aus kaltgepressten Fruchtkernen",
        "Synthetische Schwefelsäure in hochkonzentrierter Lösung",
        "Ethylacetat aus fermentiertem Zuckerrohr",
        "Flüssiges Ethanol aus destillierter Gerstenmaische"
      ],
      "correctIndex": 2,
      "explanation": "Ethylacetat (EA) kommt natürlich in reifen Früchten vor und wird für dieses Verfahren aus vergorenem Zuckerrohr gewonnen; es bindet Koffein selektiv und verdampft beim Dämpfen und Rösten.",
      "exp": "Ethylacetat (EA) kommt natürlich in reifen Früchten vor und wird für dieses Verfahren aus vergorenem Zuckerrohr gewonnen; es bindet Koffein selektiv und verdampft beim Dämpfen und Rösten."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchen besonderen Vorteil bietet die Entkoffeinierung mit überkritischem CO2?",
      "a": [
        "Sie benötigt weder Druck noch Wasser und röstet gleichzeitig",
        "Sie entfernt gezielt auch alle Säuren und Bitterstoffe komplett",
        "Sie färbt die Rohbohnen bereits vor dem Rösten tiefbraun",
        "Sie löst Koffein hochselektiv und schont Aromavorstufen"
      ],
      "correctIndex": 3,
      "explanation": "Unter hohem Druck (ca. 250–300 bar) verhält sich überkritisches CO2 wie ein hochselektives Lösungsmittel, das Koffein aus gedämpften Rohbohnen zieht, ohne Zucker oder Proteine stark anzugreifen.",
      "exp": "Unter hohem Druck (ca. 250–300 bar) verhält sich überkritisches CO2 wie ein hochselektives Lösungsmittel, das Koffein aus gedämpften Rohbohnen zieht, ohne Zucker oder Proteine stark anzugreifen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum bleibt beim Dichlormethan-Verfahren (Methylenchlorid) nach dem Rösten kaum Lösungsmittel zurück?",
      "a": [
        "Weil es sich beim Rösten vollständig in reines Koffein umwandelt",
        "Weil es schon um 40 °C siedet und beim Rösten verdampft",
        "Weil es magnetisch aus den getrockneten Rohbohnen gezogen wird",
        "Weil es nur auf die Verpackung und nie auf die Bohnen aufgetragen wird"
      ],
      "correctIndex": 1,
      "explanation": "Dichlormethan besitzt einen sehr niedrigen Siedepunkt von knapp 40 °C; nach dem Dämpfen und spätestens bei Rösttemperaturen um 200 °C verflüchtigt es sich weit unter die gesetzlichen Grenzwerte.",
      "exp": "Dichlormethan besitzt einen sehr niedrigen Siedepunkt von knapp 40 °C; nach dem Dämpfen und spätestens bei Rösttemperaturen um 200 °C verflüchtigt es sich weit unter die gesetzlichen Grenzwerte."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie hoch darf der Restkoffeingehalt in entkoffeiniertem Röstkaffee laut EU-Richtlinie maximal sein?",
      "a": [
        "Maximal 0,1 Prozent Koffein bezogen auf die Trockenmasse",
        "Maximal 1,0 Prozent Koffein bezogen auf das Frischgewicht",
        "Exakt 0,000 Prozent ohne jede messbare Restspur",
        "Maximal 0,5 Prozent Koffein nach dem ersten Aufbrühen"
      ],
      "correctIndex": 0,
      "explanation": "In der EU darf entkoffeinierter Röstkaffee höchstens 0,1 % Koffein in der Trockenmasse enthalten (etwa 97 % bis 99 % Reduktion), bei löslichem Kaffeeextrakt liegt die Grenze bei 0,3 %.",
      "exp": "In der EU darf entkoffeinierter Röstkaffee höchstens 0,1 % Koffein in der Trockenmasse enthalten (etwa 97 % bis 99 % Reduktion), bei löslichem Kaffeeextrakt liegt die Grenze bei 0,3 %."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Ab welcher Gesamtpunktzahl auf der 100-Punkte-Skala der SCA gilt ein Kaffee als „Specialty Coffee“?",
      "a": [
        "Ab mindestens 65,00 Punkten ohne sichtbare Bruchbohnen",
        "Ab mindestens 90,00 Punkten bei sehr dunkler Röstung",
        "Ab mindestens 70,00 Punkten im Mittel zweier Verkoster",
        "Ab mindestens 80,00 Punkten auf dem SCA-Cupping-Bogen"
      ],
      "correctIndex": 3,
      "explanation": "Nach dem Standard der Specialty Coffee Association (SCA) beginnt Spezialitätenkaffee bei 80,00 Punkten; Bewertungen ab 85 Punkten gelten als exzellent, ab 90 Punkten als herausragend.",
      "exp": "Nach dem Standard der Specialty Coffee Association (SCA) beginnt Spezialitätenkaffee bei 80,00 Punkten; Bewertungen ab 85 Punkten gelten als exzellent, ab 90 Punkten als herausragend."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Dosierung und Wassertemperatur sieht das klassische SCA-Cupping-Protokoll vor?",
      "a": [
        "Etwa 20 g Kaffee auf 150 ml Wasser bei kochenden 100 °C",
        "Etwa 8,25 g Kaffee auf 150 ml Wasser bei rund 93 °C",
        "Etwa 4,0 g Kaffee auf 250 ml Wasser bei lauwarmen 75 °C",
        "Etwa 15 g Kaffee auf 100 ml Wasser bei eisgekühlten 15 °C"
      ],
      "correctIndex": 1,
      "explanation": "Das SCA-Protokoll nutzt ein Verhältnis von 8,25 g (±0,25 g) pro 150 ml Wasser (ca. 55 g/L) bei 93 °C, damit verschiedene Kaffees weltweit unter reproduzierbaren Bedingungen verglichen werden.",
      "exp": "Das SCA-Protokoll nutzt ein Verhältnis von 8,25 g (±0,25 g) pro 150 ml Wasser (ca. 55 g/L) bei 93 °C, damit verschiedene Kaffees weltweit unter reproduzierbaren Bedingungen verglichen werden."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Worin besteht beim SCA-Cupping der Unterschied zwischen „Fragrance“ und „Aroma“?",
      "a": [
        "Fragrance beschreibt den Geschmack, Aroma beschreibt den Körper",
        "Fragrance gilt für dunkle Röstungen, Aroma nur für helle Röstungen",
        "Fragrance ist der Duft des trockenen Mahlguts, Aroma der nasse Duft",
        "Fragrance wird kalt bewertet, Aroma erst nach dem kompletten Abkühlen"
      ],
      "correctIndex": 2,
      "explanation": "Verkoster riechen zuerst an dem frisch gemahlenen trockenen Kaffee (Fragrance) und beurteilen nach dem Aufgießen sowie beim Brechen der Kruste die freigesetzten nassen Düfte (Aroma).",
      "exp": "Verkoster riechen zuerst an dem frisch gemahlenen trockenen Kaffee (Fragrance) und beurteilen nach dem Aufgießen sowie beim Brechen der Kruste die freigesetzten nassen Düfte (Aroma)."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was geschieht beim sogenannten „Brechen der Kruste“ (Breaking the Crust) nach vier Minuten Ziehzeit?",
      "a": [
        "Man gießt den gesamten Kaffee durch einen feinen Papierfilter ab",
        "Man streut eine Prise Zucker auf die schwimmende Kaffeeschicht",
        "Man schiebt die Kaffeekruste mit dem Löffel weg und riecht intensiv",
        "Man kühlt die Schale sofort mit Eiswürfeln auf unter 30 °C herunter"
      ],
      "correctIndex": 2,
      "explanation": "Nach 4 Minuten wird die schwimmende Kaffeekruste dreimal sanft mit dem Cupping-Löffel durchbrochen, während die Nase direkt über der Schale die geballten flüchtigen Aromen aufnimmt.",
      "exp": "Nach 4 Minuten wird die schwimmende Kaffeekruste dreimal sanft mit dem Cupping-Löffel durchbrochen, während die Nase direkt über der Schale die geballten flüchtigen Aromen aufnimmt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum schlürfen Verkoster den Kaffee beim Cupping lautstark vom Löffel?",
      "a": [
        "Um den Kaffee mit Luft zu zerstäuben und alle Aromen zu erfassen",
        "Um den Schaum wegzublasen und den Löffel schneller zu leeren",
        "Um die Flüssigkeit im Mund auf über 90 °C aufzuwärmen",
        "Um die Säure chemisch mit dem Luftsauerstoff zu neutralisieren"
      ],
      "correctIndex": 0,
      "explanation": "Durch das kräftige Schlürfen wird der Kaffee fein im gesamten Mundraum verteilt und mit Luft vermischt, sodass flüchtige Aromen optimal über den Rachenraum zur Riechschleimhaut steigen.",
      "exp": "Durch das kräftige Schlürfen wird der Kaffee fein im gesamten Mundraum verteilt und mit Luft vermischt, sodass flüchtige Aromen optimal über den Rachenraum zur Riechschleimhaut steigen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Rolle spielt das retronasale Riechen bei der Wahrnehmung von „Flavor“ (Aroma im Mund)?",
      "a": [
        "Es misst ausschließlich die Temperatur und Viskosität auf den Lippen",
        "Es leitet Aromen vom Rachen zur Nase und prägt Flavor",
        "Es blockiert bittere Rezeptoren auf der Zunge beim Schlucken",
        "Es spielt bei Kaffee keine Rolle, da nur die Zunge Aromen erkennt"
      ],
      "correctIndex": 1,
      "explanation": "Die Zunge unterscheidet nur Grundgeschmacksarten (süß, sauer, bitter, salzig, umami); fruchtige, florale oder schokoladige Kaffeenoten entstehen überwiegend durch retronasales Riechen.",
      "exp": "Die Zunge unterscheidet nur Grundgeschmacksarten (süß, sauer, bitter, salzig, umami); fruchtige, florale oder schokoladige Kaffeenoten entstehen überwiegend durch retronasales Riechen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Warum wird ein Kaffee beim professionellen Cupping in mehreren Temperaturphasen von heiß bis kühl verkostet?",
      "a": [
        "Weil Kaffee erst bei exakt 10 °C überhaupt Geschmack entwickelt",
        "Weil sich heißer Kaffee nicht vom Löffel aufnehmen lässt",
        "Weil das Koffein erst beim Abkühlen nach 30 Minuten wirkt",
        "Weil Säure, Süße und Defekte kühler klarer hervortreten"
      ],
      "correctIndex": 3,
      "explanation": "Hohe Hitze dämpft die Geschmackswahrnehmung; während der Kaffee von etwa 70 °C auf 35 °C abkühlt, zeigen sich Balance, Süße, Nachgeschmack und eventuelle Fehler deutlich transparenter.",
      "exp": "Hohe Hitze dämpft die Geschmackswahrnehmung; während der Kaffee von etwa 70 °C auf 35 °C abkühlt, zeigen sich Balance, Süße, Nachgeschmack und eventuelle Fehler deutlich transparenter."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was bewertet das Kriterium „Clean Cup“ auf dem klassischen SCA-Cupping-Bogen?",
      "a": [
        "Die Freiheit von Fremdgeschmäckern und störenden Defekten",
        "Die Sauberkeit der verwendeten Porzellanschalen nach dem Spülen",
        "Die Helligkeit der Kaffeefarbe im Vergleich zu klarem Wasser",
        "Das vollständige Fehlen von jeglicher Säure in der Tasse"
      ],
      "correctIndex": 0,
      "explanation": "„Clean Cup“ prüft vom ersten Schluck bis zum Abgang, ob der Kaffee frei von negativen, unsauberen oder fehlerhaften Eindrücken wie Muffigkeit, Gärung oder Phenolnoten ist.",
      "exp": "„Clean Cup“ prüft vom ersten Schluck bis zum Abgang, ob der Kaffee frei von negativen, unsauberen oder fehlerhaften Eindrücken wie Muffigkeit, Gärung oder Phenolnoten ist."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was prüft die internationale „Q-Grader“-Zertifizierung des Coffee Quality Institute (CQI)?",
      "a": [
        "Die maximale Röstgeschwindigkeit an Großindustrie-Trommelröstern",
        "Die kaufmännische Buchhaltung von internationalen Kaffeehändlern",
        "Die kalibrierte Sensorik-Kompetenz von Kaffeeverkostern",
        "Die handwerkliche Reparatur von Kaffeeverpackungsmaschinen"
      ],
      "correctIndex": 2,
      "explanation": "Q-Grader bestehen über 19 anspruchsvolle Prüfungen – darunter Triangulationen, Geruchsidentifikation, Erkennen organischer Säuren, Rohkaffee-Defekte und kalibriertes Cupping.",
      "exp": "Q-Grader bestehen über 19 anspruchsvolle Prüfungen – darunter Triangulationen, Geruchsidentifikation, Erkennen organischer Säuren, Rohkaffee-Defekte und kalibriertes Cupping."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie läuft ein klassischer Dreieckstest (Triangulation) in der Kaffeesensorik ab?",
      "a": [
        "Man vergleicht drei verschiedene Röstgrade und sortiert sie nach Farbe",
        "Man findet aus drei Tassen die eine abweichende Probe heraus",
        "Man bewertet einen Kaffee genau dreimal hintereinander im Abstand von einer Stunde",
        "Man mischt drei Kaffeesorten im gleichen Verhältnis in einer Schale"
      ],
      "correctIndex": 1,
      "explanation": "Bei der Triangulation stehen drei kodierte Tassen bereit – zwei sind identisch, eine ist anders; der Verkoster muss die abweichende Tasse rein sensorisch identifizieren.",
      "exp": "Bei der Triangulation stehen drei kodierte Tassen bereit – zwei sind identisch, eine ist anders; der Verkoster muss die abweichende Tasse rein sensorisch identifizieren."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welchem Zweck dient das SCA Coffee Taster's Flavor Wheel gemeinsam mit dem WCR Sensory Lexicon?",
      "a": [
        "Es legt gesetzliche Höchstpreise für bestimmte Aromarichtungen fest",
        "Es ersetzt die chemische Analyse von Koffein in der Qualitätskontrolle",
        "Es berechnet automatisch die optimale Röstzeit jeder Kaffeesorte",
        "Es bietet eine standardisierte, hierarchische Sprache für Kaffeearomen"
      ],
      "correctIndex": 3,
      "explanation": "Das Aromarad ordnet Sinneseindrücke von groben Kategorien (z. B. Fruchtig) bis zu präzisen Deskriptoren (z. B. Blaubeere), verknüpft mit objektiven Referenzstandards aus dem Sensory Lexicon.",
      "exp": "Das Aromarad ordnet Sinneseindrücke von groben Kategorien (z. B. Fruchtig) bis zu präzisen Deskriptoren (z. B. Blaubeere), verknüpft mit objektiven Referenzstandards aus dem Sensory Lexicon."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Woran erkennt man einen „Quaker“ nach dem Rösten und wie schmeckt dieser Defekt in der Tasse?",
      "a": [
        "An einer tiefschwarzen, öligen Oberfläche und intensivem Schokoladenduft",
        "An einem hohlen Kern mit ausgeprägter, spritziger Zitrusfruchtsäure",
        "An einer blassen Bohne mit pappigem Erdnuss- oder Getreideton",
        "An einer doppelten Mittelfurche mit besonders süßem Honigaroma"
      ],
      "correctIndex": 2,
      "explanation": "Quaker sind unreife Bohnen mit sehr geringem Zuckergehalt; sie bräunen bei der Maillard-Reaktion kaum, bleiben deutlich heller als die Charge und erzeugen trockene, pappige Fehltöne.",
      "exp": "Quaker sind unreife Bohnen mit sehr geringem Zuckergehalt; sie bräunen bei der Maillard-Reaktion kaum, bleiben deutlich heller als die Charge und erzeugen trockene, pappige Fehltöne."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Was versteht man unter dem Röstfehler „Tipping“?",
      "a": [
        "Verkohlte Bohnenspitzen durch zu starke Hitzezufuhr",
        "Das versehentliche Umkippen des Kühlsiebs vor dem Auswurf",
        "Eine besonders gleichmäßige Bräunung an beiden Bohnenenden",
        "Das Herausfallen einzelner Silberhäutchen aus dem Zyklon"
      ],
      "correctIndex": 0,
      "explanation": "Tipping entsteht, wenn zu viel Wärme zu schnell auf die empfindlichen Enden der Bohne einwirkt – oft durch überhöhte Brennerleistung oder Einfülltemperatur – und hinterlässt bittere Brandnoten.",
      "exp": "Tipping entsteht, wenn zu viel Wärme zu schnell auf die empfindlichen Enden der Bohne einwirkt – oft durch überhöhte Brennerleistung oder Einfülltemperatur – und hinterlässt bittere Brandnoten."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wodurch entsteht der Röstfehler „Scorching“ (Anbrennen) auf der flachen Bohnenseite?",
      "a": [
        "Durch zu schnelles Abkühlen der Bohnen direkt nach dem Auswurf",
        "Durch eine zu niedrige Trommeltemperatur unterhalb von 120 °C",
        "Durch das Fehlen von Sauerstoff während der Lagerung im Beutel",
        "Durch zu heiße Trommelwand oder zu langsame Drehzahl"
      ],
      "correctIndex": 3,
      "explanation": "Bei zu hoher Einfülltemperatur oder zu geringer Trommelbewegung verbrennen die flachen Bohnenseiten punktuell an der heißen Metallwand, was rauchige, aschige Off-Flavors erzeugt.",
      "exp": "Bei zu hoher Einfülltemperatur oder zu geringer Trommelbewegung verbrennen die flachen Bohnenseiten punktuell an der heißen Metallwand, was rauchige, aschige Off-Flavors erzeugt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Wie äußert sich der Röstfehler „Baked“ (verbackener Kaffee) geschmacklich in der Tasse?",
      "a": [
        "Durch extreme Spritzigkeit, grüne Erbsennoten und stechende Säure",
        "Durch flache, brotige und pappige Noten mit fehlender Süße",
        "Durch einen intensiven Geruch nach roher Kartoffelschale",
        "Durch außergewöhnlich viel Jasmin- und Bergamotte-Aroma"
      ],
      "correctIndex": 1,
      "explanation": "Wird die Röstung zu sehr in die Länge gezogen oder stagniert die Rate of Rise (Stalling), verliert der Kaffee seine Lebendigkeit und schmeckt stumpf, trocken und brotig.",
      "exp": "Wird die Röstung zu sehr in die Länge gezogen oder stagniert die Rate of Rise (Stalling), verliert der Kaffee seine Lebendigkeit und schmeckt stumpf, trocken und brotig."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Aromen deuten beim Cupping auf eine unterentwickelte (underdeveloped) Röstung hin?",
      "a": [
        "Grasige, heuartige, adstringierende und leicht getreidige Noten",
        "Dunkle Zartbitterschokolade, Tabak und starkes Lagerfeueraroma",
        "Ausgewogene Karamellsüße mit samtigem Körper und langem Abgang",
        "Starke medizinische Jod- und Desinfektionsmittel-Eindrücke"
      ],
      "correctIndex": 0,
      "explanation": "Erhält das Bohneninnere zu wenig Wärmeenergie oder Entwicklungszeit, bleiben Maillard- und Karamellisierungsreaktionen unvollständig, was zu rohen, grasigen und adstringierenden Noten führt.",
      "exp": "Erhält das Bohneninnere zu wenig Wärmeenergie oder Entwicklungszeit, bleiben Maillard- und Karamellisierungsreaktionen unvollständig, was zu rohen, grasigen und adstringierenden Noten führt."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welche Substanz verursacht den gefürchteten „Kartoffeldefekt“ (Potato Defect) bei einzelnen Bohnen?",
      "a": [
        "Überschüssiges Koffein nach einer besonders kurzen Trocknung",
        "Reine Phosphorsäure aus mineralreichen Vulkanböden",
        "2-Isopropyl-3-methoxypyrazin infolge einer Bakterieninfektion",
        "Verbranntes Bohnenöl nach dem Überschreiten von 240 °C"
      ],
      "correctIndex": 2,
      "explanation": "Bakterien dringen oft über Insektenstiche (Antestia-Wanze) in die Kirsche ein und bilden 2-Isopropyl-3-methoxypyrazin; schon eine einzige betroffene Bohne lässt das Mahlgut streng nach roher Kartoffel riechen.",
      "exp": "Bakterien dringen oft über Insektenstiche (Antestia-Wanze) in die Kirsche ein und bilden 2-Isopropyl-3-methoxypyrazin; schon eine einzige betroffene Bohne lässt das Mahlgut streng nach roher Kartoffel riechen."
    },
    {
      "cat": "kaffee_sensorik",
      "q": "Welcher typische Fehlton kennzeichnet den sogenannten „Rioy“- bzw. Phenol-Defekt (oft durch TCA)?",
      "a": [
        "Eine angenehme, süße Note von Karamell und reifer Mango",
        "Ein frischer Duft nach gerösteten Haselnüssen und Kakao",
        "Eine harmlose, leichte Brotkrustennote nach langer Lagerung",
        "Ein stechender, medizinischer Jod-, Pflaster- und Muffgeruch"
      ],
      "correctIndex": 3,
      "explanation": "Der Rioy-Defekt wird maßgeblich durch 2,4,6-Trichloranisol (TCA) aus mikrobiellem Abbau hervorgerufen; der medizinisch-jodige Fehlton überlagert sofort die gesamte Tasse und gilt als schwerer Defekt.",
      "exp": "Der Rioy-Defekt wird maßgeblich durch 2,4,6-Trichloranisol (TCA) aus mikrobiellem Abbau hervorgerufen; der medizinisch-jodige Fehlton überlagert sofort die gesamte Tasse und gilt als schwerer Defekt."
    }
  ];
  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('kaffee_sensorik', DATA);
  }
})();
