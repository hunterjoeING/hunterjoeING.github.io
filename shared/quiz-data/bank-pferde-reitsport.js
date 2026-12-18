// Unified quiz bank for "pferde_reitsport" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "pferde_reitsport",
      "q": "Welche offiziellen Abmessungen besitzt ein großes Dressurviereck für Prüfungen ab der Klasse M bis zum Grand Prix?",
      "a": [
        "20 mal 60 Meter",
        "20 mal 40 Meter",
        "25 mal 65 Meter",
        "30 mal 60 Meter"
      ],
      "correctIndex": 0,
      "explanation": "Während Prüfungen bis Klasse L häufig auf dem kleinen 20×40-Meter-Viereck geritten werden, verlangen höhere Klassen und internationale Turniere stets das große 20×60-Meter-Viereck.",
      "exp": "Während Prüfungen bis Klasse L häufig auf dem kleinen 20×40-Meter-Viereck geritten werden, verlangen höhere Klassen und internationale Turniere stets das große 20×60-Meter-Viereck."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man in der Hohen Schule der Dressur den höchst versammelten, erhabenen Trab auf der Stelle?",
      "a": [
        "Passage",
        "Piaffe",
        "Levade",
        "Pirouette"
      ],
      "correctIndex": 1,
      "explanation": "In der Piaffe tritt das Pferd im Zweitakt federnd und mit starker Hankenbeugung auf der Stelle – der nahtlose Übergang zwischen Piaffe und Passage gilt als Königsdisziplin im Grand Prix.",
      "exp": "In der Piaffe tritt das Pferd im Zweitakt federnd und mit starker Hankenbeugung auf der Stelle – der nahtlose Übergang zwischen Piaffe und Passage gilt als Königsdisziplin im Grand Prix."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was unterscheidet die Dressurlektion Passage wesentlich von der Piaffe?",
      "a": [
        "Sie wird im Viertakt geritten",
        "Sie findet im Handgalopp statt",
        "Sie erfolgt mit Raumgewinn nach vorn",
        "Sie wird ohne Zügelkontakt gezeigt"
      ],
      "correctIndex": 2,
      "explanation": "Die Passage ist ein extrem versammelter, schwebender Trab vorwärts mit verlängerter Schwebephase und ausdrucksvoller Knieaktion; im Grand Prix folgt sie häufig direkt auf die Piaffe.",
      "exp": "Die Passage ist ein extrem versammelter, schwebender Trab vorwärts mit verlängerter Schwebephase und ausdrucksvoller Knieaktion; im Grand Prix folgt sie häufig direkt auf die Piaffe."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie lautet der klassische deutsche Merkspruch für die acht äußeren Bahnpunkte (A–K–E–H–C–M–B–F) eines 20×40-Meter-Vierecks?",
      "a": [
        "Alle kleinen Esel halten Cäsars Möhre besonders fest",
        "Alle klugen Elche hüpfen charmant mit braunen Fohlen",
        "Auf kurzen Etappen helfen coole Manöver beim Finish",
        "Alle Kühe essen Heu, chemische Milch bleibt frisch"
      ],
      "correctIndex": 3,
      "explanation": "Ob „Alle Kühe essen Heu...“ oder „Alle Kinder essen Hamburger...“: Die historische Buchstabenfolge stammt vermutlich von den alten königlichen Hofstallungen des kaiserlichen Reitstalls in Berlin.",
      "exp": "Ob „Alle Kühe essen Heu...“ oder „Alle Kinder essen Hamburger...“: Die historische Buchstabenfolge stammt vermutlich von den alten königlichen Hofstallungen des kaiserlichen Reitstalls in Berlin."
    },
    {
      "cat": "pferde_reitsport",
      "q": "In welche Richtung ist das Pferd bei einer korrekt gerittenen Dressur-Traversale gestellt und gebogen?",
      "a": [
        "In die Bewegungsrichtung nach vorn-seitwärts",
        "Gegen die Bewegungsrichtung zur Bande hin",
        "Geradeaus ohne jede seitliche Längsbiegung",
        "Abwechselnd bei jedem zweiten Galoppsprung"
      ],
      "correctIndex": 0,
      "explanation": "Im Gegensatz zum Schenkelweichen, bei dem das Pferd gegen die Bewegungsrichtung gestellt ist, schaut und biegt es sich in der Traversale in die Richtung, in die es seitwärts-vorwärts kreuzt.",
      "exp": "Im Gegensatz zum Schenkelweichen, bei dem das Pferd gegen die Bewegungsrichtung gestellt ist, schaut und biegt es sich in der Traversale in die Richtung, in die es seitwärts-vorwärts kreuzt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man den Seitengang entlang des Hufschlags, bei dem die Vorhand nach innen geführt wird, während die Hinterhand auf dem Hufschlag bleibt?",
      "a": [
        "Kruppeherein",
        "Schulterherein",
        "Kruppeheraus",
        "Schenkelweichen"
      ],
      "correctIndex": 1,
      "explanation": "Das Schulterherein gilt seit François Robichon de la Guérinière als „Mutter aller Lektionen“: Das innere Hinterbein tritt vermehrt unter den Schwerpunkt und fördert Tragkraft sowie Durchlässigkeit.",
      "exp": "Das Schulterherein gilt seit François Robichon de la Guérinière als „Mutter aller Lektionen“: Das innere Hinterbein tritt vermehrt unter den Schwerpunkt und fördert Tragkraft sowie Durchlässigkeit."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche anspruchsvolle Lektion des Grand Prix verlangt bis zu 15 fliegende Galoppwechsel unmittelbar von Sprung zu Sprung?",
      "a": [
        "Zweierwechsel-Serie",
        "Galopp-Zickzack-Traversale",
        "Einerwechsel-Serie",
        "Doppelte Galopppirouette"
      ],
      "correctIndex": 2,
      "explanation": "Bei den Einerwechseln (Tempi-Wechseln) springt das Pferd in jedem einzelnen Galoppsprung sauber vom Links- in den Rechtsgalopp und zurück – ein Zeichen höchster Balance und Hilfendurchlässigkeit.",
      "exp": "Bei den Einerwechseln (Tempi-Wechseln) springt das Pferd in jedem einzelnen Galoppsprung sauber vom Links- in den Rechtsgalopp und zurück – ein Zeichen höchster Balance und Hilfendurchlässigkeit."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie viele Strafpunkte erhält ein Paar im regulären Springreiten (Wertung A) für den Abwurf einer Hindernisstange?",
      "a": [
        "Zwei Strafpunkte",
        "Drei Strafpunkte",
        "Fünf Strafpunkte",
        "Vier Strafpunkte"
      ],
      "correctIndex": 3,
      "explanation": "Ein Abwurf schlägt nach FEI- und LPO-Reglement mit 4 Strafpunkten zu Buche; fällt ein Hindernis erst, nachdem das Paar die Ziellinie überquert hat, bleibt der Ritt dennoch fehlerfrei.",
      "exp": "Ein Abwurf schlägt nach FEI- und LPO-Reglement mit 4 Strafpunkten zu Buche; fällt ein Hindernis erst, nachdem das Paar die Ziellinie überquert hat, bleibt der Ritt dennoch fehlerfrei."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was ist im Springparcours ein Oxer?",
      "a": [
        "Ein Hochweitsprung aus zwei parallelen Ständern",
        "Ein Steilsprung direkt hinter einem Wassergraben",
        "Ein dreistufig ansteigendes Breitenhindernis",
        "Ein massiver Naturwall aus Rasen und Holz"
      ],
      "correctIndex": 0,
      "explanation": "Ein Oxer besteht aus zwei hintereinander aufgestellten Stangenelementen und fordert Höhe sowie Weite zugleich; ist die hintere Stange höher als die vordere, spricht man von einem gestaffelten Oxer.",
      "exp": "Ein Oxer besteht aus zwei hintereinander aufgestellten Stangenelementen und fordert Höhe sowie Weite zugleich; ist die hintere Stange höher als die vordere, spricht man von einem gestaffelten Oxer."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie bezeichnet man im Springsport eine dreifach treppenförmig nach hinten ansteigende Hochweit-Konstruktion, die in einem einzigen Satz übersprungen wird?",
      "a": [
        "Kombination",
        "Triplebarre",
        "Liverpool-Sprung",
        "Schweinerücken"
      ],
      "correctIndex": 1,
      "explanation": "Die Triplebarre besteht aus drei ansteigenden Stangenelementen, wirkt optisch imposant, lädt Pferde durch die schräge Linie aber oft besonders gut zum runden Basculieren ein.",
      "exp": "Die Triplebarre besteht aus drei ansteigenden Stangenelementen, wirkt optisch imposant, lädt Pferde durch die schräge Linie aber oft besonders gut zum runden Basculieren ein."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Konsequenz hat nach dem internationalen FEI-Reglement im Springreiten die zweite Verweigerung innerhalb desselben Umlaufs?",
      "a": [
        "Vier zusätzliche Zeitstrafpunkte",
        "Acht Strafpunkte und Weiterreiten",
        "Sofortiger Ausschluss des Paares",
        "Wiederholung der letzten Distanz"
      ],
      "correctIndex": 2,
      "explanation": "Die erste Verweigerung kostet 4 Strafpunkte, die zweite führt international sofort zum Ausschluss (während in nationalen Prüfungen niedriger Klassen teils erst nach der dritten Verweigerung ausgeschieden wird).",
      "exp": "Die erste Verweigerung kostet 4 Strafpunkte, die zweite führt international sofort zum Ausschluss (während in nationalen Prüfungen niedriger Klassen teils erst nach der dritten Verweigerung ausgeschieden wird)."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man im Springreiten einen schmalen Wassergraben, über dem zusätzlich ein Stangenhindernis aufgebaut ist?",
      "a": [
        "Kofferraum",
        "Wellenplanke",
        "Trockengraben",
        "Liverpool"
      ],
      "correctIndex": 3,
      "explanation": "Anders als beim offenen Wassergraben, bei dem nur die weiße Begrenzungslinie überflogen werden muss, fordert ein Liverpool eine saubere Flugkurve über Wasser und Stangen zugleich.",
      "exp": "Anders als beim offenen Wassergraben, bei dem nur die weiße Begrenzungslinie überflogen werden muss, fordert ein Liverpool eine saubere Flugkurve über Wasser und Stangen zugleich."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was versteht man im Springparcours unter einem sogenannten „In-Out“?",
      "a": [
        "Zwei Sprünge ohne Galoppsprung dazwischen",
        "Einen Sprung in und aus dem Wassergraben",
        "Eine Kombination aus drei Oxern in Reihe",
        "Einen Parcours mit wechselnder Richtung"
      ],
      "correctIndex": 0,
      "explanation": "Bei einem In-Out (etwa 3 bis 3,5 Meter Abstand) landet das Pferd nach dem ersten Sprung und drückt sich unmittelbar ohne dazwischenliegenden Galoppsprung wieder zum zweiten ab.",
      "exp": "Bei einem In-Out (etwa 3 bis 3,5 Meter Abstand) landet das Pferd nach dem ersten Sprung und drückt sich unmittelbar ohne dazwischenliegenden Galoppsprung wieder zum zweiten ab."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Aus welchen drei Teilprüfungen besteht die olympische Disziplin Vielseitigkeit (Eventing) in der klassischen Reihenfolge?",
      "a": [
        "Springen, Dressur und Geländeritt",
        "Dressur, Geländeritt und Springen",
        "Geländeritt, Dressur und Springen",
        "Dressur, Springen und Geländeritt"
      ],
      "correctIndex": 1,
      "explanation": "Erst zeigt das Pferd Durchlässigkeit in der Dressur, am nächsten Tag Mut und Ausdauer im Gelände und schließlich im abschließenden Springen Frische und Regenerationsfähigkeit nach einer Verfassungsprüfung.",
      "exp": "Erst zeigt das Pferd Durchlässigkeit in der Dressur, am nächsten Tag Mut und Ausdauer im Gelände und schließlich im abschließenden Springen Frische und Regenerationsfähigkeit nach einer Verfassungsprüfung."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche wichtige Sicherheitsfunktion übernehmen sogenannte MIM-Clips (Frangible Devices) an festen Geländehindernissen der Vielseitigkeit?",
      "a": [
        "Sie messen automatisch die Absprunggeschwindigkeit",
        "Sie melden Fehltritte direkt an das Richtergremium",
        "Sie lassen den Balken bei starkem Anprall abklappen",
        "Sie verankern den Sprung tiefer im feuchten Rasen"
      ],
      "correctIndex": 2,
      "explanation": "MIM-Sollbruchstellen reduzieren das Risiko schwerer Rotationsstürze dramatisch: Prallt ein Pferd hart gegen die Oberkante eines festen Sprungs, gibt der Clip nach und kostet 11 Strafpunkte statt eines Sturzes.",
      "exp": "MIM-Sollbruchstellen reduzieren das Risiko schwerer Rotationsstürze dramatisch: Prallt ein Pferd hart gegen die Oberkante eines festen Sprungs, gibt der Clip nach und kostet 11 Strafpunkte statt eines Sturzes."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher deutsche Ort in der Lüneburger Heide richtet jährlich Deutschlands einziges Fünf-Sterne-Vielseitigkeitsturnier (CCI5*-L) aus?",
      "a": [
        "Warendorf",
        "Verden",
        "Aachen",
        "Luhmühlen"
      ],
      "correctIndex": 3,
      "explanation": "Luhmühlen zählt neben Badminton, Burghley, Kentucky, Maryland, Pau und Adelaide zu den nur sieben CCI5*-L-Turnieren der Welt – der absoluten Königsklasse des Busch-Sports.",
      "exp": "Luhmühlen zählt neben Badminton, Burghley, Kentucky, Maryland, Pau und Adelaide zu den nur sieben CCI5*-L-Turnieren der Welt – der absoluten Königsklasse des Busch-Sports."
    },
    {
      "cat": "pferde_reitsport",
      "q": "In welchem traditionsreichen Stadion in der Aachener Soers findet alljährlich das Weltfest des Pferdesports (CHIO Aachen) statt?",
      "a": [
        "Hauptstadion Aachen-Soers",
        "Tivoli-Reitstadion Aachen",
        "Westfalen-Arena Aachen",
        "Rheinland-Park Aachen"
      ],
      "correctIndex": 0,
      "explanation": "Das 1924 begonnene Turniergelände in der Soers fasst rund 40.000 Zuschauer im Hauptstadion; ein Sieg im Großen Preis von Aachen zählt für Springreiter ähnlich hoch wie eine olympische Medaille.",
      "exp": "Das 1924 begonnene Turniergelände in der Soers fasst rund 40.000 Zuschauer im Hauptstadion; ein Sieg im Großen Preis von Aachen zählt für Springreiter ähnlich hoch wie eine olympische Medaille."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welches markante Naturhindernis ist das berühmteste Wahrzeichen des seit 1920 fast unveränderten Parcours beim Deutschen Spring-Derby in Hamburg?",
      "a": [
        "Die Irischen Stufen",
        "Der große Derby-Wall",
        "Der Pulvermann-Graben",
        "Die Flottbeker Mauer"
      ],
      "correctIndex": 1,
      "explanation": "Über den steilen, knapp über drei Meter hohen Rasenwall in Hamburg-Klein Flottbek rutschen Pferde auf der Hinterhand hinab – dicht gefolgt von einem anspruchsvollen Steilsprung direkt am Fuß des Hangs.",
      "exp": "Über den steilen, knapp über drei Meter hohen Rasenwall in Hamburg-Klein Flottbek rutschen Pferde auf der Hinterhand hinab – dicht gefolgt von einem anspruchsvollen Steilsprung direkt am Fuß des Hangs."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche weltweit einmalige Besonderheit zeichnet den olympischen Reitsport im Vergleich zu fast allen anderen olympischen Sportarten aus?",
      "a": [
        "Es gibt nur Mannschaftsmedaillen",
        "Startrecht besteht erst ab 25 Jahren",
        "Frauen und Männer treten gemeinsam an",
        "Jedes Land darf nur ein Pferd stellen"
      ],
      "correctIndex": 2,
      "explanation": "Im Reitsport konkurrieren Frauen und Männer seit 1952 (Dressur) bzw. 1956 (Springen) und 1964 (Vielseitigkeit) komplett gleichberechtigt in denselben Prüfungen um dieselben Medaillen.",
      "exp": "Im Reitsport konkurrieren Frauen und Männer seit 1952 (Dressur) bzw. 1956 (Springen) und 1964 (Vielseitigkeit) komplett gleichberechtigt in denselben Prüfungen um dieselben Medaillen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Warum wurden die Reitsportwettbewerbe der Olympischen Sommerspiele 1956 nicht in Melbourne, sondern in Stockholm ausgetragen?",
      "a": [
        "Wegen fehlender Rasenplätze in Australien",
        "Wegen eines Streiks der australischen Jockeys",
        "Wegen extremen Winterwetters im Juni",
        "Wegen strenger australischer Quarantänegesetze"
      ],
      "correctIndex": 3,
      "explanation": "Australien schrieb eine sechsmonatige Einreisequarantäne für Pferde vor, was einen internationalen Turnierstart unmöglich machte; so fanden die Reiterspiele bereits im Juni 1956 in Stockholm statt.",
      "exp": "Australien schrieb eine sechsmonatige Einreisequarantäne für Pferde vor, was einen internationalen Turnierstart unmöglich machte; so fanden die Reiterspiele bereits im Juni 1956 in Stockholm statt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche spektakularische Western-Disziplin wird oft als „Dressur des Westernreitens“ bezeichnet und umfasst Manöver wie Sliding Stop, Spin und Rollback?",
      "a": [
        "Reining",
        "Cutting",
        "Western Pleasure",
        "Barrel Racing"
      ],
      "correctIndex": 0,
      "explanation": "Reining wird einhändig am losen Zügel im Galopp geritten; beim Sliding Stop gleitet das Pferd mit speziellen flachen Eisen (Sliding Plates) meterweit auf der tief untergetretenen Hinterhand.",
      "exp": "Reining wird einhändig am losen Zügel im Galopp geritten; beim Sliding Stop gleitet das Pferd mit speziellen flachen Eisen (Sliding Plates) meterweit auf der tief untergetretenen Hinterhand."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was ist die zentrale Aufgabe des Pferdes in der Western-Disziplin Cutting?",
      "a": [
        "Drei Fässer im Kleeblattkurs umrunden",
        "Ein Rind von der Herde getrennt halten",
        "Sechs Hindernisstangen rückwärts passieren",
        "Vier Spins auf beiden Händen drehen"
      ],
      "correctIndex": 1,
      "explanation": "Sobald der Reiter ein Rind aus der Herde gelöst und die Zügelhand abgelegt hat, übernimmt das Pferd eigenständig mit seinem „Cow Sense“ und blockt jede Fluchtbewegung des Rindes blitzschnell ab.",
      "exp": "Sobald der Reiter ein Rind aus der Herde gelöst und die Zügelhand abgelegt hat, übernimmt das Pferd eigenständig mit seinem „Cow Sense“ und blockt jede Fluchtbewegung des Rindes blitzschnell ab."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man beim einhändigen Westernreiten die feine Lenkhilfe, bei der der äußere Zügel leicht an den Pferdehals angelegt wird?",
      "a": [
        "Direct Reining",
        "Side Passing",
        "Neck Reining",
        "Check Reining"
      ],
      "correctIndex": 2,
      "explanation": "Beim Neck Reining weicht das ausgebildete Westernpferd dem leichten Druck des losen Zügels am Hals – historisch unverzichtbar für Cowboys, die eine Hand für das Lasso frei behalten mussten.",
      "exp": "Beim Neck Reining weicht das ausgebildete Westernpferd dem leichten Druck des losen Zügels am Hals – historisch unverzichtbar für Cowboys, die eine Hand für das Lasso frei behalten mussten."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher historische Fahrmeister entwickelte um 1900 das bis heute weltweit maßgebliche deutsche Fahrsystem für die Leinenführung?",
      "a": [
        "Gustav Steinbrecht",
        "Waldemar Seunig",
        "Egon von Neindorff",
        "Benno von Achenbach"
      ],
      "correctIndex": 3,
      "explanation": "Das Achenbach-Fahrsystem legt jede Handgriff- und Leinenhaltung exakt fest (Grundhaltung links, rechte Hand reguliert), damit ein Fahrer selbst ein Vierspänner-Gespann sicher und pferdeschonend lenken kann.",
      "exp": "Das Achenbach-Fahrsystem legt jede Handgriff- und Leinenhaltung exakt fest (Grundhaltung links, rechte Hand reguliert), damit ein Fahrer selbst ein Vierspänner-Gespann sicher und pferdeschonend lenken kann."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche drei Teilprüfungen gehören zu einer kombinierten Turnierprüfung im klassischen Fahrsport?",
      "a": [
        "Dressur, Geländefahren und Hindernisfahren",
        "Dressur, Zeitslalom und Bergaufziehen",
        "Marathon, Formationsfahren und Rückwärtsrichten",
        "Präsentation, Langstreckenfahrt und Stechen"
      ],
      "correctIndex": 0,
      "explanation": "Im Geländefahren (Marathon) rasen die Gespanne durch spektakuläre Wasser- und Holzhindernisse, während beim Kegel-Hindernisfahren oft nur 20 bis 30 Zentimeter Spielraum zwischen den Rädern und den Bällen bleiben.",
      "exp": "Im Geländefahren (Marathon) rasen die Gespanne durch spektakuläre Wasser- und Holzhindernisse, während beim Kegel-Hindernisfahren oft nur 20 bis 30 Zentimeter Spielraum zwischen den Rädern und den Bällen bleiben."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man eine besondere Anspannungsart im Fahrsport, bei der zwei Pferde nicht nebeneinander, sondern hintereinander vor den Wagen gespannt werden?",
      "a": [
        "Troika",
        "Tandem",
        "Quadriga",
        "Random"
      ],
      "correctIndex": 1,
      "explanation": "Das Tandem stammt aus dem englischen Jagdfahren: Das vordere Pferd (Leader) läuft nur in leichten Strängen frei vor dem Gabelpferd (Wheeler) und erfordert feinstes Peitschen- und Leinengefühl.",
      "exp": "Das Tandem stammt aus dem englischen Jagdfahren: Das vordere Pferd (Leader) läuft nur in leichten Strängen frei vor dem Gabelpferd (Wheeler) und erfordert feinstes Peitschen- und Leinengefühl."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Auf welcher Hand und in welcher Gangart wird im Turnier-Voltigieren die reguläre Pflicht und Kür ausgetragen?",
      "a": [
        "Rechte Hand im versammelten Trab",
        "Wechselnde Hand im starken Schritt",
        "Linke Hand im gleichmäßigen Galopp",
        "Linke Hand im raumgreifenden Trab"
      ],
      "correctIndex": 2,
      "explanation": "Im Leistungsvoltigieren galoppiert das Pferd an der Longe auf einem großen Zirkel (mindestens 15 Meter Durchmesser) auf der linken Hand; nur in Einsteigerklassen wird auch im Schritt geturnt.",
      "exp": "Im Leistungsvoltigieren galoppiert das Pferd an der Longe auf einem großen Zirkel (mindestens 15 Meter Durchmesser) auf der linken Hand; nur in Einsteigerklassen wird auch im Schritt geturnt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welchen maximalen Puls (Schläge pro Minute) darf ein Distanzpferd im internationalen Distanzreiten (Endurance) bei der Tierarztkontrolle im Vet-Gate meist nicht überschreiten?",
      "a": [
        "Maximal 44 Schläge pro Minute",
        "Maximal 88 Schläge pro Minute",
        "Maximal 76 Schläge pro Minute",
        "Maximal 64 Schläge pro Minute"
      ],
      "correctIndex": 3,
      "explanation": "Nach jeder Etappe läuft die Zeit weiter, bis das Pferd im Vet-Gate vorgeführt wird und sein Puls auf 64 Schläge/Minute (bei längeren Distanzen oft 60–64) abgesunken ist – das schützt die Pferde vor Überforderung.",
      "exp": "Nach jeder Etappe läuft die Zeit weiter, bis das Pferd im Vet-Gate vorgeführt wird und sein Puls auf 64 Schläge/Minute (bei längeren Distanzen oft 60–64) abgesunken ist – das schützt die Pferde vor Überforderung."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie heißt ein einzelner Spielabschnitt im Polosport, der regulär sieben Minuten reine Spielzeit dauert?",
      "a": [
        "Chukker",
        "Furlong",
        "Inning",
        "Paddock"
      ],
      "correctIndex": 0,
      "explanation": "Ein Polospiel besteht meist aus vier bis acht Chukkern; nach jedem Chukker wechseln die Spieler das Pferd, da die extremen Sprints und Stopps die Poloponys stark beanspruchen.",
      "exp": "Ein Polospiel besteht meist aus vier bis acht Chukkern; nach jedem Chukker wechseln die Spieler das Pferd, da die extremen Sprints und Stopps die Poloponys stark beanspruchen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Warum darf der Polo-Schläger (Mallet) nach den internationalen Poloregeln ausschließlich mit der rechten Hand geführt werden?",
      "a": [
        "Um die Schlägerkosten gering zu halten",
        "Um Frontalzusammenstöße sicher zu vermeiden",
        "Weil Poloponys nur rechts herum wenden",
        "Weil die linke Hand den Helm festhält"
      ],
      "correctIndex": 1,
      "explanation": "Die strenge Rechtshand-Regel sorgt für einheitliche Laufwege entlang der Balllinie („Line of the Ball“), sodass Reiter nicht gegeneinander kreuzen und schwere Kollisionen vermieden werden.",
      "exp": "Die strenge Rechtshand-Regel sorgt für einheitliche Laufwege entlang der Balllinie („Line of the Ball“), sodass Reiter nicht gegeneinander kreuzen und schwere Kollisionen vermieden werden."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man den leichten zweirädrigen Rennwagen, in dem der Fahrer im Trabrennsport hinter dem Pferd sitzt?",
      "a": [
        "Gig",
        "Buggy",
        "Sulky",
        "Phaeton"
      ],
      "correctIndex": 2,
      "explanation": "Moderne Renn-Sulkys aus Carbon oder Aluminium wiegen oft kaum 15 bis 20 Kilogramm; springt ein Traber im Rennen für zu viele Schritte in den Galopp, wird er disqualifiziert.",
      "exp": "Moderne Renn-Sulkys aus Carbon oder Aluminium wiegen oft kaum 15 bis 20 Kilogramm; springt ein Traber im Rennen für zu viele Schritte in den Galopp, wird er disqualifiziert."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Aus welchen drei legendären Galopprennen besteht die berühmte US-amerikanische Triple Crown für dreijährige Vollblüter?",
      "a": [
        "Epsom Derby, Royal Ascot und St. Leger",
        "Grand National, Prix de l'Arc und Derby",
        "Breeders' Cup, Travers Stakes und Oaklawn",
        "Kentucky Derby, Preakness Stakes und Belmont"
      ],
      "correctIndex": 3,
      "explanation": "Die drei Rennen liegen im Mai und Juni nur fünf Wochen auseinander und verlangen Stehvermögen bis zur 2.414 Meter langen Belmont-Distanz – seit 1919 gewannen erst 13 Pferde alle drei Läufe.",
      "exp": "Die drei Rennen liegen im Mai und Juni nur fünf Wochen auseinander und verlangen Stehvermögen bis zur 2.414 Meter langen Belmont-Distanz – seit 1919 gewannen erst 13 Pferde alle drei Läufe."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Auf welcher berühmten Rennbahn in Louisville wird seit 1875 das Kentucky Derby („Run for the Roses“) ausgetragen?",
      "a": [
        "Churchill Downs",
        "Belmont Park",
        "Pimlico Race Course",
        "Santa Anita Park"
      ],
      "correctIndex": 0,
      "explanation": "Das Kentucky Derby gilt wegen seiner Renndauer als „The Most Exciting Two Minutes in Sports“ und krönt den Sieger traditionell mit einer schweren Decke aus über 400 roten Rosen.",
      "exp": "Das Kentucky Derby gilt wegen seiner Renndauer als „The Most Exciting Two Minutes in Sports“ und krönt den Sieger traditionell mit einer schweren Decke aus über 400 roten Rosen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Über welche klassische Distanz führt seit 1869 das Deutsche Galopp-Derby auf der Rennbahn in Hamburg-Horn?",
      "a": [
        "1.600 Meter",
        "2.400 Meter",
        "3.200 Meter",
        "2.000 Meter"
      ],
      "correctIndex": 1,
      "explanation": "Die klassische Derby-Distanz von 2.400 Metern (rund eineinhalb Meilen) entspricht dem englischen Vorbild in Epsom und prüft einmalig im Leben dreijährige Spitzen-Vollblüter.",
      "exp": "Die klassische Derby-Distanz von 2.400 Metern (rund eineinhalb Meilen) entspricht dem englischen Vorbild in Epsom und prüft einmalig im Leben dreijährige Spitzen-Vollblüter."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welches Hindernisrennen nahe Liverpool gilt mit 30 mächtigen Hecken-Sprüngen über rund 6,9 Kilometer als das berühmteste Jagdrennen der Welt?",
      "a": [
        "Cheltenham Gold Cup",
        "Große Pardubitzer",
        "Aintree Grand National",
        "Royal Ascot Gold Cup"
      ],
      "correctIndex": 2,
      "explanation": "Das seit 1839 gelaufene Grand National in Aintree wurde in jüngerer Zeit aus Tierschutzgründen mehrfach entschärft – unter anderem durch weichere Sprungkerne und eine Begrenzung des Starterfeldes.",
      "exp": "Das seit 1839 gelaufene Grand National in Aintree wurde in jüngerer Zeit aus Tierschutzgründen mehrfach entschärft – unter anderem durch weichere Sprungkerne und eine Begrenzung des Starterfeldes."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher französische Galopp-Klassiker im Oktober auf der Pariser Rennbahn Longchamp gilt als das prestigeträchtigste Rasenrennen Europas?",
      "a": [
        "Prix du Jockey Club",
        "Grand Prix de Paris",
        "Prix de Diane Longines",
        "Prix de l'Arc de Triomphe"
      ],
      "correctIndex": 3,
      "explanation": "Der „Arc“ über 2.400 Meter versammelt die besten drei- und älterjährigen Vollblüter der Welt; 2011 gelang der deutschen Wunderstute Danedream dort ein historischer Rekordsieg.",
      "exp": "Der „Arc“ über 2.400 Meter versammelt die besten drei- und älterjährigen Vollblüter der Welt; 2011 gelang der deutschen Wunderstute Danedream dort ein historischer Rekordsieg."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wofür steht die Abkürzung LPO im deutschen Turnierreitsport der Deutschen Reiterlichen Vereinigung (FN)?",
      "a": [
        "Leistungs-Prüfungs-Ordnung",
        "Landes-Pferdesport-Ordnung",
        "Lizenz-Prüfungs-Ordnung",
        "Lehr- und Parcours-Ordnung"
      ],
      "correctIndex": 0,
      "explanation": "Die LPO regelt alle offiziellen Turnierprüfungen mit Leistungsklassen in Deutschland, während die WBO (Wettbewerbsordnung) den Rahmen für Breitensport- und Einsteigerwettbewerbe bildet.",
      "exp": "Die LPO regelt alle offiziellen Turnierprüfungen mit Leistungsklassen in Deutschland, während die WBO (Wettbewerbsordnung) den Rahmen für Breitensport- und Einsteigerwettbewerbe bildet."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was bezeichnet man im internationalen Reitsport mit der französischen Abkürzung FEI?",
      "a": [
        "Europäischen Fahrsport-Verband",
        "Internationalen Pferdesport-Weltverband",
        "Französischen Equitation-Rat",
        "Verband der Englischen Vollblutzucht"
      ],
      "correctIndex": 1,
      "explanation": "Die 1921 gegründete Fédération Équestre Internationale mit Sitz in Lausanne ist der weltweite Dachverband für Dressur, Springen, Vielseitigkeit, Fahren, Distanzreiten, Voltigieren und Para-Reitsport.",
      "exp": "Die 1921 gegründete Fédération Équestre Internationale mit Sitz in Lausanne ist der weltweite Dachverband für Dressur, Springen, Vielseitigkeit, Fahren, Distanzreiten, Voltigieren und Para-Reitsport."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche fünf Leistungsstufen (Klassen) gliedern den klassischen Turniersport nach LPO in Deutschland von Einstieg bis Spitze?",
      "a": [
        "Klassen 1 bis 5",
        "Klassen D, C, B, A, Pro",
        "Klassen E, A, L, M, S",
        "Klassen G, F, K, M, G"
      ],
      "correctIndex": 2,
      "explanation": "Die Buchstaben stehen für Eingangs-, Anfänger-, Leicht-, Mittel- und Schwere Klasse; die Klasse S unterteilt sich zusätzlich von S* über S** bis S**** (zum Beispiel Grand Prix).",
      "exp": "Die Buchstaben stehen für Eingangs-, Anfänger-, Leicht-, Mittel- und Schwere Klasse; die Klasse S unterteilt sich zusätzlich von S* über S** bis S**** (zum Beispiel Grand Prix)."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Notenskala von niedrig bis perfekt verwenden Dressurrichter zur Bewertung jeder einzelnen Lektion?",
      "a": [
        "Skala von 1 bis 6 in ganzen Schritten",
        "Skala von 0 bis 20 in ganzen Schritten",
        "Skala von 1 bis 100 in Fünferschritten",
        "Skala von 0 bis 10 in halben Schritten"
      ],
      "correctIndex": 3,
      "explanation": "0 bedeutet „nicht ausgeführt“, 5 „genügend“, 8 „gut“ und 10 „ausgezeichnet“; in höheren Klassen werden halbe Noten (wie 7,5 oder 8,5) vergeben und am Ende in Prozentwerte umgerechnet.",
      "exp": "0 bedeutet „nicht ausgeführt“, 5 „genügend“, 8 „gut“ und 10 „ausgezeichnet“; in höheren Klassen werden halbe Noten (wie 7,5 oder 8,5) vergeben und am Ende in Prozentwerte umgerechnet."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welches besondere Merkmal unterscheidet eine Dressur-Kür von einer regulären Dressuraufgabe wie dem Grand Prix?",
      "a": [
        "Eigene Choreografie passend zur Musik",
        "Verzicht auf versammelte Lektionen",
        "Pflicht zum Reiten ohne Steigbügel",
        "Bewertung allein durch das Publikum"
      ],
      "correctIndex": 0,
      "explanation": "In der Kür sind bestimmte Pflichtlektionen vorgeschrieben, doch Reihenfolge, Linienführung und Musik gestaltet das Paar frei – die Richter vergeben getrennte Noten für Technik (A) und Kunst (B).",
      "exp": "In der Kür sind bestimmte Pflichtlektionen vorgeschrieben, doch Reihenfolge, Linienführung und Musik gestaltet das Paar frei – die Richter vergeben getrennte Noten für Technik (A) und Kunst (B)."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche drei Hilfen bilden in der klassischen Reitlehre das Zusammenspiel der primären Reiterhilfen?",
      "a": [
        "Gerte, Sporen und Stimmkommandos",
        "Gewichts-, Schenkel- und Zügelhilfen",
        "Zügel-, Kopf- und Schulterhilfen",
        "Sattel-, Steigbügel- und Gurtzeichen"
      ],
      "correctIndex": 1,
      "explanation": "Gewichts-, Schenkel- und Zügelhilfen greifen harmonisch ineinander, wobei die treibenden Hilfen stets vor den verhaltenden Zügelhilfen wirken; Stimme, Gerte und Sporen sind lediglich verfeinernde Hilfsmittel.",
      "exp": "Gewichts-, Schenkel- und Zügelhilfen greifen harmonisch ineinander, wobei die treibenden Hilfen stets vor den verhaltenden Zügelhilfen wirken; Stimme, Gerte und Sporen sind lediglich verfeinernde Hilfsmittel."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was bewirkt eine korrekt gegebene „halbe Parade“ beim Reiten?",
      "a": [
        "Das sofortige Anhalten aus dem Galopp",
        "Das schnelle Rückwärtsrichten um vier Tritte",
        "Aufmerksamkeit, Gleichgewicht und neue Lastaufnahme",
        "Das vollständige Ausstrecken der Zügel im Trab"
      ],
      "correctIndex": 2,
      "explanation": "Die halbe Parade ist ein feines, kurzes Zusammenspiel aus Gewicht, Schenkel und durchlassender Hand, das das Pferd auf die nächste Lektion oder einen Übergang vorbereitet, ohne den Schwung zu bremsen.",
      "exp": "Die halbe Parade ist ein feines, kurzes Zusammenspiel aus Gewicht, Schenkel und durchlassender Hand, das das Pferd auf die nächste Lektion oder einen Übergang vorbereitet, ohne den Schwung zu bremsen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man eine Springprüfung, bei der nach dem Normalparcours die Hindernismauer in mehreren Stechrunden immer höher gebaut wird?",
      "a": [
        "Jagdspringprüfung",
        "Zeitspringprüfung",
        "Punktespringprüfung",
        "Mächtigkeitsspringen"
      ],
      "correctIndex": 3,
      "explanation": "Beim Mächtigkeitsspringen (Puissance) klettert die rote Mauer oft über 2,10 oder 2,20 Meter Höhe; der Weltrekord im Hochsprung steht seit 1949 bei sagenhaften 2,47 Metern (Huaso in Chile).",
      "exp": "Beim Mächtigkeitsspringen (Puissance) klettert die rote Mauer oft über 2,10 oder 2,20 Meter Höhe; der Weltrekord im Hochsprung steht seit 1949 bei sagenhaften 2,47 Metern (Huaso in Chile)."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Worin besteht das Prinzip einer sogenannten Punktespringprüfung mit Joker?",
      "a": [
        "Jeder Sprung bringt Punkte; der Joker doppelt oder minus",
        "Nur fehlerfreie Paare ziehen in ein Zeitstechen ein",
        "Ein abgeworfener Sprung muss erneut angeritten werden",
        "Der Reiter wählt sich die Höhe der Sprünge selbst"
      ],
      "correctIndex": 0,
      "explanation": "Die Hindernisse werden nach Schwierigkeit aufsteigend bepunktet; am Schluss darf der Reiter statt des letzten Normalsprungs den anspruchsvolleren Joker wählen, der bei Erfolg doppelt zählt und bei Fehler Punkte abzieht.",
      "exp": "Die Hindernisse werden nach Schwierigkeit aufsteigend bepunktet; am Schluss darf der Reiter statt des letzten Normalsprungs den anspruchsvolleren Joker wählen, der bei Erfolg doppelt zählt und bei Fehler Punkte abzieht."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie lautet die Grundregel zum Ausweichen, wenn sich in einer deutschen Reithalle zwei Reiter auf dem Hufschlag entgegenkommen?",
      "a": [
        "Die langsamere Gangart hat Vorfahrt",
        "Linke Hand weicht der rechten Hand",
        "Rechte Hand weicht der linken Hand",
        "Auf dem Zirkel gilt immer Vorfahrt"
      ],
      "correctIndex": 1,
      "explanation": "Die weltweit etablierte Bahnregel lautet „Linke Schulter an linke Schulter“ – also rechts aneinander vorbeireiten; zusätzlich gilt: Ganze Bahn hat Vorrang vor Zirkel, und Schritt weicht auf den zweiten Hufschlag aus.",
      "exp": "Die weltweit etablierte Bahnregel lautet „Linke Schulter an linke Schulter“ – also rechts aneinander vorbeireiten; zusätzlich gilt: Ganze Bahn hat Vorrang vor Zirkel, und Schritt weicht auf den zweiten Hufschlag aus."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man die vorgeschriebene tierärztliche Laufprobe vor Beginn und vor dem finalen Springen eines großen internationalen Vielseitigkeitsturniers?",
      "a": [
        "Exterieur-Schau",
        "Konditions-Check",
        "Verfassungsprüfung",
        "Gangwerks-Körung"
      ],
      "correctIndex": 2,
      "explanation": "Bei der Verfassungsprüfung („Horse Inspection“ oder „Trot-Up“) werden die Pferde an der Hand im Trab vor der Ground Jury und dem Turniertierarzt vorgeführt, um absolute Lahmfreiheit und Fitness sicherzustellen.",
      "exp": "Bei der Verfassungsprüfung („Horse Inspection“ oder „Trot-Up“) werden die Pferde an der Hand im Trab vor der Ground Jury und dem Turniertierarzt vorgeführt, um absolute Lahmfreiheit und Fitness sicherzustellen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher englische Landsitz in Gloucestershire richtet seit 1949 die weltberühmten Badminton Horse Trials in der Vielseitigkeit aus?",
      "a": [
        "Windsor Castle Park",
        "Blenheim Palace Estate",
        "Burghley House Estate",
        "Badminton House Estate"
      ],
      "correctIndex": 3,
      "explanation": "Der Herzog von Beaufort gründete das Turnier nach den Olympischen Spielen 1948, damit britische Reiter auf Weltniveau trainieren konnten – heute lockt der Geländetag weit über 100.000 Besucher an.",
      "exp": "Der Herzog von Beaufort gründete das Turnier nach den Olympischen Spielen 1948, damit britische Reiter auf Weltniveau trainieren konnten – heute lockt der Geländetag weit über 100.000 Besucher an."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wofür steht die Abkürzung ADMR im deutschen Pferdesport?",
      "a": [
        "Anti-Doping- und Medikamentenkontrollregeln",
        "Allgemeine Dressur- und Melderichtlinien",
        "Ausbildungsordnung für Deutsche Meisterreiter",
        "Anerkannte Distanz- und Marathonregeln"
      ],
      "correctIndex": 0,
      "explanation": "Die ADMR der FN schützen Fairness und Pferdegesundheit gleichermaßen: Viele völlig legale Tierarzneien unterliegen klaren Karenzzeiten, damit kein krankes oder schmerzgedämpftes Pferd im Wettkampf startet.",
      "exp": "Die ADMR der FN schützen Fairness und Pferdegesundheit gleichermaßen: Viele völlig legale Tierarzneien unterliegen klaren Karenzzeiten, damit kein krankes oder schmerzgedämpftes Pferd im Wettkampf startet."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Western-Disziplin testet das gelassene, präzise Überwinden von Alltagshindernissen wie Holztor, Holzbrücke und Stangenlabyrinth?",
      "a": [
        "Horsemanship",
        "Trail",
        "Superhorse",
        "Ranch Riding"
      ],
      "correctIndex": 1,
      "explanation": "Im Trail zeigen Pferd und Reiter ruhige Aufmerksamkeit und Millimeterarbeit – etwa beim Öffnen und Schließen eines Gatters vom Sattel aus oder beim Rückwärtsrichten durch ein enges Stangen-L.",
      "exp": "Im Trail zeigen Pferd und Reiter ruhige Aufmerksamkeit und Millimeterarbeit – etwa beim Öffnen und Schließen eines Gatters vom Sattel aus oder beim Rückwärtsrichten durch ein enges Stangen-L."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Worauf legen Richter in der Western-Disziplin „Western Pleasure“ das Hauptaugenmerk?",
      "a": [
        "Auf die schnellste Zeit im Parcours",
        "Auf weite Sprünge über Naturstämme",
        "Auf weiche, ruhige Gänge am losen Zügel",
        "Auf rasante 360-Grad-Drehungen am Ort"
      ],
      "correctIndex": 2,
      "explanation": "Ein ideales Western-Pleasure-Pferd vermittelt im Walk, Jog und Lope das Bild eines absolut entspannten, rittigen und mühelos zu sitzenden Reitpferds ohne sichtbaren Zügeleinsatz.",
      "exp": "Ein ideales Western-Pleasure-Pferd vermittelt im Walk, Jog und Lope das Bild eines absolut entspannten, rittigen und mühelos zu sitzenden Reitpferds ohne sichtbaren Zügeleinsatz."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was ist in der schnellen Western-Speed-Disziplin Barrel Racing die genaue Aufgabe von Reiter und Pferd?",
      "a": [
        "Sechs Slalomstangen im Galopp umrunden",
        "Zwei Kälber im Team mit dem Lasso fangen",
        "Einen Hinderniskurs ohne Fehler springen",
        "Drei Fässer im Kleeblattmuster umrunden"
      ],
      "correctIndex": 3,
      "explanation": "Beim Barrel Racing zählt jede Hundertstelsekunde: Das Pferd sprintet ein Kleeblattmuster um drei stehende Ölfässer; das Umwerfen eines Fasses bringt fünf Strafsekunden ein.",
      "exp": "Beim Barrel Racing zählt jede Hundertstelsekunde: Das Pferd sprintet ein Kleeblattmuster um drei stehende Ölfässer; das Umwerfen eines Fasses bringt fünf Strafsekunden ein."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche traditionsreiche Reitweise kombiniert Dressur, Geländehindernisse, einen schnellen Trail und optional Rinderarbeit in einem Wettbewerb?",
      "a": [
        "Working Equitation",
        "Hunter-over-Fences",
        "American Saddle Seat",
        "Mounted-Games-Cup"
      ],
      "correctIndex": 0,
      "explanation": "Working Equitation entstand aus den traditionellen Arbeitsreitweisen Südeuropas (Portugal, Spanien, Italien, Frankreich) und verbindet klassische Dressurlektionen mit Garrocha-Ringstechen und Speed-Trail.",
      "exp": "Working Equitation entstand aus den traditionellen Arbeitsreitweisen Südeuropas (Portugal, Spanien, Italien, Frankreich) und verbindet klassische Dressurlektionen mit Garrocha-Ringstechen und Speed-Trail."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man im klassischen Damensattel die beiden geschwungenen Lederstützen, die dem Reiterinnenbein Halt geben?",
      "a": [
        "Pauschen",
        "Hörner",
        "Bügel",
        "Pinnen"
      ],
      "correctIndex": 1,
      "explanation": "Das obere feste Horn stützt das rechte Knie, während das um 1830 in Frankreich erfundene untere Jagdhorn (Leaping Head) das linke Bein fixierte – erst damit wurden Galopp und hohe Sprünge im Damensattel sicher.",
      "exp": "Das obere feste Horn stützt das rechte Knie, während das um 1830 in Frankreich erfundene untere Jagdhorn (Leaping Head) das linke Bein fixierte – erst damit wurden Galopp und hohe Sprünge im Damensattel sicher."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher Begriff bezeichnet im Galopprennsport ein Rennen, bei dem stärkere Pferde zur Chancengleichheit Zusatzgewicht im Sattel tragen müssen?",
      "a": [
        "Klassisches Rennen",
        "Verkaufsrennen",
        "Ausgleichsrennen",
        "Maidenrennen"
      ],
      "correctIndex": 2,
      "explanation": "Im Ausgleichsrennen (Handicap) legt der Ausgleicher nach der bisherigen Form individuelle Traggewichte fest – theoretisch sollten alle Starter exakt gleichzeitig über die Ziellinie galoppieren.",
      "exp": "Im Ausgleichsrennen (Handicap) legt der Ausgleicher nach der bisherigen Form individuelle Traggewichte fest – theoretisch sollten alle Starter exakt gleichzeitig über die Ziellinie galoppieren."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Rolle übernimmt der sogenannte Beifahrer (Groom) auf einer Marathon-Kutsche im Gelände-Fahrsport?",
      "a": [
        "Er führt dauerhaft die rechten Leinen",
        "Er misst mit einer Stoppuhr den Puls",
        "Er bedient die Bremsen bei jedem Trab",
        "Er verlagert Gewicht und sichert Kurven"
      ],
      "correctIndex": 3,
      "explanation": "Im Vierspänner stehen sogar zwei Beifahrer hinten auf dem Wagen: Sie gleichen die Fliehkraft in rasend engen Wendungen aus, rufen Hindernisbuchstaben an und sichern bei Bedarf den Wagen.",
      "exp": "Im Vierspänner stehen sogar zwei Beifahrer hinten auf dem Wagen: Sie gleichen die Fliehkraft in rasend engen Wendungen aus, rufen Hindernisbuchstaben an und sichern bei Bedarf den Wagen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was bezeichnet man im Isländer-Turniersport als die „Ovalbahn“?",
      "a": [
        "Eine 250-Meter-Bahn für Gangprüfungen",
        "Eine gerade Strecke für den Rennpass",
        "Einen Sandplatz für das Freispringen",
        "Eine Halle für die Fohlenbeurteilung"
      ],
      "correctIndex": 0,
      "explanation": "Auf der 250 Meter langen Ovalbahn präsentieren Islandpferde Töltprüfungen, Viergang und Fünfgang vor den Richtern, während der fliegende Rennpass auf einer separaten geraden Passbahn geprüft wird.",
      "exp": "Auf der 250 Meter langen Ovalbahn präsentieren Islandpferde Töltprüfungen, Viergang und Fünfgang vor den Richtern, während der fliegende Rennpass auf einer separaten geraden Passbahn geprüft wird."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Worin besteht der Unterschied zwischen dem Dressur-Seitengang Travers (Kruppeherein) und dem Renvers?",
      "a": [
        "Renvers wird nur im Schritt geritten",
        "Beim Renvers liegt die Kruppe außen",
        "Beim Travers bleibt der Hals gerade",
        "Renvers verlangt vier statt drei Hufschläge"
      ],
      "correctIndex": 1,
      "explanation": "Travers und Renvers sind spiegelbildlich zueinander: Beim Travers zeigt der Kopf zur Bande und die Hinterhand ins Bahninnere; beim Renvers geht die Hinterhand an der Bande, die Vorhand innen.",
      "exp": "Travers und Renvers sind spiegelbildlich zueinander: Beim Travers zeigt der Kopf zur Bande und die Hinterhand ins Bahninnere; beim Renvers geht die Hinterhand an der Bande, die Vorhand innen."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Dressurlektion beschreibt eine enge 360-Grad-Drehung im versammelten Galopp, bei der die Vorhand einen Kreis um die nahezu am Platz bleibende Hinterhand beschreibt?",
      "a": [
        "Kurzkehrtwendung",
        "Vorderhandwendung",
        "Galopppirouette",
        "Hinterhandwendung"
      ],
      "correctIndex": 2,
      "explanation": "Eine perfekte Galopppirouette gelingt in sechs bis acht versammelten Galoppsprüngen bei erhaltenem Dreitakt und stark gebeugter Hinterhand – der innere Hinterfuß fußt dabei fast auf derselben Stelle ab.",
      "exp": "Eine perfekte Galopppirouette gelingt in sechs bis acht versammelten Galoppsprüngen bei erhaltenem Dreitakt und stark gebeugter Hinterhand – der innere Hinterfuß fußt dabei fast auf derselben Stelle ab."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man die Mannschaftswertung im internationalen Springsport, bei der nationale Viererteams in zwei Umläufen gegeneinander antreten?",
      "a": [
        "Weltcup-Finale",
        "Global Champions Tour",
        "Großer Preis",
        "Nationenpreis"
      ],
      "correctIndex": 3,
      "explanation": "Der Nationenpreis (Nations Cup) ist seit 1909 das älteste Mannschaftsformat im Springsport: Pro Umlauf gehen vier Reiter einer Nation an den Start, wobei das schlechteste Ergebnis als Streichergebnis entfällt.",
      "exp": "Der Nationenpreis (Nations Cup) ist seit 1909 das älteste Mannschaftsformat im Springsport: Pro Umlauf gehen vier Reiter einer Nation an den Start, wobei das schlechteste Ergebnis als Streichergebnis entfällt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche vier legendären Turniere bilden den extrem hoch dotierten „Rolex Grand Slam of Show Jumping“?",
      "a": [
        "Aachen, Genf, Calgary und Den Bosch",
        "Hamburg, Paris, London und Rom",
        "Verona, Leipzig, Basel und Göteborg",
        "Wien, Madrid, Stockholm und Falsterbo"
      ],
      "correctIndex": 0,
      "explanation": "Wer drei dieser vier Majors in Folge gewinnt, kassiert eine Million Euro Bonus – dieses Kunststück gelang bisher erst einem einzigen Paar: Scott Brash mit Hello Sanctos im Jahr 2015.",
      "exp": "Wer drei dieser vier Majors in Folge gewinnt, kassiert eine Million Euro Bonus – dieses Kunststück gelang bisher erst einem einzigen Paar: Scott Brash mit Hello Sanctos im Jahr 2015."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was bedeutet im modernen olympischen Pferdesport (seit Tokio 2021) das Mannschaftsformat mit nur drei statt vier Reitern pro Nation?",
      "a": [
        "Zwei Ergebnisse dürfen gestrichen werden",
        "Es gibt kein Streichergebnis mehr",
        "Ein Pferd startet zweimal pro Runde",
        "Nur der beste Reiter zählt fürs Team"
      ],
      "correctIndex": 1,
      "explanation": "Durch die Reduktion auf Drei-Personen-Teams zählt jedes einzelne Ergebnis für die Medaille – scheidet auch nur ein Paar aus, ist die gesamte Mannschaft im Wettbewerb chancenlos.",
      "exp": "Durch die Reduktion auf Drei-Personen-Teams zählt jedes einzelne Ergebnis für die Medaille – scheidet auch nur ein Paar aus, ist die gesamte Mannschaft im Wettbewerb chancenlos."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche wichtige Ausrüstungsregel gilt seit 2021 in Deutschland (LPO) und international (FEI) für das Tragen eines Reithelms auf dem Turniergelände?",
      "a": [
        "Helm nur im Springen, Zylinder in Dressur",
        "Helm nur für Jugendliche unter 18 Jahren",
        "Helmpflicht für alle Alters- und Leistungsklassen",
        "Helm erst ab Hindernishöhen über 1,20 Meter"
      ],
      "correctIndex": 2,
      "explanation": "Auch in der Grand-Prix-Dressur gehört der klassische Zylinder inzwischen der Vergangenheit an: Ein geprüfter Reithelm mit Dreipunktbefestigung ist im Sattel verbindlich vorgeschrieben.",
      "exp": "Auch in der Grand-Prix-Dressur gehört der klassische Zylinder inzwischen der Vergangenheit an: Ein geprüfter Reithelm mit Dreipunktbefestigung ist im Sattel verbindlich vorgeschrieben."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was prüft das deutsche „Pferdeführerschein Umgang“ genannte Basisabzeichen der FN (früher Basispass Pferdekunde)?",
      "a": [
        "Das Reiten einer Dressuraufgabe der Klasse A",
        "Das sichere Fahren eines Einspänners im Verkehr",
        "Das Überwinden einer Geländestrecke im Galopp",
        "Den sicheren, pferdegerechten Umgang am Boden"
      ],
      "correctIndex": 3,
      "explanation": "Seit 2020 ersetzt der Pferdeführerschein Umgang den alten Basispass und legt noch stärkeren Wert auf Praxis: Pferdeverhalten, sicheres Führen, Pflege, Haltung und Gesundheit stehen im Mittelpunkt.",
      "exp": "Seit 2020 ersetzt der Pferdeführerschein Umgang den alten Basispass und legt noch stärkeren Wert auf Praxis: Pferdeverhalten, sicheres Führen, Pflege, Haltung und Gesundheit stehen im Mittelpunkt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher Begriff bezeichnet im Springreiten das gezielte Ablaufen des Parcours zu Fuß vor dem Start, um Galoppsprünge zwischen den Hindernissen auszumessen?",
      "a": [
        "Parcoursbegehung",
        "Linienvermessung",
        "Stangenschau",
        "Distanzkontrolle"
      ],
      "correctIndex": 0,
      "explanation": "Bei der Parcoursbegehung zählen Reiter die Meter zwischen zwei Sprüngen mit geeichten Schritten ab – ein normaler Großpferde-Galoppsprung im Parcours entspricht etwa 3,5 Metern plus Absprung- und Landeraum.",
      "exp": "Bei der Parcoursbegehung zählen Reiter die Meter zwischen zwei Sprüngen mit geeichten Schritten ab – ein normaler Großpferde-Galoppsprung im Parcours entspricht etwa 3,5 Metern plus Absprung- und Landeraum."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man eine besonders schnelle Mannschaftssportart auf Ponys, bei der Geschicklichkeitsspiele wie Slalom, Becherumsetzen und Staffelübergabe im Galopp ausgetragen werden?",
      "a": [
        "Horseball",
        "Mounted Games",
        "Tent Pegging",
        "Gymkhana-Dressur"
      ],
      "correctIndex": 1,
      "explanation": "Mounted Games wurden 1957 auf Initiative von Prinz Philip ins Leben gerufen, damit auch Kinder mit gewöhnlichen Ponys packenden Teamsport voller Tempo, Balance und fliegendem Auf- und Abspringen erleben können.",
      "exp": "Mounted Games wurden 1957 auf Initiative von Prinz Philip ins Leben gerufen, damit auch Kinder mit gewöhnlichen Ponys packenden Teamsport voller Tempo, Balance und fliegendem Auf- und Abspringen erleben können."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Worin besteht die Besonderheit der Mannschaftssportart Horseball?",
      "a": [
        "Gespielt wird mit langen Schlägern auf Rasen",
        "Jeder Spieler reitet mit zwei Pferden im Wechsel",
        "Ein Ball mit Lederschlaufen wird im Galopp gepasst",
        "Tore dürfen nur aus dem Stand geworfen werden"
      ],
      "correctIndex": 2,
      "explanation": "Horseball verbindet Elemente aus Basketball und Rugby hoch zu Ross: Bevor ein Team auf den vertikalen Korb werfen darf, müssen mindestens drei verschiedene Spieler den Ball gepasst haben – aufgehoben wird er vom Sattel aus im vollen Galopp.",
      "exp": "Horseball verbindet Elemente aus Basketball und Rugby hoch zu Ross: Bevor ein Team auf den vertikalen Korb werfen darf, müssen mindestens drei verschiedene Spieler den Ball gepasst haben – aufgehoben wird er vom Sattel aus im vollen Galopp."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher berühmte amerikanische Hundertmeiler (160 km in 24 Stunden) durch die Sierra Nevada gilt als härtester Distanzritt der Welt?",
      "a": [
        "Kentucky Endurance Cup",
        "Badlands Trail Ride",
        "Pony Express Marathon",
        "Tevis Cup"
      ],
      "correctIndex": 3,
      "explanation": "Seit 1955 führt der Tevis Cup über den historischen Western States Trail von Truckee bis Auburn in Kalifornien durch extreme Höhenmeter – nur rund die Hälfte der Starter erreicht regulär das Ziel.",
      "exp": "Seit 1955 führt der Tevis Cup über den historischen Western States Trail von Truckee bis Auburn in Kalifornien durch extreme Höhenmeter – nur rund die Hälfte der Starter erreicht regulär das Ziel."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Was bezeichnet man im Dressursport als „Grand Prix Special“?",
      "a": [
        "Eine festgelegte olympische Finalaufgabe",
        "Eine Kür mit freier Musikwahl",
        "Eine Prüfung für fünfjährige Nachwuchspferde",
        "Eine Mannschaftsstaffel im großen Viereck"
      ],
      "correctIndex": 0,
      "explanation": "Der Grand Prix Special zählt zu den anspruchsvollsten festgelegten Dressuraufgaben der Welt und entscheidet bei Olympischen Spielen über die Teammedaillen, während die Kür die Einzelmedaillen vergibt.",
      "exp": "Der Grand Prix Special zählt zu den anspruchsvollsten festgelegten Dressuraufgaben der Welt und entscheidet bei Olympischen Spielen über die Teammedaillen, während die Kür die Einzelmedaillen vergibt."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie wird im Springreiten bei einem Stechen die Rangfolge entschieden, wenn zwei Paare beide fehlerfrei bleiben?",
      "a": [
        "Durch Stilnoten der Richtergruppe",
        "Durch die schnellere gerittene Zeit",
        "Durch das geringere Alter des Pferdes",
        "Durch einen zusätzlichen Mauersprung"
      ],
      "correctIndex": 1,
      "explanation": "Im verkürzten Stechparcours zählen zuerst die wenigsten Strafpunkte und bei Punktgleichheit die schnellste Zeit auf die Hundertstelsekunde genau – enge Wendungen sparen dort oft entscheidende Sekunden.",
      "exp": "Im verkürzten Stechparcours zählen zuerst die wenigsten Strafpunkte und bei Punktgleichheit die schnellste Zeit auf die Hundertstelsekunde genau – enge Wendungen sparen dort oft entscheidende Sekunden."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher Fachbegriff beschreibt beim Springpferd die ideale, geschmeidig über dem Hindernis gewölbte Flugkurve von Kopf, Hals und Rücken?",
      "a": [
        "Kadenz",
        "Suspension",
        "Bascule",
        "Elevation"
      ],
      "correctIndex": 2,
      "explanation": "Bei einer guten Bascule senkt das Pferd über dem Sprung Kopf und Hals nach vorn-unten, wölbt den Rücken auf und zieht die Vorderbeine eng an – das schont die Gelenke und minimiert Abwürfe.",
      "exp": "Bei einer guten Bascule senkt das Pferd über dem Sprung Kopf und Hals nach vorn-unten, wölbt den Rücken auf und zieht die Vorderbeine eng an – das schont die Gelenke und minimiert Abwürfe."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welche Bedeutung hat im Reitsport eine rote Schleife, die in die Schweifrübe eines Pferdes auf Turnieren oder Ausritten eingeflochten ist?",
      "a": [
        "Das Pferd startet erstmals auf einem Turnier",
        "Das Pferd ist ein junger, ungekörter Hengst",
        "Das Pferd hat eine ansteckende Erkältung",
        "Achtung Abstand halten: Das Pferd schlägt aus"
      ],
      "correctIndex": 3,
      "explanation": "Die rote Schweifschleife warnt Reiter auf engen Abreiteplätzen international eindeutig vor einem schlagenden Pferd; eine grüne Schleife kennzeichnet oft unerfahrene Jungpferde, eine weiße gelegentlich Verkaufs- oder Hengsthinweise.",
      "exp": "Die rote Schweifschleife warnt Reiter auf engen Abreiteplätzen international eindeutig vor einem schlagenden Pferd; eine grüne Schleife kennzeichnet oft unerfahrene Jungpferde, eine weiße gelegentlich Verkaufs- oder Hengsthinweise."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie heißt der britische Rennsport-Höhepunkt im Juni in Berkshire, bei dem die Königsfamilie traditionell in offenen Kutschen einfährt?",
      "a": [
        "Royal Ascot",
        "Epsom Derby",
        "Goodwood Festival",
        "York Ebor Meeting"
      ],
      "correctIndex": 0,
      "explanation": "Royal Ascot wurde 1711 von Königin Anne gegründet und vereint fünf Tage Spitzengaloppsport mit strengem Dresscode – im Royal Enclosure sind Cutaway und Zylinder beziehungsweise Hüte Pflicht.",
      "exp": "Royal Ascot wurde 1711 von Königin Anne gegründet und vereint fünf Tage Spitzengaloppsport mit strengem Dresscode – im Royal Enclosure sind Cutaway und Zylinder beziehungsweise Hüte Pflicht."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Wie nennt man in der Vielseitigkeit ein Hindernis mit spitzer, dreieckiger Grundfläche, das beim Anreiten höchste Spurtreue fordert, weil das Pferd seitlich ausbrechen könnte?",
      "a": [
        "Trakehner Graben",
        "Ecke (Corner)",
        "Tiefsprung (Drop)",
        "Bürste (Brush)"
      ],
      "correctIndex": 1,
      "explanation": "Die „Ecke“ (Corner) gehört zu den taktisch anspruchsvollsten Geländesprüngen: Reiter müssen exakt den richtigen Winkel wählen, da das Hindernis zu weit rechts zu breit und zu weit links kaum noch als Sprung erkennbar ist.",
      "exp": "Die „Ecke“ (Corner) gehört zu den taktisch anspruchsvollsten Geländesprüngen: Reiter müssen exakt den richtigen Winkel wählen, da das Hindernis zu weit rechts zu breit und zu weit links kaum noch als Sprung erkennbar ist."
    },
    {
      "cat": "pferde_reitsport",
      "q": "Welcher Ausdruck beschreibt im Dressur- und Vielseitigkeitssport das gleichmäßige, federnde Tempo der Bewegung ohne Eilen und ohne Schleppen?",
      "a": [
        "Durchlässigkeit",
        "Geraderichtung",
        "Kadenz",
        "Anlehnung"
      ],
      "correctIndex": 2,
      "explanation": "Kadenz entsteht erst, wenn zu reinem Takt echter Schwung und Ausdruck hinzukommen – besonders eindrucksvoll sichtbar im versammelten Trab und in der schwebenden Passage.",
      "exp": "Kadenz entsteht erst, wenn zu reinem Takt echter Schwung und Ausdruck hinzukommen – besonders eindrucksvoll sichtbar im versammelten Trab und in der schwebenden Passage."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('pferde_reitsport', DATA);
  }
})();
