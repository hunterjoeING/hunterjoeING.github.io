// Unified quiz bank for "pferde_anatomie" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "pferde_anatomie",
      "q": "An welchem anatomischen Punkt des Pferdekörpers wird offiziell das Stockmaß mit dem Messstock abgenommen?",
      "a": [
        "Am höchsten Punkt des Widerrists",
        "Am höchsten Punkt der Hinterhand",
        "An der Mitte der Sattellage",
        "Am obersten Punkt des Genicks"
      ],
      "correctIndex": 0,
      "explanation": "Der Widerrist wird von den langen Dornfortsätzen der vorderen Brustwirbel gebildet und bleibt unabhängig von der Kopfhaltung konstant – deshalb dient er als verbindlicher Messpunkt.",
      "exp": "Der Widerrist wird von den langen Dornfortsätzen der vorderen Brustwirbel gebildet und bleibt unabhängig von der Kopfhaltung konstant – deshalb dient er als verbindlicher Messpunkt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher Knochen des menschlichen Schultergürtels fehlt im Skelett des Pferdes vollständig?",
      "a": [
        "Das Schulterblatt",
        "Das Schlüsselbein",
        "Das Brustbein",
        "Das Fersenbein"
      ],
      "correctIndex": 1,
      "explanation": "Da Pferde kein Schlüsselbein besitzen, ist der Rumpf rein muskulär über die Rumpfträgermuskulatur zwischen den Vordergliedmaßen aufgehängt – das ermöglicht weite, stoßdämpfende Bewegungen.",
      "exp": "Da Pferde kein Schlüsselbein besitzen, ist der Rumpf rein muskulär über die Rumpfträgermuskulatur zwischen den Vordergliedmaßen aufgehängt – das ermöglicht weite, stoßdämpfende Bewegungen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche Körperregion zwischen der Lende und dem Schweifansatz bezeichnet man beim Pferd als Kruppe?",
      "a": [
        "Die untere Partie der Vorderbrust",
        "Die gewölbte Muskulatur am Unterhals",
        "Die hintere Rückenpartie über dem Becken",
        "Die knöcherne Kante hinter der Ganasche"
      ],
      "correctIndex": 2,
      "explanation": "Die Kruppe beherbergt die gewaltige Kruppen- und Beckenmuskulatur, die den Hauptmotor für Galoppsprünge, Sprints und die Schubkraft über das Hindernis liefert.",
      "exp": "Die Kruppe beherbergt die gewaltige Kruppen- und Beckenmuskulatur, die den Hauptmotor für Galoppsprünge, Sprints und die Schubkraft über das Hindernis liefert."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches Gelenk des menschlichen Arms entspricht anatomisch dem oft fälschlich „Vorderknie“ genannten Karpalgelenk des Pferdes?",
      "a": [
        "Das Schultergelenk",
        "Das Ellenbogengelenk",
        "Das Fingergrundgelenk",
        "Das Handgelenk"
      ],
      "correctIndex": 3,
      "explanation": "Pferde sind Zehenspitzengänger: Das vermeintliche Vorderknie ist anatomisch das Handwurzelgelenk (Karpus), während das eigentliche Kniegelenk weit oben am Hinterbein direkt unter der Flanke liegt.",
      "exp": "Pferde sind Zehenspitzengänger: Das vermeintliche Vorderknie ist anatomisch das Handwurzelgelenk (Karpus), während das eigentliche Kniegelenk weit oben am Hinterbein direkt unter der Flanke liegt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches innere Organ fehlt dem Pferd von Natur aus, weshalb es kontinuierlich kleine Mengen Gallenflüssigkeit in den Dünndarm abgibt?",
      "a": [
        "Die Gallenblase",
        "Die Bauchspeicheldrüse",
        "Die Milz",
        "Der Blinddarm"
      ],
      "correctIndex": 0,
      "explanation": "Als Dauerfresser nimmt das Pferd in der Natur über 16 Stunden täglich kleine Mengen karges Raufutter auf – eine Speicher-Gallenblase für große fettreiche Mahlzeiten war evolutionär überflüssig.",
      "exp": "Als Dauerfresser nimmt das Pferd in der Natur über 16 Stunden täglich kleine Mengen karges Raufutter auf – eine Speicher-Gallenblase für große fettreiche Mahlzeiten war evolutionär überflüssig."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Warum können Pferde sich bei Magenüberladung oder Vergiftung anatomisch nicht erbrechen?",
      "a": [
        "Weil ihre Speiseröhre starr verknöchert ist",
        "Weil der Mageneingang wie ein Ventil schließt",
        "Weil der Magen im Brustkorb eingeklemmt liegt",
        "Weil ihnen der zugehörige Hirnnerv fehlt"
      ],
      "correctIndex": 1,
      "explanation": "Die schräg einmündende Speiseröhre und ein extrem kräftiger Schließmuskel am Mageneingang (Kardia) verhindern den Rückfluss – daher droht bei Aufgasung oder Überladung im Ernstfall eine lebensgefährliche Magenruptur.",
      "exp": "Die schräg einmündende Speiseröhre und ein extrem kräftiger Schließmuskel am Mageneingang (Kardia) verhindern den Rückfluss – daher droht bei Aufgasung oder Überladung im Ernstfall eine lebensgefährliche Magenruptur."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie groß ist das Fassungsvermögen des Pferdemagens bei einem ausgewachsenen Großpferd im Vergleich zu seiner stattlichen Körpergröße?",
      "a": [
        "Etwa 45 bis 55 Liter",
        "Etwa 70 bis 85 Liter",
        "Etwa 15 bis 18 Liter",
        "Etwa 30 bis 40 Liter"
      ],
      "correctIndex": 2,
      "explanation": "Der Pferdemagen ist erstaunlich klein und macht nur rund acht Prozent des gesamten Verdauungstrakts aus – große Kraftfutterrationen auf einmal überfordern ihn rasch und begünstigen Magengeschwüre.",
      "exp": "Der Pferdemagen ist erstaunlich klein und macht nur rund acht Prozent des gesamten Verdauungstrakts aus – große Kraftfutterrationen auf einmal überfordern ihn rasch und begünstigen Magengeschwüre."
    },
    {
      "cat": "pferde_anatomie",
      "q": "In welchem Abschnitt des Verdauungstrakts schließen Mikroorganismen beim Pferd die schwer verdauliche Rohfaser aus Heu und Gras auf?",
      "a": [
        "Im vorderen Magenabschnitt",
        "Im oberen Zwölffingerdarm",
        "Im langen Leerdarm",
        "Im Blind- und Dickdarm"
      ],
      "correctIndex": 3,
      "explanation": "Pferde sind Hinterdarmfermentierer: Allein der Blinddarm fasst rund 30 bis 35 Liter und bildet zusammen mit dem gewaltigen Dickdarm eine biologische Gärkammer für Zellulose.",
      "exp": "Pferde sind Hinterdarmfermentierer: Allein der Blinddarm fasst rund 30 bis 35 Liter und bildet zusammen mit dem gewaltigen Dickdarm eine biologische Gärkammer für Zellulose."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie beschreibt man den genauen Bewegungsablauf des Pferdes im reinen Schritt?",
      "a": [
        "Viertakt ohne Schwebephase",
        "Zweitakt ohne Schwebephase",
        "Viertakt mit Schwebephase",
        "Dreitakt ohne Schwebephase"
      ],
      "correctIndex": 0,
      "explanation": "Im reinen Schritt setzen alle vier Hufe in gleichmäßigem Abstand nacheinander auf (z. B. hinten links, vorn links, hinten rechts, vorn rechts), sodass immer zwei oder drei Beine Bodenkontakt halten.",
      "exp": "Im reinen Schritt setzen alle vier Hufe in gleichmäßigem Abstand nacheinander auf (z. B. hinten links, vorn links, hinten rechts, vorn rechts), sodass immer zwei oder drei Beine Bodenkontakt halten."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher Takt und welche Fußfolge kennzeichnen einen taktreinen Trab?",
      "a": [
        "Lateraler Zweitakt mit Schwebephase",
        "Diagonaler Zweitakt mit Schwebephase",
        "Diagonaler Dreitakt mit Schwebephase",
        "Lateraler Viertakt ohne Schwebephase"
      ],
      "correctIndex": 1,
      "explanation": "Im Trab fußen stets das diagonale Beinpaar (vorn links mit hinten rechts, dann vorn rechts mit hinten links) gleichzeitig auf, getrennt durch einen kurzen Moment der freien Schwebephase.",
      "exp": "Im Trab fußen stets das diagonale Beinpaar (vorn links mit hinten rechts, dann vorn rechts mit hinten links) gleichzeitig auf, getrennt durch einen kurzen Moment der freien Schwebephase."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches Bein setzt bei einem korrekt gesprungenen Rechtsgalopp als Erstes nach der Schwebephase auf dem Boden auf?",
      "a": [
        "Das rechte Hinterbein",
        "Das rechte Vorderbein",
        "Das linke Hinterbein",
        "Das linke Vorderbein"
      ],
      "correctIndex": 2,
      "explanation": "Im Rechtsgalopp (Dreitakt) beginnt die Fußfolge hinten links, es folgen gleichzeitig das rechte Hinterbein und linke Vorderbein als Diagonale, und zuletzt greift das rechte Vorderbein weit nach vorn.",
      "exp": "Im Rechtsgalopp (Dreitakt) beginnt die Fußfolge hinten links, es folgen gleichzeitig das rechte Hinterbein und linke Vorderbein als Diagonale, und zuletzt greift das rechte Vorderbein weit nach vorn."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie unterscheidet sich der Tölt biomechanisch vom gewöhnlichen Trab?",
      "a": [
        "Tölt ist ein Dreitakt mit hoher Schwebephase",
        "Tölt ist ein lateraler Zweitakt im Renntempo",
        "Tölt ist ein diagonaler Zweitakt im Schritt",
        "Tölt ist ein Viertakt ohne jede Schwebephase"
      ],
      "correctIndex": 3,
      "explanation": "Der Tölt hat dieselbe Fußfolge wie der Schritt, jedoch in höherem Tempo bis zum Galopptempo – da immer mindestens ein Huf den Boden berührt, entsteht kaum Auf- und Abbewegung im Sattel.",
      "exp": "Der Tölt hat dieselbe Fußfolge wie der Schritt, jedoch in höherem Tempo bis zum Galopptempo – da immer mindestens ein Huf den Boden berührt, entsteht kaum Auf- und Abbewegung im Sattel."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche Beinpaare bewegen sich in der Gangart Pass (wie dem Rennpass) jeweils gleichzeitig nach vorn?",
      "a": [
        "Die gleichseitigen Beine links und rechts",
        "Die diagonalen Beine über Kreuz",
        "Zuerst beide Vorderbeine, dann hinten",
        "Alle vier Beine in gleichem Abstand"
      ],
      "correctIndex": 0,
      "explanation": "Der Pass ist ein lateraler Zweitakt: Das linke Vorder- und Hinterbein schwingen zusammen vor, dann das rechte Paar – im Rennpass unterbrochen von einer deutlichen Flugphase bei hohen Geschwindigkeiten.",
      "exp": "Der Pass ist ein lateraler Zweitakt: Das linke Vorder- und Hinterbein schwingen zusammen vor, dann das rechte Paar – im Rennpass unterbrochen von einer deutlichen Flugphase bei hohen Geschwindigkeiten."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Was bezeichnet man beim Pferd als „Kreuzgalopp“?",
      "a": [
        "Das korrekte Galoppieren auf der anderen Hand",
        "Vorn auf einer Hand, hinten auf der anderen",
        "Das Überkreuzen der Vorderbeine in der Traversale",
        "Einen fliegenden Wechsel über die Diagonale"
      ],
      "correctIndex": 1,
      "explanation": "Im Kreuzgalopp springt das Pferd etwa vorn rechts, aber hinten links – der Galopp wirkt sofort holprig, unbalanciert und gestört, häufig nach einem misslungenen fliegenden Wechsel oder bei Rückenproblemen.",
      "exp": "Im Kreuzgalopp springt das Pferd etwa vorn rechts, aber hinten links – der Galopp wirkt sofort holprig, unbalanciert und gestört, häufig nach einem misslungenen fliegenden Wechsel oder bei Rückenproblemen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche wichtige Aufgabe erfüllt der sogenannte Hufmechanismus bei jedem einzelnen Schritt des Pferdes?",
      "a": [
        "Er bremst das Pferd auf glattem Asphalt",
        "Er beschleunigt das Nachwachsen des Kronrands",
        "Er weitet den Huf und pumpt Blut zurück",
        "Er schützt den Fesselkopf vor Überdehnung"
      ],
      "correctIndex": 2,
      "explanation": "Bei Belastung weitet sich die Hornkapsel im hinteren Trachtenbereich und flacht das Sohlengewölbe ab; beim Entlasten zieht sie sich zurück – diese „Blutpumpe“ unterstützt den venösen Rückfluss zum Herzen enorm.",
      "exp": "Bei Belastung weitet sich die Hornkapsel im hinteren Trachtenbereich und flacht das Sohlengewölbe ab; beim Entlasten zieht sie sich zurück – diese „Blutpumpe“ unterstützt den venösen Rückfluss zum Herzen enorm."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie nennt man den keilförmigen, elastischen Hornteil in der Mitte der Hufsohle, der Stöße dämpft und den Hufmechanismus antreibt?",
      "a": [
        "Tragrand",
        "Eckstrebe",
        "Weiße Linie",
        "Hufstrahl"
      ],
      "correctIndex": 3,
      "explanation": "Der gesunde Strahl ist gummiartig elastisch, verleiht Griff auf rutschigem Untergrund und leitet den Bodendruck ins Hufpolster weiter – mangelnde Hygiene begünstigt dort die übelriechende Strahlfäule.",
      "exp": "Der gesunde Strahl ist gummiartig elastisch, verleiht Griff auf rutschigem Untergrund und leitet den Bodendruck ins Hufpolster weiter – mangelnde Hygiene begünstigt dort die übelriechende Strahlfäule."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie schnell wächst das Wandhorn eines gesunden Pferdehufes im Durchschnitt pro Monat vom Kronrand nach unten?",
      "a": [
        "Etwa 8 bis 10 Millimeter",
        "Etwa 2 bis 3 Millimeter",
        "Etwa 20 bis 25 Millimeter",
        "Etwa 35 bis 40 Millimeter"
      ],
      "correctIndex": 0,
      "explanation": "Bei rund einem Zentimeter Wachstum pro Monat dauert es etwa neun bis zwölf Monate, bis sich eine gesamte Hufwand einmal komplett vom Kronrand bis zum Tragrand erneuert hat.",
      "exp": "Bei rund einem Zentimeter Wachstum pro Monat dauert es etwa neun bis zwölf Monate, bis sich eine gesamte Hufwand einmal komplett vom Kronrand bis zum Tragrand erneuert hat."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wofür dient die sogenannte „Weiße Linie“ an der Unterseite des Hufs dem Hufschmied beim Beschlagen?",
      "a": [
        "Sie zeigt den genauen Mineralstoffmangel an",
        "Sie markiert die Grenze zwischen Horn und Leben",
        "Sie bestimmt die passende Eisengröße in Zoll",
        "Sie begrenzt die maximale Tiefe des Strahls"
      ],
      "correctIndex": 1,
      "explanation": "Die Weiße Linie verbindet die äußere Hornwand mit der Sohle; Hufnägel müssen exakt im Bereich dieser unempfindlichen Zone nach außen geführt werden, um die durchblutete Huflederhaut nicht zu verletzen („Vernageln“).",
      "exp": "Die Weiße Linie verbindet die äußere Hornwand mit der Sohle; Hufnägel müssen exakt im Bereich dieser unempfindlichen Zone nach außen geführt werden, um die durchblutete Huflederhaut nicht zu verletzen („Vernageln“)."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Was sind die verhornten, ovalen Hautgebilde namens „Kastanien“ an der Innenseite aller vier Pferdebeine?",
      "a": [
        "Alte Narben von Fohlenverletzungen",
        "Duftdrüsen zur Markierung der Weide",
        "Evolutionäre Überreste früherer Zehen",
        "Tastorgane für die Hindernishöhe"
      ],
      "correctIndex": 2,
      "explanation": "Kastanien gelten als Rudimente der im Laufe der Evolution zurückgebildeten ersten Zehe (bzw. Handwurzelballen) – interessanterweise ist ihre Form bei jedem Pferd so individuell wie ein menschlicher Fingerabdruck.",
      "exp": "Kastanien gelten als Rudimente der im Laufe der Evolution zurückgebildeten ersten Zehe (bzw. Handwurzelballen) – interessanterweise ist ihre Form bei jedem Pferd so individuell wie ein menschlicher Fingerabdruck."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie nennt man die zahnfreie Lücke zwischen Schneide- und Backenzähnen im Unterkiefer des Pferdes, auf der ein Trensengebiss zum Liegen kommt?",
      "a": [
        "Gaumenfalte",
        "Zungenkanal",
        "Kinnkettengrube",
        "Lade"
      ],
      "correctIndex": 3,
      "explanation": "Die Laden (Diastema) sind nur von dünner Schleimhaut über dem Kieferknochen bedeckt und extrem druckempfindlich – deshalb liegt ein gut angepasstes Gebiss größtenteils auf der polsternden Zunge auf.",
      "exp": "Die Laden (Diastema) sind nur von dünner Schleimhaut über dem Kieferknochen bedeckt und extrem druckempfindlich – deshalb liegt ein gut angepasstes Gebiss größtenteils auf der polsternden Zunge auf."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche Zähne brechen in der Regel fast ausschließlich bei Hengsten und Wallachen ab dem vierten bis fünften Lebensjahr in der Lade durch?",
      "a": [
        "Die Hakenzähne (Hengstzähne)",
        "Die vorderen Milchzangen",
        "Die hinteren Mahlzähne",
        "Die oberen Eckschneidezähne"
      ],
      "correctIndex": 0,
      "explanation": "Durch die vier zusätzlichen Hakenzähne haben männliche Pferde meist 40 Zähne, während Stuten in der Regel 36 Zähne besitzen (selten bilden auch Stuten kleine Hakenzähne aus).",
      "exp": "Durch die vier zusätzlichen Hakenzähne haben männliche Pferde meist 40 Zähne, während Stuten in der Regel 36 Zähne besitzen (selten bilden auch Stuten kleine Hakenzähne aus)."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Warum werden kleine, direkt vor dem ersten Backenzahn sitzende „Wolfszähne“ bei Reitpferden häufig tierärztlich entfernt?",
      "a": [
        "Sie wachsen unkontrolliert bis in die Nase",
        "Sie können im Kontakt mit dem Gebiss schmerzen",
        "Sie verhindern das Zerkleinern von Raufutter",
        "Sie lösen automatisch eine Kieferentzündung aus"
      ],
      "correctIndex": 1,
      "explanation": "Wolfszähne sind winzige evolutionäre Überreste des ersten Prämolaren; stößt das Trensengebiss beim Reiten dagegen, reagieren Pferde oft mit Kopfschlagen oder Widersetzlichkeit gegen die Hand.",
      "exp": "Wolfszähne sind winzige evolutionäre Überreste des ersten Prämolaren; stößt das Trensengebiss beim Reiten dagegen, reagieren Pferde oft mit Kopfschlagen oder Widersetzlichkeit gegen die Hand."
    },
    {
      "cat": "pferde_anatomie",
      "q": "An welchem typischen Merkmal auf der Außenseite der oberen Eckschneidezähne schätzen Fachleute das Alter eines Pferdes ab etwa zehn Jahren?",
      "a": [
        "An der Färbung des Zahnfleisches",
        "An der Breite der oberen Lippenfalte",
        "An der dunklen Galvayne-Rinne",
        "An der Länge der vorderen Backenzähne"
      ],
      "correctIndex": 2,
      "explanation": "Die längliche Galvayne-Rinne erscheint um das 10. Lebensjahr am Zahnfleischrand, reicht mit etwa 15 Jahren bis zur Zahnmitte, mit 20 bis zur Reibefläche und wächst bis etwa 30 Jahre wieder vollständig heraus.",
      "exp": "Die längliche Galvayne-Rinne erscheint um das 10. Lebensjahr am Zahnfleischrand, reicht mit etwa 15 Jahren bis zur Zahnmitte, mit 20 bis zur Reibefläche und wächst bis etwa 30 Jahre wieder vollständig heraus."
    },
    {
      "cat": "pferde_anatomie",
      "q": "In welchem Normalbereich liegt der Ruhepuls (Herzschläge pro Minute) eines gesunden ausgewachsenen Pferdes?",
      "a": [
        "12 bis 20 Schläge pro Minute",
        "55 bis 70 Schläge pro Minute",
        "75 bis 90 Schläge pro Minute",
        "28 bis 40 Schläge pro Minute"
      ],
      "correctIndex": 3,
      "explanation": "Im Rahmen der PAT-Werte (Puls, Atmung, Temperatur) liegt der Ruhepuls bei 28–40 Schlägen/Minute – gut trainierte Sportpferde schlagen oft noch langsamer, während Schmerzen oder Kolik den Puls rasch über 60 treiben.",
      "exp": "Im Rahmen der PAT-Werte (Puls, Atmung, Temperatur) liegt der Ruhepuls bei 28–40 Schlägen/Minute – gut trainierte Sportpferde schlagen oft noch langsamer, während Schmerzen oder Kolik den Puls rasch über 60 treiben."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche normale Körpertemperatur (rektal gemessen) hat ein gesundes erwachsenes Pferd in Ruhe?",
      "a": [
        "37,5 bis 38,2 Grad Celsius",
        "36,2 bis 36,8 Grad Celsius",
        "38,8 bis 39,4 Grad Celsius",
        "35,8 bis 36,5 Grad Celsius"
      ],
      "correctIndex": 0,
      "explanation": "Ab etwa 38,5 °C spricht man bei erwachsenen Pferden von erhöhter Temperatur, ab 39,0 °C von Fieber; bei jungen Fohlen liegt die normale Körpertemperatur physiologisch etwas höher (bis ca. 38,9 °C).",
      "exp": "Ab etwa 38,5 °C spricht man bei erwachsenen Pferden von erhöhter Temperatur, ab 39,0 °C von Fieber; bei jungen Fohlen liegt die normale Körpertemperatur physiologisch etwas höher (bis ca. 38,9 °C)."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie viele Atemzüge pro Minute macht ein gesundes ausgewachsenes Pferd im Ruhezustand?",
      "a": [
        "22 bis 32 Atemzüge pro Minute",
        "8 bis 16 Atemzüge pro Minute",
        "35 bis 45 Atemzüge pro Minute",
        "2 bis 5 Atemzüge pro Minute"
      ],
      "correctIndex": 1,
      "explanation": "Die ruhige, tiefe Flankenbewegung von 8 bis 16 Zügen pro Minute lässt sich gut an den Nüstern oder am Brustkorb zählen – außerdem atmen Pferde zwingend durch die Nase und können nicht durch das Maul atmen.",
      "exp": "Die ruhige, tiefe Flankenbewegung von 8 bis 16 Zügen pro Minute lässt sich gut an den Nüstern oder am Brustkorb zählen – außerdem atmen Pferde zwingend durch die Nase und können nicht durch das Maul atmen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Was bezeichnet der veterinärmedizinische Sammelbegriff „Kolik“ beim Pferd genau?",
      "a": [
        "Eine ansteckende Virusinfektion der Lunge",
        "Eine akute Entzündung der Huflederhaut",
        "Bauchschmerzen durch Störungen im Verdauungstrakt",
        "Einen schmerzhaften Muskelkrampf in der Kruppe"
      ],
      "correctIndex": 2,
      "explanation": "Kolik ist keine einzelne Krankheit, sondern ein ernst zu nehmender Symptomenkomplex (Scharren, Wälzen, Schwitzen, fehlende Darmgeräusche) – von harmlosen Krämpfen bis zur lebensbedrohlichen Darmverschlingung.",
      "exp": "Kolik ist keine einzelne Krankheit, sondern ein ernst zu nehmender Symptomenkomplex (Scharren, Wälzen, Schwitzen, fehlende Darmgeräusche) – von harmlosen Krämpfen bis zur lebensbedrohlichen Darmverschlingung."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher schmerzhafte Prozess findet im Huf statt, wenn ein Pferd an akuter Hufrehe (Laminitis) erkrankt?",
      "a": [
        "Bakterien zersetzen den feuchten Hufstrahl",
        "Ein Stein drückt eine Blutblase in die Sohle",
        "Die tiefe Beugesehne reißt am Fesselgelenk",
        "Die Huflederhaut entzündet sich und lockert sich"
      ],
      "correctIndex": 3,
      "explanation": "Bei der Hufrehe schwillt die Verbindung zwischen Hufbein und Hornkapsel an; im schlimmsten Fall rotiert oder senkt sich das Hufbein – typisch ist die entlastende „Sägebockstellung“ mit nach vorn gestellten Vorderhufen.",
      "exp": "Bei der Hufrehe schwillt die Verbindung zwischen Hufbein und Hornkapsel an; im schlimmsten Fall rotiert oder senkt sich das Hufbein – typisch ist die entlastende „Sägebockstellung“ mit nach vorn gestellten Vorderhufen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wofür steht die Abkürzung EMS bei Stoffwechselerkrankungen von Pferden und leichtfuttrigen Ponys?",
      "a": [
        "Equines Metabolisches Syndrom",
        "Equines Muskelschwäche-Syndrom",
        "Endokrines Magen-Syndrom",
        "Equines Melanin-Syndrom"
      ],
      "correctIndex": 0,
      "explanation": "EMS ähnelt dem menschlichen Typ-2-Diabetes: Übergewicht, typische Fettpolster am Mähnenkamm („Speckhals“) und Insulinresistenz machen betroffene Pferde extrem anfällig für Hufrehe.",
      "exp": "EMS ähnelt dem menschlichen Typ-2-Diabetes: Übergewicht, typische Fettpolster am Mähnenkamm („Speckhals“) und Insulinresistenz machen betroffene Pferde extrem anfällig für Hufrehe."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches typische äußere Leitsymptom tritt bei vielen älteren Pferden mit der Hormonstörung PPID (Equines Cushing-Syndrom) auf?",
      "a": [
        "Plötzlicher Verlust der gesamten Mähne",
        "Langes, lockiges Fell mit verzögertem Wechsel",
        "Grünliche Verfärbung der Hufsohlen",
        "Starke Schwellung beider Ohrmuscheln"
      ],
      "correctIndex": 1,
      "explanation": "Bei PPID (Pituitary Pars Intermedia Dysfunction) gerät die Hormonsteuerung der Hirnanhangsdrüse aus dem Takt; neben dem typischen verzögerten Fellwechsel (Hypertrichose) zählen Muskelabbau, vermehrtes Trinken und Hufrehe zu den Warnzeichen.",
      "exp": "Bei PPID (Pituitary Pars Intermedia Dysfunction) gerät die Hormonsteuerung der Hirnanhangsdrüse aus dem Takt; neben dem typischen verzögerten Fellwechsel (Hypertrichose) zählen Muskelabbau, vermehrtes Trinken und Hufrehe zu den Warnzeichen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche gelb blühende Weidepflanze enthält leberschädigende Pyrrolizidinalkaloide, die sich auch nach dem Trocknen im Heu nicht abbauen?",
      "a": [
        "Löwenzahn",
        "Scharfer Hahnenfuß",
        "Jakobskreuzkraut",
        "Wiesen-Labkraut"
      ],
      "correctIndex": 2,
      "explanation": "Während Pferde frisches Jakobskreuzkraut auf der Weide wegen der Bitterstoffe meist meiden, verlieren getrocknete Pflanzen im Heu ihren abschreckenden Geschmack – das Gift reichert sich schleichend in der Leber an.",
      "exp": "Während Pferde frisches Jakobskreuzkraut auf der Weide wegen der Bitterstoffe meist meiden, verlieren getrocknete Pflanzen im Heu ihren abschreckenden Geschmack – das Gift reichert sich schleichend in der Leber an."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher immergrüne Zier- und Heckenbaum ist für Pferde so extrem giftig, dass bereits wenige hundert Gramm Nadeln tödlichen Herzstillstand auslösen können?",
      "a": [
        "Fichte",
        "Wacholder",
        "Weißtanne",
        "Eibe"
      ],
      "correctIndex": 3,
      "explanation": "Das Alkaloid Taxin der Eibe wirkt innerhalb weniger Minuten bis Stunden tödlich – leider kommt es immer wieder zu tragischen Vergiftungen, wenn Unwissende Garten- oder Heckenschnitt über den Weidezaun werfen.",
      "exp": "Das Alkaloid Taxin der Eibe wirkt innerhalb weniger Minuten bis Stunden tödlich – leider kommt es immer wieder zu tragischen Vergiftungen, wenn Unwissende Garten- oder Heckenschnitt über den Weidezaun werfen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche schwere, oft tödliche Muskelerkrankung wird bei Weidepferden im Herbst und Frühjahr durch Samen und Keimlinge des Bergahorns ausgelöst?",
      "a": [
        "Atypische Weidemyopathie",
        "Equine Infektiöse Anämie",
        "Periodische Augenentzündung",
        "Chronische Hufrollenerkrankung"
      ],
      "correctIndex": 0,
      "explanation": "Samen und junge Keimlinge des Bergahorns enthalten das Gift Hypoglycin A, das den Fettstoffwechsel der Muskeln blockiert – betroffene Pferde zeigen rasch Muskelschwäche, Zittern und dunkelbraunen Urin.",
      "exp": "Samen und junge Keimlinge des Bergahorns enthalten das Gift Hypoglycin A, das den Fettstoffwechsel der Muskeln blockiert – betroffene Pferde zeigen rasch Muskelschwäche, Zittern und dunkelbraunen Urin."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche giftige Wiesenpflanze blüht zartrosa im Spätsommer bis Herbst, treibt ihre Blätter aber erst im Frühjahr und gefährdet Pferde besonders im Heu?",
      "a": [
        "Wiesen-Schaumkraut",
        "Herbstzeitlose",
        "Rotklee",
        "Kuckucks-Lichtnelke"
      ],
      "correctIndex": 1,
      "explanation": "Die Herbstzeitlose enthält das Zellgift Colchicin, das wie beim Jakobskreuzkraut auch im getrockneten Heu voll wirksam bleibt und zu schweren Koliken, blutigem Durchfall und Kreislaufversagen führt.",
      "exp": "Die Herbstzeitlose enthält das Zellgift Colchicin, das wie beim Jakobskreuzkraut auch im getrockneten Heu voll wirksam bleibt und zu schweren Koliken, blutigem Durchfall und Kreislaufversagen führt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche tägliche Mindestmenge an Raufutter (Heu) empfehlen Fütterungsexperten pro 100 Kilogramm Körpergewicht eines Pferdes?",
      "a": [
        "0,3 bis 0,5 Kilogramm Heu",
        "0,6 bis 0,9 Kilogramm Heu",
        "1,5 bis 2,0 Kilogramm Heu",
        "3,5 bis 4,5 Kilogramm Heu"
      ],
      "correctIndex": 2,
      "explanation": "Ein 600 Kilogramm schweres Warmblut benötigt also mindestens 9 bis 12 Kilogramm gutes Heu pro Tag, um Darmflora, Speichelfluss und Magenschleimhaut gesund zu halten.",
      "exp": "Ein 600 Kilogramm schweres Warmblut benötigt also mindestens 9 bis 12 Kilogramm gutes Heu pro Tag, um Darmflora, Speichelfluss und Magenschleimhaut gesund zu halten."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie lange sollte eine Fresspause beim Pferd höchstens dauern, damit die ständig produzierte Magensäure die empfindliche Magenschleimhaut nicht angreift?",
      "a": [
        "Höchstens 10 Stunden",
        "Höchstens 8 Stunden",
        "Höchstens 12 Stunden",
        "Höchstens 4 Stunden"
      ],
      "correctIndex": 3,
      "explanation": "Anders als beim Menschen produzieren Pferde rund um die Uhr Magensäure; nur durch regelmäßiges Kauen von Raufutter entsteht genügend bikarbonatreicher Speichel als natürlicher Säurepuffer.",
      "exp": "Anders als beim Menschen produzieren Pferde rund um die Uhr Magensäure; nur durch regelmäßiges Kauen von Raufutter entsteht genügend bikarbonatreicher Speichel als natürlicher Säurepuffer."
    },
    {
      "cat": "pferde_anatomie",
      "q": "In welcher Reihenfolge sollten Heu und Kraftfutter bei einer Mahlzeit im Stall idealerweise gefüttert werden?",
      "a": [
        "Erst ausreichend Heu, danach das Kraftfutter",
        "Erst das Kraftfutter, danach langsam Heu",
        "Beides stets trocken im Eimer vermischt",
        "Reihenfolge spielt im Magen keine Rolle"
      ],
      "correctIndex": 0,
      "explanation": "Heu vor Kraftfutter regt den Speichelfluss an, bremst hastiges Schlingen, vermindert das Risiko einer Schlundverstopfung und verhindert, dass Stärke unverdaut in den Dickdarm gelangt.",
      "exp": "Heu vor Kraftfutter regt den Speichelfluss an, bremst hastiges Schlingen, vermindert das Risiko einer Schlundverstopfung und verhindert, dass Stärke unverdaut in den Dickdarm gelangt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches Getreide gilt aufgrund seiner leicht aufschließbaren Stärkestruktur als das verträglichste klassische Kraftfutter für Pferde?",
      "a": [
        "Roher Futterweizen",
        "Gewalzter Hafer",
        "Roher Futterroggen",
        "Ungeflockter Mais"
      ],
      "correctIndex": 1,
      "explanation": "Haferstärke wird im Dünndarm des Pferdes deutlich besser verdaut als die von Gerste oder Mais, die hydrothermisch aufgeschlossen (geflockt) werden sollten; Weizen und Roggen verkleistern im Magen leicht.",
      "exp": "Haferstärke wird im Dünndarm des Pferdes deutlich besser verdaut als die von Gerste oder Mais, die hydrothermisch aufgeschlossen (geflockt) werden sollten; Weizen und Roggen verkleistern im Magen leicht."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie hoch liegt der durchschnittliche tägliche Wasserbedarf eines 600 Kilogramm schweren Warmbluts bei normalem Wetter und leichter Arbeit?",
      "a": [
        "Etwa 5 bis 10 Liter",
        "Etwa 12 bis 18 Liter",
        "Etwa 30 bis 45 Liter",
        "Etwa 90 bis 120 Liter"
      ],
      "correctIndex": 2,
      "explanation": "Bei großer Sommerhitze, intensivem Training oder bei säugenden Stuten kann der tägliche Wasserbedarf sogar leicht auf 60 bis 80 Liter ansteigen – ständiger Zugang zu frischem Wasser ist daher Pflicht.",
      "exp": "Bei großer Sommerhitze, intensivem Training oder bei säugenden Stuten kann der tägliche Wasserbedarf sogar leicht auf 60 bis 80 Liter ansteigen – ständiger Zugang zu frischem Wasser ist daher Pflicht."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Was bezeichnet man in der Pferdemedizin als „Spat“?",
      "a": [
        "Einen Haarbruch an der Schweifrübe",
        "Eine Entzündung der Fesselbeuge",
        "Eine Verengung der Luftröhre im Galopp",
        "Eine Arthrose in den Sprunggelenken"
      ],
      "correctIndex": 3,
      "explanation": "Spat betrifft meist die straffen kleinen Gelenkabteilungen im unteren Sprunggelenk; typisch ist ein „Einlaufen“, bei dem die anfängliche Steifheit nach einigen Minuten Bewegung deutlich nachlässt.",
      "exp": "Spat betrifft meist die straffen kleinen Gelenkabteilungen im unteren Sprunggelenk; typisch ist ein „Einlaufen“, bei dem die anfängliche Steifheit nach einigen Minuten Bewegung deutlich nachlässt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche schmerzhafte Hautentzündung in der hinteren Fesselbeuge entsteht häufig durch dauerhafte Feuchtigkeit, Matsch und Bakterien?",
      "a": [
        "Mauke",
        "Sommerekzem",
        "Regenfäule",
        "Strahlkrebs"
      ],
      "correctIndex": 0,
      "explanation": "Mauke zeigt sich durch gerötete Haut, Schrunden und feste Krusten in der Fesselbeuge – besonders Pferde mit dichtem Kötenbehang oder weißen, unpigmentierten Fesseln sind anfällig.",
      "exp": "Mauke zeigt sich durch gerötete Haut, Schrunden und feste Krusten in der Fesselbeuge – besonders Pferde mit dichtem Kötenbehang oder weißen, unpigmentierten Fesseln sind anfällig."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher Befund an der Brust- oder Lendenwirbelsäule des Pferdes trägt den englischen Fachnamen „Kissing Spines“?",
      "a": [
        "Ein seitliches Abknicken des Halses",
        "Sich berührende Dornfortsätze der Wirbel",
        "Eine angeborene Spalte im Beckenknochen",
        "Ein eingeklemmter Nerv im Kniegelenk"
      ],
      "correctIndex": 1,
      "explanation": "Bei Kissing Spines stehen benachbarte Dornfortsätze der Rückenwirbel so eng, dass sie aneinander reiben können; gezieltes Training über den aufgewölbten Rücken und ein perfekt passender Sattel entlasten enorm.",
      "exp": "Bei Kissing Spines stehen benachbarte Dornfortsätze der Rückenwirbel so eng, dass sie aneinander reiben können; gezieltes Training über den aufgewölbten Rücken und ein perfekt passender Sattel entlasten enorm."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche bakterielle, hochansteckende Infektionskrankheit der oberen Atemwege führt bei Pferden zu geschwollenen, oft vereiternden Kehlgangslymphknoten?",
      "a": [
        "Equine Influenza",
        "Borna-Krankheit",
        "Druse",
        "Piroplasmose"
      ],
      "correctIndex": 2,
      "explanation": "Der Erreger Streptococcus equi subsp. equi löst hohes Fieber, eitrigen Nasenausfluss und Lymphknotenabszesse aus; ein betroffener Stall erfordert strenge Quarantäne und Hygienemaßnahmen.",
      "exp": "Der Erreger Streptococcus equi subsp. equi löst hohes Fieber, eitrigen Nasenausfluss und Lymphknotenabszesse aus; ein betroffener Stall erfordert strenge Quarantäne und Hygienemaßnahmen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Gegen welche weltweit verbreitete Wundinfektion reagieren Pferde empfindlicher als fast alle anderen Haustiere, sodass die Impfung absolut lebenswichtig ist?",
      "a": [
        "Tollwut",
        "Borreliose",
        "Leptospirose",
        "Tetanus"
      ],
      "correctIndex": 3,
      "explanation": "Clostridium-tetani-Sporen lauern überall im Erdboden und im Pferdemist; schon ein winziger Nageltritt kann ohne aktuellen Tetanus-Impfschutz tödlichen Wundstarrkrampf auslösen.",
      "exp": "Clostridium-tetani-Sporen lauern überall im Erdboden und im Pferdemist; schon ein winziger Nageltritt kann ohne aktuellen Tetanus-Impfschutz tödlichen Wundstarrkrampf auslösen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche beiden Impfungen sind für Turnierpferde nach der Leistungs-Prüfungs-Ordnung (LPO) der FN in Deutschland verpflichtend vorgeschrieben?",
      "a": [
        "Influenza und Herpes (EHV-1)",
        "Tetanus und West-Nil-Virus",
        "Druse und Equine Influenza",
        "Tollwut und Herpes (EHV-1)"
      ],
      "correctIndex": 0,
      "explanation": "Seit 2023 schreibt die FN neben der halbjährlichen Influenza-Impfung auch die regelmäßige EHV-1-Herpesimpfung für Turnierpferde vor, um schwere neurologische Ausbrüche auf Turnieren zu verhindern.",
      "exp": "Seit 2023 schreibt die FN neben der halbjährlichen Influenza-Impfung auch die regelmäßige EHV-1-Herpesimpfung für Turnierpferde vor, um schwere neurologische Ausbrüche auf Turnieren zu verhindern."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Was ist das Grundprinzip der modernen „selektiven Entwurmung“ bei erwachsenen Pferden?",
      "a": [
        "Entwurmung streng alle sechs Wochen",
        "Behandlung gezielt nach Kotproben-Befund",
        "Verzicht auf sämtliche Wurmkuren lebenslang",
        "Gabe doppelter Dosis im Hochsommer"
      ],
      "correctIndex": 1,
      "explanation": "Durch regelmäßige Kotuntersuchungen (McMaster-Verfahren) werden vor allem starke Eiausscheider behandelt; das verlangsamt die gefährliche Resistenzbildung bei Kleinen Strongyliden deutlich.",
      "exp": "Durch regelmäßige Kotuntersuchungen (McMaster-Verfahren) werden vor allem starke Eiausscheider behandelt; das verlangsamt die gefährliche Resistenzbildung bei Kleinen Strongyliden deutlich."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche chronische Atemwegserkrankung des Pferdes (früher Dämpfigkeit, COB oder RAO) wird meist durch Staub und Schimmelsporen im Stall und Heu ausgelöst?",
      "a": [
        "Kehlkopfpfeifen",
        "Luftsackmykose",
        "Equines Asthma",
        "Gaumensegelverlagerung"
      ],
      "correctIndex": 2,
      "explanation": "Equines Asthma entsteht durch Überempfindlichkeit gegen organischen Staub; staubarme Einstreu, bedampftes oder gewässertes Heu sowie viel frische Luft im Offenstall sind die wichtigste Therapie.",
      "exp": "Equines Asthma entsteht durch Überempfindlichkeit gegen organischen Staub; staubarme Einstreu, bedampftes oder gewässertes Heu sowie viel frische Luft im Offenstall sind die wichtigste Therapie."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher kleine Insektenstich löst bei empfindlichen Pferden (besonders Isländern und Robustpferden) das stark juckende Sommerekzem aus?",
      "a": [
        "Die Pferdebremse",
        "Die Hirschlausfliege",
        "Die Dasselfliege",
        "Die Gnitze (Bartmücke)"
      ],
      "correctIndex": 3,
      "explanation": "Beim Sommerekzem reagiert das Immunsystem allergisch auf Eiweiße im Speichel von Gnitzen der Gattung Culicoides, die besonders in der Dämmerung aktiv sind – Ekzemerdecken bieten wirksamen Schutz.",
      "exp": "Beim Sommerekzem reagiert das Immunsystem allergisch auf Eiweiße im Speichel von Gnitzen der Gattung Culicoides, die besonders in der Dämmerung aktiv sind – Ekzemerdecken bieten wirksamen Schutz."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie berechnet sich nach den deutschen BMEL-Leitlinien zur Pferdehaltung die empfohlene Mindestfläche einer Einzelbox?",
      "a": [
        "Doppelte Widerristhöhe zum Quadrat",
        "Einfache Widerristhöhe mal vier",
        "Körperlänge mal zwei Meter fest",
        "Pauschale acht Quadratmeter Fläche"
      ],
      "correctIndex": 0,
      "explanation": "Nach der Formel (2 × Widerristhöhe)² benötigt ein 1,70 Meter großes Warmblut mindestens 11,56 Quadratmeter Boxenfläche, damit es sich gefahrlos wälzen, ausstrecken und wieder aufstehen kann.",
      "exp": "Nach der Formel (2 × Widerristhöhe)² benötigt ein 1,70 Meter großes Warmblut mindestens 11,56 Quadratmeter Boxenfläche, damit es sich gefahrlos wälzen, ausstrecken und wieder aufstehen kann."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welches Konzept verfolgt ein moderner „Aktivstall“ oder „Bewegungsstall“ in der Gruppenhaltung von Pferden?",
      "a": [
        "Feste Fütterung in einzelnen Gitterboxen",
        "Räumliche Trennung von Futter, Wasser und Ruhe",
        "Automatische Führanlage statt Weidegang",
        "Haltung ohne Wetterschutz auf Naturböden"
      ],
      "correctIndex": 1,
      "explanation": "Indem Liegehalle, Heuraufen, Tränke und Wälzplatz bewusst weit auseinander liegen, legen Pferde im Aktivstall freiwillig viele Kilometer am Tag im Schritt zurück – ideal für Gelenke, Lunge und Psyche.",
      "exp": "Indem Liegehalle, Heuraufen, Tränke und Wälzplatz bewusst weit auseinander liegen, legen Pferde im Aktivstall freiwillig viele Kilometer am Tag im Schritt zurück – ideal für Gelenke, Lunge und Psyche."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wodurch zeichnet sich ein sogenannter „Paddock Trail“ (Paddock Paradise) als Haltungsform aus?",
      "a": [
        "Eine reine Sandhalle ohne Auslauf",
        "Einzelne schmale Rasenpaddocks nebeneinander",
        "Ein umlaufendes Wegesystem rund um die Weide",
        "Ein spezieller Reitweg für Distanztraining"
      ],
      "correctIndex": 2,
      "explanation": "Das von Jaime Jackson inspirierte Trail-Konzept nutzt unterschiedliche Bodenbeläge (Kies, Sand, Naturboden) auf verschlungenen Rundwegen, um den natürlichen Lauf- und Erkundungsdrang der Herde anzuregen.",
      "exp": "Das von Jaime Jackson inspirierte Trail-Konzept nutzt unterschiedliche Bodenbeläge (Kies, Sand, Naturboden) auf verschlungenen Rundwegen, um den natürlichen Lauf- und Erkundungsdrang der Herde anzuregen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Woran erkennt man einen Dressursattel auf den ersten Blick im Vergleich zu einem Springsattel?",
      "a": [
        "Kurze, weit nach vorn geschnittene Blätter",
        "Ein hohes vorderes Horn am Sattelkopf",
        "Fehlende Steigbügelriemen an der Seite",
        "Lange, gerade geschnittene Sattelblätter"
      ],
      "correctIndex": 3,
      "explanation": "Der Dressursattel besitzt lange, gerade Blätter, einen tieferen Sitz und längere Gurtstrupfen, damit der Reiter mit langem Bein tief einsitzen kann; der Springsattel hat kürzere, vorgezogene Blätter für kürzere Bügel.",
      "exp": "Der Dressursattel besitzt lange, gerade Blätter, einen tieferen Sitz und längere Gurtstrupfen, damit der Reiter mit langem Bein tief einsitzen kann; der Springsattel hat kürzere, vorgezogene Blätter für kürzere Bügel."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche zentrale Aufgabe erfüllt der freie Wirbelkanal an der Unterseite eines gut angepassten Sattels?",
      "a": [
        "Er hält die Dornfortsätze druckfrei",
        "Er speichert Schweiß während des Ritts",
        "Er befestigt die hinteren Packtaschen",
        "Er verhindert das Verrutschen der Decke"
      ],
      "correctIndex": 0,
      "explanation": "Zwischen den beiden Sattelpolstern muss über die gesamte Länge ausreichend Wirbelsäulenfreiheit (meist drei bis vier Finger breit) bleiben, damit das Reitergewicht ausschließlich auf der langen Rückenmuskulatur ruht.",
      "exp": "Zwischen den beiden Sattelpolstern muss über die gesamte Länge ausreichend Wirbelsäulenfreiheit (meist drei bis vier Finger breit) bleiben, damit das Reitergewicht ausschließlich auf der langen Rückenmuskulatur ruht."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie nennt man den vorderen Metall- oder Kunststoffbogen im Sattelbaum, dessen Weite exakt an die Schulterbreite des Pferdes angepasst werden muss?",
      "a": [
        "Sattelkranz",
        "Kopfeisen",
        "Steigbügelhalter",
        "Sattelpausche"
      ],
      "correctIndex": 1,
      "explanation": "Ist das Kopfeisen zu eng, klemmt es die Schulter und verursacht Muskelabbau am Widerrist; ist es zu weit, kippt der Sattel vorn herunter und drückt auf den Widerrist – regelmäßige Sattlerkontrollen sind unverzichtbar.",
      "exp": "Ist das Kopfeisen zu eng, klemmt es die Schulter und verursacht Muskelabbau am Widerrist; ist es zu weit, kippt der Sattel vorn herunter und drückt auf den Widerrist – regelmäßige Sattlerkontrollen sind unverzichtbar."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Worin unterscheidet sich eine Olivenkopftrense von einer normalen Wassertrense mit losen Ringen?",
      "a": [
        "Sie besitzt lange Hebelarme mit Kinnkette",
        "Sie besteht komplett aus weichem Gummi",
        "Ihre Ringe sind fest mit dem Mundstück verbunden",
        "Sie wirkt ausschließlich ohne Gebiss auf die Nase"
      ],
      "correctIndex": 2,
      "explanation": "Durch die fest am Mundstück anliegenden, oval geformten Ringe liegt eine Olivenkopftrense ruhiger im Maul und kann die empfindlichen Maulwinkel nicht einklemmen.",
      "exp": "Durch die fest am Mundstück anliegenden, oval geformten Ringe liegt eine Olivenkopftrense ruhiger im Maul und kann die empfindlichen Maulwinkel nicht einklemmen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche zwei Gebisse werden bei einer klassischen Dressur-Kandarrenzäumung stets gemeinsam im Pferdemaul verschnallt?",
      "a": [
        "Pelham und Hackamore",
        "Wassertrense und Knebeltrense",
        "Kandare und Snaffle-Bit",
        "Kandare und Unterlegtrense"
      ],
      "correctIndex": 3,
      "explanation": "Die dünne Unterlegtrense (mit den oberen Zügeln) übernimmt die reguläre Anlehnung, während die Kandarenstange mit Anzügen und Kinnkette erst in hoher Ausbildung ganz dosiert zur Verfeinerung der Hilfen dient.",
      "exp": "Die dünne Unterlegtrense (mit den oberen Zügeln) übernimmt die reguläre Anlehnung, während die Kandarenstange mit Anzügen und Kinnkette erst in hoher Ausbildung ganz dosiert zur Verfeinerung der Hilfen dient."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie viele Finger sollten bei einem korrekt verschnallten englischen Reithalfter (Nasenriemen) hochkant zwischen Nasenrücken und Leder passen?",
      "a": [
        "Mindestens zwei Finger breit",
        "Genau ein halber Finger breit",
        "Mindestens fünf Finger breit",
        "Gar kein Spielraum erwünscht"
      ],
      "correctIndex": 0,
      "explanation": "Die Zwei-Finger-Regel verhindert das Zuschnüren des Mauls: Ein Pferd muss auch mit Reithalfter frei kauen, abschlucken und entspannen können – auf Turnieren prüfen Stewards dies inzwischen sogar mit speziellen Messlehren.",
      "exp": "Die Zwei-Finger-Regel verhindert das Zuschnüren des Mauls: Ein Pferd muss auch mit Reithalfter frei kauen, abschlucken und entspannen können – auf Turnieren prüfen Stewards dies inzwischen sogar mit speziellen Messlehren."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Woran erkennt man auf den ersten Blick ein Mexikanisches Reithalfter an einer Trense?",
      "a": [
        "Ein tiefer Riemen sitzt vor dem Gebiss",
        "Zwei Riemen kreuzen sich auf dem Nasenrücken",
        "Es besitzt gar keinen Kehl- oder Stirnriemen",
        "Es hat eine schwere Kette unter dem Kinn"
      ],
      "correctIndex": 1,
      "explanation": "Die gekreuzten Riemen mit meist fellgepolsterter Rosette in der Mitte lassen die Nüstern frei atmen – deshalb ist das Mexikanische Reithalfter vor allem bei Spring- und Vielseitigkeitspferden beliebt.",
      "exp": "Die gekreuzten Riemen mit meist fellgepolsterter Rosette in der Mitte lassen die Nüstern frei atmen – deshalb ist das Mexikanische Reithalfter vor allem bei Spring- und Vielseitigkeitspferden beliebt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Worauf wirkt die gebisslose Zäumung „Mechanisches Hackamore“ beim Annehmen der Zügel ein?",
      "a": [
        "Sanft ausschließlich über die Ohren",
        "Über ein weiches Band im Maulwinkel",
        "Über Hebelwirkung auf Nase und Kinn",
        "Über leichten Druck an den Schultern"
      ],
      "correctIndex": 2,
      "explanation": "Gebisslos heißt nicht automatisch mild: Ein mechanisches Hackamore besitzt Metallanzüge mit starker Hebelwirkung auf das empfindliche Nasenbein und gehört deshalb ausschließlich in erfahrene, ruhige Hände.",
      "exp": "Gebisslos heißt nicht automatisch mild: Ein mechanisches Hackamore besitzt Metallanzüge mit starker Hebelwirkung auf das empfindliche Nasenbein und gehört deshalb ausschließlich in erfahrene, ruhige Hände."
    },
    {
      "cat": "pferde_anatomie",
      "q": "In welcher Reihenfolge nutzt man bei der klassischen Fellpflege des Pferdes Striegel und Kardätsche?",
      "a": [
        "Erst Kardätsche, danach harter Metallstriegel",
        "Beide nur für Mähne und langen Schweif",
        "Kardätsche nur an den Beinen, Striegel am Kopf",
        "Erst Striegel zum Lösen, dann Kardätsche"
      ],
      "correctIndex": 3,
      "explanation": "Der Gummi- oder Noppenstriegel löst in kreisenden Bewegungen Dreck und alte Haare auf muskulösen Partien (nie an Kopf und Beinen!); die weiche Kardätsche streicht den Staub in Haarrichtung aus und sorgt für Glanz.",
      "exp": "Der Gummi- oder Noppenstriegel löst in kreisenden Bewegungen Dreck und alte Haare auf muskulösen Partien (nie an Kopf und Beinen!); die weiche Kardätsche streicht den Staub in Haarrichtung aus und sorgt für Glanz."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wofür verwendet man im Stall nach dem Abspritzen oder nach starkem Schwitzen ein sogenanntes Schweißmesser?",
      "a": [
        "Zum Abstreifen von Wasser aus dem Fell",
        "Zum Kürzen der langen Wintermähne",
        "Zum Auskratzen der tiefen Strahlfurchen",
        "Zum Glätten trockener Sattelpolster"
      ],
      "correctIndex": 0,
      "explanation": "Mit dem stumpfen, geschwungenen Gummibügel streicht man überschüssiges Wasser in Fellrichtung ab, damit das Pferd schneller trocknet und sich nicht verkühlt.",
      "exp": "Mit dem stumpfen, geschwungenen Gummibügel streicht man überschüssiges Wasser in Fellrichtung ab, damit das Pferd schneller trocknet und sich nicht verkühlt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher kleine, tief im Huf gelegene Knochen ist zusammen mit der tiefen Beugesehne und dem Schleimbeutel Teil der empfindlichen „Hufrolle“?",
      "a": [
        "Das Griffelbein",
        "Das Strahlbein",
        "Das Kronbein",
        "Das Röhrbein"
      ],
      "correctIndex": 1,
      "explanation": "Das Strahlbein wirkt wie eine Umlenkrolle für die tiefe Beugesehne; chronische Entzündungen oder Umbauten in diesem Bereich nennt man Podotrochlose (Hufrollensyndrom).",
      "exp": "Das Strahlbein wirkt wie eine Umlenkrolle für die tiefe Beugesehne; chronische Entzündungen oder Umbauten in diesem Bereich nennt man Podotrochlose (Hufrollensyndrom)."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie viele Halswirbel besitzt ein Pferd – unabhängig davon, ob es sich um ein winziges Shetlandpony oder ein riesiges Shire Horse handelt?",
      "a": [
        "Genau 12 Halswirbel",
        "Genau 9 Halswirbel",
        "Genau 7 Halswirbel",
        "Genau 5 Halswirbel"
      ],
      "correctIndex": 2,
      "explanation": "Wie fast alle Säugetiere – vom Menschen bis zur Giraffe – besitzt auch jedes Pferd exakt sieben Halswirbel; Unterschiede in der Halslänge entstehen allein durch die Größe der einzelnen Wirbel.",
      "exp": "Wie fast alle Säugetiere – vom Menschen bis zur Giraffe – besitzt auch jedes Pferd exakt sieben Halswirbel; Unterschiede in der Halslänge entstehen allein durch die Größe der einzelnen Wirbel."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher Stoffwechseldefekt (Abkürzung PSSM) führt bei betroffenen Pferden zu schmerzhafter Einlagerung fehlerhafter Zuckermoleküle in der Muskulatur?",
      "a": [
        "Pferde-Sehnenscheiden-Myositis",
        "Periodische Sehnen-Schrumpfung",
        "Protein-Stoffwechsel-Mangel",
        "Polysaccharid-Speicher-Myopathie"
      ],
      "correctIndex": 3,
      "explanation": "Pferde mit PSSM (Typ 1 genetisch nachweisbar, häufig bei Quarter Horses und Kaltblütern) neigen zu steifem Gang und Kreuzverschlägen – stärkearme, fettreiche Fütterung und tägliche gleichmäßige Bewegung helfen entscheidend.",
      "exp": "Pferde mit PSSM (Typ 1 genetisch nachweisbar, häufig bei Quarter Horses und Kaltblütern) neigen zu steifem Gang und Kreuzverschlägen – stärkearme, fettreiche Fütterung und tägliche gleichmäßige Bewegung helfen entscheidend."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Warum sollte ein Pferd unmittelbar nach intensiver Arbeit, wenn es stark schwitzt und schnell atmet, nicht plötzlich mit kaltem Wasser über den Rücken abgespritzt werden?",
      "a": [
        "Es droht Muskelverspannung und Kreislaufstress",
        "Das Fell verliert sofort seine Winterdichte",
        "Die Hufe reißen durch die Nässe sofort ein",
        "Die Poren verstopfen für mehrere Wochen"
      ],
      "correctIndex": 0,
      "explanation": "Erst wird das Pferd im Schritt trockengeführt, bis Atmung und Puls heruntergefahren sind; beim anschließenden Kühlen beginnt man stets herzfern an den Hinterbeinen und arbeitet sich langsam nach oben.",
      "exp": "Erst wird das Pferd im Schritt trockengeführt, bis Atmung und Puls heruntergefahren sind; beim anschließenden Kühlen beginnt man stets herzfern an den Hinterbeinen und arbeitet sich langsam nach oben."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche erstaunliche Besonderheit zeigen die Backenzähne von Pferden (Hypsodontie) im Laufe ihres Lebens?",
      "a": [
        "Sie werden alle fünf Jahre komplett ersetzt",
        "Sie schieben sich lebenslang allmählich nach",
        "Sie wachsen nur im ersten Lebensjahr",
        "Sie bestehen komplett aus weichem Knorpel"
      ],
      "correctIndex": 1,
      "explanation": "Um den starken Abrieb durch hartes Steppengras auszugleichen, besitzen Pferde extrem lange Zahnreserven im Kiefer, die jährlich um etwa zwei bis drei Millimeter nachschieben – ungleichmäßiger Abrieb erzeugt scharfe Kanten, die ein Pferdezahnarzt raspelt.",
      "exp": "Um den starken Abrieb durch hartes Steppengras auszugleichen, besitzen Pferde extrem lange Zahnreserven im Kiefer, die jährlich um etwa zwei bis drei Millimeter nachschieben – ungleichmäßiger Abrieb erzeugt scharfe Kanten, die ein Pferdezahnarzt raspelt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welcher Bereich des Pferdebeins liegt direkt zwischen dem Karpalgelenk (Vorderfußwurzel) und dem Fesselkopf?",
      "a": [
        "Der Oberarm",
        "Das Fesselbein",
        "Das Röhrbein",
        "Das Schultergelenk"
      ],
      "correctIndex": 2,
      "explanation": "Entlang des schlanken Röhrbeins (Metacarpus bzw. Metatarsus) verlaufen die lebenswichtigen Beugesehnen und der Fesselträger – Muskelgewebe gibt es dort keines, weshalb Gamaschen oder Streichkappen vor Schlägen schützen.",
      "exp": "Entlang des schlanken Röhrbeins (Metacarpus bzw. Metatarsus) verlaufen die lebenswichtigen Beugesehnen und der Fesselträger – Muskelgewebe gibt es dort keines, weshalb Gamaschen oder Streichkappen vor Schlägen schützen."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie nennt man die schützende, kleine Metalllasche an der Vorder- oder Seitenkante eines Hufeisens, die das Verrutschen auf dem Huf verhindert?",
      "a": [
        "Stollen",
        "Falz",
        "Schenkel",
        "Aufzug"
      ],
      "correctIndex": 3,
      "explanation": "Vordereisen tragen meist einen zentralen Zehenaufzug, Hintereisen häufig zwei seitliche Seitenaufzüge – sie stabilisieren das Eisen gegen seitliche Scherkräfte beim Abdrücken und Wenden.",
      "exp": "Vordereisen tragen meist einen zentralen Zehenaufzug, Hintereisen häufig zwei seitliche Seitenaufzüge – sie stabilisieren das Eisen gegen seitliche Scherkräfte beim Abdrücken und Wenden."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welche unangenehme Hautreaktion kann das Fressen großer Mengen Johanniskraut bei Pferden mit weißen Abzeichen auslösen?",
      "a": [
        "Schmerzhafte Lichtempfindlichkeit (Sonnenbrand)",
        "Vollständiger Verlust des Winterfells",
        "Bläuliche Verfärbung der gesamten Hufe",
        "Chronische Verkrümmung der Ohrmuscheln"
      ],
      "correctIndex": 0,
      "explanation": "Der Farbstoff Hypericin macht unpigmentierte, rosa Hautstellen (wie große Blessen oder weiße Fesseln) extrem empfindlich gegen UV-Strahlung, was zu schweren nässenden Verbrennungen (Photosensibilisierung) führt.",
      "exp": "Der Farbstoff Hypericin macht unpigmentierte, rosa Hautstellen (wie große Blessen oder weiße Fesseln) extrem empfindlich gegen UV-Strahlung, was zu schweren nässenden Verbrennungen (Photosensibilisierung) führt."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Welchen Zweck erfüllt ein weißer Salzleckstein (Natriumchlorid), der Pferden rund um die Uhr frei zur Verfügung stehen sollte?",
      "a": [
        "Er liefert täglich den gesamten Vitaminbedarf",
        "Er gleicht Salzverluste über den Schweiß aus",
        "Er härtet das Horn an den Vorderhufen",
        "Er schützt den Magen gegen Wurmbefall"
      ],
      "correctIndex": 1,
      "explanation": "Heu und Gras enthalten sehr wenig Natrium, während Pferde über den Schweiß enorme Mengen Elektrolyte verlieren – ein schlichter Salzleckstein deckt den Grundbedarf, ersetzt aber kein bedarfsgerechtes Mineralfutter.",
      "exp": "Heu und Gras enthalten sehr wenig Natrium, während Pferde über den Schweiß enorme Mengen Elektrolyte verlieren – ein schlichter Salzleckstein deckt den Grundbedarf, ersetzt aber kein bedarfsgerechtes Mineralfutter."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie nennt man das klassische warme, breiige Ergänzungsfutter aus Weizenkleie, gekochtem Leinsamen und Hafer, das die Verdauung anregt?",
      "a": [
        "Silage",
        "Heulage",
        "Mash",
        "Pellets"
      ],
      "correctIndex": 2,
      "explanation": "Traditionelles Mash liefert wertvolle Schleimstoffe aus Leinsamen und viel Flüssigkeit, etwa nach anstrengenden Ritten oder im Fellwechsel – wegen des hohen Phosphor-Anteils der Kleie sollte es jedoch nicht täglich gefüttert werden.",
      "exp": "Traditionelles Mash liefert wertvolle Schleimstoffe aus Leinsamen und viel Flüssigkeit, etwa nach anstrengenden Ritten oder im Fellwechsel – wegen des hohen Phosphor-Anteils der Kleie sollte es jedoch nicht täglich gefüttert werden."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Woran lässt sich im Stall am schnellsten prüfen, ob ein Pferd möglicherweise unter einem gefährlichen Flüssigkeitsmangel (Dehydration) leidet?",
      "a": [
        "Am Klang beim Beklopfen der Hufwand",
        "An der Temperatur der Ohrenspitzen",
        "An der Länge der täglichen Liegezeit",
        "An der Hautfaltendauer am Hals"
      ],
      "correctIndex": 3,
      "explanation": "Beim Hautfaltentest hebt man eine Hautfalte am Hals oder an der Schulter an: Bei einem gut hydrierten Pferd glättet sie sich sofort binnen einer Sekunde; bleibt sie stehen, besteht akuter Flüssigkeitsmangel.",
      "exp": "Beim Hautfaltentest hebt man eine Hautfalte am Hals oder an der Schulter an: Bei einem gut hydrierten Pferd glättet sie sich sofort binnen einer Sekunde; bleibt sie stehen, besteht akuter Flüssigkeitsmangel."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie hoch ist die normale kapilläre Rückfüllzeit (KFZ) am Zahnfleisch eines kreislaufgesunden Pferdes nach kurzem Fingerdruck?",
      "a": [
        "Etwa 1 bis 2 Sekunden",
        "Etwa 5 bis 7 Sekunden",
        "Etwa 8 bis 10 Sekunden",
        "Etwa 12 bis 15 Sekunden"
      ],
      "correctIndex": 0,
      "explanation": "Drückt man kurz auf das blassrosa Zahnfleisch, färbt sich der helle Fleck binnen höchstens zwei Sekunden wieder rosa; dauert es länger oder wirkt die Schleimhaut ziegelrot bis bläulich, droht ein Kreislaufschock.",
      "exp": "Drückt man kurz auf das blassrosa Zahnfleisch, färbt sich der helle Fleck binnen höchstens zwei Sekunden wieder rosa; dauert es länger oder wirkt die Schleimhaut ziegelrot bis bläulich, droht ein Kreislaufschock."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Wie lange beträgt die durchschnittliche Trächtigkeitsdauer einer Pferdestute bis zur Geburt ihres Fohlens?",
      "a": [
        "Etwa 9 Monate (270 Tage)",
        "Etwa 11 Monate (335 Tage)",
        "Etwa 14 Monate (420 Tage)",
        "Etwa 7 Monate (215 Tage)"
      ],
      "correctIndex": 1,
      "explanation": "Stuten tragen im Schnitt rund 330 bis 345 Tage (etwa elf Monate); faszinierenderweise können sie den Geburtszeitpunkt bei Unruhe im Stall ein Stück weit hinauszögern und fohlen am liebsten in tiefer nächtlicher Stille.",
      "exp": "Stuten tragen im Schnitt rund 330 bis 345 Tage (etwa elf Monate); faszinierenderweise können sie den Geburtszeitpunkt bei Unruhe im Stall ein Stück weit hinauszögern und fohlen am liebsten in tiefer nächtlicher Stille."
    },
    {
      "cat": "pferde_anatomie",
      "q": "Warum ist die Aufnahme der ersten Biestmilch (Kolostrum) in den ersten Lebensstunden für ein neugeborenes Fohlen absolut überlebenswichtig?",
      "a": [
        "Sie enthält das erste feste Raufutter",
        "Sie härtet sofort die weichen Fohlenhufe",
        "Sie liefert die einzigen mütterlichen Antikörper",
        "Sie bestimmt die spätere Fellfarbe des Fohlens"
      ],
      "correctIndex": 2,
      "explanation": "Anders als beim Menschen lässt die Pferdeplazenta vor der Geburt keine Antikörper durch: Fohlen kommen ohne eigenen Immunschutz zur Welt und können die Abwehrstoffe aus dem Kolostrum nur in den ersten 12 bis 24 Stunden über den Darm aufnehmen.",
      "exp": "Anders als beim Menschen lässt die Pferdeplazenta vor der Geburt keine Antikörper durch: Fohlen kommen ohne eigenen Immunschutz zur Welt und können die Abwehrstoffe aus dem Kolostrum nur in den ersten 12 bis 24 Stunden über den Darm aufnehmen."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('pferde_anatomie', DATA);
  }
})();
