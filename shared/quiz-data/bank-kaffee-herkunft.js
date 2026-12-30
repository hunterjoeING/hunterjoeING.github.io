// Unified quiz bank for "kaffee_herkunft" (75 questions)
(function () {
  const DATA = [
    {
      "cat": "kaffee_herkunft",
      "q": "Wie viele Chromosomen besitzt Coffea arabica im Vergleich zur diploiden Robusta-Art?",
      "a": [
        "44 Chromosomen (tetraploid)",
        "22 Chromosomen (diploid)",
        "33 Chromosomen (triploid)",
        "66 Chromosomen (hexaploid)"
      ],
      "correctIndex": 0,
      "explanation": "Coffea arabica ist die einzige tetraploide Art der Gattung Coffea und besitzt 44 Chromosomen, während Robusta und fast alle Wildarten diploid mit 22 Chromosomen sind.",
      "exp": "Coffea arabica ist die einzige tetraploide Art der Gattung Coffea und besitzt 44 Chromosomen, während Robusta und fast alle Wildarten diploid mit 22 Chromosomen sind."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie unterscheidet sich der Koffeingehalt von Arabica-Bohnen typischerweise von Robusta-Bohnen?",
      "a": [
        "Arabica hat rund doppelt so viel Koffein",
        "Arabica hat rund halb so viel Koffein",
        "Beide Arten haben exakt gleich viel Koffein",
        "Arabica enthält botanisch gar kein Koffein"
      ],
      "correctIndex": 1,
      "explanation": "Rohbohnen von Coffea arabica enthalten im Schnitt etwa 1,2 bis 1,5 Prozent Koffein, während Coffea canephora (Robusta) auf rund 2,2 bis 2,7 Prozent kommt.",
      "exp": "Rohbohnen von Coffea arabica enthalten im Schnitt etwa 1,2 bis 1,5 Prozent Koffein, während Coffea canephora (Robusta) auf rund 2,2 bis 2,7 Prozent kommt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Zu welcher botanischen Pflanzenfamilie gehört die Kaffeepflanze der Gattung Coffea?",
      "a": [
        "Nachtschattengewächse (Solanaceae)",
        "Hülsenfrüchtler (Fabaceae)",
        "Rötegewächse (Rubiaceae)",
        "Lorbeergewächse (Lauraceae)"
      ],
      "correctIndex": 2,
      "explanation": "Die Gattung Coffea zählt zu den Rötegewächsen (Rubiaceae), zu denen auch der Waldmeister, der Chinarindenbaum und die Gardenie gehören.",
      "exp": "Die Gattung Coffea zählt zu den Rötegewächsen (Rubiaceae), zu denen auch der Waldmeister, der Chinarindenbaum und die Gardenie gehören."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welches äußere Merkmal ist besonders typisch für die seltene Kaffeeart Coffea liberica?",
      "a": [
        "Extrem kleine, kugelrunde Bohnen",
        "Dunkelblaue, weiche Schalenfrüchte",
        "Kriechende Ranken ohne Holzstamm",
        "Sehr große, asymmetrische Bohnen"
      ],
      "correctIndex": 3,
      "explanation": "Coffea liberica wächst zu stattlichen Bäumen heran und bildet auffällig große, spitz zulaufende und oft asymmetrische Bohnen mit markantem, holzig-fruchtigem Aroma.",
      "exp": "Coffea liberica wächst zu stattlichen Bäumen heran und bildet auffällig große, spitz zulaufende und oft asymmetrische Bohnen mit markantem, holzig-fruchtigem Aroma."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie wird die früher eigenständige Art Coffea excelsa in der modernen Botanik eingeordnet?",
      "a": [
        "Als Varietät von Coffea liberica",
        "Als Unterart von Coffea arabica",
        "Als Mutation von Coffea canephora",
        "Als Kreuzung mit Kakaobäumen"
      ],
      "correctIndex": 0,
      "explanation": "Seit 2006 klassifizieren Botaniker Excelsa als Coffea liberica var. dewevrei; im Handel wird der Name Excelsa wegen des säuerlich-fruchtigen Profils aber weiter genutzt.",
      "exp": "Seit 2006 klassifizieren Botaniker Excelsa als Coffea liberica var. dewevrei; im Handel wird der Name Excelsa wegen des säuerlich-fruchtigen Profils aber weiter genutzt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie unterscheiden sich Arabica und Robusta bei der Bestäubung ihrer Blüten?",
      "a": [
        "Arabica braucht zwingend Fledermäuse zur Bestäubung",
        "Arabica ist selbstbestäubend, Robusta fremdbestäubend",
        "Beide Arten vermehren sich nur über Windsporen",
        "Robusta bestäubt sich selbst, Arabica braucht Bienen"
      ],
      "correctIndex": 1,
      "explanation": "Coffea arabica bestäubt sich fast vollständig selbst, was stabile Kultivare ermöglicht; Coffea canephora (Robusta) ist selbstinkompatibel und benötigt Pollen anderer Pflanzen.",
      "exp": "Coffea arabica bestäubt sich fast vollständig selbst, was stabile Kultivare ermöglicht; Coffea canephora (Robusta) ist selbstinkompatibel und benötigt Pollen anderer Pflanzen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie hoch liegt der ungefähre Anteil von Arabica an der weltweiten Kaffeeproduktion?",
      "a": [
        "Rund 15 bis 20 Prozent",
        "Rund 85 bis 95 Prozent",
        "Rund 55 bis 60 Prozent",
        "Rund 30 bis 35 Prozent"
      ],
      "correctIndex": 2,
      "explanation": "Weltweit entfallen etwa 55 bis 60 Prozent der Ernte auf Arabica und rund 40 Prozent auf Robusta, während Liberica und Excelsa zusammen unter zwei Prozent bleiben.",
      "exp": "Weltweit entfallen etwa 55 bis 60 Prozent der Ernte auf Arabica und rund 40 Prozent auf Robusta, während Liberica und Excelsa zusammen unter zwei Prozent bleiben."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Aus der natürlichen Kreuzung welcher zwei Wildarten entstand Coffea arabica vor Jahrtausenden?",
      "a": [
        "Coffea liberica und Coffea racemosa",
        "Coffea stenophylla und Coffea liberica",
        "Coffea eugenioides und Coffea liberica",
        "Coffea canephora und Coffea eugenioides"
      ],
      "correctIndex": 3,
      "explanation": "Genomstudien zeigen, dass Coffea arabica durch eine natürliche Hybridisierung von Coffea canephora und Coffea eugenioides im ostafrikanischen Hochland entstand.",
      "exp": "Genomstudien zeigen, dass Coffea arabica durch eine natürliche Hybridisierung von Coffea canephora und Coffea eugenioides im ostafrikanischen Hochland entstand."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welcher Inhaltsstoff schützt die Robusta-Pflanze besonders wirksam gegen Fressfeinde?",
      "a": [
        "Hoher Gehalt an Koffein und Chlorogensäure",
        "Dicke Wachsschicht aus reinem Bienenharz",
        "Bitterer Milchsaft in den äußeren Blättern",
        "Starke Einlagerung von ätherischem Menthol"
      ],
      "correctIndex": 0,
      "explanation": "Koffein wirkt in der Natur als pflanzliches Insektizid: Der hohe Gehalt an Koffein und Chlorogensäure macht Robusta deutlich widerstandsfähiger gegen Schädlinge.",
      "exp": "Koffein wirkt in der Natur als pflanzliches Insektizid: Der hohe Gehalt an Koffein und Chlorogensäure macht Robusta deutlich widerstandsfähiger gegen Schädlinge."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Woran erinnert der Duft der weißen Blüten einer Kaffeepflanze unmittelbar nach dem Regen?",
      "a": [
        "An herben Wacholder und Kiefernnadeln",
        "An süßen Jasmin und Orangenblüten",
        "An frischen Pfeffer und Muskatnuss",
        "An feuchtes Moos und frische Pilze"
      ],
      "correctIndex": 1,
      "explanation": "Kaffeeblüten öffnen sich oft synchron nach dem ersten starken Regen der Saison, duften intensiv nach Jasmin und verblühen bereits nach wenigen Tagen.",
      "exp": "Kaffeeblüten öffnen sich oft synchron nach dem ersten starken Regen der Saison, duften intensiv nach Jasmin und verblühen bereits nach wenigen Tagen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie viele Jahre vergehen meist vom Auspflanzen eines Kaffeesetzlings bis zur ersten vollen Ernte?",
      "a": [
        "Etwa sechs bis acht Monate",
        "Etwa zehn bis zwölf Jahre",
        "Etwa drei bis vier Jahre",
        "Etwa ein bis zwei Monate"
      ],
      "correctIndex": 2,
      "explanation": "Ein junger Kaffeestrauch benötigt rund drei bis vier Jahre, bis er wirtschaftlich nutzbare Erträge liefert, und kann danach über zwei Jahrzehnte Früchte tragen.",
      "exp": "Ein junger Kaffeestrauch benötigt rund drei bis vier Jahre, bis er wirtschaftlich nutzbare Erträge liefert, und kann danach über zwei Jahrzehnte Früchte tragen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welcher durchschnittliche Temperaturbereich gilt als ideal für den Anbau von Coffea arabica?",
      "a": [
        "Zwischen 5 und 11 Grad Celsius",
        "Zwischen 28 und 36 Grad Celsius",
        "Zwischen 35 und 42 Grad Celsius",
        "Zwischen 15 und 24 Grad Celsius"
      ],
      "correctIndex": 3,
      "explanation": "Coffea arabica bevorzugt milde tropische Hochlandtemperaturen zwischen 15 und 24 Grad Celsius; Frost zerstört die Pflanze, während dauerhafte Hitze die Qualität mindert.",
      "exp": "Coffea arabica bevorzugt milde tropische Hochlandtemperaturen zwischen 15 und 24 Grad Celsius; Frost zerstört die Pflanze, während dauerhafte Hitze die Qualität mindert."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was bezeichnet man im Kaffeeanbau als Perlbohne beziehungsweise Peaberry?",
      "a": [
        "Einen einzelnen runden Samen in der Kirsche",
        "Eine besonders große Bohne aus Brasilien",
        "Eine unreif geerntete grüne Kaffeefrucht",
        "Einen hohlen Kern nach Schädlingsbefall"
      ],
      "correctIndex": 0,
      "explanation": "Normalerweise wachsen in einer Kaffeekirsche zwei flachseitige Samen; entwickelt sich nur eine befruchtete Samenanlage, wächst sie zu einer einzelnen runden Perlbohne heran.",
      "exp": "Normalerweise wachsen in einer Kaffeekirsche zwei flachseitige Samen; entwickelt sich nur eine befruchtete Samenanlage, wächst sie zu einer einzelnen runden Perlbohne heran."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Schicht der Kaffeekirsche wird als Mucilage bezeichnet?",
      "a": [
        "Die äußere rote Haut der Kaffeefrucht",
        "Die süße, pektinreiche Schleimschicht",
        "Die harte, papierartige Pergamenthülle",
        "Der innere Keimling der Kaffeebohne"
      ],
      "correctIndex": 1,
      "explanation": "Die Mucilage ist die zucker- und pektinreiche Schleimschicht direkt um die Pergamenthaut; sie liefert bei der Fermentation den Nährboden für Hefen und Bakterien.",
      "exp": "Die Mucilage ist die zucker- und pektinreiche Schleimschicht direkt um die Pergamenthaut; sie liefert bei der Fermentation den Nährboden für Hefen und Bakterien."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Aufgabe erfüllt die Pergamenthaut (Endokarp) rund um die rohe Kaffeebohne?",
      "a": [
        "Sie speichert das gesamte Koffein der Frucht",
        "Sie färbt die reife Kirsche leuchtend rot",
        "Sie schützt die Bohne beim Trocknen und Lagern",
        "Sie zieht Bestäuber mit süßem Nektar an"
      ],
      "correctIndex": 2,
      "explanation": "Das pergamentartige Endokarp umschließt die Kaffeebohne wie eine Schutzschicht und wird meist erst kurz vor dem Export beim sogenannten Dry Milling entfernt.",
      "exp": "Das pergamentartige Endokarp umschließt die Kaffeebohne wie eine Schutzschicht und wird meist erst kurz vor dem Export beim sogenannten Dry Milling entfernt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche feine Schicht liegt botanisch am nächsten direkt auf dem Kaffeesamen an?",
      "a": [
        "Das rote Exokarp",
        "Das süße Mesokarp",
        "Die Pergamenthaut",
        "Das Silberhäutchen"
      ],
      "correctIndex": 3,
      "explanation": "Das hauchdünne Silberhäutchen (Samenschale oder Testa) liegt direkt am Embryo-Gewebe der Bohne an und bleibt bis zur Weiterverarbeitung eng mit ihr verbunden.",
      "exp": "Das hauchdünne Silberhäutchen (Samenschale oder Testa) liegt direkt am Embryo-Gewebe der Bohne an und bleibt bis zur Weiterverarbeitung eng mit ihr verbunden."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welchem botanischen Fruchttyp entspricht die reife Kaffeekirsche tatsächlich?",
      "a": [
        "Einer Steinfrucht (Drupa)",
        "Einer Hülsenfrucht (Legume)",
        "Einer Sammelbeere (Bacca)",
        "Einer Nussfrucht (Nux)"
      ],
      "correctIndex": 0,
      "explanation": "Obwohl man von Kaffeebohnen und Kaffeekirschen spricht, ist die Frucht botanisch eine Steinfrucht, deren Samen vom verholzten Endokarp umgeben sind.",
      "exp": "Obwohl man von Kaffeebohnen und Kaffeekirschen spricht, ist die Frucht botanisch eine Steinfrucht, deren Samen vom verholzten Endokarp umgeben sind."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Aus welchem Bestandteil der Kaffeepflanze besteht getrocknete Cascara?",
      "a": [
        "Aus den jungen Blättern der Triebspitzen",
        "Aus den getrockneten Schalen der Kaffeekirsche",
        "Aus der gemahlenen Rinde des Kaffeebaums",
        "Aus den feinen Wurzeln alter Sträucher"
      ],
      "correctIndex": 1,
      "explanation": "Cascara bedeutet auf Spanisch Schale und besteht aus dem sonnengetrockneten Fruchtfleisch samt Haut der Kaffeekirsche, das nach dem Entpulpen übrig bleibt.",
      "exp": "Cascara bedeutet auf Spanisch Schale und besteht aus dem sonnengetrockneten Fruchtfleisch samt Haut der Kaffeekirsche, das nach dem Entpulpen übrig bleibt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie hoch ist der natürliche Anteil von Perlbohnen (Peaberries) in einer typischen Kaffeeernte?",
      "a": [
        "Rund 40 bis 50 Prozent",
        "Rund 25 bis 30 Prozent",
        "Rund 5 bis 10 Prozent",
        "Unter 0,1 Prozent"
      ],
      "correctIndex": 2,
      "explanation": "In den meisten Ernten machen Peaberries rund fünf bis zehn Prozent aus; sie werden oft über Spezialsiebe aussortiert und als eigene Lots gehandelt.",
      "exp": "In den meisten Ernten machen Peaberries rund fünf bis zehn Prozent aus; sie werden oft über Spezialsiebe aussortiert und als eigene Lots gehandelt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Farbe haben vollreife Kaffeekirschen bei Sorten wie Yellow Bourbon oder Yellow Catuai?",
      "a": [
        "Tiefes Violett bis Schwarz",
        "Kräftiges Dunkelgrün",
        "Blasses Weiß bis Creme",
        "Leuchtendes Gelb bis Gold"
      ],
      "correctIndex": 3,
      "explanation": "Während die meisten Kaffeesorten bei Vollreife rot werden, tragen rezessive Farbmutationen wie Yellow Bourbon oder Yellow Catuai leuchtend gelbe Kirschen.",
      "exp": "Während die meisten Kaffeesorten bei Vollreife rot werden, tragen rezessive Farbmutationen wie Yellow Bourbon oder Yellow Catuai leuchtend gelbe Kirschen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie heißt die äußerste Schale der Kaffeekirsche in der botanischen Fachsprache?",
      "a": [
        "Exokarp",
        "Endokarp",
        "Endosperm",
        "Mesokarp"
      ],
      "correctIndex": 0,
      "explanation": "Das Exokarp bildet die glatte, farbige Außenhaut der Kaffeekirsche; darunter folgen das fleischige Mesokarp, die Pergamenthaut (Endokarp) und das Endosperm als Samen.",
      "exp": "Das Exokarp bildet die glatte, farbige Außenhaut der Kaffeekirsche; darunter folgen das fleischige Mesokarp, die Pergamenthaut (Endokarp) und das Endosperm als Samen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Aus welchem Land stammt die weltberühmte Varietät Geisha (Gesha) ursprünglich?",
      "a": [
        "Aus dem Hochland von Panama",
        "Aus den Wäldern von Äthiopien",
        "Aus den Anden von Kolumbien",
        "Aus dem Bergland von Japan"
      ],
      "correctIndex": 1,
      "explanation": "Die Varietät wurde in den 1930er Jahren im Gori-Gesha-Wald in Südwestäthiopien gesammelt und erlangte erst Jahrzehnte später in Panama weltweiten Ruhm.",
      "exp": "Die Varietät wurde in den 1930er Jahren im Gori-Gesha-Wald in Südwestäthiopien gesammelt und erlangte erst Jahrzehnte später in Panama weltweiten Ruhm."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche zwei historischen Ur-Varietäten bilden die genetische Basis der meisten modernen Arabica-Sorten?",
      "a": [
        "Pacamara und Maragogype",
        "Caturra und Catuai",
        "Typica und Bourbon",
        "SL28 und SL34"
      ],
      "correctIndex": 2,
      "explanation": "Fast alle weltweit verbreiteten Arabica-Kultivare gehen auf Typica und Bourbon zurück, die ab dem 17. und 18. Jahrhundert über Jemen, Java und Réunion verbreitet wurden.",
      "exp": "Fast alle weltweit verbreiteten Arabica-Kultivare gehen auf Typica und Bourbon zurück, die ab dem 17. und 18. Jahrhundert über Jemen, Java und Réunion verbreitet wurden."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "In welchem Land wurden die berühmten Varietäten SL28 und SL34 in den 1930er Jahren selektiert?",
      "a": [
        "In Brasilien",
        "In Guatemala",
        "In Indonesien",
        "In Kenia"
      ],
      "correctIndex": 3,
      "explanation": "Das Kürzel SL steht für die Scott Agricultural Laboratories in Kenia, die SL28 und SL34 aus ostafrikanischem Saatgut wegen ihrer Trockenresistenz und Aromatik auswählten.",
      "exp": "Das Kürzel SL steht für die Scott Agricultural Laboratories in Kenia, die SL28 und SL34 aus ostafrikanischem Saatgut wegen ihrer Trockenresistenz und Aromatik auswählten."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Arabica-Varietät wird wegen ihrer außergewöhnlich großen Bohnen auch Elefantenbohne genannt?",
      "a": [
        "Maragogype",
        "Mundo Novo",
        "Villa Sarchí",
        "Yellow Catuai"
      ],
      "correctIndex": 0,
      "explanation": "Maragogype ist eine natürliche Mutation von Typica, die im 19. Jahrhundert im brasilianischen Bundesstaat Bahia entdeckt wurde und riesige, poröse Bohnen bildet.",
      "exp": "Maragogype ist eine natürliche Mutation von Typica, die im 19. Jahrhundert im brasilianischen Bundesstaat Bahia entdeckt wurde und riesige, poröse Bohnen bildet."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Aus der Kreuzung welcher beiden Varietäten entstand die salvadorianische Sorte Pacamara?",
      "a": [
        "Aus Panama-Geisha und Bourbon",
        "Aus Pacas und Maragogype",
        "Aus Caturra und Typica",
        "Aus SL28 und Mundo Novo"
      ],
      "correctIndex": 1,
      "explanation": "Das salvadorianische Kaffeeforschungsinstitut ISIC kreuzte 1958 die kompakte Sorte Pacas mit der großbohnigen Maragogype, um hohen Ertrag und große Bohnen zu vereinen.",
      "exp": "Das salvadorianische Kaffeeforschungsinstitut ISIC kreuzte 1958 die kompakte Sorte Pacas mit der großbohnigen Maragogype, um hohen Ertrag und große Bohnen zu vereinen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welchen landwirtschaftlichen Vorteil bot die Entdeckung der Zwergmutation Caturra in Brasilien?",
      "a": [
        "Sie wächst problemlos auf Meereshöhe im Sand",
        "Sie ist vollständig immun gegen Kaffeerost",
        "Sie erlaubt engere Pflanzung und leichtere Ernte",
        "Sie trägt ganzjährig ohne Regenzeit Früchte"
      ],
      "correctIndex": 2,
      "explanation": "Caturra ist eine natürliche Zwergmutation von Red Bourbon mit kurzen Internodien, sodass mehr Pflanzen pro Hektar wachsen und die Kirschen leichter von Hand erreichbar sind.",
      "exp": "Caturra ist eine natürliche Zwergmutation von Red Bourbon mit kurzen Internodien, sodass mehr Pflanzen pro Hektar wachsen und die Kirschen leichter von Hand erreichbar sind."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche zwei Elternsorten wurden in Brasilien zur robusten Zwergvarietät Catuai gekreuzt?",
      "a": [
        "Geisha und Typica",
        "SL34 und Maragogype",
        "Pacas und Bourbon",
        "Mundo Novo und Caturra"
      ],
      "correctIndex": 3,
      "explanation": "Catuai entstand ab 1949 am Instituto Agronômico de Campinas aus Mundo Novo und Yellow Caturra; seine Kirschen sitzen besonders fest am Zweig und widerstehen Wind und Regen.",
      "exp": "Catuai entstand ab 1949 am Instituto Agronômico de Campinas aus Mundo Novo und Yellow Caturra; seine Kirschen sitzen besonders fest am Zweig und widerstehen Wind und Regen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "In welchem mittelamerikanischen Land wurde die Bourbon-Mutation Pacas 1949 auf einer Familienfarm entdeckt?",
      "a": [
        "In El Salvador",
        "In Costa Rica",
        "In Nicaragua",
        "In Honduras"
      ],
      "correctIndex": 0,
      "explanation": "Die Familie Pacas entdeckte diese natürlich kleinwüchsige Bourbon-Mutation auf ihrer Farm San Rafael am Vulkan Santa Ana in El Salvador, wo sie bis heute weit verbreitet ist.",
      "exp": "Die Familie Pacas entdeckte diese natürlich kleinwüchsige Bourbon-Mutation auf ihrer Farm San Rafael am Vulkan Santa Ana in El Salvador, wo sie bis heute weit verbreitet ist."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Region ist besonders berühmt für den Anbau der seltenen Varietät Pink Bourbon?",
      "a": [
        "Das Hochland von Jemen",
        "Die Region Huila in Kolumbien",
        "Die Insel Sumatra in Indonesien",
        "Die Provinz Yunnan in China"
      ],
      "correctIndex": 1,
      "explanation": "Pink Bourbon wurde in Huila in Kolumbien bekannt und gilt heute nach genetischen Tests als eigenständige, äthiopisch geprägte Linie mit ausgeprägten Blüten- und Zitrusnoten.",
      "exp": "Pink Bourbon wurde in Huila in Kolumbien bekannt und gilt heute nach genetischen Tests als eigenständige, äthiopisch geprägte Linie mit ausgeprägten Blüten- und Zitrusnoten."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie entstand die ertragreiche brasilianische Varietät Mundo Novo in den 1940er Jahren?",
      "a": [
        "Durch Kreuzung von Robusta und Liberica",
        "Durch Bestrahlung von Geisha-Saatgut",
        "Als Kreuzung von Typica und Bourbon",
        "Als Import wilder Pflanzen aus dem Kongo"
      ],
      "correctIndex": 2,
      "explanation": "Mundo Novo entstand spontan als natürliche Kreuzung von Sumatra-Typica und Red Bourbon in Brasilien und zeichnet sich durch hohe Wuchskraft und gute Erträge aus.",
      "exp": "Mundo Novo entstand spontan als natürliche Kreuzung von Sumatra-Typica und Red Bourbon in Brasilien und zeichnet sich durch hohe Wuchskraft und gute Erträge aus."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wofür ist die seltene Wildart Coffea eugenioides unter Kaffeeforschern besonders bekannt?",
      "a": [
        "Für den höchsten Koffeingehalt aller Arten",
        "Für extrem bittere, holzige Riesenbohnen",
        "Für ihren Anbau in kalten Gebirgswüsten",
        "Für sehr wenig Koffein und hohe Süße"
      ],
      "correctIndex": 3,
      "explanation": "Coffea eugenioides ist ein Elternteil von Arabica, liefert jedoch nur winzige Erträge; ihre Bohnen haben etwa halb so viel Koffein wie Arabica und eine ausgeprägte natürliche Süße.",
      "exp": "Coffea eugenioides ist ein Elternteil von Arabica, liefert jedoch nur winzige Erträge; ihre Bohnen haben etwa halb so viel Koffein wie Arabica und eine ausgeprägte natürliche Süße."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Warum wurden Sortengruppen wie Catimor und Sarchimor weltweit gezüchtet und verbreitet?",
      "a": [
        "Zur Resistenz gegen den Kaffeerost-Pilz",
        "Zur Verdopplung der Bohnengröße am Baum",
        "Zur vollständigen Eliminierung von Koffein",
        "Zur Anpassung an schneereiche Bergregionen"
      ],
      "correctIndex": 0,
      "explanation": "Catimor (Caturra × Timor-Hybrid) und Sarchimor (Villa Sarchí × Timor-Hybrid) kombinieren kompakten Wuchs mit der Rostresistenz des Timor-Hybrids.",
      "exp": "Catimor (Caturra × Timor-Hybrid) und Sarchimor (Villa Sarchí × Timor-Hybrid) kombinieren kompakten Wuchs mit der Rostresistenz des Timor-Hybrids."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was macht den sogenannten Híbrido de Timor (Timor-Hybrid) botanisch so außergewöhnlich?",
      "a": [
        "Er wächst ohne Wasser in reinem Sandboden",
        "Er ist eine natürliche Arabica-Robusta-Kreuzung",
        "Er trägt das ganze Jahr über blaue Kirschen",
        "Er stammt aus einer Kreuzung mit Teesträuchern"
      ],
      "correctIndex": 1,
      "explanation": "Der Híbrido de Timor entstand spontan auf der Insel Timor als seltene fruchtbare Kreuzung zwischen Arabica und Robusta und brachte wertvolle Rostresistenz in die Züchtung ein.",
      "exp": "Der Híbrido de Timor entstand spontan auf der Insel Timor als seltene fruchtbare Kreuzung zwischen Arabica und Robusta und brachte wertvolle Rostresistenz in die Züchtung ein."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Zwischen welchen geografischen Linien liegt der globale Kaffeegürtel rund um den Äquator?",
      "a": [
        "Zwischen dem 40. und 60. nördlichen Breitengrad",
        "Zwischen dem Polarkreis und dem Wendekreis",
        "Zwischen dem nördlichen und südlichen Wendekreis",
        "Ausschließlich südlich des südlichen Wendekreises"
      ],
      "correctIndex": 2,
      "explanation": "Der Kaffeegürtel erstreckt sich grob zwischen dem Wendekreis des Krebses (23,5° Nord) und dem Wendekreis des Steinbocks (23,5° Süd), wo tropisches Klima ohne harten Frost herrscht.",
      "exp": "Der Kaffeegürtel erstreckt sich grob zwischen dem Wendekreis des Krebses (23,5° Nord) und dem Wendekreis des Steinbocks (23,5° Süd), wo tropisches Klima ohne harten Frost herrscht."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wofür steht die mittelamerikanische Qualitäts- und Höhenangabe SHB bei Rohkaffee?",
      "a": [
        "Selected Harvest Blend",
        "Sun-Dried Highland Berry",
        "Single Hill Botanical",
        "Strictly Hard Bean"
      ],
      "correctIndex": 3,
      "explanation": "SHB steht für Strictly Hard Bean und kennzeichnet in Ländern wie Costa Rica oder Guatemala Arabica aus hohen Lagen (oft ab 1.200 bis 1.350 Metern), der sehr dichte Bohnen bildet.",
      "exp": "SHB steht für Strictly Hard Bean und kennzeichnet in Ländern wie Costa Rica oder Guatemala Arabica aus hohen Lagen (oft ab 1.200 bis 1.350 Metern), der sehr dichte Bohnen bildet."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was bedeutet die Klassifizierung SHG auf Kaffeesäcken aus Honduras, El Salvador oder Mexiko?",
      "a": [
        "Strictly High Grown",
        "Selected Hand Grade",
        "Special Harvest Group",
        "Shade Harvested Grain"
      ],
      "correctIndex": 0,
      "explanation": "SHG bedeutet Strictly High Grown und bezeichnet ähnlich wie SHB Hochlandkaffees aus Höhenlagen ab etwa 1.200 bis 1.350 Metern mit langsamer Reifung und hoher Bohnendichte.",
      "exp": "SHG bedeutet Strictly High Grown und bezeichnet ähnlich wie SHB Hochlandkaffees aus Höhenlagen ab etwa 1.200 bis 1.350 Metern mit langsamer Reifung und hoher Bohnendichte."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Warum entwickeln Kaffeekirschen in höheren Berglagen meist komplexere Aromen und höhere Dichte?",
      "a": [
        "Weil der Wind die Schalen vollständig abtrocknet",
        "Weil kühlere Temperaturen die Reifung verlangsamen",
        "Weil dort fast kein Regen auf die Sträucher fällt",
        "Weil die Pflanzen im Hochland doppelt so groß sind"
      ],
      "correctIndex": 1,
      "explanation": "In kühleren Höhenlagen reifen die Kaffeekirschen langsamer, sodass die Pflanze über längere Zeit mehr Zucker und organische Säuren in den dichter werdenden Samen einlagern kann.",
      "exp": "In kühleren Höhenlagen reifen die Kaffeekirschen langsamer, sodass die Pflanze über längere Zeit mehr Zucker und organische Säuren in den dichter werdenden Samen einlagern kann."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welchen ökologischen und qualitativen Nutzen hat der Schattenanbau (Shade-Grown) von Kaffee?",
      "a": [
        "Er verdreifacht sofort den Ertrag pro Baum",
        "Er macht jegliches Jäten komplett überflüssig",
        "Er schützt Boden, Natur und bremst Reife",
        "Er senkt die notwendige Höhenlage auf null Meter"
      ],
      "correctIndex": 2,
      "explanation": "Schattenbäume dämpfen Temperaturschwankungen, schützen den Boden vor Erosion, bieten Zugvögeln Lebensraum und lassen die Kaffeekirschen langsamer und aromatischer ausreifen.",
      "exp": "Schattenbäume dämpfen Temperaturschwankungen, schützen den Boden vor Erosion, bieten Zugvögeln Lebensraum und lassen die Kaffeekirschen langsamer und aromatischer ausreifen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Warum gelten vulkanische Böden in Guatemala, Costa Rica oder auf Hawaii als ideal für Kaffee?",
      "a": [
        "Sie bleiben das ganze Jahr über staubtrocken",
        "Sie sind völlig frei von organischen Mineralien",
        "Sie speichern Staunässe wie dichter Lehm",
        "Sie sind mineralreich und gut wasserdurchlässig"
      ],
      "correctIndex": 3,
      "explanation": "Vulkanische Böden liefern viele Spurenelemente wie Kalium, Phosphor und Magnesium und lassen Regenwasser gut ablaufen, sodass die empfindlichen Kaffeewurzeln nicht faulen.",
      "exp": "Vulkanische Böden liefern viele Spurenelemente wie Kalium, Phosphor und Magnesium und lassen Regenwasser gut ablaufen, sodass die empfindlichen Kaffeewurzeln nicht faulen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Warum können seltene Kälteeinbrüche im Süden Brasiliens den weltweiten Kaffeemarkt erschüttern?",
      "a": [
        "Frost schädigt Blätter und Knospen für Folgeernten",
        "Frost lässt die Kirschen schlagartig süßer werden",
        "Frost tötet nur Robusta-Bäume in Vietnam ab",
        "Frost verbessert die Dichte der Rohbohnen enorm"
      ],
      "correctIndex": 0,
      "explanation": "Da Kaffeepflanzen nicht frosthart sind, zerstört starker Frost in Minas Gerais oder Paraná nicht nur laufende Ernten, sondern auch Holz und Knospen für die nächste Saison.",
      "exp": "Da Kaffeepflanzen nicht frosthart sind, zerstört starker Frost in Minas Gerais oder Paraná nicht nur laufende Ernten, sondern auch Holz und Knospen für die nächste Saison."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "In welchen Höhenlagen wird Spezialitäten-Arabica typischerweise angebaut, verglichen mit Robusta?",
      "a": [
        "Arabica auf 0 bis 400 Metern, Robusta ab 2.000 Metern",
        "Arabica meist ab 1.200 Metern, Robusta unter 800 Metern",
        "Beide Arten wachsen ausschließlich über 3.000 Metern",
        "Beide Arten gedeihen nur direkt an der Meeresküste"
      ],
      "correctIndex": 1,
      "explanation": "Hochwertiger Arabica wächst meist zwischen 1.200 und 2.200 Metern, während der wärmeliebende Robusta vor allem im Tiefland zwischen Meereshöhe und etwa 800 Metern gedeiht.",
      "exp": "Hochwertiger Arabica wächst meist zwischen 1.200 und 2.200 Metern, während der wärmeliebende Robusta vor allem im Tiefland zwischen Meereshöhe und etwa 800 Metern gedeiht."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welches Land ist seit über einem Jahrhundert der mit Abstand größte Kaffeeproduzent der Welt?",
      "a": [
        "Kolumbien",
        "Äthiopien",
        "Brasilien",
        "Indonesien"
      ],
      "correctIndex": 2,
      "explanation": "Brasilien produziert rund ein Drittel des gesamten weltweiten Kaffees, vor allem in riesigen Anbaugebieten wie Minas Gerais, São Paulo und Espírito Santo.",
      "exp": "Brasilien produziert rund ein Drittel des gesamten weltweiten Kaffees, vor allem in riesigen Anbaugebieten wie Minas Gerais, São Paulo und Espírito Santo."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welches Land ist der weltweit größte Produzent von Robusta-Kaffee (Coffea canephora)?",
      "a": [
        "Kenia",
        "Guatemala",
        "Costa Rica",
        "Vietnam"
      ],
      "correctIndex": 3,
      "explanation": "Vietnam ist nach Brasilien der zweitgrößte Kaffeeproduzent weltweit und unangefochten die Nummer eins bei Robusta, der vor allem im Zentralen Hochland angebaut wird.",
      "exp": "Vietnam ist nach Brasilien der zweitgrößte Kaffeeproduzent weltweit und unangefochten die Nummer eins bei Robusta, der vor allem im Zentralen Hochland angebaut wird."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welches Land gilt als genetische Urheimat von Coffea arabica mit tausenden wilden Landrassen?",
      "a": [
        "Äthiopien",
        "Brasilien",
        "Kolumbien",
        "Indonesien"
      ],
      "correctIndex": 0,
      "explanation": "In den Bergregenwäldern Äthiopiens wächst Coffea arabica bis heute wild; das Land beherbergt eine weltweit einzigartige genetische Vielfalt lokaler Heirloom-Sorten.",
      "exp": "In den Bergregenwäldern Äthiopiens wächst Coffea arabica bis heute wild; das Land beherbergt eine weltweit einzigartige genetische Vielfalt lokaler Heirloom-Sorten."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche drei Namen bezeichnen weltberühmte Kaffeeanbauregionen in Äthiopien?",
      "a": [
        "Antigua, Huehuetenango und Cobán",
        "Yirgacheffe, Sidamo und Guji",
        "Tarrazú, Tres Ríos und Poás",
        "Minas Gerais, Bahia und Paraná"
      ],
      "correctIndex": 1,
      "explanation": "Yirgacheffe, Sidamo und Guji liegen im Süden Äthiopiens und sind weltweit für ihre blumigen, teeartigen und beerenfruchtigen Hochlandkaffees bekannt.",
      "exp": "Yirgacheffe, Sidamo und Guji liegen im Süden Äthiopiens und sind weltweit für ihre blumigen, teeartigen und beerenfruchtigen Hochlandkaffees bekannt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Warum kann in Kolumbien fast das ganze Jahr über frischer Kaffee geerntet werden?",
      "a": [
        "Wegen künstlicher Gewächshäuser im ganzen Land",
        "Weil dort nur ganzjährig blühender Robusta wächst",
        "Wegen vielfältiger Anden-Mikroklimata mit zwei Ernten",
        "Weil die Kaffeekirschen dort im Winter reifen"
      ],
      "correctIndex": 2,
      "explanation": "Die drei Andenkordilleren schaffen sehr unterschiedliche Regenzeiten, sodass Kolumbien neben der Haupternte auch eine versetzte Nebenernte (Mitaca) in anderen Regionen einfährt.",
      "exp": "Die drei Andenkordilleren schaffen sehr unterschiedliche Regenzeiten, sodass Kolumbien neben der Haupternte auch eine versetzte Nebenernte (Mitaca) in anderen Regionen einfährt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche panamaische Region rund um den Vulkan Barú machte die Varietät Geisha 2004 weltberühmt?",
      "a": [
        "Kona",
        "Mandheling",
        "Nyeri",
        "Boquete"
      ],
      "correctIndex": 3,
      "explanation": "Auf der Hacienda La Esmeralda in Boquete fiel 2004 beim Wettbewerb Best of Panama ein außergewöhnlich blumiges Geisha-Lot auf und löste einen weltweiten Boom aus.",
      "exp": "Auf der Hacienda La Esmeralda in Boquete fiel 2004 beim Wettbewerb Best of Panama ein außergewöhnlich blumiges Geisha-Lot auf und löste einen weltweiten Boom aus."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welches traditionsreiche Merkmal ist bis heute typisch für den Export von Jamaica Blue Mountain?",
      "a": [
        "Der Versand in handgefertigten Holzfässern",
        "Die Lagerung in offenen Meerwasserbecken",
        "Der ausschließliche Anbau als Robusta-Sorte",
        "Die Pflicht zur Trocknung über Torffeuer"
      ],
      "correctIndex": 0,
      "explanation": "Zertifizierter Jamaica Blue Mountain stammt aus einer streng begrenzten Bergzone und wird als eine der wenigen Rohkaffeesorten weltweit traditionell in Holzfässern statt Jutesäcken verschifft.",
      "exp": "Zertifizierter Jamaica Blue Mountain stammt aus einer streng begrenzten Bergzone und wird als eine der wenigen Rohkaffeesorten weltweit traditionell in Holzfässern statt Jutesäcken verschifft."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche historische Hafenstadt im Jemen prägte über Jahrhunderte den Welthandel mit Kaffee?",
      "a": [
        "Aden am Golf",
        "Al-Mukha (Mokka)",
        "Sanaa im Gebirge",
        "Salala an der Küste"
      ],
      "correctIndex": 1,
      "explanation": "Vom jemenitischen Hafen Al-Mukha am Roten Meer aus wurde ab dem 15. Jahrhundert erstmals Kaffee in großem Stil in den Mittelmeerraum und nach Europa verschifft.",
      "exp": "Vom jemenitischen Hafen Al-Mukha am Roten Meer aus wurde ab dem 15. Jahrhundert erstmals Kaffee in großem Stil in den Mittelmeerraum und nach Europa verschifft."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "An den vulkanischen Hängen welcher pazifischen Insel wächst der bekannte Kona-Kaffee?",
      "a": [
        "Auf der Insel Molokai",
        "Auf der Insel Kauai",
        "Auf der Insel Hawaii",
        "Auf der Insel Oahu"
      ],
      "correctIndex": 2,
      "explanation": "Echter Kona-Kaffee darf nur an den Westhängen der Vulkane Hualalai und Mauna Loa auf der Hauptinsel Hawaii (Big Island) angebaut werden.",
      "exp": "Echter Kona-Kaffee darf nur an den Westhängen der Vulkane Hualalai und Mauna Loa auf der Hauptinsel Hawaii (Big Island) angebaut werden."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche berühmte Anbauregion Guatemalas liegt in einem Tal, das von drei Vulkanen umgeben ist?",
      "a": [
        "Boquete",
        "Tarrazú",
        "Sidamo",
        "Antigua"
      ],
      "correctIndex": 3,
      "explanation": "Das Tal von Antigua Guatemala wird von den Vulkanen Agua, Fuego und Acatenango flankiert; deren Bimssteinböden halten Feuchtigkeit optimal und liefern eine feine Balance.",
      "exp": "Das Tal von Antigua Guatemala wird von den Vulkanen Agua, Fuego und Acatenango flankiert; deren Bimssteinböden halten Feuchtigkeit optimal und liefern eine feine Balance."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Durch welche ungewöhnliche gesetzliche Regelung schützte Costa Rica jahrzehntelang seine Kaffeequalität?",
      "a": [
        "Durch ein Anbauverbot für Robusta-Kaffee",
        "Durch das Verbot jeder Handernte auf Farmen",
        "Durch das Verbot der gewaschenen Aufbereitung",
        "Durch eine Pflicht zur Kreuzung mit Liberica"
      ],
      "correctIndex": 0,
      "explanation": "Ab 1989 verbot ein Gesetz in Costa Rica den kommerziellen Anbau von Robusta, um das Land als reinen Qualitäts-Arabica-Produzenten zu positionieren; erst 2018 wurden eng begrenzte Tieflandzonen geöffnet.",
      "exp": "Ab 1989 verbot ein Gesetz in Costa Rica den kommerziellen Anbau von Robusta, um das Land als reinen Qualitäts-Arabica-Produzenten zu positionieren; erst 2018 wurden eng begrenzte Tieflandzonen geöffnet."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was bezeichnet die bekannte Klassifizierung „AA“ bei Rohkaffee aus Kenia in erster Linie?",
      "a": [
        "Eine Zertifizierung für ökologischen Anbau",
        "Eine besonders große Bohnen-Siebgröße",
        "Den maximal erlaubten Koffeingehalt",
        "Die Zugehörigkeit zur Sorte Geisha"
      ],
      "correctIndex": 1,
      "explanation": "Im kenianischen Klassifizierungssystem steht AA für große Bohnen ab Siebgröße 17/18 (rund 7,2 Millimeter); die Größe korreliert oft mit hoher Qualität, ist aber kein direktes Geschmacksurteil.",
      "exp": "Im kenianischen Klassifizierungssystem steht AA für große Bohnen ab Siebgröße 17/18 (rund 7,2 Millimeter); die Größe korreliert oft mit hoher Qualität, ist aber kein direktes Geschmacksurteil."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Auf welcher indonesischen Insel liegen die bekannten Kaffeeanbaugebiete Gayo und Mandheling?",
      "a": [
        "Auf der Insel Bali",
        "Auf der Insel Sulawesi",
        "Auf der Insel Sumatra",
        "Auf der Insel Flores"
      ],
      "correctIndex": 2,
      "explanation": "Sowohl das Hochland von Gayo in Aceh als auch die Region Mandheling liegen auf Sumatra und stehen für vollmundige, würzig-erdige Kaffees mit geringer Säure.",
      "exp": "Sowohl das Hochland von Gayo in Aceh als auch die Region Mandheling liegen auf Sumatra und stehen für vollmundige, würzig-erdige Kaffees mit geringer Säure."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was bedeutet die Herkunftsbezeichnung „Single Origin“ im Rohkaffeehandel?",
      "a": [
        "Kaffee aus einer Mischung von vier Kontinenten",
        "Kaffee, der zwingend aus Wildsammlung stammt",
        "Kaffee ohne jede Fermentation nach der Ernte",
        "Kaffee aus nur einer Region oder Farm"
      ],
      "correctIndex": 3,
      "explanation": "Single Origin bedeutet, dass der Kaffee rückverfolgbar aus einem einzelnen Land, einer Region oder sogar einer einzelnen Farm (Single Estate) stammt und nicht mit anderen Herkünften gemischt wird.",
      "exp": "Single Origin bedeutet, dass der Kaffee rückverfolgbar aus einem einzelnen Land, einer Region oder sogar einer einzelnen Farm (Single Estate) stammt und nicht mit anderen Herkünften gemischt wird."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was ist der zentrale Schritt bei der gewaschenen Aufbereitung (Washed Process)?",
      "a": [
        "Entpulpen, Fermentieren und Abwaschen der Mucilage",
        "Trocknen der ganzen ungeschälten Kirsche in der Sonne",
        "Schälen der grünen Bohne bei 35 Prozent Restfeuchte",
        "Einlagern der Kirschen in warmem Meerwasser"
      ],
      "correctIndex": 0,
      "explanation": "Bei der gewaschenen Aufbereitung wird erst das Fruchtfleisch entfernt, dann löst eine Fermentation in Tanks den Fruchtschleim, bevor die Pergamentbohnen sauber gewaschen und getrocknet werden.",
      "exp": "Bei der gewaschenen Aufbereitung wird erst das Fruchtfleisch entfernt, dann löst eine Fermentation in Tanks den Fruchtschleim, bevor die Pergamentbohnen sauber gewaschen und getrocknet werden."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie werden Kaffeekirschen bei der trockenen Aufbereitung (Natural Process) verarbeitet?",
      "a": [
        "Sie werden sofort geschält und im Wasserbad gewaschen",
        "Sie trocknen im Ganzen samt Schale und Fruchtfleisch",
        "Sie werden unter Druck mit Kohlendioxid versetzt",
        "Sie werden direkt nach der Ernte tiefgefroren"
      ],
      "correctIndex": 1,
      "explanation": "Beim ältesten Verfahren der Kaffeeaufbereitung trocknen die ganzen Kirschen über Wochen in der Sonne; erst danach werden die trockene Haut und Pergamenthülle mechanisch entfernt.",
      "exp": "Beim ältesten Verfahren der Kaffeeaufbereitung trocknen die ganzen Kirschen über Wochen in der Sonne; erst danach werden die trockene Haut und Pergamenthülle mechanisch entfernt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Woher hat der sogenannte Honey Process (Pulped Natural) seinen Namen?",
      "a": [
        "Weil echter Blütenhonig in den Tank gerührt wird",
        "Weil Bienen die trocknenden Bohnen bestäuben",
        "Weil die belassene Schleimschicht honigartig klebt",
        "Weil die Kirschen nur in Honigfässern reifen"
      ],
      "correctIndex": 2,
      "explanation": "Beim Honey Process wird kein Honig zugesetzt: Nach dem Entpulpen bleibt die zuckrige Mucilage ganz oder teilweise auf der Bohne und wird beim Trocknen goldbraun und klebrig wie Honig.",
      "exp": "Beim Honey Process wird kein Honig zugesetzt: Nach dem Entpulpen bleibt die zuckrige Mucilage ganz oder teilweise auf der Bohne und wird beim Trocknen goldbraun und klebrig wie Honig."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wodurch unterscheiden sich Yellow, Red und Black Honey bei der Kaffeeaufbereitung?",
      "a": [
        "Durch verschiedene Farbstoffe aus Baumrinde",
        "Durch die Herkunft aus Afrika, Asien oder Amerika",
        "Durch unterschiedliche Arten von Kaffeepflanzen",
        "Durch Mucilage-Menge und Trockenzeit"
      ],
      "correctIndex": 3,
      "explanation": "Bei Black Honey bleibt fast die gesamte Schleimschicht auf der Bohne und sie trocknet langsamer im Schatten, während Yellow Honey weniger Mucilage behält und schneller gewendet trocknet.",
      "exp": "Bei Black Honey bleibt fast die gesamte Schleimschicht auf der Bohne und sie trocknet langsamer im Schatten, während Yellow Honey weniger Mucilage behält und schneller gewendet trocknet."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was ist das Besondere an der indonesischen Methode Giling Basah (Wet-Hulled)?",
      "a": [
        "Die Pergamenthaut wird noch feucht entfernt",
        "Die Kirschen trocknen ein ganzes Jahr am Baum",
        "Die Bohnen werden im Gebirgsbach gekocht",
        "Die Schale bleibt bis zum Export komplett erhalten"
      ],
      "correctIndex": 0,
      "explanation": "Bei Giling Basah auf Sumatra wird die Pergamenthaut schon bei etwa 30 bis 35 Prozent Feuchte entfernt, was im feuchten Klima das Trocknen beschleunigt und den Bohnen eine bläuliche Färbung gibt.",
      "exp": "Bei Giling Basah auf Sumatra wird die Pergamenthaut schon bei etwa 30 bis 35 Prozent Feuchte entfernt, was im feuchten Klima das Trocknen beschleunigt und den Bohnen eine bläuliche Färbung gibt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was zeichnet die anaerobe Fermentation in der modernen Kaffeeaufbereitung aus?",
      "a": [
        "Offene Trocknung auf heißen Asphaltflächen",
        "Gärung in dichten Tanks ohne Sauerstoff",
        "Waschen der Kirschen mit eiskaltem Gletscherwasser",
        "Trocknen der Bohnen über offenem Holzfeuer"
      ],
      "correctIndex": 1,
      "explanation": "In luftdichten Tanks mit Einwegventil bauen Mikroorganismen unter Sauerstoffausschluss Zucker langsamer und kontrollierter ab, was oft sehr intensive, komplexe Fruchtsäuren hervorbringt.",
      "exp": "In luftdichten Tanks mit Einwegventil bauen Mikroorganismen unter Sauerstoffausschluss Zucker langsamer und kontrollierter ab, was oft sehr intensive, komplexe Fruchtsäuren hervorbringt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Aus welcher Branche wurde die Methode der Kohlensäuremaischung (Carbonic Maceration) für Kaffee übernommen?",
      "a": [
        "Aus der traditionellen Käseherstellung",
        "Aus der industriellen Zuckerproduktion",
        "Aus dem Weinbau (vor allem Beaujolais)",
        "Aus der japanischen Grüntee-Produktion"
      ],
      "correctIndex": 2,
      "explanation": "Bei der aus dem Weinbau adaptierten Carbonic Maceration werden ganze Kaffeekirschen in versiegelte Edelstahltanks gefüllt und unter Druck mit Kohlendioxid begast, um intrazelluläre Gärung auszulösen.",
      "exp": "Bei der aus dem Weinbau adaptierten Carbonic Maceration werden ganze Kaffeekirschen in versiegelte Edelstahltanks gefüllt und unter Druck mit Kohlendioxid begast, um intrazelluläre Gärung auszulösen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welchen Vorteil bieten erhöhte Trockenbetten (African Raised Beds) gegenüber Betonhöfen?",
      "a": [
        "Sie heizen die Bohnen nachts elektrisch auf",
        "Sie schützen komplett vor jedem tropischen Regen",
        "Sie machen das Wenden der Kirschen überflüssig",
        "Sie ermöglichen Luftzirkulation auch von unten"
      ],
      "correctIndex": 3,
      "explanation": "Auf erhöhten Netz- oder Bambustischen strömt die Luft rund um die trocknenden Kirschen oder Pergamentbohnen, was Schimmel vorbeugt und eine besonders gleichmäßige Trocknung sichert.",
      "exp": "Auf erhöhten Netz- oder Bambustischen strömt die Luft rund um die trocknenden Kirschen oder Pergamentbohnen, was Schimmel vorbeugt und eine besonders gleichmäßige Trocknung sichert."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Auf welche Restfeuchte wird Rohkaffee vor der Lagerung und dem Export üblicherweise getrocknet?",
      "a": [
        "Auf etwa 10 bis 12 Prozent",
        "Auf etwa 25 bis 30 Prozent",
        "Auf genau 0 bis 2 Prozent",
        "Auf etwa 40 bis 45 Prozent"
      ],
      "correctIndex": 0,
      "explanation": "Bei 10 bis 12 Prozent Restfeuchte bleibt Rohkaffee lagerstabil ohne Schimmelrisiko, verliert aber noch nicht seine zelluläre Frische und aromatische Vitalität.",
      "exp": "Bei 10 bis 12 Prozent Restfeuchte bleibt Rohkaffee lagerstabil ohne Schimmelrisiko, verliert aber noch nicht seine zelluläre Frische und aromatische Vitalität."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wodurch entsteht der charakteristische indische Rohkaffee „Monsooned Malabar“?",
      "a": [
        "Durch Anbau in überschwemmten Reisfeldern",
        "Durch gezielte Einwirkung feuchter Monsunwinde",
        "Durch Waschen in salzigem Meerwasser",
        "Durch jahrelange Reifung in Lehmkrügen"
      ],
      "correctIndex": 1,
      "explanation": "Bei Monsooned Malabar lagern getrocknete Bohnen wochenlang in offenen Lagerhäusern an der Malabarküste im feuchten Monsunwind; sie quellen auf, werden goldgelb und verlieren fast alle Säure.",
      "exp": "Bei Monsooned Malabar lagern getrocknete Bohnen wochenlang in offenen Lagerhäusern an der Malabarküste im feuchten Monsunwind; sie quellen auf, werden goldgelb und verlieren fast alle Säure."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was ist charakteristisch für die klassische kenianische „Double Washed“-Aufbereitung?",
      "a": [
        "Zweimaliges Trocknen in künstlichen Öfen",
        "Doppeltes Entpulpen vor dem ersten Regen",
        "Zweite Gärung plus klares Wasserbad",
        "Waschen der Kirschen mit heißem Dampf"
      ],
      "correctIndex": 2,
      "explanation": "In Kenia werden die entpulpten Bohnen meist trocken fermentiert, gewaschen, erneut kurz fermentiert und abschließend bis zu 24 Stunden in frischem Bergwasser eingeweicht, was für brillante Säure sorgt.",
      "exp": "In Kenia werden die entpulpten Bohnen meist trocken fermentiert, gewaschen, erneut kurz fermentiert und abschließend bis zu 24 Stunden in frischem Bergwasser eingeweicht, was für brillante Säure sorgt."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was versteht man bei der Kaffeeernte unter dem aufwendigen „Selective Picking“?",
      "a": [
        "Das maschinelle Rütteln ganzer Baumreihen",
        "Das Abstreifen aller Früchte in einem Durchgang",
        "Das Aufsammeln abgefallener Früchte vom Boden",
        "Das gezielte Pflücken nur vollreifer Kirschen"
      ],
      "correctIndex": 3,
      "explanation": "Da Kaffeekirschen am selben Zweig unterschiedlich schnell reifen, gehen Pflücker beim Selective Picking mehrfach durch die Plantage und ernten per Hand ausschließlich vollreife Früchte.",
      "exp": "Da Kaffeekirschen am selben Zweig unterschiedlich schnell reifen, gehen Pflücker beim Selective Picking mehrfach durch die Plantage und ernten per Hand ausschließlich vollreife Früchte."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was ist das Hauptmerkmal der sogenannten Streifernte (Strip Picking)?",
      "a": [
        "Alle Kirschen eines Zweigs werden auf einmal abgestreift",
        "Nur die größten Kirschen an der Spitze werden gepflückt",
        "Die Äste werden komplett abgeschnitten und getrocknet",
        "Es werden nur grüne, unreife Kirschen geerntet"
      ],
      "correctIndex": 0,
      "explanation": "Beim Strip Picking werden reife, unreife und überreife Kirschen in einem Zug vom Zweig gestreift; das spart Arbeitszeit, erfordert danach aber sorgfältige Nachsortierung.",
      "exp": "Beim Strip Picking werden reife, unreife und überreife Kirschen in einem Zug vom Zweig gestreift; das spart Arbeitszeit, erfordert danach aber sorgfältige Nachsortierung."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "In welchem Anbauland ist die vollmechanische Kaffeeernte mit großen Rüttelmaschinen besonders verbreitet?",
      "a": [
        "In den steilen Anden Kolumbiens",
        "Auf den flachen Hochebenen Brasiliens",
        "In den Bergwäldern von Äthiopien",
        "Auf den steilen Terrassen im Jemen"
      ],
      "correctIndex": 1,
      "explanation": "Brasiliens weite, flache bis sanft hügelige Plantagen wie im Cerrado Mineiro erlauben den Einsatz großer Erntemaschinen, während steile Berglagen weltweit reine Handarbeit erfordern.",
      "exp": "Brasiliens weite, flache bis sanft hügelige Plantagen wie im Cerrado Mineiro erlauben den Einsatz großer Erntemaschinen, während steile Berglagen weltweit reine Handarbeit erfordern."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welcher Erreger verursacht die gefürchtete Pflanzenkrankheit Kaffeerost (La Roya)?",
      "a": [
        "Ein Bodenbakterium namens Agrobacterium",
        "Ein Mosaikvirus aus Tropenmücken",
        "Der Rostpilz Hemileia vastatrix",
        "Eine parasitäre Fadenwurmart"
      ],
      "correctIndex": 2,
      "explanation": "Der Pilz Hemileia vastatrix bildet orangefarbene Sporenpusteln an der Blattunterseite, führt zu starkem Blattfall und kann ganze Arabica-Plantagen schwer schädigen.",
      "exp": "Der Pilz Hemileia vastatrix bildet orangefarbene Sporenpusteln an der Blattunterseite, führt zu starkem Blattfall und kann ganze Arabica-Plantagen schwer schädigen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Wie schädigt der Kaffeekirschenkäfer (Broca, Hypothenemus hampei) die Kaffeeernte?",
      "a": [
        "Er frisst ausschließlich die jungen Baumwurzeln an",
        "Er saugt den Nektar aus ungeöffneten Blütenknospen",
        "Er zerstört nur die Rinde am unteren Hauptstamm",
        "Er bohrt sich in Kirschen und legt Eier im Samen ab"
      ],
      "correctIndex": 3,
      "explanation": "Das winzige Weibchen des Kaffeekirschenkäfers bohrt ein kleines Loch in die Frucht und legt Eier direkt in die Bohne; die schlüpfenden Larven fressen das Innere und verursachen Defekte.",
      "exp": "Das winzige Weibchen des Kaffeekirschenkäfers bohrt ein kleines Loch in die Frucht und legt Eier direkt in die Bohne; die schlüpfenden Larven fressen das Innere und verursachen Defekte."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche Katastrophe zwang Sri Lanka (damals Ceylon) in den 1870er Jahren zum Umstieg von Kaffee auf Tee?",
      "a": [
        "Eine verheerende Kaffeerost-Epidemie",
        "Ein mehrjähriger Vulkanausbruch im Gebirge",
        "Ein komplettes Exportverbot aus Großbritannien",
        "Ein jahrzehntelanger Dauerfrost im Tiefland"
      ],
      "correctIndex": 0,
      "explanation": "Bis 1869 war Ceylon einer der größten Kaffeeexporteure der Welt; dann vernichtete der Kaffeerost nahezu die gesamten Plantagen, woraufhin die Pflanzer auf Ceylon-Tee umstiegen.",
      "exp": "Bis 1869 war Ceylon einer der größten Kaffeeexporteure der Welt; dann vernichtete der Kaffeerost nahezu die gesamten Plantagen, woraufhin die Pflanzer auf Ceylon-Tee umstiegen."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Was bezeichnet man in der Aufbereitungsstation nach der Ernte als „Floaters“?",
      "a": [
        "Besonders schwere, zuckerreiche Spitzenkirschen",
        "Leichte, defekte Kirschen, die im Wasser oben schwimmen",
        "Kaffeebäume, die direkt an Flussufern wachsen",
        "Bohnen, die beim Trocknen in der Luft gewendet werden"
      ],
      "correctIndex": 1,
      "explanation": "Im Wasserbecken sinken dichte, gesunde Kaffeekirschen zu Boden, während unreife, ausgetrocknete oder von Insekten ausgehöhlte Kirschen als Floaters an der Oberfläche abgeschöpft werden.",
      "exp": "Im Wasserbecken sinken dichte, gesunde Kaffeekirschen zu Boden, während unreife, ausgetrocknete oder von Insekten ausgehöhlte Kirschen als Floaters an der Oberfläche abgeschöpft werden."
    },
    {
      "cat": "kaffee_herkunft",
      "q": "Welche langfristige Folge hat der Klimawandel für den Anbau von Coffea arabica in tropischen Bergregionen?",
      "a": [
        "Die optimale Anbauzone wandert immer tiefer an die Küste",
        "Arabica benötigt durch Hitze künftig keinen Regen mehr",
        "Geeignete Lagen rücken höher hinauf und werden kleiner",
        "Kaffeerost verschwindet in wärmeren Höhen vollständig"
      ],
      "correctIndex": 2,
      "explanation": "Steigende Durchschnittstemperaturen zwingen den empfindlichen Arabica-Anbau in immer höhere Berglagen, wo die verfügbare Fläche kleiner wird und Schädlinge wie Kaffeerost ebenfalls nachrücken.",
      "exp": "Steigende Durchschnittstemperaturen zwingen den empfindlichen Arabica-Anbau in immer höhere Berglagen, wo die verfügbare Fläche kleiner wird und Schädlinge wie Kaffeerost ebenfalls nachrücken."
    }
  ];
  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBank === 'function') {
    window.ArcadeQuizEngine.registerBank('kaffee_herkunft', DATA);
  }
})();
