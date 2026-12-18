// Unified quiz bank for "pferde_legenden" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "pferde_legenden",
      "q": "Welche legendäre Stute trug Hans Günter Winkler 1956 bei den Olympischen Reiterspielen in Stockholm trotz schwerer Muskelverletzung seines Reiters fehlerfrei zum Doppelgold?",
      "a": [
        "Halla",
        "Meteor",
        "Ratina Z",
        "Deister"
      ],
      "correctIndex": 0,
      "explanation": "Winkler riss sich im ersten Umlauf schwer einen Muskel in der Leiste; unter Schmerzen konnte er kaum einwirken, doch die „Wunderstute“ Halla taxierte jeden Sprung selbstständig und sicherte Einzel- und Mannschaftsgold.",
      "exp": "Winkler riss sich im ersten Umlauf schwer einen Muskel in der Leiste; unter Schmerzen konnte er kaum einwirken, doch die „Wunderstute“ Halla taxierte jeden Sprung selbstständig und sicherte Einzel- und Mannschaftsgold."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher tiefschwarze KWPN-Hengst sorgte ab 2009 unter Edward Gal mit Weltrekorden über 90 Prozent in der Kür für weltweite Dressur-Euphorie und wechselte später nach Deutschland?",
      "a": [
        "Valegro",
        "Totilas",
        "Salinero",
        "Rembrandt"
      ],
      "correctIndex": 1,
      "explanation": "Moorlands Totilas gewann bei den Weltreiterspielen 2010 in Kentucky dreifaches Gold, bevor er für eine geschätzte Rekordsumme von rund zehn Millionen Euro nach Deutschland verkauft wurde.",
      "exp": "Moorlands Totilas gewann bei den Weltreiterspielen 2010 in Kentucky dreifaches Gold, bevor er für eine geschätzte Rekordsumme von rund zehn Millionen Euro nach Deutschland verkauft wurde."
    },
    {
      "cat": "pferde_legenden",
      "q": "Mit welchem sagenhaften Vorsprung gewann der US-Vollbluthengst Secretariat 1973 die Belmont Stakes und krönte damit seine Triple Crown?",
      "a": [
        "Mit 12 Längen Vorsprung",
        "Mit 21 Längen Vorsprung",
        "Mit 31 Längen Vorsprung",
        "Mit 18 Längen Vorsprung"
      ],
      "correctIndex": 2,
      "explanation": "Secretariats Weltrekordzeit von 2:24 Minuten über die 2.414 Meter der Belmont Stakes aus dem Jahr 1973 ist bis heute ungeschlagen – bei seiner Obduktion entdeckte man ein ungewöhnlich großes Herz von knapp zehn Kilogramm.",
      "exp": "Secretariats Weltrekordzeit von 2:24 Minuten über die 2.414 Meter der Belmont Stakes aus dem Jahr 1973 ist bis heute ungeschlagen – bei seiner Obduktion entdeckte man ein ungewöhnlich großes Herz von knapp zehn Kilogramm."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher schneeweiße britische Schimmelwallach begeisterte unter John Whitaker in den 1980er und 1990er Jahren die Welt und gewann als erstes Springpferd über eine Million Pfund Preisgeld?",
      "a": [
        "Shutterfly",
        "Big Ben",
        "Jappeloup",
        "Milton"
      ],
      "correctIndex": 3,
      "explanation": "Marius Silver Jubilee – weltweit geliebt als „Milton“ – gewann zwei Weltcup-Finals, Europameistertitel und berührte das Publikum mit seinen markanten Freudensprüngen nach fehlerfreien Ritten.",
      "exp": "Marius Silver Jubilee – weltweit geliebt als „Milton“ – gewann zwei Weltcup-Finals, Europameistertitel und berührte das Publikum mit seinen markanten Freudensprüngen nach fehlerfreien Ritten."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß das legendäre dunkelbraune Holsteiner Springpferd, mit dem Fritz Thiedemann in den 1950er Jahren dreimal olympische Medaillen holte und zum deutschen Publikumsliebling wurde?",
      "a": [
        "Meteor",
        "Almé Z",
        "Caletto",
        "For Pleasure"
      ],
      "correctIndex": 0,
      "explanation": "Meteor galt als eines der mutigsten Springpferde seiner Epoche: Er war 1952 in Helsinki, 1956 in Stockholm und 1960 in Rom bei drei Olympischen Spielen in Folge im Einsatz und gewann zweimal Teamgold.",
      "exp": "Meteor galt als eines der mutigsten Springpferde seiner Epoche: Er war 1952 in Helsinki, 1956 in Stockholm und 1960 in Rom bei drei Olympischen Spielen in Folge im Einsatz und gewann zweimal Teamgold."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welches erstaunliche Phänomen deckte der Psychologe Oskar Pfungst 1904 beim scheinbar rechnenden Berliner Orlow-Traber „Kluger Hans“ auf?",
      "a": [
        "Sein Besitzer klopfte heimlich unter dem Tisch",
        "Hans las unbewusste Körpersignale der Fragesteller",
        "Das Pferd zählte allein nach versteckten Lauten",
        "Hans konnte tatsächlich kleine Zahlen addieren"
      ],
      "correctIndex": 1,
      "explanation": "Wenn niemand im Raum die richtige Antwort kannte, lag Hans daneben – der „Clever-Hans-Effekt“ zeigt bis heute in der Wissenschaft, wie unfassbar fein Pferde kleinste menschliche Haltungsänderungen wahrnehmen.",
      "exp": "Wenn niemand im Raum die richtige Antwort kannte, lag Hans daneben – der „Clever-Hans-Effekt“ zeigt bis heute in der Wissenschaft, wie unfassbar fein Pferde kleinste menschliche Haltungsänderungen wahrnehmen."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß das berühmte Streitross Alexanders des Großen, dem der Feldherr nach dessen Tod in Indien sogar eine ganze Stadt widmete?",
      "a": [
        "Incitatus",
        "Copenhagen",
        "Bukephalos",
        "Pegasus"
      ],
      "correctIndex": 2,
      "explanation": "Der Legende nach erkannte der junge Alexander, dass sich Bukephalos („Ochsenkopf“) nur vor seinem eigenen Schatten fürchtete, drehte ihn zur Sonne und ritt ihn fortan fast zwanzig Jahre lang durch ganz Asien.",
      "exp": "Der Legende nach erkannte der junge Alexander, dass sich Bukephalos („Ochsenkopf“) nur vor seinem eigenen Schatten fürchtete, drehte ihn zur Sonne und ritt ihn fortan fast zwanzig Jahre lang durch ganz Asien."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher berühmte kleine Araberschimmel trug Napoleon Bonaparte in großen Schlachten wie Austerlitz, Jena und Waterloo und wurde nach einem Sieg in Norditalien benannt?",
      "a": [
        "Traveller",
        "Comanche",
        "Vizir",
        "Marengo"
      ],
      "correctIndex": 3,
      "explanation": "Marengo maß kaum 1,45 Meter, überstand acht Verwundungen und wurde nach Waterloo nach England gebracht – sein Skelett ist bis heute im National Army Museum in London ausgestellt.",
      "exp": "Marengo maß kaum 1,45 Meter, überstand acht Verwundungen und wurde nach Waterloo nach England gebracht – sein Skelett ist bis heute im National Army Museum in London ausgestellt."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher römische Kaiser soll sein Lieblingsrennpferd Incitatus der antiken Überlieferung nach in einem Marmorstall gehalten und beinahe zum Konsul ernannt haben?",
      "a": [
        "Caligula",
        "Augustus",
        "Hadrian",
        "Marc Aurel"
      ],
      "correctIndex": 0,
      "explanation": "Sueton und Cassius Dio berichten, Caligula habe Incitatus mit elfenbeinernen Krippen, Purpurdecken und eigenem Gefolge ausgestattet – Historiker deuten die geplante Konsul-Ernennung heute oft als gezielte Verhöhnung des Senats.",
      "exp": "Sueton und Cassius Dio berichten, Caligula habe Incitatus mit elfenbeinernen Krippen, Purpurdecken und eigenem Gefolge ausgestattet – Historiker deuten die geplante Konsul-Ernennung heute oft als gezielte Verhöhnung des Senats."
    },
    {
      "cat": "pferde_legenden",
      "q": "In welcher eurasischen Region verorten moderne Genanalysen (2021) den Ursprung aller heutigen Hauspferde (DOM2-Linie) um etwa 2200 vor Christus?",
      "a": [
        "In den Tälern Nordspaniens",
        "In der Pontisch-Kaspischen Steppe",
        "Auf der Arabischen Halbinsel",
        "In den Hochlagen Nordafrikas"
      ],
      "correctIndex": 1,
      "explanation": "Die bahnbrechende Nature-Studie um Ludovic Orlando zeigte, dass die direkte Vorfahrenlinie aller modernen Hauspferde aus der Steppe nördlich des Kaukasus zwischen unterer Wolga und Don stammt und sich mit Streitwagen rasant ausbreitete.",
      "exp": "Die bahnbrechende Nature-Studie um Ludovic Orlando zeigte, dass die direkte Vorfahrenlinie aller modernen Hauspferde aus der Steppe nördlich des Kaukasus zwischen unterer Wolga und Don stammt und sich mit Streitwagen rasant ausbreitete."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche wilde Pferdeart aus Zentralasien galt ab den späten 1960er Jahren in freier Wildbahn als ausgestorben und konnte dank Zoos erfolgreich in der Mongolei wiederangesiedelt werden?",
      "a": [
        "Europäischer Tarpan",
        "Südliches Quagga",
        "Przewalski-Pferd",
        "Persischer Onager"
      ],
      "correctIndex": 2,
      "explanation": "Das Przewalski-Pferd (mongolisch „Takhi“) besitzt 66 statt 64 Chromosomen wie das Hauspferd; heute streifen wieder über tausend ausgewilderte Tiere durch mongolische, chinesische und kasachische Nationalparks.",
      "exp": "Das Przewalski-Pferd (mongolisch „Takhi“) besitzt 66 statt 64 Chromosomen wie das Hauspferd; heute streifen wieder über tausend ausgewilderte Tiere durch mongolische, chinesische und kasachische Nationalparks."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt der winzige, etwa fuchs- bis hundegroße Ur-Vorfahre des Pferdes aus dem Eozän (vor über 50 Millionen Jahren), der noch mehrere Zehen an jedem Fuß besaß?",
      "a": [
        "Equus ferus",
        "Mesohippus",
        "Hipparion",
        "Eohippus"
      ],
      "correctIndex": 3,
      "explanation": "Eohippus (auch Hyracotherium) lebte in dichten Urwäldern und lief vorn auf vier und hinten auf drei Zehen – erst als Wälder zu offenen Steppen wurden, wuchs das Pferd zum schnellen Einhufer heran.",
      "exp": "Eohippus (auch Hyracotherium) lebte in dichten Urwäldern und lief vorn auf vier und hinten auf drei Zehen – erst als Wälder zu offenen Steppen wurden, wuchs das Pferd zum schnellen Einhufer heran."
    },
    {
      "cat": "pferde_legenden",
      "q": "Seit welchem Jahrhundert pflegt die weltberühmte Spanische Hofreitschule in Wien ununterbrochen die klassische Hohe Schule der Reitkunst?",
      "a": [
        "Seit dem 16. Jahrhundert (1572)",
        "Seit dem 18. Jahrhundert (1750)",
        "Seit dem 19. Jahrhundert (1815)",
        "Seit dem 14. Jahrhundert (1380)"
      ],
      "correctIndex": 0,
      "explanation": "1572 erstmals urkundlich als hölzerne Reitbahn erwähnt, erhielt die Hofreitschule 1735 ihre prachtvolle barocke Winterreitschule von Fischer von Erlach; seit 2015 gehört ihre Reitkunst zum UNESCO-Kulturerbe.",
      "exp": "1572 erstmals urkundlich als hölzerne Reitbahn erwähnt, erhielt die Hofreitschule 1735 ihre prachtvolle barocke Winterreitschule von Fischer von Erlach; seit 2015 gehört ihre Reitkunst zum UNESCO-Kulturerbe."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie nennt man den spektakulärsten Schulsprung der Spanischen Hofreitschule, bei dem der Hengst hoch in die Luft springt und in der Schwebe waagerecht nach hinten ausschlägt?",
      "a": [
        "Levade",
        "Kapriole",
        "Courbette",
        "Pesade"
      ],
      "correctIndex": 1,
      "explanation": "Die Kapriole zählt neben Courbette und Ballotade zu den „Schulen über der Erde“ und geht auf historische Gefechtsbewegungen zurück, mit denen sich ein Reiter aus umringender Infanterie befreien sollte.",
      "exp": "Die Kapriole zählt neben Courbette und Ballotade zu den „Schulen über der Erde“ und geht auf historische Gefechtsbewegungen zurück, mit denen sich ein Reiter aus umringender Infanterie befreien sollte."
    },
    {
      "cat": "pferde_legenden",
      "q": "In welcher französischen Stadt an der Loire ist seit 1825 die berühmte klassische Reitschule „Cadre Noir“ beheimatet?",
      "a": [
        "Versailles",
        "Chantilly",
        "Saumur",
        "Fontainebleau"
      ],
      "correctIndex": 2,
      "explanation": "Der Cadre Noir („Schwarzer Kader“, benannt nach den schwarzen Uniformen der Reitlehrer) bildet den Kern der französischen Nationalen Reitschule in Saumur und gehört wie die Wiener Hofreitschule zum UNESCO-Kulturerbe.",
      "exp": "Der Cadre Noir („Schwarzer Kader“, benannt nach den schwarzen Uniformen der Reitlehrer) bildet den Kern der französischen Nationalen Reitschule in Saumur und gehört wie die Wiener Hofreitschule zum UNESCO-Kulturerbe."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche mittelalterliche Erfindung revolutionierte die Landwirtschaft, weil Zugpferde schwere Pflüge plötzlich ohne Druck auf die Luftröhre ziehen konnten?",
      "a": [
        "Der eiserne Steigbügel",
        "Der genagelte Hufbeschlag",
        "Die gebogene Kandarenstange",
        "Das gepolsterte Kummet"
      ],
      "correctIndex": 3,
      "explanation": "Das gepolsterte Halskummet verlagerte die Zuglast von der empfindlichen Kehle auf die kräftigen Schultern des Pferdes – dadurch konnten Pferde bis zu viermal höhere Lasten ziehen und lösten langsam die trägeren Ochsen ab.",
      "exp": "Das gepolsterte Halskummet verlagerte die Zuglast von der empfindlichen Kehle auf die kräftigen Schultern des Pferdes – dadurch konnten Pferde bis zu viermal höhere Lasten ziehen und lösten langsam die trägeren Ochsen ab."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß das achtbeinige graue Götterpferd des nordischen Hauptgottes Odin, das schneller als der Wind über Land, Meer und Luft galoppierte?",
      "a": [
        "Sleipnir",
        "Fenrir",
        "Skinfaxi",
        "Svadilfari"
      ],
      "correctIndex": 0,
      "explanation": "In der nordischen Edda ist Sleipnir das mächtigste aller Pferde – ironischerweise geboren von dem trickreichen Gott Loki, der sich in eine Stute verwandelt hatte, um den Riesenhengst Svadilfari abzulenken.",
      "exp": "In der nordischen Edda ist Sleipnir das mächtigste aller Pferde – ironischerweise geboren von dem trickreichen Gott Loki, der sich in eine Stute verwandelt hatte, um den Riesenhengst Svadilfari abzulenken."
    },
    {
      "cat": "pferde_legenden",
      "q": "Aus wessen Blut entsprang der griechischen Mythologie zufolge das geflügelte weiße Pferd Pegasus, als Perseus das Ungeheuer enthauptete?",
      "a": [
        "Aus dem Blut der Chimäre",
        "Aus dem Blut der Medusa",
        "Aus dem Blut der Hydra",
        "Aus dem Blut des Minotaurus"
      ],
      "correctIndex": 1,
      "explanation": "Pegasus trug den Helden Bellerophon im Kampf gegen die Chimäre und schlug laut Sage mit seinem Huf am Berg Helikon die Musenquelle Hippokrene aus dem Felsen – deshalb wurde er zum Sinnbild der Dichtkunst.",
      "exp": "Pegasus trug den Helden Bellerophon im Kampf gegen die Chimäre und schlug laut Sage mit seinem Huf am Berg Helikon die Musenquelle Hippokrene aus dem Felsen – deshalb wurde er zum Sinnbild der Dichtkunst."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher weise, unsterbliche Zentaur der griechischen Mythologie bildete berühmte Helden wie Achilleus, Jason und Asklepios in Heilkunst und Musik aus?",
      "a": [
        "Nessos",
        "Pholos",
        "Chiron",
        "Eurytion"
      ],
      "correctIndex": 2,
      "explanation": "Anders als die wilden übrigen Zentauren galt Chiron als gütiger Lehrer und Arzt; nach seinem freiwilligen Verzicht auf die Unsterblichkeit wurde er als Sternbild an den Himmel versetzt.",
      "exp": "Anders als die wilden übrigen Zentauren galt Chiron als gütiger Lehrer und Arzt; nach seinem freiwilligen Verzicht auf die Unsterblichkeit wurde er als Sternbild an den Himmel versetzt."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher listige griechische Held ersann laut Homers Odyssee und Vergils Aeneis den Plan mit dem hohlen hölzernen Trojanischen Pferd?",
      "a": [
        "Achilleus",
        "Agamemnon",
        "Menelaos",
        "Odysseus"
      ],
      "correctIndex": 3,
      "explanation": "Nach zehn Jahren erfolgloser Belagerung ließen die Griechen das gewaltige Holzpferd als scheinbare Opfergabe vor den Toren Trojas zurück – im Inneren versteckten sich die besten Krieger und öffneten nachts die Stadttore.",
      "exp": "Nach zehn Jahren erfolgloser Belagerung ließen die Griechen das gewaltige Holzpferd als scheinbare Opfergabe vor den Toren Trojas zurück – im Inneren versteckten sich die besten Krieger und öffneten nachts die Stadttore."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche britische Autorin verfasste 1877 mit „Black Beauty“ einen der ersten großen Romane aus der Ich-Perspektive eines Pferdes und löste damit eine weltweite Tierschutzbewegung aus?",
      "a": [
        "Anna Sewell",
        "Mary O’Hara",
        "Enid Blyton",
        "Jane Austen"
      ],
      "correctIndex": 0,
      "explanation": "Die schwer kranke Anna Sewell schrieb „Black Beauty“ in ihren letzten Lebensjahren, um Kutschern und Pferdehaltern Empathie beizubringen – ihr Buch trug entscheidend dazu bei, den quälenden Aufsatzzügel in England abzuschaffen.",
      "exp": "Die schwer kranke Anna Sewell schrieb „Black Beauty“ in ihren letzten Lebensjahren, um Kutschern und Pferdehaltern Empathie beizubringen – ihr Buch trug entscheidend dazu bei, den quälenden Aufsatzzügel in England abzuschaffen."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt der kluge, stolze schwarze Hengst aus der beliebten US-Fernsehserie der 1950er Jahre, der auf der Broken-Wheel-Ranch nur den Waisenjungen Joey reiten ließ?",
      "a": [
        "Flicka",
        "Fury",
        "Black",
        "Champion"
      ],
      "correctIndex": 1,
      "explanation": "Der American-Saddlebred-Hengst „Beauty“ spielte die Titelrolle von Fury in 116 Episoden – im deutschen Fernsehen prägte die Serie über Jahrzehnte die Pferdebegeisterung ganzer Generationen.",
      "exp": "Der American-Saddlebred-Hengst „Beauty“ spielte die Titelrolle von Fury in 116 Episoden – im deutschen Fernsehen prägte die Serie über Jahrzehnte die Pferdebegeisterung ganzer Generationen."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt der majestätische, silbergraue Herr der Pferde (Mearas), der in J. R. R. Tolkiens „Der Herr der Ringe“ den Zauberer Gandalf ohne Sattel und Zaumzeug trägt?",
      "a": [
        "Schneemähne",
        "Windfola",
        "Schattenfell",
        "Arod aus Rohan"
      ],
      "correctIndex": 2,
      "explanation": "Schattenfell (im Original Shadowfax) stammt aus dem königlichen Geschlecht der Mearas von Rohan, versteht menschliche Sprache und lässt sich nur aus freiem Willen reiten.",
      "exp": "Schattenfell (im Original Shadowfax) stammt aus dem königlichen Geschlecht der Mearas von Rohan, versteht menschliche Sprache und lässt sich nur aus freiem Willen reiten."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt Pippi Langstrumpfs getupftes Verandapferd, das sie mühelos mit ausgestreckten Armen über ihren Kopf stemmen kann?",
      "a": [
        "Herr Nilsson",
        "Fuchs Amadeus",
        "Stute Sabrina",
        "Kleiner Onkel"
      ],
      "correctIndex": 3,
      "explanation": "Kurioserweise hatte das Pferd in Astrid Lindgrens Originalbüchern gar keinen Namen – erst die schwedische Kinderdarstellerin Inger Nilsson gab ihm beim Filmdreh 1969 den liebevollen Spitznamen „Lilla Gubben“ (Kleiner Onkel).",
      "exp": "Kurioserweise hatte das Pferd in Astrid Lindgrens Originalbüchern gar keinen Namen – erst die schwedische Kinderdarstellerin Inger Nilsson gab ihm beim Filmdreh 1969 den liebevollen Spitznamen „Lilla Gubben“ (Kleiner Onkel)."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher ungestüme, rabenschwarze Hengst steht im Mittelpunkt der erfolgreichen deutschen Buch- und Filmreihe rund um die Schülerin Mika auf Gut Kaltenbach?",
      "a": [
        "Ostwind",
        "Blitz",
        "Stormy",
        "Whisper"
      ],
      "correctIndex": 0,
      "explanation": "Der erste „Ostwind“-Film von Katja von Garnier (2013) wurde ein Millionen-Kinohit; die Titelrolle verkörperte der temperamentvolle spanische Hengst James mit Unterstützung mehrerer Double-Pferde für Spezialtricks.",
      "exp": "Der erste „Ostwind“-Film von Katja von Garnier (2013) wurde ein Millionen-Kinohit; die Titelrolle verkörperte der temperamentvolle spanische Hengst James mit Unterstützung mehrerer Double-Pferde für Spezialtricks."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche Pferderasse verkörpert der freiheitsliebende Hengst „Spirit“ im DreamWorks-Zeichentrickfilm „Spirit – Der wilde Mustang“ aus dem Jahr 2002?",
      "a": [
        "Ein wilder Lipizzaner",
        "Ein Kiger-Mustang",
        "Ein schwarzer Friese",
        "Ein Isländer-Falbe"
      ],
      "correctIndex": 1,
      "explanation": "Als Zeichenvorlage diente den Animatoren der reale Kiger-Mustang-Hengst „Donner“ in falbener Farbe mit Aalstrich – ungewöhnlich für einen Zeichentrickfilm kommunizierte Spirit konsequent ohne sprechende Tiermünder, allein über Körpersprache.",
      "exp": "Als Zeichenvorlage diente den Animatoren der reale Kiger-Mustang-Hengst „Donner“ in falbener Farbe mit Aalstrich – ungewöhnlich für einen Zeichentrickfilm kommunizierte Spirit konsequent ohne sprechende Tiermünder, allein über Körpersprache."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt das kluge, schachspielende weiße Pferd des Comic-Cowboys Lucky Luke, das selbst schneller denkt als manche Banditen?",
      "a": [
        "Silver Blaze",
        "Rantanplan",
        "Jolly Jumper",
        "Buttermilk"
      ],
      "correctIndex": 2,
      "explanation": "Jolly Jumper erschien erstmals 1946 aus der Feder von Morris, kommentiert Lucky Lukes Abenteuer mit trockenem Sarkasmus und ist in der gesamten Comicgeschichte das genaue geistige Gegenteil des begriffsstutzigen Hundes Rantanplan.",
      "exp": "Jolly Jumper erschien erstmals 1946 aus der Feder von Morris, kommentiert Lucky Lukes Abenteuer mit trockenem Sarkasmus und ist in der gesamten Comicgeschichte das genaue geistige Gegenteil des begriffsstutzigen Hundes Rantanplan."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welchen einheitlichen Namen gibt der Hexer Geralt von Riva in den Romanen, Spielen und der Serie „The Witcher“ ausnahmslos jedem seiner Pferde?",
      "a": [
        "Bessy",
        "Kohlhaas",
        "Schimmel",
        "Plötze"
      ],
      "correctIndex": 3,
      "explanation": "Geralt bevorzugt Stuten und nennt jede einzelne von ihnen „Plötze“ (polnisch Płotka, englisch Roach – benannt nach dem kleinen Süßwasserfisch), angeblich um sich nicht allzu schmerzhaft an einen einzelnen Verlust zu binden.",
      "exp": "Geralt bevorzugt Stuten und nennt jede einzelne von ihnen „Plötze“ (polnisch Płotka, englisch Roach – benannt nach dem kleinen Süßwasserfisch), angeblich um sich nicht allzu schmerzhaft an einen einzelnen Verlust zu binden."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt der dürre, gutmütige Klepper, auf dem der „Ritter von der traurigen Gestalt“ Don Quijote in Miguel de Cervantes’ Weltroman gegen Windmühlen anreitet?",
      "a": [
        "Rosinante",
        "Babieca",
        "Bavieca",
        "Incitatus"
      ],
      "correctIndex": 0,
      "explanation": "Cervantes erfand ein geistreiches Wortspiel: „Rocín“ bedeutet auf Spanisch Ackergaul und „ante“ heißt „zuvor“ – Don Quijote hielt den Namen Rosinante für das wohlklingendste Zeichen dafür, dass sein Pferd nun das erste aller Pferde sei.",
      "exp": "Cervantes erfand ein geistreiches Wortspiel: „Rocín“ bedeutet auf Spanisch Ackergaul und „ante“ heißt „zuvor“ – Don Quijote hielt den Namen Rosinante für das wohlklingendste Zeichen dafür, dass sein Pferd nun das erste aller Pferde sei."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche ungarische Vollblutstute des 19. Jahrhunderts hält bis heute den unglaublichen Weltrekord von 54 ungeschlagenen Rennsiegen bei 54 Starts?",
      "a": [
        "Black Caviar",
        "Kincsem",
        "Zenyatta",
        "Danedream"
      ],
      "correctIndex": 1,
      "explanation": "Kincsem („Mein Schatz“, 1874–1887) gewann in ganz Europa – unter anderem dreimal den Großen Preis von Baden – und reiste der Überlieferung nach niemals ohne ihre treue schwarz-weiße Stallkatze.",
      "exp": "Kincsem („Mein Schatz“, 1874–1887) gewann in ganz Europa – unter anderem dreimal den Großen Preis von Baden – und reiste der Überlieferung nach niemals ohne ihre treue schwarz-weiße Stallkatze."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher kleine, anfangs unterschätzte US-Rennhengst wurde während der Weltwirtschaftskrise der 1930er Jahre zum nationalen Hoffnungssymbol und besiegte 1938 den Triple-Crown-Sieger War Admiral?",
      "a": [
        "Man o’ War",
        "Citation",
        "Seabiscuit",
        "Phar Lap"
      ],
      "correctIndex": 2,
      "explanation": "Mehr als 40 Millionen Menschen hörten das legendäre Zwei-Pferde-Matchrace zwischen dem kleinen Underdog Seabiscuit und dem stolzen Favoriten War Admiral live am Radio – 1938 war Seabiscuit die meistgenannte Persönlichkeit der US-Presse.",
      "exp": "Mehr als 40 Millionen Menschen hörten das legendäre Zwei-Pferde-Matchrace zwischen dem kleinen Underdog Seabiscuit und dem stolzen Favoriten War Admiral live am Radio – 1938 war Seabiscuit die meistgenannte Persönlichkeit der US-Presse."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher außergewöhnliche britische Dressurwallach gewann mit Charlotte Dujardin bei Olympia 2012 und 2016 Einzelgold und stellte in allen drei Grand-Prix-Prüfungen Weltrekorde auf?",
      "a": [
        "Damon Hill",
        "Desperados",
        "Parzival",
        "Valegro"
      ],
      "correctIndex": 3,
      "explanation": "Der KWPN-Wallach Valegro (Spitzname „Blueberry“) erreichte 2014 in London eine bis heute ungeschlagene Kür-Weltrekordmarke von 94,30 Prozent und ging 2016 kerngesund in den verdienten Ruhestand.",
      "exp": "Der KWPN-Wallach Valegro (Spitzname „Blueberry“) erreichte 2014 in London eine bis heute ungeschlagene Kür-Weltrekordmarke von 94,30 Prozent und ging 2016 kerngesund in den verdienten Ruhestand."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche deutsche Dressurreiterin ist mit insgesamt 14 olympischen Medaillen (darunter 8 Goldmedaillen) auf Spitzenpferden wie Gigolo, Satchmo, Weihegold und Bella Rose die erfolgreichste Reiterin der Olympiageschichte?",
      "a": [
        "Isabell Werth",
        "Anky van Grunsven",
        "Nicole Uphoff",
        "Monica Theodorescu"
      ],
      "correctIndex": 0,
      "explanation": "Seit ihrem olympischen Debüt 1992 in Barcelona bis zu den Spielen 2024 in Paris holte Isabell Werth über mehr als drei Jahrzehnte hinweg bei sieben Olympischen Spielen Medaillen – ein weltweit unerreichter Rekord im Reitsport.",
      "exp": "Seit ihrem olympischen Debüt 1992 in Barcelona bis zu den Spielen 2024 in Paris holte Isabell Werth über mehr als drei Jahrzehnte hinweg bei sieben Olympischen Spielen Medaillen – ein weltweit unerreichter Rekord im Reitsport."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche elegante Trakehner Stute trug Jessica von Bredow-Werndl sowohl in Tokio 2021 als auch in Paris 2024 zu olympischem Doppelgold in der Dressur?",
      "a": [
        "Bella Rose",
        "TSF Dalera BB",
        "Weihegold OLD",
        "Wendy de Fontaine"
      ],
      "correctIndex": 1,
      "explanation": "TSF Dalera BB verzauberte die Zuschauer unter anderem mit ihrer leichtfüßigen Edith-Piaf-Kür und verabschiedete sich nach ihrem historischen Pariser Doppelgold kerngesund auf der heimischen Weide aus dem Spitzensport.",
      "exp": "TSF Dalera BB verzauberte die Zuschauer unter anderem mit ihrer leichtfüßigen Edith-Piaf-Kür und verabschiedete sich nach ihrem historischen Pariser Doppelgold kerngesund auf der heimischen Weide aus dem Spitzensport."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher hochsensible Hannoveraner Wallach gewann unter Meredith Michaels-Beerbaum dreimal das Weltcup-Finale der Springreiter und wurde zu einem der erfolgreichsten Springpferde aller Zeiten?",
      "a": [
        "Goldfever",
        "Classic Touch",
        "Shutterfly",
        "Cornet Obolensky"
      ],
      "correctIndex": 2,
      "explanation": "Shutterfly (Spitzname „Petey“) war berühmt für seine feine Sensibilität am Boden, aber eiserne Konzentration im Parcours – er gewann über 3,5 Millionen Euro Preisgeld und feierte 2011 seinen Abschied vor ausverkauftem Stadion in Aachen.",
      "exp": "Shutterfly (Spitzname „Petey“) war berühmt für seine feine Sensibilität am Boden, aber eiserne Konzentration im Parcours – er gewann über 3,5 Millionen Euro Preisgeld und feierte 2011 seinen Abschied vor ausverkauftem Stadion in Aachen."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche legendäre braune Stute holte erst unter Piet Raijmakers Silber in Barcelona 1992 und danach unter Ludger Beerbaum Mannschaftsgold bei Olympia 1996 in Atlanta?",
      "a": [
        "Fein Cera",
        "Bella Donna",
        "Fine Lady",
        "Ratina Z"
      ],
      "correctIndex": 3,
      "explanation": "Ratina Z aus dem berühmten Gestüt Zangersheide war das erste Pferd der Welt, das das Weltcup-Finale, den Großen Preis von Aachen, Olympia-, WM- und EM-Gold gewann – ihr Name lebt heute in zahlreichen Top-Nachkommen weiter.",
      "exp": "Ratina Z aus dem berühmten Gestüt Zangersheide war das erste Pferd der Welt, das das Weltcup-Finale, den Großen Preis von Aachen, Olympia-, WM- und EM-Gold gewann – ihr Name lebt heute in zahlreichen Top-Nachkommen weiter."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher legendäre britische Jagdrennpferd-Wallach gewann als einziges Pferd der Geschichte dreimal (1973, 1974 und 1977) das härteste Hindernisrennen der Welt, das Grand National in Aintree?",
      "a": [
        "Red Rum",
        "Desert Orchid",
        "Tiger Roll",
        "Arkle"
      ],
      "correctIndex": 0,
      "explanation": "Red Rum litt in jungen Jahren an einer chronischen Hufentzündung, doch sein Trainer Ginger McCain trainierte ihn heilend im kalten Meerwasser am Strand von Southport – nach seinem Tod 1995 wurde er direkt an der Ziellinie in Aintree beigesetzt.",
      "exp": "Red Rum litt in jungen Jahren an einer chronischen Hufentzündung, doch sein Trainer Ginger McCain trainierte ihn heilend im kalten Meerwasser am Strand von Southport – nach seinem Tod 1995 wurde er direkt an der Ziellinie in Aintree beigesetzt."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche kleine, mutige mongolische Stute diente im Koreakrieg beim US Marine Corps, trug im Alleingang hunderte Kilo Munition unter Beschuss an die Front und erhielt den Rang eines Staff Sergeant?",
      "a": [
        "Schlachtross Warrior",
        "Sergeant Reckless",
        "Kavalleriepferd Comanche",
        "Kriegspferd Traveller"
      ],
      "correctIndex": 1,
      "explanation": "Bei der Schlacht um Outpost Vegas (1953) absolvierte Sergeant Reckless an einem einzigen Tag 51 unbegleitete Versorgungswege durch Granatfeuer, trug Verwundete ins Tal und wurde zweimal mit dem Purple Heart ausgezeichnet.",
      "exp": "Bei der Schlacht um Outpost Vegas (1953) absolvierte Sergeant Reckless an einem einzigen Tag 51 unbegleitete Versorgungswege durch Granatfeuer, trug Verwundete ins Tal und wurde zweimal mit dem Purple Heart ausgezeichnet."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welches schwer verwundete Kavalleriepferd der 7. US-Kavallerie wurde 1876 berühmt als das einzige überlebende Pferd der US-Einheit nach der Schlacht am Little Bighorn?",
      "a": [
        "Cincinnati",
        "Traveller",
        "Comanche",
        "Winchester"
      ],
      "correctIndex": 2,
      "explanation": "Comanche überlebte sieben Schuss- und Pfeilverletzungen und durfte per Regimentsbefehl nie wieder geritten werden – er schritt fortan nur noch gesattelt, aber ohne Reiter an der Spitze von Paraden.",
      "exp": "Comanche überlebte sieben Schuss- und Pfeilverletzungen und durfte per Regimentsbefehl nie wieder geritten werden – er schritt fortan nur noch gesattelt, aber ohne Reiter an der Spitze von Paraden."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß der berühmte britische Vollblut-Hengst, den der Herzog von Wellington am 18. Juni 1815 volle 17 Stunden lang während der Schlacht bei Waterloo ritt?",
      "a": [
        "Bucintoro",
        "Blenheim",
        "Alexander",
        "Copenhagen"
      ],
      "correctIndex": 3,
      "explanation": "Als Wellington nach 17 Stunden im Sattel absaß und seinem Pferd dankbar auf die Kruppe klopfte, war Copenhagen noch so voller Feuer, dass er beinahe nach dem siegreichen Feldherrn ausschlug.",
      "exp": "Als Wellington nach 17 Stunden im Sattel absaß und seinem Pferd dankbar auf die Kruppe klopfte, war Copenhagen noch so voller Feuer, dass er beinahe nach dem siegreichen Feldherrn ausschlug."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher ungeschlagene britische Rennhengst (14 Siege in 14 Starts, 2010–2012) erhielt die höchste Timeform-Bewertung der modernen Rennsportgeschichte und gilt heute als Top-Vererber?",
      "a": [
        "Frankel",
        "Galileo",
        "Sea The Stars",
        "Nijinsky"
      ],
      "correctIndex": 0,
      "explanation": "Der Galileo-Sohn Frankel gewann unter Trainer Sir Henry Cecil zehn Gruppe-1-Rennen in Serie, oft mit deklassierendem Vorsprung – heute zählt er weltweit zu den gefragtesten Deckhengsten der Vollblutzucht.",
      "exp": "Der Galileo-Sohn Frankel gewann unter Trainer Sir Henry Cecil zehn Gruppe-1-Rennen in Serie, oft mit deklassierendem Vorsprung – heute zählt er weltweit zu den gefragtesten Deckhengsten der Vollblutzucht."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche australische Sprinter-Stute blieb zwischen 2009 und 2013 in sämtlichen 25 Starts ihrer Karriere ungeschlagen und löste auf ihrem Heimatkontinent einen wahren Kult aus?",
      "a": [
        "Wunderstute Winx",
        "Black Caviar",
        "Makybe Diva",
        "Stute Sunline"
      ],
      "correctIndex": 1,
      "explanation": "Die mächtige braune Stute Black Caviar gewann sogar in Royal Ascot, erhielt in ihrer Heimatstadt Melbourne eine lebensgroße Bronzestatue und zog selbst Menschen an die Rennbahn, die nie zuvor ein Rennen besucht hatten.",
      "exp": "Die mächtige braune Stute Black Caviar gewann sogar in Royal Ascot, erhielt in ihrer Heimatstadt Melbourne eine lebensgroße Bronzestatue und zog selbst Menschen an die Rennbahn, die nie zuvor ein Rennen besucht hatten."
    },
    {
      "cat": "pferde_legenden",
      "q": "Aus welcher weltberühmten Novelle von Theodor Storm (1888) stammt das geheimnisvolle weiße Pferd des Deichgrafen Hauke Haien an der nordfriesischen Nordseeküste?",
      "a": [
        "Pole Poppenspäler",
        "Viola tricolor",
        "Der Schimmelreiter",
        "Aquis submersus"
      ],
      "correctIndex": 2,
      "explanation": "In Theodor Storms Meisterwerk „Der Schimmelreiter“ verknüpft sich der rationale Kampf des Deichgrafen gegen die Sturmflut mit dem alten Aberglauben der Dorfbewohner um sein unheimliches weißes Pferd.",
      "exp": "In Theodor Storms Meisterwerk „Der Schimmelreiter“ verknüpft sich der rationale Kampf des Deichgrafen gegen die Sturmflut mit dem alten Aberglauben der Dorfbewohner um sein unheimliches weißes Pferd."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher britische Jugendbuchautor schrieb 1982 den Roman „Gefährten“ (War Horse) über das Farmpferd Joey im Ersten Weltkrieg, der später von Steven Spielberg verfilmt wurde?",
      "a": [
        "Roald Dahl",
        "C. S. Lewis",
        "J. R. R. Tolkien",
        "Michael Morpurgo"
      ],
      "correctIndex": 3,
      "explanation": "Michael Morpurgos bewegendes Buch – und das preisgekrönte Bühnenstück mit lebensgroßen Pferdepuppen – erinnert an die rund acht Millionen Pferde, Maultiere und Esel, die im Ersten Weltkrieg eingesetzt wurden.",
      "exp": "Michael Morpurgos bewegendes Buch – und das preisgekrönte Bühnenstück mit lebensgroßen Pferdepuppen – erinnert an die rund acht Millionen Pferde, Maultiere und Esel, die im Ersten Weltkrieg eingesetzt wurden."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißen die beiden treuen Lieblingspferde der beliebten deutschen Hörspiel- und Kinderbuchfreundinnen Bibi Blocksberg und Tina Martin auf dem Martinshof?",
      "a": [
        "Sabrina und Amadeus",
        "Miss Dixie und Penny",
        "Fury und Kleiner Onkel",
        "Ostwind und Samira"
      ],
      "correctIndex": 0,
      "explanation": "Tina reitet den stolzen Fuchs Amadeus, während Bibi auf der lieben Schimmelstute Sabrina sitzt – „Bibi und Tina“ begeistern seit 1991 Millionen kleine und große Pferdefans im deutschsprachigen Raum.",
      "exp": "Tina reitet den stolzen Fuchs Amadeus, während Bibi auf der lieben Schimmelstute Sabrina sitzt – „Bibi und Tina“ begeistern seit 1991 Millionen kleine und große Pferdefans im deutschsprachigen Raum."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche schottische Wassergeister-Gestalt der keltischen Folklore erscheint ahnungslosen Wanderern als prachtvolles schwarzes Pferd am Seeufer, um Reiter in die Tiefe zu ziehen?",
      "a": [
        "Banshee",
        "Kelpie",
        "Selkie",
        "Pooka"
      ],
      "correctIndex": 1,
      "explanation": "Die Sage vom Kelpie inspirierte den schottischen Bildhauer Andy Scott zu den gigantischen 30 Meter hohen Stahl-Pferdeköpfen „The Kelpies“ in Falkirk – eine Hommage an die schottischen Arbeitspferde an den Kanälen.",
      "exp": "Die Sage vom Kelpie inspirierte den schottischen Bildhauer Andy Scott zu den gigantischen 30 Meter hohen Stahl-Pferdeköpfen „The Kelpies“ in Falkirk – eine Hommage an die schottischen Arbeitspferde an den Kanälen."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche kleinen, zähen Ponys – vor allem Shetland- und Welsh-Ponys – mussten im 19. und frühen 20. Jahrhundert in dunklen Steinkohlebergwerken schwer beladene Loren ziehen?",
      "a": [
        "Kutschponys",
        "Mühlenponys",
        "Grubenponys",
        "Salzponys"
      ],
      "correctIndex": 2,
      "explanation": "Grubenponys („Pit Ponies“) lebten oft monatelang unter Tage in unterirdischen Ställen; das letzte Grubenpony Deutschlands ging erst 1966 auf einer Zeche im Ruhrgebiet in den Ruhestand.",
      "exp": "Grubenponys („Pit Ponies“) lebten oft monatelang unter Tage in unterirdischen Ställen; das letzte Grubenpony Deutschlands ging erst 1966 auf einer Zeche im Ruhrgebiet in den Ruhestand."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche besondere historische Rolle spielten kräftige Pferde im sogenannten „Treideln“ entlang europäischer Flüsse und Kanäle vor dem Zeitalter der Dampfschiffe?",
      "a": [
        "Sie trugen Postbriefe durch Gebirgspässe",
        "Sie drehten hölzerne Göpel in Brauereien",
        "Sie transportierten Erz aus tiefen Stollen",
        "Sie zogen Lastkähne vom Uferpfad flussaufwärts"
      ],
      "correctIndex": 3,
      "explanation": "Entlang befestigter Leinpfade zogen stämmige Kaltblutpferde an langen Seilen schwere Frachtkähne gegen die Strömung – noch heute erinnern Straßennamen wie „Leinpfad“ oder „Treidelweg“ an diese Epoche.",
      "exp": "Entlang befestigter Leinpfade zogen stämmige Kaltblutpferde an langen Seilen schwere Frachtkähne gegen die Strömung – noch heute erinnern Straßennamen wie „Leinpfad“ oder „Treidelweg“ an diese Epoche."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher Begriff bezeichnete im europäischen Hochmittelalter das besonders wertvolle, wendige und kräftige Streitross eines gepanzerten Ritters?",
      "a": [
        "Destrier",
        "Zelter",
        "Palfrey",
        "Rounsey"
      ],
      "correctIndex": 0,
      "explanation": "Ein Ritter besaß mehrere spezialisierte Pferde: Auf Reisen ritt er den bequemen Tölt-Zelter (Palfrey), das Gepäck trug der Sumpter, und nur für Turnier und Schlacht bestieg er den trainierten Hengst Destrier.",
      "exp": "Ein Ritter besaß mehrere spezialisierte Pferde: Auf Reisen ritt er den bequemen Tölt-Zelter (Palfrey), das Gepäck trug der Sumpter, und nur für Turnier und Schlacht bestieg er den trainierten Hengst Destrier."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche vier Pferdefarben tragen der biblischen Offenbarung des Johannes zufolge die symbolischen „Vier Reiter der Apokalypse“?",
      "a": [
        "Braun, Gold, Silber und Gescheckt",
        "Weiß, Rot, Schwarz und Fahl",
        "Weiß, Blau, Gelb und Schwarz",
        "Fuchs, Rappe, Falbe und Schimmel"
      ],
      "correctIndex": 1,
      "explanation": "Die berühmte Vision der Offenbarung (und Albrecht Dürers Holzschnitt von 1498) ordnet den vier Farben Weiß, Feuerrot, Schwarz und Fahl die Symbole Eroberung/Sieg, Krieg, Hungersnot und Tod zu.",
      "exp": "Die berühmte Vision der Offenbarung (und Albrecht Dürers Holzschnitt von 1498) ordnet den vier Farben Weiß, Feuerrot, Schwarz und Fahl die Symbole Eroberung/Sieg, Krieg, Hungersnot und Tod zu."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher US-amerikanische Schriftsteller erschuf 1941 mit „Blitz, der schwarze Hengst“ (The Black Stallion) einen der beliebtesten Pferdeabenteuer-Klassiker rund um einen Schiffbruch?",
      "a": [
        "Jack London",
        "Zane Grey",
        "Walter Farley",
        "Mark Twain"
      ],
      "correctIndex": 2,
      "explanation": "Walter Farley schrieb die Abenteuer von Alec Ramsay und dem wilden schwarzen Araberhengst bereits als Jugendlicher; die atmosphärische Verfilmung von 1979 gilt bis heute als visuelles Meisterwerk des Pferdefilms.",
      "exp": "Walter Farley schrieb die Abenteuer von Alec Ramsay und dem wilden schwarzen Araberhengst bereits als Jugendlicher; die atmosphärische Verfilmung von 1979 gilt bis heute als visuelles Meisterwerk des Pferdefilms."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche deutsche Filmtrilogie der 1950er Jahre rund um ein schleswig-holsteinisches Gut machte Shetland- und Islandponys im Nachkriegsdeutschland schlagartig populär?",
      "a": [
        "Die Bärenbrüder-Filme",
        "Die Reiterhof-Dreililien-Filme",
        "Die Trakehner-Hof-Filme",
        "Die Immenhof-Filme"
      ],
      "correctIndex": 3,
      "explanation": "„Die Mädels vom Immenhof“ (1955) mit Dick, Dalli und Oma Jantzen wurde auf Gut Rothensande in der Holsteinischen Schweiz gedreht und löste in Deutschland einen regelrechten Ponyhof-Boom aus.",
      "exp": "„Die Mädels vom Immenhof“ (1955) mit Dick, Dalli und Oma Jantzen wurde auf Gut Rothensande in der Holsteinischen Schweiz gedreht und löste in Deutschland einen regelrechten Ponyhof-Boom aus."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie heißt das sprechende Palomino-Pferd aus der Kult-Sitcom der 1960er Jahre, das ausschließlich mit seinem verdutzten Besitzer Wilbur Post redet?",
      "a": [
        "Mr. Ed",
        "Trigger",
        "BoJack",
        "Champion"
      ],
      "correctIndex": 0,
      "explanation": "Der American-Saddlebred-Wallach Bamboo Harvester spielte Mr. Ed über 143 Folgen hinweg; damit er im richtigen Moment die Lippen bewegte, nutzte Trainer Les Hilton ein feines Nylonschnürchen statt des oft erzählten Erdnussbutter-Mythos.",
      "exp": "Der American-Saddlebred-Wallach Bamboo Harvester spielte Mr. Ed über 143 Folgen hinweg; damit er im richtigen Moment die Lippen bewegte, nutzte Trainer Les Hilton ein feines Nylonschnürchen statt des oft erzählten Erdnussbutter-Mythos."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher pflichtbewusste weiße Palasthengst der königlichen Garde entwickelt sich im Disney-Film „Rapunzel – Neu verföhnt“ vom strengen Verfolger zum treuen Freund von Flynn Rider?",
      "a": [
        "Philippe",
        "Maximus",
        "Khan",
        "Samson"
      ],
      "correctIndex": 1,
      "explanation": "Maximus kombiniert die Beharrlichkeit eines Spürhunds mit fechtendem Hufeinsatz und Apfel-Schwäche – unter Animationsfans gilt er als einer der ausdrucksstärksten Pferdecharaktere der Filmgeschichte.",
      "exp": "Maximus kombiniert die Beharrlichkeit eines Spürhunds mit fechtendem Hufeinsatz und Apfel-Schwäche – unter Animationsfans gilt er als einer der ausdrucksstärksten Pferdecharaktere der Filmgeschichte."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher historische Langstrecken-Postdienst ritt 1860 bis 1861 mit schnellen Staffelwechseln in rund zehn Tagen quer durch Nordamerika von Missouri bis Kalifornien?",
      "a": [
        "Wells Fargo Express",
        "Santa Fe Kurier",
        "Pony Express",
        "Overland Mail"
      ],
      "correctIndex": 2,
      "explanation": "Alle 15 bis 25 Kilometer wechselten die leichten Reiter auf ein frisches Pferd, um Briefe über fast 3.100 Kilometer zu befördern – schon nach 18 Monaten machte die Fertigstellung der transkontinentalen Telegrafenleitung den Pony Express überflüssig.",
      "exp": "Alle 15 bis 25 Kilometer wechselten die leichten Reiter auf ein frisches Pferd, um Briefe über fast 3.100 Kilometer zu befördern – schon nach 18 Monaten machte die Fertigstellung der transkontinentalen Telegrafenleitung den Pony Express überflüssig."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche spanische Kulturinstitution in Jerez de la Frontera wurde 1973 von Álvaro Domecq Romero gegründet und gilt als andalusisches Pendant zur Wiener Hofreitschule?",
      "a": [
        "Königlich-Kastilische Reitschule",
        "Akademische Reitschule von Sevilla",
        "Spanische Hofreitschule von Córdoba",
        "Königlich-Andalusische Reitschule"
      ],
      "correctIndex": 3,
      "explanation": "Die „Real Escuela Andaluza del Arte Ecuestre“ präsentiert mit der weltberühmten Show „Wie die andalusischen Pferde tanzen“ klassische Dressur, Doma Vaquera und historische Gespanne auf Pura-Raza-Española-Hengsten.",
      "exp": "Die „Real Escuela Andaluza del Arte Ecuestre“ präsentiert mit der weltberühmten Show „Wie die andalusischen Pferde tanzen“ klassische Dressur, Doma Vaquera und historische Gespanne auf Pura-Raza-Española-Hengsten."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher außergewöhnliche, feinfühlige Westfalen-Wallach gewann mit Nicole Uphoff bei Olympia 1988 in Seoul und 1992 in Barcelona insgesamt vier olympische Goldmedaillen in der Dressur?",
      "a": [
        "Rembrandt",
        "Ahlerich",
        "Granat",
        "Bonfire"
      ],
      "correctIndex": 0,
      "explanation": "Rembrandt galt als extrem schreckhaftes, sensibles Pferd, das unter Nicole Uphoffs geduldiger, leichter Hand zur schwebenden Dressur-Ikone aufblühte und die moderne, leichtfüßige Dressurästhetik prägte.",
      "exp": "Rembrandt galt als extrem schreckhaftes, sensibles Pferd, das unter Nicole Uphoffs geduldiger, leichter Hand zur schwebenden Dressur-Ikone aufblühte und die moderne, leichtfüßige Dressurästhetik prägte."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher legendäre Dressurwallach holte unter Dr. Reiner Klimke bei den Olympischen Spielen 1984 in Los Angeles Einzel- und Mannschaftsgold und machte die „deutsche Reitlehre“ weltweit berühmt?",
      "a": [
        "Corlandus",
        "Ahlerich",
        "Matador",
        "Marzog"
      ],
      "correctIndex": 1,
      "explanation": "Reiner Klimke bildete den talentierten, anfangs nicht einfachen Westfalen Ahlerich über viele Jahre systematisch selbst aus – das Paar wurde zum zeitlosen Vorbild für Harmonie, Geduld und feine Hilfengebung.",
      "exp": "Reiner Klimke bildete den talentierten, anfangs nicht einfachen Westfalen Ahlerich über viele Jahre systematisch selbst aus – das Paar wurde zum zeitlosen Vorbild für Harmonie, Geduld und feine Hilfengebung."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher nur 1,58 Meter kleine französische Traber-Vollblut-Mix-Wallach sorgte unter Pierre Durand 1988 in Seoul mit olympischem Einzelgold im Springen gegen weit größere Warmblüter für eine Sensation?",
      "a": [
        "Milton",
        "Gem Twist",
        "Jappeloup",
        "For Pleasure"
      ],
      "correctIndex": 2,
      "explanation": "Jappeloup de Luze hatte vier Jahre zuvor in Los Angeles noch seinen Reiter vor dem Sprung abgeworfen – die dramatische Comeback-Geschichte vom winzigen Außenseiter zum Olympiasieger wurde 2013 in Frankreich erfolgreich verfilmt.",
      "exp": "Jappeloup de Luze hatte vier Jahre zuvor in Los Angeles noch seinen Reiter vor dem Sprung abgeworfen – die dramatische Comeback-Geschichte vom winzigen Außenseiter zum Olympiasieger wurde 2013 in Frankreich erfolgreich verfilmt."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche gewaltige, 1,78 Meter große belgische Warmblut-Legende sprang mit dem kanadischen „Captain Canada“ Ian Millar zweimal zum Weltcup-Sieg und war bei drei Olympischen Spielen dabei?",
      "a": [
        "Baloubet du Rouet",
        "Hickstead",
        "Calvaro",
        "Big Ben"
      ],
      "correctIndex": 3,
      "explanation": "Big Ben überlebte nicht nur zwei schwere Kolik-Operationen, sondern sogar einen schweren Autobahnunfall seines Pferdetransporters – er kehrte jedes Mal in den Spitzensport zurück und erhielt sogar eine eigene kanadische Briefmarke.",
      "exp": "Big Ben überlebte nicht nur zwei schwere Kolik-Operationen, sondern sogar einen schweren Autobahnunfall seines Pferdetransporters – er kehrte jedes Mal in den Spitzensport zurück und erhielt sogar eine eigene kanadische Briefmarke."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß der nach einer Sonnenfinsternis von 1764 benannte, ungeschlagene britische Rennhengst, auf den heute ein Großteil aller Englischen Vollblüter zurückgeht?",
      "a": [
        "Eclipse",
        "Herod",
        "Matchem",
        "Highflyer"
      ],
      "correctIndex": 0,
      "explanation": "Benannt nach der Sonnenfinsternis seines Geburtsjahres 1764, blieb Eclipse in allen 18 Rennen ungeschlagen und siegte so überlegen, dass der berühmte Spruch „Eclipse first, the rest nowhere“ entstand.",
      "exp": "Benannt nach der Sonnenfinsternis seines Geburtsjahres 1764, blieb Eclipse in allen 18 Rennen ungeschlagen und siegte so überlegen, dass der berühmte Spruch „Eclipse first, the rest nowhere“ entstand."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher antike griechische Feldherr und Philosoph verfasste um 360 vor Christus mit „Peri Hippikes“ (Über die Reitkunst) das älteste vollständig erhaltene Lehrbuch über faires, gewaltfreies Pferdetraining?",
      "a": [
        "Aristoteles",
        "Xenophon",
        "Platon",
        "Herodot"
      ],
      "correctIndex": 1,
      "explanation": "Xenophons Grundsatz „Was mit Zwang geschieht, ist niemals schön“ gilt nach fast 2.400 Jahren noch genauso in der modernen Pferdeausbildung wie damals im antiken Griechenland.",
      "exp": "Xenophons Grundsatz „Was mit Zwang geschieht, ist niemals schön“ gilt nach fast 2.400 Jahren noch genauso in der modernen Pferdeausbildung wie damals im antiken Griechenland."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche faszinierende Entdeckung machten Biologen rund um die 1994 entdeckte südfranzösische Chauvet-Höhle und die Höhle von Lascaux zur frühen Mensch-Pferd-Beziehung?",
      "a": [
        "Erste eiserne Hufeisen aus der Steinzeit",
        "Komplette Ledersättel aus dem Eiszeitalter",
        "Über 30.000 Jahre alte Wildpferd-Malereien",
        "Erste schriftliche Zuchtbücher auf Knochen"
      ],
      "correctIndex": 2,
      "explanation": "Kein anderes Tier wurde in der altsteinzeitlichen Höhlenkunst Europas so häufig und naturgetreu gemalt wie das Wildpferd – Jahrtausende bevor der Mensch es erstmals ritt oder einspannte.",
      "exp": "Kein anderes Tier wurde in der altsteinzeitlichen Höhlenkunst Europas so häufig und naturgetreu gemalt wie das Wildpferd – Jahrtausende bevor der Mensch es erstmals ritt oder einspannte."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher englische Maler des 18. Jahrhunderts gilt mit Meisterwerken wie dem lebensgroßen Porträt des steigenden Hengstes „Whistlejacket“ als bedeutendster Pferdemaler der Kunstgeschichte?",
      "a": [
        "William Turner",
        "John Constable",
        "Thomas Gainsborough",
        "George Stubbs"
      ],
      "correctIndex": 3,
      "explanation": "George Stubbs sezierte jahrelang selbst Pferde, um 1766 sein bahnbrechendes Werk „The Anatomy of the Horse“ zu stechen – seine anatomische Präzision veränderte die gesamte Tiermalerei.",
      "exp": "George Stubbs sezierte jahrelang selbst Pferde, um 1766 sein bahnbrechendes Werk „The Anatomy of the Horse“ zu stechen – seine anatomische Präzision veränderte die gesamte Tiermalerei."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche historische Wette löste der Fotograf Eadweard Muybridge 1878 in Kalifornien mithilfe einer Reihe blitzschnell ausgelöster Kameras an einer Rennbahn?",
      "a": [
        "Ob alle vier Hufe im Galopp kurz abheben",
        "Wie schnell ein Traber maximal rennen kann",
        "Ob Pferde im Sprung beide Augen schließen",
        "Welches Bein beim Start zuerst abdrückt"
      ],
      "correctIndex": 0,
      "explanation": "Muybridges berühmte Fotoserie der Stute „Sallie Gardner“ bewies erstmals, dass Pferde im Galopp eine echte Schwebephase mit unter dem Bauch gesammelten Beinen haben – nicht ausgestreckt wie auf alten Gemälden – und legte den Grundstein für den Kinofilm.",
      "exp": "Muybridges berühmte Fotoserie der Stute „Sallie Gardner“ bewies erstmals, dass Pferde im Galopp eine echte Schwebephase mit unter dem Bauch gesammelten Beinen haben – nicht ausgestreckt wie auf alten Gemälden – und legte den Grundstein für den Kinofilm."
    },
    {
      "cat": "pferde_legenden",
      "q": "Auf welche antike Maßeinheit aus der Zeit der Dampfmaschine geht die heute noch im Alltag gebräuchliche Leistungsangabe „Pferdestärke“ (PS) zurück?",
      "a": [
        "Auf die Sprintleistung eines Rennpferdes",
        "Auf James Watts Vergleich mit Grubenpferden",
        "Auf die Tragkraft eines mittelalterlichen Ritters",
        "Auf Napoleons Artillerie-Zugvorschriften"
      ],
      "correctIndex": 1,
      "explanation": "Um Bergwerksbesitzern seine Dampfmaschinen verständlich zu verkaufen, berechnete James Watt um 1783 die Dauerzugleistung eines Arbeitspferdes am Göpel – heute entspricht 1 PS etwa 0,7355 Kilowatt, während ein Pferd kurzzeitig weit über 10 PS Spitzenleistung erreicht.",
      "exp": "Um Bergwerksbesitzern seine Dampfmaschinen verständlich zu verkaufen, berechnete James Watt um 1783 die Dauerzugleistung eines Arbeitspferdes am Göpel – heute entspricht 1 PS etwa 0,7355 Kilowatt, während ein Pferd kurzzeitig weit über 10 PS Spitzenleistung erreicht."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche bekannte Pferde-Jugendzeitschrift begleitet im deutschsprachigen Raum seit 1986 Generationen von Pferdefans mit Comics rund um den Reiterhof Rosenborg und Miss Dixie?",
      "a": [
        "Lissy",
        "Conny",
        "Wendy",
        "Bibi"
      ],
      "correctIndex": 2,
      "explanation": "Wendy Thorsteeg und ihre Stute Miss Dixie (später auch Penny) wurden in den 1990er Jahren zusätzlich als erfolgreiche Fernsehserie und später als Kinofilme umgesetzt.",
      "exp": "Wendy Thorsteeg und ihre Stute Miss Dixie (später auch Penny) wurden in den 1990er Jahren zusätzlich als erfolgreiche Fernsehserie und später als Kinofilme umgesetzt."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher Abenteuerfilm von 2004 mit Viggo Mortensen erzählt – stark romantisiert – die Geschichte des Cowboys Frank T. Hopkins und seines gescheckten Mustangs bei einem Wüstenrennen in Arabien?",
      "a": [
        "Secretariat",
        "Dreamer",
        "Flicka",
        "Hidalgo"
      ],
      "correctIndex": 3,
      "explanation": "Obwohl das historische „Ocean of Fire“-Rennen nach Recherchen von Historikern wohl eher Hopkins’ Seemannsgarn entsprang, begeisterte der Film ein Millionenpublikum – Viggo Mortensen kaufte seinen Filmpartner-Mustang „TJ“ nach Drehschluss sogar privat.",
      "exp": "Obwohl das historische „Ocean of Fire“-Rennen nach Recherchen von Historikern wohl eher Hopkins’ Seemannsgarn entsprang, begeisterte der Film ein Millionenpublikum – Viggo Mortensen kaufte seinen Filmpartner-Mustang „TJ“ nach Drehschluss sogar privat."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welches historische Phänomen machte das Pferd in Amerika zu einer „Rückkehrer-Tierart“, als spanische Entdecker es im 16. Jahrhundert auf den Kontinent brachten?",
      "a": [
        "Urpferde entstanden dort, starben aber aus",
        "Pferde schwammen einst über den Atlantik",
        "Wikinger hatten schon Millionen Pferde gebracht",
        "Es lebten dort zuvor nur kleine Shetlandponys"
      ],
      "correctIndex": 0,
      "explanation": "Die gesamte Evolution der Pferde fand über 50 Millionen Jahre lang fast ausschließlich in Nordamerika statt, bevor sie dort am Ende der letzten Eiszeit vor rund 10.000 Jahren ausstarben – die Spanier brachten sie sozusagen zurück in ihre Urheimat.",
      "exp": "Die gesamte Evolution der Pferde fand über 50 Millionen Jahre lang fast ausschließlich in Nordamerika statt, bevor sie dort am Ende der letzten Eiszeit vor rund 10.000 Jahren ausstarben – die Spanier brachten sie sozusagen zurück in ihre Urheimat."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher außergewöhnliche, nur 1,62 Meter große Wallach gewann mit Michael Jung in der Vielseitigkeit olympisches Einzelgold in London 2012 und Rio 2016 sowie Welt- und Europameistertitel?",
      "a": [
        "Marius Voigt-Logistik",
        "La Biosthetique Sam",
        "fischerRocana FST",
        "fischerChipmunk FRH"
      ],
      "correctIndex": 1,
      "explanation": "Der kompakte Württemberger Wallach „Sam“ (La Biosthetique Sam FBW) war das erste Pferd der Geschichte, das gleichzeitig Europa-, Welt- und Olympiatitel im Einzel hielt – ein Monument an Härte, Mut und Partnerschaft.",
      "exp": "Der kompakte Württemberger Wallach „Sam“ (La Biosthetique Sam FBW) war das erste Pferd der Geschichte, das gleichzeitig Europa-, Welt- und Olympiatitel im Einzel hielt – ein Monument an Härte, Mut und Partnerschaft."
    },
    {
      "cat": "pferde_legenden",
      "q": "Wie hieß der legendäre Dressur-Wallach, mit dem die Niederländerin Anky van Grunsven sowohl 2004 in Athen als auch 2008 in Hongkong olympisches Einzelgold in der Kür gewann?",
      "a": [
        "Bonfire",
        "Matine",
        "Salinero",
        "Uthopia"
      ],
      "correctIndex": 2,
      "explanation": "Zusammen mit ihrem früheren Goldpferd Bonfire (Sydney 2000) schaffte Anky van Grunsven mit dem Hannoveraner Salinero einen einmaligen Hattrick von drei olympischen Einzel-Goldmedaillen in Serie.",
      "exp": "Zusammen mit ihrem früheren Goldpferd Bonfire (Sydney 2000) schaffte Anky van Grunsven mit dem Hannoveraner Salinero einen einmaligen Hattrick von drei olympischen Einzel-Goldmedaillen in Serie."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher berühmte amerikanische Zeichentrick-Sitcom-Antiheld der 2010er Jahre ist ein zynischer, ehemals gefeierter Hollywood-Schauspieler in Gestalt eines braunen Pferdes?",
      "a": [
        "Quick Draw McGraw",
        "Cowboy Bullseye",
        "Conquistador Altivo",
        "BoJack Horseman"
      ],
      "correctIndex": 3,
      "explanation": "Die preisgekrönte Serie „BoJack Horseman“ (2014–2020) verbindet schrägen Tier-Wortwitz mit einer tiefgründigen Satire auf Ruhm, Einsamkeit und zweite Chancen in „Hollywoo“.",
      "exp": "Die preisgekrönte Serie „BoJack Horseman“ (2014–2020) verbindet schrägen Tier-Wortwitz mit einer tiefgründigen Satire auf Ruhm, Einsamkeit und zweite Chancen in „Hollywoo“."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welche beiden unsterblichen, sogar sprechenden Pferde zogen in Homers Ilias den Streitwagen des griechischen Helden Achilleus vor Troja?",
      "a": [
        "Xanthos und Balios",
        "Phobos und Deimos",
        "Kastor und Polydeukes",
        "Hugin und Munin"
      ],
      "correctIndex": 0,
      "explanation": "Im 19. Gesang der Ilias verleiht die Göttin Hera dem Pferd Xanthos kurzzeitig eine menschliche Stimme, mit der es Achilleus treu, aber traurig seinen bevorstehenden Tod im Kampf prophezeit.",
      "exp": "Im 19. Gesang der Ilias verleiht die Göttin Hera dem Pferd Xanthos kurzzeitig eine menschliche Stimme, mit der es Achilleus treu, aber traurig seinen bevorstehenden Tod im Kampf prophezeit."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welcher historische europäische Postdienst des Adelsgeschlechts Thurn und Taxis schuf ab dem späten 15. Jahrhundert das erste dauerhafte überregionale Netz aus Pferdewechsel-Stationen?",
      "a": [
        "Die Königlich-Preußische Feldpost",
        "Die Kaiserliche Reichspost",
        "Die Hanseatische Kuriergilde",
        "Der Wiener Kurierbund"
      ],
      "correctIndex": 1,
      "explanation": "Durch feste Relaisstationen alle paar Meilen konnten reitende Kuriere und später Postkutschen Nachrichten in wenigen Tagen von Brüssel über Innsbruck bis nach Rom und Wien befördern – eine Informationsrevolution der frühen Neuzeit.",
      "exp": "Durch feste Relaisstationen alle paar Meilen konnten reitende Kuriere und später Postkutschen Nachrichten in wenigen Tagen von Brüssel über Innsbruck bis nach Rom und Wien befördern – eine Informationsrevolution der frühen Neuzeit."
    },
    {
      "cat": "pferde_legenden",
      "q": "Welches prachtvolle Gespann aus vier nebeneinander gehenden Pferden krönt seit 1793 als Bronzeskulptur von Johann Gottfried Schadow das Brandenburger Tor in Berlin?",
      "a": [
        "Die Biga",
        "Die Troika",
        "Die Quadriga",
        "Das Tandem"
      ],
      "correctIndex": 2,
      "explanation": "Die Quadriga mit der Siegesgöttin Viktoria wurde 1806 von Napoleon sogar als Kriegsbeute nach Paris verschleppt und kehrte erst 1814 feierlich auf das Brandenburger Tor zurück.",
      "exp": "Die Quadriga mit der Siegesgöttin Viktoria wurde 1806 von Napoleon sogar als Kriegsbeute nach Paris verschleppt und kehrte erst 1814 feierlich auf das Brandenburger Tor zurück."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('pferde_legenden', DATA);
  }
})();
