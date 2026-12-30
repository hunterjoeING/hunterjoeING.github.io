// Unified quiz bank for "kaffee_bruehen" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "kaffee_bruehen",
      "q": "Wer erfand 1908 in Dresden den ersten Kaffeefilter aus Löschpapier und einem gelochten Messingbecher?",
      "a": [
        "Melitta Bentz aus Dresden",
        "Hermann Bahlsen aus Hannover",
        "Alfonso Bialetti aus Crusinallo",
        "Peter Schlumbohm aus Kiel"
      ],
      "correctIndex": 0,
      "explanation": "Melitta Bentz stanzte Löcher in einen Messingbecher und legte ein Blatt aus dem Schulheft ihres Sohnes hinein – damit entstand der moderne Papierfilter.",
      "exp": "Melitta Bentz stanzte Löcher in einen Messingbecher und legte ein Blatt aus dem Schulheft ihres Sohnes hinein – damit entstand der moderne Papierfilter."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wofür steht die Zahl 60 im Namen des bekannten Handfilters Hario V60?",
      "a": [
        "Für die empfohlene Grammatur pro Liter Wasser",
        "Für die Anzahl der feinen Spiralrippen im Kegel",
        "Für den 60-Grad-Winkel des konischen Filters",
        "Für das Jahr 1960 als Markteinführung in Tokio"
      ],
      "correctIndex": 2,
      "explanation": "Das „V“ beschreibt die Vektor- oder Kegelform des Filters, und die „60“ bezeichnet exakt den 60-Grad-Neigungswinkel der Innenwände.",
      "exp": "Das „V“ beschreibt die Vektor- oder Kegelform des Filters, und die „60“ bezeichnet exakt den 60-Grad-Neigungswinkel der Innenwände."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche Funktion erfüllen die geschwungenen Spiralrippen an der Innenseite eines Hario V60?",
      "a": [
        "Sie verlangsamen den Fluss gezielt für mehr Körper",
        "Sie halten das Papier von der Wand fern für Luftaustausch",
        "Sie halten grobe Kaffeepartikel ohne Papier zurück",
        "Sie leiten das Wasser exakt spiralförmig nach innen"
      ],
      "correctIndex": 1,
      "explanation": "Ohne Abstand zur Wand würde sich das nasse Filterpapier ansaugen und ein Vakuum erzeugen; die Rippen lassen Luft entweichen und sichern den Durchfluss.",
      "exp": "Ohne Abstand zur Wand würde sich das nasse Filterpapier ansaugen und ein Vakuum erzeugen; die Rippen lassen Luft entweichen und sichern den Durchfluss."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Chemiker entwarf 1941 die berühmte Chemex-Kaffeekaraffe in Sanduhrform?",
      "a": [
        "Alan Adler aus Kalifornien",
        "Ernst Illy aus Triest",
        "Luigi Bezzera aus Mailand",
        "Peter Schlumbohm aus Kiel"
      ],
      "correctIndex": 3,
      "explanation": "Der deutsch-amerikanische Chemiker Peter Schlumbohm kombinierte einen Labor-Erlenmeyerkolben mit einem Glastrichter und schuf eine Design-Ikone des MoMA.",
      "exp": "Der deutsch-amerikanische Chemiker Peter Schlumbohm kombinierte einen Labor-Erlenmeyerkolben mit einem Glastrichter und schuf eine Design-Ikone des MoMA."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche doppelte Aufgabe erfüllt die eingeformte Rinne am Glasrand einer Chemex-Karaffe?",
      "a": [
        "Sie fixiert die Holzmanschette und kühlt den Dampf ab",
        "Sie zeigt den Füllstand an und misst die Brühtemperatur",
        "Sie dient als Ausguss und als Luftkanal beim Brühen",
        "Sie sammelt Kaffeeöle und trennt feine Sedimente ab"
      ],
      "correctIndex": 2,
      "explanation": "Während das Kaffeewasser nach unten tropft, kann die verdrängte Luft aus der unteren Glaskaraffe durch die Ausgussrinne problemlos entweichen.",
      "exp": "Während das Kaffeewasser nach unten tropft, kann die verdrängte Luft aus der unteren Glaskaraffe durch die Ausgussrinne problemlos entweichen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch zeichnet sich der japanische Handfilter Kalita Wave baulich besonders aus?",
      "a": [
        "Durch einen flachen Boden mit drei kleinen Auslauflöchern",
        "Durch ein großes Mittelloch ohne jede innere Rippenstruktur",
        "Durch ein eingebautes Bodenventil für lange Ziehzeiten",
        "Durch einen doppelwandigen Metallkorb ganz ohne Papier"
      ],
      "correctIndex": 0,
      "explanation": "Der flache Boden mit drei kleinen Öffnungen reguliert die Durchflussrate und sorgt zusammen mit dem wellenförmigen Papier für eine sehr gleichmäßige Extraktion.",
      "exp": "Der flache Boden mit drei kleinen Öffnungen reguliert die Durchflussrate und sorgt zusammen mit dem wellenförmigen Papier für eine sehr gleichmäßige Extraktion."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum besitzt das spezielle Filterpapier der Kalita Wave rundherum 20 kleine Falten?",
      "a": [
        "Um die Papierstärke in der Mitte dreifach zu erhöhen",
        "Um das Papier beim Kochen direkt im Wasser zu halten",
        "Um grobe Kaffeebohnen ohne Mühle grob vorzufiltern",
        "Um den Wandkontakt zu minimieren und Stau zu verhindern"
      ],
      "correctIndex": 3,
      "explanation": "Die Wellenform schafft kleine Luftkanäle zwischen Papier und Metall- oder Keramikwand, sodass das Wasser gleichmäßig abfließen kann und nicht stockt.",
      "exp": "Die Wellenform schafft kleine Luftkanäle zwischen Papier und Metall- oder Keramikwand, sodass das Wasser gleichmäßig abfließen kann und nicht stockt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was ist eine besondere Stärke des japanischen Origami-Drippers mit seinen 20 markanten Falten?",
      "a": [
        "Er brüht Kaffee unter 3 Bar Druck wie eine Mokkakanne",
        "Er lässt sich mit konischen und mit Wave-Filtern nutzen",
        "Er benötigt dank glasierter Poren keinerlei Filterpapier",
        "Er erwärmt kaltes Wasser während des Durchlaufs selbst"
      ],
      "correctIndex": 1,
      "explanation": "Die 20 tiefen Rippen des Origami passen exakt zu den Wellen eines Kalita-Wave-Papiers, nehmen aber genauso problemlos konische V60-Filter auf.",
      "exp": "Die 20 tiefen Rippen des Origami passen exakt zu den Wellen eines Kalita-Wave-Papiers, nehmen aber genauso problemlos konische V60-Filter auf."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Nach welchem besonderen Prinzip arbeitet der zylindrische Handfilter Tricolate?",
      "a": [
        "Mit starkem Unterdruck durch eine Vakuumkammer unten",
        "Mit No-Bypass-Perkolation und einem Duschkopf-Aufsatz",
        "Mit komplett geschlossener Immersion und Federstempel",
        "Mit einer doppelten Porzellanscheibe ohne Papierfilter"
      ],
      "correctIndex": 1,
      "explanation": "Beim Tricolate liegt das runde Papier dicht am flachen Boden an, sodass kein Wasser am Kaffeebett vorbeifließt; der Aufsatz verteilt das Wasser sanft.",
      "exp": "Beim Tricolate liegt das runde Papier dicht am flachen Boden an, sodass kein Wasser am Kaffeebett vorbeifließt; der Aufsatz verteilt das Wasser sanft."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Unterschied zeigt sich im Geschmack oft zwischen Flat-Bottom- und konischen Drippern?",
      "a": [
        "Flat-Bottom erzeugt stets doppelt so viel Koffein pro Tasse",
        "Konische Dripper liefern immer deutlich mehr Kaffeesatz",
        "Flat-Bottom kühlt das Wasser in Sekunden auf 70 Grad ab",
        "Flat-Bottom betont oft Süße und Balance, konisch eher Klarheit"
      ],
      "correctIndex": 3,
      "explanation": "Ein flaches, gleichmäßig tiefes Kaffeebett begünstigt ausgewogene Süße und Körper, während konische Filter oft lebendige Säure und klare Aromen hervorheben.",
      "exp": "Ein flaches, gleichmäßig tiefes Kaffeebett begünstigt ausgewogene Süße und Körper, während konische Filter oft lebendige Säure und klare Aromen hervorheben."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum greifen viele Baristas beim Hario V60 im Alltag gern zur Kunststoff-Version statt Keramik?",
      "a": [
        "Kunststoff entzieht dem Brühwasser deutlich weniger Wärme",
        "Kunststoff filtert unerwünschte Bitterstoffe chemisch heraus",
        "Kunststoff vergrößert den Kegelwinkel auf genau 75 Grad",
        "Kunststoff braucht überhaupt kein Vorwärmen mit Wasser"
      ],
      "correctIndex": 0,
      "explanation": "Polypropylen hat eine viel geringere Wärmekapazität und Wärmeleitfähigkeit als Keramik oder Glas – die Brühtemperatur im Kaffeebett bleibt dadurch stabiler.",
      "exp": "Polypropylen hat eine viel geringere Wärmekapazität und Wärmeleitfähigkeit als Keramik oder Glas – die Brühtemperatur im Kaffeebett bleibt dadurch stabiler."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche Form haben klassische Melitta-Filtertüten wie die Größen 102 oder 1x4?",
      "a": [
        "Perfekt rund mit gewelltem Rand für zylindrische Brüher",
        "Spitz zulaufend wie ein schmaler Kegel ohne Bodennaht",
        "Trapezförmig mit einer flachen, schmalen Bodennaht",
        "Quadratisch gefaltet aus extra dickem Laborfilterpapier"
      ],
      "correctIndex": 2,
      "explanation": "Klassische Melitta-Filter sind trapezförmig mit geklebter oder geprägter Bodennaht und passen auf Handfilter mit schmalem Schlitz oder ein bis drei Löchern.",
      "exp": "Klassische Melitta-Filter sind trapezförmig mit geklebter oder geprägter Bodennaht und passen auf Handfilter mit schmalem Schlitz oder ein bis drei Löchern."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch bremst der japanische Kono-Meimon-Dripper den Durchfluss im Vergleich zum V60 ab?",
      "a": [
        "Er nutzt ein eingebautes Federventil aus rostfreiem Stahl",
        "Er hat ein winziges Auslaufloch von nur zwei Millimetern",
        "Er arbeitet komplett ohne Öffnung im unteren Bereich",
        "Seine Rippen reichen nur über die untere Hälfte des Kegels"
      ],
      "correctIndex": 3,
      "explanation": "Im oberen Teil des Kono-Kegels haftet das nasse Papier dicht an der glatten Wand, wodurch weniger Bypass entsteht und das Wasser langsamer durchläuft.",
      "exp": "Im oberen Teil des Kono-Kegels haftet das nasse Papier dicht an der glatten Wand, wodurch weniger Bypass entsteht und das Wasser langsamer durchläuft."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was passiert bei einem konischen Handfilter mit der Tiefe des Kaffeebetts im Vergleich zum Rand?",
      "a": [
        "Es ist außen am Rand am tiefsten und innen hohl",
        "Es ist in der Mitte deutlich tiefer als an den Rändern",
        "Es bleibt über die gesamte Filterfläche exakt gleich hoch",
        "Es schwimmt während des gesamten Brühens an der Oberfläche"
      ],
      "correctIndex": 1,
      "explanation": "Durch die Kegelform sammelt sich in der Spitze deutlich mehr Kaffeemehl übereinander, weshalb die Gießtechnik in der Mitte und am Rand genau abgestimmt wird.",
      "exp": "Durch die Kegelform sammelt sich in der Spitze deutlich mehr Kaffeemehl übereinander, weshalb die Gießtechnik in der Mitte und am Rand genau abgestimmt wird."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum sollte ein Handfilter aus Keramik oder Metall vor dem Brühen gründlich vorgewärmt werden?",
      "a": [
        "Damit sich die feinen Poren der Glasur vollständig schließen",
        "Damit das Kaffeepulver schneller am Boden festkleben kann",
        "Damit das Material dem Brühwasser keine Hitze entzieht",
        "Damit der Kalk im Leitungswasser sofort neutralisiert wird"
      ],
      "correctIndex": 2,
      "explanation": "Kaltes Porzellan, Keramik oder Metall schluckt beim ersten Aufguss schnell mehrere Grad Temperatur, was eine Unterextraktion begünstigen kann.",
      "exp": "Kaltes Porzellan, Keramik oder Metall schluckt beim ersten Aufguss schnell mehrere Grad Temperatur, was eine Unterextraktion begünstigen kann."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Nach welchem Brühverfahren arbeitet eine klassische French Press (Cafetière)?",
      "a": [
        "Voll-Immersion mit anschließender Trennung per Metallsieb",
        "Schnelle Schwerkraft-Perkolation durch dickes Papier",
        "Unterdruck-Vakuumverfahren über einer offenen Flamme",
        "Dampfdruck-Extraktion durch einen geschlossenen Siebkorb"
      ],
      "correctIndex": 0,
      "explanation": "In der French Press zieht das gesamte Kaffeemehl frei im heißen Wasser (Immersion), bevor der feinmaschige Metallstempel die groben Partikel nach unten drückt.",
      "exp": "In der French Press zieht das gesamte Kaffeemehl frei im heißen Wasser (Immersion), bevor der feinmaschige Metallstempel die groben Partikel nach unten drückt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wer erfand 2005 die AeroPress, nachdem er zuvor bereits den bekannten Aerobie-Wurfring entwickelt hatte?",
      "a": [
        "Peter Schlumbohm aus New York",
        "James Hoffmann aus London",
        "Scott Rao aus Kanada",
        "Alan Adler aus Kalifornien"
      ],
      "correctIndex": 3,
      "explanation": "Der Ingenieur und Spielzeug-Erfinder Alan Adler wollte eine einzelne Tasse Kaffee schneller und mit weniger Bitterkeit brühen – so entstand 2005 die AeroPress.",
      "exp": "Der Ingenieur und Spielzeug-Erfinder Alan Adler wollte eine einzelne Tasse Kaffee schneller und mit weniger Bitterkeit brühen – so entstand 2005 die AeroPress."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen Vorteil bietet die sogenannte „Inverted Method“ (umgedrehte Methode) bei der AeroPress?",
      "a": [
        "Sie verdoppelt den möglichen Druck auf rund neun Bar",
        "Sie verhindert vorzeitiges Durchtropfen während der Ziehzeit",
        "Sie macht den Einsatz von Papierfiltern komplett überflüssig",
        "Sie verkürzt die Brühzeit auf genau fünf Sekunden"
      ],
      "correctIndex": 1,
      "explanation": "Steht die AeroPress kopfüber auf dem Kolben, bleibt das gesamte Wasser kontrolliert im Zylinder, bis man den Filter aufschraubt und sie zum Pressen umdreht.",
      "exp": "Steht die AeroPress kopfüber auf dem Kolben, bleibt das gesamte Wasser kontrolliert im Zylinder, bis man den Filter aufschraubt und sie zum Pressen umdreht."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche zwei Brühprinzipien kombiniert die AeroPress beim Herunterdrücken des Kolbens?",
      "a": [
        "Kaltmazeration und Vakuum-Rückzug durch Glasrohre",
        "Dampfdruck-Aufkochen und klassisches Dekantieren",
        "Immersion im Zylinder und sanften Druck durch den Filter",
        "Mehrfache Zirkulation und offene Schwerkraft-Filtration"
      ],
      "correctIndex": 2,
      "explanation": "Zuerst zieht der Kaffee im Wasser (Immersion), und anschließend presst ein sanfter Luftpolsterdruck von etwa 0,3 bis 0,7 Bar den Kaffee durch das Filterpapier.",
      "exp": "Zuerst zieht der Kaffee im Wasser (Immersion), und anschließend presst ein sanfter Luftpolsterdruck von etwa 0,3 bis 0,7 Bar den Kaffee durch das Filterpapier."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie öffnet sich beim Clever Dripper der Ablauf am Ende der Ziehzeit?",
      "a": [
        "Durch einen kleinen elektrischen Schalter am Griff",
        "Durch das Herausziehen eines seitlichen Gummistopfens",
        "Durch ein Bodenventil beim Aufsetzen auf eine Tasse",
        "Durch das vollständige Umdrehen des gesamten Filters"
      ],
      "correctIndex": 2,
      "explanation": "Solange der Clever Dripper auf dem Tisch steht, hält ein Silikonventil den Auslauf dicht; setzt man ihn auf eine Tasse oder Karaffe, drückt der Rand das Ventil auf.",
      "exp": "Solange der Clever Dripper auf dem Tisch steht, hält ein Silikonventil den Auslauf dicht; setzt man ihn auf eine Tasse oder Karaffe, drückt der Rand das Ventil auf."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch ermöglicht der Hario Switch den Wechsel zwischen Immersion und klassischem Pour-Over?",
      "a": [
        "Durch ein drehbares Doppel-Sieb aus feinem Edelstahl",
        "Durch eine Stahlkugel, die den Ablauf per Hebel schließt",
        "Durch austauschbare Filterkörbe mit verschiedenen Löchern",
        "Durch ein Bimetallventil, das bei 90 Grad von selbst öffnet"
      ],
      "correctIndex": 1,
      "explanation": "Ein kleiner Kippschalter hebt oder senkt eine Edelstahlkugel im Silikonboden des Glas-V60 – so lassen sich offenes Aufgießen und Immersion frei kombinieren.",
      "exp": "Ein kleiner Kippschalter hebt oder senkt eine Edelstahlkugel im Silikonboden des Glas-V60 – so lassen sich offenes Aufgießen und Immersion frei kombinieren."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was rät die bekannte French-Press-Methode von James Hoffmann nach dem Aufbrechen der Kaffeekruste?",
      "a": [
        "Einige Minuten warten und den Stempel nur oben ansetzen",
        "Den Stempel sofort kräftig bis zum Glasboden pressen",
        "Den Kaffee noch einmal kurz auf dem Herd aufkochen",
        "Das Kaffeepulver mit kaltem Eiswasser stark abschrecken"
      ],
      "correctIndex": 0,
      "explanation": "Nach dem Abschöpfen des Schaums sinken feine Partikel in fünf bis acht Minuten zu Boden; setzt man das Sieb nur knapp unter der Oberfläche an, bleibt die Tasse viel klarer.",
      "exp": "Nach dem Abschöpfen des Schaums sinken feine Partikel in fünf bis acht Minuten zu Boden; setzt man das Sieb nur knapp unter der Oberfläche an, bleibt die Tasse viel klarer."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was unterscheidet Perkolation (z. B. V60) grundsätzlich von Immersion (z. B. French Press)?",
      "a": [
        "Bei Immersion wird grundsätzlich nur kaltes Wasser genutzt",
        "Bei Perkolation bleibt das Wasser komplett im selben Gefäß",
        "Bei Immersion braucht man immer einen elektrischen Druckkolben",
        "Bei Perkolation fließt laufend frisches Wasser durch das Bett"
      ],
      "correctIndex": 3,
      "explanation": "Bei der Perkolation durchströmt kontinuierlich ungesättigtes Wasser das Kaffeebett, was die Extraktion effizienter macht als in stehendem, zunehmend gesättigtem Wasser.",
      "exp": "Bei der Perkolation durchströmt kontinuierlich ungesättigtes Wasser das Kaffeebett, was die Extraktion effizienter macht als in stehendem, zunehmend gesättigtem Wasser."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum sind reine Immersionsmethoden im Alltag oft fehlertoleranter gegen Überextraktion als Pour-Over?",
      "a": [
        "Weil die Wassertemperatur sofort unter 60 Grad abfällt",
        "Weil in Immersionsgefäßen keine Bitterstoffe löslich sind",
        "Weil das Kaffeewasser sich sättigt und die Extraktion bremst",
        "Weil das Metallgitter alle gelösten Säuren bindet"
      ],
      "correctIndex": 2,
      "explanation": "Je mehr Kaffeestoffe bereits im stehenden Wasser gelöst sind, desto kleiner wird der Konzentrationsunterschied – die weitere Auslaugung verlangsamt sich automatisch.",
      "exp": "Je mehr Kaffeestoffe bereits im stehenden Wasser gelöst sind, desto kleiner wird der Konzentrationsunterschied – die weitere Auslaugung verlangsamt sich automatisch."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen Zweck erfüllt ein Flow Control Filter Cap oder ein Fellow Prismo an einer AeroPress?",
      "a": [
        "Es verhindert Tropfen ohne Umdrehen per Druckventil",
        "Es vergrößert den Zylinder auf das doppelte Volumen",
        "Es mahlt ganze Bohnen direkt über dem Filterpapier",
        "Es kühlt den gebrühten Kaffee über Eiswürfel herunter"
      ],
      "correctIndex": 0,
      "explanation": "Ein druckaktiviertes Silikonventil hält den Kaffee während der Immersion zurück und öffnet sich erst, wenn man aktiv auf den Kolben drückt.",
      "exp": "Ein druckaktiviertes Silikonventil hält den Kaffee während der Immersion zurück und öffnet sich erst, wenn man aktiv auf den Kolben drückt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Mahlgrad empfiehlt sich klassisch für die French Press, um wenig Satz in der Tasse zu haben?",
      "a": [
        "Staubfein gemahlen wie für eine türkische Cezve",
        "Sehr fein gemahlen wie für einen klassischen Siebträger",
        "Extrem fein gemahlen wie Puderzucker ohne Körnung",
        "Grob bis mittel-grob gemahlen wie grobes Meersalz"
      ],
      "correctIndex": 3,
      "explanation": "Da das Metallgewebe deutlich gröbere Maschen hat als Papier, rutscht zu feines Mehl leicht hindurch und macht die Tasse schlammig und überextrahiert.",
      "exp": "Da das Metallgewebe deutlich gröbere Maschen hat als Papier, rutscht zu feines Mehl leicht hindurch und macht die Tasse schlammig und überextrahiert."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen Vorteil bietet ein Hybrid-Brüher wie der Clever Dripper im Vergleich zur French Press?",
      "a": [
        "Er benötigt nur halb so viel gemahlenen Kaffee pro Liter",
        "Er erzeugt durch Metalldruck eine dicke stabile Crema",
        "Er verbindet Immersions-Gleichmäßigkeit mit Papierklarheit",
        "Er funktioniert vollständig ohne Strom und ohne Wasser"
      ],
      "correctIndex": 2,
      "explanation": "Hybrid-Brüher liefern die entspannte, gleichmäßige Extraktion der Immersion, filtern den Kaffee beim Ablaufen aber sauber durch ein klassisches Papierfilter.",
      "exp": "Hybrid-Brüher liefern die entspannte, gleichmäßige Extraktion der Immersion, filtern den Kaffee beim Ablaufen aber sauber durch ein klassisches Papierfilter."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wer entwickelte 1933 in Italien die ikonische achteckige Moka Express aus Aluminium?",
      "a": [
        "Angelo Moriondo aus Turin",
        "Achille Gaggia aus Mailand",
        "Ernesto Valente aus Florenz",
        "Alfonso Bialetti aus Crusinallo"
      ],
      "correctIndex": 3,
      "explanation": "Alfonso Bialetti übertrug 1933 das Prinzip einer dampfbetriebenen Waschlauge-Vorrichtung auf die Kaffeekanne und schuf einen der meistgebauten Alltagsgegenstände.",
      "exp": "Alfonso Bialetti übertrug 1933 das Prinzip einer dampfbetriebenen Waschlauge-Vorrichtung auf die Kaffeekanne und schuf einen der meistgebauten Alltagsgegenstände."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie gelangt das heiße Wasser in einer klassischen Mokkakanne nach oben in die Sammelkammer?",
      "a": [
        "Durch eine eingebaute elektrische Pumpe im Griff",
        "Durch reines Kapillar-Aufsaugen über Baumwolldochte",
        "Durch Dampfdruck im Unterteil über das Steigrohr",
        "Durch das manuelle Herunterdrücken eines Kolbens"
      ],
      "correctIndex": 2,
      "explanation": "Beim Erhitzen dehnen sich Luft und Wasserdampf im verschlossenen Unterteil aus und drücken das heiße Wasser über den Trichter durch das Kaffeemehl nach oben.",
      "exp": "Beim Erhitzen dehnen sich Luft und Wasserdampf im verschlossenen Unterteil aus und drücken das heiße Wasser über den Trichter durch das Kaffeemehl nach oben."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher ungefähre Brühdruck entsteht im Inneren einer gewöhnlichen Herd-Mokkakanne?",
      "a": [
        "Etwa 1 bis 2 Bar Überdruck",
        "Etwa 9 bis 10 Bar Überdruck",
        "Etwa 15 bis 18 Bar Überdruck",
        "Etwa 0,05 Bar reiner Unterdruck"
      ],
      "correctIndex": 0,
      "explanation": "Eine Mokkakanne erreicht nur rund 1 bis 2 Bar und brüht daher einen kräftigen Mokka, aber technisch keinen echten Espresso, der etwa 9 Bar benötigt.",
      "exp": "Eine Mokkakanne erreicht nur rund 1 bis 2 Bar und brüht daher einen kräftigen Mokka, aber technisch keinen echten Espresso, der etwa 9 Bar benötigt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Bis wohin darf das Unterteil einer Mokkakanne maximal mit Wasser befüllt werden?",
      "a": [
        "Genau bis zum oberen Rand des metallenen Schraubgewindes",
        "Bis knapp unterhalb des seitlichen Sicherheitsventils",
        "Genau bis zur Hälfte des kleinen Dampf-Steigrohrs",
        "Bis vollständig über das seitliche Sicherheitsventil"
      ],
      "correctIndex": 1,
      "explanation": "Das Sicherheitsventil muss oberhalb der Wasserlinie frei bleiben, damit im Notfall bei verstopftem Filter Dampf sicher entweichen kann.",
      "exp": "Das Sicherheitsventil muss oberhalb der Wasserlinie frei bleiben, damit im Notfall bei verstopftem Filter Dampf sicher entweichen kann."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum empfehlen Kaffee-Experten, das Unterteil der Mokkakanne bereits mit heißem Wasser zu füllen?",
      "a": [
        "Damit das Kaffeepulver nicht lange vorab überhitzt wird",
        "Damit der Druck im Kessel auf über sechs Bar ansteigt",
        "Damit die Aluminium-Dichtung deutlich länger elastisch bleibt",
        "Damit sich der Kaffee im Unterteil mit dem Wasser mischt"
      ],
      "correctIndex": 0,
      "explanation": "Startet man mit kaltem Wasser, heizt sich die Metallkanne minutenlang auf und röstet das trockene Kaffeemehl im Trichter nach, was bitter-verbrannte Noten fördert.",
      "exp": "Startet man mit kaltem Wasser, heizt sich die Metallkanne minutenlang auf und röstet das trockene Kaffeemehl im Trichter nach, was bitter-verbrannte Noten fördert."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch unterscheidet sich die traditionelle Karlsbader Kanne von modernen Papierfilter-Systemen?",
      "a": [
        "Sie nutzt einen feinen Baumwollsack im Metallgestell",
        "Sie filtert ausschließlich durch ein glasiertes Porzellansieb",
        "Sie arbeitet mit einer gläsernen Vakuum-Doppelkammer",
        "Sie presst den Kaffee mit einem Holzstempel nach unten"
      ],
      "correctIndex": 1,
      "explanation": "Bei der Karlsbader Kanne kommt der Kaffee weder mit Papier noch mit Metall in Berührung – nur geschlitztes Porzellan und ein Wasserverteiler prägen den reinen Geschmack.",
      "exp": "Bei der Karlsbader Kanne kommt der Kaffee weder mit Papier noch mit Metall in Berührung – nur geschlitztes Porzellan und ein Wasserverteiler prägen den reinen Geschmack."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Mahlgrad ist für die Karlsbader Kanne entscheidend, damit das Porzellansieb nicht verstopft?",
      "a": [
        "Staubfein gemahlen wie für einen türkischen Mokka",
        "Fein gemahlen wie für eine klassische Herd-Mokkakanne",
        "Mittel-fein gemahlen wie für einen kleinen Hario V60",
        "Sehr grob gemahlen mit möglichst wenig Feinstanteil"
      ],
      "correctIndex": 3,
      "explanation": "Die feinen Schlitze im Porzellansieb setzen sich bei zu feinem Kaffeemehl rasch zu; ideal ist eine sehr grobe, gleichmäßige Mahlung fast wie feiner Grieß.",
      "exp": "Die feinen Schlitze im Porzellansieb setzen sich bei zu feinem Kaffeemehl rasch zu; ideal ist eine sehr grobe, gleichmäßige Mahlung fast wie feiner Grieß."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie zieht ein Syphon-Kaffeebereiter (Vakuumbereiter) den fertigen Kaffee am Ende zurück in den unteren Glaskolben?",
      "a": [
        "Durch Öffnen eines mechanischen Hahns am Steigrohr",
        "Durch manuelles Pumpen an einem seitlichen Gummiball",
        "Durch Unterdruck beim Abkühlen des unteren Kolbens",
        "Durch langsames Kippen der gesamten Glasapparatur"
      ],
      "correctIndex": 2,
      "explanation": "Nimmt man die Wärmequelle weg, kondensiert der Wasserdampf im unteren Kolben; der entstehende Unterdruck saugt den gebrühten Kaffee sauber durch den Filter zurück.",
      "exp": "Nimmt man die Wärmequelle weg, kondensiert der Wasserdampf im unteren Kolben; der entstehende Unterdruck saugt den gebrühten Kaffee sauber durch den Filter zurück."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche Mahlung und Filterung kennzeichnen die Zubereitung in einer traditionellen Ibrik (Cezve)?",
      "a": [
        "Grob gemahlen und über ein doppeltes Papierfilter gegossen",
        "Mittel gemahlen und durch ein feines Porzellansieb gefiltert",
        "Staubfein gemahlen und ungefiltert mit Kaffeesatz serviert",
        "Sehr grob gemahlen und kalt über 18 Stunden ausgezogen"
      ],
      "correctIndex": 2,
      "explanation": "Für die Ibrik oder Cezve wird Kaffee puderfein gemahlen, direkt mit Wasser erhitzt und ungefiltert eingeschenkt – der Satz setzt sich am Tassenboden ab.",
      "exp": "Für die Ibrik oder Cezve wird Kaffee puderfein gemahlen, direkt mit Wasser erhitzt und ungefiltert eingeschenkt – der Satz setzt sich am Tassenboden ab."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie funktioniert die klassische neapolitanische Kippkanne (Cuccumella) nach dem Aufkochen des Wassers?",
      "a": [
        "Der Dampf drückt das Wasser unter hohem Druck nach oben",
        "Ein Federstempel presst das Pulver gegen den Deckel",
        "Eine Vakuumkammer saugt das Wasser durch ein Glasrohr",
        "Man wendet die Kanne um 180 Grad für Schwerkraft-Durchlauf"
      ],
      "correctIndex": 3,
      "explanation": "Sobald das Wasser kocht und aus dem kleinen Kontrollloch dampft, dreht man die Cuccumella komplett auf den Kopf – das Wasser sickert dann drucklos durch den Kaffee.",
      "exp": "Sobald das Wasser kocht und aus dem kleinen Kontrollloch dampft, dreht man die Cuccumella komplett auf den Kopf – das Wasser sickert dann drucklos durch den Kaffee."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie ist der traditionelle vietnamesische Phin-Kaffeefilter aufgebaut?",
      "a": [
        "Als kleiner Metallfilter mit Press-Sieb direkt auf der Tasse",
        "Als zweistöckige Glaskaraffe mit Stofffilter und Spiritusbrenner",
        "Als achteckiger Aluminiumkessel mit Gummidichtung und Ventil",
        "Als hoher Porzellankegel mit dreilagigem Filterpapier"
      ],
      "correctIndex": 0,
      "explanation": "Der kompakte Phin aus Edelstahl oder Aluminium sitzt direkt auf dem Glas; eine innere Siebscheibe beschwert das Kaffeemehl, während heißes Wasser langsam durchtropft.",
      "exp": "Der kompakte Phin aus Edelstahl oder Aluminium sitzt direkt auf dem Glas; eine innere Siebscheibe beschwert das Kaffeemehl, während heißes Wasser langsam durchtropft."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum neigen klassische Herd-Perkolatoren mit Steigrohr und Glasdeckel oft zu bitterem Kaffee?",
      "a": [
        "Weil sie nur mit kaltem Wasser unter 40 Grad arbeiten",
        "Weil bereits gebrühter Kaffee mehrfach über das Pulver läuft",
        "Weil das Kaffeepulver dabei vollständig vakuumverpackt bleibt",
        "Weil der eingebaute Papierfilter alle süßen Aromen blockiert"
      ],
      "correctIndex": 1,
      "explanation": "Im Aufkoch-Perkolator zirkuliert der heiße Kaffee im Kreislauf immer wieder über dasselbe Kaffeebett und kocht dabei auf, was rasch zu starker Überextraktion führt.",
      "exp": "Im Aufkoch-Perkolator zirkuliert der heiße Kaffee im Kreislauf immer wieder über dasselbe Kaffeebett und kocht dabei auf, was rasch zu starker Überextraktion führt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie lange zieht klassischer Cold Brew im Durchschnitt bei kaltem oder zimmerwarmem Wasser?",
      "a": [
        "Etwa 30 bis 90 Sekunden",
        "Etwa 12 bis 24 Stunden",
        "Etwa 3 bis 5 Minuten",
        "Etwa 5 bis 7 Tage"
      ],
      "correctIndex": 1,
      "explanation": "Da kaltes Wasser Aromastoffe viel langsamer löst als heißes, benötigt die Kalt-Immersion meist 12 bis 24 Stunden für eine runde, säurearme Extraktion.",
      "exp": "Da kaltes Wasser Aromastoffe viel langsamer löst als heißes, benötigt die Kalt-Immersion meist 12 bis 24 Stunden für eine runde, säurearme Extraktion."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was ist das Kernprinzip von „Japanese Iced Coffee“ beziehungsweise „Flash Brew“?",
      "a": [
        "Kaffee wird 24 Stunden im Gefrierfach kalt ausgezogen",
        "Kaffee wird heiß gebrüht und danach drei Stunden gekühlt",
        "Filterkaffee wird heiß direkt auf Eiswürfel gebrüht",
        "Eiswasser wird unter hohem Druck durch feines Pulver gepresst"
      ],
      "correctIndex": 2,
      "explanation": "Beim Flash Brew tropft frisch heiß gebrühter Filterkaffee direkt auf Eis in der Karaffe – die schockartige Abkühlung konserviert flüchtige Frucht- und Blütenaromen.",
      "exp": "Beim Flash Brew tropft frisch heiß gebrühter Filterkaffee direkt auf Eis in der Karaffe – die schockartige Abkühlung konserviert flüchtige Frucht- und Blütenaromen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie berücksichtigt man die Eiswürfel im Rezept für einen ausgewogenen Japanese Iced Coffee?",
      "a": [
        "Sie ersetzen etwa 30 bis 40 Prozent der gesamten Wassermenge",
        "Sie werden erst nach dem Abkühlen zusätzlich dazugegeben",
        "Sie ersetzen exakt die Hälfte der abgewogenen Kaffeemenge",
        "Sie spielen für das Brühverhältnis rechnerisch keine Rolle"
      ],
      "correctIndex": 0,
      "explanation": "Damit der Kaffee nicht verwässert, zieht man das Gewicht der Eiswürfel vom heißen Brühwasser ab – die Summe aus heißem Wasser und Eis ergibt das Zielverhältnis.",
      "exp": "Damit der Kaffee nicht verwässert, zieht man das Gewicht der Eiswürfel vom heißen Brühwasser ab – die Summe aus heißem Wasser und Eis ergibt das Zielverhältnis."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch unterscheidet sich ein Cold Drip (Kyoto Tower) technisch von normalem Cold Brew?",
      "a": [
        "Das Kaffeemehl schwimmt 24 Stunden im geschlossenen Glas",
        "Der Kaffee wird heiß aufgekocht und mit Stickstoff gekühlt",
        "Ein Motor rührt das kalte Kaffeebett ununterbrochen um",
        "Eiswasser tropft über Stunden langsam durch das Kaffeebett"
      ],
      "correctIndex": 3,
      "explanation": "Beim Cold Drip handelt es sich um kalte Perkolation: Ein Ventil gibt etwa einen Tropfen pro Sekunde frei, was ein klareres, oft likörartiges Profil ergibt.",
      "exp": "Beim Cold Drip handelt es sich um kalte Perkolation: Ein Ventil gibt etwa einen Tropfen pro Sekunde frei, was ein klareres, oft likörartiges Profil ergibt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welches Gas sorgt beim „Nitro Cold Brew“ für die feinporige, cremige Schaumkrone ohne Milch?",
      "a": [
        "Reiner Sauerstoff unter Druck",
        "Kohlendioxid aus der Patrone",
        "Edelgas Argon wie beim Wein",
        "Stickstoff über einen Zapfhahn"
      ],
      "correctIndex": 3,
      "explanation": "Stickstoff (N2) wird unter Druck eingeleitet und über eine feine Siebscheibe gezapft, wodurch winzige Bläschen und ein samtiges Mundgefühl entstehen.",
      "exp": "Stickstoff (N2) wird unter Druck eingeleitet und über eine feine Siebscheibe gezapft, wodurch winzige Bläschen und ein samtiges Mundgefühl entstehen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum verwendet man für Nitro Cold Brew Stickstoff statt gewöhnlicher Kohlensäure (CO2)?",
      "a": [
        "Stickstoff bildet feinere Bläschen und erzeugt keine Säure",
        "Kohlensäure löst sich in kaltem Kaffee überhaupt nicht auf",
        "Stickstoff verdoppelt den Koffeingehalt während der Lagerung",
        "Kohlensäure würde den kalten Kaffee sofort fest gefrieren"
      ],
      "correctIndex": 0,
      "explanation": "CO2 reagiert mit Wasser zu Kohlensäure, was den Kaffee scharf und säuerlich macht; Stickstoff bleibt geschmacksneutral und formt eine stabile, cremige Textur.",
      "exp": "CO2 reagiert mit Wasser zu Kohlensäure, was den Kaffee scharf und säuerlich macht; Stickstoff bleibt geschmacksneutral und formt eine stabile, cremige Textur."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum wird Cold Brew häufig als starkes Konzentrat (z. B. 1:5) statt sofort trinkfertig angesetzt?",
      "a": [
        "Weil dünner Cold Brew erst nach fünf Tagen Farbe annimmt",
        "Weil er so platzsparend lagert und flexibel verdünnt wird",
        "Weil kaltes Wasser sonst überhaupt kein Koffein extrahiert",
        "Weil ein Konzentrat niemals gefiltert werden muss"
      ],
      "correctIndex": 1,
      "explanation": "Ein Konzentrat spart Platz im Kühlschrank, hält sich oft rund eine Woche und lässt sich nach Wunsch mit Wasser, Eiswürfeln oder Milch auf Trinkstärke bringen.",
      "exp": "Ein Konzentrat spart Platz im Kühlschrank, hält sich oft rund eine Woche und lässt sich nach Wunsch mit Wasser, Eiswürfeln oder Milch auf Trinkstärke bringen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen praktischen Nachteil haben ungebleichte, braune Papierfilter gegenüber gebleichten weißen Filtern oft?",
      "a": [
        "Sie geben leichter einen Eigengeschmack nach Pappe ab",
        "Sie lassen sämtliche groben Kaffeepartikel ungehindert durch",
        "Sie lösen sich in heißem Wasser über 90 Grad langsam auf",
        "Sie verdoppeln die Durchlaufzeit bei jeder Brühmethode"
      ],
      "correctIndex": 0,
      "explanation": "Ungebleichtes Naturpapier enthält noch mehr Ligninreste und bringt ohne sehr gründliches Ausspülen merklich schneller eine holzig-pappige Note in die Tasse.",
      "exp": "Ungebleichtes Naturpapier enthält noch mehr Ligninreste und bringt ohne sehr gründliches Ausspülen merklich schneller eine holzig-pappige Note in die Tasse."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Mit welchem Verfahren werden hochwertige weiße Kaffeefilter heute in der Regel gebleicht?",
      "a": [
        "Mit hochkonzentrierter Zitronensäure",
        "Mit flüssigem elementarem Chlorgas",
        "Mit umweltschonender Sauerstoffbleiche",
        "Mit reinem UV-Licht ohne jede Chemie"
      ],
      "correctIndex": 2,
      "explanation": "Moderne Markenfilter nutzen fast durchweg Sauerstoffbleiche (TCF/ECF-frei von Elementarchlor), wodurch das Papier geschmacksneutral und umweltverträglicher bleibt.",
      "exp": "Moderne Markenfilter nutzen fast durchweg Sauerstoffbleiche (TCF/ECF-frei von Elementarchlor), wodurch das Papier geschmacksneutral und umweltverträglicher bleibt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche zwei positiven Effekte hat das Ausspülen des Papierfilters mit heißem Wasser vor dem Brühen?",
      "a": [
        "Es härtet das Wasser auf und senkt den pH-Wert gezielt",
        "Es verstopft grobe Poren und bindet überschüssiges Koffein",
        "Es löst den Kleber der Naht und weitet den Auslauf auf",
        "Es entfernt Papiergeschmack und wärmt Filter samt Gefäß"
      ],
      "correctIndex": 3,
      "explanation": "Ein kurzer Spülgang wäscht mögliche Papiernoten aus, legt das Filterpapier sauber an die Innenwand an und bringt Dripper sowie Karaffe auf Temperatur.",
      "exp": "Ein kurzer Spülgang wäscht mögliche Papiernoten aus, legt das Filterpapier sauber an die Innenwand an und bringt Dripper sowie Karaffe auf Temperatur."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche öligen Inhaltsstoffe des Kaffees werden von Papierfiltern fast vollständig zurückgehalten?",
      "a": [
        "Koffein und natürliche Chlorogensäuren",
        "Die Diterpene Cafestol und Kahweol",
        "Alle wasserlöslichen Fruchtzucker-Arten",
        "Gelöste Magnesium- und Calcium-Ionen"
      ],
      "correctIndex": 1,
      "explanation": "Papierfilter binden die öligen Diterpene Cafestol und Kahweol fast komplett – das sorgt für ein klares Tassenprofil und hält zudem die cholesterinsteigernden Stoffe zurück.",
      "exp": "Papierfilter binden die öligen Diterpene Cafestol und Kahweol fast komplett – das sorgt für ein klares Tassenprofil und hält zudem die cholesterinsteigernden Stoffe zurück."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wodurch erzeugt das spezielle Chemex-Filterpapier einen außergewöhnlich klaren, teeartigen Filterkaffee?",
      "a": [
        "Es ist beschichtet mit einer feinen Schicht Aktivkohle",
        "Es ist rund 20 bis 30 Prozent dicker als normales Papier",
        "Es besteht vollständig aus gewebtem Edelstahl-Mikrogeflecht",
        "Es besitzt eingearbeitete Mineralien zur Wasserenthärtung"
      ],
      "correctIndex": 1,
      "explanation": "Das dicke, dreifach gefaltete Chemex-Spezialpapier hält selbst feinste Öle und Schwebstoffe zurück, weshalb Chemex-Kaffee besonders sauber und leicht wirkt.",
      "exp": "Das dicke, dreifach gefaltete Chemex-Spezialpapier hält selbst feinste Öle und Schwebstoffe zurück, weshalb Chemex-Kaffee besonders sauber und leicht wirkt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie verändert ein Dauerfilter aus Edelstahl-Gewebe das Ergebnis gegenüber einem Papierfilter?",
      "a": [
        "Der Kaffee wird deutlich klarer und fast völlig ölfrei",
        "Der Kaffee verliert sämtliche dunklen Röstaromen komplett",
        "Der Kaffee enthält mehr Öle, mehr Körper und etwas Sediment",
        "Der Kaffee braucht immer mindestens zehn Minuten Durchlauf"
      ],
      "correctIndex": 2,
      "explanation": "Metallfilter lassen natürliche Kaffeeöle und sehr feine Partikel (Fines) passieren, was für ein volleres, schwereres Mundgefühl und leichte Trübung sorgt.",
      "exp": "Metallfilter lassen natürliche Kaffeeöle und sehr feine Partikel (Fines) passieren, was für ein volleres, schwereres Mundgefühl und leichte Trübung sorgt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was ist charakteristisch für das Brühen mit einem japanischen Stofffilter (Nel Drip aus Flanell)?",
      "a": [
        "Er liefert eine samtige Textur mit Ölen, aber ohne Satz",
        "Er darf nach Gebrauch niemals mit Wasser abgespült werden",
        "Er wird wie Einwegpapier nach jedem Aufguss weggeworfen",
        "Er hält noch mehr Öle zurück als ein dickes Chemex-Papier"
      ],
      "correctIndex": 0,
      "explanation": "Ein Flanell-Stofffilter lässt feine Öle durch, stoppt aber fast alle Feststoffe; zur Pflege wird er ausgekocht und zwischen Einsätzen meist feucht im Kühlschrank gelagert.",
      "exp": "Ein Flanell-Stofffilter lässt feine Öle durch, stoppt aber fast alle Feststoffe; zur Pflege wird er ausgekocht und zwischen Einsätzen meist feucht im Kühlschrank gelagert."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was verursacht beim Pour-Over das gefürchtete „Clogging“, also das plötzliche Verstopfen des Filters?",
      "a": [
        "Zu grobes Kaffeemehl mit großen Lücken zwischen den Körnern",
        "Zu viele Feinstpartikel (Fines), die die Papierporen zusetzen",
        "Zu heißes Wasser über 95 Grad, das die Zellulose schmilzt",
        "Zu weiches Wasser mit extrem niedriger Karbonathärte"
      ],
      "correctIndex": 1,
      "explanation": "Wandern sehr feine Mahlpartikel durch starke Agitation nach unten in die Papierporen, verstopfen sie den Ablauf – die Durchlaufzeit steigt stark an und der Kaffee wird bitter.",
      "exp": "Wandern sehr feine Mahlpartikel durch starke Agitation nach unten in die Papierporen, verstopfen sie den Ablauf – die Durchlaufzeit steigt stark an und der Kaffee wird bitter."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Richtwert gilt weltweit als klassische „Golden Ratio“ für ausgewogenen Filterkaffee?",
      "a": [
        "Etwa 30 Gramm Kaffee pro Liter Wasser",
        "Etwa 100 Gramm Kaffee pro Liter Wasser",
        "Etwa 60 Gramm Kaffee pro Liter Wasser",
        "Etwa 150 Gramm Kaffee pro Liter Wasser"
      ],
      "correctIndex": 2,
      "explanation": "60 Gramm Kaffee auf einen Liter Wasser (entspricht rund 1:16,7) liefern bei richtiger Extraktion eine ausgewogene Stärke von etwa 1,3 bis 1,4 Prozent gelösten Feststoffen.",
      "exp": "60 Gramm Kaffee auf einen Liter Wasser (entspricht rund 1:16,7) liefern bei richtiger Extraktion eine ausgewogene Stärke von etwa 1,3 bis 1,4 Prozent gelösten Feststoffen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen chemisch-physikalischen Zweck hat das „Blooming“ (Vorbrühen) zu Beginn eines Pour-Overs?",
      "a": [
        "Eingeschlossenes CO2 entweicht für gleichmäßigen Kontakt",
        "Überschüssiges Koffein verdampft in den ersten 30 Sekunden",
        "Das Kaffeemehl kühlt dabei auf genau 75 Grad herunter",
        "Die Kaffeekörner lösen sich vollständig im Brühwasser auf"
      ],
      "correctIndex": 0,
      "explanation": "Frisch gemahlener Kaffee stößt bei Wasserkontakt Kohlendioxid aus; das Blooming lässt dieses Gas entweichen, damit das Wasser danach gleichmäßig ins Kaffeemehl eindringt.",
      "exp": "Frisch gemahlener Kaffee stößt bei Wasserkontakt Kohlendioxid aus; das Blooming lässt dieses Gas entweichen, damit das Wasser danach gleichmäßig ins Kaffeemehl eindringt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche Wassermenge nutzt man beim Blooming typischerweise bezogen auf das Gewicht des Kaffeemehls?",
      "a": [
        "Genau die Hälfte des Kaffeemehlgewichts",
        "Etwa das Zwei- bis Dreifache des Kaffeemehlgewichts",
        "Etwa das Zehn- bis Zwölffache des Kaffeemehlgewichts",
        "Sofort die komplette Brühwassermenge auf einen Schlag"
      ],
      "correctIndex": 1,
      "explanation": "Bei 15 Gramm Kaffee reichen etwa 30 bis 45 Gramm Wasser für 30 bis 45 Sekunden, um das gesamte Pulver ohne großen Durchlauf vollständig zu benetzen.",
      "exp": "Bei 15 Gramm Kaffee reichen etwa 30 bis 45 Gramm Wasser für 30 bis 45 Sekunden, um das gesamte Pulver ohne großen Durchlauf vollständig zu benetzen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum gehört ein Schwanenhals-Wasserkocher (Gooseneck Kettle) zur Standardausrüstung beim Pour-Over?",
      "a": [
        "Er erhitzt Leitungswasser doppelt so schnell auf 100 Grad",
        "Er entkalkt hartes Wasser automatisch durch das dünne Rohr",
        "Er erzeugt durch den dünnen Ausguss einen leichten Überdruck",
        "Er erlaubt präzise Kontrolle über Flussrate und Auftreffpunkt"
      ],
      "correctIndex": 3,
      "explanation": "Der geschwungene, dünne Auslauf ermöglicht einen ruhigen, konstanten Strahl, mit dem sich Agitation, Gießmuster und Durchflussmenge exakt steuern lassen.",
      "exp": "Der geschwungene, dünne Auslauf ermöglicht einen ruhigen, konstanten Strahl, mit dem sich Agitation, Gießmuster und Durchflussmenge exakt steuern lassen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie wirkt sich stärkere Agitation – etwa durch kräftiges Gießen oder Umrühren – auf die Extraktion aus?",
      "a": [
        "Sie senkt die Extraktion und macht den Kaffee wässriger",
        "Sie hat keinerlei messbaren Einfluss auf den Geschmack",
        "Sie bremst das Ausgasen von CO2 während des Bloomings",
        "Sie erhöht die Extraktion, kann aber Fines nach unten spülen"
      ],
      "correctIndex": 3,
      "explanation": "Mehr Bewegung im Kaffeebett fördert den Stoffaustausch und steigert die Extraktion; zu viel Turbulenz mobilisiert jedoch Feinstpartikel und kann den Filter verstopfen.",
      "exp": "Mehr Bewegung im Kaffeebett fördert den Stoffaustausch und steigert die Extraktion; zu viel Turbulenz mobilisiert jedoch Feinstpartikel und kann den Filter verstopfen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wozu dient der sogenannte „Rao Spin“, also das sanfte Schwenken des Handfilters während des Durchlaufs?",
      "a": [
        "Es kühlt die Oberfläche rasch ab und schließt das Papier",
        "Es spült Kaffeemehl von der Wand ab und ebnet das Bett",
        "Es presst die restliche Luft gewaltsam aus dem Kaffeesatz",
        "Es trennt leichte Bitterstoffe von schweren Fruchtsäuren"
      ],
      "correctIndex": 1,
      "explanation": "Benannt nach Kaffee-Autor Scott Rao, verhindert ein sanftes Kreisen hohe Pulverränder am Papier und sorgt für ein flaches Kaffeebett am Ende des Drawdowns.",
      "exp": "Benannt nach Kaffee-Autor Scott Rao, verhindert ein sanftes Kreisen hohe Pulverränder am Papier und sorgt für ein flaches Kaffeebett am Ende des Drawdowns."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was versteht man beim Filterkaffee unter „Bypass-Brühen“?",
      "a": [
        "Heißes Wasser direkt in den fertigen Kaffee geben zum Verdünnen",
        "Das Brühwasser zweimal hintereinander durch dasselbe Mehl gießen",
        "Den Filter mit kaltem Wasser ausspülen statt mit heißem",
        "Ganz ohne Papierfilter direkt durch ein leeres Sieb brühen"
      ],
      "correctIndex": 0,
      "explanation": "Beim absichtlichen Bypass brüht man zunächst etwas konzentrierter und fügt anschließend reines heißes Wasser hinzu – so sinkt die Stärke ohne weitere Extraktion von Bitterstoffen.",
      "exp": "Beim absichtlichen Bypass brüht man zunächst etwas konzentrierter und fügt anschließend reines heißes Wasser hinzu – so sinkt die Stärke ohne weitere Extraktion von Bitterstoffen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche typische Gesamtdurchlaufzeit (Drawdown) gilt als grober Richtwert für eine Einzelportion im V60?",
      "a": [
        "Etwa 30 bis 45 Sekunden",
        "Etwa 6 bis 8 Minuten",
        "Etwa 2:30 bis 3:30 Minuten",
        "Etwa 12 bis 15 Minuten"
      ],
      "correctIndex": 2,
      "explanation": "Je nach Bohne, Mahlgrad und Rezept liegt ein klassischer V60-Aufguss meist zwischen zweieinhalb und dreieinhalb Minuten – entscheidend bleibt jedoch immer der Geschmack.",
      "exp": "Je nach Bohne, Mahlgrad und Rezept liegt ein klassischer V60-Aufguss meist zwischen zweieinhalb und dreieinhalb Minuten – entscheidend bleibt jedoch immer der Geschmack."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher Temperaturbereich des Brühwassers ist für die meisten Filterkaffees optimal?",
      "a": [
        "Etwa 90 bis 96 Grad Celsius",
        "Etwa 70 bis 76 Grad Celsius",
        "Etwa 80 bis 84 Grad Celsius",
        "Genau 100 Grad sprudelnd kochend"
      ],
      "correctIndex": 0,
      "explanation": "Zwischen 90 und 96 °C lösen sich Säuren, Zucker und Aromastoffe ausgewogen; hellere Filterkaffees vertragen oft höhere Temperaturen als dunklere, leichter lösliche Bohnen.",
      "exp": "Zwischen 90 und 96 °C lösen sich Säuren, Zucker und Aromastoffe ausgewogen; hellere Filterkaffees vertragen oft höhere Temperaturen als dunklere, leichter lösliche Bohnen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche geschmacklichen Hinweise deuten bei einem Filterkaffee klassisch auf Unterextraktion hin?",
      "a": [
        "Schwer, holzig, trocken-adstringierend und stark bitter",
        "Süß, sirupartig, ausgewogen und langanhaltend im Abgang",
        "Rauchig, aschig, dickflüssig und extrem dunkel in der Farbe",
        "Scharf sauer, dünn, unausgewogen und mit kurzem Abgang"
      ],
      "correctIndex": 3,
      "explanation": "Bei der Extraktion lösen sich Säuren schneller als Süße und Bitterstoffe; bricht der Prozess zu früh ab, überwiegen spitze Säure und ein leerer, wässriger Eindruck.",
      "exp": "Bei der Extraktion lösen sich Säuren schneller als Süße und Bitterstoffe; bricht der Prozess zu früh ab, überwiegen spitze Säure und ein leerer, wässriger Eindruck."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie beeinflusst pulsierendes Gießen in mehreren Schüben den Pour-Over gegenüber einem einzigen Aufguss?",
      "a": [
        "Es verhindert jeglichen Kontakt zwischen Wasser und Papier",
        "Es senkt die Extraktion garantiert um mindestens die Hälfte",
        "Es erhöht meist Agitation, Temperaturstabilität und Extraktion",
        "Es halbiert die benötigte Wassermenge bei gleicher Tassengröße"
      ],
      "correctIndex": 2,
      "explanation": "Mehrere kleinere Gießintervalle bringen wiederholt frisches heißes Wasser ins Bett und sorgen durch erneute Bewegung meist für eine höhere, gut steuerbare Extraktion.",
      "exp": "Mehrere kleinere Gießintervalle bringen wiederholt frisches heißes Wasser ins Bett und sorgen durch erneute Bewegung meist für eine höhere, gut steuerbare Extraktion."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Zu wie viel Prozent besteht eine fertige Tasse Filterkaffee im Durchschnitt aus reinem Wasser?",
      "a": [
        "Zu rund 85 bis 88 Prozent",
        "Zu rund 98 bis 98,5 Prozent",
        "Zu rund 90 bis 92 Prozent",
        "Zu rund 75 bis 80 Prozent"
      ],
      "correctIndex": 1,
      "explanation": "Nur etwa 1,3 bis 1,5 Prozent einer Tasse Filterkaffee sind gelöste Kaffeestoffe – über 98 Prozent sind Wasser, weshalb die Wasserqualität den Geschmack massiv prägt.",
      "exp": "Nur etwa 1,3 bis 1,5 Prozent einer Tasse Filterkaffee sind gelöste Kaffeestoffe – über 98 Prozent sind Wasser, weshalb die Wasserqualität den Geschmack massiv prägt."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche beiden Mineral-Ionen bestimmen die Gesamthärte (GH) von Kaffeewasser maßgeblich?",
      "a": [
        "Natrium und Kalium",
        "Eisen und Kupfer",
        "Calcium und Magnesium",
        "Chlorid und Sulfat"
      ],
      "correctIndex": 2,
      "explanation": "Die Gesamthärte (General Hardness, GH) misst die Konzentration gelöster Calcium- und Magnesium-Ionen, die wie kleine Magneten an Aromamoleküle im Kaffee andocken.",
      "exp": "Die Gesamthärte (General Hardness, GH) misst die Konzentration gelöster Calcium- und Magnesium-Ionen, die wie kleine Magneten an Aromamoleküle im Kaffee andocken."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen besonderen Einfluss wird Magnesium-Ionen im Brühwasser gegenüber Calcium zugeschrieben?",
      "a": [
        "Magnesium sorgt für starke Kalkkrusten schon bei 50 Grad",
        "Magnesium neutralisiert jede Säure zu einem flachen Geschmack",
        "Magnesium verhindert die Extraktion von Koffein vollständig",
        "Magnesium bindet besonders gut fruchtige, helle Aromen"
      ],
      "correctIndex": 3,
      "explanation": "Magnesium-Ionen sind klein und stark geladen; sie binden besonders gut an kleinere, sauerstoffreiche Aromamoleküle, die fruchtige und blumige Noten im Kaffee tragen.",
      "exp": "Magnesium-Ionen sind klein und stark geladen; sie binden besonders gut an kleinere, sauerstoffreiche Aromamoleküle, die fruchtige und blumige Noten im Kaffee tragen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welche chemische Rolle spielt die Karbonathärte (KH / Alkalinität) im Kaffeewasser?",
      "a": [
        "Sie beschleunigt den Wasserdurchfluss im Papierfilter",
        "Sie erhöht die Siedetemperatur des Wassers auf 108 Grad",
        "Sie bindet ausschließlich das natürliche Kaffeeöl im Filter",
        "Sie wirkt als Hydrogencarbonat-Puffer gegen Kaffeesäuren"
      ],
      "correctIndex": 3,
      "explanation": "Die Alkalinität besteht vor allem aus Hydrogencarbonat (HCO3-) und puffert die organischen Säuren des Kaffees ab – genau die richtige Menge sorgt für Balance.",
      "exp": "Die Alkalinität besteht vor allem aus Hydrogencarbonat (HCO3-) und puffert die organischen Säuren des Kaffees ab – genau die richtige Menge sorgt für Balance."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie schmeckt Filterkaffee typischerweise, wenn das Brühwasser eine viel zu hohe Karbonathärte (KH) besitzt?",
      "a": [
        "Flach, stumpf, kreidig und ohne lebendige Fruchtsäure",
        "Extrem spitz, zitronig und unangenehm sauer im Abgang",
        "Besonders blumig, leicht und außergewöhnlich komplex",
        "Stark salzig mit einem metallischen Nachgeschmack"
      ],
      "correctIndex": 0,
      "explanation": "Zu viel Hydrogencarbonat neutralisiert die feinen Fruchtsäuren des Kaffees komplett; die Tasse verliert ihre Brillanz und wirkt dumpf, schwer oder kreidig.",
      "exp": "Zu viel Hydrogencarbonat neutralisiert die feinen Fruchtsäuren des Kaffees komplett; die Tasse verliert ihre Brillanz und wirkt dumpf, schwer oder kreidig."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Was passiert geschmacklich, wenn man Filterkaffee mit reinem destilliertem Wasser ohne Mineralien brüht?",
      "a": [
        "Der Kaffee wird extrem süß, cremig und besonders vollmundig",
        "Der Kaffee schmeckt flach-scharf und unangenehm sauer",
        "Der Kaffee extrahiert doppelt so viele fruchtige Aromen",
        "Der Kaffee verliert seine braune Farbe und bleibt klar"
      ],
      "correctIndex": 1,
      "explanation": "Ohne Magnesium und Calcium fehlen Bindungspartner für komplexe Aromen, und ohne KH-Puffer wirken selbst milde Kaffeesäuren scharf, dünn und unausgewogen.",
      "exp": "Ohne Magnesium und Calcium fehlen Bindungspartner für komplexe Aromen, und ohne KH-Puffer wirken selbst milde Kaffeesäuren scharf, dünn und unausgewogen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welchen idealen Ziel-pH-Wert empfiehlt die Specialty Coffee Association (SCA) für Kaffeewasser?",
      "a": [
        "Neutral bei etwa pH 7,0 (Bereich ca. 6,5 bis 7,5)",
        "Stark sauer bei etwa pH 4,5 (Bereich ca. 4,0 bis 5,0)",
        "Stark alkalisch bei etwa pH 9,5 (Bereich ca. 9,0 bis 10,0)",
        "Leicht sauer bei etwa pH 5,2 (Bereich ca. 5,0 bis 5,5)"
      ],
      "correctIndex": 0,
      "explanation": "Die SCA-Richtlinie sieht neutrales Wasser um pH 7,0 vor; bei zu stark saurem oder alkalischem Wasser geraten Extraktion und Säurewahrnehmung rasch aus dem Gleichgewicht.",
      "exp": "Die SCA-Richtlinie sieht neutrales Wasser um pH 7,0 vor; bei zu stark saurem oder alkalischem Wasser geraten Extraktion und Säurewahrnehmung rasch aus dem Gleichgewicht."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Welcher ungefähre Alkalinitäts-Zielwert (KH als CaCO3) gilt laut SCA-Richtlinie als optimal für Filterkaffee?",
      "a": [
        "Genau 0 mg/L ohne jeden Puffer",
        "Etwa 180 bis 250 mg/L sehr hart",
        "Etwa 40 mg/L für ausgewogene Säure",
        "Über 400 mg/L wie starkes Mineralwasser"
      ],
      "correctIndex": 2,
      "explanation": "Rund 40 mg/L Alkalinität (etwa 2 bis 3 °dH Karbonathärte) puffern überschüssige Schärfe ab, lassen aber feine Fruchtnoten im Filterkaffee klar strahlen.",
      "exp": "Rund 40 mg/L Alkalinität (etwa 2 bis 3 °dH Karbonathärte) puffern überschüssige Schärfe ab, lassen aber feine Fruchtnoten im Filterkaffee klar strahlen."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Warum kombinieren viele Spezialitäten-Kaffeebars eine Umkehrosmose-Anlage mit anschließender Remineralisierung?",
      "a": [
        "Um das Wasser erst zu reinigen und dann gezielt zu mineralisieren",
        "Um dem Wasser Sauerstoff zu entziehen und es länger haltbar zu machen",
        "Um den Siedepunkt des Wassers auf unter 85 Grad abzusenken",
        "Um das Leitungswasser ohne Erhitzen auf 94 Grad vorzuwärmen"
      ],
      "correctIndex": 0,
      "explanation": "Die Umkehrosmose entfernt schwankende oder unerwünschte Stoffe aus dem Leitungswasser; über Mineralmischungen entsteht dann ein reproduzierbares ideales GH/KH-Profil.",
      "exp": "Die Umkehrosmose entfernt schwankende oder unerwünschte Stoffe aus dem Leitungswasser; über Mineralmischungen entsteht dann ein reproduzierbares ideales GH/KH-Profil."
    },
    {
      "cat": "kaffee_bruehen",
      "q": "Wie entstehen weiße Kalkablagerungen (Kesselstein) beim Erhitzen von hartem Wasser im Wasserkocher?",
      "a": [
        "Durch kristallisiertes Natriumchlorid aus dem Trinkwasser",
        "Durch ausfallendes Calciumcarbonat beim Verlust von CO2",
        "Durch abgelagerte Kaffeeöle aus dem Dampf beim Ausgießen",
        "Durch oxidiertes Magnesium, das mit dem Edelstahl reagiert"
      ],
      "correctIndex": 1,
      "explanation": "Beim Erhitzen entweicht gelöstes Kohlendioxid, wodurch sich lösliches Calciumhydrogencarbonat in schwer lösliches Calciumcarbonat umwandelt und als Kalk ablagert.",
      "exp": "Beim Erhitzen entweicht gelöstes Kohlendioxid, wodurch sich lösliches Calciumhydrogencarbonat in schwer lösliches Calciumcarbonat umwandelt und als Kalk ablagert."
    }
  ];
  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('kaffee_bruehen', DATA);
  }
})();
