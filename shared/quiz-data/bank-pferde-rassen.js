// Unified quiz bank for "pferde_rassen" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "pferde_rassen",
      "q": "Welche deutsche Warmblutrasse trägt traditionell die siebenzackige Elchschaufel als historisches Brandzeichen?",
      "a": [
        "Trakehner",
        "Hannoveraner",
        "Holsteiner",
        "Oldenburger"
      ],
      "correctIndex": 0,
      "explanation": "Die siebenendige Elchschaufel erinnert an das ostpreußische Hauptgestüt Trakehnen, das 1732 von König Friedrich Wilhelm I. gegründet wurde.",
      "exp": "Die siebenendige Elchschaufel erinnert an das ostpreußische Hauptgestüt Trakehnen, das 1732 von König Friedrich Wilhelm I. gegründet wurde."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Besonderheit gilt gesetzlich für ein Islandpferd, das die Insel Island einmal in Richtung Ausland verlassen hat?",
      "a": [
        "Es verliert automatisch seinen offiziellen Zuchtstatus",
        "Es darf aus Seuchenschutzgründen nie wieder einreisen",
        "Es muss zwei Jahre in europäischer Quarantäne bleiben",
        "Es darf weltweit nicht mehr zur Deckung genutzt werden"
      ],
      "correctIndex": 1,
      "explanation": "Seit dem Mittelalter ist die Einfuhr fremder Pferde nach Island streng verboten, weshalb die Population dort weitgehend frei von vielen Infektionskrankheiten blieb.",
      "exp": "Seit dem Mittelalter ist die Einfuhr fremder Pferde nach Island streng verboten, weshalb die Population dort weitgehend frei von vielen Infektionskrankheiten blieb."
    },
    {
      "cat": "pferde_rassen",
      "q": "Mit welcher Fellfarbe kommen fast alle später weißen Lipizzaner-Fohlen bei ihrer Geburt zur Welt?",
      "a": [
        "Reinweiß mit rosafarbener Haut",
        "Cremefarben mit heller Mähne",
        "Dunkelbraun, schwarz oder mausgrau",
        "Rotbraun mit weißer Blesse"
      ],
      "correctIndex": 2,
      "explanation": "Lipizzaner tragen meist das dominante Schimmelgen: Sie werden dunkel geboren und schimmeln im Laufe von sechs bis zehn Jahren vollständig aus.",
      "exp": "Lipizzaner tragen meist das dominante Schimmelgen: Sie werden dunkel geboren und schimmeln im Laufe von sechs bis zehn Jahren vollständig aus."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches Gestüt in Österreich gilt als historische Heimat der Zucht für die Schulhengste der Spanischen Hofreitschule?",
      "a": [
        "Hauptgestüt Neustadt an der Dosse",
        "Landgestüt Marbach an der Lauter",
        "Nationalgestüt Kladruby nad Labem",
        "Bundesgestüt Piber in der Steiermark"
      ],
      "correctIndex": 3,
      "explanation": "Das Bundesgestüt Piber liegt in der Weststeiermark und züchtet seit 1920 die Lipizzaner-Hengste, die später in Wien ausgebildet werden.",
      "exp": "Das Bundesgestüt Piber liegt in der Weststeiermark und züchtet seit 1920 die Lipizzaner-Hengste, die später in Wien ausgebildet werden."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche drei berühmten Stammhengste begründeten im späten 17. und frühen 18. Jahrhundert das Englische Vollblut?",
      "a": [
        "Byerley Turk, Darley Arabian und Godolphin Barb",
        "Eclipse, Herod und Matchem als Gründerhengste",
        "Pluto, Conversano und Neapolitano aus Italien",
        "Cor de la Bryère, Landgraf und Capitol aus Holstein"
      ],
      "correctIndex": 0,
      "explanation": "Über die männliche Linie geht nahezu jedes heutige Englische Vollblut auf einen dieser drei orientalischen Hengste zurück, wobei Darley Arabian heute dominiert.",
      "exp": "Über die männliche Linie geht nahezu jedes heutige Englische Vollblut auf einen dieser drei orientalischen Hengste zurück, wobei Darley Arabian heute dominiert."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie bezeichnet die Pferdegenetik eine Grundfarbe, bei der Deckhaar und Langhaar einheitlich rötlich bis goldbraun sind?",
      "a": [
        "Brauner",
        "Fuchs",
        "Falbe",
        "Rappe"
      ],
      "correctIndex": 1,
      "explanation": "Beim Fuchs verhindert das rezessive Extension-Gen (ee) die Bildung von schwarzem Eumelanin, sodass Mähne, Schweif und Beine niemals schwarz sind.",
      "exp": "Beim Fuchs verhindert das rezessive Extension-Gen (ee) die Bildung von schwarzem Eumelanin, sodass Mähne, Schweif und Beine niemals schwarz sind."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches typische Wildfarbmerkmal gehört zwingend zu einem echten genetischen Falben (Dun-Gen)?",
      "a": [
        "Ein weißer Ring um beide Pupillen",
        "Helle Stichelhaare an den Flanken",
        "Ein durchgehender dunkler Aalstrich",
        "Eine reinweiße Blesse bis zur Lippe"
      ],
      "correctIndex": 2,
      "explanation": "Das Dun-Gen hellt das Körperhaar auf und erzeugt neben dem dunklen Aalstrich über den Rücken oft auch sogenannte Zebrastreifen an den Beinen.",
      "exp": "Das Dun-Gen hellt das Körperhaar auf und erzeugt neben dem dunklen Aalstrich über den Rücken oft auch sogenannte Zebrastreifen an den Beinen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Kombination aus Grundfarbe und Aufhellungsgen ergibt einen klassischen Palomino (Isabell)?",
      "a": [
        "Brauner mit einfachem Dun-Gen",
        "Rappe mit doppeltem Silver-Gen",
        "Fuchs mit einfachem Pearl-Gen",
        "Fuchs mit einfachem Cream-Gen"
      ],
      "correctIndex": 3,
      "explanation": "Ein einzelnes Cream-Allel hellt das rote Fell eines Fuchses goldgelb auf und macht Mähne sowie Schweif cremeweiß; zwei Cream-Allele ergeben einen Cremello.",
      "exp": "Ein einzelnes Cream-Allel hellt das rote Fell eines Fuchses goldgelb auf und macht Mähne sowie Schweif cremeweiß; zwei Cream-Allele ergeben einen Cremello."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man die Fellfarbe, die entsteht, wenn ein Brauner genau ein Exemplar des Cream-Gens trägt?",
      "a": [
        "Buckskin",
        "Perlino",
        "Grullo",
        "Smoky Black"
      ],
      "correctIndex": 0,
      "explanation": "Beim Buckskin wird das braune Deckhaar sand- bis goldfarben aufgehellt, während Mähne, Schweif und Beine schwarz bleiben – anders als beim Falben fehlt der Aalstrich.",
      "exp": "Beim Buckskin wird das braune Deckhaar sand- bis goldfarben aufgehellt, während Mähne, Schweif und Beine schwarz bleiben – anders als beim Falben fehlt der Aalstrich."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches weiße Kopfabzeichen beginnt schmal oder breit auf der Stirn und zieht sich über den Nasenrücken bis zu den Nüstern?",
      "a": [
        "Flocke",
        "Blesse",
        "Schnippe",
        "Stern"
      ],
      "correctIndex": 1,
      "explanation": "Eine Blesse verläuft entlang des Nasenrückens; bedeckt das Weiß zusätzlich Augen und Wangen, spricht man in der Pferdebeschreibung von einer Laterne.",
      "exp": "Eine Blesse verläuft entlang des Nasenrückens; bedeckt das Weiß zusätzlich Augen und Wangen, spricht man in der Pferdebeschreibung von einer Laterne."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wo genau befindet sich bei einem Pferd das kleine weiße Kopfabzeichen namens Schnippe?",
      "a": [
        "Mittig zwischen beiden Ohren",
        "Direkt über dem linken Auge",
        "Zwischen oder an den Nüstern",
        "Am unteren Rand der Ganasche"
      ],
      "correctIndex": 2,
      "explanation": "Die Schnippe ist ein isolierter weißer Fleck auf der Oberlippe oder zwischen den Nüstern und tritt oft zusammen mit einem Stern auf der Stirn auf.",
      "exp": "Die Schnippe ist ein isolierter weißer Fleck auf der Oberlippe oder zwischen den Nüstern und tritt oft zusammen mit einem Stern auf der Stirn auf."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Pferderasse verdankt ihren Namen kurzen Sprintrennen über exakt eine Viertelmeile im historischen Nordamerika?",
      "a": [
        "American Saddlebred",
        "Tennessee Walking Horse",
        "Standardbred Traber",
        "American Quarter Horse"
      ],
      "correctIndex": 3,
      "explanation": "Auf der Viertelmeile (rund 402 Meter) erreicht das muskulöse Quarter Horse explosionsartige Antritte und zählt heute zu den zahlenmäßig größten Rassen der Welt.",
      "exp": "Auf der Viertelmeile (rund 402 Meter) erreicht das muskulöse Quarter Horse explosionsartige Antritte und zählt heute zu den zahlenmäßig größten Rassen der Welt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Eigenschaft ist für reinrassige Friesen im niederländischen Stammbuch (KFPS) bei der Fellfarbe strikt vorgeschrieben?",
      "a": [
        "Rappe ohne weiße Beinabzeichen",
        "Dunkelbraun mit kleiner Flocke",
        "Rappe mit vier weißen Fesseln",
        "Schimmel oder Kohlfuchs erlaubt"
      ],
      "correctIndex": 0,
      "explanation": "Das KFPS lässt ausschließlich Rappen zu; erlaubt ist höchstens ein winziger weißer Stern bis drei Zentimeter Durchmesser auf der Stirn, bei Hengsten nicht einmal das.",
      "exp": "Das KFPS lässt ausschließlich Rappen zu; erlaubt ist höchstens ein winziger weißer Stern bis drei Zentimeter Durchmesser auf der Stirn, bei Hengsten nicht einmal das."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche alte deutsche Kaltblutrasse stammt ursprünglich aus dem Südwesten Deutschlands und fällt durch dunkle Fuchsfarbe mit hellem Langhaar auf?",
      "a": [
        "Rheinisch-Deutsches Kaltblut",
        "Schwarzwälder Kaltblut",
        "Schleswiger Kaltblut",
        "Süddeutsches Kaltblut"
      ],
      "correctIndex": 1,
      "explanation": "Der Schwarzwälder Fuchs ist ein wendiges, leichtfuttriges Waldarbeitspferd mit markantem flachsfarbenem Langhaar und wird heute im Haupt- und Landgestüt Marbach erhalten.",
      "exp": "Der Schwarzwälder Fuchs ist ein wendiges, leichtfuttriges Waldarbeitspferd mit markantem flachsfarbenem Langhaar und wird heute im Haupt- und Landgestüt Marbach erhalten."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches traditionsreiche Gestüt in Baden-Württemberg ist das älteste noch bestehende staatliche Gestüt Deutschlands?",
      "a": [
        "Landgestüt Warendorf",
        "Landgestüt Celle",
        "Landgestüt Marbach",
        "Hauptgestüt Graditz"
      ],
      "correctIndex": 2,
      "explanation": "Marbach auf der Schwäbischen Alb wurde erstmals 1514 urkundlich als Hofgestüt erwähnt und beherbergt bis heute eine bedeutende Weil-Marbacher Vollblutaraberherde.",
      "exp": "Marbach auf der Schwäbischen Alb wurde erstmals 1514 urkundlich als Hofgestüt erwähnt und beherbergt bis heute eine bedeutende Weil-Marbacher Vollblutaraberherde."
    },
    {
      "cat": "pferde_rassen",
      "q": "Was zeigt das historische Brandzeichen des Holsteiner Verbandes in seinem grafischen Umriss?",
      "a": [
        "Zwei gekreuzte Pferdeköpfe",
        "Einen steigenden Sachsenross-Umriss",
        "Eine stilisierte Kaiserkrone",
        "Ein stilisiertes Schild mit H"
      ],
      "correctIndex": 3,
      "explanation": "Das Holsteiner Zeichen verbindet das stilisierte Nesselblatt-Schild mit einer Krone und dem Buchstaben H – ein Symbol der jahrhundertealten Zucht in Schleswig-Holstein.",
      "exp": "Das Holsteiner Zeichen verbindet das stilisierte Nesselblatt-Schild mit einer Krone und dem Buchstaben H – ein Symbol der jahrhundertealten Zucht in Schleswig-Holstein."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Methode ersetzte in Deutschland ab 2019 nach dem Verbot des unbetäubten Schenkelbrandes die verpflichtende Kennzeichnung von Fohlen?",
      "a": [
        "Mikrochip-Transponder im Hals",
        "Tätowierung an der Unterlippe",
        "Kaltbrand mit Stickstoff-Eisen",
        "Hufbrand am linken Vorderhuf"
      ],
      "correctIndex": 0,
      "explanation": "Seit 2019 ist der Heißbrand ohne Betäubung in Deutschland tierschutzrechtlich verboten; jedes Fohlen erhält stattdessen einen ISO-Transponder in die linke Halsseite.",
      "exp": "Seit 2019 ist der Heißbrand ohne Betäubung in Deutschland tierschutzrechtlich verboten; jedes Fohlen erhält stattdessen einen ISO-Transponder in die linke Halsseite."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche asiatische Wüstenrasse ist berühmt für ihren schlanken Körperbau und einen einzigartigen metallischen Fellglanz?",
      "a": [
        "Karabagh-Pferd",
        "Achal-Tekkiner",
        "Kabardiner-Ross",
        "Russisches Donpferd"
      ],
      "correctIndex": 1,
      "explanation": "Der Achal-Tekkiner stammt aus Turkmenistan; seine besondere Haarstruktur bricht das Licht so, dass vor allem Falben und Palominos wie poliertes Gold schimmern.",
      "exp": "Der Achal-Tekkiner stammt aus Turkmenistan; seine besondere Haarstruktur bricht das Licht so, dass vor allem Falben und Palominos wie poliertes Gold schimmern."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher Unterschied trennt das Spanische Pferd (Pura Raza Española) historisch klar vom portugiesischen Lusitano?",
      "a": [
        "Der Lusitano besitzt fünf Gänge",
        "Der PRE ist ausschließlich ein Schimmel",
        "Seit 1966 führen beide getrennte Stutbücher",
        "Der PRE stammt direkt von Kaltblütern ab"
      ],
      "correctIndex": 2,
      "explanation": "Beide teilen iberische Wurzeln, doch 1966 wurde das portugiesische Stutbuch offiziell getrennt; Lusitanos wurden stark auf Wendigkeit im berittenen Stierkampf selektiert.",
      "exp": "Beide teilen iberische Wurzeln, doch 1966 wurde das portugiesische Stutbuch offiziell getrennt; Lusitanos wurden stark auf Wendigkeit im berittenen Stierkampf selektiert."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche britische Kaltblutrasse zählt zu den größten Pferderassen der Welt und erreicht oft über 1,80 Meter Stockmaß?",
      "a": [
        "Suffolk Punch",
        "Percheron",
        "Ardenner",
        "Shire Horse"
      ],
      "correctIndex": 3,
      "explanation": "Das englische Shire Horse überragt mit kräftigem Kötenbehang regelmäßig die 1,80-Meter-Marke; der legendäre Wallach Sampson maß im 19. Jahrhundert sogar 2,19 Meter.",
      "exp": "Das englische Shire Horse überragt mit kräftigem Kötenbehang regelmäßig die 1,80-Meter-Marke; der legendäre Wallach Sampson maß im 19. Jahrhundert sogar 2,19 Meter."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche südamerikanische Gangpferderasse ist für ihren extrem schnellen, gleichmäßigen Viertakt mit minimaler Reiterbewegung bekannt?",
      "a": [
        "Paso Fino",
        "Criollo",
        "Falabella",
        "Mustang"
      ],
      "correctIndex": 0,
      "explanation": "Der Paso Fino aus Kolumbien und Puerto Rico zeigt seinen lateralen Viertakt in drei Tempi (Classic Fino, Paso Corto, Paso Largo) nahezu ohne Erschütterung im Sattel.",
      "exp": "Der Paso Fino aus Kolumbien und Puerto Rico zeigt seinen lateralen Viertakt in drei Tempi (Classic Fino, Paso Corto, Paso Largo) nahezu ohne Erschütterung im Sattel."
    },
    {
      "cat": "pferde_rassen",
      "q": "Aus welcher traditionellen Zuchtregion stammt das kleine, robuste Fjordpferd mit seiner zweifarbigen Stehmähne?",
      "a": [
        "Schottisches Hochland",
        "Westküste Norwegens",
        "Nördliches Island",
        "Südliches Schweden"
      ],
      "correctIndex": 1,
      "explanation": "Die typische Stehmähne des Norwegischen Fjordpferdes wird im Bogen geschoren, sodass der dunkle Mittelstreifen den hellen äußeren Rand wirkungsvoll überragt.",
      "exp": "Die typische Stehmähne des Norwegischen Fjordpferdes wird im Bogen geschoren, sodass der dunkle Mittelstreifen den hellen äußeren Rand wirkungsvoll überragt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher historische Hengst aus dem Jahr 1874 gilt als alleiniger Stammvater aller heute anerkannten Haflinger?",
      "a": [
        "Nervous",
        "El Bedavi",
        "Folie",
        "Bajar"
      ],
      "correctIndex": 2,
      "explanation": "Der goldfuchsfarbene Hengst 249 Folie wurde 1874 im Südtiroler Schluderns geboren; alle sieben heutigen Haflinger-Hengstlinien gehen in gerader Linie auf ihn zurück.",
      "exp": "Der goldfuchsfarbene Hengst 249 Folie wurde 1874 im Südtiroler Schluderns geboren; alle sieben heutigen Haflinger-Hengstlinien gehen in gerader Linie auf ihn zurück."
    },
    {
      "cat": "pferde_rassen",
      "q": "In wie viele offizielle Sektionen (A, B, C und D) gliedert sich das Zuchtbuch der britischen Welsh-Ponys?",
      "a": [
        "Zwei Sektionen nach Gangart",
        "Drei Sektionen nach Fellfarbe",
        "Fünf Sektionen nach Zuchtregion",
        "Vier Sektionen nach Größe und Typ"
      ],
      "correctIndex": 3,
      "explanation": "Sektion A (Welsh Mountain, bis 121,9 cm), Sektion B (Reitponytyp), Sektion C (Cob-Typ) und Sektion D (Welsh Cob ohne oberes Größenlimit) decken ein breites Spektrum ab.",
      "exp": "Sektion A (Welsh Mountain, bis 121,9 cm), Sektion B (Reitponytyp), Sektion C (Cob-Typ) und Sektion D (Welsh Cob ohne oberes Größenlimit) decken ein breites Spektrum ab."
    },
    {
      "cat": "pferde_rassen",
      "q": "Bis zu welchem offiziellen Stockmaß gilt ein Pferd gemäß den Richtlinien der FEI und FN als Pony?",
      "a": [
        "Bis 148 Zentimeter ohne Eisen",
        "Bis 142 Zentimeter ohne Eisen",
        "Bis 152 Zentimeter ohne Eisen",
        "Bis 145 Zentimeter ohne Eisen"
      ],
      "correctIndex": 0,
      "explanation": "Das offizielle Pony-Endmaß beträgt 148 cm barhuf; mit Hufeisen gewährt das Turnierreglement eine Toleranz von einem Zentimeter (149 cm).",
      "exp": "Das offizielle Pony-Endmaß beträgt 148 cm barhuf; mit Hufeisen gewährt das Turnierreglement eine Toleranz von einem Zentimeter (149 cm)."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche berühmte Wildpferdebahn im Münsterland beherbergt Deutschlands einzige seit dem Mittelalter nachgewiesene Wildpferdeherde?",
      "a": [
        "Senne bei Paderborn",
        "Merfelder Bruch bei Dülmen",
        "Lüneburger Heide bei Celle",
        "Schorfheide in Brandenburg"
      ],
      "correctIndex": 1,
      "explanation": "Im Merfelder Bruch leben die Dülmener Wildpferde unter der Obhut der Herzöge von Croÿ; einmal jährlich findet der traditionelle Wildpferdefang der Junghengste statt.",
      "exp": "Im Merfelder Bruch leben die Dülmener Wildpferde unter der Obhut der Herzöge von Croÿ; einmal jährlich findet der traditionelle Wildpferdefang der Junghengste statt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche nordamerikanische Pferderasse ist berühmt für ihre typische Tigerscheckung samt gestreiften Hufen und sichtbarer weißer Lederhaut am Auge?",
      "a": [
        "American Paint Horse",
        "Pinto",
        "Appaloosa",
        "Colorado Ranger"
      ],
      "correctIndex": 2,
      "explanation": "Der Appaloosa wurde ursprünglich vom Stamm der Nez Percé gezüchtet; neben dem Leopard-Komplex-Muster sind Krötenmaul, Menschenauge und gestreifte Hufe charakteristisch.",
      "exp": "Der Appaloosa wurde ursprünglich vom Stamm der Nez Percé gezüchtet; neben dem Leopard-Komplex-Muster sind Krötenmaul, Menschenauge und gestreifte Hufe charakteristisch."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Scheckungsart zeichnet sich durch weiße Flecken aus, die häufig die Rückenlinie kreuzen und meist weiße Beine hervorbringen?",
      "a": [
        "Frame Overo",
        "Splashed White",
        "Sabino",
        "Tobiano"
      ],
      "correctIndex": 3,
      "explanation": "Tobiano-Schecken haben klar begrenzte, rundliche Flecken, meist einen dunkel gefärbten Kopf und weiße Beine – im Gegensatz zum Overo überschreitet das Weiß regelmäßig den Rücken.",
      "exp": "Tobiano-Schecken haben klar begrenzte, rundliche Flecken, meist einen dunkel gefärbten Kopf und weiße Beine – im Gegensatz zum Overo überschreitet das Weiß regelmäßig den Rücken."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche gefährliche Erbkrankheit droht Fohlen, wenn zwei Träger des Frame-Overo-Gens miteinander verpaart werden?",
      "a": [
        "Overo Lethal White Syndrome",
        "Polysaccharid-Speicher-Myopathie",
        "Hereditäre Regionale Hautasthenie",
        "Hyperkaliämische Periodische Paralyse"
      ],
      "correctIndex": 0,
      "explanation": "Homozygote Frame-Overo-Fohlen werden reinweiß mit unterentwickelten Darmnerven geboren und überleben nicht; ein einfacher Gentest vor der Anpaarung verhindert dies zuverlässig.",
      "exp": "Homozygote Frame-Overo-Fohlen werden reinweiß mit unterentwickelten Darmnerven geboren und überleben nicht; ein einfacher Gentest vor der Anpaarung verhindert dies zuverlässig."
    },
    {
      "cat": "pferde_rassen",
      "q": "Was unterscheidet genetisch einen echten Stichelhaarigen (Roan) von einem gewöhnlichen Schimmel?",
      "a": [
        "Roans besitzen immer blaue Augen",
        "Roans schimmeln nicht weiter aus",
        "Roans werden völlig weiß geboren",
        "Roans haben keine schwarzen Beine"
      ],
      "correctIndex": 1,
      "explanation": "Beim Roan bleiben Kopf, Beine, Mähne und Schweif dunkel, während weiße Haare dauerhaft ins Körperhaar eingestreut sind – anders als beim Schimmel wird das Pferd im Alter nicht weißer.",
      "exp": "Beim Roan bleiben Kopf, Beine, Mähne und Schweif dunkel, während weiße Haare dauerhaft ins Körperhaar eingestreut sind – anders als beim Schimmel wird das Pferd im Alter nicht weißer."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches Merkmal verleiht dem Vollblutaraber sein charakteristisches Profil am Schädel?",
      "a": [
        "Ein stark ausgeprägter Ramskopf",
        "Ein breiter quadratischer Nasenrücken",
        "Ein konkav geschwungener Hechtkopf",
        "Ein nach vorn gewölbter Schafskopf"
      ],
      "correctIndex": 2,
      "explanation": "Der edle Hechtkopf (Jibbah) mit gewölbter Stirn, großen Nüstern und trockenen Ganaschen gehört neben der hohen Schweifhaltung zu den bekanntesten Rassemerkmalen des Arabers.",
      "exp": "Der edle Hechtkopf (Jibbah) mit gewölbter Stirn, großen Nüstern und trockenen Ganaschen gehört neben der hohen Schweifhaltung zu den bekanntesten Rassemerkmalen des Arabers."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche tschechische Barockrasse gilt als eine der ältesten noch erhaltenen Karossierpferderassen Europas und wird nur als Schimmel oder Rappe gezüchtet?",
      "a": [
        "Knabstrupper",
        "Frederiksborger",
        "Orlow-Traber",
        "Altkladruber"
      ],
      "correctIndex": 3,
      "explanation": "Das Nationalgestüt Kladruby nad Labem zählt seit 2019 zum UNESCO-Welterbe; Altkladruber waren die imposanten Gala-Kutschpferde des Wiener Kaiserhofs mit markantem Ramskopf.",
      "exp": "Das Nationalgestüt Kladruby nad Labem zählt seit 2019 zum UNESCO-Welterbe; Altkladruber waren die imposanten Gala-Kutschpferde des Wiener Kaiserhofs mit markantem Ramskopf."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wofür steht die in der internationalen Sportpferdezucht weltberühmte Abkürzung KWPN?",
      "a": [
        "Königlich Niederländisches Warmblut-Stutbuch",
        "Kontinentales Warmblut-Pferde-Netzwerk",
        "Königliches Westfälisches Pferde-Nachzuchtwerk",
        "Kuratorium für Warmblut-Prüfungen Nordeuropa"
      ],
      "correctIndex": 0,
      "explanation": "„Koninklijk Warmbloed Paardenstamboek Nederland“ gehört mit getrennten Zuchtrichtungen für Dressur, Springen, Gelderländer und Tuigpaard zu den erfolgreichsten Sportpferdezuchten.",
      "exp": "„Koninklijk Warmbloed Paardenstamboek Nederland“ gehört mit getrennten Zuchtrichtungen für Dressur, Springen, Gelderländer und Tuigpaard zu den erfolgreichsten Sportpferdezuchten."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher deutsche Sportpferde-Zuchtverband entstand 2003 als gemeinsame Dachmarke der süddeutschen Verbände von Bayern bis Sachsen?",
      "a": [
        "Hannoveraner Verband",
        "Deutsches Sportpferd",
        "Rheinisches Pferdestammbuch",
        "Trakehner Verband"
      ],
      "correctIndex": 1,
      "explanation": "Unter dem Kürzel DSP (Deutsches Sportpferd) bündeln unter anderem Bayern, Baden-Württemberg, Brandenburg-Anhalt, Rheinland-Pfalz-Saar und Sachsen-Thüringen ihre Sportpferdezucht.",
      "exp": "Unter dem Kürzel DSP (Deutsches Sportpferd) bündeln unter anderem Bayern, Baden-Württemberg, Brandenburg-Anhalt, Rheinland-Pfalz-Saar und Sachsen-Thüringen ihre Sportpferdezucht."
    },
    {
      "cat": "pferde_rassen",
      "q": "Was bezeichnet man in der Pferdezucht mit dem Fachbegriff Körung?",
      "a": [
        "Die erste Impfung eines Fohlens",
        "Das Einreiten eines dreijährigen Pferdes",
        "Die Zuchtzulassungsprüfung für Junghengste",
        "Die Bewertung eines Reitstalls durch Prüfer"
      ],
      "correctIndex": 2,
      "explanation": "Bei einer Körung prüft eine Kommission Exterieur, Grundgangarten, Freispringen und Gesundheit junger Hengste, um die besten Vererber für das jeweilige Zuchtbuch auszuwählen.",
      "exp": "Bei einer Körung prüft eine Kommission Exterieur, Grundgangarten, Freispringen und Gesundheit junger Hengste, um die besten Vererber für das jeweilige Zuchtbuch auszuwählen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Rolle übernimmt ein sogenannter Veredler in der klassischen Warmblutzucht?",
      "a": [
        "Er steigert allein das Körpergewicht",
        "Er garantiert eine weiße Fellfarbe",
        "Er senkt das Stockmaß unter 148 cm",
        "Er bringt Härte, Adel und Ausdauer ein"
      ],
      "correctIndex": 3,
      "explanation": "Vor allem Englische Vollblüter, Araber, Anglo-Araber oder Trakehner werden als Veredler eingesetzt, um Blutanschluss, Leichtfüßigkeit, Leistungsbereitschaft und Nervstärke zu fördern.",
      "exp": "Vor allem Englische Vollblüter, Araber, Anglo-Araber oder Trakehner werden als Veredler eingesetzt, um Blutanschluss, Leichtfüßigkeit, Leistungsbereitschaft und Nervstärke zu fördern."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche irische Ponyrasse ist berühmt für ihr enormes Springvermögen und stammt aus einer rauen Küstenregion im Westen Irlands?",
      "a": [
        "Connemara Pony",
        "Dartmoor Pony",
        "New Forest Pony",
        "Highland Pony"
      ],
      "correctIndex": 0,
      "explanation": "Das Connemara Pony verbindet Trittsicherheit, Härte und außergewöhnliche Springkraft; viele internationale Pony-Europameister im Springen und in der Vielseitigkeit tragen Connemara-Blut.",
      "exp": "Das Connemara Pony verbindet Trittsicherheit, Härte und außergewöhnliche Springkraft; viele internationale Pony-Europameister im Springen und in der Vielseitigkeit tragen Connemara-Blut."
    },
    {
      "cat": "pferde_rassen",
      "q": "Aus welcher französischen Sumpflandschaft im Rhônedelta stammen die robusten, erst dunkel geborenen und später weißen Camargue-Pferde?",
      "a": [
        "Normandie",
        "Provence",
        "Bretagne",
        "Auvergne"
      ],
      "correctIndex": 1,
      "explanation": "Die halbwild lebenden Camargue-Pferde sind bis heute treue Arbeitspartner der Gardians (Rinderhirten) in den Salzwiesen Südfrankreichs und kommen mit salzhaltiger Vegetation zurecht.",
      "exp": "Die halbwild lebenden Camargue-Pferde sind bis heute treue Arbeitspartner der Gardians (Rinderhirten) in den Salzwiesen Südfrankreichs und kommen mit salzhaltiger Vegetation zurecht."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche schottische Kaltblutrasse ist weltweit als imposantes Gespannpferd mit hohem weißen Beinabzeichen und üppigem Behang bekannt?",
      "a": [
        "Boulonnais",
        "Belgisches Kaltblut",
        "Clydesdale",
        "Noriker"
      ],
      "correctIndex": 2,
      "explanation": "Das Clydesdale stammt aus dem Tal des Flusses Clyde in Schottland und wurde durch die markanten achtspännigen Brauereigespanne auch international zur Kult-Rasse.",
      "exp": "Das Clydesdale stammt aus dem Tal des Flusses Clyde in Schottland und wurde durch die markanten achtspännigen Brauereigespanne auch international zur Kult-Rasse."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Kreuzung brachte ab den 1980er Jahren im Rheinland die junge deutsche Gangpferderasse Aegidienberger hervor?",
      "a": [
        "Hannoveraner und Andalusier",
        "Haflinger und Friese",
        "Quarter Horse und Araber",
        "Isländer und Paso Peruano"
      ],
      "correctIndex": 3,
      "explanation": "Walter Feldmann züchtete den Aegidienberger im Siebengebirge mit dem Ziel, die Robustheit des Isländers mit der Größe und dem eleganten Tölt des Paso Peruano zu verbinden.",
      "exp": "Walter Feldmann züchtete den Aegidienberger im Siebengebirge mit dem Ziel, die Robustheit des Isländers mit der Größe und dem eleganten Tölt des Paso Peruano zu verbinden."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wodurch unterscheidet sich ein Shagya-Araber typischerweise von einem reinen Vollblutaraber?",
      "a": [
        "Größerer Rahmen und stärkeres Fundament",
        "Vorgeschriebene Rappscheckung im Zuchtbuch",
        "Kleineres Ponymaß unter 140 Zentimetern",
        "Zuchtursprung auf der Arabischen Halbinsel"
      ],
      "correctIndex": 0,
      "explanation": "Der Shagya-Araber entstand ab 1789 im ungarischen Staatsgestüt Bábolna aus orientalischen Hengsten und heimischen Stuten – als eleganter, aber kräftigerer Reit- und Fahrtyp.",
      "exp": "Der Shagya-Araber entstand ab 1789 im ungarischen Staatsgestüt Bábolna aus orientalischen Hengsten und heimischen Stuten – als eleganter, aber kräftigerer Reit- und Fahrtyp."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches Pigment-Gen (Silver / Windfarben) hellt bei Rappen und Braunen vor allem Mähne und Schweif silbrig auf, zeigt bei Füchsen aber keine sichtbare Wirkung?",
      "a": [
        "Agouti-Gen",
        "Silver-Gen",
        "Sabino-Gen",
        "Champagne-Gen"
      ],
      "correctIndex": 1,
      "explanation": "Das Silver-Gen (PMEL17) beeinflusst ausschließlich schwarzes Eumelanin; Füchse können es unbemerkt tragen und vererben, während Rappen damit zu schokoladenfarbenen Windfarbenen werden.",
      "exp": "Das Silver-Gen (PMEL17) beeinflusst ausschließlich schwarzes Eumelanin; Füchse können es unbemerkt tragen und vererben, während Rappen damit zu schokoladenfarbenen Windfarbenen werden."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches US-amerikanische Gangpferd aus Kentucky ist besonders berühmt für seine charakteristische windfarbene (chocolate-silver) Fellfarbe?",
      "a": [
        "Morgan Horse",
        "Missouri Foxtrotter",
        "Rocky Mountain Horse",
        "Kentucky Mountain Pony"
      ],
      "correctIndex": 2,
      "explanation": "Obwohl alle Einfarben erlaubt sind, gilt Schokoladenbraun mit flachsblonder Mähne – genetisch ein windfarbener Rappe – als das unverwechselbare Markenzeichen des Rocky Mountain Horse.",
      "exp": "Obwohl alle Einfarben erlaubt sind, gilt Schokoladenbraun mit flachsblonder Mähne – genetisch ein windfarbener Rappe – als das unverwechselbare Markenzeichen des Rocky Mountain Horse."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Funktion erfüllt das Agouti-Gen (A) in der Farbgenetik der Pferde?",
      "a": [
        "Es erzeugt runde weiße Bauchflecken",
        "Es lässt dunkle Pferde früh ergrauen",
        "Es verdünnt rotes Haar zu Goldgelb",
        "Es begrenzt Schwarz auf die Langhaare"
      ],
      "correctIndex": 3,
      "explanation": "Ist schwarzes Pigment vorhanden (E_), beschränkt das dominante Agouti-Gen das Schwarz auf Mähne, Schweif, Ohrspitzen und Beine – aus einem genetischen Rappen wird so ein Brauner.",
      "exp": "Ist schwarzes Pigment vorhanden (E_), beschränkt das dominante Agouti-Gen das Schwarz auf Mähne, Schweif, Ohrspitzen und Beine – aus einem genetischen Rappen wird so ein Brauner."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man in der Pferdebeschreibung ein Auge mit blauer, pigmentloser Iris, das häufig bei Schecken oder großen Laternen vorkommt?",
      "a": [
        "Glasauge oder Birkauge",
        "Katzenauge oder Perlauge",
        "Mondauge oder Nachtauge",
        "Bernsteinauge oder Fuchsauge"
      ],
      "correctIndex": 0,
      "explanation": "Ein Glasauge (oder Fischauge) ist eine harmlose Pigmentvariante der Iris und schränkt das Sehvermögen des Pferdes nicht ein – anders als die Augenkrankheit Periodische Augenentzündung.",
      "exp": "Ein Glasauge (oder Fischauge) ist eine harmlose Pigmentvariante der Iris und schränkt das Sehvermögen des Pferdes nicht ein – anders als die Augenkrankheit Periodische Augenentzündung."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche österreichisch-süddeutsche Kaltblutrasse wird traditionell in fünf Hengstlinien gezüchtet und ist auch als Tigerschecke (Mohrenkopf oder Tiger) bekannt?",
      "a": [
        "Schleswiger",
        "Noriker",
        "Percheron",
        "Breton"
      ],
      "correctIndex": 1,
      "explanation": "Der trittsichere Alpenkaltblüter Noriker (in Bayern oft als Süddeutsches Kaltblut geführt) glänzt durch enorme Farbvielfalt inklusive Mohrenköpfen und Tigerschecken.",
      "exp": "Der trittsichere Alpenkaltblüter Noriker (in Bayern oft als Süddeutsches Kaltblut geführt) glänzt durch enorme Farbvielfalt inklusive Mohrenköpfen und Tigerschecken."
    },
    {
      "cat": "pferde_rassen",
      "q": "Was versteht man in der Pferdezucht unter dem Begriff „Blutanschluss“ oder „Veredlungsgrad“?",
      "a": [
        "Die durchschnittliche Pulsfrequenz im Galopp",
        "Die Pflicht zur Blutgruppenanalyse bei Fohlen",
        "Den prozentualen Anteil von Vollblut im Pedigree",
        "Den Eisenwert im Blutbild einer Zuchtstute"
      ],
      "correctIndex": 2,
      "explanation": "Ein hoher Vollblutanteil im Pedigree (etwa über Englisches Vollblut oder Anglo-Araber) ist besonders bei Vielseitigkeitspferden begehrt, weil er Galoppiervermögen und Ausdauer stärkt.",
      "exp": "Ein hoher Vollblutanteil im Pedigree (etwa über Englisches Vollblut oder Anglo-Araber) ist besonders bei Vielseitigkeitspferden begehrt, weil er Galoppiervermögen und Ausdauer stärkt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher Unterschied besteht züchterisch zwischen einem American Paint Horse und einem Pinto?",
      "a": [
        "Pintos sind ausschließlich Ponys unter 145 cm",
        "Paint Horses tragen niemals braune Flecken",
        "Pintos stammen immer von Arabern ab",
        "Paint Horse ist eine Rasse, Pinto eine Farbe"
      ],
      "correctIndex": 3,
      "explanation": "Ein American Paint Horse benötigt nachweisbare Quarter-Horse-, Vollblut- oder Paint-Horse-Abstammung, während „Pinto“ schlicht ein Scheckpferd nahezu jeder beliebigen Rasse beschreibt.",
      "exp": "Ein American Paint Horse benötigt nachweisbare Quarter-Horse-, Vollblut- oder Paint-Horse-Abstammung, während „Pinto“ schlicht ein Scheckpferd nahezu jeder beliebigen Rasse beschreibt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche traditionsreiche französische Warmblutrasse dominiert seit Jahrzehnten besonders im internationalen Springsport und in der Vielseitigkeit?",
      "a": [
        "Selle Français",
        "Trotteur Français",
        "Anglo-Normanne",
        "Cheval de Mérens"
      ],
      "correctIndex": 0,
      "explanation": "Das Selle Français entstand 1958 aus regionalen Halbblutzuchten wie dem Anglo-Normannen; legendäre Vererber wie Almé Z, Galoubet A und Diamant de Semilly prägten die Weltzucht.",
      "exp": "Das Selle Français entstand 1958 aus regionalen Halbblutzuchten wie dem Anglo-Normannen; legendäre Vererber wie Almé Z, Galoubet A und Diamant de Semilly prägten die Weltzucht."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man einen Fuchs mit sehr dunklem, fast schokoladenbraunem bis schwärzlichem Deckhaar?",
      "a": [
        "Rappfalbe",
        "Kohlfuchs",
        "Mausfalbe",
        "Stichelfuchs"
      ],
      "correctIndex": 1,
      "explanation": "Ein Kohlfuchs (oder Schwarzfuchs) wirkt auf den ersten Blick fast wie ein Rappe, trägt aber genetisch kein schwarzes Pigment – oft verraten rötliche Haare an Flanken und Nüstern die Fuchsfarbe.",
      "exp": "Ein Kohlfuchs (oder Schwarzfuchs) wirkt auf den ersten Blick fast wie ein Rappe, trägt aber genetisch kein schwarzes Pigment – oft verraten rötliche Haare an Flanken und Nüstern die Fuchsfarbe."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche alte britische Ponyrasse gilt als eine der genetisch ursprünglichsten Europas und fällt durch ihr typisches „Mehlmaul“ auf?",
      "a": [
        "Shetlandpony",
        "Fellpony",
        "Exmoor-Pony",
        "Dales-Pony"
      ],
      "correctIndex": 2,
      "explanation": "Das Exmoor-Pony aus Südwestengland zeigt ein einheitlich braunes Fell mit hellem Mehlmaul, hellen Ringen um die Augen (Krötenaugen) und einer markanten Winter-Schweifmatte gegen Regen.",
      "exp": "Das Exmoor-Pony aus Südwestengland zeigt ein einheitlich braunes Fell mit hellem Mehlmaul, hellen Ringen um die Augen (Krötenaugen) und einer markanten Winter-Schweifmatte gegen Regen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche berühmte niedersächsische Stadt beherbergt das 1735 von König Georg II. gegründete Landgestüt der Hannoveraner Zucht?",
      "a": [
        "Verden an der Aller",
        "Oldenburg in Oldenburg",
        "Osnabrück am Piesberg",
        "Celle an der Aller"
      ],
      "correctIndex": 3,
      "explanation": "Das Niedersächsische Landgestüt Celle richtet seit 1908 die berühmten Celler Hengstparaden aus, während in Verden der Hauptsitz des Hannoveraner Verbandes mit seinen Auktionen liegt.",
      "exp": "Das Niedersächsische Landgestüt Celle richtet seit 1908 die berühmten Celler Hengstparaden aus, während in Verden der Hauptsitz des Hannoveraner Verbandes mit seinen Auktionen liegt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche nordafrikanische Pferderasse prägte über die Iberische Halbinsel maßgeblich die Entwicklung europäischer Barockpferde?",
      "a": [
        "Berber",
        "Kaspisches Pferd",
        "Marwari",
        "Bashkir Curly"
      ],
      "correctIndex": 0,
      "explanation": "Der ausdauernde, nervenstarke Berber aus dem Maghreb kam ab dem 8. Jahrhundert mit den Mauren nach Spanien und verschmolz dort mit heimischen Pferden zur Grundlage der Iberer.",
      "exp": "Der ausdauernde, nervenstarke Berber aus dem Maghreb kam ab dem 8. Jahrhundert mit den Mauren nach Spanien und verschmolz dort mit heimischen Pferden zur Grundlage der Iberer."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche indische Pferderasse ist sofort an ihren ungewöhnlich nach innen gebogenen, sichelförmigen Ohren zu erkennen?",
      "a": [
        "Manipuri",
        "Marwari",
        "Sorraia",
        "Criollo"
      ],
      "correctIndex": 1,
      "explanation": "Beim Marwari aus Rajasthan biegen sich die Ohrenspitzen so weit nach innen, dass sie sich über dem Genick berühren können – ein Zuchtmerkmal der früheren Rajputen-Fürsten.",
      "exp": "Beim Marwari aus Rajasthan biegen sich die Ohrenspitzen so weit nach innen, dass sie sich über dem Genick berühren können – ein Zuchtmerkmal der früheren Rajputen-Fürsten."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Bezeichnung trägt ein weißes Beinabzeichen, das nur bis zur Fesselbeuge hinaufreicht?",
      "a": [
        "Halbgestiefelt",
        "Hochweiß",
        "Weiße Fessel",
        "Weiße Krone"
      ],
      "correctIndex": 2,
      "explanation": "In der Equidenpass-Beschreibung staffelt man Beinabzeichen von unten nach oben: weißer Ballen, weiße Krone, weiße Fessel, halbweißes/weißes Röhrbein (Socke/Stiefel) bis über das Gelenk.",
      "exp": "In der Equidenpass-Beschreibung staffelt man Beinabzeichen von unten nach oben: weißer Ballen, weiße Krone, weiße Fessel, halbweißes/weißes Röhrbein (Socke/Stiefel) bis über das Gelenk."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher besondere Hautbefund wird bei älteren Schimmeln genetisch bedingt überdurchschnittlich häufig beobachtet?",
      "a": [
        "Chronische Hufknorpelverknöcherung",
        "Erbliche Nachtblindheit beider Augen",
        "Chronische Kreuzverschlag-Neigung",
        "Schimmelmelanome unter der Schweifrübe"
      ],
      "correctIndex": 3,
      "explanation": "Dieselbe Mutation im STX17-Gen, die das fortschreitende Ausschimmeln bewirkt, führt bei schätzungsweise rund 80 Prozent der über 15-jährigen Schimmel zu meist langsam wachsenden Melanomen.",
      "exp": "Dieselbe Mutation im STX17-Gen, die das fortschreitende Ausschimmeln bewirkt, führt bei schätzungsweise rund 80 Prozent der über 15-jährigen Schimmel zu meist langsam wachsenden Melanomen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche argentinische Miniaturpferderasse trägt den Familiennamen ihrer Züchter und erreicht oft weniger als 86 Zentimeter Stockmaß?",
      "a": [
        "Falabella",
        "Shetlandpony",
        "Minishetland",
        "American Miniature"
      ],
      "correctIndex": 0,
      "explanation": "Die Familie Falabella züchtete diese winzigen Pferde im eleganten Kleinpferde- statt Pony-Typ ab dem 19. Jahrhundert nahe Buenos Aires; sie werden nicht geritten, sondern gefahren oder als Begleiter gehalten.",
      "exp": "Die Familie Falabella züchtete diese winzigen Pferde im eleganten Kleinpferde- statt Pony-Typ ab dem 19. Jahrhundert nahe Buenos Aires; sie werden nicht geritten, sondern gefahren oder als Begleiter gehalten."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches Merkmal kennzeichnet das nordamerikanische Bashkir Curly Horse besonders im Winter?",
      "a": [
        "Ein reinweißes Tarnfell im Schnee",
        "Ein dicht gelocktes, krauses Fell",
        "Eine doppelte Reihe langer Wimpern",
        "Ein ausgeprägter Aalstrich am Bauch"
      ],
      "correctIndex": 1,
      "explanation": "Das lockige Fell (KRT25- oder SP6-Mutation) des Curly Horse gilt zudem als vergleichsweise allergenarm, sodass manche Pferdehaarallergiker auf diese Tiere deutlich milder reagieren.",
      "exp": "Das lockige Fell (KRT25- oder SP6-Mutation) des Curly Horse gilt zudem als vergleichsweise allergenarm, sodass manche Pferdehaarallergiker auf diese Tiere deutlich milder reagieren."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche alte dänische Pferderasse ist weltbekannt für ihre auffällige Tigerscheckung und trug früher europäische Könige in die Parade?",
      "a": [
        "Jütländer",
        "Frederiksborger",
        "Knabstrupper",
        "Dänisches Warmblut"
      ],
      "correctIndex": 2,
      "explanation": "Die Knabstrupper-Zucht begann 1812 auf dem dänischen Gut Knabstrup mit der legendären getigerten Stute Flaebehoppen; auch Pippi Langstrumpfs Filmpferd Kleiner Onkel war ein Knabstrupper-Typ.",
      "exp": "Die Knabstrupper-Zucht begann 1812 auf dem dänischen Gut Knabstrup mit der legendären getigerten Stute Flaebehoppen; auch Pippi Langstrumpfs Filmpferd Kleiner Onkel war ein Knabstrupper-Typ."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher Unterschied besteht in der Zuchtpraxis zwischen dem Natursprung und der künstlichen Besamung mit Tiefgefriersperma?",
      "a": [
        "Tiefgefriersperma erzeugt nur Hengstfohlen",
        "Natursprung ist bei Warmblütern verboten",
        "Gefriersperma hält höchstens drei Tage",
        "Gefriersperma ermöglicht weltweite Anpaarung"
      ],
      "correctIndex": 3,
      "explanation": "Während Englische Vollblüter bis heute nur per Natursprung anerkannt werden, erlaubt die Tiefgefrier-Besamung bei Warmblütern den Einsatz von Spitzenhengsten rund um den Globus.",
      "exp": "Während Englische Vollblüter bis heute nur per Natursprung anerkannt werden, erlaubt die Tiefgefrier-Besamung bei Warmblütern den Einsatz von Spitzenhengsten rund um den Globus."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche große Pferdezucht weltweit untersagt bis heute die künstliche Besamung und verlangt für die Eintragung ins Stutbuch zwingend den Natursprung?",
      "a": [
        "Englisches Vollblut",
        "Hannoveraner Warmblut",
        "American Quarter Horse",
        "Deutsches Reitpony"
      ],
      "correctIndex": 0,
      "explanation": "Das General Stud Book und internationale Galopprennsport-Behörden bestehen streng auf dem „live cover“ (Natursprung), um den Genpool vor extremer Übernutzung einzelner Deckhengste zu schützen.",
      "exp": "Das General Stud Book und internationale Galopprennsport-Behörden bestehen streng auf dem „live cover“ (Natursprung), um den Genpool vor extremer Übernutzung einzelner Deckhengste zu schützen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man einen genetischen Rappen, der durch ein einfaches Dun-Gen (Falbgen) ein rauchgraues Körperhaar mit schwarzem Aalstrich bekommt?",
      "a": [
        "Apfelschimmel",
        "Mausfalbe",
        "Rappschecke",
        "Dunkelbrauner"
      ],
      "correctIndex": 1,
      "explanation": "Der Mausfalbe (englisch Grullo oder Blue Dun) besitzt schiefer- bis aschgraues Deckhaar, tiefschwarze Beine, Gesichtsmaske und Aalstrich – besonders bekannt bei Quarter Horses, Dülmenern und Sorraias.",
      "exp": "Der Mausfalbe (englisch Grullo oder Blue Dun) besitzt schiefer- bis aschgraues Deckhaar, tiefschwarze Beine, Gesichtsmaske und Aalstrich – besonders bekannt bei Quarter Horses, Dülmenern und Sorraias."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche traditionsreiche russische Traberrasse wurde im späten 18. Jahrhundert von Graf Alexei Orlow gezüchtet und ist meist ein edler Schimmel?",
      "a": [
        "Budjonny-Pferd",
        "Tersker-Pferd",
        "Orlow-Traber",
        "Wjatka-Pony"
      ],
      "correctIndex": 2,
      "explanation": "Der Orlow-Traber entstand durch Kreuzung des Araberhengstes Smetanka mit holländischen und dänischen Stuten und wurde berühmt als elegantes, schnelles Kutsch- und Troikapferd.",
      "exp": "Der Orlow-Traber entstand durch Kreuzung des Araberhengstes Smetanka mit holländischen und dänischen Stuten und wurde berühmt als elegantes, schnelles Kutsch- und Troikapferd."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welcher US-amerikanische Hengst namens „Figure“ wurde im späten 18. Jahrhundert zum alleinigen Stammvater der ersten eigenständigen US-Pferderasse?",
      "a": [
        "Messenger",
        "Hambletonian",
        "Steel Dust",
        "Justin Morgan"
      ],
      "correctIndex": 3,
      "explanation": "Der kleine, enorm starke Hengst Figure trug später den Namen seines Besitzers Justin Morgan und begründete das vielseitige Morgan Horse, das auch viele andere US-Rassen prägte.",
      "exp": "Der kleine, enorm starke Hengst Figure trug später den Namen seines Besitzers Justin Morgan und begründete das vielseitige Morgan Horse, das auch viele andere US-Rassen prägte."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wofür steht die Abkürzung „xx“ hinter dem Namen eines Pferdes in einer Abstammungstafel (Pedigree)?",
      "a": [
        "Englisches Vollblut",
        "Arabisches Vollblut",
        "Französischer Traber",
        "Ungarischer Shagya"
      ],
      "correctIndex": 0,
      "explanation": "In Pedigrees kennzeichnen Kürzel die Rassezugehörigkeit von Veredlern: „xx“ steht für Englisches Vollblut, „ox“ für Vollblutaraber und „x“ für Anglo-Araber.",
      "exp": "In Pedigrees kennzeichnen Kürzel die Rassezugehörigkeit von Veredlern: „xx“ steht für Englisches Vollblut, „ox“ für Vollblutaraber und „x“ für Anglo-Araber."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche französische Kaltblutrasse aus der Normandie ist überwiegend als Schimmel oder Rappe bekannt und gilt als besonders leichtfüßig?",
      "a": [
        "Comtois",
        "Percheron",
        "Poitevin",
        "Auxois"
      ],
      "correctIndex": 1,
      "explanation": "Der Percheron aus der Region Le Perche trägt historischen Orientaler-Einfluss, wirkt dadurch trockener als manche andere Kaltblüter und war einst weltweit als Zug- und Omnibuspferd gefragt.",
      "exp": "Der Percheron aus der Region Le Perche trägt historischen Orientaler-Einfluss, wirkt dadurch trockener als manche andere Kaltblüter und war einst weltweit als Zug- und Omnibuspferd gefragt."
    },
    {
      "cat": "pferde_rassen",
      "q": "Was bezeichnet man bei einem Pferd mit dem Begriff „Ausschimmeln“ im Laufe seiner Jugendjahre?",
      "a": [
        "Den jahreszeitlichen Fellwechsel im Frühjahr",
        "Das Verblassen schwarzer Haare im Sommer",
        "Das schrittweise Ergrauen bis zum Weiß",
        "Das Auftreten kleiner brauner Fliegenpunkte"
      ],
      "correctIndex": 2,
      "explanation": "Schimmel durchlaufen je nach Grundfarbe Phasen wie Eisenschimmel oder Apfelschimmel, bevor sie fast reinweiß werden; im hohen Alter können kleine rote oder dunkle Punkte (Fliegenschimmel) erscheinen.",
      "exp": "Schimmel durchlaufen je nach Grundfarbe Phasen wie Eisenschimmel oder Apfelschimmel, bevor sie fast reinweiß werden; im hohen Alter können kleine rote oder dunkle Punkte (Fliegenschimmel) erscheinen."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man die Kombination aus rotem und weißem Haar bei einem Schimmel, dessen dunkle Grundfarbe ein Fuchs war?",
      "a": [
        "Rotschimmel",
        "Blauschimmel",
        "Rappschimmel",
        "Braunfalbe"
      ],
      "correctIndex": 0,
      "explanation": "Ein Rotschimmel (oder Fuchsschimmel) wirkt in jungen Jahren rötlich-rosa schattiert, weil sich weiße Schimmelhaare mit der ursprünglichen Fuchsfarbe mischen, bevor er später ebenfalls weiß wird.",
      "exp": "Ein Rotschimmel (oder Fuchsschimmel) wirkt in jungen Jahren rötlich-rosa schattiert, weil sich weiße Schimmelhaare mit der ursprünglichen Fuchsfarbe mischen, bevor er später ebenfalls weiß wird."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche südamerikanische Rasse gilt als extrem ausdauerndes Gaucho-Pferd und muss sich in der berühmten Langstreckenprüfung „Marcha“ bewähren?",
      "a": [
        "Mangalarga Marchador",
        "Criollo",
        "Campolina",
        "Paso Peruano"
      ],
      "correctIndex": 1,
      "explanation": "In der traditionellen „Marcha“ legen Criollos 750 Kilometer in 14 Tagen unter schwerem Reitergewicht zurück – nur mit Weidegras und Wasser als Versorgung.",
      "exp": "In der traditionellen „Marcha“ legen Criollos 750 Kilometer in 14 Tagen unter schwerem Reitergewicht zurück – nur mit Weidegras und Wasser als Versorgung."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches typische Merkmal weist die brasilianische Rasse Mangalarga Marchador in ihrer speziellen Gangart „Marcha“ auf?",
      "a": [
        "Ausschließlich schnellen Rennpass",
        "Hohe Knieaktion im Schwebetrab",
        "Erschütterungsarmen Viertakt im Sattel",
        "Galopp ohne jede Schwebephase"
      ],
      "correctIndex": 2,
      "explanation": "Die Marcha existiert als eher diagonale Marcha Batida und als eher laterale Marcha Picada – beide bieten einen weichen, ermüdungsfreien Sitz auf langen Ritten.",
      "exp": "Die Marcha existiert als eher diagonale Marcha Batida und als eher laterale Marcha Picada – beide bieten einen weichen, ermüdungsfreien Sitz auf langen Ritten."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welche Pferderasse entstand in Deutschland ab den 1960er Jahren gezielt durch Anpaarung von Welsh-, Araber- und Vollbluthengsten an heimische Ponys?",
      "a": [
        "Lewitzer Schecke",
        "Deutsches Classic Pony",
        "Edelbluthaflinger",
        "Deutsches Reitpony"
      ],
      "correctIndex": 3,
      "explanation": "Das Deutsche Reitpony wurde als „Miniatur-Warmblut“ für Kinder und Jugendliche gezüchtet und dominiert heute weltweit den internationalen Pony-Dressur- und Springsport.",
      "exp": "Das Deutsche Reitpony wurde als „Miniatur-Warmblut“ für Kinder und Jugendliche gezüchtet und dominiert heute weltweit den internationalen Pony-Dressur- und Springsport."
    },
    {
      "cat": "pferde_rassen",
      "q": "Worin besteht der genetische Unterschied zwischen einem cremefarbenen Cremello mit blauen Augen und einem echten Albino?",
      "a": [
        "Beim Pferd gibt es keinen echten Albinismus",
        "Albinos haben rote, Cremellos dunkle Augen",
        "Cremellos sind im Sommer immer tiefbraun",
        "Albinos tragen drei Kopien des Cream-Gens"
      ],
      "correctIndex": 0,
      "explanation": "Echter okulo-kutaner Albinismus mit roten Augen wurde beim Pferd wissenschaftlich nie nachgewiesen; cremefarbene Pferde mit rosafarbener Haut und blauen Augen sind meist doppelte Cream-Aufheller.",
      "exp": "Echter okulo-kutaner Albinismus mit roten Augen wurde beim Pferd wissenschaftlich nie nachgewiesen; cremefarbene Pferde mit rosafarbener Haut und blauen Augen sind meist doppelte Cream-Aufheller."
    },
    {
      "cat": "pferde_rassen",
      "q": "Wie nennt man in der Pferdebeschreibung ein rosa-dunkel geflecktes Maul, wie es oft bei Tigerschecken und Appaloosas auftritt?",
      "a": [
        "Mehlmaul",
        "Krötenmaul",
        "Milchmaul",
        "Froschmaul"
      ],
      "correctIndex": 1,
      "explanation": "Die gesprenkelte Haut um Nüstern, Lippen und Augen heißt Krötenmaul (Mottled Skin) und gilt als sicheres Kennzeichen für das Leopard-Komplex-Gen (LP).",
      "exp": "Die gesprenkelte Haut um Nüstern, Lippen und Augen heißt Krötenmaul (Mottled Skin) und gilt als sicheres Kennzeichen für das Leopard-Komplex-Gen (LP).",
    },
    {
      "cat": "pferde_rassen",
      "q": "Welchen Zweck erfüllt die Leistungsprüfung für Zuchtstuten (Stutenleistungsprüfung) in den deutschen Warmblutverbänden?",
      "a": [
        "Prüfung der maximalen Milchleistung",
        "Test auf Renngeschwindigkeit über 1000 Meter",
        "Bewertung von Rittigkeit, Gangarten und Springen",
        "Pflichtnachweis für jeden Freizeit-Ausritt"
      ],
      "correctIndex": 2,
      "explanation": "Bei Feld- oder Stationsprüfungen werden Grundgangarten, Rittigkeit (auch durch Fremdreiter) und Freispringen bewertet – gute Ergebnisse sind Voraussetzung für Titel wie Staatsprämienstute.",
      "exp": "Bei Feld- oder Stationsprüfungen werden Grundgangarten, Rittigkeit (auch durch Fremdreiter) und Freispringen bewertet – gute Ergebnisse sind Voraussetzung für Titel wie Staatsprämienstute."
    },
    {
      "cat": "pferde_rassen",
      "q": "Welches bekannte sächsische Landgestüt nahe Dresden ist bis heute ein wichtiges Zentrum für die Erhaltung des Schweren Warmbluts?",
      "a": [
        "Gestüt Schwaiganger",
        "Gestüt Dillenburg",
        "Gestüt Redefin",
        "Landgestüt Moritzburg"
      ],
      "correctIndex": 3,
      "explanation": "Das 1828 gegründete Landgestüt Moritzburg pflegt neben Reitpferden besonders das Sächsisch-Thüringische Schwere Warmblut, eine traditionsreiche, ruhige Fahr- und Freizeitrasse.",
      "exp": "Das 1828 gegründete Landgestüt Moritzburg pflegt neben Reitpferden besonders das Sächsisch-Thüringische Schwere Warmblut, eine traditionsreiche, ruhige Fahr- und Freizeitrasse."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('pferde_rassen', DATA);
  }
})();
