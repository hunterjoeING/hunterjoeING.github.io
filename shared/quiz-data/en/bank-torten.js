// English quiz bank for "torten" (75 questions: Cakes, Patisserie & Baking Craft)
(function () {
  const QUESTIONS = [
    {
      cat: "klassiker_de_at",
      diff: "easy",
      q: "Under German pastry guidelines, what is strictly required to soak an authentic Black Forest cake (Schwarzwälder Kirschtorte)?",
      a: [
        "Genuine Black Forest Kirschwasser (clear cherry brandy)",
        "Dark cherry liqueur of at least 20% ABV",
        "Reduced sour-cherry juice spiked with neutral spirit",
        "A generous splash of oak-aged dark rum"
      ],
      explanation: "Without authentic Black Forest Kirschwasser flavor, a cake may not legally bear that name in Germany. With ~200 ml per cake, it is definitely not for kids!",
      exp: "Without authentic Black Forest Kirschwasser flavor, a cake may not legally bear that name in Germany. With ~200 ml per cake, it is definitely not for kids!"
    },
    {
      cat: "klassiker_de_at",
      diff: "easy",
      q: "What legendary dispute raged for decades between Hotel Sacher and Demel bakery in Vienna?",
      a: [
        "Whether apricot jam is layered in the middle as well as under the glaze",
        "What cocoa percentage is required for the dark chocolate glaze",
        "Whether unsweetened whipped cream must accompany every slice",
        "Which type of flour must be used for the sponge layers"
      ],
      explanation: "The nearly 10-year lawsuit ended in compromise: Hotel Sacher uses two jam layers ('Original Sacher-Torte'), while Demel uses one beneath the glaze ('Eduard-Sacher-Torte').",
      exp: "The nearly 10-year lawsuit ended in compromise: Hotel Sacher uses two jam layers ('Original Sacher-Torte'), while Demel uses one beneath the glaze ('Eduard-Sacher-Torte')."
    },
    {
      cat: "klassiker_de_at",
      diff: "easy",
      q: "What signature coating traditionally covers the outside of a Frankfurter Kranz?",
      a: [
        "Caramelized brittle (Krokant) of toasted hazelnuts or almonds",
        "Fine shavings of dark and milk couverture chocolate",
        "Thick flakes of lightly toasted shredded coconut",
        "Colorful sprinkles of tinted powdered-sugar icing"
      ],
      explanation: "The ring recalls an imperial crown, the candied red cherries symbolize rubies, and the golden brittle represents shimmering gold!",
      exp: "The ring recalls an imperial crown, the candied red cherries symbolize rubies, and the golden brittle represents shimmering gold!"
    },
    {
      cat: "klassiker_de_at",
      diff: "easy",
      q: "How is the signature wave pattern created inside the popular Donauwelle (Danube Wave) cake?",
      a: [
        "By sour cherries sinking into the batter as it bakes",
        "By swirling the batter spirally with a large carving fork",
        "By uneven heating between top and bottom oven elements",
        "By using different amounts of baking powder in the light batter"
      ],
      explanation: "Sour cherries sit atop the two-tone batter; as they sink under their own weight, they pull the dark cocoa layer downward into waves.",
      exp: "Sour cherries sit atop the two-tone batter; as they sink under their own weight, they pull the dark cocoa layer downward into waves."
    },
    {
      cat: "klassiker_de_at",
      diff: "easy",
      q: "According to the most famous legend, how did the classic German Bienenstich (Bee Sting Cake) get its name?",
      a: [
        "Baker's apprentices once drove off attackers by hurling beehives",
        "Its inventor was painfully stung while harvesting almonds",
        "The hot honey-almond topping burned like a venomous sting",
        "Real bees were lured by the sweet floral scent of the dough"
      ],
      explanation: "Legend says young bakers in Andernach defended their town in 1474 by dropping beehives from the walls onto raiders from Linz—and baked this cake to celebrate!",
      exp: "Legend says young bakers in Andernach defended their town in 1474 by dropping beehives from the walls onto raiders from Linz—and baked this cake to celebrate!"
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "How many thin sponge layers make up a traditional Munich Prinzregententorte, and why?",
      a: [
        "Eight layers representing Bavaria's eight historic administrative districts",
        "Six layers symbolizing Bavaria's six major rivers",
        "Ten layers honoring the Bavarian prince's ten children",
        "Four layers representing the four seasons at the royal palace"
      ],
      explanation: "Created for Prince Regent Luitpold, the eight layers represented Bavaria's eight regions. After 1945 Bavaria lost the Palatinate, yet the eight-layer tradition endured.",
      exp: "Created for Prince Regent Luitpold, the eight layers represented Bavaria's eight regions. After 1945 Bavaria lost the Palatinate, yet the eight-layer tradition endured."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "What baking-history record does Upper Austria's Linzer Torte hold?",
      a: [
        "Oldest known cake recipe preserved by name",
        "First cake made with industrial baking powder",
        "Most expensive celebration cake at Vienna's imperial court",
        "First pastry made with completely sugar-free shortcrust"
      ],
      explanation: "A handwritten recipe from Admont Abbey dates all the way back to 1653—featuring nutty spiced dough and the classic lattice over currant or raspberry jam.",
      exp: "A handwritten recipe from Admont Abbey dates all the way back to 1653—featuring nutty spiced dough and the classic lattice over currant or raspberry jam."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "What distinguishes the top layer of the Hungarian Dobostorte invented by József Dobos?",
      a: [
        "A hard shell of caramelized sugar",
        "A thick lattice of candied orange slices",
        "A thin layer of gold-dusted marzipan",
        "A glossy mirror of tart sour-cherry jelly"
      ],
      explanation: "József Dobos scored the caramel while still warm so slices wouldn't crush the cake when cut—the crisp topping also kept the cake from drying out.",
      exp: "József Dobos scored the caramel while still warm so slices wouldn't crush the cake when cut—the crisp topping also kept the cake from drying out."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "Which dough combination gives northern Germany's Friesentorte its unmistakable crunch?",
      a: [
        "Crisp puff pastry paired with tender shortcrust",
        "Soft yeast dough topped with crunchy butter streusel",
        "Delicate sponge wrapped in thick choux pastry",
        "Thin quark-oil dough filled with crisp phyllo"
      ],
      explanation: "Between puff-pastry and shortcrust layers sit traditional plum jam and generous whipped cream, with the top pastry often pre-cut into neat wedges.",
      exp: "Between puff-pastry and shortcrust layers sit traditional plum jam and generous whipped cream, with the top pastry often pre-cut into neat wedges."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "Which dairy product forms the flavorful heart of a traditional German Käsesahnetorte alongside cream?",
      a: [
        "Low-fat quark mixed with egg yolk, sugar, and lemon",
        "Pure mascarpone scented with grated tonka bean",
        "Rich double-cream cheese with sweetened condensed milk",
        "Greek sheep's yogurt with honey and bourbon vanilla"
      ],
      explanation: "Unlike American cheesecake, Germany relies on quark combined with gelatin and whipped cream between sponge layers for an airy, tangy lightness.",
      exp: "Unlike American cheesecake, Germany relies on quark combined with gelatin and whipped cream between sponge layers for an airy, tangy lightness."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "What sets the classic German Herrentorte apart in flavor from many sweeter cream cakes?",
      a: [
        "Multiple thin sponge layers with tart wine cream and dark chocolate",
        "Dark rye flour batter seasoned boldly with caraway",
        "A filling of candied bacon and spicy chili gel",
        "A thick layer of salted peanut butter and smoked almond"
      ],
      explanation: "Designed as a less-sweet counterpoint to coffee-klatsch cakes, it pairs tart wine cream with dark couverture chocolate.",
      exp: "Designed as a less-sweet counterpoint to coffee-klatsch cakes, it pairs tart wine cream with dark couverture chocolate."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "What usually forms the very bottom foundation of a traditional Black Forest cake?",
      a: [
        "A wafer-thin pre-baked shortcrust base",
        "A layer of crushed caramelized wafer bits",
        "A firm crust of crumbled ladyfingers and butter",
        "A dried disc of sweet white almond meringue"
      ],
      explanation: "A thin shortcrust base gives the juicy cream cake structural stability so it stays intact instead of turning soggy when sliced and lifted.",
      exp: "A thin shortcrust base gives the juicy cream cake structural stability so it stays intact instead of turning soggy when sliced and lifted."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "Why does a Frankfurter Kranz have a distinctive round hole in the middle?",
      a: [
        "Because it is traditionally baked in a ring-shaped crown pan",
        "So hot buttercream can drain inward while filling",
        "To leave room for a lit candle at weddings",
        "Because the batter would never bake through in the center"
      ],
      explanation: "Its ring evokes the imperial crown of the Holy Roman Empire, as Frankfurt was for centuries the coronation city of German emperors.",
      exp: "Its ring evokes the imperial crown of the Holy Roman Empire, as Frankfurt was for centuries the coronation city of German emperors."
    },
    {
      cat: "klassiker_de_at",
      diff: "mid",
      q: "What forms the structural backbone of Austria's traditional Malakow-Torte?",
      a: [
        "Ladyfingers soaked in rum or maraschino liqueur",
        "Freshly baked thin vanilla wafers",
        "Paper-thin slices of dry pound cake",
        "Toasted slices of buttery brioche"
      ],
      explanation: "Layered much like tiramisu—ladyfingers, almond liqueur or rum, and rich almond-vanilla cream—it honors the Duke of Malakoff (1855).",
      exp: "Layered much like tiramisu—ladyfingers, almond liqueur or rum, and rich almond-vanilla cream—it honors the Duke of Malakoff (1855)."
    },
    {
      cat: "klassiker_de_at",
      diff: "pro",
      q: "What make up the signature layers of the Hungarian-Austrian Esterházy-Torte?",
      a: [
        "Light almond-meringue discs and cognac buttercream",
        "Dark cake layers and tangy plum jam",
        "Buttery shortcrust and thick nougat filling",
        "Fluffy yeast dough and creamy vanilla custard"
      ],
      explanation: "Baked completely flourless with whipped egg whites, sugar, and ground almonds, it is topped with white glaze bearing the famous feathered chocolate pattern.",
      exp: "Baked completely flourless with whipped egg whites, sugar, and ground almonds, it is topped with white glaze bearing the famous feathered chocolate pattern."
    },
    {
      cat: "klassiker_de_at",
      diff: "pro",
      q: "What is the craft secret behind baking true Baumkuchen (tree cake) for a Baumkuchen torte?",
      a: [
        "Grilling thin layer after layer under intense top heat",
        "Aging the batter for three days in a cool cellar",
        "Gently poaching the batter inside a steam bath",
        "Smoking it inside rotating wooden drums over beechwood"
      ],
      explanation: "Traditional Baumkuchen pours batter onto a rotating spit before open heat; torte versions bake each paper-thin ring one by one under the broiler!",
      exp: "Traditional Baumkuchen pours batter onto a rotating spit before open heat; torte versions bake each paper-thin ring one by one under the broiler!"
    },
    {
      cat: "klassiker_de_at",
      diff: "pro",
      q: "What characterizes the filling of a traditional Lübeck marzipan torte?",
      a: [
        "Nutty marzipan whipped cream wrapped in a thin marzipan jacket",
        "Thick quark cream topped with chopped walnuts",
        "Tart cherry jam spiked with almond liqueur",
        "Rich chocolate mousse dusted with sweet cocoa powder"
      ],
      explanation: "Lübeck is famous for top-grade marzipan (at least 70% almond paste, max 30% added sugar), paired here with fine sponge and marzipan cream.",
      exp: "Lübeck is famous for top-grade marzipan (at least 70% almond paste, max 30% added sugar), paired here with fine sponge and marzipan cream."
    },
    {
      cat: "klassiker_de_at",
      diff: "pro",
      q: "What do pastry chefs mean by 'ganache', the star of truffle cakes?",
      a: [
        "A silky emulsion of hot cream and chocolate",
        "Stiffly whipped egg white flavored with truffle oil",
        "Sweetened batter with ground black walnuts",
        "Cooked custard thickened with wheat flour and fat"
      ],
      explanation: "Ganache is the heart of every truffle cake: adjusting the cream-to-chocolate ratio yields either velvety frosting or firm praline filling.",
      exp: "Ganache is the heart of every truffle cake: adjusting the cream-to-chocolate ratio yields either velvety frosting or firm praline filling."
    },
    {
      cat: "internationale_ikonen",
      diff: "easy",
      q: "What striking shell and garnish make Sweden's Princess Cake (Prinsesstårta) unmistakable?",
      a: [
        "A green marzipan dome topped with a pink marzipan rose",
        "Bright yellow lemon icing topped with blue sugar pearls",
        "Snow-white meringue crowned with blue cornflowers",
        "Deep-red strawberry glaze coated in white chocolate"
      ],
      explanation: "Originally created by Jenny Åkerström for three Swedish princesses, the green-domed Prinsesstårta is Sweden's beloved signature cake.",
      exp: "Originally created by Jenny Åkerström for three Swedish princesses, the green-domed Prinsesstårta is Sweden's beloved signature cake."
    },
    {
      cat: "internationale_ikonen",
      diff: "easy",
      q: "What is the decisive main-ingredient difference between New York cheesecake and German Käsekuchen?",
      a: [
        "Full-fat cream cheese instead of traditional low-fat quark",
        "Sweetened condensed milk instead of fresh whole milk",
        "Firm goat cheese instead of mild cow's-milk quark",
        "Pure mascarpone instead of creamy ricotta"
      ],
      explanation: "American cheesecake relies on dense, velvety cream cheese (often with sour cream), whereas quark gives German Käsekuchen an airier, tangier bite.",
      exp: "American cheesecake relies on dense, velvety cream cheese (often with sour cream), whereas quark gives German Käsekuchen an airier, tangier bite."
    },
    {
      cat: "internationale_ikonen",
      diff: "easy",
      q: "In honor of which famous figure was the delicate meringue dessert Pavlova created in the 1920s?",
      a: [
        "Russian prima ballerina Anna Pavlova",
        "Physicist and chemist Marie Curie",
        "Swedish opera singer Jenny Lind",
        "British monarch Queen Victoria"
      ],
      explanation: "Both Australia and New Zealand claim the Pavlova—its crisp white meringue with cream and fruit evokes the ballerina's fluttering tutu.",
      exp: "Both Australia and New Zealand claim the Pavlova—its crisp white meringue with cream and fruit evokes the ballerina's fluttering tutu."
    },
    {
      cat: "internationale_ikonen",
      diff: "easy",
      q: "Which topping traditionally crowns a classic modern carrot cake?",
      a: [
        "A sweet-tangy cream cheese frosting",
        "A thick glaze of bitter dark chocolate",
        "A bright layer of jellied carrot juice",
        "A simple glaze of powdered sugar and kirsch"
      ],
      explanation: "Cream cheese frosting (cream cheese, butter, powdered sugar, vanilla) balances moist spiced carrot cake studded with nuts.",
      exp: "Cream cheese frosting (cream cheese, butter, powdered sugar, vanilla) balances moist spiced carrot cake studded with nuts."
    },
    {
      cat: "internationale_ikonen",
      diff: "easy",
      q: "What does the name of France's puff-pastry slice 'mille-feuille' literally translate to?",
      a: [
        "A thousand leaves (layers)",
        "Sweet layers",
        "Delicate breath",
        "Royal feast"
      ],
      explanation: "Classic puff pastry with six single folds technically produces up to 729 dough and 728 butter layers—nearly 1,500 paper-thin sheets!",
      exp: "Classic puff pastry with six single folds technically produces up to 729 dough and 728 butter layers—nearly 1,500 paper-thin sheets!"
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "What is the visual and flavor trademark of the Basque burnt cheesecake?",
      a: [
        "A nearly black caramelized top over a creamy, almost molten center",
        "A double crust of ultra-crisp chocolate shortbread",
        "A filling of flambéed forest berries and mint",
        "A thick top layer of grated sheep's-milk Manchego"
      ],
      explanation: "Invented at La Viña in San Sebastián, it bakes hot without a water bath—creating bittersweet caramel notes outside and a custard-soft core.",
      exp: "Invented at La Viña in San Sebastián, it bakes hot without a water bath—creating bittersweet caramel notes outside and a custard-soft core."
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "What historically gave famous Red Velvet Cake its reddish tint before food dye became standard?",
      a: [
        "Reaction between natural cocoa and acidic buttermilk",
        "Large amounts of freshly pressed beetroot juice",
        "Soaking the batter for days in dry red wine",
        "Powdered dried hibiscus petals"
      ],
      explanation: "Natural cocoa carries anthocyanins that redden in acid (vinegar and buttermilk). During WWII rationing, bakers also sometimes added beet juice.",
      exp: "Natural cocoa carries anthocyanins that redden in acid (vinegar and buttermilk). During WWII rationing, bakers also sometimes added beet juice."
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "Which flavors define Paris's world-famous French Opéra cake?",
      a: [
        "Thin almond sponge soaked in coffee syrup with chocolate ganache",
        "Airy cream puffs filled with passion-fruit cream",
        "Caramelized puff pastry layered with tart raspberries",
        "Toasted shortcrust with light pear mousse"
      ],
      explanation: "Created by Maison Dalloyau, its sleek rectangular layers mirror the Paris Opera stage—blending coffee syrup, coffee buttercream, and dark ganache.",
      exp: "Created by Maison Dalloyau, its sleek rectangular layers mirror the Paris Opera stage—blending coffee syrup, coffee buttercream, and dark ganache."
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "Why does the beloved Latin American cake 'Tres Leches' translate to 'Three-Milk Cake'?",
      a: [
        "It is soaked in condensed milk, evaporated milk, and cream",
        "The batter combines cow's, sheep's, and goat's milk",
        "It contains milk powder, buttermilk, and whey",
        "It is dipped in cold, warm, and boiling milk in turn"
      ],
      explanation: "An ultra-airy sponge absorbs sweetened condensed milk, evaporated milk, and heavy cream completely without collapsing!",
      exp: "An ultra-airy sponge absorbs sweetened condensed milk, evaporated milk, and heavy cream completely without collapsing!"
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "What makes up the classic British Victoria sponge cake?",
      a: [
        "Two sponge layers filled with raspberry jam and vanilla cream",
        "A heavy fruitcake soaked in dark Scotch whisky",
        "A steamed spice pudding drenched in warm custard",
        "A delicate lemon cake coated in royal icing"
      ],
      explanation: "Queen Victoria enjoyed a slice with afternoon tea; modern baking powder made the mid-19th-century sponge remarkably light.",
      exp: "Queen Victoria enjoyed a slice with afternoon tea; modern baking powder made the mid-19th-century sponge remarkably light."
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "According to legend, what kitchen mishap led to the invention of France's Tarte Tatin?",
      a: [
        "Apples caramelized too long in butter and were topped with pastry",
        "The tart fell off the table and was served upside down",
        "Salt was accidentally swapped for white granulated sugar",
        "Yeast dough failed to rise and was pan-fried instead"
      ],
      explanation: "Stéphanie Tatin noticed apples scorching in butter and sugar, hastily draped pastry on top, baked it, and flipped it upside down to save dessert!",
      exp: "Stéphanie Tatin noticed apples scorching in butter and sugar, hastily draped pastry on top, baked it, and flipped it upside down to save dessert!"
    },
    {
      cat: "internationale_ikonen",
      diff: "mid",
      q: "Which Italian fortified wine traditionally belongs in the classic recipe for authentic tiramisu?",
      a: [
        "Marsala from Sicily",
        "Chianti from Tuscany",
        "Prosecco from Veneto",
        "Limoncello from Sorrento"
      ],
      explanation: "While amaretto is sometimes substituted, the classic Venetian recipe pairs espresso and mascarpone with amber Sicilian Marsala wine.",
      exp: "While amaretto is sometimes substituted, the classic Venetian recipe pairs espresso and mascarpone with amber Sicilian Marsala wine."
    },
    {
      cat: "internationale_ikonen",
      diff: "pro",
      q: "Which classic French pastry element crowns the outer rim of the famous Saint-Honoré cake?",
      a: [
        "Small filled profiteroles dipped in glossy caramel",
        "Delicate colorful almond macarons",
        "Rolled mini-crêpes filled with orange liqueur cream",
        "Fried dough balls dusted with cinnamon sugar"
      ],
      explanation: "Named for bakers' patron saint Honoré, it unites puff pastry, choux pastry, shiny caramel, and light Chiboust cream.",
      exp: "Named for bakers' patron saint Honoré, it unites puff pastry, choux pastry, shiny caramel, and light Chiboust cream."
    },
    {
      cat: "internationale_ikonen",
      diff: "pro",
      q: "What quirky feature defines America's Boston Cream Pie?",
      a: [
        "Technically it is a layer cake, not a pie at all",
        "It originated in Philadelphia rather than Boston",
        "It contains neither cream nor dairy in the filling",
        "It was once eaten as a savory lunch dish"
      ],
      explanation: "Despite the name, it is two sponge layers with pastry cream and chocolate glaze—baked back then in cake tins called 'pie pans'.",
      exp: "Despite the name, it is two sponge layers with pastry cream and chocolate glaze—baked back then in cake tins called 'pie pans'."
    },
    {
      cat: "internationale_ikonen",
      diff: "pro",
      q: "How does American 'Black Forest Cake' at many U.S. bakeries differ from the German original?",
      a: [
        "It is often baked completely alcohol-free with sweet cherries",
        "Only white couverture chocolate is used instead of dark",
        "The base is traditionally crushed graham crackers",
        "Cream is replaced by thick peanut butter frosting"
      ],
      explanation: "Because alcohol in baked goods often faces restrictions or preferences in the U.S., many bakeries omit the signature Kirschwasser entirely.",
      exp: "Because alcohol in baked goods often faces restrictions or preferences in the U.S., many bakeries omit the signature Kirschwasser entirely."
    },
    {
      cat: "teige_cremes_physik",
      diff: "easy",
      q: "Why does genuine sponge cake (Biskuit) rise wonderfully in a hot oven even without baking powder?",
      a: [
        "Because of air mechanically whipped into the eggs",
        "Through natural lactic-acid fermentation in the flour",
        "From a chemical reaction between granulated sugar and heat",
        "From high-proof alcohol evaporating in the batter"
      ],
      explanation: "Tiny air bubbles trapped in whipped eggs expand dramatically in heat while egg proteins set into a stable, cottony crumb.",
      exp: "Tiny air bubbles trapped in whipped eggs expand dramatically in heat while egg proteins set into a stable, cottony crumb."
    },
    {
      cat: "teige_cremes_physik",
      diff: "easy",
      q: "What does the classic German baker's '1-2-3 dough' rule mean for shortcrust pastry?",
      a: [
        "1 part sugar, 2 parts butter, 3 parts flour",
        "1 part eggs, 2 parts sugar, 3 parts butter",
        "1 part flour, 2 parts water, 3 parts nuts",
        "1 part milk, 2 parts butter, 3 parts starch"
      ],
      explanation: "The golden ratio is 1 part sugar, 2 parts butter, 3 parts flour (e.g., 100 g / 200 g / 300 g)—knead quickly so butter stays cool!",
      exp: "The golden ratio is 1 part sugar, 2 parts butter, 3 parts flour (e.g., 100 g / 200 g / 300 g)—knead quickly so butter stays cool!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "easy",
      q: "What base is used to make traditional German buttercream?",
      a: [
        "Cooked milk-and-starch vanilla pudding",
        "Pure sugar syrup and stiff whipped egg whites",
        "Raw egg yolks whipped over a steam bath",
        "Whipped cream blended with coconut fat"
      ],
      explanation: "Soft butter is creamed and beaten spoon by spoon with room-temperature pudding—if temperatures differ, the cream curdles!",
      exp: "Soft butter is creamed and beaten spoon by spoon with room-temperature pudding—if temperatures differ, the cream curdles!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "easy",
      q: "Why does heavy cream whip best when thoroughly chilled and high in fat?",
      a: [
        "Fat globules solidify to build a stable air-holding lattice",
        "Cold activates lactic bacteria to generate extra foam",
        "Warm cream absorbs too much ambient humidity",
        "Milk sugar only crystallizes below 4°C"
      ],
      explanation: "Above 15°C, milk fat softens and can no longer trap air bubbles—turning cream quickly into butter instead!",
      exp: "Above 15°C, milk fat softens and can no longer trap air bubbles—turning cream quickly into butter instead!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "easy",
      q: "Why do bakers place dried legumes on parchment paper when blind-baking a tart shell?",
      a: [
        "To keep the bottom from puffing up and sides from shrinking",
        "To lend the crust a savory roasted aroma",
        "So bean moisture soaks into the dough",
        "To cut oven baking time in half"
      ],
      explanation: "The weight of dried beans, peas, or ceramic pie weights keeps the pastry flat before wet filling goes in.",
      exp: "The weight of dried beans, peas, or ceramic pie weights keeps the pastry flat before wet filling goes in."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "Which ingredient distinguishes a 'Wiener Boden' (Viennese sponge) from pure fatless sponge?",
      a: [
        "Melted cooled butter for extra elasticity and moistness",
        "A generous splash of whole milk or liquid cream",
        "A double portion of fresh baker's yeast",
        "Finely ground hazelnuts replacing wheat flour"
      ],
      explanation: "Melted butter makes Viennese sponge more elastic, tender, and moist—ideal for sturdy multi-tier celebration cakes.",
      exp: "Melted butter makes Viennese sponge more elastic, tender, and moist—ideal for sturdy multi-tier celebration cakes."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "What happens when cooking choux pastry ('panade') on the stove?",
      a: [
        "Starch gelatinizes and excess water evaporates",
        "Flour toasts brown to eliminate bitter notes",
        "Sugar caramelizes for a dark crust",
        "Fat completely separates from the liquid"
      ],
      explanation: "Once a white film coats the pot bottom, the starch is gelatinized; oven steam then puffs cream puffs and éclairs tall and hollow!",
      exp: "Once a white film coats the pot bottom, the starch is gelatinized; oven steam then puffs cream puffs and éclairs tall and hollow!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "How are egg whites pasteurized and stabilized in Italian meringue buttercream?",
      a: [
        "Hot sugar syrup is streamed slowly into whipping egg whites",
        "Egg whites are briefly boiled with gelatin powder",
        "High-proof alcohol chemically denatures the whites",
        "Fresh lemon juice is folded in 1-to-1"
      ],
      explanation: "Syrup at ~118°C pasteurizes the whites into a glossy, ultra-stable foam before soft butter is beaten in.",
      exp: "Syrup at ~118°C pasteurizes the whites into a glossy, ultra-stable foam before soft butter is beaten in."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "What dark-chocolate-to-cream ratio is the rule of thumb for a firm, spreadable ganache?",
      a: [
        "About 2 parts chocolate to 1 part cream (2:1)",
        "About 1 part chocolate to 4 parts cream (1:4)",
        "About 3 parts cream to 1 part chocolate (3:1)",
        "Exactly 5 parts chocolate to 1 part cream (5:1)"
      ],
      explanation: "Dark chocolate takes ~2:1 (e.g., 400 g to 200 g cream); milk chocolate needs ~2.5:1 and white chocolate ~3:1.",
      exp: "Dark chocolate takes ~2:1 (e.g., 400 g to 200 g cream); milk chocolate needs ~2.5:1 and white chocolate ~3:1."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "Why does a gelatin cream often fail to set when mixed with fresh pineapple, kiwi, or papaya?",
      a: [
        "Natural enzymes break down the gelatin's protein chains",
        "Natural fruit acid completely neutralizes sugar",
        "High water content dilutes the gelatin too much",
        "Tiny fruit seeds prevent the cream from chilling"
      ],
      explanation: "Bromelain (pineapple) and actinidain (kiwi) digest gelatin proteins—briefly cooking the fruit or using canned fruit deactivates them!",
      exp: "Bromelain (pineapple) and actinidain (kiwi) digest gelatin proteins—briefly cooking the fruit or using canned fruit deactivates them!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "From which plant source is the vegan gelling agent agar-agar harvested?",
      a: [
        "Dried and refined red seaweed (marine algae)",
        "Kernels of sun-dried bitter almonds",
        "Bark of South American birch trees",
        "Starchy tubers of the cassava plant"
      ],
      explanation: "Agar-agar sets much more firmly than animal gelatin and must boil vigorously for 1–2 minutes to activate full gelling power.",
      exp: "Agar-agar sets much more firmly than animal gelatin and must boil vigorously for 1–2 minutes to activate full gelling power."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "Why must couverture chocolate be properly tempered before coating a cake?",
      a: [
        "So stable fat crystals form for glossy sheen and crisp snap",
        "To push its melting point above 60°C",
        "So sugar dissolves evenly throughout the cocoa",
        "To evaporate unpleasant bitter compounds"
      ],
      explanation: "Only Form V (beta) cocoa-butter crystals yield a satin gloss, clean snap, and prevent chalky gray fat bloom.",
      exp: "Only Form V (beta) cocoa-butter crystals yield a satin gloss, clean snap, and prevent chalky gray fat bloom."
    },
    {
      cat: "teige_cremes_physik",
      diff: "mid",
      q: "Why should the sides of a springform pan never be greased when baking sponge cake?",
      a: [
        "Batter slides down greased walls and collapses into a dome",
        "Hot grease causes dangerous flare-ups in the oven",
        "Grease chemically dissolves parchment on the base",
        "The sponge develops an unpleasant rancid taste"
      ],
      explanation: "Sponge batter needs to cling and 'climb' dry walls; grease lets it slip downward, forming a hump that sinks upon cooling!",
      exp: "Sponge batter needs to cling and 'climb' dry walls; grease lets it slip downward, forming a hump that sinks upon cooling!"
    },
    {
      cat: "teige_cremes_physik",
      diff: "pro",
      q: "What forms the foundation of traditional French buttercream?",
      a: [
        "Egg yolks or whole eggs whipped frothy with hot sugar syrup",
        "Pureed applesauce mixed with toasted nut flour",
        "Whipped cream blended with cocoa butter",
        "Fine quark sweetened with runny honey"
      ],
      explanation: "French buttercream uses yolks rather than whites—giving a warm golden hue, rich flavor, and velvety melt.",
      exp: "French buttercream uses yolks rather than whites—giving a warm golden hue, rich flavor, and velvety melt."
    },
    {
      cat: "teige_cremes_physik",
      diff: "pro",
      q: "What happens physically if cake batter is over-mixed vigorously after adding flour?",
      a: [
        "Gluten forms tough strands, making the crumb gummy and dense",
        "Baking powder loses all chemical leavening power",
        "Sugar burns from friction heat inside the bowl",
        "Egg yolks permanently separate from liquid butterfat"
      ],
      explanation: "Once flour goes in, fold briefly! Over-mixing builds tough gluten networks, turning a tender cake rubbery.",
      exp: "Once flour goes in, fold briefly! Over-mixing builds tough gluten networks, turning a tender cake rubbery."
    },
    {
      cat: "teige_cremes_physik",
      diff: "pro",
      q: "Which German wheat-flour type is the artisan standard for delicate sponge cakes?",
      a: [
        "Type 405 (low mineral and gluten content)",
        "Type 1050 (high bran and fiber content)",
        "Type 812 for hearty dark mixed breads",
        "Type 550 classic strong bread and pizza flour"
      ],
      explanation: "Type 405 is finely milled, pale, and lower in tough gluten—giving sponge and pound cakes their tender, fine crumb.",
      exp: "Type 405 is finely milled, pale, and lower in tough gluten—giving sponge and pound cakes their tender, fine crumb."
    },
    {
      cat: "deko_handwerk",
      diff: "easy",
      q: "Why should rolled fondant never directly touch fresh whipped cream or pudding filling?",
      a: [
        "Moisture dissolves the fondant sugar, causing it to melt",
        "Milk fat stains white fondant deep black",
        "It triggers a toxic reaction with cornstarch",
        "The cream turns sour within minutes"
      ],
      explanation: "Fondant is nearly pure sugar: water from cream or custard makes it sweat, turn sticky, and literally drip off like syrup!",
      exp: "Fondant is nearly pure sugar: water from cream or custard makes it sweat, turn sticky, and literally drip off like syrup!"
    },
    {
      cat: "deko_handwerk",
      diff: "easy",
      q: "What fundamentally distinguishes real marzipan paste from white rolled fondant?",
      a: [
        "Marzipan is made from almonds; fondant is pure sugar",
        "Marzipan comes from soybeans; fondant from palm oil",
        "Marzipan always contains gelatin; fondant is plant-based",
        "Marzipan melts in the oven while fondant bakes heatproof"
      ],
      explanation: "Marzipan packs fragrant ground almonds and moderate sugar, whereas fondant is powdered sugar, glucose syrup, and water—sweet but neutral.",
      exp: "Marzipan packs fragrant ground almonds and moderate sugar, whereas fondant is powdered sugar, glucose syrup, and water—sweet but neutral."
    },
    {
      cat: "deko_handwerk",
      diff: "easy",
      q: "What is the hallmark look of a modern drip cake?",
      a: [
        "Chocolate or fruit glaze artfully dripping down the sides",
        "A clear cake base made from jellied spring water",
        "A cake doused with coffee syrup right before slicing",
        "Irregularly shaped holes hidden inside the sponge layers"
      ],
      explanation: "Made famous by food bloggers, the drip cake relies on ganache cooled to just the right temperature so drips stop halfway down.",
      exp: "Made famous by food bloggers, the drip cake relies on ganache cooled to just the right temperature so drips stop halfway down."
    },
    {
      cat: "deko_handwerk",
      diff: "easy",
      q: "What do pastry chefs use an offset spatula (cranked palette knife) for when frosting cakes?",
      a: [
        "Ergonomically spreading creams and glazes smoothly",
        "Measuring exact 90-degree corners on sheet cakes",
        "Carrying hot baking trays out of stone ovens",
        "Chopping hard chocolate quickly before melting"
      ],
      explanation: "The angled blade keeps your hand raised above the cake so knuckles stay out of the frosting—essential for smooth sides!",
      exp: "The angled blade keeps your hand raised above the cake so knuckles stay out of the frosting—essential for smooth sides!"
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "What gives modern 'mirror glaze' its astonishingly glossy, reflective finish?",
      a: [
        "An emulsion of gelatin, glucose syrup, and condensed milk",
        "Ultra-fine polishing with edible food wax",
        "Spraying liquid beeswax from an aerosol can",
        "Brushing on several coats of raw egg white"
      ],
      explanation: "Poured over a frozen mousse cake, the gelatin sets instantly into a flawless sheen bright enough to see your reflection!",
      exp: "Poured over a frozen mousse cake, the gelatin sets instantly into a flawless sheen bright enough to see your reflection!"
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "What visual difference separates a 'naked cake' from a 'semi-naked cake'?",
      a: [
        "A semi-naked cake peeks through a thin translucent crumb coat",
        "A naked cake contains zero sponge—only stacked fruit",
        "A semi-naked cake omits all sweet filling creams",
        "A naked cake is flambéed right before serving"
      ],
      explanation: "While naked cakes leave edges completely bare, semi-naked cakes get a scraped-thin frosting veil letting rustic sponge peek through.",
      exp: "While naked cakes leave edges completely bare, semi-naked cakes get a scraped-thin frosting veil letting rustic sponge peek through."
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "What are the ingredients of traditional royal icing for intricate cake decorations?",
      a: [
        "Fine powdered sugar, fresh egg white, and a touch of lemon juice",
        "Melted cocoa butter blended with white chocolate",
        "Whipped cream stabilized with cold agar-agar gel",
        "Runny honey stirred with gluten-free cornstarch"
      ],
      explanation: "Royal icing dries rock-hard and snow-white—classic for Victorian wedding cakes, delicate filigree, and piped lace.",
      exp: "Royal icing dries rock-hard and snow-white—classic for Victorian wedding cakes, delicate filigree, and piped lace."
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "Why does a tall multi-tier wedding cake not collapse under its own weight?",
      a: [
        "Hidden support dowels and firm boards carry each tier separately",
        "Lower tiers are baked from inedible plaster",
        "Using permanently deep-frozen buttercream throughout",
        "Magnetic levitation pins relieving the load"
      ],
      explanation: "Each tier rests on its own cake board supported by wood or plastic dowels beneath—so every tier supports only itself!",
      exp: "Each tier rests on its own cake board supported by wood or plastic dowels beneath—so every tier supports only itself!"
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "What classic piping pattern does a star tip on a pastry bag create?",
      a: [
        "Ridged rosettes, stars, and scalloped shell borders",
        "Perfectly smooth dots and delicate cursive lettering",
        "Flat two-dimensional ribbons for basketweave patterns",
        "Paper-thin green leaves complete with fine veins"
      ],
      explanation: "Open and closed star tips are staples for Black Forest cream swirls, borders, and lush buttercream rosettes.",
      exp: "Open and closed star tips are staples for Black Forest cream swirls, borders, and lush buttercream rosettes."
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "Why does a ball-bearing turntable make frosting a cake so much easier?",
      a: [
        "One hand turns the cake smoothly past a steady spatula",
        "Centrifugal force spreads frosting automatically",
        "It stops hot chocolate glaze from cooling too fast",
        "It doubles as a built-in digital kitchen scale"
      ],
      explanation: "Holding the scraper steady while spinning a smooth turntable delivers razor-sharp, seamless edges.",
      exp: "Holding the scraper steady while spinning a smooth turntable delivers razor-sharp, seamless edges."
    },
    {
      cat: "deko_handwerk",
      diff: "mid",
      q: "Why do pastry chefs almost always assemble mousse and cream cakes inside a tall cake ring?",
      a: [
        "So soft cream sets perfectly straight and vertical while chilling",
        "To block all fridge odors completely",
        "So sponge absorbs moisture faster inside the fridge",
        "Because the ring extends shelf life by several weeks"
      ],
      explanation: "Once gelatin or butter chills firm, sliding off the ring reveals crisp, clean architectural edges!",
      exp: "Once gelatin or butter chills firm, sliding off the ring reveals crisp, clean architectural edges!"
    },
    {
      cat: "deko_handwerk",
      diff: "pro",
      q: "What is the maximum added table sugar legally allowed in protected Lübeck Edelmarzipan?",
      a: [
        "Max 30% sugar to 70% almond paste",
        "Up to 65% sugar to 35% almond paste",
        "Exactly 50% sugar to 50% almond paste",
        "Zero grams of added sugar beyond the base paste"
      ],
      explanation: "Standard marzipan may add up to 50% sugar, whereas Lübeck Edelmarzipan requires at least 70% base paste and max 30% added sugar!",
      exp: "Standard marzipan may add up to 50% sugar, whereas Lübeck Edelmarzipan requires at least 70% base paste and max 30% added sugar!"
    },
    {
      cat: "deko_handwerk",
      diff: "pro",
      q: "Why do modern sugar artists often pick isomalt over table sugar for crystal-clear sculptures?",
      a: [
        "It resists crystallizing and rarely yellows under heat",
        "It is four times sweeter than ordinary white sugar",
        "It dissolves in water at room temperature immediately",
        "It is stretchy and kneads just like yeast dough"
      ],
      explanation: "Isomalt stays glass-clear when melted, resists humidity, and excels for edible gems, waves, and blown sugar bubbles.",
      exp: "Isomalt stays glass-clear when melted, resists humidity, and excels for edible gems, waves, and blown sugar bubbles."
    },
    {
      cat: "deko_handwerk",
      diff: "pro",
      q: "How do pastry chefs create a velvety finish on frozen cakes using an airbrush gun?",
      a: [
        "By spraying a warm cocoa-butter and chocolate mist",
        "By atomizing powdered sugar with vegetable oil",
        "By pulling fine threads of hot caramel through the air",
        "By misting chilled whole milk for rapid moistening"
      ],
      explanation: "Warm cocoa butter hits the frozen surface and freezes in a split second into tiny droplets—creating that signature velvet texture!",
      exp: "Warm cocoa butter hits the frozen surface and freezes in a split second into tiny droplets—creating that signature velvet texture!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "easy",
      q: "Which 19th-century historical event sparked the global trend of snow-white wedding cakes?",
      a: [
        "Queen Victoria's wedding to Prince Albert in 1840",
        "Napoleon Bonaparte's coronation as Emperor of France",
        "Opening of New York's first patisserie salon",
        "A papal decree on the purity of wedding feasts"
      ],
      explanation: "Queen Victoria wore white and topped her cake with pure white royal icing—refined white sugar was a vivid status symbol back then!",
      exp: "Queen Victoria wore white and topped her cake with pure white royal icing—refined white sugar was a vivid status symbol back then!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "easy",
      q: "According to wedding folklore, what does it mean if one partner's hand is higher on the knife when cutting the cake?",
      a: [
        "They are said to 'wear the pants' (have the final say) in the marriage",
        "They have to pay for the family's next car",
        "Twins are predicted during the first year of marriage",
        "They must make morning coffee every single day"
      ],
      explanation: "Guests watch closely during the first slice: placing the hand higher on the handle playfully claims leadership of the household!",
      exp: "Guests watch closely during the first slice: placing the hand higher on the handle playfully claims leadership of the household!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "easy",
      q: "Which classic comedy film staged cinema's biggest pie-and-cake fight?",
      a: [
        "'The Great Race' (1965) directed by Blake Edwards",
        "'Modern Times' (1936) starring Charlie Chaplin",
        "'Some Like It Hot' (1959) starring Marilyn Monroe",
        "'Laurel & Hardy as Master Chefs' (1942)"
      ],
      explanation: "Over 4,000 real cakes and pies flew during that four-minute bakery brawl—taking five days to shoot at hefty cost!",
      exp: "Over 4,000 real cakes and pies flew during that four-minute bakery brawl—taking five days to shoot at hefty cost!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "easy",
      q: "Why is a hot sponge sheet for a Swiss roll rolled up in a damp towel straight out of the oven?",
      a: [
        "So it stays flexible and won't crack when filled later",
        "To halt baking via trapped residual steam",
        "To fuse powdered sugar deeply into the crumb",
        "To press excess fat out of the sponge"
      ],
      explanation: "Rolling once cooled snaps the fragile crust; rolling warm sets a crack-free 'shape memory'!",
      exp: "Rolling once cooled snaps the fragile crust; rolling warm sets a crack-free 'shape memory'!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "What do Germany's pastry guidelines strictly require for a cake to be sold as a true 'Buttercremetorte'?",
      a: [
        "The cream may contain no fat other than real butter",
        "At least half of the cake's total weight must be butter",
        "It must be tinted yellow using chicken egg yolks",
        "The butter must age at least six months beforehand"
      ],
      explanation: "Add even a gram of margarine or palm oil and German law requires selling it as a 'Kremtorte' (with a K) instead!",
      exp: "Add even a gram of margarine or palm oil and German law requires selling it as a 'Kremtorte' (with a K) instead!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "Why do many cream cakes taste noticeably more harmonious on day two than right after baking?",
      a: [
        "Flavors meld and moisture distributes evenly into the sponge",
        "Alcohol content triples via anaerobic secondary fermentation",
        "Flour forms new sweet fructose molecules overnight",
        "Egg proteins liquefy in refrigerator cold"
      ],
      explanation: "Resting lets moisture migrate into the sponge while fats carry vanilla, rum, and chocolate into one unified flavor.",
      exp: "Resting lets moisture migrate into the sponge while fats carry vanilla, rum, and chocolate into one unified flavor."
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "What extraordinary luxury pushed Debbie Wingham's record-setting cake to roughly $75 million?",
      a: [
        "Thousands of real diamonds and gemstones embedded in the decor",
        "A glaze of edible gold from ancient Maya treasures",
        "A 2,000-year-old desert syrup as the sole sweetener",
        "A working perpetual-calendar wristwatch baked inside"
      ],
      explanation: "In 2015, British designer Debbie Wingham crafted a runway-shaped cake in the UAE studded with over 4,000 real diamonds!",
      exp: "In 2015, British designer Debbie Wingham crafted a runway-shaped cake in the UAE studded with over 4,000 real diamonds!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "What world record for the longest cake was set in Kerala, India, in 2020?",
      a: [
        "A cake stretching over six kilometers across connected tables",
        "An 800-meter-tall cake with its own steel frame",
        "A cake matching the diameter of an entire soccer stadium",
        "A 50-ton cake sculpted like the Himalayas"
      ],
      explanation: "Around 1,500 bakers in Thrissur assembled a vanilla-chocolate cake 6.5 km long weighing over 27 tons across thousands of tables!",
      exp: "Around 1,500 bakers in Thrissur assembled a vanilla-chocolate cake 6.5 km long weighing over 27 tons across thousands of tables!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "Which medieval guild split separated bakers from pastry chefs (Konditoren)?",
      a: [
        "Bakers handled bread and flour; pastry chefs refined sugar and honey",
        "Bakers worked only at night; pastry chefs only in afternoons",
        "Bakers served commoners; pastry chefs served only high nobility",
        "Bakers fired wood ovens; pastry chefs used only hard coal"
      ],
      explanation: "'Konditor' derives from Latin 'condire' (to spice or preserve), evolving from medieval gingerbread and sugar artisans.",
      exp: "'Konditor' derives from Latin 'condire' (to spice or preserve), evolving from medieval gingerbread and sugar artisans."
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "mid",
      q: "Why do many British and American couples freeze the top tier of their wedding cake?",
      a: [
        "To eat on their first anniversary or first child's christening",
        "To ceremonially burn it as a charm in case of divorce",
        "Because sugar ferments into honey after a year frozen",
        "To sue the baker under a long-term freshness warranty"
      ],
      explanation: "Traditional boozy fruitcakes sealed under marzipan and royal icing easily stay delicious frozen for over a year!",
      exp: "Traditional boozy fruitcakes sealed under marzipan and royal icing easily stay delicious frozen for over a year!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "pro",
      q: "What minimum alcohol level do German pastry guidelines specify for a Black Forest cake?",
      a: [
        "No fixed percentage, but Kirschwasser must be clearly perceptible",
        "At least 5% pure alcohol by total cake weight",
        "Exactly 10 ml pure spirit per slice sold",
        "At least 15% alcohol by volume in the cream layer"
      ],
      explanation: "The rules state Kirschwasser flavor must be 'clearly noticeable'—a completely alcohol-free cake cannot legally be sold under that name in Germany!",
      exp: "The rules state Kirschwasser flavor must be 'clearly noticeable'—a completely alcohol-free cake cannot legally be sold under that name in Germany!"
    },
    {
      cat: "geschichte_recht_rekorde",
      diff: "pro",
      q: "For whom did French master chef Marie-Antoine Carême create the dessert Charlotte Russe?",
      a: [
        "In honor of Tsar Alexander I of Russia and Princess Charlotte",
        "For Empress Catherine the Great during her spa travels",
        "For Queen Victoria as a portable English train treat",
        "For Empress Sisi of Austria after her coronation in Budapest"
      ],
      explanation: "Carême, 'king of chefs and chef of kings', lined a mold with ladyfingers and filled it with Bavarian cream for his Russian patron!",
      exp: "Carême, 'king of chefs and chef of kings', lined a mold with ladyfingers and filled it with Bavarian cream for his Russian patron!"
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("torten", QUESTIONS);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["torten"] = QUESTIONS;
  }
})();
