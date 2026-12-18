// Unified quiz bank for "pferde_verhalten" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "pferde_verhalten",
      "q": "Welcher anatomische Mechanismus ermöglicht es Pferden, im Stehen ermüdungsfrei zu dösen, ohne dass die Hinterbeine einknicken?",
      "a": [
        "Der Spannsägenmechanismus",
        "Das starre Knie-Bandsystem",
        "Der Fesselträger-Verschluss",
        "Die statische Hufverriegelung"
      ],
      "correctIndex": 0,
      "explanation": "Beim Stehapparat hakt die Kniescheibe über einen Knochenwulst des Oberschenkels ein und verbindet Knie- und Sprunggelenk über Sehnenzüge so, dass das Pferd fast ohne Muskelkraft stehen und ein Hinterbein entlasten („schildern“) kann.",
      "exp": "Beim Stehapparat hakt die Kniescheibe über einen Knochenwulst des Oberschenkels ein und verbindet Knie- und Sprunggelenk über Sehnenzüge so, dass das Pferd fast ohne Muskelkraft stehen und ein Hinterbein entlasten („schildern“) kann."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum müssen Pferde trotz ihres genialen Stehapparates regelmäßig flach auf der Seite liegen, um vollständig zu regenerieren?",
      "a": [
        "Nur im Liegen sinkt der Ruhepuls unter 40",
        "Nur im Liegen erreichen sie REM-Schlaf",
        "Nur im Liegen arbeitet die Dickdarm-Verdauung",
        "Nur im Liegen erholt sich der Hufmechanismus"
      ],
      "correctIndex": 1,
      "explanation": "Während des erholsamen REM-Schlafs (Traumschlafs) erschlafft die gesamte Skelettmuskulatur; ein stehendes Pferd würde sofort zusammenbrechen – Pferde brauchen dafür täglich etwa 30 bis 60 Minuten ungestörtes Liegen.",
      "exp": "Während des erholsamen REM-Schlafs (Traumschlafs) erschlafft die gesamte Skelettmuskulatur; ein stehendes Pferd würde sofort zusammenbrechen – Pferde brauchen dafür täglich etwa 30 bis 60 Minuten ungestörtes Liegen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man das typische Verhalten, bei dem ein Pferd die Oberlippe hochkrempelt, den Kopf hebt und intensiv Luft einzieht?",
      "a": [
        "Koppen",
        "Gähnen",
        "Flehmen",
        "Weben"
      ],
      "correctIndex": 2,
      "explanation": "Beim Flehmen leitet das Pferd feine Duftstoffe und Pheromone (etwa von rossigen Stuten oder ungewohnten Gerüchen) in das Jacobsonsche Organ (Vomeronasalorgan) oberhalb des Gaumens zur chemischen Analyse.",
      "exp": "Beim Flehmen leitet das Pferd feine Duftstoffe und Pheromone (etwa von rossigen Stuten oder ungewohnten Gerüchen) in das Jacobsonsche Organ (Vomeronasalorgan) oberhalb des Gaumens zur chemischen Analyse."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie groß ist das gesamte Rundum-Sichtfeld eines Pferdes dank seiner seitlich am Schädel liegenden Augen ungefähr?",
      "a": [
        "Etwa 180 Grad",
        "Etwa 240 Grad",
        "Etwa 290 Grad",
        "Etwa 350 Grad"
      ],
      "correctIndex": 3,
      "explanation": "Als Fluchttier der offenen Steppe überschaut das Pferd fast den gesamten Horizont gleichzeitig – nur direkt vor den Nüstern und unmittelbar hinter dem Schweif liegen kleine tote Winkel.",
      "exp": "Als Fluchttier der offenen Steppe überschaut das Pferd fast den gesamten Horizont gleichzeitig – nur direkt vor den Nüstern und unmittelbar hinter dem Schweif liegen kleine tote Winkel."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wo befinden sich die beiden wichtigsten toten Winkel im Sichtfeld eines geradeaus blickenden Pferdes?",
      "a": [
        "Direkt vor der Nase und hinter der Kruppe",
        "Links neben der Schulter und über dem Rücken",
        "Direkt unter dem Bauch und vor den Ohren",
        "Rechts neben dem Widerrist und an den Hufen"
      ],
      "correctIndex": 0,
      "explanation": "Deshalb erschrecken Pferde leicht, wenn man sich lautlos direkt von hinten nähert – beim Herantreten spricht man das Pferd ruhig an und streicht an der Schulter entlang, bevor man hinter ihm vorbeigeht.",
      "exp": "Deshalb erschrecken Pferde leicht, wenn man sich lautlos direkt von hinten nähert – beim Herantreten spricht man das Pferd ruhig an und streicht an der Schulter entlang, bevor man hinter ihm vorbeigeht."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Farben können Pferde mit ihrem dichromatischen Farbsehen im Vergleich zum Menschen kaum voneinander unterscheiden?",
      "a": [
        "Blau und Gelb",
        "Rot und Grün",
        "Weiß und Schwarz",
        "Blau und Grau"
      ],
      "correctIndex": 1,
      "explanation": "Pferde besitzen nur zwei Zapfentypen (für Blau und Gelb-Grün), sehen also ähnlich wie ein Mensch mit Rot-Grün-Schwäche – im Parcoursbau wählt man deshalb starke Hell-Dunkel- oder Blau-Gelb-Kontraste.",
      "exp": "Pferde besitzen nur zwei Zapfentypen (für Blau und Gelb-Grün), sehen also ähnlich wie ein Mensch mit Rot-Grün-Schwäche – im Parcoursbau wählt man deshalb starke Hell-Dunkel- oder Blau-Gelb-Kontraste."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche spiegelnde Zellschicht im Pferdeauge sorgt dafür, dass Pferde in der Dämmerung und Nacht deutlich besser sehen als Menschen?",
      "a": [
        "Corpus luteum",
        "Membrana tympani",
        "Tapetum lucidum",
        "Fovea centralis"
      ],
      "correctIndex": 2,
      "explanation": "Das Tapetum lucidum reflektiert einfallendes Restlicht ein zweites Mal über die Netzhaut und lässt Pferdeaugen im Scheinwerferlicht grünlich-bläulich aufleuchten; dafür dauert die Umstellung zwischen grellem Licht und dunklem Hänger deutlich länger als beim Menschen.",
      "exp": "Das Tapetum lucidum reflektiert einfallendes Restlicht ein zweites Mal über die Netzhaut und lässt Pferdeaugen im Scheinwerferlicht grünlich-bläulich aufleuchten; dafür dauert die Umstellung zwischen grellem Licht und dunklem Hänger deutlich länger als beim Menschen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum ist das Abschneiden oder Rasieren der langen Tasthaare (Vibrissen) an Maul und Augen beim Pferd in Deutschland tierschutzrechtlich verboten?",
      "a": [
        "Weil sie die Nüstern vor Regen schützen",
        "Weil sie die Körpertemperatur regulieren",
        "Weil das Abschneiden starke Blutungen auslöst",
        "Weil sie lebenswichtige Tastsinnesorgane sind"
      ],
      "correctIndex": 3,
      "explanation": "Die tief in Nervenendigungen verankerten Vibrissen ersetzen im vorderen toten Winkel das Sehen: Mit ihnen prüft das Pferd Futter, Abstände und Hindernisse – ihr Kürzen gilt als Amputation eines Sinnesorgans.",
      "exp": "Die tief in Nervenendigungen verankerten Vibrissen ersetzen im vorderen toten Winkel das Sehen: Mit ihnen prüft das Pferd Futter, Abstände und Hindernisse – ihr Kürzen gilt als Amputation eines Sinnesorgans."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Um wie viel Grad kann ein Pferd jede einzelne Ohrmuschel unabhängig von der anderen drehen, um Geräusche exakt zu orten?",
      "a": [
        "Bis zu 180 Grad",
        "Bis zu 90 Grad",
        "Bis zu 60 Grad",
        "Bis zu 270 Grad"
      ],
      "correctIndex": 0,
      "explanation": "Zehn eigene Ohrmuskeln pro Ohr machen das Pferdeohr zu einem beweglichen Richtmikrofon – zudem hört das Pferd hohe Frequenzen bis rund 33.000 Hertz, deutlich höher als das menschliche Gehör.",
      "exp": "Zehn eigene Ohrmuskeln pro Ohr machen das Pferdeohr zu einem beweglichen Richtmikrofon – zudem hört das Pferd hohe Frequenzen bis rund 33.000 Hertz, deutlich höher als das menschliche Gehör."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie lautet die exakte Reihenfolge der sechs Punkte der klassischen deutschen „Skala der Ausbildung“?",
      "a": [
        "Anlehnung, Takt, Schwung, Losgelassenheit, Versammlung, Geraderichtung",
        "Takt, Losgelassenheit, Anlehnung, Schwung, Geraderichtung, Versammlung",
        "Losgelassenheit, Takt, Geraderichtung, Anlehnung, Schwung, Versammlung",
        "Takt, Schwung, Losgelassenheit, Anlehnung, Versammlung, Geraderichtung"
      ],
      "correctIndex": 1,
      "explanation": "Die sechs Stufen bauen systematisch aufeinander auf und verzahnen sich in Gewöhnungsphase (Takt, Losgelassenheit, Anlehnung), Entwicklung der Schubkraft und Entwicklung der Tragkraft bis zur Durchlässigkeit.",
      "exp": "Die sechs Stufen bauen systematisch aufeinander auf und verzahnen sich in Gewöhnungsphase (Takt, Losgelassenheit, Anlehnung), Entwicklung der Schubkraft und Entwicklung der Tragkraft bis zur Durchlässigkeit."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was ist das übergeordnete Endziel, das sich aus dem harmonischen Zusammenspiel aller sechs Punkte der Skala der Ausbildung ergibt?",
      "a": [
        "Hohe Grundgeschwindigkeit",
        "Maximale Sprunghöhe",
        "Echte Durchlässigkeit",
        "Absolute Aufrichtung"
      ],
      "correctIndex": 2,
      "explanation": "Ein durchlässiges Pferd nimmt die treibenden, verhaltenden und verwahrenden Hilfen des Reiters willig, unverkrampft und vertrauensvoll durch den gesamten schwingenden Körper an.",
      "exp": "Ein durchlässiges Pferd nimmt die treibenden, verhaltenden und verwahrenden Hilfen des Reiters willig, unverkrampft und vertrauensvoll durch den gesamten schwingenden Körper an."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Rolle übernimmt in einer frei lebenden Pferdeherde typischerweise eine erfahrene Leitstute im Unterschied zum Herdenhengst?",
      "a": [
        "Sie kämpft allein gegen fremde Hengste",
        "Sie bleibt immer am Schluss der Herde",
        "Sie bewacht nachts die ruhenden Fohlen",
        "Sie führt die Herde zu Wasser und Weide"
      ],
      "correctIndex": 3,
      "explanation": "Die erfahrene Leitstute bestimmt meist Aufbruch, Richtung und sichere Weideplätze vornweg, während der Hengst die Herde von hinten zusammenhält und gegen fremde Hengste oder Raubtiere abschirmt.",
      "exp": "Die erfahrene Leitstute bestimmt meist Aufbruch, Richtung und sichere Weideplätze vornweg, während der Hengst die Herde von hinten zusammenhält und gegen fremde Hengste oder Raubtiere abschirmt."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was drückt ein junges Fohlen aus, wenn es sich einem erwachsenen Pferd nähert und mit langem Hals und hochgezogenen Lippen in die Luft kaut?",
      "a": [
        "Friedliche Unterlegenheitsgebärde",
        "Starken Hunger nach Muttermilch",
        "Akuten Schmerz beim Zahnwechsel",
        "Aufforderung zu einem wilden Galopp"
      ],
      "correctIndex": 0,
      "explanation": "Das Fohlen-Unterlegenheitskauen („Snapping“) signalisiert erwachsenen Artgenossen eindeutig: „Ich bin noch ein Kind und keine Konkurrenz!“ – so dämpft es mögliche Abwehrreaktionen in der Herde.",
      "exp": "Das Fohlen-Unterlegenheitskauen („Snapping“) signalisiert erwachsenen Artgenossen eindeutig: „Ich bin noch ein Kind und keine Konkurrenz!“ – so dämpft es mögliche Abwehrreaktionen in der Herde."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Bedeutung hat es, wenn sich zwei befreundete Pferde gegenseitig mit den Schneidezähnen intensiv am Widerrist und Mähnenkamm kraulen?",
      "a": [
        "Es handelt sich um einen Rangordnungskampf",
        "Es stärkt die Bindung und senkt die Herzfrequenz",
        "Es zeigt einen akuten Juckreiz durch Parasiten",
        "Es bereitet ausschließlich die Paarung vor"
      ],
      "correctIndex": 1,
      "explanation": "Verhaltensstudien belegen, dass gegenseitige Fellpflege am Widerrist messbar den Puls der Pferde senkt – der Widerrist wirkt wie eine natürliche Entspannungszone, auch wenn der Mensch dort sanft krault.",
      "exp": "Verhaltensstudien belegen, dass gegenseitige Fellpflege am Widerrist messbar den Puls der Pferde senkt – der Widerrist wirkt wie eine natürliche Entspannungszone, auch wenn der Mensch dort sanft krault."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Woran erkennt man an der Körpersprache eines Pferdes eindeutig eine ernsthafte Drohung statt bloßer Aufmerksamkeit?",
      "a": [
        "Spitz nach vorn gerichtete Ohren und wacher Blick",
        "Seitlich locker hängende Ohren und schlaffe Lippe",
        "Flach angelegte Ohren und gekräuselte Nüstern",
        "Ein Ohr nach vorn und das andere Ohr nach hinten"
      ],
      "correctIndex": 2,
      "explanation": "Flach in den Nacken gelegte Ohren kombiniert mit angespannten Nüstern und zuckendem Schweif warnen unmissverständlich vor Beißen oder Ausschlagen – im Gegensatz zu entspannt zur Seite fallenden „Schlaf-Ohren“.",
      "exp": "Flach in den Nacken gelegte Ohren kombiniert mit angespannten Nüstern und zuckendem Schweif warnen unmissverständlich vor Beißen oder Ausschlagen – im Gegensatz zu entspannt zur Seite fallenden „Schlaf-Ohren“."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was deutet häufiges, kräftiges Abkauen und Lecken nach einer Trainingseinheit oder beim Bodenarbeitstraining meist an?",
      "a": [
        "Akuten Durst nach kaltem Wasser",
        "Eine schmerzhafte Blockade im Kiefer",
        "Beginnende Müdigkeit vor dem Hinlegen",
        "Lösung von Stress und Entspannung"
      ],
      "correctIndex": 3,
      "explanation": "Kauen und Lecken treten häufig auf, wenn das vegetative Nervensystem von Stress (Sympathikus) auf Entspannung (Parasympathikus) umschaltet und wieder verstärkt Speichel produziert wird.",
      "exp": "Kauen und Lecken treten häufig auf, wenn das vegetative Nervensystem von Stress (Sympathikus) auf Entspannung (Parasympathikus) umschaltet und wieder verstärkt Speichel produziert wird."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was signalisiert ein ruhiges, tiefes Abschnauben eines Pferdes während der Aufwärm- oder Lösungsphase unter dem Sattel?",
      "a": [
        "Körperliche und mentale Losgelassenheit",
        "Eine beginnende Erkältung der Bronchien",
        "Unzufriedenheit mit dem Sattelgurt",
        "Akute Angst vor einem Geräusch draußen"
      ],
      "correctIndex": 0,
      "explanation": "Ein lockeres, flatterndes Abschnauben bei gesenktem Hals gilt in der klassischen Reitlehre als klassisches Zeichen für Losgelassenheit – ganz anders als das scharfe, kurze Prusten bei Gefahr.",
      "exp": "Ein lockeres, flatterndes Abschnauben bei gesenktem Hals gilt in der klassischen Reitlehre als klassisches Zeichen für Losgelassenheit – ganz anders als das scharfe, kurze Prusten bei Gefahr."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Botschaft vermittelt das leise, tiefe Brummeln eines Pferdes mit geschlossenem Maul?",
      "a": [
        "Warnung vor einem Raubtier am Zaun",
        "Freundliche Begrüßung oder Vorfreude",
        "Scharfe Abwehr eines anderen Pferdes",
        "Ausdruck von starkem körperlichem Schmerz"
      ],
      "correctIndex": 1,
      "explanation": "Das sanfte Brummeln (Nicker) nutzen Stuten zur Beruhigung ihres Fohlens, Hengste beim Werben und Stallpferde freudig zur Begrüßung ihrer vertrauten Bezugsperson – oft pünktlich zur Futterzeit.",
      "exp": "Das sanfte Brummeln (Nicker) nutzen Stuten zur Beruhigung ihres Fohlens, Hengste beim Werben und Stallpferde freudig zur Begrüßung ihrer vertrauten Bezugsperson – oft pünktlich zur Futterzeit."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man das charakteristische, ruckartige Schlagen des Schweifes unter dem Sattel, das oft auf Verspannung, Unbehagen oder zu grobe Reiterhilfen hinweist?",
      "a": [
        "Schweifpendeln",
        "Schweiftragen",
        "Schweifschlagen",
        "Schweifklemmen"
      ],
      "correctIndex": 2,
      "explanation": "Während ein locker im Takt der Bewegung pendelnder, leicht getragener Schweif Losgelassenheit zeigt, gilt unruhiges Schweifschlagen (oder eingeklemmter Schweif) in der Dressur als wichtiges Warnsignal für Stress oder Schmerz.",
      "exp": "Während ein locker im Takt der Bewegung pendelnder, leicht getragener Schweif Losgelassenheit zeigt, gilt unruhiges Schweifschlagen (oder eingeklemmter Schweif) in der Dressur als wichtiges Warnsignal für Stress oder Schmerz."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was bezeichnet man in der Verhaltensforschung bei Stallpferden als „Weben“?",
      "a": [
        "Das fleißige Auszupfen von Heu aus Netzen",
        "Das spielerische Knabbern an der Boxentür",
        "Das ruhige Wälzen nach dem Absatteln",
        "Rhythmisches Hin- und Herschaukeln"
      ],
      "correctIndex": 3,
      "explanation": "Weben und Koppen sind typische Verhaltensstörungen (Stereotypien), die meist durch Bewegungsmangel, soziale Isolation oder zu lange Fresspausen in reizarmer Boxenhaltung entstehen – niemals durch „Unart“.",
      "exp": "Weben und Koppen sind typische Verhaltensstörungen (Stereotypien), die meist durch Bewegungsmangel, soziale Isolation oder zu lange Fresspausen in reizarmer Boxenhaltung entstehen – niemals durch „Unart“."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was genau tut ein Pferd beim sogenannten „Aufsetzkoppen“?",
      "a": [
        "Es setzt die Schneidezähne auf und spannt den Hals an",
        "Es schlägt wiederholt mit dem Vorderhuf gegen die Tür",
        "Es drückt den Kopf dauerhaft in die Ecke der Stallbox",
        "Es reibt die Schweifrübe pausenlos an der Holzbande"
      ],
      "correctIndex": 0,
      "explanation": "Beim Koppen setzt das Pferd die oberen Schneidezähne auf Kanten auf, spannt die Unterhalsmuskulatur an und erzeugt ein typisches Rülpsgeräusch; Kopperriemen bekämpfen nur das Symptom, nicht Stress oder Magenprobleme als Ursache.",
      "exp": "Beim Koppen setzt das Pferd die oberen Schneidezähne auf Kanten auf, spannt die Unterhalsmuskulatur an und erzeugt ein typisches Rülpsgeräusch; Kopperriemen bekämpfen nur das Symptom, nicht Stress oder Magenprobleme als Ursache."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was versteht man in der Ausbildungslehre unter der „natürlichen Schiefe“ eines jeden Pferdes?",
      "a": [
        "Eine angeborene Verletzung am Beckenknochen",
        "Ungleiche Biegung und Muskulatur beider Seiten",
        "Das absichtliche Wegdriften vor einem Hindernis",
        "Eine falsche Stellung durch schiefe Hufeisen"
      ],
      "correctIndex": 1,
      "explanation": "Ähnlich wie Menschen Rechts- oder Linkshänder sind, hat jedes Pferd eine hohle (leichter biegsame) und eine festere Seite – das gezielte Geraderichten gleicht diese Asymmetrie gymnastizierend aus.",
      "exp": "Ähnlich wie Menschen Rechts- oder Linkshänder sind, hat jedes Pferd eine hohle (leichter biegsame) und eine festere Seite – das gezielte Geraderichten gleicht diese Asymmetrie gymnastizierend aus."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welcher Punkt der Skala der Ausbildung beschreibt das feine, elastische und stete Vertrauensverhältnis zwischen Pferdemaul und Reiterhand?",
      "a": [
        "Takt",
        "Schwung",
        "Anlehnung",
        "Versammlung"
      ],
      "correctIndex": 2,
      "explanation": "Korrekte Anlehnung wird niemals durch Ziehen mit den Zügeln erzwungen, sondern entsteht von hinten nach vorn, wenn das Pferd über den schwingenden Rücken selbstbewusst an das ruhig stehende Gebiss herantritt.",
      "exp": "Korrekte Anlehnung wird niemals durch Ziehen mit den Zügeln erzwungen, sondern entsteht von hinten nach vorn, wenn das Pferd über den schwingenden Rücken selbstbewusst an das ruhig stehende Gebiss herantritt."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man die pferdefreundliche, lösende Haltung in der Aufwärmphase, bei der das Pferd den Hals lang nach vorn und unten streckt und den Rücken aufwölbt?",
      "a": [
        "Relative Aufrichtung",
        "Hohe Aufrichtung",
        "Absolute Beizäumung",
        "Vorwärts-Abwärts"
      ],
      "correctIndex": 3,
      "explanation": "Im Vorwärts-Abwärts (Dehnungshaltung) spannt sich das lange Nackenband vom Genick bis zum Widerrist wie ein Bogen, zieht die Dornfortsätze auseinander und öffnet den Rücken für schmerzfreies Tragen des Reiters.",
      "exp": "Im Vorwärts-Abwärts (Dehnungshaltung) spannt sich das lange Nackenband vom Genick bis zum Widerrist wie ein Bogen, zieht die Dornfortsätze auseinander und öffnet den Rücken für schmerzfreies Tragen des Reiters."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche extreme, zwanghafte Kopf-Hals-Haltung mit stark hinter der Senkrechten angezogenem Kinn ist von der FEI als tierschutzwidrig untersagt?",
      "a": [
        "Hyperflexion",
        "Dehnungshaltung",
        "Gebrauchshaltung",
        "Remontehaltung"
      ],
      "correctIndex": 0,
      "explanation": "Bei der aggressiv erzwungenen Rollkur (Hyperflexion) werden Atemwege eingeengt, das Sichtfeld nach vorn blockiert und Stress sowie Schmerzen im Genick und Rücken ausgelöst – sie widerspricht der klassischen Reitlehre fundamental.",
      "exp": "Bei der aggressiv erzwungenen Rollkur (Hyperflexion) werden Atemwege eingeengt, das Sichtfeld nach vorn blockiert und Stress sowie Schmerzen im Genick und Rücken ausgelöst – sie widerspricht der klassischen Reitlehre fundamental."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wodurch unterscheidet sich die erstrebenswerte „relative Aufrichtung“ von einer fehlerhaften „absoluten Aufrichtung“?",
      "a": [
        "Bei der relativen Aufrichtung hängt der Zügel locker",
        "Relative Aufrichtung entsteht durch Senken der Kruppe",
        "Absolute Aufrichtung erfolgt immer im starken Galopp",
        "Relative Aufrichtung nutzt zwingend eine Kandare"
      ],
      "correctIndex": 1,
      "explanation": "Beugt das Pferd in der Versammlung seine Hanken (Hinterhandgelenke), senkt sich die Kruppe ab und die Vorhand hebt sich ganz natürlich – zieht der Reiter dagegen den Kopf bloß hoch, drückt das Pferd den Rücken weg.",
      "exp": "Beugt das Pferd in der Versammlung seine Hanken (Hinterhandgelenke), senkt sich die Kruppe ab und die Vorhand hebt sich ganz natürlich – zieht der Reiter dagegen den Kopf bloß hoch, drückt das Pferd den Rücken weg."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum zählt das „Überstreichen“ (kurzes Vorführen der Zügelhände Richtung Pferdeohren) zu den ehrlichsten Prüfsteinen für echte Selbsthaltung?",
      "a": [
        "Weil das Pferd sofort anhalten muss",
        "Weil der Reiter dabei die Bügel verliert",
        "Weil das Pferd Haltung und Takt halten muss",
        "Weil das Pferd danach schneller galoppiert"
      ],
      "correctIndex": 2,
      "explanation": "Bleibt das Pferd beim kurzen Nachgeben der Zügel im selben Takt, Tempo und derselben Haltung, trägt es sich wirklich selbst – fällt es hingegen auf die Vorhand oder eilt davon, war es nur von der Hand gestützt.",
      "exp": "Bleibt das Pferd beim kurzen Nachgeben der Zügel im selben Takt, Tempo und derselben Haltung, trägt es sich wirklich selbst – fällt es hingegen auf die Vorhand oder eilt davon, war es nur von der Hand gestützt."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was versteht man in der klassischen Reitlehre unter „Hankenbeugung“ in der Versammlung?",
      "a": [
        "Das seitliche Abknicken im Genick nach innen",
        "Das hohe Anheben der beiden Vorderknie im Trab",
        "Das weite Ausstrecken des Halses im Schritt",
        "Das vermehrte Beugen der Hinterhandgelenke"
      ],
      "correctIndex": 3,
      "explanation": "Mit „Hanken“ bezeichnet man die großen Gelenke der Hinterhand (Hüft-, Knie- und Sprunggelenk); indem das Pferd sie stärker beugt, übernimmt die Hinterhand mehr Körper- und Reitergewicht und entlastet die empfindlichen Vorderbeine.",
      "exp": "Mit „Hanken“ bezeichnet man die großen Gelenke der Hinterhand (Hüft-, Knie- und Sprunggelenk); indem das Pferd sie stärker beugt, übernimmt die Hinterhand mehr Körper- und Reitergewicht und entlastet die empfindlichen Vorderbeine."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum gehört „Schwung“ in der Skala der Ausbildung per Definition nur zu Trab und Galopp, nicht aber zum reinen Schritt?",
      "a": [
        "Weil der Schritt keine Schwebephase besitzt",
        "Weil Pferde im Schritt nicht gebogen gehen",
        "Weil die Hinterbeine im Schritt ruhen",
        "Weil der Reiter im Schritt nicht treibt"
      ],
      "correctIndex": 0,
      "explanation": "Schwung entsteht durch das energische Abdrücken der Hinterhand in eine freie Schwebephase hinein; da im Viertakt-Schritt immer mindestens zwei Hufe am Boden sind, spricht man dort von Fleiß und Raumgriff statt Schwung.",
      "exp": "Schwung entsteht durch das energische Abdrücken der Hinterhand in eine freie Schwebephase hinein; da im Viertakt-Schritt immer mindestens zwei Hufe am Boden sind, spricht man dort von Fleiß und Raumgriff statt Schwung."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welcher Ausrüstungsgegenstand eignet sich für pferdeschonendes Longieren besonders gut, weil die Longe am Nasenring befestigt wird und kein seitlicher Zug am empfindlichen Gebiss entsteht?",
      "a": [
        "Das Martingal",
        "Der Kappzaum",
        "Der Schlaufzügel",
        "Das Vorderzeug"
      ],
      "correctIndex": 1,
      "explanation": "Ein gut passender Kappzaum ermöglicht klare Stellung, Biegung und halbe Paraden direkt über den Nasenrücken – ganz ohne das Pferdemaul durch einseitigen Longenzug zu stören.",
      "exp": "Ein gut passender Kappzaum ermöglicht klare Stellung, Biegung und halbe Paraden direkt über den Nasenrücken – ganz ohne das Pferdemaul durch einseitigen Longenzug zu stören."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie sollte ein Pferd beim Führen an der Hand oder beim Longieren mit der Longe korrekt gehalten werden, um Verletzungen der Hand zu vermeiden?",
      "a": [
        "Fest um die geschlossene Faust gewickelt",
        "Straff um das eigene Handgelenk geschlungen",
        "In geordneten, lockeren Schlaufen gefaltet",
        "Lose hinter sich auf dem Hallenboden schleifend"
      ],
      "correctIndex": 2,
      "explanation": "Niemals Strick oder Longe um Hand oder Finger wickeln: Scheut das Pferd plötzlich, zieht sich die Schlinge lebensgefährlich zu – geordnete Achterschlaufen lassen sich im Notfall sofort gefahrlos nachgeben.",
      "exp": "Niemals Strick oder Longe um Hand oder Finger wickeln: Scheut das Pferd plötzlich, zieht sich die Schlinge lebensgefährlich zu – geordnete Achterschlaufen lassen sich im Notfall sofort gefahrlos nachgeben."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie wirkt der klassische Longier-Hilfszügel „Dreieckszügel“ (Wiener Zügel) im Unterschied zu starren Ausbindern?",
      "a": [
        "Er zieht den Kopf starr nach oben-hinten",
        "Er befestigt die Longe an den Steigbügeln",
        "Er wirkt ausschließlich über das Genickstück",
        "Er erlaubt Dehnung nach vorn-unten im Trab"
      ],
      "correctIndex": 3,
      "explanation": "Da der Dreieckszügel gleitend vom Sattelgurt zwischen den Vorderbeinen über die Gebissringe zur Seite läuft, begrenzt er nach oben, gibt dem Pferd aber Raum, sich vertrauensvoll vorwärts-abwärts zu dehnen.",
      "exp": "Da der Dreieckszügel gleitend vom Sattelgurt zwischen den Vorderbeinen über die Gebissringe zur Seite läuft, begrenzt er nach oben, gibt dem Pferd aber Raum, sich vertrauensvoll vorwärts-abwärts zu dehnen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche anspruchsvolle Form der Bodenarbeit nutzt zwei lange Leinen, um das Pferd auch auf geraden Linien, in Seitengängen und bei Handwechseln ohne Umzuschnallen zu gymnastizieren?",
      "a": [
        "Doppellongenarbeit",
        "Freispringarbeit",
        "Führanlagenarbeit",
        "Paddock-Trail-Arbeit"
      ],
      "correctIndex": 0,
      "explanation": "An der Doppellonge kann der Ausbilder den äußeren Rahmen einrahmen und sogar anspruchsvolle Lektionen bis hin zur Piaffe vom Boden aus erarbeiten – eine ideale Vorbereitung für junge Pferde und Fahrpferde.",
      "exp": "An der Doppellonge kann der Ausbilder den äußeren Rahmen einrahmen und sogar anspruchsvolle Lektionen bis hin zur Piaffe vom Boden aus erarbeiten – eine ideale Vorbereitung für junge Pferde und Fahrpferde."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was bezeichnet die Lerntheorie beim pferdefreundlichen Training mit dem Begriff „negative Verstärkung“ (oft fälschlich mit Strafe verwechselt)?",
      "a": [
        "Das körperliche Bestrafen eines Fehlers",
        "Das sofortige Wegnehmen von Druck als Lob",
        "Das komplette Ignorieren jeder falschen Antwort",
        "Das Entziehen von Futter nach dem Training"
      ],
      "correctIndex": 1,
      "explanation": "„Negativ“ bedeutet in der Verhaltensbiologie rein mathematisch „Wegnehmen“: Das Pferd lernt nicht durch den Schenkel- oder Zügeldruck selbst, sondern exakt in dem Bruchteil einer Sekunde, in dem der Druck bei richtiger Reaktion nachlässt.",
      "exp": "„Negativ“ bedeutet in der Verhaltensbiologie rein mathematisch „Wegnehmen“: Das Pferd lernt nicht durch den Schenkel- oder Zügeldruck selbst, sondern exakt in dem Bruchteil einer Sekunde, in dem der Druck bei richtiger Reaktion nachlässt."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie funktioniert das sekundengenaue Clickertraining (positive Verstärkung) in der modernen Pferdeausbildung?",
      "a": [
        "Das Klickgeräusch erschreckt das Pferd zur Flucht",
        "Das Pferd erhält vor jedem Signal eine Belohnung",
        "Ein Markersignal kündigt präzise eine Belohnung an",
        "Das Pferd reagiert allein auf Handzeichen ohne Lob"
      ],
      "correctIndex": 2,
      "explanation": "Der Klick dient als akustische Brücke, die dem Pferd exakt auf den Moment genau markiert, welches Verhalten richtig war, bevor Sekunden später das Futterlob folgt – ideal etwa für stressfreies Verlade- und Tierarzttraining.",
      "exp": "Der Klick dient als akustische Brücke, die dem Pferd exakt auf den Moment genau markiert, welches Verhalten richtig war, bevor Sekunden später das Futterlob folgt – ideal etwa für stressfreies Verlade- und Tierarzttraining."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen lerntheoretischen Begriff verwendet man für die schrittweise, stressfreie Gewöhnung eines Pferdes an zunächst gruselige Reize wie Raschelplanen oder Regenschirme?",
      "a": [
        "Sensibilisierung",
        "Prägung",
        "Konditionierung",
        "Habituation"
      ],
      "correctIndex": 3,
      "explanation": "Bei der Habituation (Desensibilisierung) lernt das Fluchttier in kontrollierten, kleinen Schritten unterhalb seiner Panikschwelle, dass der neue Reiz harmlos ist und keine Flucht erfordert.",
      "exp": "Bei der Habituation (Desensibilisierung) lernt das Fluchttier in kontrollierten, kleinen Schritten unterhalb seiner Panikschwelle, dass der neue Reiz harmlos ist und keine Flucht erfordert."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum sollte ein junges Warmblutpferd nach modernen sportmedizinischen Erkenntnissen nicht schon mit zwei Jahren, sondern erst ab drei bis vier Jahren schonend angeritten werden?",
      "a": [
        "Wachstumsfugen von Rücken und Beinen schließen spät",
        "Jüngere Pferde können noch keine Gangarten lernen",
        "Die Milchzähne verhindern jedes Tragen eines Halfters",
        "Zweijährige Pferde besitzen noch keinen Gleichgewichtssinn"
      ],
      "correctIndex": 0,
      "explanation": "Die letzten Wachstumsfugen in der Wirbelsäule schließen sich erst mit etwa fünf bis sechs Jahren – schonendes Anreiten ab drei bis vier Jahren mit kurzen, spielerischen Einheiten schützt Gelenke und Rücken ein Pferdeleben lang.",
      "exp": "Die letzten Wachstumsfugen in der Wirbelsäule schließen sich erst mit etwa fünf bis sechs Jahren – schonendes Anreiten ab drei bis vier Jahren mit kurzen, spielerischen Einheiten schützt Gelenke und Rücken ein Pferdeleben lang."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie lange sollte die ruhige Aufwärmphase im Schritt zu Beginn jeder Reit- oder Longiereinheit mindestens dauern?",
      "a": [
        "Etwa 2 bis 3 Minuten",
        "Mindestens 10 bis 15 Minuten",
        "Mindestens 35 bis 40 Minuten",
        "Genau 5 Minuten auf dem Zirkel"
      ],
      "correctIndex": 1,
      "explanation": "Erst nach rund zehn bis fünfzehn Minuten ruhigem Schritt produziert der Körper genügend Gelenkschmiere (Synovia) für die Knorpel und durchblutet Sehnen sowie Rückenmuskulatur optimal für Trab und Galopp.",
      "exp": "Erst nach rund zehn bis fünfzehn Minuten ruhigem Schritt produziert der Körper genügend Gelenkschmiere (Synovia) für die Knorpel und durchblutet Sehnen sowie Rückenmuskulatur optimal für Trab und Galopp."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen anatomischen Grund hat es, dass Reiter beim Aufsteigen nach Möglichkeit eine Aufstiegshilfe statt des alleinigen Hochziehens vom Boden nutzen sollten?",
      "a": [
        "Die Steigbügelriemen reißen sonst beim ersten Mal",
        "Das Pferd verlernt sonst das stille Stehenbleiben",
        "Sie verhindert einseitigen Druck auf den Widerrist",
        "Sie spart mindestens fünf Minuten vor dem Ritt"
      ],
      "correctIndex": 2,
      "explanation": "Druckmessungen unter dem Sattel belegen, dass Aufsteigen vom Boden enorme asymmetrische Scherkräfte auf Widerrist und Brustwirbelsäule ausübt – ein schlichter Aufstiegshocker schont Pferderücken und Sattelbaum enorm.",
      "exp": "Druckmessungen unter dem Sattel belegen, dass Aufsteigen vom Boden enorme asymmetrische Scherkräfte auf Widerrist und Brustwirbelsäule ausübt – ein schlichter Aufstiegshocker schont Pferderücken und Sattelbaum enorm."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welcher historische Grund steckt hinter der jahrhundertealten Konvention, dass Pferde fast überall von der linken Seite geführt und bestiegen werden?",
      "a": [
        "Pferde sehen auf dem rechten Auge schlechter",
        "Das Herz des Pferdes schlägt auf der rechten Seite",
        "Auf der rechten Seite sind die Rippen empfindlicher",
        "Kavalleristen trugen ihr Schwert links am Gürtel"
      ],
      "correctIndex": 3,
      "explanation": "Mit dem Schwert an der linken Hüfte konnten berittene Soldaten das rechte Bein sauber über die Kruppe schwingen, ohne hängen zu bleiben – heute empfiehlt gutes Training, das Pferd beidseitig zu gewöhnen.",
      "exp": "Mit dem Schwert an der linken Hüfte konnten berittene Soldaten das rechte Bein sauber über die Kruppe schwingen, ohne hängen zu bleiben – heute empfiehlt gutes Training, das Pferd beidseitig zu gewöhnen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche maximale Richtgröße für das Reitergewicht inklusive Sattel (in Prozent des Pferdegewichts) nennen neuere veterinärmedizinische Studien zur Rückenschonung?",
      "a": [
        "Etwa 15 bis höchstens 20 Prozent",
        "Etwa 25 bis höchstens 30 Prozent",
        "Etwa 30 bis höchstens 35 Prozent",
        "Etwa 5 bis höchstens 10 Prozent"
      ],
      "correctIndex": 0,
      "explanation": "Bei einem 550 Kilogramm schweren Pferd entsprechen 15 bis 20 Prozent rund 82 bis 110 Kilogramm samt Sattel – entscheidend sind zudem Trainingszustand, Rückenbemuskelung des Pferdes und die Balance des Reiters.",
      "exp": "Bei einem 550 Kilogramm schweren Pferd entsprechen 15 bis 20 Prozent rund 82 bis 110 Kilogramm samt Sattel – entscheidend sind zudem Trainingszustand, Rückenbemuskelung des Pferdes und die Balance des Reiters."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum empfinden viele Pferde das Einsteigen in einen dunklen, geschlossenen Pferdeanhänger zunächst als besonders furchteinflößend?",
      "a": [
        "Sie fürchten das leise Geräusch der Gummireifen",
        "Als Steppentier meiden sie enge, dunkle Höhlen",
        "Sie verlieren auf der Rampe sofort ihren Geruchssinn",
        "Sie erkennen die metallische Farbe der Bordwand nicht"
      ],
      "correctIndex": 1,
      "explanation": "Für ein Fluchttier der offenen Weite wirkt eine enge, dunkle „Höhle“ ohne Fluchtweg nach vorn instinktiv bedrohlich – zudem passen sich Pferdeaugen nur langsam an den abrupten Hell-Dunkel-Wechsel an.",
      "exp": "Für ein Fluchttier der offenen Weite wirkt eine enge, dunkle „Höhle“ ohne Fluchtweg nach vorn instinktiv bedrohlich – zudem passen sich Pferdeaugen nur langsam an den abrupten Hell-Dunkel-Wechsel an."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was versteht man in der Verhaltensforschung unter dem „Stimmungsübertragungs-Effekt“ (Social Facilitation) in einer Pferdeherde?",
      "a": [
        "Das gezielte Nachahmen von Dressurlektionen",
        "Das gemeinsame Fressen zu festen Stallzeiten",
        "Das blitzschnelle Übernehmen von Flucht oder Ruhe",
        "Das Erkennen vertrauter Stimmen aus der Ferne"
      ],
      "correctIndex": 2,
      "explanation": "In der Steppe sicherte blitzschnelles Anstecken das Überleben: Rennt ein Pferd los, rennt die ganze Herde sofort mit – umgekehrt beruhigt ein gelassenes „Verlasspferd“ im Gelände ein nervöses Jungpferd enorm.",
      "exp": "In der Steppe sicherte blitzschnelles Anstecken das Überleben: Rennt ein Pferd los, rennt die ganze Herde sofort mit – umgekehrt beruhigt ein gelassenes „Verlasspferd“ im Gelände ein nervöses Jungpferd enorm."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie reagieren die meisten Pferde im Vergleich zu Raubtieren wie Hunden auf direkten, starren Augenkontakt und frontales, schnelles Auf-sie-Zulaufen?",
      "a": [
        "Sie legen sich sofort unterwürfig auf den Boden",
        "Sie deuten es automatisch als freundliche Begrüßung",
        "Sie schließen aus Entspannung direkt beide Augen",
        "Sie empfinden es als Druck und weichen zurück"
      ],
      "correctIndex": 3,
      "explanation": "Raubtiere fixieren ihre Beute frontal mit starrem Blick; deshalb wirken eine weiche Körperhaltung, ein leicht seitliches Annähern auf die Schulter und ein ruhiger Blick auf Pferde deutlich vertrauensweckender.",
      "exp": "Raubtiere fixieren ihre Beute frontal mit starrem Blick; deshalb wirken eine weiche Körperhaltung, ein leicht seitliches Annähern auf die Schulter und ein ruhiger Blick auf Pferde deutlich vertrauensweckender."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche erstaunliche kognitive Fähigkeit haben Verhaltensforscher bei Pferden im Umgang mit menschlichen Gesichtern nachgewiesen?",
      "a": [
        "Sie erkennen freundliche und wütende Mimik",
        "Sie zählen fehlerfrei bis zur Zahl zwanzig",
        "Sie verstehen komplexe deutsche Nebensätze",
        "Sie erkennen sich sofort selbst im Spiegel"
      ],
      "correctIndex": 0,
      "explanation": "Experimente an den Universitäten Sussex und Portsmouth zeigten, dass Pferde menschliche Mimik (freundlich vs. verärgert) nicht nur unterscheiden, sondern sich sogar Stunden später an den Ausdruck einer Person erinnern.",
      "exp": "Experimente an den Universitäten Sussex und Portsmouth zeigten, dass Pferde menschliche Mimik (freundlich vs. verärgert) nicht nur unterscheiden, sondern sich sogar Stunden später an den Ausdruck einer Person erinnern."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Auf welche Art tasten Pferde mit ihren hochsensiblen Lippen und der Haut am Rumpf ihre Umgebung besonders fein ab?",
      "a": [
        "Ihre dicke Haut spürt erst festen Druck",
        "Sie spüren selbst eine einzelne Fliege",
        "Sie nehmen Berührungen nur an den Beinen wahr",
        "Sie spüren Reize erst ab etwa 500 Gramm Kraft"
      ],
      "correctIndex": 1,
      "explanation": "Die Haut des Pferdes ist mit einem dichten Netz aus Nervenrezeptoren und dem feinen Hautmuskel (Panniculus) überzogen – wer bedenkt, dass ein Pferd eine federleichte Fliege spürt, versteht, wie sanft Reiterhilfen sein können.",
      "exp": "Die Haut des Pferdes ist mit einem dichten Netz aus Nervenrezeptoren und dem feinen Hautmuskel (Panniculus) überzogen – wer bedenkt, dass ein Pferd eine federleichte Fliege spürt, versteht, wie sanft Reiterhilfen sein können."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Bedeutung hat das typische, laute Quietschen beim ersten Nasenkontakt zweier fremder Pferde (oft begleitet von einem kurzen Aufstampfen)?",
      "a": [
        "Tiefe Zuneigung und Spielaufforderung",
        "Zeichen für akute Luftnot in den Bronchien",
        "Spannung, Imponieren und klare Grenze",
        "Unterwürfige Bitte um gemeinsame Fellpflege"
      ],
      "correctIndex": 2,
      "explanation": "Das schrille Quietschen beim ersten Beschnuppern signalisiert hohe innere Spannung und Abgrenzung – oft folgt blitzschnell ein Schlag mit dem Vorderbein, weshalb man Pferde am Führstrick nie unkontrolliert Nase an Nase lassen sollte.",
      "exp": "Das schrille Quietschen beim ersten Beschnuppern signalisiert hohe innere Spannung und Abgrenzung – oft folgt blitzschnell ein Schlag mit dem Vorderbein, weshalb man Pferde am Führstrick nie unkontrolliert Nase an Nase lassen sollte."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man die bewährte lösende Lektion, bei der das Pferd fast gerade gestellt leicht seitwärts-vorwärts dem treibenden Schenkel weicht?",
      "a": [
        "Galopptraversale",
        "Schulterherein",
        "Galopppirouette",
        "Schenkelweichen"
      ],
      "correctIndex": 3,
      "explanation": "Schenkelweichen ist kein echter versammelnder Seitengang, sondern eine hervorragende lösende Gymnastikübung: Das Pferd lernt, dem einseitig treibenden Schenkel geschmeidig zu weichen und die Beine locker zu kreuzen.",
      "exp": "Schenkelweichen ist kein echter versammelnder Seitengang, sondern eine hervorragende lösende Gymnastikübung: Das Pferd lernt, dem einseitig treibenden Schenkel geschmeidig zu weichen und die Beine locker zu kreuzen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen Durchmesser besitzt eine korrekt gerittene Volte in der Dressur-Grundausbildung (Klasse A und L) üblicherweise?",
      "a": [
        "Etwa 10 Meter (später bis 8 Meter)",
        "Genau 20 Meter über die gesamte Bahnbreite",
        "Etwa 4 Meter direkt in der Bahnecke",
        "Mindestens 25 Meter auf dem großen Viereck"
      ],
      "correctIndex": 0,
      "explanation": "Während der Zirkel 20 Meter Durchmesser misst, fordert die kleinere Volte (10 m, ab Klasse M auch 8 m) deutlich mehr Längsbiegung, Balance und aktives Untertreten des inneren Hinterbeins.",
      "exp": "Während der Zirkel 20 Meter Durchmesser misst, fordert die kleinere Volte (10 m, ab Klasse M auch 8 m) deutlich mehr Längsbiegung, Balance und aktives Untertreten des inneren Hinterbeins."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Worin besteht der klassische Unterschied zwischen „Stellung“ und „Biegung“ in der Reitlehre?",
      "a": [
        "Stellung betrifft die Hinterhand, Biegung den Kopf",
        "Stellung erfolgt im Genick, Biegung im ganzen Körper",
        "Beide Begriffe bedeuten anatomisch exakt dasselbe",
        "Biegung wird nur im Stand, Stellung nur im Galopp geritten"
      ],
      "correctIndex": 1,
      "explanation": "Bei der Stellung gibt das Pferd seitlich im ersten Halswirbel (Genick) leicht nach, sodass man eben den inneren Augenbogen sieht; bei der Biegung formt sich die gesamte Brust- und Lendenwirbelsäule gleichmäßig um den inneren Schenkel.",
      "exp": "Bei der Stellung gibt das Pferd seitlich im ersten Halswirbel (Genick) leicht nach, sodass man eben den inneren Augenbogen sieht; bei der Biegung formt sich die gesamte Brust- und Lendenwirbelsäule gleichmäßig um den inneren Schenkel."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man das rhythmische Mitgehen des Reiters im Trab durch abwechselndes Aufstehen und Einsitzen im Zweitakt?",
      "a": [
        "Aussitzen",
        "Entlastungssitz",
        "Leichttraben",
        "Tiefsitz"
      ],
      "correctIndex": 2,
      "explanation": "Beim Leichttraben steht der Reiter idealerweise immer dann auf, wenn das äußere Vorderbein (und innere Hinterbein) vorschwingt („auf dem richtigen Fuß“), um den Rücken junger oder noch unaufgewärmter Pferde zu entlasten.",
      "exp": "Beim Leichttraben steht der Reiter idealerweise immer dann auf, wenn das äußere Vorderbein (und innere Hinterbein) vorschwingt („auf dem richtigen Fuß“), um den Rücken junger oder noch unaufgewärmter Pferde zu entlasten."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wann nutzt man beim Reiten im Gelände oder im Parcours den sogenannten „leichten Sitz“ (Entlastungssitz)?",
      "a": [
        "Zum tiefen Aussitzen in der Piaffe",
        "Beim Rückwärtsrichten in der Dressur",
        "Beim Anhalten vor der Richterhütte",
        "Im Galopp, bergauf und über Sprünge"
      ],
      "correctIndex": 3,
      "explanation": "Im leichten Sitz hebt der Reiter das Gesäß leicht aus dem Sattel, federt in Knöchel, Knie und Hüfte ab und hält den Schwerpunkt genau über dem Pferdeschwerpunkt – so bleibt der Pferderücken beim Springen und im frischen Geländegalopp völlig frei.",
      "exp": "Im leichten Sitz hebt der Reiter das Gesäß leicht aus dem Sattel, federt in Knöchel, Knie und Hüfte ab und hält den Schwerpunkt genau über dem Pferdeschwerpunkt – so bleibt der Pferderücken beim Springen und im frischen Geländegalopp völlig frei."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Trainingsübung zählt zu den wirksamsten Mitteln, um die Aufmerksamkeit, Hinterhandaktivität und Durchlässigkeit eines Pferdes spielerisch zu verbessern?",
      "a": [
        "Häufige, sauber vorbereitete Übergänge",
        "Langes Rundenreiten im gleichen Tempo",
        "Möglichst schnelles Galoppieren geradeaus",
        "Dauerhaftes Reiten auf ganz engen Zirkeln"
      ],
      "correctIndex": 0,
      "explanation": "Übergänge zwischen den Gangarten (z. B. Schritt–Trab, Schritt–Galopp) und innerhalb einer Gangart (Tempowechsel) zwingen das Pferd zum aufmerksamen Zuhören und trainieren die tragende Hinterhand weit besser als monotones Rundenreiten.",
      "exp": "Übergänge zwischen den Gangarten (z. B. Schritt–Trab, Schritt–Galopp) und innerhalb einer Gangart (Tempowechsel) zwingen das Pferd zum aufmerksamen Zuhören und trainieren die tragende Hinterhand weit besser als monotones Rundenreiten."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche bekannte gymnastizierende Übung mit niedrig auf dem Boden liegenden Holzstangen (Cavaletti) fördert Takt, Rückentätigkeit und Koordination beim Pferd?",
      "a": [
        "Freispringen über 1,40 Meter",
        "Cavaletti- und Stangenarbeit",
        "Steiles Bergab-Galoppieren",
        "Reines Schrittreiten am langen Zügel"
      ],
      "correctIndex": 1,
      "explanation": "Stangen und niedrige Cavaletti im passenden Abstand (im Trab beim Warmblut ca. 1,20 bis 1,30 m) animieren das Pferd, den Hals fallen zu lassen, den Rücken aufzuwölben und die Gelenke federnd zu heben.",
      "exp": "Stangen und niedrige Cavaletti im passenden Abstand (im Trab beim Warmblut ca. 1,20 bis 1,30 m) animieren das Pferd, den Hals fallen zu lassen, den Rücken aufzuwölben und die Gelenke federnd zu heben."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Rolle spielt der sogenannte „äußere verwahrende Zügel“ beim Reiten von Wendungen und gebogenen Linien?",
      "a": [
        "Er zieht den Pferdekopf stark nach außen",
        "Er hängt in Wendungen völlig durch",
        "Er begrenzt äußere Schulter und Tempo",
        "Er übernimmt das gesamte Treiben nach vorn"
      ],
      "correctIndex": 2,
      "explanation": "Reiter wenden nicht durch Ziehen am inneren Zügel: Der äußere Zügel rahmt das Pferd ein, verhindert das Ausfallen über die äußere Schulter und dosiert die Biegung, während der innere Zügel lediglich weich stellt und nachgibt.",
      "exp": "Reiter wenden nicht durch Ziehen am inneren Zügel: Der äußere Zügel rahmt das Pferd ein, verhindert das Ausfallen über die äußere Schulter und dosiert die Biegung, während der innere Zügel lediglich weich stellt und nachgibt."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man das unangenehme Trainingsproblem, bei dem ein Pferd das Gebiss meidet, den Hals einrollt und sich hinter die Senkrechte verkriecht?",
      "a": [
        "Auf dem Zügel liegen",
        "Vor der Senkrechten gehen",
        "Über den Rücken schwingen",
        "Hinter dem Zügel gehen"
      ],
      "correctIndex": 3,
      "explanation": "Ein Pferd „hinter dem Zügel“ entzieht sich dem ehrlichen Kontakt zur Reiterhand, macht den Rücken fest und wirkt nur auf Laien fälschlich „schön rund“ – Abhilfe schaffen vorwärts-abwärts gerichtetes Reiten und weiche Hände.",
      "exp": "Ein Pferd „hinter dem Zügel“ entzieht sich dem ehrlichen Kontakt zur Reiterhand, macht den Rücken fest und wirkt nur auf Laien fälschlich „schön rund“ – Abhilfe schaffen vorwärts-abwärts gerichtetes Reiten und weiche Hände."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was bezeichnet der Ausdruck „Außengalopp“ (Kontergalopp) in der Dressurausbildung?",
      "a": [
        "Bewusstes Galoppieren auf der anderen Hand",
        "Versehentliches Umspringen mit der Hinterhand",
        "Schnelles Galoppieren auf der Außenbahn",
        "Galoppieren ohne jegliche Zügelverbindung"
      ],
      "correctIndex": 0,
      "explanation": "Reitet man etwa auf der linken Hand gezielt im Rechtsgalopp (mit leichter Stellung nach rechts), schult der Außengalopp Gleichgewicht, Geraderichtung und Tragkraft – und bereitet später den fliegenden Wechsel vor.",
      "exp": "Reitet man etwa auf der linken Hand gezielt im Rechtsgalopp (mit leichter Stellung nach rechts), schult der Außengalopp Gleichgewicht, Geraderichtung und Tragkraft – und bereitet später den fliegenden Wechsel vor."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum ist das „Scharren“ mit einem Vorderhuf beim Pferd je nach Situation ganz unterschiedlich zu deuten?",
      "a": [
        "Es signalisiert ausschließlich Freude aufs Reiten",
        "Es zeigt Ungeduld, Frust oder Kolikschmerzen",
        "Es tritt nur bei müden Fohlen vor dem Schlaf auf",
        "Es bedeutet immer, dass ein Hufeisen locker sitzt"
      ],
      "correctIndex": 1,
      "explanation": "Am Putzplatz oder vor der Fütterung drückt Scharren oft bloße Ungeduld aus; tritt es jedoch plötzlich zusammen mit Unruhe, Schwitzen und Blick zum Bauch auf, ist es ein klassisches Alarmsignal für eine Kolik.",
      "exp": "Am Putzplatz oder vor der Fütterung drückt Scharren oft bloße Ungeduld aus; tritt es jedoch plötzlich zusammen mit Unruhe, Schwitzen und Blick zum Bauch auf, ist es ein klassisches Alarmsignal für eine Kolik."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen praktischen Grund hat es, dass Pferde sich nach dem Absatteln oder auf der Weide so ausgiebig im Sand oder Gras wälzen?",
      "a": [
        "Sie trainieren damit gezielt ihre Halsmuskeln",
        "Sie wollen immer ein juckendes Ekzem melden",
        "Fellpflege, Insektenschutz und Entspannung",
        "Sie versuchen, das Gewicht des Sattels zu lösen"
      ],
      "correctIndex": 2,
      "explanation": "Eine dünne Staub- oder Schlammschicht schützt Pferde natürlich vor stechenden Insekten und Sonne, lockert die Rückenmuskulatur und verteilt den gemeinsamen Gruppengeruch – ein Pferd, das sich genüsslich wälzt und schüttelt, fühlt sich meist wohl.",
      "exp": "Eine dünne Staub- oder Schlammschicht schützt Pferde natürlich vor stechenden Insekten und Sonne, lockert die Rückenmuskulatur und verteilt den gemeinsamen Gruppengeruch – ein Pferd, das sich genüsslich wälzt und schüttelt, fühlt sich meist wohl."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Methode der Bodenarbeit verzichtet komplett auf Halfter, Strick oder Zaum und arbeitet allein über Körpersprache, Energie und Vertrauen auf dem Reitplatz?",
      "a": [
        "Doppellongenarbeit",
        "Langzügelarbeit",
        "Handarbeit am Gebiss",
        "Freiarbeit (Liberty)"
      ],
      "correctIndex": 3,
      "explanation": "In der Freiarbeit zeigt sich ungeschminkt die echte Beziehung zwischen Mensch und Pferd: Da nichts das Pferd festhält, bleibt es nur dann freiwillig aufmerksam bei seinem Partner, wenn Kommunikation und Timing stimmen.",
      "exp": "In der Freiarbeit zeigt sich ungeschminkt die echte Beziehung zwischen Mensch und Pferd: Da nichts das Pferd festhält, bleibt es nur dann freiwillig aufmerksam bei seinem Partner, wenn Kommunikation und Timing stimmen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie bewertet die moderne Verhaltensbiologie das bekannte „Join-Up“-Verfahren aus dem Natural Horsemanship heute differenziert?",
      "a": [
        "Es nutzt Fluchtdruck und feines Timing",
        "Es basiert rein auf leckerlibasierter Belohnung",
        "Es ist exakt identisch mit dem Spiel von Fohlen",
        "Es ersetzt vollständig jedes spätere Anreiten"
      ],
      "correctIndex": 0,
      "explanation": "Studien zeigen, dass das Wegtreiben im Roundpen Stress und Fluchtreaktionen auslöst; das spätere Folgen entsteht über Druck-Nachlassen (negative Verstärkung) – grob angewandt überfordert es sensible Pferde statt Vertrauen zu schaffen.",
      "exp": "Studien zeigen, dass das Wegtreiben im Roundpen Stress und Fluchtreaktionen auslöst; das spätere Folgen entsteht über Druck-Nachlassen (negative Verstärkung) – grob angewandt überfordert es sensible Pferde statt Vertrauen zu schaffen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie viel Zeit verbringen frei lebende Pferde in naturnaher Umgebung durchschnittlich pro Tag mit langsamer Nahrungssuche und Fressen im Schritt?",
      "a": [
        "Etwa 4 bis 6 Stunden",
        "Etwa 14 bis 16 Stunden",
        "Etwa 8 bis 10 Stunden",
        "Etwa 20 bis 22 Stunden"
      ],
      "correctIndex": 1,
      "explanation": "Pferde sind evolutionär auf Dauerbewegung bei karger Steppennahrung programmiert: Rund zwei Drittel des Tages fressen sie langsam schreitend, während echte Schlafphasen insgesamt nur etwa drei bis vier Stunden umfassen.",
      "exp": "Pferde sind evolutionär auf Dauerbewegung bei karger Steppennahrung programmiert: Rund zwei Drittel des Tages fressen sie langsam schreitend, während echte Schlafphasen insgesamt nur etwa drei bis vier Stunden umfassen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Rolle spielt der Geruchssinn beim Pferd für das Erkennen von Artgenossen, Fohlen und der eigenen Bezugsperson?",
      "a": [
        "Er ist kaum stärker als beim Menschen",
        "Er funktioniert nur bei feuchter Morgenluft",
        "Er ist extrem fein und erkennt Stressgeruch",
        "Er wird fast nur bei der Futtersuche genutzt"
      ],
      "correctIndex": 2,
      "explanation": "Pferde besitzen rund 300 Quadratzentimeter Riechschleimhaut (Mensch ca. 5 cm²) und riechen sogar kleinste biochemische Veränderungen im menschlichen Schweiß – etwa ob ein Reiter gerade ängstlich oder entspannt ist.",
      "exp": "Pferde besitzen rund 300 Quadratzentimeter Riechschleimhaut (Mensch ca. 5 cm²) und riechen sogar kleinste biochemische Veränderungen im menschlichen Schweiß – etwa ob ein Reiter gerade ängstlich oder entspannt ist."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man den feinen, angeborenen Geschmackssinn, durch den Pferde unter den vier Grundgeschmacksrichtungen eine deutliche Vorliebe zeigen?",
      "a": [
        "Vorliebe für stark Bitteres",
        "Vorliebe für stark Saures",
        "Vorliebe für scharfe Kräuter",
        "Vorliebe für Süßes und Salz"
      ],
      "correctIndex": 3,
      "explanation": "Bittere Stoffe signalisieren Pferden evolutionär oft giftige Alkaloide, weshalb sie instinktiv gemieden werden – süße Geschmacksnoten (wie Äpfel, Möhren oder zuckerreiches Gras) nehmen sie dagegen begeistert an.",
      "exp": "Bittere Stoffe signalisieren Pferden evolutionär oft giftige Alkaloide, weshalb sie instinktiv gemieden werden – süße Geschmacksnoten (wie Äpfel, Möhren oder zuckerreiches Gras) nehmen sie dagegen begeistert an."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Was zeigt die sogenannte „Horse Grimace Scale“ (Schmerzgesicht beim Pferd), die Tierärzte zur objektiven Schmerzerkennung nutzen?",
      "a": [
        "Angespannte Augen, Nüstern, Ohren und Kaumuskeln",
        "Ausschließlich schnelles Scharren mit dem Vorderhuf",
        "Ein lautes, anhaltendes Wiehern in der Box",
        "Das vollständige Ablegen des Kopfes auf dem Boden"
      ],
      "correctIndex": 0,
      "explanation": "Weil Pferde als Fluchttiere Schmerzen lange still verbergen, achten Fachleute auf feine Mimikzeichen: steif nach hinten gedrehte Ohren, dreieckig angespanntes Oberlid („Sorgenfalte“), eckige Nüstern und fest gepresste Lippen.",
      "exp": "Weil Pferde als Fluchttiere Schmerzen lange still verbergen, achten Fachleute auf feine Mimikzeichen: steif nach hinten gedrehte Ohren, dreieckig angespanntes Oberlid („Sorgenfalte“), eckige Nüstern und fest gepresste Lippen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche klassische Grundregel gilt beim Aufnehmen eines Pferdehufes zum Auskratzen für ein vertrauensvolles Miteinander?",
      "a": [
        "Mit dem Rücken zum Pferd rasch nach dem Bein greifen",
        "An der Schulter ansetzen und ruhig abwärts streichen",
        "Das Bein möglichst hoch zur Seite nach außen ziehen",
        "Zuerst kräftig gegen das Röhrbein klopfen"
      ],
      "correctIndex": 1,
      "explanation": "Man steht dicht und parallel zum Pferd mit Blick Richtung Hinterhand, streicht ruhig von Schulter oder Kruppe abwärts bis zur Fessel und hebt den Huf natürlich unter dem Körper auf, ohne die Gelenke nach außen zu verdrehen.",
      "exp": "Man steht dicht und parallel zum Pferd mit Blick Richtung Hinterhand, streicht ruhig von Schulter oder Kruppe abwärts bis zur Fessel und hebt den Huf natürlich unter dem Körper auf, ohne die Gelenke nach außen zu verdrehen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Warum sollte ein neuer Stallgenosse bei der Eingliederung in eine bestehende Offenstallherde nicht ohne schrittweise Kennenlernphase direkt auf eine enge Koppel gelassen werden?",
      "a": [
        "Fremde Pferde verweigern sonst eine Woche das Heu",
        "Die Leitstute verliert sonst sofort ihren Status",
        "Hohe Verletzungsgefahr bei ungeklärter Rangordnung",
        "Die Pferde verlernen sonst das gemeinsame Fressen"
      ],
      "correctIndex": 2,
      "explanation": "Eine geordnete Integration über Sicht- und Zaunkontakt, schrittweises Zusammenführen mit ein bis zwei ruhigen Herdenmitgliedern und ausreichend Ausweichraum verhindert schwerwiegende Trittverletzungen.",
      "exp": "Eine geordnete Integration über Sicht- und Zaunkontakt, schrittweises Zusammenführen mit ein bis zwei ruhigen Herdenmitgliedern und ausreichend Ausweichraum verhindert schwerwiegende Trittverletzungen."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man den aus der klassischen Reitkunst bekannten Grundsatz, ein Pferd nach einer anspruchsvollen neuen Lektion sofort zu loben und die Übung positiv zu beenden?",
      "a": [
        "Die Wiederholungsregel",
        "Das Überforderungsprinzip",
        "Die Ausdauermethode",
        "Aufhören am besten Punkt"
      ],
      "correctIndex": 3,
      "explanation": "Pferde verknüpfen das Ende einer Anforderung mit dem zuletzt Gezeigten: Beendet man eine Übung direkt nach dem gelungenen Schritt mit langem Zügel und Lob, bleibt die Lektion positiv und motivierend im Gedächtnis.",
      "exp": "Pferde verknüpfen das Ende einer Anforderung mit dem zuletzt Gezeigten: Beendet man eine Übung direkt nach dem gelungenen Schritt mit langem Zügel und Lob, bleibt die Lektion positiv und motivierend im Gedächtnis."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen Zweck erfüllt das klassische „Trockenreiten“ im Schritt am langen Zügel nach einer intensiven Trainingseinheit?",
      "a": [
        "Laktatabbau und Beruhigung von Puls",
        "Steigerung der maximalen Muskelkraft im Rücken",
        "Gewöhnung des Pferdes an das nächste Turnier",
        "Verhinderung von Hufrehe nach dem Weidegang"
      ],
      "correctIndex": 0,
      "explanation": "Mindestens zehn bis fünfzehn Minuten ruhiger Schritt nach der Arbeit lassen Herzfrequenz, Atmung und Körpertemperatur geordnet sinken, fördern den Abtransport von Stoffwechselprodukten und beugen Muskelkater vor.",
      "exp": "Mindestens zehn bis fünfzehn Minuten ruhiger Schritt nach der Arbeit lassen Herzfrequenz, Atmung und Körpertemperatur geordnet sinken, fördern den Abtransport von Stoffwechselprodukten und beugen Muskelkater vor."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wofür steht beim Training von Pferden das wichtige Prinzip „abwechslungsreiche Trainingsgestaltung“ über die ganze Woche?",
      "a": [
        "Jeden Tag denselben Dressurablauf perfektionieren",
        "Wechsel aus Gymnastik, Gelände, Stangen und Ruhe",
        "Ausschließlich einmal pro Woche intensiv reiten",
        "Alle zwei Tage den Reitstil komplett wechseln"
      ],
      "correctIndex": 1,
      "explanation": "Die Kombination aus Dressurgymnastik, Geländeritten auf festem Boden, Stangenarbeit, Bodenarbeit und lockeren Regenerationstagen hält Sehnen belastbar, Muskeln geschmeidig und das Pferd im Kopf dauerhaft motiviert.",
      "exp": "Die Kombination aus Dressurgymnastik, Geländeritten auf festem Boden, Stangenarbeit, Bodenarbeit und lockeren Regenerationstagen hält Sehnen belastbar, Muskeln geschmeidig und das Pferd im Kopf dauerhaft motiviert."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welches typische Verhalten zeigen Pferde häufig beim Betreten einer frischen Weide oder nach längerem Stehen, um überschüssige Energie abzubauen?",
      "a": [
        "Sofortiges Hinlegen zum tiefen Schlaf",
        "Ruhiges Stehenbleiben am Gattereingang",
        "Ausgelassenes Bocken und Galoppieren",
        "Stundenlanges Flehmen in Richtung Wind"
      ],
      "correctIndex": 2,
      "explanation": "Das spontane Losfetzen mit Bocksprüngen („Luftsprünge“) ist natürliches Spiel- und Ausgleichsverhalten – tritt es extrem gehäuft auf, deutet es oft auf zu wenig tägliche freie Bewegung im Stallalltag hin.",
      "exp": "Das spontane Losfetzen mit Bocksprüngen („Luftsprünge“) ist natürliches Spiel- und Ausgleichsverhalten – tritt es extrem gehäuft auf, deutet es oft auf zu wenig tägliche freie Bewegung im Stallalltag hin."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie nennt man das klassische Merkmal am Pferdehals, das auf fehlerhaftes Training mit weggedrücktem Rücken und zu starker Handeinwirkung hinweist?",
      "a": [
        "Gewölbter Oberhals",
        "Trockenes Genick",
        "Freie Schulterpartie",
        "Starker Unterhals"
      ],
      "correctIndex": 3,
      "explanation": "Drückt ein Pferd vor Schmerz, Spannung oder hartem Zügel den Rücken weg und hebt den Kopf hoch (Hirschhals), trainiert es die falsche untere Halsmuskulatur statt der tragenden Oberlinie von Nacken bis Kruppe.",
      "exp": "Drückt ein Pferd vor Schmerz, Spannung oder hartem Zügel den Rücken weg und hebt den Kopf hoch (Hirschhals), trainiert es die falsche untere Halsmuskulatur statt der tragenden Oberlinie von Nacken bis Kruppe."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welche Bedeutung hat das berühmte Zitat „Reite dein Pferd vorwärts und richte es gerade“ von Reitmeister Gustav Steinbrecht?",
      "a": [
        "Flüssiges Vorwärts erlaubt erst Geraderichten",
        "Man darf niemals auf gebogenen Linien arbeiten",
        "Schnelles Galoppieren ersetzt jede Seitengang-Übung",
        "Junge Pferde werden ausschließlich im Gelände geritten"
      ],
      "correctIndex": 0,
      "explanation": "Gustav Steinbrechts Leitsatz aus dem Klassiker „Das Gymnasium des Pferdes“ (1886) fasst das Herz der Reitlehre zusammen: Ohne fleißiges, lockeres Vorwärts aus der Hinterhand kann kein Pferd gerade und tragfähig werden.",
      "exp": "Gustav Steinbrechts Leitsatz aus dem Klassiker „Das Gymnasium des Pferdes“ (1886) fasst das Herz der Reitlehre zusammen: Ohne fleißiges, lockeres Vorwärts aus der Hinterhand kann kein Pferd gerade und tragfähig werden."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Wie verhält sich ein entspanntes, gesundes Pferd in der Herde typischerweise, wenn die übrigen Artgenossen sich zum Tiefschlaf flach auf den Boden legen?",
      "a": [
        "Alle Pferde liegen ausnahmslos gleichzeitig flach",
        "Mindestens ein Pferd bleibt stehend als Wachposten",
        "Die Fohlen halten für die Stuten rundum Wache",
        "Alle Pferde stellen sich eng im Kreis zusammen"
      ],
      "correctIndex": 1,
      "explanation": "Das Wachposten-System der Herde sichert den lebenswichtigen REM-Schlaf: Pferde wechseln sich ab, sodass immer mindestens ein waches Tier die Umgebung überwacht – Einzelhaltung ohne Artgenossen verursacht oft chronischen Schlafmangel.",
      "exp": "Das Wachposten-System der Herde sichert den lebenswichtigen REM-Schlaf: Pferde wechseln sich ab, sodass immer mindestens ein waches Tier die Umgebung überwacht – Einzelhaltung ohne Artgenossen verursacht oft chronischen Schlafmangel."
    },
    {
      "cat": "pferde_verhalten",
      "q": "Welchen einfachen Grund hat es, dass Pferde im Sommer bei starkem Insektenflug oft eng Kopf an Schweif nebeneinander stehen?",
      "a": [
        "Sie wärmen sich gegen kalten Wind",
        "Sie klären still ihre Rangfolge neu",
        "Sie fächeln sich gegenseitig Fliegen weg",
        "Sie schlafen in dieser Stellung tief ein"
      ],
      "correctIndex": 2,
      "explanation": "Die clevere „Kopf-an-Schweif“-Partnerschaft ist echtes Sozialverhalten: Mit dem eigenen Schweif erreicht ein Pferd seinen Kopf nicht, sodass zwei Partner sich gegenseitig die lästigen Fliegen aus Gesicht und Augen wedeln.",
      "exp": "Die clevere „Kopf-an-Schweif“-Partnerschaft ist echtes Sozialverhalten: Mit dem eigenen Schweif erreicht ein Pferd seinen Kopf nicht, sodass zwei Partner sich gegenseitig die lästigen Fliegen aus Gesicht und Augen wedeln."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('pferde_verhalten', DATA);
  }
})();
