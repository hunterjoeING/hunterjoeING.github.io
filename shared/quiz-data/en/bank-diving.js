// English mirror quiz bank for "diving" (75 questions)
(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('diving', [
    {
      q: 'What is typically inside a standard recreational scuba tank?',
      a: [
        'Filtered and compressed normal ambient air',
        'Pure medical oxygen under high pressure',
        'A special blend of helium and hydrogen',
        'Cryogenic liquid oxygen with pressure regulation'
      ],
      exp: 'A widespread myth: pure oxygen becomes acutely toxic to the central nervous system starting at around 6 meters (20 ft) of depth (oxygen toxicity).'
    },
    {
      q: 'Who invented the modern demand scuba regulator ("Aqua-Lung") in 1943, making recreational diving possible?',
      a: [
        'Jacques-Yves Cousteau and Émile Gagnan',
        'Hans Hass and his wife Lotte Baierl',
        'William Beebe and engineer Otis Barton',
        'Auguste Piccard and co-pilot Don Walsh'
      ],
      exp: 'Gagnan adapted a valve he had originally designed for wood-gas generators on cars in wartime occupied Paris.'
    },
    {
      q: 'What is the primary function of the first stage of a scuba regulator?',
      a: [
        'It reduces high tank pressure to an intermediate pressure',
        'It cools the breathing gas to prevent overheating',
        'It automatically mixes in oxygen from the seawater',
        'It measures heart rate and warns against panic'
      ],
      exp: 'The first stage attaches directly to the tank valve. Only the second stage at the mouthpiece reduces the gas to ambient pressure for breathing.'
    },
    {
      q: 'What distinguishes a DIN tank connection from an international yoke (INT) connection?',
      a: [
        'The regulator screws directly and securely into the tank valve',
        'The connection is certified exclusively for shallow water',
        'It requires no O-rings at all to seal the threads',
        'It is legally permitted only in chlorinated swimming pools'
      ],
      exp: 'A DIN connection captures the O-ring safely inside the valve threads—with a yoke (INT) fitting, the O-ring sits exposed and can more easily extrude under pressure.'
    },
    {
      q: 'What does the submersible pressure gauge (SPG) display to a diver during a dive?',
      a: [
        'The remaining tank pressure in bar',
        'The current water temperature at depth',
        'The remaining no-decompression limit before deco stops',
        'The exact compass bearing back to the dive boat'
      ],
      exp: 'The SPG is an essential pressure gauge—once pressure drops to the 50-bar reserve, the dive must be ended.'
    },
    {
      q: 'Why is the alternate air source (octopus) almost always attached to a bright yellow, longer hose?',
      a: [
        'So a dive buddy can grab it blind during an out-of-air emergency underwater',
        'So the shore dive center can immediately see how much air remains in the tank',
        'To act as a deterrent warning color against venomous jellyfish encounters',
        'Because yellow rubber becomes porous and brittle much more slowly in saltwater'
      ],
      exp: 'In an emergency, an out-of-air diver can panic—the octopus must remain immediately visible and secured in the chest triangle between chin and rib edges.'
    },
    {
      q: 'Why do technical divers in freezing water prefer environmentally sealed diaphragm first stages?',
      a: [
        'Water cannot enter the spring mechanism, effectively preventing freeze-ups',
        'Diaphragm regulators weigh only half as much as classic piston regulators',
        'They allow breathing pure oxygen at depths of over one hundred meters',
        'They require no periodic servicing or inspection by authorized technicians'
      ],
      exp: 'When high-pressure gas expands, it cools dramatically (Joule-Thomson effect). Water touching the main spring would freeze immediately and jam the valve open.'
    },
    {
      q: 'What is the purpose of a mask purge valve or deliberately clearing a dive mask underwater?',
      a: [
        'To push leaked water out by exhaling through the nose while tilting the mask',
        'To automatically fill the inside of the mask with pure oxygen during descent',
        'To stop the lenses from fogging through constant circulation of breathing air',
        'To automatically equalize inner ear pressure during rapid ascent phases'
      ],
      exp: 'Because air rises and displaces water downward, exhaling gently through the nose pushes all water cleanly out past the lower mask skirt.'
    },
    {
      q: 'What happens to the insulating effect of a neoprene wetsuit at 30 meters (100 ft) of water depth?',
      a: [
        'Insulation drops sharply because water pressure compresses the gas bubbles in the neoprene',
        'The suit soaks up saltwater and becomes unbearably heavy on the body',
        'The material expands and lets ice-cold water flush freely through the seams',
        'The neoprene layer loses its color under pressure and turns transparent'
      ],
      exp: 'At 30 m depth (4 bar), a 7 mm wetsuit compresses to about 2–3 mm—it loses most of its thermal insulation and provides noticeably less buoyancy.'
    },
    {
      q: 'What is the fundamental operating principle of a closed-circuit rebreather?',
      a: [
        'Exhaled gas is scrubbed of CO₂, replenished with oxygen, and recirculated',
        'The diver breathes liquid fluorocarbon directly into the lungs like in the movie The Abyss',
        'The unit extracts dissolved oxygen straight from seawater like a shark’s gills',
        'Compressed air is preheated to body temperature by tiny fans before inhalation'
      ],
      exp: 'Since the human body uses only about 4–5% of the oxygen inhaled, a rebreather is extremely gas-efficient and produces no noisy bubbles to scare marine life.'
    },
    {
      q: 'Why do scuba diving fins usually have an open heel with a strap rather than a closed full-foot pocket like pool fins?',
      a: [
        'So divers can wear sturdy neoprene dive boots for warmth and rocky entries',
        'Because full-foot pockets slip off much faster during drift dives in currents',
        'Because heel straps are legally required to deter sharks through vibrations',
        'So lost fins float at the surface like an emergency life preserver'
      ],
      exp: 'Dive boots protect your feet when entering over rocky shorelines and sea urchins—open-heel fins with adjustable straps or spring straps fit securely over them.'
    },
    {
      q: 'What is the CO₂ absorbent granule inside a rebreather scrubber made of?',
      a: [
        'A mixture of calcium hydroxide and sodium hydroxide (soda lime)',
        'Ultra-fine activated carbon powder and porous volcanic rock from Iceland',
        'Dried marine algae with high chemical binding energy',
        'Compressed synthetic diamonds with a catalytic surface coating'
      ],
      exp: 'Soda lime chemically binds carbon dioxide in an exothermic reaction—if it gets depleted or flooded, the diver faces insidious CO₂ toxicity (hypercapnia).'
    },
    {
      q: 'Why do steel scuba tanks offer a noticeable buoyancy advantage underwater compared to aluminum tanks?',
      a: [
        'Steel tanks remain negatively buoyant even when nearly empty',
        'Aluminum tanks explode under high water pressure below forty meters',
        'Steel tanks can legally be filled to twice the pressure of aluminum tanks',
        'Aluminum tanks attract large predatory fish through electromagnetic fields'
      ],
      exp: 'An empty aluminum tank becomes positively buoyant—divers using aluminum cylinders therefore need 2 to 3 kg of extra lead just to stay down at their safety stop.'
    },
    {
      q: 'What is an SMB (Surface Marker Buoy) and why is it deployed?',
      a: [
        'An inflatable marker buoy on a reel line used to alert surface boats to ascending divers',
        'A homing beacon that automatically alerts the coast guard during shark encounters',
        'A digital depth gauge that uploads dive profiles to a smartphone after surfacing',
        'A waterproof floating container for safely carrying car keys and valuables'
      ],
      exp: 'The buoy signals clearly to boat captains: "Divers surfacing below—keep clear and watch your propeller!"'
    },
    {
      q: 'Which weighting system allows a diver to gain immediate, massive positive buoyancy in a surface emergency?',
      a: [
        'A quick-release weight belt or integrated weight pockets with one-handed release',
        'A CO₂ cartridge that inflates the entire wetsuit within seconds',
        'Immediately jettisoning the heavy scuba tank along with the regulator',
        'An electric emergency thruster that shoots the diver straight to the surface'
      ],
      exp: 'Weights must be releasable with a single hand—once dropped, the diver gains instant positive buoyancy and stays safely afloat at the surface.'
    },
    {
      q: 'What defines a drysuit compared to a traditional wetsuit?',
      a: [
        'Neck and wrist seals keep water out; thermal undergarments and trapped air provide insulation',
        'The suit is made of heated foil permanently wired to a battery pack',
        'You float inside a waterproof balloon pumped with warm gas from the surface',
        'The suit keeps the body dry underwater using moisture-absorbing chemical powder layers'
      ],
      exp: 'Drysuit divers add air from their tank to the suit during descent to prevent painful "suit squeeze" and maintain neutral buoyancy.'
    },
    {
      q: 'Why do experienced divers briefly spit into their dive mask and rinse it out before entering the water?',
      a: [
        'Saliva leaves a thin surfactant film that prevents the lens from fogging',
        'To kill harmful bacteria on the glass before first contact with seawater',
        'Because oral enzymes soften the silicone skirt for a tighter facial seal',
        'To correct the optical refractive index of the glass for clearer underwater vision'
      ],
      exp: 'Saliva breaks the surface tension of tiny condensation droplets so water sheets evenly instead of fogging—keeping your view crystal clear.'
    },
    {
      q: 'What is the purpose of the low-pressure inflator hose on a buoyancy control device (BCD)?',
      a: [
        'It feeds intermediate-pressure air from the first stage into the BCD bladder at the push of a button',
        'It pumps trapped water out of the BCD and vents it into the sea',
        'It continuously measures tank pressure and relays it to the dive computer',
        'It warms the breathing air using heat exchangers from the diver’s core'
      ],
      exp: 'Using the power inflator, a diver fine-tunes buoyancy with precision to hover effortlessly and weightlessly in the water column.'
    },
    {
      q: 'What is the hallmark feature of a back-inflate "wing" BCD in technical diving compared to a classic jacket-style BCD?',
      a: [
        'The air bladder sits behind the back, promoting a streamlined horizontal trim',
        'A wing uses two separate buoyancy bladders strapped to the diver’s thighs',
        'It features folding shoulder wings that let divers glide underwater',
        'It eliminates dump valves entirely and vents air only through the neck collar'
      ],
      exp: 'Wings naturally keep the diver in an ergonomic horizontal swimming posture (trim) and never squeeze the chest when fully inflated.'
    },
    {
      q: 'By how many bar does hydrostatic ambient pressure increase for every 10 meters (33 ft) of water depth?',
      a: [
        'By exactly 1 bar of hydrostatic pressure per 10 meters of depth',
        'By exactly 0.5 bar of pressure per 10 meters of seawater depth',
        'By roughly 2 bar of pressure per 10 meters of freshwater depth',
        'Pressure only begins to rise noticeably below twenty meters of depth'
      ],
      exp: 'At the surface, atmospheric pressure is 1 bar. At 10 m depth it is 2 bar, at 20 m it is 3 bar, and at 30 m it is 4 bar absolute pressure.'
    },
    {
      q: 'What is the single most important golden rule of scuba diving with compressed air?',
      a: [
        'Never hold your breath—always breathe continuously and calmly!',
        'Hyperventilate for five minutes before descending to build endurance',
        'Never inhale through your mouth underwater, only through your nose',
        'Always ascend faster than your smallest rising exhaust bubbles'
      ],
      exp: 'Holding your breath while ascending causes lung air to expand according to Boyle’s law—risking a fatal lung overexpansion injury (pulmonary barotrauma).'
    },
    {
      q: 'Why is the relative volume change of air most dangerous between 10 meters depth and the surface?',
      a: [
        'Because air volume doubles from 2 bar to 1 bar (a 100 percent increase)',
        'Because surface water is significantly warmer than water at ten meters depth',
        'Because sunlight at the surface can suddenly blind ascending divers',
        'Because the strongest ocean currents and tides occur in the top ten meters'
      ],
      exp: 'Ascending from 40 m (5 bar) to 30 m (4 bar) expands air by only 25%. In the final 10 meters to the surface, air volume doubles!'
    },
    {
      q: 'What does the famous scuba "Martini Law" rule of thumb say about nitrogen narcosis?',
      a: [
        'Every 10 meters below 30 meters feels roughly like drinking one martini on an empty stomach',
        'Divers should drink a glass of dry vermouth before every deep dive to stay relaxed',
        'Below forty meters, compressed air tastes distinctly sweet like vermouth',
        'You must wait at least three hours after diving before having any cocktails'
      ],
      exp: 'Under high partial pressure, nitrogen exerts a narcotic effect on nerve membranes—divers may become euphoric, careless, or unable to make sound decisions.'
    },
    {
      q: 'Why must you never dive deeper than roughly 56 to 66 meters on regular compressed air?',
      a: [
        'Because oxygen partial pressure becomes toxic and triggers seizures (Paul Bert effect)',
        'Because high nitrogen pressure causes blood to coagulate like cooked egg white',
        'Because standard tank valves jam mechanically above six bar of water pressure',
        'Because neoprene wetsuits lose color and tear apart below sixty meters'
      ],
      exp: 'Excessive oxygen partial pressure can trigger sudden epileptic-like convulsions (CNS oxygen toxicity) without warning—leading almost inevitably to drowning underwater.'
    },
    {
      q: 'What happens during decompression sickness (DCS, also called "the bends" or caisson disease)?',
      a: [
        'Nitrogen dissolved in body tissues bubbles out of solution on a too-rapid ascent, like opening a soda bottle',
        'The lungs collapse from the sudden drop in external hydrostatic water pressure',
        'The blood literally boils from warming too quickly in shallower surface layers',
        'Stomach acid foams up and burns the internal organs of the ascending diver'
      ],
      exp: 'Henry’s law explains it: high pressure dissolves more gas into blood and tissues. Ascending slowly lets you exhale it safely; ascending too fast causes bubbles to block vessels.'
    },
    {
      q: 'Which color of sunlight is absorbed first by seawater, disappearing almost completely within the top 5 meters?',
      a: [
        'Red',
        'Blue',
        'Green',
        'Yellow'
      ],
      exp: 'Long-wavelength red light vanishes first—at 15 m depth, a bright red fish looks brownish-gray and fresh blood appears greenish-black!'
    },
    {
      q: 'Why do underwater objects viewed through a dive mask appear about 33 percent larger and 25 percent closer?',
      a: [
        'Light refraction across the water, glass lens, and air-space interfaces',
        'Optical distortion caused by high water pressure pushing on the cornea',
        'Reflections of sunlight bouncing off rising exhaust bubbles',
        'Spherical curvature of the human pupil in cooler water temperatures'
      ],
      exp: 'Water has a higher refractive index (1.33) than air (1.0)—light bends as it enters the mask’s air space, creating a magnified virtual image.'
    },
    {
      q: 'What does "MOD" (Maximum Operating Depth) mean when diving with Nitrox blends?',
      a: [
        'The maximum safe depth to stay within the oxygen partial pressure limit',
        'The shallowest depth permitted for switching to decompression gases',
        'The deepest dive allowed without carrying a surface marker buoy',
        'The maximum allowable current speed along steep drop-off walls'
      ],
      exp: 'For EAN32 (32% O₂) at a 1.4 bar pO₂ limit, the MOD is 33.7 meters (110 ft). Exceeding it risks life-threatening CNS oxygen toxicity.'
    },
    {
      q: 'How do you equalize middle ear pressure (for example using the Valsalva maneuver) while descending?',
      a: [
        'Pinch your nose shut and blow gently against your closed nostrils',
        'Open your mouth wide and wiggle your ears forcefully several times',
        'Tilt your head back and swallow a gulp of seawater sharply',
        'Bite down hard on the regulator mouthpiece with your back teeth'
      ],
      exp: 'Increasing pressure bows the eardrum inward—if you fail to equalize early and often every couple of meters, you risk a painful eardrum rupture.'
    },
    {
      q: 'Why does the human body lose heat roughly 20 to 25 times faster in water than in air?',
      a: [
        'Water has much higher heat capacity and conducts heat away far faster',
        'Salt crystals in seawater actively pull thermal energy out of human skin',
        'Hydrostatic pressure squeezes warm blood out of the extremities',
        'Neoprene suits create a cooling evaporative effect through friction'
      ],
      exp: 'Even in 28 °C (82 °F) tropical water, an unprotected diver begins to chill after 45 minutes—making thermal exposure protection almost always advisable.'
    },
    {
      q: 'Which gas blend ("Trimix") do extreme deep technical divers use to avoid both nitrogen narcosis and oxygen toxicity?',
      a: [
        'Oxygen, nitrogen, and helium',
        'Oxygen, hydrogen, and methane',
        'Helium, neon, and liquid krypton',
        'Pure nitrogen and carbon monoxide'
      ],
      exp: 'Helium is non-narcotic and has very low density, keeping work of breathing manageable at 100 m. Oxygen is often reduced below 10% (hypoxic trimix) for extreme depths.'
    },
    {
      q: 'What is the recommended maximum ascent rate in recreational scuba diving?',
      a: [
        'No faster than 9 to 10 meters per minute (about 30 ft/min)',
        'No faster than 25 to 30 meters per minute',
        'No faster than 3 meters per minute',
        'Exactly 18 meters per minute'
      ],
      exp: 'Ascending slowly gives your body time to transport dissolved nitrogen safely out of tissues and off-gas it through your lungs.'
    },
    {
      q: 'What does the "No-Decompression Limit" (NDL) on a dive computer indicate?',
      a: [
        'Remaining bottom time at current depth without mandatory decompression stops',
        'The time remaining until your scuba tank runs completely empty',
        'The countdown until the computer’s next required battery replacement',
        'The time remaining before dangerous nitrogen narcosis sets in'
      ],
      exp: 'Staying within your NDL lets you ascend directly to the surface at 9 m/min (plus a safety stop) without mandatory staged decompression stops.'
    },
    {
      q: 'What is the life-saving medical gold-standard treatment for severe decompression sickness (DCS)?',
      a: [
        'Hyperbaric oxygen therapy in a recompression chamber',
        'Administering high-dose blood thinners in an emergency room',
        'Painkillers combined with strict horizontal bed rest',
        'Inhaling dry superheated steam inside specialized tents'
      ],
      exp: 'Inside a hyperbaric chamber, elevated pressure shrinks the nitrogen bubbles while 100% oxygen accelerates nitrogen washout and rescues oxygen-starved tissue.'
    },
    {
      q: 'Why must divers wait at least 12 to 24 hours after diving before boarding an airplane?',
      a: [
        'Lower cabin pressure can cause residual tissue nitrogen to form bubbles',
        'Engine vibrations trigger severe muscle cramps during flight',
        'Dry cabin air causes acute dehydration of the lung alveoli',
        'Thin high-altitude air drops blood oxygen levels dangerously low'
      ],
      exp: 'Residual nitrogen that remained harmless at sea level can bubble out at the reduced cabin altitude of an aircraft, triggering serious decompression sickness.'
    },
    {
      q: 'What is a "reverse block" during an ascent?',
      a: [
        'Expanding air trapped in sinuses or ears cannot escape as pressure drops',
        'The scuba regulator freezes shut from sudden decompression',
        'The BCD bladder inflates uncontrollably during ascent',
        'The pressure gauge jams mechanically due to dried salt crystals'
      ],
      exp: 'Diving with congestion (or when decongestant spray wears off underwater) can trap expanding air—the remedy is to pause, descend slightly, and ascend very slowly.'
    },
    {
      q: 'What is HPNS (High-Pressure Nervous Syndrome) encountered in extreme diving beyond 150 meters?',
      a: [
        'Neurological tremors and disturbances caused by extreme ambient pressure itself',
        'Psychological claustrophobia triggered by poor visibility in murky water',
        'Bronchial irritation from breathing overly dry gas from scuba tanks',
        'Circulatory collapse from swimming hard against strong currents'
      ],
      exp: 'HPNS occurs independently of gas narcosis—to dampen the tremors, ultra-deep divers add a small narcotic fraction of nitrogen into their helium mix (Trimix).'
    },
    {
      q: 'Why is it nearly impossible for human ears to pinpoint the direction of a sound underwater?',
      a: [
        'Sound travels much faster in water than in air',
        'High water pressure completely seals both ear canals shut',
        'Exhaust bubbles around your head absorb all incoming sound waves',
        'Dive masks muffle sounds coming from the sides and behind'
      ],
      exp: 'In water (~1,480 m/s, over four times faster than in air), sound reaches both ears almost simultaneously—making every motorboat sound like it is right overhead.'
    },
    {
      q: 'What does the underwater hand signal forming a circle with thumb and index finger ("OK") mean?',
      a: [
        'Everything is fine / Are you okay?',
        'Ascend to the surface immediately!',
        'My air supply is getting low!',
        'Danger—sharks nearby!'
      ],
      exp: 'Crucial rule: a thumbs-up underwater NEVER means "great job"—it strictly means "end the dive, we are going up!"'
    },
    {
      q: 'What does drawing a flat hand horizontally back and forth across your throat mean underwater?',
      a: [
        'I am out of air!',
        'My dive computer has failed!',
        'I want to end the dive!',
        'I am freezing cold in the water!'
      ],
      exp: 'On seeing this emergency signal, your buddy must immediately hand over their alternate air source (octopus) and secure you for a controlled ascent.'
    },
    {
      q: 'What is the standard "safety stop" performed at the end of every normal recreational dive?',
      a: [
        '3 minutes at 5 meters (15 ft) depth',
        '1 minute at 10 meters depth',
        '5 minutes at 1 meter depth',
        '10 minutes at 3 meters depth'
      ],
      exp: 'A 3-minute safety stop at 5 meters dramatically reduces silent microbubbles and provides a huge extra margin of safety against DCS.'
    },
    {
      q: 'What does the popular pre-dive buddy check acronym "BWRAF" stand for?',
      a: [
        'BCD, Weights, Releases, Air, Final OK',
        'Boat, Weather, Reef, Animals, First Aid',
        'Breathing, Wetsuit, Regulator, Altitude, Fins',
        'Buoyancy, Water, Rope, Anchor, Flashlight'
      ],
      exp: 'Classic mnemonics include "Begin With Review And Friend" or "Burger With Relish And Fries"—catching closed valves or missing weights before you splash.'
    },
    {
      q: 'What does shaking a hand with the thumb and pinky extended ("Shaka") mean underwater?',
      a: [
        'Stay relaxed / Hang loose / All good vibes',
        'Watch out, fishing net or line ahead!',
        'My ears won’t equalize!',
        'Steep drop-off straight ahead!'
      ],
      exp: 'The Hawaiian Shaka sign is universally used by divers around the globe to express joy, chill vibes, and excitement underwater.'
    },
    {
      q: 'What does tapping the index finger of one hand onto the flat palm of the other hand mean underwater?',
      a: [
        'How much air pressure do you have left?',
        'What depth is your dive computer showing?',
        'Where is your dive buddy?',
        'When do we start our safety stop?'
      ],
      exp: 'Your buddy replies with hand signals for pressure: e.g., fingers for tens of bar, a flat hand or "T" for 50 bar, or a fist for 100 bar.'
    },
    {
      q: 'Under the international 1-minute rule, what should you do if you lose sight of your dive buddy underwater?',
      a: [
        'Search calmly for one minute, then make a controlled ascent and reunite at the surface',
        'Drop straight to the seafloor and wait there for rescue',
        'Kick loudly, bang on your tank, and keep diving the planned route',
        'Shoot an SMB immediately and keep searching alone underwater'
      ],
      exp: 'Never continue a dive solo after separation: sticking to the 1-minute rule ensures both buddies safely reunite at the surface within minutes.'
    },
    {
      q: 'Why is the "frog kick" the standard finning technique in caves, wrecks, and over silty bottoms?',
      a: [
        'It pushes water straight backward without stirring up bottom silt',
        'It requires only a fraction of the leg strength inside a wetsuit',
        'It protects ankle joints from painful sprains and cramps',
        'It produces noticeably less noise around shy marine life'
      ],
      exp: 'A single careless downward flutter kick inside a wreck or cave can turn crystal-clear water into zero-visibility silt-out within seconds.'
    },
    {
      q: 'What does placing one flat hand on top of your head (forming a large circle with your arm) mean at the surface?',
      a: [
        'I am fine / Everything is OK!',
        'Emergency—I need immediate help!',
        'Come pick me up with the dive boat!',
        'I have lost my dive mask!'
      ],
      exp: 'Because the small finger-OK sign is impossible to spot from a boat 50 meters away, an arm arched onto the head clearly signals "I’m OK!" at a distance.'
    },
    {
      q: 'What does holding a flat hand horizontal and rocking it slowly side to side mean underwater?',
      a: [
        'Something is wrong / So-so / Problem',
        'I have a severe calf cramp',
        'My air supply will last 20 more minutes',
        'There is a strong cross-current down here'
      ],
      exp: 'This signal is usually followed immediately by pointing at the issue—such as an ear (equalization trouble) or chest/gauge (breathing or air issue).'
    },
    {
      q: 'What is the "Rule of Thirds" in cave and wreck penetration diving?',
      a: [
        'One-third of gas going in, one-third coming back out, and one-third in reserve',
        'One-third shallow water, one-third wall dive, and one-third decompression',
        'One-third lead weight, one-third BCD lift, and one-third lung volume',
        'One-third dive prep, one-third dive time, and one-third logbook review'
      ],
      exp: 'No matter how breathtaking the cave looks ahead, the instant you consume your first third of gas, you turn around—keeping the final third for emergencies.'
    },
    {
      q: 'How should you respond if your scuba regulator suddenly freezes and free-flows air uncontrollably?',
      a: [
        'Sip air calmly from the free-flowing mouthpiece, signal your buddy, and ascend',
        'Rip the mouthpiece out immediately and kick rapidly to the surface',
        'Hold your breath and slice the first-stage hoses with your dive knife',
        'Tilt your head back and wait until the tank blows completely empty'
      ],
      exp: 'Scuba regulators are engineered to fail open (fail-safe)—you can breathe steadily from the flowing stream without sealing your lips, while ascending promptly before the tank empties in 2–3 minutes.'
    },
    {
      q: 'What does holding both index fingers parallel and close together signal underwater?',
      a: [
        'Stay close together with your buddy!',
        'There are two reef sharks below us!',
        'We are splitting into groups of four!',
        'Switch to your buddy’s alternate regulator!'
      ],
      exp: 'Dive guides use this clear reminder when buddies drift too far apart—keep within easy reach of your partner.'
    },
    {
      q: 'Why should divers never touch the seabed or coral reefs with their hands or fins?',
      a: [
        'Coral polyps are fragile living organisms and many species snap easily',
        'Touching coral immediately attracts sharks and venomous moray eels',
        'Coral mucus chemically dissolves wetsuit neoprene on contact',
        'Corals release compounds that short-circuit electronic dive computers'
      ],
      exp: 'Many hard corals grow only around 1 centimeter per year—a single careless fin kick can wipe out decades of slow reef growth.'
    },
    {
      q: 'What is a CESA (Controlled Emergency Swimming Ascent)?',
      a: [
        'An out-of-air emergency ascent while continuously exhaling with an "aaah" sound',
        'Dropping your weights and kicking upward at maximum possible speed',
        'Ascending hand-over-hand up the anchor line using your BCD inflator',
        'Surfacing in open water with a completely flooded dive mask'
      ],
      exp: 'Continuously making an "aaah" sound keeps your glottis open so expanding lung air escapes smoothly throughout the ascent, preventing lung overexpansion.'
    },
    {
      q: 'What does a straight thumbs-up gesture mean underwater?',
      a: [
        'End the dive and ascend!',
        'Look up toward the surface!',
        'My dive computer is malfunctioning!',
        'I need extra lead weights!'
      ],
      exp: 'One of the most common beginner slip-ups: thumbs-up never means "awesome"—it always signals time to ascend!'
    },
    {
      q: 'What is a "giant stride" entry from a large dive boat?',
      a: [
        'Stepping far out into the water while holding mask and regulator firmly in place',
        'Rolling backward off the gunwale with both arms crossed over the chest',
        'Diving headfirst off the swim platform with fins pressed together',
        'Climbing slowly backward down the stern boarding ladder'
      ],
      exp: 'A wide stride clears the boat platform so your tank doesn’t strike it, while one hand protects your mask and regulator from impact.'
    },
    {
      q: 'Why is a "Jon line" so useful during a safety stop on an anchor line in strong current and swell?',
      a: [
        'It decouples you from the violent up-and-down yanking of the pitching boat',
        'It keeps spare stage tanks from drifting away at the surface',
        'It serves as a compass guideline leading back to the dive boat',
        'It measures exact current speed during your safety stop'
      ],
      exp: 'In heavy swell, a boat yanks the anchor line with tons of force—clipping in with a 2–3 meter Jon line lets you hover comfortably at constant depth.'
    },
    {
      q: 'What should you do if you are suddenly hit by a painful calf cramp while diving?',
      a: [
        'Grab the tip of your fin and pull it toward you while straightening your leg',
        'Immediately drop the lead weight pocket on the cramped side',
        'Pound hard on the calf muscle repeatedly with both fists',
        'Take off your fin underwater and continue swimming without it'
      ],
      exp: 'Stretching the calf muscle by pulling on the fin blade usually relieves the cramp within seconds—and your buddy can assist if needed.'
    },
    {
      q: 'Which world-famous WWII shipwreck in the Red Sea rests at 30 meters with motorcycles and trucks still inside its cargo holds?',
      a: [
        'SS Thistlegorm',
        'Salem Express',
        'Giannis D',
        'SS Carnatic'
      ],
      exp: 'Jacques Cousteau rediscovered the sunken British merchant ship in the 1950s—it is widely considered one of the most spectacular wreck dives on Earth.'
    },
    {
      q: 'What are the mystical "cenotes" of Mexico’s Yucatán Peninsula for scuba divers?',
      a: [
        'Collapsed limestone sinkholes filled with crystal-clear freshwater leading into cave systems',
        'Man-made underwater sculpture parks built along shallow beaches',
        'Sulfurous geothermal vents along the floor of coastal lagoons',
        'Secret pirate hideouts carved into wave-eroded sea cliffs'
      ],
      exp: 'The Maya revered cenotes as sacred portals to the underworld (Xibalba)—underwater, divers marvel at dramatic light beams and shimmering haloclines.'
    },
    {
      q: 'What is a "halocline" that often fascinates—and briefly disorients—divers in caves like the cenotes?',
      a: [
        'A sharp boundary layer where freshwater floats atop denser saltwater below',
        'A sudden water temperature drop of more than ten degrees Celsius',
        'An invisible pocket of methane gas trapped against the cave ceiling',
        'A swirling vortex formed at narrow choke points in sea tunnels'
      ],
      exp: 'Crossing a halocline bends light between two different water densities—creating a surreal visual blur like looking through smeared Vaseline.'
    },
    {
      q: 'Which notorious dive site in Dahab, Egypt features a 26-meter tunnel ("The Arch") opening to the sea at 56 meters depth?',
      a: [
        'The Blue Hole in Dahab',
        'Ras Mohammed',
        'Elphinstone Reef',
        'Daedalus Reef'
      ],
      exp: 'Because The Arch lies well beyond recreational air limits, many divers have tragically succumbed to nitrogen narcosis there—memorial plaques line the cliffside.'
    },
    {
      q: 'Why must many shark species keep swimming almost constantly, unlike bony fish?',
      a: [
        'They lack a gas-filled swim bladder and must keep moving for lift',
        'Their skin absorbs oxygen only when water flows rapidly across it',
        'They can sleep only while floating completely upright in midwater',
        'Their eyes dry out without continuous flushing by seawater'
      ],
      exp: 'Sharks rely on a cartilaginous skeleton and an oil-rich liver rather than a swim bladder—if many pelagic species stop swimming, they sink.'
    },
    {
      q: 'What is the largest living fish in today’s oceans, completely harmless to scuba divers despite its massive size?',
      a: [
        'Whale shark',
        'Basking shark',
        'Great white shark',
        'Giant manta ray'
      ],
      exp: 'Whale sharks can exceed 12 meters (40 ft) in length and are gentle filter feeders living exclusively on plankton and tiny schooling fish.'
    },
    {
      q: 'What was "Operation Hailstone" in 1944, which turned Chuuk (Truk) Lagoon in the Pacific into the world’s largest wreck graveyard?',
      a: [
        'A massive Allied air strike on a Japanese naval base that sank over 50 ships',
        'A covert minesweeping mission off the Marshall Islands',
        'A joint Allied naval rescue exercise in Micronesia',
        'A historic typhoon that drove the Japanese fleet onto the reef'
      ],
      exp: 'Truk Lagoon in Micronesia is the ultimate bucket-list mecca for wreck divers—tanks, aircraft, and cargo ships rest remarkably intact on the lagoon floor.'
    },
    {
      q: 'Why should snorkelers and divers never step or kneel on a seemingly harmless rock on the seafloor?',
      a: [
        'It could be a perfectly camouflaged stonefish with highly venomous dorsal spines',
        'Seafloor rocks often contain toxic radioactive minerals',
        'Snails clinging to rocks chemically dissolve neoprene dive gloves',
        'Contact with bottom sediment instantly destroys neutral buoyancy'
      ],
      exp: 'Stonefish mimic algae-covered rocks almost flawlessly. Stepping on their venomous dorsal spines causes excruciating pain and can be fatal without hot-water first aid and antivenom.'
    },
    {
      q: 'What distinguishes the bizarre ocean sunfish (Mola mola), famous among divers off Bali?',
      a: [
        'It is the heaviest bony fish on Earth and has virtually no true tail fin',
        'It is the only fish with venomous barbs along its pectoral fins',
        'It can inflate its body like a hot-air balloon when threatened',
        'It glows in the deep sea using red bioluminescent bacteria'
      ],
      exp: 'Mola mola ascend from cold deep waters to tropical reefs so cleaner fish can pick off parasites, and they also bask flat at the surface to warm up.'
    },
    {
      q: 'What symbiotic relationship exists between clownfish ("Nemo") and sea anemones?',
      a: [
        'A specialized mucus coat protects the fish from the anemone’s stinging cells',
        'The sea anemone feeds directly on the scales of the clownfish',
        'The clownfish uses its teeth to scrape parasites off the anemone',
        'Both animals exchange chemical signals to navigate currents together'
      ],
      exp: 'Without its stinging host, a tiny clownfish would be easy prey—in return, the clownfish defends the anemone, aerates its tentacles, and shares food scraps.'
    },
    {
      q: 'Which venomous Indo-Pacific mollusk can fire a harpoon-like tooth loaded with neurotoxins lethal even to humans?',
      a: [
        'The cone snail',
        'The blue-ringed octopus',
        'The sea cucumber',
        'The crown-of-thorns starfish'
      ],
      exp: 'Cone snails hunt sleeping fish using potent conotoxins—divers should never pick up pretty patterned shells or tuck them into a BCD pocket!'
    },
    {
      q: 'Why do divers travel to remote Cocos Island (Costa Rica) or the Galápagos Islands?',
      a: [
        'To encounter massive schools of hundreds of hammerhead sharks in open ocean',
        'To observe huge colonies of Antarctic emperor penguins underwater',
        'To explore ancient wooden Spanish galleon shipwrecks',
        'To dive inside active volcanic hydrothermal vents'
      ],
      exp: 'Nutrient-rich ocean currents collide around these remote volcanic islands—attracting huge walls of scalloped hammerheads to cleaning stations.'
    },
    {
      q: 'What is Australia’s Great Barrier Reef from a biological perspective?',
      a: [
        'The largest structure on Earth built by living organisms',
        'An artificial reef constructed from thousands of scuttled ships',
        'A single gigantic underwater volcano rising from the abyss',
        'A chain of coastal limestone caves fed by warm thermal springs'
      ],
      exp: 'Stretching over 2,300 kilometers (1,400 miles), the reef supports thousands of species of corals, reef fish, sea turtles, sharks, and rays.'
    },
    {
      q: 'What is the startling defense mechanism of the blue-ringed octopus found on Australian and Southeast Asian reefs?',
      a: [
        'Flashing iridescent blue rings warn predators of deadly tetrodotoxin venom',
        'It sprays toxic ink that paralyzes attackers within seconds',
        'It is the only octopus completely unable to change color in the dark',
        'It mimics the shape and swimming pattern of venomous sea snakes'
      ],
      exp: 'Though only a few centimeters across, a single blue-ringed octopus carries enough tetrodotoxin to paralyze over 20 adult humans within minutes.'
    },
    {
      q: 'Which massive passenger liner sank in 1942 off Espiritu Santo (Vanuatu) and is now the world’s largest accessible luxury-liner wreck?',
      a: [
        'SS President Coolidge',
        'HMHS Britannic',
        'RMS Titanic',
        'SS Andrea Doria'
      ],
      exp: 'The 200-meter troopship struck friendly mines. Divers can swim past grand dining halls, holds packed with Jeeps, and the famous porcelain "Lady" relief.'
    },
    {
      q: 'How do sea turtles (such as the hawksbill sea turtle) breathe while feeding and sleeping underwater?',
      a: [
        'They have lungs and must surface periodically to breathe air',
        'They absorb dissolved oxygen through specialized skin scales',
        'They have hidden gill slits tucked beneath their plastron shell',
        'They filter oxygen directly from seawater through their cloaca'
      ],
      exp: 'While resting on a reef, sea turtles can drastically slow their heart rate and sleep underwater for 4 to 7 hours on a single breath.'
    },
    {
      q: 'What causes the phenomenon of "coral bleaching" triggered by overly warm oceans?',
      a: [
        'Heat-stressed corals expel their symbiotic algae, exposing their white limestone skeleton',
        'Coralline algae overgrow the reef and coat it in a chalky white crust',
        'Chemical pollutants in seawater artificially bleach coral pigments white',
        'Dying sea stars leave behind white calcium patches across the reef'
      ],
      exp: 'Symbiotic zooxanthellae provide up to 90% of a coral’s energy via photosynthesis. When water stays 1–2 °C too warm for too long, that vital symbiosis breaks down.'
    },
    {
      q: 'What makes the famous "Silfra fissure" in Iceland’s Þingvellir National Park so iconic for divers?',
      a: [
        'A crystal-clear glacial rift dividing the Eurasian and North American tectonic plates',
        'A flooded medieval silver mine filled with crystal-clear groundwater',
        'A natural lava tube featuring an underground waterfall in northern Iceland',
        'An ancient Viking harbor littered with sunken longships on the seabed'
      ],
      exp: 'Glacial meltwater filters through porous lava rock for decades—the 2–4 °C water is so astonishingly pure (over 100 m visibility) that you can drink it mid-dive.'
    }
  ]);
})();
