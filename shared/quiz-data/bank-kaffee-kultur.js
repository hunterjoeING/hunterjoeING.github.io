// Unified quiz bank for "kaffee_kultur" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "kaffee_kultur",
      "q": "Welche Rolle spielt der Ziegenhirte Kaldi in der bekanntesten äthiopischen Gründungslegende des Kaffees?",
      "a": [
        "Er beobachtete seine Ziegen beim Fressen roter Beeren und bemerkte ihre ungewöhnliche Munterkeit",
        "Er tauschte auf einem Karawanenmarkt in Harar geröstete Bohnen gegen Salz und Gewürze ein",
        "Er brachte als erster äthiopischer Händler eine Schiffsladung Kaffee über das Rote Meer nach Aden",
        "Er erfand im Hochland von Kaffa das traditionelle Tongefäß für die äthiopische Kaffeezeremonie"
      ],
      "correctIndex": 0,
      "explanation": "Laut der populären Legende aus dem 17. Jahrhundert probierte Kaldi die roten Kaffeekirschen selbst und brachte sie anschließend in ein nahegelegenes Kloster.",
      "exp": "Laut der populären Legende aus dem 17. Jahrhundert probierte Kaldi die roten Kaffeekirschen selbst und brachte sie anschließend in ein nahegelegenes Kloster."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Zu welchem Zweck nutzten Sufi-Mystiker im Jemen des 15. Jahrhunderts den Aufguss aus gerösteten Kaffeebohnen?",
      "a": [
        "Als festliches Hochzeitsgetränk für wohlhabende Kaufmannsfamilien in Sanaa",
        "Um während langer nächtlicher Gebete und Andachten wach und konzentriert zu bleiben",
        "Als offizielles Zahlungsmittel beim Handel mit Gewürzschiffen aus Indien und Persien",
        "Als kühlendes Erfrischungsgetränk für Reisende auf dem Weg durch die Arabische Wüste"
      ],
      "correctIndex": 1,
      "explanation": "Historisch gesichert ist die frühe Nutzung von Kaffee in jemenitischen Sufi-Klöstern im 15. Jahrhundert, wo das Getränk nächtliche Dhikr-Übungen begleitete.",
      "exp": "Historisch gesichert ist die frühe Nutzung von Kaffee in jemenitischen Sufi-Klöstern im 15. Jahrhundert, wo das Getränk nächtliche Dhikr-Übungen begleitete."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welcher historische Hafen am Roten Meer gab dem Begriff „Mokka“ seinen weltbekannten Namen?",
      "a": [
        "Der Gewürzhafen von Maskat an der Küste des Sultanats Oman",
        "Die alte Handelsstadt Dschidda am Tor zur Arabischen Halbinsel",
        "Die jemenitische Hafenstadt al-Mucha als früher Hauptumschlagplatz",
        "Der osmanische Flottenhafen von Suez am nördlichen Roten Meer"
      ],
      "correctIndex": 2,
      "explanation": "Vom 15. bis 17. Jahrhundert war der jemenitische Hafen al-Mucha (Mocha) das weltweit wichtigste Exportzentrum für Kaffee, bevor der Anbau global verbreitet wurde.",
      "exp": "Vom 15. bis 17. Jahrhundert war der jemenitische Hafen al-Mucha (Mocha) das weltweit wichtigste Exportzentrum für Kaffee, bevor der Anbau global verbreitet wurde."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie gelangten laut einer berühmten Überlieferung im 17. Jahrhundert die ersten keimfähigen Kaffeebohnen nach Indien?",
      "a": [
        "Durch einen portugiesischen Kapitän als Gastgeschenk für den Großmogul in Delhi",
        "Durch niederländische Händler, die sie in versiegelten Teekisten nach Goa schickten",
        "Durch persische Diplomaten auf dem Landweg über das Gebiet des heutigen Pakistan",
        "Durch den Sufi-Pilger Baba Budan, der sieben rohe Bohnen im Bart versteckt schmuggelte"
      ],
      "correctIndex": 3,
      "explanation": "Der Jemen hütete sein Kaffeemonopol streng und exportierte nur erhitzte Bohnen; Baba Budan soll sieben rohe Samen aus Mokka nach Chikmagalur in Südindien geschmuggelt haben.",
      "exp": "Der Jemen hütete sein Kaffeemonopol streng und exportierte nur erhitzte Bohnen; Baba Budan soll sieben rohe Samen aus Mokka nach Chikmagalur in Südindien geschmuggelt haben."
    },
    {
      "cat": "kaffee_kultur",
      "q": "In welcher Metropole eröffneten um 1554/1555 die Händler Hakam und Schams das erste dokumentierte Kaffeehaus Europas?",
      "a": [
        "In Konstantinopel im historischen Handelsviertel Tahtakale",
        "In Venedig unmittelbar neben der Rialtobrücke am Canal Grande",
        "In Wien nahe dem Stephansdom unter kaiserlichem Schutzbrief",
        "In Marseille am Alten Hafen für Seeleute aus der Levante"
      ],
      "correctIndex": 0,
      "explanation": "Die beiden syrischen Kaufleute Hakam aus Aleppo und Schams aus Damaskus gründeten im osmanischen Konstantinopel die ersten Kahvehanes, die rasch zu beliebten Treffpunkten wurden.",
      "exp": "Die beiden syrischen Kaufleute Hakam aus Aleppo und Schams aus Damaskus gründeten im osmanischen Konstantinopel die ersten Kahvehanes, die rasch zu beliebten Treffpunkten wurden."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche internationale Auszeichnung erhielt die türkische Kaffeekultur und -tradition im Jahr 2013?",
      "a": [
        "Den Europäischen Kulturpreis für historisches Kunsthandwerk",
        "Die Aufnahme in die UNESCO-Liste des immateriellen Kulturerbes",
        "Das geschützte geografische Gütesiegel der Welthandelsorganisation",
        "Den Ehrentitel als ältestes eingetragenes Nationalgetränk der Welt"
      ],
      "correctIndex": 1,
      "explanation": "Die UNESCO würdigte 2013 die türkische Kaffeekultur als Symbol für Gastfreundschaft, Geselligkeit und jahrhundertealte Zubereitungs- und Serviertraditionen.",
      "exp": "Die UNESCO würdigte 2013 die türkische Kaffeekultur als Symbol für Gastfreundschaft, Geselligkeit und jahrhundertealte Zubereitungs- und Serviertraditionen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche berühmte Anekdote verbindet Papst Clemens VIII. um das Jahr 1600 mit der Geschichte des Kaffees?",
      "a": [
        "Er ließ im Vatikan die erste päpstliche Kaffeerösterei für Pilger errichten",
        "Er verbot den Kaffeegenuss während der Fastenzeit im gesamten Kirchenstaat",
        "Er kostete das Getränk und soll es scherzhaft für Christen getauft haben",
        "Er verschenkte den ersten Kaffeesack als Friedenszeichen an den Dogen von Venedig"
      ],
      "correctIndex": 2,
      "explanation": "Als Berater Kaffee als „Trank des Satans“ verbieten lassen wollten, soll Clemens VIII. ihn probiert und gesagt haben, er sei zu köstlich, um ihn allein den Ungläubigen zu überlassen.",
      "exp": "Als Berater Kaffee als „Trank des Satans“ verbieten lassen wollten, soll Clemens VIII. ihn probiert und gesagt haben, er sei zu köstlich, um ihn allein den Ungläubigen zu überlassen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welcher französische Marineoffizier brachte in den 1720er-Jahren unter großen Entbehrungen einen Kaffeesetzling nach Martinique?",
      "a": [
        "Jean-Baptiste Colbert als Beauftragter der französischen Ostindienkompanie",
        "Louis Antoine de Bougainville während seiner historischen Weltumsegelung",
        "François-Marie Arouet im Auftrag der Pariser Akademie der Wissenschaften",
        "Gabriel de Clieu, der unterwegs seine eigene Wasserration mit der Pflanze teilte"
      ],
      "correctIndex": 3,
      "explanation": "Gabriel de Clieu stahl laut Überlieferung einen Ableger aus dem Jardin des Plantes in Paris und rettete ihn über den Atlantik, womit der Kaffeeanbau in der Karibik begann.",
      "exp": "Gabriel de Clieu stahl laut Überlieferung einen Ableger aus dem Jardin des Plantes in Paris und rettete ihn über den Atlantik, womit der Kaffeeanbau in der Karibik begann."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Über welchen Sprachweg gelangte das Wort „Kaffee“ historisch in die europäischen Sprachen?",
      "a": [
        "Vom arabischen „qahwa“ über das türkische „kahve“ und das italienische „caffè“",
        "Vom lateinischen „calefacere“ über das altfranzösische „caufé“ ins Deutsche",
        "Vom persischen „chah“ über das russische „kofe“ in die mitteleuropäischen Sprachen",
        "Vom altgriechischen „kaphos“ über das venezianische „cafo“ nach Mitteleuropa"
      ],
      "correctIndex": 0,
      "explanation": "Ursprünglich bezeichnete das arabische Wort „qahwa“ eine Art Wein oder dunkles Getränk, ging später auf Kaffee über und wanderte über das Osmanische Reich nach Europa.",
      "exp": "Ursprünglich bezeichnete das arabische Wort „qahwa“ eine Art Wein oder dunkles Getränk, ging später auf Kaffee über und wanderte über das Osmanische Reich nach Europa."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Warum ließ der osmanische Sultan Murad IV. im 17. Jahrhundert die Kaffeehäuser in seinem Reich streng verbieten?",
      "a": [
        "Weil er die heimischen Teeplantagen am Schwarzen Meer vor Konkurrenz schützen wollte",
        "Weil er die Kaffeehäuser als Brutstätten politischer Kritik und möglicher Aufstände fürchtete",
        "Weil die hohen Kaffeeimporte aus Südamerika die osmanische Staatskasse ruinierten",
        "Weil die offenen Feuerstellen in den Lokalen wiederholt große Stadtbrände ausgelöst hatten"
      ],
      "correctIndex": 1,
      "explanation": "Murad IV. misstraute den freien Diskussionen in den Kahvehanes und ließ Zuwiderhandlungen zeitweise sogar mit dem Tod bestrafen, ohne den Siegeszug des Kaffees stoppen zu können.",
      "exp": "Murad IV. misstraute den freien Diskussionen in den Kahvehanes und ließ Zuwiderhandlungen zeitweise sogar mit dem Tod bestrafen, ohne den Siegeszug des Kaffees stoppen zu können."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche besondere Anerkennung erhielt die Wiener Kaffeehauskultur im Jahr 2011 in Österreich?",
      "a": [
        "Die Ernennung zum offiziellen kulinarischen Weltwunder durch den Europarat",
        "Den Status als geschützte Ursprungsbezeichnung der Europäischen Kommission",
        "Die Aufnahme in das nationale Verzeichnis des immateriellen UNESCO-Kulturerbes",
        "Die Auszeichnung als weltweit älteste ununterbrochene Gastronomieform"
      ],
      "correctIndex": 2,
      "explanation": "Die österreichische UNESCO-Kommission nahm die Wiener Kaffeehauskultur 2011 auf und hob dabei das gemütliche Verweilen, Zeitungslesen und die besondere Atmosphäre hervor.",
      "exp": "Die österreichische UNESCO-Kommission nahm die Wiener Kaffeehauskultur 2011 auf und hob dabei das gemütliche Verweilen, Zeitungslesen und die besondere Atmosphäre hervor."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wer erhielt 1685 historisch belegt das erste kaiserliche Privileg zum öffentlichen Ausschank von Kaffee in Wien?",
      "a": [
        "Der venezianische Kaufmann Marco Polo nach seiner Rückkehr aus dem Orient",
        "Der österreichische Hofkonditor Franz Sacher im Herzen der Wiener Altstadt",
        "Der polnische Kundschafter Georg Franz Kolschitzky direkt nach dem Jahr 1683",
        "Der armenische Handelsmann Johannes Diodato am heutigen Haarmarkt in Wien"
      ],
      "correctIndex": 3,
      "explanation": "Während die Legende meist Georg Franz Kolschitzky nennt, zeigen Wiener Archivakten, dass der Armenier Johannes Diodato bereits 1685 das erste Ausschankprivileg erhielt.",
      "exp": "Während die Legende meist Georg Franz Kolschitzky nennt, zeigen Wiener Archivakten, dass der Armenier Johannes Diodato bereits 1685 das erste Ausschankprivileg erhielt."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches im Jahr 1720 auf dem Markusplatz eröffnete Lokal gilt als das älteste noch betriebene Kaffeehaus Italiens?",
      "a": [
        "Das Caffè Florian unter den Arkaden der Neuen Prokuratien in Venedig",
        "Das Antico Caffè Greco unweit der Spanischen Treppe im Zentrum Roms",
        "Das Caffè Pedrocchi im historischen Universitätsviertel von Padua",
        "Das Gran Caffè Gambrinus an der Piazza del Plebiscito in Neapel"
      ],
      "correctIndex": 0,
      "explanation": "Floriano Francesconi eröffnete das Lokal 1720 ursprünglich unter dem Namen „Alla Venezia Trionfante“; unter den Gästen waren später Casanova, Goethe und Lord Byron.",
      "exp": "Floriano Francesconi eröffnete das Lokal 1720 ursprünglich unter dem Namen „Alla Venezia Trionfante“; unter den Gästen waren später Casanova, Goethe und Lord Byron."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wofür wurde das 1686 in Paris eröffnete Café Procope in der europäischen Geistesgeschichte berühmt?",
      "a": [
        "Als erster Ort, an dem Kaffee ausschließlich an adlige Damen ausgeschenkt wurde",
        "Als Treffpunkt von Aufklärern wie Voltaire, Rousseau und Denis Diderot",
        "Als Gründungsort der ersten französischen Kaffeebörse für Kolonialwaren",
        "Als Schauplatz der ersten öffentlichen Espresso-Vorführung zur Weltausstellung"
      ],
      "correctIndex": 1,
      "explanation": "Der Sizilianer Francesco Procopio dei Coltelli gründete das Café Procope im Quartier Saint-Germain; dort entstanden Ideen zur Encyclopédie und Debatten der Französischen Revolution.",
      "exp": "Der Sizilianer Francesco Procopio dei Coltelli gründete das Café Procope im Quartier Saint-Germain; dort entstanden Ideen zur Encyclopédie und Debatten der Französischen Revolution."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Warum erhielten die Londoner Kaffeehäuser des 17. Jahrhunderts den Spitznamen „Penny Universities“?",
      "a": [
        "Weil Studenten dort gegen einen Penny ihre Abschlussarbeiten drucken lassen konnten",
        "Weil jeder Gast mit einem Penny eine halbe Stunde Nachhilfe in Latein erhielt",
        "Weil man für den Eintrittspreis von einem Penny Kaffee, Zeitungen und Debatten bekam",
        "Weil die Universität Oxford dort ihre öffentlichen Prüfungen abhalten ließ"
      ],
      "correctIndex": 2,
      "explanation": "Für einen Penny gab es im Londoner Kaffeehaus nicht nur eine Tasse Kaffee, sondern Zugang zu aktuellen Gazetten, gelehrten Vorträgen und politischen Diskussionen.",
      "exp": "Für einen Penny gab es im Londoner Kaffeehaus nicht nur eine Tasse Kaffee, sondern Zugang zu aktuellen Gazetten, gelehrten Vorträgen und politischen Diskussionen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches weltberühmte Finanz- und Versicherungsunternehmen entstand im späten 17. Jahrhundert in einem Londoner Kaffeehaus?",
      "a": [
        "Die Bank of England als zentrale Notenbank der britischen Krone",
        "Das Auktionshaus Sotheby’s für seltene Bücher und Gemälde",
        "Die Britische Ostindien-Kompanie für den Überseehandel mit Asien",
        "Der internationale Versicherungsmarkt Lloyd’s of London für Seefahrt"
      ],
      "correctIndex": 3,
      "explanation": "In Edward Lloyd’s Coffee House in der Tower Street trafen sich Kapitäne, Reeder und Kaufleute, tauschten Schiffsmeldungen aus und zeichneten Seeversicherungen.",
      "exp": "In Edward Lloyd’s Coffee House in der Tower Street trafen sich Kapitäne, Reeder und Kaufleute, tauschten Schiffsmeldungen aus und zeichneten Seeversicherungen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche bedeutende Londoner Institution nahm ihren Anfang im Jonathan’s Coffee-House in der Change Alley?",
      "a": [
        "Die London Stock Exchange für britischen Wertpapierhandel",
        "Die Royal Society zur Förderung der modernen Naturwissenschaften",
        "Das britische Postministerium mit seinem täglichen Kurierdienst",
        "Die erste Tageszeitung The Times mit eigenen Auslandskorrespondenten"
      ],
      "correctIndex": 0,
      "explanation": "Ab 1698 veröffentlichte John Castaing im Jonathan’s Coffee-House regelmäßig Aktien- und Rohstoffkurse, woraus sich schrittweise die Londoner Börse entwickelte.",
      "exp": "Ab 1698 veröffentlichte John Castaing im Jonathan’s Coffee-House regelmäßig Aktien- und Rohstoffkurse, woraus sich schrittweise die Londoner Börse entwickelte."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Worüber beklagte sich 1674 in London die satirische Flugschrift „The Women’s Petition Against Coffee“?",
      "a": [
        "Über die angeblich ruinösen Preise für importierten Zucker und Sahne",
        "Dass Ehemänner endlos in Kaffeehäusern saßen und angeblich kraftlos wurden",
        "Dass Frauen per Gesetz gezwungen wurden, Kaffeebohnen von Hand zu mahlen",
        "Über den beißenden Rauch der vielen privaten Röstereien in den Wohnvierteln"
      ],
      "correctIndex": 1,
      "explanation": "Die anonym erschienene Satire spottete darüber, dass Männer ihre Familien vernachlässigten und der Kaffee sie austrockne – woraufhin rasch eine ebenso spöttische Antwort der Männer folgte.",
      "exp": "Die anonym erschienene Satire spottete darüber, dass Männer ihre Familien vernachlässigten und der Kaffee sie austrockne – woraufhin rasch eine ebenso spöttische Antwort der Männer folgte."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welcher berühmte Barockkomponist vertonte um 1734 die humorvolle „Kaffeekantate“ (BWV 211)?",
      "a": [
        "Georg Friedrich Händel für den königlichen Hof in London",
        "Antonio Vivaldi als Festmusik für den Karneval in Venedig",
        "Johann Sebastian Bach für Aufführungen in Leipzig",
        "Georg Philipp Telemann für das Hamburger Gänsemarktopernhaus"
      ],
      "correctIndex": 2,
      "explanation": "In Bachs weltlicher Kantate „Schweigt stille, plaudert nicht“ versucht Vater Schlendrian vergeblich, seiner Tochter Liesgen ihre leidenschaftliche Vorliebe für Kaffee abzugewöhnen.",
      "exp": "In Bachs weltlicher Kantate „Schweigt stille, plaudert nicht“ versucht Vater Schlendrian vergeblich, seiner Tochter Liesgen ihre leidenschaftliche Vorliebe für Kaffee abzugewöhnen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Aufgabe hatten die sogenannten „Kaffeeschnüffler“ unter Preußenkönig Friedrich dem Großen?",
      "a": [
        "Sie prüften im Hafen von Stettin die Qualität importierter Bohnen für den Hof",
        "Sie entwickelten im Auftrag der Akademie günstige Ersatzgetränke aus Zichorie",
        "Sie servierten dem König auf Schloss Sanssouci seinen täglichen Morgenkaffee",
        "Sie spürten illegale private Röster auf, um das Staatsmonopol zu sichern"
      ],
      "correctIndex": 3,
      "explanation": "1781 führte Friedrich II. ein staatliches Röstmonopol ein und beschäftigte rund 400 meist kriegsversehrte Soldaten, die durch die Straßen gingen und nach illegalem Röstduft schnüffelten.",
      "exp": "1781 führte Friedrich II. ein staatliches Röstmonopol ein und beschäftigte rund 400 meist kriegsversehrte Soldaten, die durch die Straßen gingen und nach illegalem Röstduft schnüffelten."
    },
    {
      "cat": "kaffee_kultur",
      "q": "In welchem Leipziger Kaffeehaus führte Johann Sebastian Bach mit seinem Collegium Musicum regelmäßig Konzerte auf?",
      "a": [
        "In Zimmermanns Kaffeehaus in der Katharinenstraße",
        "Im berühmten Auerbachs Keller an der Grimmaischen Straße",
        "Im historischen Café Kandler direkt an der Thomaskirche",
        "Im Gasthof Zum Arabischen Coffe Baum am Fleischermarkt"
      ],
      "correctIndex": 0,
      "explanation": "Gottfried Zimmermann stellte seinem musikalischen Publikum in der Katharinenstraße kostenlose Konzerte bereit; im Sommer spielte das Ensemble im zugehörigen Kaffeegarten.",
      "exp": "Gottfried Zimmermann stellte seinem musikalischen Publikum in der Katharinenstraße kostenlose Konzerte bereit; im Sommer spielte das Ensemble im zugehörigen Kaffeegarten."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welcher Stammgast des Wiener Café Central ist dort heute noch als lebensgroße Pappmaché-Figur am Eingang zu sehen?",
      "a": [
        "Der Komponist Johann Strauss Sohn mit seiner berühmten Geige",
        "Der Wiener Kaffeehausliterat Peter Altenberg",
        "Der Architekt Otto Wagner mit den Bauplänen der Ringstraße",
        "Der Philosoph Ludwig Wittgenstein bei einer Partie Schach"
      ],
      "correctIndex": 1,
      "explanation": "Peter Altenberg gab das Café Central sogar als seine Postadresse an und schrieb dort unzählige Prosaskizzen; auch Sigmund Freud, Arthur Schnitzler und Leo Trotzki verkehrten dort.",
      "exp": "Peter Altenberg gab das Café Central sogar als seine Postadresse an und schrieb dort unzählige Prosaskizzen; auch Sigmund Freud, Arthur Schnitzler und Leo Trotzki verkehrten dort."
    },
    {
      "cat": "kaffee_kultur",
      "q": "In welcher deutschen Hansestadt eröffnete im Jahr 1673 das erste dokumentierte Kaffeehaus im deutschsprachigen Raum?",
      "a": [
        "In Lübeck nahe dem Holstentor durch dänische Kaufleute",
        "In Rostock am Neuen Markt durch schwedische Offiziere",
        "In Bremen durch den Arzt Jan Jantz von Huesden",
        "In Hamburg direkt am Jungfernstieg durch englische Händler"
      ],
      "correctIndex": 2,
      "explanation": "Bremen erteilte 1673 die erste Konzession für ein öffentliches Kaffeehaus in Deutschland; Hamburg folgte wenige Jahre später 1677 am Hafen.",
      "exp": "Bremen erteilte 1673 die erste Konzession für ein öffentliches Kaffeehaus in Deutschland; Hamburg folgte wenige Jahre später 1677 am Hafen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welchen weltbekannten Alltagsgegenstand für die Kaffeezubereitung ließ die Dresdnerin Melitta Bentz im Jahr 1908 schützen?",
      "a": [
        "Die erste elektrische Kaffeemühle mit stufenlosem Kegelmahlwerk",
        "Die doppelwandige Isolierkanne aus verspiegeltem Borosilikatglas",
        "Den handbetriebenen Milchaufschäumer aus verzinntem Kupferblech",
        "Den Kaffeefilter mit Löschpapier in einer gelochten Messingdose"
      ],
      "correctIndex": 3,
      "explanation": "Genervt vom bitteren Kaffeesatz in der Tasse durchlöcherte Melitta Bentz eine Messingdose und legte Löschpapier aus dem Schulheft ihres Sohnes hinein – die Geburt des Papierfilters.",
      "exp": "Genervt vom bitteren Kaffeesatz in der Tasse durchlöcherte Melitta Bentz eine Messingdose und legte Löschpapier aus dem Schulheft ihres Sohnes hinein – die Geburt des Papierfilters."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches skurrile „Kaffee-Experiment“ ordnete der schwedische König Gustav III. im 18. Jahrhundert an?",
      "a": [
        "Zwei zum Tode verurteilte Zwillinge tranken täglich Kaffee oder Tee",
        "Alle Hofbeamten mussten einen Monat lang ausschließlich ungesüßten Mokka konsumieren",
        "Die schwedische Marine testete Kaffee als Mittel gegen Skorbut auf hoher See",
        "Kaffeehäuser durften nur noch zwischen Mitternacht und Sonnenaufgang öffnen"
      ],
      "correctIndex": 0,
      "explanation": "Gustav III. hielt Kaffee für giftig und ließ die Brüder unter ärztlicher Aufsicht testen; beide überlebten jedoch sowohl die Ärzte als auch den König selbst.",
      "exp": "Gustav III. hielt Kaffee für giftig und ließ die Brüder unter ärztlicher Aufsicht testen; beide überlebten jedoch sowohl die Ärzte als auch den König selbst."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Woraus besteht klassischerweise eine echte „Wiener Melange“ im traditionellen Kaffeehaus?",
      "a": [
        "Aus doppeltem Espresso, geschmolzener Zartbitterschokolade und Kakaopulver",
        "Aus etwa gleichen Teilen Kaffee und warmer Milch mit einer Haube aus Milchschaum",
        "Aus starkem Mokka, einem Schuss altem Inländer-Rum und gezuckertem Schlagobers",
        "Aus kaltem Filterkaffee, Vanilleeis und einem Hauch frisch geriebener Muskatnuss"
      ],
      "correctIndex": 1,
      "explanation": "Die Wiener Melange ähnelt äußerlich dem Cappuccino, wird aber klassisch mit milderem Kaffee oder verlängertem Espresso und viel samtiger Milch serviert.",
      "exp": "Die Wiener Melange ähnelt äußerlich dem Cappuccino, wird aber klassisch mit milderem Kaffee oder verlängertem Espresso und viel samtiger Milch serviert."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Woher stammt der Name der Wiener Kaffeespezialität „Einspänner“ mit ihrer dicken Schlagobershaube?",
      "a": [
        "Von einem einzelnen Zuckerwürfel, der früher über den Tassenrand gespannt wurde",
        "Von der strengen Regel, ihn stets nur mit einer einzigen Kaffeesorte zuzubereiten",
        "Von Kutschern einspänniger Wagen, deren Kaffee unter Sahne warm blieb",
        "Von dem schmalen Henkelglas, das nur einen einzigen Finger durch die Öse ließ"
      ],
      "correctIndex": 2,
      "explanation": "Die Kutscher hielten das Glas in einer Hand und die Zügel in der anderen; die hohe Haube aus kaltem Schlagobers wirkte wie ein isolierender Deckel und verhinderte Überschwappen.",
      "exp": "Die Kutscher hielten das Glas in einer Hand und die Zügel in der anderen; die hohe Haube aus kaltem Schlagobers wirkte wie ein isolierender Deckel und verhinderte Überschwappen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bekommt man in einem Wiener Kaffeehaus serviert, wenn man einen „Verlängerten“ bestellt?",
      "a": [
        "Einen doppelten Mokka in einem besonders hohen geschliffenen Kristallglas",
        "Einen Espresso, der mit kalter Kondensmilch und Eiswürfeln aufgegossen wird",
        "Einen Filterkaffee, der doppelt so lange wie üblich auf dem Kaffeesatz zieht",
        "Einen kleinen Schwarzen oder Espresso, gestreckt mit heißem Wasser"
      ],
      "correctIndex": 3,
      "explanation": "Der Verlängerte ist das österreichische Pendant zum Caffè Americano und wird auf Wunsch als Verlängerter Schwarzer oder mit Milch als Verlängerter Brauner serviert.",
      "exp": "Der Verlängerte ist das österreichische Pendant zum Caffè Americano und wird auf Wunsch als Verlängerter Schwarzer oder mit Milch als Verlängerter Brauner serviert."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Woran orientiert sich die Bezeichnung „Kapuziner“ in der klassischen Wiener Kaffeehauskarte?",
      "a": [
        "An der dunkelbraunen Kuttenfarbe der Kapuzinermönche durch wenige Tropfen Obers",
        "An der spitzen Schaumhaube, die an die Kapuze eines mittelalterlichen Mantels erinnert",
        "An einem berühmten Wiener Kapuzinerkloster, das die erste Kaffeemühle besaß",
        "An der traditionellen Gewürzmischung aus Zimt und Nelken aus italienischen Klöstern"
      ],
      "correctIndex": 0,
      "explanation": "Ein Wiener Kapuziner ist ein kleiner Mokka mit gerade so viel flüssigem Schlagobers oder Milch, dass er das charakteristische Dunkelbraun der Ordenskleidung annimmt.",
      "exp": "Ein Wiener Kapuziner ist ein kleiner Mokka mit gerade so viel flüssigem Schlagobers oder Milch, dass er das charakteristische Dunkelbraun der Ordenskleidung annimmt."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wodurch unterscheidet sich ein Wiener „Franziskaner“ von einer klassischen Wiener Melange?",
      "a": [
        "Er enthält statt Milch ausschließlich ungesüßte Mandelmilch und dunklen Kakao",
        "Er wird statt mit Milchschaum mit einer Haube aus geschlagenem Obers gekrönt",
        "Er wird grundsätzlich ohne Wasserbeigabe in einer flachen Schale serviert",
        "Er enthält einen Schuss Orangenlikör und eine hauchdünne Scheibe kandierter Schale"
      ],
      "correctIndex": 1,
      "explanation": "Der Franziskaner ist im Grunde eine helle Melange, die statt einer Milchschaumkrone mit Schlagobers und oft etwas Schokostreuseln oder Kakaopulver verfeinert wird.",
      "exp": "Der Franziskaner ist im Grunde eine helle Melange, die statt einer Milchschaumkrone mit Schlagobers und oft etwas Schokostreuseln oder Kakaopulver verfeinert wird."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche alkoholische Zutat macht einen Wiener „Fiaker“ zu einer kräftigen Kaffeespezialität?",
      "a": [
        "Ein kleiner Schuss trockener Weißwein aus den Wiener Weinbergen",
        "Ein Löffel Kräuterbitter nach altem Apothekerrezept der Monarchie",
        "Ein Schuss Rum oder Kirschwasser im großen Mokka unter Schlagobers",
        "Ein Spritzer italienischer Amaretto mit gerösteten Mandelsplittern"
      ],
      "correctIndex": 2,
      "explanation": "Benannt nach den berühmten Wiener Zweispänner-Kutschern, wärmte der Fiaker mit großem Mokka, einem Schuss Rum (oder Kirschwasser) und Schlagobers an kalten Tagen.",
      "exp": "Benannt nach den berühmten Wiener Zweispänner-Kutschern, wärmte der Fiaker mit großem Mokka, einem Schuss Rum (oder Kirschwasser) und Schlagobers an kalten Tagen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was unterscheidet im Wiener Kaffeehaus einen „Kleinen Braunen“ von einem „Großen Braunen“?",
      "a": [
        "Die Röstfarbe der verwendeten Kaffeebohnen von hell bis sehr dunkel",
        "Die Menge an braunem Rohrzucker, die bereits in der Tasse aufgelöst wird",
        "Der Fettgehalt der dazugereichten Milch von fettarm bis Vollrahm",
        "Die Kaffeemenge aus einfachem oder doppeltem Mokka mit Obers"
      ],
      "correctIndex": 3,
      "explanation": "Ein Kleiner Brauner ist ein einfacher Mokka (Espresso) mit einem Kännchen Kaffeeobers oder Milch, während der Große Braune auf einem doppelten Mokka basiert.",
      "exp": "Ein Kleiner Brauner ist ein einfacher Mokka (Espresso) mit einem Kännchen Kaffeeobers oder Milch, während der Große Braune auf einem doppelten Mokka basiert."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was symbolisiert das traditionelle Glas Leitungswasser, das in Wien zu jedem Kaffee gereicht wird?",
      "a": [
        "Die Gastfreundschaft, dass man ohne Konsumzwang beliebig lange bleiben darf",
        "Die historische Vorschrift der Stadt, den starken Kaffee vor dem Trinken zu verdünnen",
        "Den Brauch, den Kaffeelöffel nach dem Umrühren im Wasserglas abzuspülen",
        "Die Erinnerung an die osmanischen Truppen, die 1683 ihre Wasservorräte zurückließen"
      ],
      "correctIndex": 0,
      "explanation": "Das Glas Wasser – früher auch Beweis für die gute Wiener Hochquellwasser-Qualität – signalisiert dem Gast, dass er stundenlang Zeitung lesen darf; aufmerksame Ober füllen es sogar nach.",
      "exp": "Das Glas Wasser – früher auch Beweis für die gute Wiener Hochquellwasser-Qualität – signalisiert dem Gast, dass er stundenlang Zeitung lesen darf; aufmerksame Ober füllen es sogar nach."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche ungeschriebene Regel gilt in Italien beim Bestellen eines Cappuccinos im Tagesverlauf?",
      "a": [
        "Man bestellt ihn traditionell erst nach dem Abendessen als leichtes Dessert",
        "Man trinkt ihn fast nur am Vormittag zum Frühstück, nicht nach dem Essen",
        "Man trinkt ihn nur im Winter, da Milchgetränke im Sommer als unhöflich gelten",
        "Man bestellt ihn grundsätzlich doppelt, da ein einzelner als unvollständig gilt"
      ],
      "correctIndex": 1,
      "explanation": "Für viele Italiener gilt viel warme Milch nach einem herzhaften Mittag- oder Abendessen als schwer verdaulich; nach 11 Uhr wechselt man daher fast immer zum Espresso.",
      "exp": "Für viele Italiener gilt viel warme Milch nach einem herzhaften Mittag- oder Abendessen als schwer verdaulich; nach 11 Uhr wechselt man daher fast immer zum Espresso."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welchen praktischen Vorteil hat es in vielen italienischen Bars, den Kaffee „al banco“ statt „al tavolo“ zu trinken?",
      "a": [
        "Man erhält am Tresen automatisch ein kostenloses Cornetto zum Espresso dazu",
        "Die Tassen am Tresen sind größer und werden grundsätzlich zweimal nachgefüllt",
        "Der Preis im Stehen an der Theke ist deutlich günstiger als am Tisch",
        "Nur am Tresen darf man seinen Kaffee mit Zucker und Kakaopulver verfeinern"
      ],
      "correctIndex": 2,
      "explanation": "In Italien gibt es oft zwei Preislisten: Im Stehen am Tresen (al banco) kostet der Espresso meist nur wenig über einen Euro, während am Tisch (al tavolo) ein Servicezuschlag anfällt.",
      "exp": "In Italien gibt es oft zwei Preislisten: Im Stehen am Tresen (al banco) kostet der Espresso meist nur wenig über einen Euro, während am Tisch (al tavolo) ein Servicezuschlag anfällt."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was verbirgt sich hinter der neapolitanischen Tradition des „Caffè sospeso“?",
      "a": [
        "Ein besonders langsam gezogener Espresso, der über Eiswürfel getropft wird",
        "Ein Kaffee, der erst bezahlt wird, wenn der Gast am nächsten Morgen zurückkehrt",
        "Ein Ritual, bei dem die Tasse vor dem Trinken dreimal über der Untertasse schwebt",
        "Ein vorab bezahlter zweiter Kaffee für einen bedürftigen Gast"
      ],
      "correctIndex": 3,
      "explanation": "Der „aufgeschobene Kaffee“ entstand in den Arbeitervierteln Neapels als solidarische Geste: Wer Glück hatte oder es sich leisten konnte, zahlte still einen Kaffee für jemanden in Not mit.",
      "exp": "Der „aufgeschobene Kaffee“ entstand in den Arbeitervierteln Neapels als solidarische Geste: Wer Glück hatte oder es sich leisten konnte, zahlte still einen Kaffee für jemanden in Not mit."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wodurch wird ein einfacher Espresso in Italien zu einem „Caffè corretto“?",
      "a": [
        "Durch einen kleinen Schuss Spirituose wie Grappa, Sambuca oder Weinbrand",
        "Durch eine Prise Meersalz, die angeblich die Bitterstoffe neutralisiert",
        "Durch das Nachgießen von kaltem Mineralwasser zur Abkühlung des Getränks",
        "Durch die Beigabe von zwei ganzen gerösteten Kaffeebohnen in die Crema"
      ],
      "correctIndex": 0,
      "explanation": "Das italienische „corretto“ bedeutet wörtlich „korrigiert“ – der Espresso wird mit einem kräftigen Schuss Hochprozentigem abgerundet, besonders beliebt im Norden Italiens.",
      "exp": "Das italienische „corretto“ bedeutet wörtlich „korrigiert“ – der Espresso wird mit einem kräftigen Schuss Hochprozentigem abgerundet, besonders beliebt im Norden Italiens."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche norditalienische Spezialität besteht aus Espresso, Kakaopulver und Milchschaum in einem kleinen Glas?",
      "a": [
        "Der römische Caffè Lungo mit doppelt so viel heißem Wasser",
        "Der Marocchino aus Mailand und dem Piemont",
        "Der sizilianische Granita-Kaffee aus gefrorenem Espresso-Eis",
        "Der venezianische Ristretto mit einem Tropfen Anissirup"
      ],
      "correctIndex": 1,
      "explanation": "Der Name „Marocchino“ verweist auf das hellbraune marokkanische Leder, das früher für Hutbänder verwendet wurde; in Alessandria und Mailand gehört er zu den beliebtesten Bar-Klassikern.",
      "exp": "Der Name „Marocchino“ verweist auf das hellbraune marokkanische Leder, das früher für Hutbänder verwendet wurde; in Alessandria und Mailand gehört er zu den beliebtesten Bar-Klassikern."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche drei Schichten bilden das historische Turiner Traditionsgetränk „Bicerin“?",
      "a": [
        "Espresso, gesüßte Kondensmilch und ein Schuss trockener Wermut",
        "Filterkaffee, geschlagene Eiercreme und frisch geriebene Zitronenschale",
        "Espresso, heiße Schokolade und kalte Sahne oder Vollmilch",
        "Kalter Mokka, flüssiges Karamell und eine Schicht geschlagener Eischnee"
      ],
      "correctIndex": 2,
      "explanation": "Das Bicerin entstand im 18. Jahrhundert in Turin (berühmt im Caffè Al Bicerin) und wird bewusst ungerührt im kleinen Glas getrunken, damit sich heiß und kalt erst im Mund verbinden.",
      "exp": "Das Bicerin entstand im 18. Jahrhundert in Turin (berühmt im Caffè Al Bicerin) und wird bewusst ungerührt im kleinen Glas getrunken, damit sich heiß und kalt erst im Mund verbinden."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bedeutet der Name des beliebten italienischen Kaffee-Desserts „Affogato al caffè“ wörtlich?",
      "a": [
        "„Im Kaffee geröstet“, weil die Eiskugel mit gemahlenen Bohnen bestreut wird",
        "„Mit Kaffee gekrönt“, weil kalter Espresso über heiße Sahne gegossen wird",
        "„Im Kaffee gebacken“, weil ein Biskuitkuchen in heißem Mokka getränkt wird",
        "„Im Kaffee ertrunken“, weil Vanilleeis mit heißem Espresso übergossen wird"
      ],
      "correctIndex": 3,
      "explanation": "Beim Affogato trifft eine Kugel kaltes Vanille- oder Fior-di-Latte-Gelato auf frisch gebrühten heißen Espresso, sodass das Eis langsam schmilzt und eine cremige Mischung entsteht.",
      "exp": "Beim Affogato trifft eine Kugel kaltes Vanille- oder Fior-di-Latte-Gelato auf frisch gebrühten heißen Espresso, sodass das Eis langsam schmilzt und eine cremige Mischung entsteht."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche ungewöhnliche Beigabe kennzeichnet einen „Espresso Romano“?",
      "a": [
        "Ein Stück Zitronenschale zum Abreiben des Tassenrands",
        "Ein Zweig frischer Rosmarin, der kurz im heißen Kaffee mitziehen darf",
        "Eine hauchdünne Scheibe Parmesankäse, die separat auf der Untertasse liegt",
        "Ein Tropfen kaltgepresstes Olivenöl, der dekorativ auf der Crema schwimmt"
      ],
      "correctIndex": 0,
      "explanation": "Die ätherischen Öle der Zitronenschale verleihen dem Espresso eine frische Note; kurioserweise ist der Name „Espresso Romano“ außerhalb Italiens oft bekannter als in Rom selbst.",
      "exp": "Die ätherischen Öle der Zitronenschale verleihen dem Espresso eine frische Note; kurioserweise ist der Name „Espresso Romano“ außerhalb Italiens oft bekannter als in Rom selbst."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was beschreibt das italienische Wort „macchiato“ beim Caffè Macchiato beziehungsweise Latte Macchiato?",
      "a": [
        "„Geschichtet“, bezogen auf die exakte Höhe des verwendeten Kaffeeglases",
        "„Befleckt“, weil Espresso mit etwas Milch oder Milch mit Espresso markiert wird",
        "„Gezuckert“, weil traditionell brauner Rohrzucker auf den Schaum gestreut wird",
        "„Gekühlt“, weil die Milch grundsätzlich unaufgeschäumt aus dem Kühlschrank kommt"
      ],
      "correctIndex": 1,
      "explanation": "Beim Caffè Macchiato wird der Espresso mit einem kleinen Klecks Milchschaum „befleckt“, während beim Latte Macchiato umgekehrt heiße Milch durch einen Schuss Espresso markiert wird.",
      "exp": "Beim Caffè Macchiato wird der Espresso mit einem kleinen Klecks Milchschaum „befleckt“, während beim Latte Macchiato umgekehrt heiße Milch durch einen Schuss Espresso markiert wird."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie wird die italienische Sommer-Spezialität „Caffè Shakerato“ klassisch zubereitet?",
      "a": [
        "Kalter Filterkaffee wird im Mixer mit Sahne und zerstoßenen Keksen püriert",
        "Espresso wird über Nacht im Tiefkühlfach gefroren und mit einer Gabel abgeschabt",
        "Heißer Espresso wird mit Eis und Zuckersirup im Shaker schaumig geschüttelt",
        "Lauwarmer Mokka wird mit Zitronenlimonade und zerstoßenem Eis im Longdrinkglas gerührt"
      ],
      "correctIndex": 2,
      "explanation": "Durch das kräftige Schütteln auf Eis kühlt der Espresso blitzschnell ab und bildet eine feine, samtige Schaumkrone; serviert wird er meist ohne Eiswürfel in einem Martini- oder Cocktailglas.",
      "exp": "Durch das kräftige Schütteln auf Eis kühlt der Espresso blitzschnell ab und bildet eine feine, samtige Schaumkrone; serviert wird er meist ohne Eiswürfel in einem Martini- oder Cocktailglas."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wofür steht die tief verwurzelte schwedische Alltagstradition namens „Fika“?",
      "a": [
        "Für das morgendliche Kochen von starkem Kaffee über offenem Lagerfeuer im Wald",
        "Für das jährliche Sommerfest zur Begrüßung der ersten frischen Kaffeeernte",
        "Für eine streng festgelegte Kaffeesteuer in schwedischen Hafenstädten",
        "Für eine bewusste soziale Pause bei Kaffee und Gebäck wie Zimtschnecken"
      ],
      "correctIndex": 3,
      "explanation": "Fika ist weit mehr als bloßes Kaffeetrinken – in Schweden gilt die gemeinsame Pause mit Kollegen, Freunden oder Familie, oft begleitet von Kanelbullar, als wichtiges soziales Ritual.",
      "exp": "Fika ist weit mehr als bloßes Kaffeetrinken – in Schweden gilt die gemeinsame Pause mit Kollegen, Freunden oder Familie, oft begleitet von Kanelbullar, als wichtiges soziales Ritual."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie heißt die bauchige, schwarz gebrannte Tonkanne mit langem Hals, die im Zentrum der äthiopischen Kaffeezeremonie steht?",
      "a": [
        "Jebena, aus der der Kaffee im hohen Bogen in kleine Tassen fließt",
        "Cezve, die aus gehämmertem Kupfer besteht und einen langen seitlichen Griff hat",
        "Dallah, die mit geschwungenem Schnabel traditionell in Saudi-Arabien genutzt wird",
        "Samowar, der ursprünglich aus Messing gefertigt wird und heißes Wasser bereithält"
      ],
      "correctIndex": 0,
      "explanation": "Bei der äthiopischen Zeremonie werden grüne Bohnen erst gewaschen, über Holzkohle geröstet, im Mörser zerstoßen und dann in der Jebena aufgekocht, oft begleitet von Weihrauchduft.",
      "exp": "Bei der äthiopischen Zeremonie werden grüne Bohnen erst gewaschen, über Holzkohle geröstet, im Mörser zerstoßen und dann in der Jebena aufgekocht, oft begleitet von Weihrauchduft."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Bedeutung haben die drei traditionellen Aufgussrunden „Abol“, „Tona“ und „Baraka“ der äthiopischen Kaffeezeremonie?",
      "a": [
        "Sie bezeichnen drei verschiedene Röstgrade von sehr hell bis tiefschwarz",
        "Sie stehen für drei Runden, wobei die dritte einen Segen bringt",
        "Sie benennen die drei Hauptanbauregionen im Süden und Westen Äthiopiens",
        "Sie beschreiben die drei Gewürze Kardamom, Zimt und Nelke für den Festkaffee"
      ],
      "correctIndex": 1,
      "explanation": "Die erste Runde (Abol) ist am stärksten, die zweite (Tona) milder, und die dritte Runde (Baraka, wörtlich „Segen“) gilt als Höhepunkt der Gastfreundschaft – es ist unhöflich, davor zu gehen.",
      "exp": "Die erste Runde (Abol) ist am stärksten, die zweite (Tona) milder, und die dritte Runde (Baraka, wörtlich „Segen“) gilt als Höhepunkt der Gastfreundschaft – es ist unhöflich, davor zu gehen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche süße Zutat verleiht dem vietnamesischen Eiskaffee „Cà phê sữa đá“ seinen typischen Geschmack?",
      "a": [
        "Flüssiger Palmenhonig aus dem Mekong-Delta mit etwas Limettensaft",
        "Aufgeschlagene Kokoscreme mit gerösteten Sesamkörnern als Topping",
        "Gezuckerte Kondensmilch unter dem dunklen Kaffee auf Eis",
        "Karamellisierter Rohrzuckersirup mit einer Prise Sternanis und Ingwer"
      ],
      "correctIndex": 2,
      "explanation": "Da frische Kuhmilch in Vietnam während der Kolonialzeit kaum verfügbar und schwer haltbar war, setzte sich haltbare gezuckerte Kondensmilch durch und prägte die nationale Kaffeekultur.",
      "exp": "Da frische Kuhmilch in Vietnam während der Kolonialzeit kaum verfügbar und schwer haltbar war, setzte sich haltbare gezuckerte Kondensmilch durch und prägte die nationale Kaffeekultur."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Aus welcher Notlage heraus erfand Nguyen Van Giang 1946 in Hanoi den berühmten vietnamesischen Eierkaffee „Cà phê trứng“?",
      "a": [
        "Weil er eine abgelaufene Lieferung Kaffeebohnen geschmacklich mildern wollte",
        "Weil der städtische Strom ausfiel und keine Milch mehr aufgeschäumt werden konnte",
        "Weil ein französischer Gast statt normalem Kaffee ein warmes Dessert verlangte",
        "Weil frische Milch knapp war und er stattdessen schaumiges Eigelb nutzte"
      ],
      "correctIndex": 3,
      "explanation": "Nguyen Van Giang, damals Barkeeper im Sofitel Legend Metropole Hanoi, schlug Eigelb mit Zucker und Kondensmilch zu einer cremigen Haube auf – sein Café Giang serviert das Original bis heute.",
      "exp": "Nguyen Van Giang, damals Barkeeper im Sofitel Legend Metropole Hanoi, schlug Eigelb mit Zucker und Kondensmilch zu einer cremigen Haube auf – sein Café Giang serviert das Original bis heute."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Zutaten kennzeichnen den traditionellen mexikanischen „Café de Olla“ aus dem Tontopf?",
      "a": [
        "Unraffinierter Rohrzucker (Piloncillo) und Zimt, teils auch Nelken",
        "Frische Chilischoten, gerösteter Mais und ein Schuss klarer Agavenschnaps",
        "Ungesüßte Kakaobutter, Vanilleschoten und geschlagene Ziegenmilch",
        "Getrocknete Hibiskusblüten, brauner Rum und frisch gepresster Orangensaft"
      ],
      "correctIndex": 0,
      "explanation": "Café de Olla („Kaffee aus dem Topf“) wird in einem speziellen irdenen Gefäß zubereitet, das dem süß-würzigen Getränk eine leicht erdige Note verleiht; besonders während der Mexikanischen Revolution war er verbreitet.",
      "exp": "Café de Olla („Kaffee aus dem Topf“) wird in einem speziellen irdenen Gefäß zubereitet, das dem süß-würzigen Getränk eine leicht erdige Note verleiht; besonders während der Mexikanischen Revolution war er verbreitet."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bedeutet der spanische Name „Cortado“ bei der beliebten Kaffeespezialität?",
      "a": [
        "„Verkürzt“, weil der Kaffee mit besonders wenig Wasser gebrüht wird",
        "„Geschnitten“, weil Espresso mit etwa gleich viel warmer Milch gemildert wird",
        "„Geviertelt“, weil das Glas exakt zu einem Viertel mit Milchschaum gefüllt ist",
        "„Gebrannt“, weil die Milch vor dem Eingießen leicht karamellisiert wird"
      ],
      "correctIndex": 1,
      "explanation": "Der spanische Cortado (von „cortar“, schneiden) stammt ursprünglich aus dem Baskenland und kombiniert Espresso mit der gleichen Menge warmer Milch und kaum Schaum, um die Säure abzurunden.",
      "exp": "Der spanische Cortado (von „cortar“, schneiden) stammt ursprünglich aus dem Baskenland und kombiniert Espresso mit der gleichen Menge warmer Milch und kaum Schaum, um die Säure abzurunden."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Aus welcher spanischen Region stammt der zweischichtige „Café Bombón“ aus Espresso und gezuckerter Kondensmilch?",
      "a": [
        "Aus dem baskischen Bilbao als wärmendes Getränk für Hafenarbeiter",
        "Aus dem andalusischen Sevilla als Begleitung zur Osterwoche",
        "Aus der Region Valencia an der spanischen Mittelmeerküste",
        "Aus Galicien im Nordwesten als Nachfolger des Pilgerkaffees"
      ],
      "correctIndex": 2,
      "explanation": "Der Café Bombón wurde in Valencia populär und wird in einem kleinen durchsichtigen Glas serviert, damit der starke Kontrast zwischen heller Kondensmilch unten und dunklem Espresso oben sichtbar bleibt.",
      "exp": "Der Café Bombón wurde in Valencia populär und wird in einem kleinen durchsichtigen Glas serviert, damit der starke Kontrast zwischen heller Kondensmilch unten und dunklem Espresso oben sichtbar bleibt."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bestellen Gäste in Spanien, wenn sie nach dem Essen einen „Carajillo“ verlangen?",
      "a": [
        "Einen doppelten Espresso mit zerstoßenem Eis und frischer Zitronenscheibe",
        "Einen milden Milchkaffee mit Honig, Zimt und gerösteten Mandeln",
        "Einen entkoffeinierten Kaffee mit einem Schuss warmer Ziegenmilch",
        "Einen starken Kaffee mit Spirituose wie Brandy oder Rum, oft flambiert"
      ],
      "correctIndex": 3,
      "explanation": "Beim Carajillo wird der Alkohol häufig zunächst mit Zucker, Zitronenschale und Kaffeebohnen flambiert und anschließend mit heißem Espresso aufgegossen – eine spanische Verwandte des Caffè corretto.",
      "exp": "Beim Carajillo wird der Alkohol häufig zunächst mit Zucker, Zitronenschale und Kaffeebohnen flambiert und anschließend mit heißem Espresso aufgegossen – eine spanische Verwandte des Caffè corretto."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Zwischen welchen beiden Ländern besteht ein augenzwinkernder Streit über die Erfindung des „Flat White“ in den 1980er-Jahren?",
      "a": [
        "Zwischen Australien (Sydney) und Neuseeland (Wellington)",
        "Zwischen den Vereinigten Staaten (Seattle) und Kanada (Vancouver)",
        "Zwischen Großbritannien (London) und Irland (Dublin)",
        "Zwischen Italien (Mailand) und der Schweiz (Zürich)"
      ],
      "correctIndex": 0,
      "explanation": "Sowohl Cafés in Sydney als auch in Wellington beanspruchen den ersten Flat White für sich – einen kräftigen Espresso mit sehr feinporigem, flachem Mikroschaum statt dicker Cappuccino-Haube.",
      "exp": "Sowohl Cafés in Sydney als auch in Wellington beanspruchen den ersten Flat White für sich – einen kräftigen Espresso mit sehr feinporigem, flachem Mikroschaum statt dicker Cappuccino-Haube."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie entstand 1957 auf der Internationalen Messe in Thessaloniki der berühmte griechische „Frappé“?",
      "a": [
        "Ein Athener Barista ließ versehentlich Eiswürfel in seinen heißen Mokka fallen",
        "Ein Nescafé-Mitarbeiter fand kein heißes Wasser und schüttelte Instantkaffee kalt",
        "Eine griechische Reederei suchte ein haltbares Kaffeegetränk für Fährpassagiere",
        "Ein französischer Konditor mischte griechischen Joghurt mit kaltem Espresso"
      ],
      "correctIndex": 1,
      "explanation": "Dimitris Vakondios wollte in seiner Pause eine Tasse Instantkaffee trinken, fand aber kein heißes Wasser und schüttelte Kaffeepulver mit kaltem Wasser im Cocktailshaker – der Frappé war geboren.",
      "exp": "Dimitris Vakondios wollte in seiner Pause eine Tasse Instantkaffee trinken, fand aber kein heißes Wasser und schüttelte Kaffeepulver mit kaltem Wasser im Cocktailshaker – der Frappé war geboren."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wodurch unterscheidet sich der moderne griechische „Freddo Cappuccino“ vom klassischen Frappé?",
      "a": [
        "Er wird ausschließlich heiß serviert und mit griechischem Thymianhonig gesüßt",
        "Er enthält keinen echten Kaffee, sondern geröstete Gerste und kalte Ziegenmilch",
        "Er nutzt frischen Espresso statt Instantkaffee und kalten Milchschaum",
        "Er wird traditionell mit einem Schuss Ouzo und fein gehackter Minze verfeinert"
      ],
      "correctIndex": 2,
      "explanation": "Seit den 1990er-Jahren hat der Freddo Espresso (und mit kalt aufgeschäumter Milch der Freddo Cappuccino) den älteren Instant-Frappé in vielen griechischen Cafés als Sommerfavorit abgelöst.",
      "exp": "Seit den 1990er-Jahren hat der Freddo Espresso (und mit kalt aufgeschäumter Milch der Freddo Cappuccino) den älteren Instant-Frappé in vielen griechischen Cafés als Sommerfavorit abgelöst."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Für welche Gäste erfand der Barkeeper Joe Sheridan um 1943 im irischen Foynes den berühmten „Irish Coffee“?",
      "a": [
        "Für erschöpfte Fischer, die nach einem Wintersturm in den Hafen zurückkehrten",
        "Für die Teilnehmer des ältesten Pferderennens der Grafschaft Limerick",
        "Für amerikanische Soldaten auf Landurlaub in einem Pub in Dublin",
        "Für durchgefrorene Flugboot-Passagiere, deren Transatlantikflug umkehren musste"
      ],
      "correctIndex": 3,
      "explanation": "Als ein Passagier fragte, ob das brasilianischer Kaffee sei, antwortete Joe Sheridan legendär: „No, that’s Irish Coffee!“ – heißer Kaffee mit irischem Whiskey, braunem Zucker und Sahnehaube.",
      "exp": "Als ein Passagier fragte, ob das brasilianischer Kaffee sei, antwortete Joe Sheridan legendär: „No, that’s Irish Coffee!“ – heißer Kaffee mit irischem Whiskey, braunem Zucker und Sahnehaube."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Warum trägt das nordfriesische Kaffeegetränk mit Rum und dicker Sahnehaube den Namen „Pharisäer“?",
      "a": [
        "Weil die Sahnehaube den Rumduft vor einem strengen Pastor auf Nordstrand verbergen sollte",
        "Weil die ersten Bohnen angeblich von Seefahrern aus dem Heiligen Land mitgebracht wurden",
        "Weil das Getränk nur an hohen kirchlichen Feiertagen ausgeschenkt werden durfte",
        "Weil der Zucker erst nach dem Trinken auf dem Boden der Tasse gefunden werden durfte"
      ],
      "correctIndex": 0,
      "explanation": "Als der asketische Pastor Georg Bleyer 1872 bei einer Taufe auf Nordstrand den Trick bemerkte und aus den falschen Tassen kostete, soll er empört „Oh, ihr Pharisäer!“ gerufen haben.",
      "exp": "Als der asketische Pastor Georg Bleyer 1872 bei einer Taufe auf Nordstrand den Trick bemerkte und aus den falschen Tassen kostete, soll er empört „Oh, ihr Pharisäer!“ gerufen haben."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Spirituose wird beim 1957 erfundenen „Rüdesheimer Kaffee“ in der typischen Porzellantasse flambiert?",
      "a": [
        "Ein trockener Rheingauer Riesling-Tresterbrand aus dem Fass",
        "Der deutsche Weinbrand Asbach Uralt mit drei Stück Würfelzucker",
        "Ein klarer Kirschgeist aus dem Schwarzwald mit Vanillezucker",
        "Ein dunkler Überseerum aus der Karibik mit Zimtstange"
      ],
      "correctIndex": 1,
      "explanation": "Der Fernsehkoch Hans Karl Adam kreierte den Rüdesheimer Kaffee 1957 für die Weinbrennerei Asbach; nach dem Flambieren folgen heißer Kaffee, gesüßte Schlagsahne und Schokoraspel.",
      "exp": "Der Fernsehkoch Hans Karl Adam kreierte den Rüdesheimer Kaffee 1957 für die Weinbrennerei Asbach; nach dem Flambieren folgen heißer Kaffee, gesüßte Schlagsahne und Schokoraspel."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches Tier spielt bei der Gewinnung der umstrittenen indonesischen Luxusspezialität „Kopi Luwak“ die zentrale Rolle?",
      "a": [
        "Der südostasiatische Nashornvogel im Regenwald von Borneo",
        "Der javanische Makak auf den Vulkanhängen von Bali",
        "Der Fleckenmusang, eine zu den Schleichkatzen gehörende Art",
        "Das indonesische Zwergwildschwein in den Bergen von Sumatra"
      ],
      "correctIndex": 2,
      "explanation": "Die Schleichkatzen fressen reife Kaffeekirschen und scheiden die unverdauten Bohnen wieder aus; Tierschützer kritisieren jedoch massiv, dass viele Tiere dafür in engen Käfigen gehalten werden.",
      "exp": "Die Schleichkatzen fressen reife Kaffeekirschen und scheiden die unverdauten Bohnen wieder aus; Tierschützer kritisieren jedoch massiv, dass viele Tiere dafür in engen Käfigen gehalten werden."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches Tier steht im Mittelpunkt der extrem teuren thailändischen Kaffeespezialität „Black Ivory Coffee“?",
      "a": [
        "Der schwarze Wasserbüffel aus dem Norden Thailands",
        "Der asiatische Schwarzbär in geschützten Nationalparks",
        "Der seltene Nebelparder aus dem thailändischen Bergland",
        "Der Asiatische Elefant in Nordthailand"
      ],
      "correctIndex": 3,
      "explanation": "Für ein Kilogramm Black Ivory Coffee fressen Elefanten rund 33 Kilogramm Kaffeekirschen; der Name „Schwarzes Elfenbein“ spielt auf den hohen Preis und die Tiere an.",
      "exp": "Für ein Kilogramm Black Ivory Coffee fressen Elefanten rund 33 Kilogramm Kaffeekirschen; der Name „Schwarzes Elfenbein“ spielt auf den hohen Preis und die Tiere an."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wodurch war die sogenannte „First Wave of Coffee“ (Erste Kaffeewelle) vom späten 19. bis zur Mitte des 20. Jahrhunderts geprägt?",
      "a": [
        "Durch Massenverfügbarkeit, vakuumverpackten Dosenkaffee und löslichen Instantkaffee",
        "Durch globale Kaffeehausketten mit aromatisierten Sirup-Getränken zum Mitnehmen",
        "Durch kleine Handwerksröstereien mit direktem Handel und sortenreinen Herkunftsangaben",
        "Durch die erste Seeblockade europäischer Kolonialmächte im Atlantikhandel"
      ],
      "correctIndex": 0,
      "explanation": "In der Ersten Welle wurde Kaffee durch Marken wie Folgers, Maxwell House und Nescafé zu einem erschwinglichen, schnellen Alltagsprodukt für fast jeden Haushalt.",
      "exp": "In der Ersten Welle wurde Kaffee durch Marken wie Folgers, Maxwell House und Nescafé zu einem erschwinglichen, schnellen Alltagsprodukt für fast jeden Haushalt."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Entwicklung prägte ab den 1970er- bis 1990er-Jahren maßgeblich die „Second Wave of Coffee“?",
      "a": [
        "Die vollständige Abschaffung von Filterkaffee in nordamerikanischen Haushalten",
        "Der Aufstieg von Ketten wie Peet’s und Starbucks samt Milchgetränken",
        "Die Verstaatlichung aller Kaffeeröstereien in Westeuropa und Nordamerika",
        "Die Verdrängung klassischer Cafés durch reine Kaffee-Lieferdienste per Post"
      ],
      "correctIndex": 1,
      "explanation": "Die Zweite Welle rückte das Café als sozialen „dritten Ort“ in den Mittelpunkt und machte Begriffe wie Latte, Frappuccino und Herkunftsregionen weltweit populär.",
      "exp": "Die Zweite Welle rückte das Café als sozialen „dritten Ort“ in den Mittelpunkt und machte Begriffe wie Latte, Frappuccino und Herkunftsregionen weltweit populär."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wofür steht die „Third Wave of Coffee“, deren Begriff Trish Rothgeb im Jahr 2002 prägte?",
      "a": [
        "Für vollautomatische Kaffeekapseln, die in unter zehn Sekunden fertig sind",
        "Für die Rückkehr zu koffeinfreiem Getreidekaffee aus regionalem Anbau",
        "Für Kaffee als handwerkliches Genussmittel mit Fokus auf Herkunft und Transparenz",
        "Für das weltweit erste Verbot von Einwegbechern in internationalen Großstädten"
      ],
      "correctIndex": 2,
      "explanation": "Die Third-Wave-Bewegung betrachtet Kaffee ähnlich wie Spitzenwein: Herkunft, einzelne Farmen, transparente Lieferketten und handwerkliche Zubereitung stehen im Vordergrund.",
      "exp": "Die Third-Wave-Bewegung betrachtet Kaffee ähnlich wie Spitzenwein: Herkunft, einzelne Farmen, transparente Lieferketten und handwerkliche Zubereitung stehen im Vordergrund."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bezeichnet der sogenannte „C-Price“ (C-Preis) im internationalen Kaffeehandel?",
      "a": [
        "Den verbindlichen Mindestlohn für Pflücker auf lateinamerikanischen Farmen",
        "Die durchschnittliche Preisdifferenz zwischen Cappuccino und Filterkaffee",
        "Den gesetzlichen Höchstpreis für gerösteten Kaffee im europäischen Einzelhandel",
        "Den weltweiten Börsenreferenzpreis für Arabica-Rohkaffee an der New Yorker ICE"
      ],
      "correctIndex": 3,
      "explanation": "Der an der Intercontinental Exchange (ICE) in New York gehandelte C-Preis dient als globaler Richtwert für Standard-Arabica, schwankt jedoch stark und deckt oft kaum die Produktionskosten.",
      "exp": "Der an der Intercontinental Exchange (ICE) in New York gehandelte C-Preis dient als globaler Richtwert für Standard-Arabica, schwankt jedoch stark und deckt oft kaum die Produktionskosten."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche zwei finanziellen Kernmechanismen garantiert das Fairtrade-Siegel zertifizierten Kaffeekooperativen?",
      "a": [
        "Einen Mindestpreis bei Börsentiefs sowie eine soziale Prämie",
        "Einen zinslosen Staatskredit sowie die kostenlose Verschiffung aller Container",
        "Eine garantierte Abnahme jeder Erntemenge sowie Steuerfreiheit im Zielland",
        "Einen festen Einzelhandelspreis im Supermarkt sowie kostenlose Röstmaschinen"
      ],
      "correctIndex": 0,
      "explanation": "Fällt der Weltmarktpreis unter den Fairtrade-Mindestpreis, greift das Sicherheitsnetz; zusätzlich fließt die Prämie in Gemeinschaftsprojekte wie Schulen, Trinkwasser oder Gesundheit.",
      "exp": "Fällt der Weltmarktpreis unter den Fairtrade-Mindestpreis, greift das Sicherheitsnetz; zusätzlich fließt die Prämie in Gemeinschaftsprojekte wie Schulen, Trinkwasser oder Gesundheit."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Worauf setzt das Handelsmodell „Direct Trade“ in der Spezialitätenkaffee-Branche?",
      "a": [
        "Auf den automatischen Verkauf über zentrale staatliche Kaffeebörsen ohne Verhandlung",
        "Auf direkten Einkauf der Röstereien bei den Farmen ohne Zwischenhändler zu höheren Preisen",
        "Auf den ausschließlichen Tausch von Kaffeebohnen gegen europäische Landmaschinen",
        "Auf ein weltweites staatliches Prüfsiegel der Vereinten Nationen mit einheitlicher Gebühr"
      ],
      "correctIndex": 1,
      "explanation": "Beim Direct Trade pflegen Röstereien langfristige persönliche Beziehungen zu Produzenten und zahlen für Spitzenqualitäten meist deutlich mehr als Börsen- oder Mindestpreise; es gibt allerdings kein zentrales Siegel.",
      "exp": "Beim Direct Trade pflegen Röstereien langfristige persönliche Beziehungen zu Produzenten und zahlen für Spitzenqualitäten meist deutlich mehr als Börsen- oder Mindestpreise; es gibt allerdings kein zentrales Siegel."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches markante Tier dient der Umwelt- und Nachhaltigkeitsorganisation „Rainforest Alliance“ auf Kaffeepackungen als Logo?",
      "a": [
        "Ein bunter Tukan mit großem orangenem Schnabel",
        "Ein kleiner Kolibri im Flug vor einer Kaffeeblüte",
        "Ein kleiner grüner Rotaugenlaubfrosch auf einem Siegel",
        "Ein junger Jaguar als Symbol für den Amazonas-Regenwald"
      ],
      "correctIndex": 2,
      "explanation": "Der grüne Frosch der Rainforest Alliance steht als Indikatorart für gesunde Ökosysteme und kennzeichnet Farmen, die Standards zu Biodiversität, Waldschutz und Arbeitsbedingungen erfüllen.",
      "exp": "Der grüne Frosch der Rainforest Alliance steht als Indikatorart für gesunde Ökosysteme und kennzeichnet Farmen, die Standards zu Biodiversität, Waldschutz und Arbeitsbedingungen erfüllen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welches europäische Land führt seit vielen Jahren die weltweite Statistik beim Pro-Kopf-Kaffeekonsum an?",
      "a": [
        "Italien dank seiner dichten Espressokultur in jeder Kleinstadt",
        "Österreich wegen seiner weltberühmten Wiener Kaffeehaustradition",
        "Deutschland als größter Kaffeemarkt innerhalb der Europäischen Union",
        "Finnland mit rund zehn bis zwölf Kilo Rohkaffee pro Person"
      ],
      "correctIndex": 3,
      "explanation": "In Finnland sind tägliche Kaffeepausen („Kahvitauko“) am Arbeitsplatz sogar tariflich fest verankert; auch die übrigen nordischen Länder wie Norwegen, Island und Dänemark liegen ganz vorn.",
      "exp": "In Finnland sind tägliche Kaffeepausen („Kahvitauko“) am Arbeitsplatz sogar tariflich fest verankert; auch die übrigen nordischen Länder wie Norwegen, Island und Dänemark liegen ganz vorn."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie hoch ist die reguläre deutsche Kaffeesteuer, die der Bund pro Kilogramm Röstkaffee erhebt?",
      "a": [
        "Exakt 2,19 Euro pro Kilogramm gerösteten Kaffees",
        "Exakt 0,50 Euro pro Kilogramm gerösteten Kaffees",
        "Exakt 5,40 Euro pro Kilogramm gerösteten Kaffees",
        "Exakt 9,80 Euro pro Kilogramm gerösteten Kaffees"
      ],
      "correctIndex": 0,
      "explanation": "Deutschland gehört zu den wenigen Ländern mit einer eigenen Kaffeesteuer: Sie beträgt 2,19 Euro je Kilogramm Röstkaffee (4,78 Euro bei löslichem Kaffee) und bringt dem Bund rund eine Milliarde Euro jährlich.",
      "exp": "Deutschland gehört zu den wenigen Ländern mit einer eigenen Kaffeesteuer: Sie beträgt 2,19 Euro je Kilogramm Röstkaffee (4,78 Euro bei löslichem Kaffee) und bringt dem Bund rund eine Milliarde Euro jährlich."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was bezeichnet der traditionelle deutsche Begriff „Kaffeeklatsch“ in der Alltagskultur?",
      "a": [
        "Das rhythmische Klatschen beim Anrösten der Bohnen auf dem Dorfplatz",
        "Ein geselliges Nachmittagstreffen bei Kaffee, Kuchen und Plaudern",
        "Den kurzen Applaus der Gäste nach dem Anschneiden einer Hochzeitstorte",
        "Ein früheres Wort für das Überschwappen von Kaffee auf die Untertasse"
      ],
      "correctIndex": 1,
      "explanation": "Schon im 18. und 19. Jahrhundert etablierte sich der Kaffeeklatsch als gemütliche Runde – ursprünglich vor allem unter bürgerlichen Damen – bei der Neuigkeiten ausgetauscht wurden.",
      "exp": "Schon im 18. und 19. Jahrhundert etablierte sich der Kaffeeklatsch als gemütliche Runde – ursprünglich vor allem unter bürgerlichen Damen – bei der Neuigkeiten ausgetauscht wurden."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche drei Getränkekategorien müssen Teilnehmer der „World Barista Championship“ in 15 Minuten vor der Jury servieren?",
      "a": [
        "Vier Filterkaffees, vier Eiskaffees und vier klassische Wiener Melanges",
        "Vier Ristrettos, vier türkische Mokkas und vier alkoholische Kaffeecocktails",
        "Vier Espressos, vier Milchgetränke und vier kreative Signature-Drinks",
        "Vier Americanos, vier Flat Whites und vier kalt extrahierte Cold Brews"
      ],
      "correctIndex": 2,
      "explanation": "Bei der seit 2000 ausgetragenen World Barista Championship präsentieren die nationalen Champions unter strenger Zeitvorgabe jeweils vier Espressos, vier Milchgetränke und vier eigene Signature-Kreationen.",
      "exp": "Bei der seit 2000 ausgetragenen World Barista Championship präsentieren die nationalen Champions unter strenger Zeitvorgabe jeweils vier Espressos, vier Milchgetränke und vier eigene Signature-Kreationen."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Worauf liegt der Schwerpunkt bei der internationalen Meisterschaft „World Brewers Cup“ (WBrC)?",
      "a": [
        "Auf der möglichst schnellen Zubereitung von Latte-Art-Mustern in drei Minuten",
        "Auf der blinden Erkennung von zehn verschiedenen Kaffeesorten im Dreieckstest",
        "Auf der künstlerischen Kombination von Kaffee mit Spirituosen und Sirupen",
        "Auf dem manuellen Aufbrühen von Filterkaffee in Pflicht- und Kürdurchgängen"
      ],
      "correctIndex": 3,
      "explanation": "Beim World Brewers Cup treten die Teilnehmenden in einem Compulsory Service (mit vorgegebenem Kaffee) und einem Open Service (mit eigenem Spitzenkaffee und Präsentation) gegeneinander an.",
      "exp": "Beim World Brewers Cup treten die Teilnehmenden in einem Compulsory Service (mit vorgegebenem Kaffee) und einem Open Service (mit eigenem Spitzenkaffee und Präsentation) gegeneinander an."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Wie begann 2008 in Oslo die heute weltweit gefeierte „World AeroPress Championship“?",
      "a": [
        "Als lockerer Spaßwettbewerb mit gerade einmal drei Teilnehmern in einer Kaffeebar",
        "Als offizieller Demonstrationswettbewerb im Rahmen der Olympischen Sommerspiele",
        "Als geschlossener Firmentest des Herstellers vor geladenen Wissenschaftlern",
        "Als weltweite Online-Abstimmung über die beliebtesten Kaffeerezepte Europas"
      ],
      "correctIndex": 0,
      "explanation": "Tim Wendelboe und Tim Varney organisierten 2008 das erste Treffen mit nur drei Startern; heute lockt das K.-o.-Turnier mit Blindverkostung tausende Kaffeefans aus über 60 Ländern an.",
      "exp": "Tim Wendelboe und Tim Varney organisierten 2008 das erste Treffen mit nur drei Startern; heute lockt das K.-o.-Turnier mit Blindverkostung tausende Kaffeefans aus über 60 Ländern an."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Was gehört im östlichen Mittelmeerraum traditionell zur kulturellen Praxis der Kaffeesatzleserei („Fal“)?",
      "a": [
        "Man wirft drei frische Bohnen in die noch volle Tasse und zählt die Luftblasen",
        "Man stürzt die ausgetrunkene Mokkatasse auf die Untertasse und deutet die Muster",
        "Man streut den trockenen Kaffeesatz auf ein weißes Leinentuch im Sonnenlicht",
        "Man rührt den warmen Kaffeesatz siebenmal gegen den Uhrzeigersinn um"
      ],
      "correctIndex": 1,
      "explanation": "Die Tasseografie mit türkischem oder griechischem Mokka ist ein beliebtes geselliges Ritual: Nach dem Abkühlen der umgedrehten Tasse werden Symbole im Kaffeesatz spielerisch gedeutet.",
      "exp": "Die Tasseografie mit türkischem oder griechischem Mokka ist ein beliebtes geselliges Ritual: Nach dem Abkühlen der umgedrehten Tasse werden Symbole im Kaffeesatz spielerisch gedeutet."
    },
    {
      "cat": "kaffee_kultur",
      "q": "Welche Werbekampagne machte 1952 in den USA den Begriff „Coffee Break“ als feste Arbeitspause populär?",
      "a": [
        "Eine Kampagne großer Thermoskannen-Hersteller für Fabrikarbeiter in Detroit",
        "Eine staatliche Gesundheitsinitiative des amerikanischen Arbeitsministeriums",
        "Eine Kampagne des Pan-American Coffee Bureau („Give yourself a coffee-break“)",
        "Ein beliebtes Radioprogramm, das täglich um zehn Uhr live aus einer Rösterei sendete"
      ],
      "correctIndex": 2,
      "explanation": "Das Pan-American Coffee Bureau investierte Millionen in den Slogan „Give yourself a coffee-break – and get what coffee gives to you“, woraufhin sogar Gewerkschaften die Pause in Verträge aufnahmen.",
      "exp": "Das Pan-American Coffee Bureau investierte Millionen in den Slogan „Give yourself a coffee-break – and get what coffee gives to you“, woraufhin sogar Gewerkschaften die Pause in Verträge aufnahmen."
    }
  ];
  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('kaffee_kultur', DATA);
  }
})();
