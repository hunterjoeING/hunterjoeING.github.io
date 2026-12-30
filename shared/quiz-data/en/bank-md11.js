(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('md11', [
    {
      q: 'What is the most striking visual difference at the wingtips of the MD-11 compared with the older DC-10?',
      a: [
        'Large winglets featuring a tall upper fin and a smaller lower ventral fin',
        'Fully upward-folding wingtips designed to fit narrow airport gates',
        'Classic cylindrical wingtip fuel tanks mounted on both outer wings',
        'A biplane-style auxiliary airfoil mounted above the outboard ailerons'
      ],
      exp: 'The MD-11\'s distinctive winglets combine a large upper winglet with a smaller lower fin to weaken wingtip vortices and reduce drag.'
    },
    {
      q: 'How many pilots or flight crew members are required to operate the MD-11\'s modern cockpit in regular service?',
      a: [
        'Two pilots (Captain and First Officer)',
        'Three crew members including a dedicated flight engineer',
        'Four crew members including a navigator and radio operator',
        'Only one pilot thanks to an autonomous flight management system'
      ],
      exp: 'The MD-11 introduced a modern two-crew glass cockpit with six CRT displays, eliminating the DC-10\'s flight engineer station.'
    },
    {
      q: 'How many jet engines power the McDonnell Douglas MD-11 in total?',
      a: [
        'Three engines',
        'Four engines',
        'Two engines',
        'Five engines'
      ],
      exp: 'As a classic trijet, the MD-11 mounts two engines on underwing pylons and a third engine directly at the base of the vertical stabilizer.'
    },
    {
      q: 'Why does the MD-11\'s main landing gear include an extra centerline strut under the mid-fuselage?',
      a: [
        'To better distribute its heavy takeoff weight across the runway pavement',
        'To steer the aircraft safely if a wing-mounted main tire blows out',
        'To act as an emergency tail bumper during steep post-takeoff climbs',
        'To carry specialized brakes for ultra-short runway landings'
      ],
      exp: 'The two-wheel center main gear helps spread the MD-11\'s maximum takeoff weight—over 280 metric tons—safely across airport runways.'
    },
    {
      q: 'What display technology defined the original MD-11 cockpit when it entered service in 1990?',
      a: [
        'Six cathode-ray tube (CRT) color displays',
        'Wide touchscreen OLED monitors across the instrument panel',
        'Exclusively amber monochrome alphanumeric displays',
        'Purely analog round dials with no digital screens'
      ],
      exp: 'At its debut, the MD-11\'s six-screen color CRT flight deck was celebrated as a showcase of cutting-edge cockpit automation.'
    },
    {
      q: 'By roughly how many meters was the MD-11 fuselage stretched compared with its predecessor, the DC-10-30?',
      a: [
        'Roughly 5.7 meters (18.6 feet) longer',
        'Roughly 2.1 meters (6.9 feet) longer',
        'Roughly 11.5 meters (37.7 feet) longer',
        'Roughly 0.9 meters (3.0 feet) longer'
      ],
      exp: 'Two fuselage plugs (3.05 m forward of the wing and 2.60 m aft) made the MD-11 about 5.66 meters longer overall than the DC-10-30.'
    },
    {
      q: 'Why was the MD-11\'s horizontal stabilizer shrunk by roughly 30% compared with the DC-10?',
      a: [
        'To noticeably cut aerodynamic drag and weight on long-haul routes',
        'Because its tail-mounted engine was smaller than the DC-10\'s',
        'To reduce the aircraft\'s overall height for smaller maintenance hangars',
        'Because modern alloys allowed a much thinner airfoil chord on the tail'
      ],
      exp: 'The smaller horizontal stabilizer substantially cut trim and skin-friction drag, but required computerized stability augmentation to compensate.'
    },
    {
      q: 'What does the critical MD-11 flight-control acronym "LSAS" stand for?',
      a: [
        'Longitudinal Stability Augmentation System for pitch-axis stabilization',
        'Lateral Steering and Autopilot System for crosswind approaches',
        'Low Speed Alert System warning pilots of impending aerodynamic stalls',
        'Leading-edge Slat Actuation System controlling the forward wing slats'
      ],
      exp: 'LSAS compensates for the reduced natural pitch stability of the smaller horizontal tailplane through automatic trim and elevator inputs.'
    },
    {
      q: 'Where on the MD-11 is a dedicated fuel tank located that is actively used during cruise to optimize the center of gravity?',
      a: [
        'Inside the horizontal stabilizer (tailplane)',
        'Inside the dual winglets at both outer wingtips',
        'Beneath the forward first-class cabin floor',
        'Inside the hollow fairing around tail-mounted Engine No. 2'
      ],
      exp: 'The horizontal stabilizer tail fuel tank holds roughly 7,500 liters. Pumping fuel aft shifts the center of gravity rearward, cutting trim drag.'
    },
    {
      q: 'How are the MD-11\'s primary flight control surfaces mechanically and hydraulically actuated?',
      a: [
        'Via conventional control cables linked to hydraulic servo valves with computer augmentation',
        'Purely electronically via full digital fly-by-wire with no mechanical linkage',
        'Via a pneumatic bleed-air system fed directly from the engine compressors',
        'Via solid titanium pushrods running straight from the control yokes to the surfaces'
      ],
      exp: 'Unlike the Airbus A320, the MD-11 is not a pure fly-by-wire aircraft; yokes and rudder pedals drive hydraulic actuators via traditional control cables.'
    },
    {
      q: 'How many independent hydraulic systems equip the McDonnell Douglas MD-11?',
      a: [
        'Three independent hydraulic systems (Systems 1, 2, and 3)',
        'Two separate systems with automatic emergency cross-transfer',
        'Four redundant systems like the four-engine Boeing 747',
        'A single high-pressure system backed by dual emergency accumulators'
      ],
      exp: 'Three independent hydraulic systems power flight controls and landing gear, with each of the three engines primarily driving one hydraulic system\'s pumps.'
    },
    {
      q: 'What stands out about the landing reference speed (Vref) of a heavily loaded MD-11 compared with many other widebodies?',
      a: [
        'At up to 155–160 knots, it is noticeably faster than many modern twinjets',
        'At under 120 knots, it is exceptionally slow and docile',
        'It automatically fluctuates by up to 50 knots on final depending on wind',
        'It routinely requires deploying thrust reversers while still airborne'
      ],
      exp: 'Because of its relatively small wing area and high wing loading, the MD-11 frequently approaches the runway at a brisk 150 to 160 knots Vref.'
    },
    {
      q: 'What function does RCWS (Roll Control Wheel Steering) perform in the MD-11\'s flight control system?',
      a: [
        'It holds the pilot\'s chosen bank angle steady after manual aileron input is released',
        'It shakes the control yoke whenever an aerodynamic stall looms on approach',
        'It mechanically links the nosewheel steering to the rudder pedals during taxi',
        'It automatically trims the ailerons back to neutral after an engine failure'
      ],
      exp: 'RCWS assists manual flying by smoothly maintaining bank angles up to 30 degrees once the pilot releases pressure on the control wheel.'
    },
    {
      q: 'What happens automatically to the fuel in the MD-11\'s tail tank when the aircraft begins its descent?',
      a: [
        'The fuel is automatically pumped forward into the main wing tanks',
        'Any remaining kerosene is jettisoned through wingtip dump nozzles',
        'The fuel is burned off immediately by tail-mounted Engine No. 2',
        'Isolation valves seal the tail tank shut to prevent icing'
      ],
      exp: 'Before landing, the center of gravity must move forward again—the fuel system automatically transfers tail-tank fuel back into the main tanks.'
    },
    {
      q: 'Which tricky handling characteristic made smooth landing flares challenging for early MD-11 pilots?',
      a: [
        'Control response lag combined with high pitch sensitivity during touchdown',
        'Severe aileron flutter at maximum cruise Mach number',
        'Uncommanded rolling immediately after liftoff',
        'Sudden wheel-brake locking during high-speed taxiing'
      ],
      exp: 'Due to its smaller horizontal tailplane, the MD-11 proved highly sensitive to over-controlling in the flare, risking hard touchdowns and bounces.'
    },
    {
      q: 'What material was used extensively for the MD-11\'s tail engine inlet and control surfaces to save weight?',
      a: [
        'Carbon-fiber and fiberglass composite materials (CFRP/GFRP)',
        'Forged magnesium and high-strength beryllium alloys',
        'Multi-layer armored aluminum bonded with pure titanium cladding',
        'Thermal ceramic tiles adapted from NASA\'s Space Shuttle program'
      ],
      exp: 'McDonnell Douglas made wide use of advanced composite materials across fairings, flight control surfaces, and engine inlet structures.'
    },
    {
      q: 'How is an engine fire extinguished inside the MD-11\'s tail-mounted center engine (Engine No. 2)?',
      a: [
        'Via two Halon fire-extinguishing bottles installed in the rear fuselage',
        'Using handheld extinguishers operated manually by cabin crew',
        'Via an automated water-mist sprinkler inside the tail cone',
        'By sealing off the engine intake airflow with a blast shutter'
      ],
      exp: 'Just like the wing engines, Engine No. 2 is protected by two cockpit-triggered, electrically fired Halon fire-extinguishing spheres.'
    },
    {
      q: 'What maximum takeoff weight (MTOW) did the heaviest strengthened MD-11F freighter variants reach?',
      a: [
        'Roughly 286,000 kg (630,500 lb)',
        'Roughly 180,000 kg (396,800 lb)',
        'Roughly 380,000 kg (837,700 lb)',
        'Roughly 420,000 kg (925,900 lb)'
      ],
      exp: 'The heaviest Heavy Gross Weight MD-11F variant offered a 285,990 kg MTOW for maximum long-range cargo payload.'
    },
    {
      q: 'What feature helps prevent MD-11 tail strikes during takeoff if a pilot pulls back too abruptly on the yoke?',
      a: [
        'A pitch-rate limiter built into the LSAS software',
        'A mechanical locking pin on the control column',
        'An automatic hydraulic-pump cutoff at high pitch angles',
        'A loud siren mounted on the glareshield panel'
      ],
      exp: 'Updated LSAS software versions added pitch-rate limiting to curb excessive rotation rates and prevent tail strikes on takeoff.'
    },
    {
      q: 'Which two major engine manufacturers supplied powerplants for the McDonnell Douglas MD-11?',
      a: [
        'General Electric and Pratt & Whitney',
        'Rolls-Royce and Snecma Moteurs',
        'CFM International and Aviadvigatel',
        'Kuznetsov and Ivchenko-Progress'
      ],
      exp: 'Airlines could order the MD-11 powered by either the General Electric CF6-80C2 or the Pratt & Whitney PW4460/4462.'
    },
    {
      q: 'Which General Electric engine designation powered the majority of MD-11 aircraft?',
      a: [
        'General Electric CF6-80C2',
        'General Electric GE90-115B',
        'General Electric GEnx-1B',
        'General Electric TF39-GE'
      ],
      exp: 'The CF6-80C2D1F became the dominant MD-11 powerplant, delivering roughly 273 kN (61,500 lbf) of takeoff thrust per engine.'
    },
    {
      q: 'Which Pratt & Whitney engine model powered Pratt-equipped MD-11s?',
      a: [
        'Pratt & Whitney PW4460',
        'Pratt & Whitney JT9D-7R4',
        'Pratt & Whitney PW2000',
        'Pratt & Whitney F117-PW'
      ],
      exp: 'The PW4000-series PW4460 (and uprated PW4462) powered the MD-11 fleets of Swissair, Delta Air Lines, and many FedEx aircraft.'
    },
    {
      q: 'How is reverse thrust applied to help decelerate the MD-11 after landing?',
      a: [
        'Via thrust reversers fitted to all three engines',
        'Only via thrust reversers on the two underwing engines',
        'Exclusively through carbon wheel brakes on the main landing gear',
        'Via a deployable drogue parachute stowed in the tail cone'
      ],
      exp: 'All three MD-11 engines are equipped with cascade-type fan thrust reversers that deflect bypass air forward on rollout.'
    },
    {
      q: 'How does intake air reach the MD-11\'s tail-mounted center engine (Engine No. 2)?',
      a: [
        'Straight through a direct, linear intake duct at the base of the fin',
        'Through an S-shaped curved duct buried inside the rear fuselage',
        'Through side-mounted NACA scoops beside the rear cabin windows',
        'Through ventral intake vents located inside the forward cargo bay'
      ],
      exp: 'The MD-11 kept the DC-10\'s straight-through "banjo" tail intake, whereas the rival Lockheed L-1011 TriStar used a curved S-duct.'
    },
    {
      q: 'Where is the Auxiliary Power Unit (APU) located on the MD-11?',
      a: [
        'At the very rear inside the extreme tail cone',
        'Inside the forward nose landing gear wheel well',
        'Inside the left wing root fairing',
        'Directly beneath the cockpit floor'
      ],
      exp: 'The auxiliary gas turbine sits inside the rear tail cone below the stabilizer, supplying electricity and bleed air on the ground or in flight emergencies.'
    },
    {
      q: 'Why did British engine maker Rolls-Royce withdraw its proposal to offer the RB211 on the MD-11?',
      a: [
        'Structural modifications required to fit the tail engine mount were too costly',
        'Rolls-Royce refused to export commercial jet engines to the United States',
        'The RB211 lacked sufficient thrust for the MD-11\'s maximum takeoff weight',
        'The British government blocked the required technology transfer'
      ],
      exp: 'Adapting the rear fuselage and tail-mount structure for the RB211-524L proved prohibitively expensive, prompting Rolls-Royce to pull out.'
    },
    {
      q: 'What major performance headache plagued MD-11 engines and airframes during its first years in service after 1990?',
      a: [
        'Fuel burn exceeded contractual guarantees, falling short of promised range',
        'The engines routinely caught fire during heavy rain showers',
        'Engine pylons fractured during firm runway touchdowns',
        'The turbines were too noisy to meet European major-airport limits'
      ],
      exp: 'Early MD-11s fell up to 8% short of guaranteed range because both airframe drag and engine fuel consumption came in higher than promised.'
    },
    {
      q: 'How did McDonnell Douglas and its engine partners respond to the MD-11\'s early range shortfalls?',
      a: [
        'By launching the multi-stage Performance Improvement Program (PIP)',
        'By retrofitting a fourth auxiliary engine beneath the fuselage',
        'By shortening the passenger fuselage by ten meters',
        'By converting the aircraft to high-efficiency turboprop engines'
      ],
      exp: 'The PIP package refined pylon fairings, intakes, wing trailing edges, and engine components step by step, largely restoring the promised range.'
    },
    {
      q: 'How does the FADEC engine control system manage the MD-11\'s powerplants?',
      a: [
        'Fully digitally via dual redundant electronic control channels',
        'Through mechanical push-pull cables and hydraulic fuel governors',
        'Via pneumatic pressure capsules mounted under the cockpit floor',
        'Through manual fuel-metering levers adjusted by the crew'
      ],
      exp: 'FADEC (Full Authority Digital Engine Control) digitally monitors and optimizes thrust, fuel flow, and compressor staging with high precision.'
    },
    {
      q: 'Roughly how much total takeoff thrust do the MD-11\'s three engines produce combined?',
      a: [
        'Around 800 to 820 kilonewtons of total thrust',
        'Around 400 to 450 kilonewtons of total thrust',
        'More than 1,200 kilonewtons of total thrust',
        'Barely 250 kilonewtons of total thrust'
      ],
      exp: 'With roughly 270 kN of thrust per engine, the trio delivers over 800 kN (around 180,000+ lbf) of combined takeoff thrust.'
    },
    {
      q: 'How does a failure of tail Engine No. 2 in cruise differ from losing an underwing engine?',
      a: [
        'It produces almost no yawing moment because its thrust line lies on the centerline',
        'It causes an immediate uncontrollable roll to the left',
        'It triggers an instant aerodynamic stall on the left wing',
        'It locks out the entire elevator control interface'
      ],
      exp: 'Because Engine No. 2 sits directly on the aircraft\'s longitudinal centerline, losing it causes minimal asymmetric yaw compared with an underwing engine failure.'
    },
    {
      q: 'What aerodynamic pitching effect occurs when full takeoff thrust is suddenly applied to the MD-11\'s tail-mounted Engine No. 2?',
      a: [
        'A slight nose-down pitching moment as thrust increases',
        'A violent nose-up pitch-up of the forward fuselage',
        'An abrupt roll around the longitudinal axis',
        'No measurable effect whatsoever on aircraft pitch attitude'
      ],
      exp: 'Because Engine No. 2 sits high above the aircraft\'s center of gravity in the tail, increasing its thrust physically pushes the nose slightly downward.'
    },
    {
      q: 'How is Engine No. 2 removed from the MD-11\'s tail during heavy maintenance or engine swaps?',
      a: [
        'Lowered downward using specialized overhead gantry cranes or high-lift platforms',
        'Hoisted straight through the cockpit roof with a heavy hangar crane',
        'Slid forward along external rails bolted to the fuselage sides',
        'Disassembled bolt by bolt inside the tail duct in small pieces'
      ],
      exp: 'Dedicated engine-change gantries and hoists allow mechanics to lower and install Engine No. 2 more than 10 meters above the hangar floor.'
    },
    {
      q: 'What is the fan diameter of the Pratt & Whitney PW4460 turbofan fitted to the MD-11?',
      a: [
        'Roughly 2.54 meters (100 inches)',
        'Roughly 1.80 meters (71 inches)',
        'Over 3.40 meters (134 inches)',
        'Barely 1.20 meters (47 inches)'
      ],
      exp: 'The PW4460\'s 100-inch fan delivered a high bypass ratio with competitive noise and fuel-burn figures for its era.'
    },
    {
      q: 'Which system automatically increases thrust on the remaining two engines if one engine fails during an MD-11 takeoff?',
      a: [
        'Automatic Reserve Thrust (ART)',
        'Emergency Power Setting (EPS)',
        'Full Authority Maximum Boost (FAMB)',
        'Takeoff Overdrive System (TOS)'
      ],
      exp: 'If an engine fails during takeoff, ART automatically boosts the two operating engines to maximum reserve takeoff thrust.'
    },
    {
      q: 'How are the MD-11\'s engine inlet lips protected against ice accumulation in flight?',
      a: [
        'By hot engine bleed air tapped from the compressor stages',
        'Via electric heating blankets bonded to the intake edges',
        'By spraying glycol de-icing fluid continuously in flight',
        'With inflatable pneumatic rubber de-icing boots on the cowl lips'
      ],
      exp: 'Hot compressor bleed air warms the intake cowling lips of all three engines to prevent ice buildup and damaging ice ingestion.'
    },
    {
      q: 'What special measure ensures uninterrupted fuel flow up to tail-mounted Engine No. 2 during steep climbs?',
      a: [
        'Dedicated electric boost pumps maintain steady fuel pressure up to the tail',
        'Cabin pressurization air pushes fuel upward through the lines',
        'Fuel feeds into the tail engine purely by gravity',
        'A small self-contained feeder tank sits inside the tail pylon'
      ],
      exp: 'Because Engine No. 2 sits several meters higher than the main wing tanks, dedicated high-output boost pumps guarantee continuous fuel supply.'
    },
    {
      q: 'What distinguishes the MD-11\'s General Electric CF6-80C2D1F from similar CF6 variants used on the Boeing 767?',
      a: [
        'Specific accessory gearboxes, thrust ratings, and structural mounting points',
        'An entirely different aviation fuel type from standard Jet-A1',
        'A secondary aft fan stage mounted at the exhaust nozzle',
        'The complete elimination of turbine blades in the hot exhaust path'
      ],
      exp: 'The D1F sub-variant was tailored specifically to the MD-11\'s pylon mounts, FADEC interface, and thrust requirements.'
    },
    {
      q: 'Which airline became the launch customer and world\'s first passenger operator of the MD-11 in December 1990?',
      a: [
        'Finnair (Finland)',
        'Lufthansa (Germany)',
        'Swissair (Switzerland)',
        'Delta Air Lines (United States)'
      ],
      exp: 'Finnair took delivery of the very first passenger MD-11 on December 7, 1990, operating its inaugural commercial flight from Helsinki to Tenerife.'
    },
    {
      q: 'Which US cargo carrier built by far the world\'s largest MD-11 fleet?',
      a: [
        'FedEx Express',
        'Cargolux International',
        'DHL Aviation',
        'Atlas Air'
      ],
      exp: 'At its peak, FedEx operated nearly 60 MD-11Fs, making the trijet the long-haul backbone of its global express network.'
    },
    {
      q: 'Which German cargo airline gave its final MD-11F a celebratory farewell from its fleet in October 2021?',
      a: [
        'Lufthansa Cargo',
        'Air France Cargo',
        'British Airways World Cargo',
        'Martinair Cargo'
      ],
      exp: 'Lufthansa Cargo retired its last MD-11F (D-ALCC, painted with "Goodbye" and "Danke MD-11") in autumn 2021 in favor of the Boeing 777F.'
    },
    {
      q: 'Which Dutch carrier operated the MD-11 in scheduled passenger service until October 2014?',
      a: [
        'KLM Royal Dutch Airlines',
        'Air France',
        'Iberia Líneas Aéreas',
        'Scandinavian Airlines (SAS)'
      ],
      exp: 'KLM was the last airline on Earth to fly passengers on the MD-11 and even operated special farewell sightseeing flights before retirement.'
    },
    {
      q: 'Roughly how many standard cargo pallets or containers fit on the main deck of an MD-11F freighter?',
      a: [
        'Up to 26 main-deck pallets plus lower-deck belly cargo',
        'A maximum of 10 pallets on the freighter\'s main deck',
        'Over 50 pallets carried exclusively in the lower cargo hold',
        'Exactly 14 custom containers across the entire airframe'
      ],
      exp: 'With 26 main-deck pallet positions (88 × 125 in or 96 × 125 in), the MD-11F proved a highly versatile and profitable heavy freighter.'
    },
    {
      q: 'Which historic Swiss flag carrier deployed the MD-11 on its premier long-haul routes during the 1990s?',
      a: [
        'Swissair',
        'Austrian Airlines',
        'Sabena',
        'Alitalia'
      ],
      exp: 'Swissair modernized its long-haul fleet in the 1990s with 16 factory-new MD-11s powered by Pratt & Whitney engines.'
    },
    {
      q: 'Why was the MD-11 so much more popular with cargo airlines like FedEx and UPS than with passenger carriers?',
      a: [
        'Huge payload volume, attractive secondhand prices, and freedom from ETOPS overwater rules',
        'The tail engine could double as an onboard crane for ramp cargo loading',
        'It was the only widebody certified to haul radioactive freight without permits',
        'Its cruise speed was 20% faster than rival twin-engine widebodies'
      ],
      exp: 'Cargo operators loved the MD-11\'s low secondhand acquisition costs, generous cargo volume, and exemption from twin-engine ETOPS restrictions.'
    },
    {
      q: 'Which major US passenger airline quickly soured on its MD-11 fleet and sold all of them to FedEx after just a few years?',
      a: [
        'American Airlines',
        'United Airlines',
        'Continental Airlines',
        'Northwest Airlines'
      ],
      exp: 'Frustrated by real-world range shortfalls on transpacific routes, American Airlines sold its entire fleet of 19 passenger MD-11s to FedEx.'
    },
    {
      q: 'Which factory MD-11 variants allowed rapid switching between passenger and all-cargo operations?',
      a: [
        'MD-11 Combi and MD-11CF (Convertible Freighter)',
        'MD-11 QuickChange and Hybrid',
        'MD-11 CargoPlus and Flex',
        'MD-11 TwinDeck and MultiLoad'
      ],
      exp: 'Equipped with a huge forward main-deck cargo door, the MD-11CF could be converted from passenger seating to all-cargo layout within hours.'
    },
    {
      q: 'How many MD-11 aircraft were built in total at the Long Beach factory between 1988 and 2000?',
      a: [
        'Exactly 200 aircraft',
        'Around 450 aircraft',
        'Barely 80 aircraft',
        'Over 600 aircraft'
      ],
      exp: 'After exactly 200 deliveries, production ended in 2000 following Boeing\'s 1997 merger with McDonnell Douglas.'
    },
    {
      q: 'Which other major US parcel giant besides FedEx operated a fleet of more than 35 MD-11 freighters?',
      a: [
        'United Parcel Service (UPS)',
        'Amazon Prime Air Cargo',
        'TNT Airways',
        'Emirates SkyCargo'
      ],
      exp: 'UPS snapped up dozens of retired passenger MD-11s and had them converted into freighters under Boeing\'s BCF program.'
    },
    {
      q: 'Which pair of Asian airlines operated the MD-11 on demanding long-haul routes to Europe and North America?',
      a: [
        'Japan Airlines (JAL) and EVA Air',
        'Singapore Airlines and Cathay Pacific',
        'Korean Air and Asiana Airlines',
        'Air China and All Nippon Airways'
      ],
      exp: 'Japan Airlines flew passenger MD-11s (marketed as "J-Birds") while Taiwan\'s EVA Air operated both passenger and cargo MD-11s extensively.'
    },
    {
      q: 'How did Delta Air Lines primarily deploy its MD-11 fleet before retiring the type?',
      a: [
        'On flagship international routes from Atlanta to Europe, Tokyo, and Brazil',
        'Exclusively on short domestic US regional feeder flights',
        'As dedicated VIP charter transports for US presidents',
        'Permanently stationed at remote bush airfields across Alaska'
      ],
      exp: 'Delta operated 17 MD-11s before gradually replacing them from 1999 onward with the more fuel-efficient twin-engine Boeing 777-200ER.'
    },
    {
      q: 'Under what official designation did Boeing market conversions of former passenger MD-11s into freighters?',
      a: [
        'MD-11 BCF (Boeing Converted Freighter)',
        'MD-11 P2F (Passenger to Freighter)',
        'MD-11 SF (Special Freighter Conversion)',
        'MD-11 AF (Advanced Freighter Upgrade)'
      ],
      exp: 'After absorbing McDonnell Douglas, Boeing offered the official BCF conversion: adding a main-deck cargo door, reinforcing the floor, and stripping passenger systems.'
    },
    {
      q: 'Which iconic Brazilian airline was once famous for flying its colorful MD-11s to Europe and the United States?',
      a: [
        'Varig (Brazil)',
        'VASP Brazilian Airlines',
        'TAM Linhas Aéreas',
        'Avianca Colombia'
      ],
      exp: 'For many years, Varig operated a large MD-11 fleet on daily trunk routes linking Brazil with Frankfurt, Paris, London, and New York.'
    },
    {
      q: 'Why did FedEx upgrade its MD-11 cockpits in the 2010s with flat-panel LCD displays and head-up displays?',
      a: [
        'To replace aging CRTs with modern LCDs and enable low-visibility CAT IIIb / EFVS operations',
        'To convert the jets into fully unmanned autonomous cargo drones',
        'To install bespoke solid walnut control yokes for crew ergonomics',
        'To strip out all digital screens in favor of vintage analog gauges'
      ],
      exp: 'FedEx\'s avionics retrofit replaced obsolete CRTs with modern LCD screens and added an Enhanced Flight Vision System (EFVS) with infrared cameras.'
    },
    {
      q: 'Which airline outfitted MD-11 aircraft with opulent VIP interiors for royalty and heads of state?',
      a: [
        'Saudi Arabian Airlines (Saudia Royal Flight for the royal family and dignitaries)',
        'Lufthansa for an exclusive Senator VIP North Atlantic shuttle',
        'Pan American World Airways for round-the-world luxury cruises',
        'Air France for diplomatic state flights of the French President'
      ],
      exp: 'Saudia operated two bespoke VIP MD-11s for the Saudi royal family, complete with state lounges, bedrooms, and advanced satellite communications.'
    },
    {
      q: 'What registration did Lufthansa Cargo\'s final MD-11F wear during its October 2021 farewell flight?',
      a: [
        'D-ALCC',
        'D-ABYA',
        'D-AIKO',
        'D-AQUI'
      ],
      exp: 'On October 17, 2021, D-ALCC flew Europe\'s final commercial MD-11 freighter service (Frankfurt–Tel Aviv–Cairo), closing Lufthansa\'s trijet era.'
    },
    {
      q: 'Why did Singapore Airlines cancel its entire original order for 20 MD-11s in 1991 before taking delivery of a single jet?',
      a: [
        'Insufficient real-world range and failure to meet contractual performance guarantees',
        'A sudden regional grounding order issued by Asian aviation regulators',
        'The bankruptcy of engine manufacturer Pratt & Whitney',
        'Prolonged factory labor strikes at the Long Beach assembly plant'
      ],
      exp: 'Singapore Airlines determined the MD-11 could not fly Singapore–Paris nonstop with full payload and famously switched its order to the Airbus A340-300.'
    },
    {
      q: 'On what date did the McDonnell Douglas MD-11 prototype make its maiden flight from Long Beach?',
      a: [
        'January 10, 1990',
        'July 15, 1988',
        'December 24, 1991',
        'May 1, 1989'
      ],
      exp: 'The MD-11 took to the skies for the first time on January 10, 1990, from Long Beach Airport in California.'
    },
    {
      q: 'Which tragic MD-11 accident occurred off the coast of Nova Scotia, Canada, on September 2, 1998?',
      a: [
        'The crash of Swissair Flight 111 following an in-flight cockpit fire',
        'A mid-air collision with a Tupolev over Lake Constance',
        'An Atlantic ocean ditching caused by a triple engine fire',
        'A jungle crash triggered by a deep aerodynamic stall'
      ],
      exp: 'Swissair Flight 111 crashed into the Atlantic near Halifax after an uncontrollable electrical fire spread above the cockpit, claiming all 229 lives aboard.'
    },
    {
      q: 'What root cause did Canada\'s TSB investigators identify for the fire aboard Swissair Flight 111?',
      a: [
        'Electrical arcing in wiring for the in-flight entertainment (IFE) system',
        'An explosion inside the center fuselage fuel tank',
        'A direct lightning strike into tail-mounted Engine No. 2',
        'A chemical malfunction inside the passenger oxygen mask generators'
      ],
      exp: 'Damaged insulation on wiring for the new IFE network arced and ignited flammable metallized Mylar thermal insulation blankets above the cockpit ceiling.'
    },
    {
      q: 'Which aerospace giant acquired McDonnell Douglas in 1997, ultimately sealing the fate of the MD-11?',
      a: [
        'The Boeing Company',
        'Lockheed Martin Corporation',
        'Airbus Group',
        'General Dynamics'
      ],
      exp: 'After merging with McDonnell Douglas in 1997, Boeing prioritized its own Boeing 777 and phased out MD-11 production in 2000.'
    },
    {
      q: 'To what hazardous landing phenomenon was the MD-11 notoriously prone during firm, imperfectly executed touchdowns?',
      a: [
        'Bounced landings escalated by pilot-induced oscillation (PIO)',
        'Uncontrollable flat spins at low approach speeds',
        'Sudden structural separation of the horizontal stabilizer',
        'Immediate nose-gear collapse whenever wheel brakes were applied'
      ],
      exp: 'Firm touchdowns easily caused the MD-11 to bounce; pushing the nose down to correct often triggered severe PIO and overloaded the main gear structure.'
    },
    {
      q: 'Which FedEx MD-11 flight crashed after a hard bounced landing at Newark International Airport in 1997?',
      a: [
        'FedEx Flight 14 in Newark',
        'FedEx Flight 80 in Narita',
        'FedEx Flight 647 in Memphis',
        'FedEx Flight 705 in Atlanta'
      ],
      exp: 'FedEx Flight 14 bounced after touchdown, fractured its right main gear on the second impact, and flipped inverted—remarkably, all five people aboard survived.'
    },
    {
      q: 'What happened on March 23, 2009, when FedEx Flight 80 attempted to land at Tokyo Narita Airport?',
      a: [
        'The aircraft bounced violently in gusty wind shear, flipped over, and burst into flames',
        'The landing gear failed to fully extend in thick coastal fog',
        'An underwing engine detached from its pylon upon touchdown',
        'The jet skidded off the end of the runway into a harbor basin'
      ],
      exp: 'Caught by fierce gusts and wind shear at Narita, FedEx Flight 80 suffered a violent bounce and overturned, fatally injuring both pilots.'
    },
    {
      q: 'What global cabin-material safety reform did the aviation industry adopt following the Swissair Flight 111 disaster?',
      a: [
        'A worldwide ban on flammable metallized Mylar thermal/acoustic insulation blankets',
        'Mandatory installation of ejection seats for commercial airline captains',
        'A prohibition on operating passenger jets with more than two engines',
        'Mandatory life rafts on all short-haul domestic flights'
      ],
      exp: 'Metallized Mylar insulation—which allowed the Swissair 111 fire to spread explosively—was outlawed and replaced with flame-resistant materials worldwide.'
    },
    {
      q: 'What dramatic emergency occurred aboard FedEx Flight 705 involving a DC-10/MD-11-qualified freighter crew?',
      a: [
        'A jumpseating employee attacked the flight crew with hammers and a speargun',
        'An explosive device detonated inside the cargo hold over the ocean',
        'A stowaway passenger attempted to kick down the cockpit door',
        'All three engines failed simultaneously after a massive bird strike'
      ],
      exp: 'A facing-termination FedEx flight engineer tried to hijack and crash the jet; despite grievous head wounds, the pilots fought him off and landed safely.'
    },
    {
      q: 'What was the main reason twin-engine widebodies like the Boeing 777 and Airbus A330 drove the MD-11 out of the market?',
      a: [
        'Expanded ETOPS overwater approvals combined with the fuel and maintenance savings of two engines',
        'A worldwide ban on three-engine commercial airliners by ICAO',
        'The mandatory introduction of unleaded jet fuel at major hubs',
        'A global shortage of tail-mounted engine nacelles'
      ],
      exp: 'Once twins won ETOPS-180 and beyond to fly direct oceanic tracks, operating two big engines slashed fuel and maintenance costs compared with three.'
    },
    {
      q: 'What alarming in-flight upset occurred on China Eastern Airlines Flight 583 over the Pacific in 1993?',
      a: [
        'Inadvertent deployment of the leading-edge slats at cruise speed caused violent pitch oscillations',
        'A total avionics blackout occurred while crossing the Alps',
        'The forward main cargo door blew off during climb over Paris',
        'The jet collided with a high-altitude weather balloon'
      ],
      exp: 'An accidental slat handle bump at Mach 0.84 triggered severe porpoising oscillations, causing serious cabin injuries and prompting redesigned slat-lever guards.'
    },
    {
      q: 'What Flight Control Computer software upgrade did Boeing introduce after MD-11 landing accidents?',
      a: [
        'Enhanced pitch-rate damping near the ground to suppress bounced landings',
        'Automatic autopilot disconnection whenever crosswinds exceed 10 knots',
        'Automatic maximum wheel braking the instant the nosewheel touches down',
        'Electronic throttling of go-around engine thrust below 500 feet'
      ],
      exp: 'Software updates refined LSAS and flight-control damping close to the runway to help counter bouncing and pilot-induced pitch oscillations.'
    },
    {
      q: 'What fatal error did investigators uncover in the 1999 crash of Korean Air Cargo Flight 6316 after departing Shanghai?',
      a: [
        'Crew confusion between cleared altitudes given in meters versus feet',
        'Contaminated low-grade jet fuel loaded prior to departure',
        'Complete radio failure during a thunderstorm approach',
        'Incorrect tire pressure on the center main landing gear'
      ],
      exp: 'Misreading a clearance of 1,500 meters as 1,500 feet, the crew believed they were far too high and pushed the MD-11F abruptly into a fatal dive.'
    },
    {
      q: 'Why was securing FAA and JAA certification for the MD-11 in 1990–1991 under such extreme time pressure?',
      a: [
        'Massive contractual late-delivery penalties loomed with every additional delay',
        'Airline pilot unions threatened an immediate global boycott',
        'European regulators demanded a completely redesigned wing before approval',
        'McDonnell Douglas faced an imminent hostile takeover bid'
      ],
      exp: 'Flight-test and software delays put McDonnell Douglas under severe financial strain, forcing around-the-clock certification schedules.'
    },
    {
      q: 'Which specialized simulator module were MD-11 pilots required to complete following FAA safety directives?',
      a: [
        'Bounced Landing Recovery Training',
        'Emergency landings on unpaved desert sand strips',
        'Power-off open-ocean ditching drills',
        'Dead-reckoning instrument approaches with all radios off'
      ],
      exp: 'Bounced Landing Recovery Training drilled crews never to push the nose down after a bounce, but instead to hold pitch attitude steady or execute a go-around.'
    },
    {
      q: 'What happened to Lufthansa Cargo Flight 8460 on July 22, 2010, during landing in Riyadh?',
      a: [
        'The MD-11F bounced hard, broke apart behind the wings, and burned out',
        'The jet executed a foam-carpet belly landing with jammed gear',
        'The freighter collided with a fuel tanker while taxiing to the ramp',
        'A sudden desert sandstorm blew the aircraft completely off the runway'
      ],
      exp: 'Flight 8460 touched down hard, bounced three times, and fractured behind the wingbox; both pilots escaped safely down the evacuation slide.'
    },
    {
      q: 'What groundbreaking role did an MD-11 play in NASA\'s "PCA" flight-research program?',
      a: [
        'Propulsion Controlled Aircraft—demonstrating emergency landings guided solely by engine thrust',
        'Post Crash Avoidance—testing automated foam-suppression jets for runway fires',
        'Precision Cloud Avoidance—detecting severe convective storm cells in advance',
        'Pilot Comfort Architecture—developing active noise cancellation for flight decks'
      ],
      exp: 'NASA modified an MD-11 to prove that a widebody airliner suffering total hydraulic control failure could fly and land safely using computerized differential engine thrust alone.'
    },
    {
      q: 'In which US aviation museum can visitors view preserved MD-11 cockpit artifacts and historical exhibits today?',
      a: [
        'The Delta Flight Museum in Atlanta',
        'The Smithsonian National Air and Space Museum',
        'The Technik Museum Sinsheim',
        'The Royal Air Force Museum Cosford'
      ],
      exp: 'The Delta Flight Museum in Atlanta preserves historical MD-11 artifacts, exhibits, and legacy material from Delta\'s trijet era.'
    }
  ]);
})();
