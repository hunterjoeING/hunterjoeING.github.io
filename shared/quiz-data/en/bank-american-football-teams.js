// English quiz bank for "american_football_teams" (75 questions: NFL Franchises, History, Stadiums & Fan Culture)
(function () {
  const DATA = [
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which historic industry inspired the name and helmet logo of the Pittsburgh Steelers?",
      a: [
        "Decatur Staleys",
        "Chicago Cardinals",
        "Canton Bulldogs",
        "Akron Pros"
      ],
      exp: "Pittsburgh was the global center of steel production. The logo is based on the 'Steelmark' of the American Iron and Steel Institute.",
      explanation: "Pittsburgh was the global center of steel production. The logo is based on the 'Steelmark' of the American Iron and Steel Institute."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which major historic event of 1849 inspired the name of the San Francisco 49ers?",
      a: [
        "Duluth Eskimos",
        "Pottsville Maroons",
        "Frankford Yellow Jackets",
        "Providence Steam Roller"
      ],
      exp: "Tens of thousands of prospectors poured into California in 1849 to pan for gold. In their honor, the team chose the name 49ers in 1946.",
      explanation: "Tens of thousands of prospectors poured into California in 1849 to pan for gold. In their honor, the team chose the name 49ers in 1946."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Why did team owner George Halas rename his Chicago team from 'Staleys' to 'Bears' in 1922?",
      a: [
        "Steagles (Steelers & Eagles)",
        "Card-Pitt (Cardinals & Steelers)",
        "Bears-Packers Combined Team",
        "Yankee Giants Football Club"
      ],
      exp: "The Chicago Cubs (bear cubs) played baseball at Wrigley Field. Halas reasoned that since football players are bigger and stronger, they should be called 'Bears'.",
      explanation: "The Chicago Cubs (bear cubs) played baseball at Wrigley Field. Halas reasoned that since football players are bigger and stronger, they should be called 'Bears'."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "After which famous historical figure of the Wild West are the Buffalo Bills named?",
      a: [
        "Lamar Hunt",
        "Al Davis",
        "Bud Adams",
        "Ralph Wilson"
      ],
      exp: "A 1947 fan contest produced the name—as a play on the city of Buffalo and the famous showman Buffalo Bill Cody.",
      explanation: "A 1947 fan contest produced the name—as a play on the city of Buffalo and the famous showman Buffalo Bill Cody."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which cultural heritage of Minnesota's population does the name 'Minnesota Vikings' refer to?",
      a: [
        "New York Titans",
        "Boston Patriots",
        "Buffalo Bisons",
        "Dallas Texans"
      ],
      exp: "Minnesota and neighboring states were heavily shaped by Scandinavian settlers, making the Viking a natural symbol.",
      explanation: "Minnesota and neighboring states were heavily shaped by Scandinavian settlers, making the Viking a natural symbol."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which famous work of world literature inspired the team name of the Baltimore Ravens?",
      a: [
        "Baltimore Ravens",
        "Carolina Panthers",
        "Jacksonville Jaguars",
        "Tennessee Titans"
      ],
      exp: "Edgar Allan Poe lived, married, and died in Baltimore. After the move from Cleveland in 1996, fans enthusiastically chose the name 'Ravens'.",
      explanation: "Edgar Allan Poe lived, married, and died in Baltimore. After the move from Cleveland in 1996, fans enthusiastically chose the name 'Ravens'."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which bird gave the Seattle Seahawks their name when founded in 1975?",
      a: [
        "Houston Texans (2002)",
        "Carolina Panthers (1995)",
        "Jacksonville Jaguars (1995)",
        "Baltimore Ravens (1996)"
      ],
      exp: "'Seahawk' is a colloquial name for the osprey. The team logo was also inspired by traditional wood carvings of Indigenous peoples of the Pacific Northwest.",
      explanation: "'Seahawk' is a colloquial name for the osprey. The team logo was also inspired by traditional wood carvings of Indigenous peoples of the Pacific Northwest."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "For what historical reason did the team from Boston/Massachusetts choose the name 'Patriots' in 1960?",
      a: [
        "Art Modell",
        "Paul Brown",
        "Bud Adams",
        "Al Davis"
      ],
      exp: "Boston was the cradle of the American Revolution (Boston Tea Party, Paul Revere). The 'Patriots' originally featured the revolutionary soldier 'Pat Patriot' on their logo.",
      explanation: "Boston was the cradle of the American Revolution (Boston Tea Party, Paul Revere). The 'Patriots' originally featured the revolutionary soldier 'Pat Patriot' on their logo."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What inspired Bert Bell in 1933 when choosing the name 'Philadelphia Eagles'?",
      a: [
        "Robert Irsay",
        "Carroll Rosenbloom",
        "Jim Irsay",
        "Don Shula"
      ],
      exp: "Franklin D. Roosevelt's 'National Recovery Act' used a blue eagle as a symbol of hope during the Great Depression—Bell chose the eagle as a symbol.",
      explanation: "Franklin D. Roosevelt's 'National Recovery Act' used a blue eagle as a symbol of hope during the Great Depression—Bell chose the eagle as a symbol."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "After whom are the Cleveland Browns directly named as one of the very few pro teams?",
      a: [
        "Redskins",
        "Senators",
        "Braves",
        "Federals"
      ],
      exp: "Paul Brown revolutionized coaching (playbooks, film study, helmet radio) and was so revered in Ohio that fans named the team after him.",
      explanation: "Paul Brown revolutionized coaching (playbooks, film study, helmet radio) and was so revered in Ohio that fans named the team after him."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Why is the NFL team from New Orleans called the 'Saints'?",
      a: [
        "Boston",
        "Providence",
        "Hartford",
        "Portland"
      ],
      exp: "The franchise was awarded on November 1, 1966 (All Saints' Day). The famous jazz hymn 'When the Saints Go Marching In' instantly became their signature.",
      explanation: "The franchise was awarded on November 1, 1966 (All Saints' Day). The famous jazz hymn 'When the Saints Go Marching In' instantly became their signature."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "Why did the NFL's oldest continuously operating team, the Arizona Cardinals, carry the name 'Cardinals'?",
      a: [
        "St. Louis",
        "Oakland",
        "San Diego",
        "Baltimore"
      ],
      exp: "In 1901, Chris O'Brien bought faded maroon jerseys from the University of Chicago. When someone remarked they looked red, he replied: 'That's cardinal red!'",
      explanation: "In 1901, Chris O'Brien bought faded maroon jerseys from the University of Chicago. When someone remarked they looked red, he replied: 'That's cardinal red!'"
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which maritime tradition is reflected in the name and crest of the Tampa Bay Buccaneers?",
      a: [
        "Dallas Texans",
        "Houston Oilers",
        "Denver Broncos",
        "Oakland Raiders"
      ],
      exp: "Tampa celebrates the annual Gasparilla Pirate Festival honoring the legendary pirate Gaspar. The 'Bucs' celebrate this heritage with a skull and pirate ship.",
      explanation: "Tampa celebrates the annual Gasparilla Pirate Festival honoring the legendary pirate Gaspar. The 'Bucs' celebrate this heritage with a skull and pirate ship."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which team carries the unofficial honorary title 'America's Team', coined by NFL Films?",
      a: [
        "Los Angeles Rams",
        "San Francisco 49ers",
        "Seattle Seahawks",
        "Arizona Cardinals"
      ],
      exp: "In a 1978 season highlight film, narrator John Facenda first called the Cowboys 'America's Team' because of their nationwide fanbase and cheerleaders.",
      explanation: "In a 1978 season highlight film, narrator John Facenda first called the Cowboys 'America's Team' because of their nationwide fanbase and cheerleaders."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What name did today's Tennessee Titans franchise carry until moving to Nashville in 1997?",
      a: [
        "Houston Oilers",
        "Dallas Texans",
        "Baltimore Colts",
        "Boston Yanks"
      ],
      exp: "The Oilers played in Houston from 1960 to 1996. After moving to Tennessee, they played briefly as the Tennessee Oilers before renaming to Titans in 1999.",
      explanation: "The Oilers played in Houston from 1960 to 1996. After moving to Tennessee, they played briefly as the Tennessee Oilers before renaming to Titans in 1999."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Why are the Kansas City Chiefs called the 'Chiefs'?",
      a: [
        "Tennessee Oilers",
        "Memphis Hounds",
        "Nashville Stars",
        "Cumberland Titans"
      ],
      exp: "Mayor Bartle ('The Chief') brought the team from Dallas to Kansas City in 1963. In gratitude, owner Lamar Hunt named the team the 'Chiefs'.",
      explanation: "Mayor Bartle ('The Chief') brought the team from Dallas to Kansas City in 1963. In gratitude, owner Lamar Hunt named the team the 'Chiefs'."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What led to the naming of the Miami Dolphins in 1965?",
      a: [
        "Chicago Cardinals",
        "Racine Cardinals",
        "St. Louis Cardinals",
        "Phoenix Cardinals"
      ],
      exp: "Team owner Joe Robbie picked Dolphins from over 1,000 name submissions because the dolphin was regarded as the fastest and smartest creature in the sea.",
      explanation: "Team owner Joe Robbie picked Dolphins from over 1,000 name submissions because the dolphin was regarded as the fastest and smartest creature in the sea."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which nickname of Nashville as the 'Athens of the South' inspired the name 'Titans'?",
      a: [
        "Oakland, Los Angeles, Oakland, Las Vegas",
        "San Diego, Los Angeles, Oakland, Las Vegas",
        "San Francisco, Oakland, Las Vegas",
        "Oakland, San Jose, Los Angeles, Las Vegas"
      ],
      exp: "Nashville boasts the world's only full-scale replica of the ancient Parthenon. The name 'Titans' from Greek mythology was a perfect fit.",
      explanation: "Nashville boasts the world's only full-scale replica of the ancient Parthenon. The name 'Titans' from Greek mythology was a perfect fit."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "Why did the New York Jets choose their name in 1963 after leaving the Polo Grounds?",
      a: [
        "San Diego",
        "Anaheim",
        "Long Beach",
        "Pasadena"
      ],
      exp: "The team was previously called the Titans of New York. At their new Shea Stadium, planes from nearby LaGuardia Airport constantly roared overhead—perfect for 'Jets'.",
      explanation: "The team was previously called the Titans of New York. At their new Shea Stadium, planes from nearby LaGuardia Airport constantly roared overhead—perfect for 'Jets'."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which horse racing tradition did the name of the Baltimore Colts reflect before the team moved to Indianapolis?",
      a: [
        "Thoroughbred breeding in Maryland and the historic Preakness Stakes race",
        "Civil War cavalry regiments stationed at Fort McHenry near Baltimore",
        "Legendary wild horses of Assateague Island off the coast of Maryland",
        "Famous mounted harbor police of Baltimore in the nineteenth century"
      ],
      exp: "Baltimore hosts the Preakness Stakes (the second leg of the Triple Crown). A 'colt' refers to a young male racehorse.",
      explanation: "Baltimore hosts the Preakness Stakes (the second leg of the Triple Crown). A 'colt' refers to a young male racehorse."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "What name did the Washington franchise carry during the 2020–2021 transition period before renaming to 'Commanders'?",
      a: [
        "Solid ground for heavy industry",
        "A historic Native American tribe of the region",
        "An old shipyard on the Chesapeake Bay",
        "A successful local baseball team"
      ],
      exp: "After retiring its old name, the franchise played two seasons simply and minimally as the 'Washington Football Team' with numbers on the helmets.",
      explanation: "After retiring its old name, the franchise played two seasons simply and minimally as the 'Washington Football Team' with numbers on the helmets."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What does the team name of the Denver Broncos evoke?",
      a: [
        "Lambeau Field in Green Bay",
        "Soldier Field in Chicago",
        "Arrowhead Stadium in Kansas City",
        "Los Angeles Memorial Coliseum"
      ],
      exp: "A bronco is a bucking wild horse. The team chose the name when founded in the AFL in 1960 as a symbol of fighting spirit and endurance.",
      explanation: "A bronco is a bucking wild horse. The team chose the name when founded in the AFL in 1960 as a symbol of fighting spirit and endurance."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which stadium holds the Guinness World Record as the loudest open-air stadium in the world at 142.2 decibels?",
      a: [
        "GEHA Field at Arrowhead Stadium (Chiefs)",
        "Lumen Field in Seattle (Seahawks)",
        "Highmark Stadium in Orchard Park (Bills)",
        "Lincoln Financial Field (Philadelphia Eagles)"
      ],
      exp: "On September 29, 2014, Arrowhead Stadium hit a deafening 142.2 dB against the Patriots—louder than a jet engine taking off!",
      explanation: "On September 29, 2014, Arrowhead Stadium hit a deafening 142.2 dB against the Patriots—louder than a jet engine taking off!"
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which is the oldest still-used stadium in the entire National Football League?",
      a: [
        "Black Hole",
        "Raider Nation Endzone",
        "Pirate Bay",
        "Silver & Black Pit"
      ],
      exp: "Soldier Field opened in 1924 as a memorial to U.S. soldiers. However, the Bears did not move there from Wrigley Field until 1971.",
      explanation: "Soldier Field opened in 1924 as a memorial to U.S. soldiers. However, the Bears did not move there from Wrigley Field until 1971."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "What nickname do fans give the gigantic, over $1.3 billion AT&T Stadium of the Dallas Cowboys?",
      a: [
        "Dawg Pound",
        "Barking Section",
        "Browns Kennel",
        "Dog House"
      ],
      exp: "Jerry Jones built the palatial venue in Arlington with huge sliding glass doors and a massive video board—hence the nickname 'Jerry World'.",
      explanation: "Jerry Jones built the palatial venue in Arlington with huge sliding glass doors and a massive video board—hence the nickname 'Jerry World'."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Why is the Seattle Seahawks' Lumen Field so acoustically feared by visiting teams?",
      a: [
        "Terrible Towel",
        "Steel Curtain Rag",
        "Blitzburgh Banner",
        "Iron City Cloth"
      ],
      exp: "Under owner Paul Allen, the roofs were designed to trap and reflect the roar of the '12s' back onto the field like a parabolic mirror.",
      explanation: "Under owner Paul Allen, the roofs were designed to trap and reflect the roar of the '12s' back onto the field like a parabolic mirror."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which seismological phenomenon did Seahawks fans trigger during Marshawn Lynch's 2011 'Beast Quake' touchdown?",
      a: [
        "Myron Cope",
        "Chuck Noll",
        "Art Rooney",
        "Bill Cowher"
      ],
      exp: "Lynch broke nine tackles against the Saints: the crowd's eruption registered on a local University of Washington seismometer ('Beast Quake').",
      explanation: "Lynch broke nine tackles against the Saints: the crowd's eruption registered on a local University of Washington seismometer ('Beast Quake')."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What home-field advantage do the Denver Broncos traditionally exploit at Empower Field at Mile High?",
      a: [
        "12th Man",
        "Sea Hawkers",
        "Legion of Boom",
        "Emerald City Crowd"
      ],
      exp: "At 5,280 feet (1,609 m) elevation, opponents tire faster due to thinner air. Punts and kicks also fly noticeably farther with less air resistance.",
      explanation: "At 5,280 feet (1,609 m) elevation, opponents tire faster due to thinner air. Punts and kicks also fly noticeably farther with less air resistance."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What role did the Superdome in New Orleans play during Hurricane Katrina in August 2005?",
      a: [
        "Texas A&M University",
        "University of Washington",
        "University of Oregon",
        "Stanford University"
      ],
      exp: "Roughly 30,000 people sheltered from the floods in the heavily damaged Superdome. The 2006 reopening game against Atlanta became a symbol of recovery.",
      explanation: "Roughly 30,000 people sheltered from the floods in the heavily damaged Superdome. The 2006 reopening game against Atlanta became a symbol of recovery."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which colossal roughly $5 billion stadium do the Los Angeles Rams and Los Angeles Chargers share?",
      a: [
        "Lambeau Leap",
        "Green Bay Jump",
        "Packer Vault",
        "Cheesehead Hop"
      ],
      exp: "The ultramodern SoFi Stadium opened in 2020 and features a translucent ETFE roof and the 360-degree oval 'Infinity Screen'.",
      explanation: "The ultramodern SoFi Stadium opened in 2020 and features a translucent ETFE roof and the 360-degree oval 'Infinity Screen'."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "What futuristic nickname did fans give the sleek black Allegiant Stadium of the Las Vegas Raiders?",
      a: [
        "The Death Star",
        "The Black Diamond",
        "The Desert Fortress",
        "The Silver Palace"
      ],
      exp: "Owner Mark Davis nicknamed the pitch-black domed arena right off the Strip 'The Death Star' for its dark sci-fi appearance.",
      explanation: "Owner Mark Davis nicknamed the pitch-black domed arena right off the Strip 'The Death Star' for its dark sci-fi appearance."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which stadium is notorious for lake-effect snow and extreme blizzards in December and January?",
      a: [
        "Highmark Stadium (Buffalo Bills)",
        "FirstEnergy Stadium (Browns)",
        "Gillette Stadium (Patriots)",
        "Ford Field (Detroit Lions)"
      ],
      exp: "Cold air sweeping over Lake Erie regularly buries Buffalo in feet of snow. Fans often volunteer to shovel out the stands before kickoff.",
      explanation: "Cold air sweeping over Lake Erie regularly buries Buffalo in feet of snow. Fans often volunteer to shovel out the stands before kickoff."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What stands in the seating bowl of Raymond James Stadium in Tampa Bay and fires cannon salvos when the team scores?",
      a: [
        "A 103-foot (31 m) walkable pirate ship made of steel and concrete",
        "A historic lighthouse with a working rotating beacon",
        "A giant Spanish treasure chest with golden confetti cannons",
        "A replica fort with original Civil War mortars"
      ],
      exp: "On every touchdown and trip into the red zone, the pirate ship's cannons in the north end zone fire booming salvos.",
      explanation: "On every touchdown and trip into the red zone, the pirate ship's cannons in the north end zone fire booming salvos."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "At which striking river confluence does Acrisure Stadium (formerly Heinz Field) of the Pittsburgh Steelers sit?",
      a: [
        "The confluence of the Allegheny and Monongahela forming the Ohio River",
        "The confluence of the Mississippi River and Missouri River in the West",
        "The mouth of the Delaware River entering the wide Chesapeake Bay",
        "The confluence of the Schuylkill River and Hudson River in the North"
      ],
      exp: "Pittsburgh is known as the 'City of Three Rivers'. Its former stadium was fittingly named 'Three Rivers Stadium'.",
      explanation: "Pittsburgh is known as the 'City of Three Rivers'. Its former stadium was fittingly named 'Three Rivers Stadium'."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "What happens to the natural grass field at the Arizona Cardinals' State Farm Stadium during the week?",
      a: [
        "The entire grass tray rolls outside on rails into the desert sunlight",
        "The turf is heated at night with special underground thermal lamps",
        "It is misted daily with treated saltwater from the Gulf of California",
        "It is disassembled into square-meter sections and stored in a greenhouse"
      ],
      exp: "The stadium in Glendale features a retractable field: the 8,600-ton tray rolls outside at the push of a button to soak up the sun.",
      explanation: "The stadium in Glendale features a retractable field: the 8,600-ton tray rolls outside at the push of a button to soak up the sun."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which stadium boasts the world's largest transparent ETFE roof and resembles a Viking ship?",
      a: [
        "U.S. Bank Stadium (Minnesota Vikings)",
        "Lucas Oil Stadium (Indianapolis Colts)",
        "Mercedes-Benz Stadium (Atlanta Falcons)",
        "NRG Stadium in Houston (Houston Texans)"
      ],
      exp: "U.S. Bank Stadium braves Minnesota's arctic winters with 5 giant pivoting glass doors and a sunlit roof reminiscent of Viking ships.",
      explanation: "U.S. Bank Stadium braves Minnesota's arctic winters with 5 giant pivoting glass doors and a sunlit roof reminiscent of Viking ships."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which stadium features a unique camera-aperture-style folding roof ('Petal Roof')?",
      a: [
        "Mercedes-Benz Stadium in Atlanta (Falcons)",
        "Caesars Superdome in New Orleans (Saints)",
        "Hard Rock Stadium in Miami Gardens (Dolphins)",
        "Ford Field in Downtown Detroit (Lions)"
      ],
      exp: "Atlanta's roof consists of 8 triangular petals that open and close in unison like a camera shutter.",
      explanation: "Atlanta's roof consists of 8 triangular petals that open and close in unison like a camera shutter."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "In which U.S. state do the New York Giants and New York Jets actually play their home games at MetLife Stadium?",
      a: [
        "In New Jersey (in East Rutherford)",
        "In New York (in the borough of Queens)",
        "In Connecticut (in Stamford)",
        "In Pennsylvania (in Bethlehem)"
      ],
      exp: "Although both teams carry 'New York' in their name, their shared stadium sits in the Meadowlands of East Rutherford, New Jersey.",
      explanation: "Although both teams carry 'New York' in their name, their shared stadium sits in the Meadowlands of East Rutherford, New Jersey."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "Which NFL team is the only franchise that actually plays its home games within the state of New York?",
      a: [
        "Buffalo Bills in Orchard Park",
        "New York Giants in East Rutherford",
        "New York Jets at MetLife Stadium",
        "Albany Empire in the Capital District"
      ],
      exp: "Bills fans proudly embrace the slogan 'The only real New York team', since the Giants and Jets play across the border in New Jersey.",
      explanation: "Bills fans proudly embrace the slogan 'The only real New York team', since the Giants and Jets play across the border in New Jersey."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "How many NFL teams today play in fully covered indoor stadiums (domes or retractable roofs)?",
      a: [
        "8 to 10 teams (domes and retractable roofs)",
        "Only 2 teams (Saints and Lions)",
        "Exactly 16 teams (half of the league)",
        "Not a single team plays indoors anymore"
      ],
      exp: "Roughly a quarter of the league plays under domes or retractable roofs to shield players and fans from cold, rain, or blistering desert heat.",
      explanation: "Roughly a quarter of the league plays under domes or retractable roofs to shield players and fans from cold, rain, or blistering desert heat."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which massive lake sits right next to the Cleveland Browns' stadium and whips unpredictable wind gusts across the field?",
      a: [
        "Lake Erie",
        "Lake Michigan",
        "Lake Ontario",
        "Lake Superior"
      ],
      exp: "The stadium sits directly on the shore of Lake Erie. Swirling gusts off the water turn field goals and punts into a real gamble.",
      explanation: "The stadium sits directly on the shore of Lake Erie. Swirling gusts off the water turn field goals and punts into a real gamble."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Why did the Miami Dolphins install a giant canopy when renovating Hard Rock Stadium?",
      a: [
        "To shade 90% of seats from Florida's sun and tropical rain",
        "Because the NFL banned open stadiums near airports",
        "To funnel visiting fans' noise specifically into the stadium interior",
        "To prevent snow accumulation in the sunny South"
      ],
      exp: "The canopy shades almost all seating from the tropical sun while leaving the center open so natural grass thrives in sunlight.",
      explanation: "The canopy shades almost all seating from the tropical sun while leaving the center open so natural grass thrives in sunlight."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "What is special about the natural grass field at the Pittsburgh Steelers' Heinz Field / Acrisure Stadium?",
      a: [
        "It is a hybrid turf reinforced with synthetic fibers ('DDGrassMaster')",
        "The grass is tinted weekly with yellow food coloring",
        "It is grown completely without soil on a layer of steel slag",
        "It is the only NFL playing surface that never needs mowing"
      ],
      exp: "To withstand harsh football autumns and high school games, Pittsburgh uses a durable, fiber-reinforced hybrid turf.",
      explanation: "To withstand harsh football autumns and high school games, Pittsburgh uses a durable, fiber-reinforced hybrid turf."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which stadium hosted the legendary 'Music City Miracle' play in January 2000?",
      a: [
        "Nissan Stadium (Tennessee Titans)",
        "Astrodome (former Houston Oilers)",
        "Vanderbilt Stadium in Nashville (Titans)",
        "Liberty Bowl Stadium (Memphis Showboats)"
      ],
      exp: "Kevin Dyson returned a lateral pass from Frank Wycheck 75 yards for a touchdown against Buffalo—the most iconic play in Nashville stadium history.",
      explanation: "Kevin Dyson returned a lateral pass from Frank Wycheck 75 yards for a touchdown against Buffalo—the most iconic play in Nashville stadium history."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What was the 'Astrodome' in Houston, opened in 1965?",
      a: [
        "The world's first fully enclosed, air-conditioned domed multipurpose stadium ('8th Wonder of the World')",
        "A NASA launch pad for suborbital research rockets during football games",
        "The first football stadium with hydraulic retractable spectator stands",
        "An underground Houston Oilers training facility for bad weather"
      ],
      exp: "The Astrodome revolutionized sports. When natural grass died without sunlight, the first artificial turf ('AstroTurf') was invented right there.",
      explanation: "The Astrodome revolutionized sports. When natural grass died without sunlight, the first artificial turf ('AstroTurf') was invented right there."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "What does 'tailgating' refer to in U.S. sports culture before a game?",
      a: [
        "Hours of grilling, partying, and socializing out of vehicle tailgates in stadium parking lots",
        "A catching contest for dropped footballs behind the goalposts",
        "Singing team anthems together on the subway heading to the game",
        "An official parade of players' partners across the field before kickoff"
      ],
      exp: "Tailgating (from the pickup truck tailgate) is iconic: fans often arrive 5 hours before kickoff, fire up smokers, and share drinks.",
      explanation: "Tailgating (from the pickup truck tailgate) is iconic: fans often arrive 5 hours before kickoff, fire up smokers, and share drinks."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which yellow fan item do Pittsburgh Steelers supporters wave at every game ('The Terrible Towel')?",
      a: [
        "A yellow terrycloth towel with black lettering",
        "An oversized yellow foam hand pointing a finger",
        "A yellow plastic noisemaker from local steel mills",
        "A yellow pirate flag with crossed miner's hammers"
      ],
      exp: "Radio broadcaster Myron Cope invented the towel in 1975. All proceeds from Terrible Towel sales benefit the Allegheny Valley School for children with disabilities.",
      explanation: "Radio broadcaster Myron Cope invented the towel in 1975. All proceeds from Terrible Towel sales benefit the Allegheny Valley School for children with disabilities."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which ritual do Minnesota Vikings fans celebrate with the giant 'Gjallarhorn'?",
      a: [
        "The rhythmic 'Skol!' chant with overhead clapping",
        "The collective 'Haka' war dance in the standing terraces",
        "Burning an opposing team's flag at midfield",
        "A loud whistling chorus mimicking arctic blizzard winds"
      ],
      exp: "Inspired by Icelandic soccer celebrations, the massive Viking horn sounds as tens of thousands of fans shout 'Skol!' to a deep drumbeat.",
      explanation: "Inspired by Icelandic soccer celebrations, the massive Viking horn sounds as tens of thousands of fans shout 'Skol!' to a deep drumbeat."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "For what quirky tradition is Buffalo's notorious 'Bills Mafia' known?",
      a: [
        "Jumping off vehicles through folding tables (sometimes burning) while tailgating",
        "Throwing dried corn cobs onto the field before every fourth down",
        "Drinking beer exclusively out of opposing mascots' helmets",
        "Dressing up together as 1920s Italian mafia bosses"
      ],
      exp: "Smashing folding tables with daring leaps is legendary—yet 'Bills Mafia' also donates millions of dollars to charitable causes.",
      explanation: "Smashing folding tables with daring leaps is legendary—yet 'Bills Mafia' also donates millions of dollars to charitable causes."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What is the raucous fan section in the east end zone of the Cleveland Browns called?",
      a: [
        "'The Dawg Pound'",
        "'The Steel Cage'",
        "'The Brown Kennel'",
        "'The Barking Section'"
      ],
      exp: "Cornerback Hanford Dixon nicknamed the defense 'Dawgs' in 1985. Fans in the east end zone donned dog masks, barked at opponents, and tossed bones.",
      explanation: "Cornerback Hanford Dixon nicknamed the defense 'Dawgs' in 1985. Fans in the east end zone donned dog masks, barked at opponents, and tossed bones."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which intimidating fan section full of spikes, skull masks, and war paint did Raiders fans make famous?",
      a: [
        "'The Black Hole'",
        "'The Pirate Bay'",
        "'The Raider Pit'",
        "'The Dark Dungeon'"
      ],
      exp: "In Oakland, 'The Black Hole' in the south end zone was the wildest section in the NFL: dystopian Mad Max costumes, skulls, and fierce loyalty.",
      explanation: "In Oakland, 'The Black Hole' in the south end zone was the wildest section in the NFL: dystopian Mad Max costumes, skulls, and fierce loyalty."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which famous battle cry do New Orleans Saints fans chant in unison?",
      a: [
        "Who dat? Who dat say dey gonna beat dem Saints?",
        "Geaux Saints! Geaux Big or Geaux Home to Louisiana!",
        "Bourbon Street Pride, take them for a ride today!",
        "Saint Peter, Saint Paul, we want to win it all!"
      ],
      exp: "The 'Who Dat?' chant has roots in late 19th-century vaudeville and minstrel shows and is the unofficial fan DNA of New Orleans.",
      explanation: "The 'Who Dat?' chant has roots in late 19th-century vaudeville and minstrel shows and is the unofficial fan DNA of New Orleans."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which team fight song do Philadelphia Eagles fans belt out after every touchdown?",
      a: [
        "'Fly, Eagles, Fly, on the road to victory!'",
        "'Rocky's Theme (Gonna Fly Now)'",
        "'Brotherly Love, Green from Above!'",
        "'Philadelphia Freedom (Elton John Cover)'"
      ],
      exp: "'Fly, Eagles, Fly' is roared by over 65,000 fans at Lincoln Financial Field after every score, followed by spelling out 'E-A-G-L-E-S—EAGLES!'",
      explanation: "'Fly, Eagles, Fly' is roared by over 65,000 fans at Lincoln Financial Field after every score, followed by spelling out 'E-A-G-L-E-S—EAGLES!'"
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which jersey number do the Seattle Seahawks no longer issue in honor of their fans?",
      a: [
        "Number 12 ('The 12th Man')",
        "Number 00 ('The Crowd')",
        "Number 1 ('The First Fan')",
        "Number 100 ('Century Fans')"
      ],
      exp: "The Seahawks officially retired number 12 ('12th Man' / 'The 12s') in 1984; before every home game, a celebrity raises the 12 flag.",
      explanation: "The Seahawks officially retired number 12 ('12th Man' / 'The 12s') in 1984; before every home game, a celebrity raises the 12 flag."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which 1968 incident involving Santa Claus gave Philadelphia Eagles fans their infamous reputation?",
      a: [
        "They pelted a hungover fill-in Santa Claus with snowballs",
        "They hijacked Santa's sleigh into the locker room",
        "They sang a funeral dirge instead of 'Jingle Bells'",
        "They stole the gift sack and scattered it across the turf"
      ],
      exp: "During a miserable slushy game, a skinny fan stepped in wearing a Santa suit: frustrated Eagles fans showered him with snowballs.",
      explanation: "During a miserable slushy game, a skinny fan stepped in wearing a Santa suit: frustrated Eagles fans showered him with snowballs."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which is the oldest and most storied rivalry in NFL history, with over 200 meetings?",
      a: [
        "Green Bay Packers vs. Chicago Bears (since 1921)",
        "Pittsburgh Steelers vs. Baltimore Ravens (since 1996)",
        "Dallas Cowboys vs. Philadelphia Eagles (since 1960)",
        "New York Giants vs. New York Jets (since 1970)"
      ],
      exp: "Packers vs. Bears is the epitome of 'Black and Blue Football'. Since their first clash in 1921, both have battled for Midwest supremacy.",
      explanation: "Packers vs. Bears is the epitome of 'Black and Blue Football'. Since their first clash in 1921, both have battled for Midwest supremacy."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which AFC North feud is widely regarded as the most physical and bitter rivalry in the modern NFL?",
      a: [
        "Pittsburgh Steelers vs. Baltimore Ravens",
        "Cleveland Browns vs. Cincinnati Bengals",
        "Indianapolis Colts vs. Tennessee Titans",
        "Miami Dolphins vs. Buffalo Bills"
      ],
      exp: "Brutal hits, Ray Lewis vs. Hines Ward, Troy Polamalu vs. Joe Flacco: Steelers vs. Ravens defined decades of smashmouth defensive battles.",
      explanation: "Brutal hits, Ray Lewis vs. Hines Ward, Troy Polamalu vs. Joe Flacco: Steelers vs. Ravens defined decades of smashmouth defensive battles."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "What did Miami Dolphins fans traditionally celebrate for decades as soon as the last undefeated NFL team lost?",
      a: [
        "They toasted with champagne to preserve their 1972 'Perfect Season'",
        "They threw live fish off the Key Biscayne bridges into the ocean",
        "They raised a black pirate flag on the stadium roof",
        "They gave free season tickets to Florida's oldest residents"
      ],
      exp: "According to legend, Coach Don Shula and players from the 1972 Dolphins popped champagne every year as soon as the last unbeaten team fell.",
      explanation: "According to legend, Coach Don Shula and players from the 1972 Dolphins popped champagne every year as soon as the last unbeaten team fell."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which NFL team is the only one that wears no logo at all on its game helmets?",
      a: [
        "Cleveland Browns",
        "Pittsburgh Steelers",
        "Washington Commanders",
        "Cincinnati Bengals"
      ],
      exp: "The Cleveland Browns traditionally wear a solid orange helmet with no crest or logo—unique in major U.S. pro sports.",
      explanation: "The Cleveland Browns traditionally wear a solid orange helmet with no crest or logo—unique in major U.S. pro sports."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Why do the Pittsburgh Steelers wear their famous 'Steelmark' logo only on the right side of the helmet?",
      a: [
        "In 1962 they wanted to test how it looked first—and kept it out of tradition",
        "Because the left side was reserved for the mining association by city ordinance",
        "Because the quarterback could only be filmed from the right",
        "As a tribute to one-way street rules in historic downtown Pittsburgh"
      ],
      exp: "In 1962 the Steelers weren't sure how the logo would look on their then-gold helmets. After a winning season, the asymmetry became an eternal trademark.",
      explanation: "In 1962 the Steelers weren't sure how the logo would look on their then-gold helmets. After a winning season, the asymmetry became an eternal trademark."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "Who became the first player in football history to paint a logo on helmets (Rams horns) in 1948?",
      a: [
        "Fred Gehrke (halfback and trained painter)",
        "Curly Lambeau (coach and uniform designer)",
        "Jim Thorpe (all-around athlete and league president)",
        "Red Grange (the 'Galloping Ghost')"
      ],
      exp: "Gehrke painted ram horns onto the leather helmets of the Los Angeles Rams for one dollar per helmet, inventing modern helmet graphics.",
      explanation: "Gehrke painted ram horns onto the leather helmets of the Los Angeles Rams for one dollar per helmet, inventing modern helmet graphics."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Why do the Dallas Cowboys traditionally wear white jerseys at home instead of their blue team colors?",
      a: [
        "Superstition over a blue jersey 'jinx' and to stay cooler in Texas heat",
        "Because the NFL mandated white jerseys for Texas teams",
        "Because owner Clint Murchison thought white looked better on TV",
        "To let visiting teams showcase their colored home jerseys"
      ],
      exp: "Texas heat and a string of bitter losses in blue gave the blue jersey a 'jinx' reputation. Dallas almost always plays in white.",
      explanation: "Texas heat and a string of bitter losses in blue gave the blue jersey a 'jinx' reputation. Dallas almost always plays in white."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which legendary 1970s Tampa Bay Buccaneers jersey design do fans affectionately call 'Creamsicle'?",
      a: [
        "Light orange jerseys featuring pirate 'Buccaneer Bruce'",
        "Neon green away jerseys with a palm tree pattern",
        "Black pirate uniforms with a skull and crossbones",
        "Turquoise jerseys with oversized block numbers"
      ],
      exp: "The pastel orange ('Creamsicle') look was long tied to losing years, yet enjoyed a beloved comeback in Tampa as a cult throwback.",
      explanation: "The pastel orange ('Creamsicle') look was long tied to losing years, yet enjoyed a beloved comeback in Tampa as a cult throwback."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which Philadelphia Eagles jersey green from the Randall Cunningham era still enjoys massive cult status?",
      a: [
        "'Kelly Green' (a rich, brighter forest green)",
        "'Midnight Green' (the later dark blue-green)",
        "'Lime Green' (a bright neon green)",
        "'Hunter Green' (a matte military green)"
      ],
      exp: "'Kelly Green' was the Eagles' color from 1935 to 1995. The return of Kelly Green throwback uniforms sparked a buying frenzy.",
      explanation: "'Kelly Green' was the Eagles' color from 1935 to 1995. The return of Kelly Green throwback uniforms sparked a buying frenzy."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which live animal mascot of the Baltimore Ravens flies through the stadium before games?",
      a: [
        "A real trained raven named Rise",
        "A bald eagle named Warbird One",
        "A trained hunting falcon named Shadow",
        "A black eagle-owl named Nightflight"
      ],
      exp: "Alongside the costumed mascot Poe, the Ravens keep African ravens that glide over fans' heads at home games.",
      explanation: "Alongside the costumed mascot Poe, the Ravens keep African ravens that glide over fans' heads at home games."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "What has made the Cincinnati Bengals' uniforms unmistakable since 1981?",
      a: [
        "The tiger-stripe pattern of black and orange stripes on the helmet and shoulders",
        "A printed tiger claw appearing to tear through the jersey",
        "Real fur trim around the collar honoring Siberian tigers",
        "Reflective orange stripes that glow under stadium floodlights"
      ],
      exp: "Paul Brown introduced the tiger stripes in 1981. Both the helmet and shoulder panels have been unmistakably striped ever since.",
      explanation: "Paul Brown introduced the tiger stripes in 1981. Both the helmet and shoulder panels have been unmistakably striped ever since."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which famous tradition did New York Jets fans cultivate with fan leader 'Fireman Ed'?",
      a: [
        "Wearing a fire helmet on fans' shoulders to lead the 'J-E-T-S!' chant",
        "Spraying water into the crowd with a fire hose after every touchdown",
        "Lighting a small bonfire in the parking lot during freezing weather",
        "Ringing a historic brass fire bell on every third down"
      ],
      exp: "Ed Anzalone ('Fireman Ed'), a real New York firefighter, fired up the entire stadium with his iconic 'J-E-T-S! Jets! Jets! Jets!' chant.",
      explanation: "Ed Anzalone ('Fireman Ed'), a real New York firefighter, fired up the entire stadium with his iconic 'J-E-T-S! Jets! Jets! Jets!' chant."
    },
    {
      cat: "teams_stadien",
      diff: "pro",
      q: "Which franchise broke a decades-long postseason win drought (1991 to 2024) in January 2024?",
      a: [
        "Detroit Lions",
        "Cleveland Browns",
        "New York Jets",
        "Arizona Cardinals"
      ],
      exp: "From January 1992 until January 2024, long-suffering Lions fans waited for a playoff win—until Jared Goff ended the drought against the Rams.",
      explanation: "From January 1992 until January 2024, long-suffering Lions fans waited for a playoff win—until Jared Goff ended the drought against the Rams."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which U.S. state is home to three active NFL teams?",
      a: [
        "Florida (Dolphins, Buccaneers, Jaguars)",
        "Texas (Cowboys, Texans, Oilers)",
        "Ohio (Browns, Bengals, Buckeyes)",
        "Pennsylvania (Steelers, Eagles, Miners)"
      ],
      exp: "Both Florida (Miami, Tampa Bay, Jacksonville) and California (49ers, Rams, Chargers) each field three active NFL franchises.",
      explanation: "Both Florida (Miami, Tampa Bay, Jacksonville) and California (49ers, Rams, Chargers) each field three active NFL franchises."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which touchdown celebration do Arizona Cardinals players perform on the sideline to honor the desert?",
      a: [
        "Striking the rigid cactus pose with bent arms raised",
        "Shaking real desert sand out of their cleats onto the turf",
        "Mimicking the slither of a venomous rattlesnake in the grass",
        "Passing a canteen of cactus juice around in a circle"
      ],
      exp: "The cactus pose with both arms raised at right angles is a playful nod to the saguaros of the Sonoran Desert.",
      explanation: "The cactus pose with both arms raised at right angles is a playful nod to the saguaros of the Sonoran Desert."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "For what business reason did hotelier Barron Hilton choose the name 'Chargers' for his team in 1960?",
      a: [
        "To promote his Carte Blanche credit card and the stadium chant 'Charge!'",
        "Because the team buses were the first to run on electric batteries",
        "As a tribute to mounted cavalry troops in the Mexican-American War",
        "Because the players were meant to be known for full-throttle tackles"
      ],
      exp: "Hilton loved the trumpet fanfare 'Charge!' and cleverly tied the name to his new Carte Blanche credit card ('Charge Card').",
      explanation: "Hilton loved the trumpet fanfare 'Charge!' and cleverly tied the name to his new Carte Blanche credit card ('Charge Card')."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which NFL team has hosted a home game on Thanksgiving every year without interruption since 1934?",
      a: [
        "Detroit Lions",
        "Chicago Bears",
        "Cleveland Browns",
        "Philadelphia Eagles"
      ],
      exp: "Owner George A. Richards invented the Thanksgiving game in 1934 to draw fans to the stadium. The Lions game has been a holiday staple ever since.",
      explanation: "Owner George A. Richards invented the Thanksgiving game in 1934 to draw fans to the stadium. The Lions game has been a holiday staple ever since."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "Which second team secured the permanent right to host an annual Thanksgiving home game in 1966?",
      a: [
        "Dallas Cowboys",
        "New York Giants",
        "Pittsburgh Steelers",
        "San Francisco 49ers"
      ],
      exp: "Tex Schramm signed the Cowboys up for the holiday slot in 1966 when nobody else wanted it. Since then, the Lions and Cowboys both host every Thanksgiving.",
      explanation: "Tex Schramm signed the Cowboys up for the holiday slot in 1966 when nobody else wanted it. Since then, the Lions and Cowboys both host every Thanksgiving."
    },
    {
      cat: "teams_stadien",
      diff: "mid",
      q: "Which iconic touchdown dance by running back Jamal Anderson became a 1998 Atlanta Falcons phenomenon?",
      a: [
        "The 'Dirty Bird' (flapping bent elbows with a swaying body)",
        "The 'Falcon Glide' (arms outstretched horizontally in flight)",
        "The 'Georgia Shuffle' (a fast tap dance by the goalposts)",
        "The 'Peach Drop' (a fake backward fall into the padding)"
      ],
      exp: "Anderson invented the 'Dirty Bird': bending his knees and flapping his arms like a bird, all of Atlanta danced along straight to the Super Bowl.",
      explanation: "Anderson invented the 'Dirty Bird': bending his knees and flapping his arms like a bird, all of Atlanta danced along straight to the Super Bowl."
    },
    {
      cat: "teams_stadien",
      diff: "easy",
      q: "What do the Miami Dolphins' vibrant aqua and orange team colors symbolize?",
      a: [
        "Florida's turquoise ocean waters and radiant sunsets",
        "Tropical parrots and the coral reefs of the Florida Keys",
        "Historic orange harvests and the spring waters of the Everglades",
        "Warning buoys and lighthouses along the Atlantic Ocean"
      ],
      exp: "The palette captures South Florida's tropical vibe: aqua represents the Atlantic Ocean, and orange represents the Florida sun.",
      explanation: "The palette captures South Florida's tropical vibe: aqua represents the Atlantic Ocean, and orange represents the Florida sun."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("american_football_teams", DATA);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["american_football_teams"] = DATA;
  }
})();
