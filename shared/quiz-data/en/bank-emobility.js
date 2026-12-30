(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('emobility', [
    {
      q: 'Which production electric car became the world\'s first in 2019 to introduce an 800-volt electrical architecture?',
      a: [
        'Porsche Taycan',
        'Tesla Model S Plaid',
        'Audi e-tron GT 55',
        'Mercedes-Benz EQS AMG'
      ],
      exp: 'An 800-volt system halves current (amps) for a given charging power—saving wiring weight and enabling charging speeds of 270 kW and beyond.'
    },
    {
      q: 'What happens during "regenerative braking" (recuperation) when an electric car slows down or coasts?',
      a: [
        'The electric motor acts as a generator and feeds kinetic braking energy back into the battery',
        'Cooling air from the brake rotors is ducted straight into the passenger cabin',
        'Excess energy is dumped as waste heat through roof-mounted resistor banks',
        'The motor shifts into neutral and mechanically decouples the drive axle'
      ],
      exp: 'In city driving, regenerative braking recovers up to 70–80% of kinetic energy—meaning mechanical brake pads barely wear out.'
    },
    {
      q: 'Why do almost all battery-electric vehicles operate smoothly without a multi-speed transmission?',
      a: [
        'Electric motors deliver full torque from 0 rpm and spin smoothly up to 18,000+ rpm',
        'Gearbox lubricants would ignite instantly under high electrical voltage',
        'Automotive safety regulations outlaw multi-speed mechanical gearboxes in EVs',
        'A mechanical reverse gear is impossible to build with electric motors'
      ],
      exp: 'A single fixed reduction gear (around 9:1) is all most EVs need to rocket off the line and cruise past 200 km/h—reversing simply spins the motor backward.'
    },
    {
      q: 'Which battery chemistry (LFP) has surged in standard-range EVs thanks to its longevity and lower raw-material costs?',
      a: [
        'Lithium iron phosphate (LiFePO4), free of expensive cobalt and nickel',
        'Nickel-manganese-cobalt paired with liquid mercury electrolyte',
        'Lead-gel chemistry coated with a specialized graphene layer',
        'Sodium-sulfur batteries operating at 300 °C'
      ],
      exp: 'LFP cells offer exceptional cycle life (often 3,000+ cycles), high thermal stability against fire, and require zero cobalt.'
    },
    {
      q: 'Why do automakers explicitly recommend charging LFP-equipped EVs regularly to 100% state of charge (SoC)?',
      a: [
        'Because LFP\'s flat voltage curve means the BMS can only accurately calibrate capacity at 100%',
        'Because LFP cells immediately form damaging crystals if left below 80% charge',
        'So the cooling pump thoroughly stirs the liquid electrolyte overnight',
        'To maintain a legally mandated emergency backup reserve for the power grid'
      ],
      exp: 'Between 20% and 80%, LFP cell voltage barely shifts—only near 100% does voltage rise steeply enough for the BMS to recalibrate exact capacity.'
    },
    {
      q: 'What distinguishes a permanent-magnet synchronous motor (PMSM) from an asynchronous induction motor (ASM/IM)?',
      a: [
        'A PMSM uses permanent rare-earth magnets; an ASM freewheels with zero drag when unpowered',
        'An ASM runs on DC power while a PMSM runs strictly on three-phase AC',
        'A PMSM can only operate safely when ambient temperatures are below freezing',
        'An ASM requires traditional carbon brushes like an old household vacuum motor'
      ],
      exp: 'Many dual-motor EVs pair both: a high-efficiency PMSM as the primary rear drive motor and an induction motor up front that coasts loss-free when boost isn\'t needed.'
    },
    {
      q: 'What is the core principle of "one-pedal driving" in modern electric vehicles?',
      a: [
        'Lifting off the accelerator decelerates the car via regenerative braking all the way to a stop',
        'The accelerator and brake pedals are mechanically fused into a single rocker lever',
        'The car handles all braking autonomously with zero driver pedal input',
        'Both acceleration and braking are controlled exclusively via steering-wheel buttons'
      ],
      exp: 'In stop-and-go urban traffic, you rarely touch the mechanical brake pedal—making driving both smoother and more energy-efficient.'
    },
    {
      q: 'What major winter range advantage does a heat pump offer over a pure resistive PTC electric cabin heater?',
      a: [
        'It harvests ambient thermal energy, achieving a coefficient of performance (COP) of 2.5 to 4',
        'It heats the cabin using friction warmth captured from tires rolling on asphalt',
        'It stores daytime sunlight in liquefied paraffin wax beneath the floor mats',
        'It burns small traces of synthetic fuel inside an auxiliary burner block'
      ],
      exp: 'A resistive PTC heater turns 1 kW of battery power into just 1 kW of heat—whereas a heat pump moves far more warmth per kilowatt-hour, preserving precious winter range.'
    },
    {
      q: 'What does the drag coefficient ("Cd" / cW value) measure, and why is it critical for EV highway range?',
      a: [
        'Aerodynamic drag efficiency, which dominates energy consumption at highway speeds',
        'The conversion efficiency of the onboard charger during AC home charging',
        'The percentage of total vehicle curb weight taken up by the traction battery',
        'The stiffness of adaptive suspension dampers under full touring load'
      ],
      exp: 'At 130 km/h (80 mph), roughly two-thirds of an EV\'s energy goes into pushing air aside—slippery aerodynamics directly reduce the battery size needed.'
    },
    {
      q: 'What does the term "frunk" refer to in an electric vehicle?',
      a: [
        'A front trunk storage compartment located beneath the front hood',
        'A hidden headliner compartment built for charging cables and adapters',
        'The pedestrian warning chime sounded at low parking-lot speeds',
        'A fold-out camping table integrated into the power tailgate'
      ],
      exp: 'Because electric motors are compact and mounted low at the axles, the space under the front hood becomes handy storage for muddy charging cables or groceries.'
    },
    {
      q: 'What is "thermal runaway" in a lithium-ion battery cell?',
      a: [
        'A self-sustaining exothermic chain reaction releasing oxygen and triggering intense fire',
        'Solid freezing of battery coolant during extreme winter cold snaps',
        'Sudden 12-volt battery depletion while parked long-term at an airport',
        'Automatic battery self-discharge designed to protect dual electric motors'
      ],
      exp: 'Modern EV packs incorporate fire-resistant cell barriers, pressure relief vents, and cooling channels to stop a single faulty cell from propagating to neighbors.'
    },
    {
      q: 'Which wide-bandgap semiconductor material do modern EV inverters use instead of traditional silicon to slash switching losses?',
      a: [
        'Silicon carbide (SiC) or gallium nitride (GaN)',
        'Pure germanium doped with toxic arsenic',
        'Room-temperature superconducting niobium-titanium',
        'Amorphous copper oxide blended with industrial diamond dust'
      ],
      exp: 'SiC MOSFETs switch faster, handle higher temperatures and voltages, and boost overall drivetrain efficiency by roughly 5% to 10%.'
    },
    {
      q: 'Why do mechanical brake pads and rotors on many EVs wear so slowly that corrosion is often a bigger issue than wear?',
      a: [
        'Because everyday deceleration is handled almost entirely by regenerative braking',
        'Because EV brake pads are fabricated from virtually indestructible carbon-ceramic',
        'Because EV brake calipers remain permanently energized with high voltage',
        'Because modern EVs deploy miniature drag parachutes during hard stops'
      ],
      exp: 'Since the motor does most of the stopping, some automakers (such as VW on the ID.3/ID.4) even fit sealed rear drum brakes to avoid rusty rear rotors.'
    },
    {
      q: 'What does a traction battery\'s "SoH" (State of Health) metric indicate?',
      a: [
        'The battery\'s current usable capacity expressed as a percentage of its original factory capacity',
        'The peak coolant loop temperature reached during DC fast charging',
        'The estimated remaining driving range in kilometers to the next charger',
        'The number of days remaining before the next mandatory safety inspection'
      ],
      exp: 'Most automakers warrant at least 70% SoH for 8 years or 160,000 km—in practice, modern EV packs frequently retain 85–90%+ after 200,000 km.'
    },
    {
      q: 'What do "Cell-to-Pack" (CTP) and "Cell-to-Chassis" (CTC) mean in modern EV battery engineering?',
      a: [
        'Integrating cells directly into the pack or structural chassis without intermediate modules',
        'Swapping individual faulty cells by hand at highway service stations via snap-fit clips',
        'Equipping every single cell with its own wireless radio transceiver',
        'Suspending battery cells loosely inside a free-flowing insulating oil bath'
      ],
      exp: 'Eliminating module housings, internal harnesses, and redundant brackets substantially raises volumetric energy density while cutting pack weight and cost.'
    },
    {
      q: 'What is the legally mandated "AVAS" (Acoustic Vehicle Alerting System) fitted to new electric vehicles?',
      a: [
        'An artificial low-speed exterior sound alerting pedestrians to an approaching quiet EV',
        'An automatic circuit breaker that trips during short circuits in the wiring loom',
        'An automated emergency call feature alerting dispatchers after a collision',
        'An electronic stability aid that prevents hydroplaning on wet roads'
      ],
      exp: 'Because EVs glide almost silently at low speeds, EU and US regulations mandate an artificial hum or chime at low speeds to protect pedestrians and cyclists.'
    },
    {
      q: 'Why do electric vehicles use specialized low-rolling-resistance "EV tires"?',
      a: [
        'They are reinforced to carry heavier battery weight and handle instant electric torque efficiently',
        'Environmental rules ban all natural rubber from electric-car tires',
        'They must be solid airless rubber tires with zero compressed air',
        'They contain embedded copper coils for wireless charging from roads'
      ],
      exp: 'Dedicated EV tires also often include internal polyurethane acoustic foam rings to hush tire cavity resonance inside whisper-quiet electric cabins.'
    },
    {
      q: 'What is "lithium plating," and why is it a particular hazard when fast-charging a freezing-cold battery?',
      a: [
        'Metallic lithium deposits on the anode surface instead of intercalating cleanly in cold conditions',
        'Copper stator windings dissolve chemically under high DC current',
        'Coolant crystallizes inside the pack and clogs internal heat-exchanger channels',
        'Electrical arcing permanently welds the charging plug to the car\'s inlet'
      ],
      exp: 'Cold graphite anodes accept lithium ions slowly—so the BMS sharply throttles DC charging power until battery preconditioning brings the pack up to temperature.'
    },
    {
      q: 'Why do electric cars often corner with remarkable stability and agility despite carrying a heavy battery pack?',
      a: [
        'Because mounting the heavy battery low in the underfloor creates an ultra-low center of gravity',
        'Because spinning electric motors act like giant stabilizing mechanical gyroscopes',
        'Because regulations mandate active anti-roll bars on every electric vehicle',
        'Because EV bodies are stamped from extra-heavy structural steel beams'
      ],
      exp: 'The flat "skateboard chassis" dramatically suppresses body roll and makes EVs extraordinarily resistant to rollovers in moose-test evasive maneuvers.'
    },
    {
      q: 'Roughly how does the overall "well-to-wheel" energy efficiency of a battery-electric car compare with hydrogen fuel-cell or e-fuel vehicles?',
      a: [
        'Around 70–80% for an EV versus roughly 20–30% for hydrogen/e-fuel or combustion drivetrains',
        'Exactly 99% for an EV versus 85% for a combustion engine',
        'Around 40% for an EV versus 60% for a modern turbo-diesel',
        'All three propulsion paths achieve virtually identical end-to-end efficiency'
      ],
      exp: 'Because electricity flows straight into the battery without energy-intensive fuel synthesis or conversion losses, battery-electric propulsion is unmatched in physics.'
    },
    {
      q: 'What is the difference between a traction battery\'s "usable (net) capacity" and its "gross capacity"?',
      a: [
        'Gross is total physical cell energy; net is the usable portion inside top and bottom buffers',
        'Net is battery weight without its aluminum casing; gross is total installed mass',
        'Gross combines the traction pack plus the 12 V battery; net counts only the main pack',
        'Net applies to AC wallbox charging; gross applies only to DC fast charging'
      ],
      exp: 'Upper and lower safety buffers guard cells against damaging overcharging and deep discharge, helping the battery stay healthy for many years.'
    },
    {
      q: 'Which vehicle system actively regulates the temperature of the battery, motors, and cabin to prevent overheating or cold-soak losses?',
      a: [
        'The thermal management system using heated and chilled liquid-coolant loops',
        'An oversized roof-mounted fan blowing ambient air over the rear deck',
        'Open ram-air ducts routing unfiltered outside air straight through the cells',
        'A vacuum-sealed thermal jacket wrapped around every individual cell'
      ],
      exp: 'Modern EV thermal management warms the pack in winter for fast charging and cools it aggressively during 250 kW+ DC charging sessions.'
    },
    {
      q: 'What is "calendar aging" of a lithium-ion battery compared with "cycle aging"?',
      a: [
        'Gradual chemical degradation that occurs over time even when the car sits parked',
        'Automatic expiration of the onboard computer\'s warranty every New Year',
        'Hardening of rubber wiper blades caused by battery off-gassing',
        'Software-enforced power reductions applied after each calendar year of ownership'
      ],
      exp: 'Leaving an EV parked for weeks at 100% state of charge in 35 °C summer heat significantly accelerates parasitic chemical side-reactions inside the electrolyte.'
    },
    {
      q: 'What is the purpose of cell "balancing" performed by an EV\'s Battery Management System (BMS)?',
      a: [
        'Equalizing the state of charge across all series-connected cell groups in the pack',
        'Dynamically spin-balancing the half-shafts to stop drivetrain vibrations',
        'Automatically equalizing tire air pressure across all four corners',
        'Synchronizing rotational speed between the front and rear electric motors'
      ],
      exp: 'Because a battery pack is only as usable as its weakest series group, passive balancing bleeds tiny amounts of charge through resistors until every cell group aligns.'
    },
    {
      q: 'Why do pure battery-electric cars have no exhaust tailpipe and require no tailpipe emissions test?',
      a: [
        'Because zero fuel combustion occurs onboard while driving',
        'Because exhaust gases vent invisibly through porous tire sidewalls',
        'Because onboard scrubbers chemically convert exhaust into pure water',
        'Because safety regulators prohibit tailpipes on electric cars'
      ],
      exp: 'EVs produce zero local tailpipe emissions—no NOx, soot, or CO₂ from an exhaust—so periodic inspections skip the emissions check.'
    },
    {
      q: 'Which electric vehicle became the world\'s best-selling passenger car overall in 2023 across all powertrains?',
      a: [
        'Tesla Model Y',
        'Toyota Corolla Hybrid',
        'Volkswagen Golf VIII',
        'Ford F-150 Lightning'
      ],
      exp: 'With over 1.2 million units delivered, the Model Y became the first EV in history to outsell longtime combustion titans like the Toyota RAV4 and Corolla.'
    },
    {
      q: 'What is the celebrated "Octovalve" (eight-way valve) engineered into modern Tesla vehicles?',
      a: [
        'A compact central distribution valve linking 8 thermal loops between battery, motors, and cabin',
        'An eight-flap variable intake manifold boosting airflow under acceleration',
        'An eight-speed automatic gearbox tuned for high-speed Autobahn cruising',
        'An eight-pin charge port allowing simultaneous charging from two stalls'
      ],
      exp: 'Paired with Tesla\'s heat pump, the patented Octovalve orchestrates up to 15 heating and cooling modes to scavenge waste heat and save winter energy.'
    },
    {
      q: 'What does "Sentry Mode" do while a Tesla is parked?',
      a: [
        'Uses the car\'s exterior cameras to monitor surroundings and record suspicious motion or impacts',
        'Engages heavy steel deadbolts inside all four doors against break-ins',
        'Blasts a deafening police siren whenever someone walks past the car',
        'Launches an onboard security drone to follow tampering suspects'
      ],
      exp: 'When Sentry Mode detects a threat or bump, the headlights flash, the cameras save footage, and the center screen displays the glowing red "HAL 9000" eye.'
    },
    {
      q: 'Why does leaving Tesla\'s Sentry Mode active cause noticeable "phantom drain" (vampire drain) while parked?',
      a: [
        'Because the infotainment computer and exterior cameras stay awake drawing steady wattage',
        'Because the main headlights stay switched on continuously as a deterrent',
        'Because the alarm system energizes the door handles with high voltage',
        'Because the cameras stream continuous 4K video over cellular networks to the cloud'
      ],
      exp: 'Over 24 hours, Sentry Mode typically draws 3 to 5 kWh (around 20–30 km of range) because it keeps the vehicle from entering deep sleep.'
    },
    {
      q: 'What manufacturing breakthrough is Tesla\'s "Giga Casting" (megacasting) process?',
      a: [
        'Colossal high-pressure die-casting presses mold entire underbody frame sections as single pieces',
        'Robots glue stamped body panels together with aerospace epoxy resin',
        'Entire vehicle bodies are 3D-printed from structural polymer composites',
        'Vehicles are snapped together from modular sub-kits at local service centers'
      ],
      exp: 'Instead of stamping, welding, and bonding 70+ individual pieces, a Giga Press casts an entire rear underbody structure in roughly 90 seconds.'
    },
    {
      q: 'What dramatic low-voltage architectural leap did the Tesla Cybertruck introduce?',
      a: [
        'Replacing the decades-old 12-volt system entirely with a 48-volt low-voltage architecture',
        'Installing dual parallel steering wheels for driver-training mode',
        'Eliminating windshield wipers in favor of high-powered rain-vaporizing lasers',
        'Storing auxiliary electrical energy inside compressed-air tanks instead of a battery'
      ],
      exp: 'Quadrupling voltage from 12 V to 48 V quarters the required current—slashing wire gauge, copper weight, and harness complexity.'
    },
    {
      q: 'Which debut production vehicle launched Tesla\'s history on the road in 2008?',
      a: [
        'Tesla Roadster (based on a Lotus Elise glider)',
        'Tesla Model S luxury sedan',
        'Tesla Model X gullwing-door SUV',
        'Tesla Cybertruck stainless-steel pickup'
      ],
      exp: 'The original Roadster proved to a skeptical auto industry that an EV could be thrilling, quick, and long-range rather than a slow golf cart.'
    },
    {
      q: 'What does "Tesla Vision" signify on modern Tesla models?',
      a: [
        'Relying strictly on cameras and neural networks after removing radar and ultrasonic sensors',
        'A windshield head-up display projecting turn-by-turn arrows onto the asphalt',
        'An infrared night-vision camera mounted inside the front bumper',
        'A voice assistant that optically lip-reads driver commands'
      ],
      exp: 'Tesla argues that because humans drive using only two eyes and a brain, a 360-degree camera array paired with AI vision suffices without radar or ultrasonics.'
    },
    {
      q: 'What distinguishes BYD\'s "Blade Battery" used in certain Gigafactory Berlin-built Model Y vehicles?',
      a: [
        'Long, slim prismatic LFP cells packed directly as structural members inside the battery pack',
        'Cells fitted with razor-edged terminals to cut contact resistance',
        'Cylindrical cells loaded like cartridges into a revolving magazine',
        'Soft pouch cells designed to inflate like airbags during collisions'
      ],
      exp: 'The BYD Blade pack in Berlin-built Model Y RWDs earned fame for its flat charging curve, holding around 170 kW all the way up to ~50% state of charge.'
    },
    {
      q: 'What does Tesla\'s "Dog Mode" do when a pet is briefly left inside a parked car?',
      a: [
        'Keeps cabin climate control running while locked and displays a reassuring message on screen',
        'Plays loud barking sounds through exterior speakers if strangers approach',
        'Automatically locks the doors whenever a dog sits on the rear bench',
        'Opens the rear hatch automatically via a dog-height foot sensor'
      ],
      exp: 'The center touchscreen displays large text reassuring passersby: "My owner will be back soon. Don\'t worry! The A/C is on and it\'s 21 °C."'
    },
    {
      q: 'What does Tesla\'s "Camp Mode" enable?',
      a: [
        'Keeps climate control, airflow, cabin power, USB ports, and entertainment active while parked overnight',
        'Autonomously drives the vehicle to the nearest open campsite',
        'Dims the headlights to simulate flickering campfire light outside',
        'Pumps air suspension to maximum height for rugged forest trails'
      ],
      exp: 'Drop a fitted mattress into the folded cargo area and Camp Mode turns a Model Y into a climate-controlled micro-camper.'
    },
    {
      q: 'What engineering innovation allows the tri-motor "Plaid" powertrain in the Model S and Model X to sustain blistering acceleration past 300 km/h?',
      a: [
        'Carbon-fiber-sleeved motor rotors that resist extreme centrifugal forces at high RPM',
        'Liquid helium circulating through the stator windings while driving',
        'Three coupled mechanical superchargers boosting motor airflow',
        'Synthetic diamond gearsets for frictionless torque delivery'
      ],
      exp: 'Because carbon fiber barely expands under heat or centrifugal stress, the microscopic rotor-to-stator air gap stays rock-solid past 20,000 rpm.'
    },
    {
      q: 'What iconic rear doors give Tesla Model X passengers access to the second and third rows?',
      a: [
        'Double-hinged Falcon Wing doors engineered to open even in tight parking spots',
        'Minivan-style power sliding doors with soft-close latches',
        'Rear-hinged "suicide doors" swinging open opposite the front doors',
        'Lamborghini-style scissor doors pivoting straight up from the front hinges'
      ],
      exp: 'Ultrasonic sensors actually sense through the aluminum door skin to adjust the articulated hinge angle to low ceilings and closely parked cars.'
    },
    {
      q: 'What is the main hardware upgrade moving from Tesla\'s Autopilot "HW3" to "HW4" (AI4)?',
      a: [
        'Higher-resolution 5-megapixel cameras paired with a significantly faster inference computer',
        'HW3 used radar, whereas HW4 added a roof-mounted spinning LiDAR turret',
        'HW4 operates exclusively with a live Starlink satellite broadband link',
        'HW3 was built for right-hand traffic while HW4 works only in left-hand traffic'
      ],
      exp: 'HW4\'s sharper 5 MP cameras and upgraded compute allow road signs, lane markings, and distant highway hazards to be resolved much earlier.'
    },
    {
      q: 'What cylindrical cell format did Tesla unveil at Battery Day in 2020?',
      a: [
        '4680 (46 mm diameter, 80 mm height)',
        '18650 (18 mm diameter, 65 mm height)',
        '2170 (21 mm diameter, 70 mm height)',
        '32140 (32 mm diameter, 140 mm height)'
      ],
      exp: 'The 4680\'s "tabless" electrode architecture shortens the electrical path across the entire jelly-roll edge, cutting internal resistance and thermal hotspots.'
    },
    {
      q: 'What happens automatically in a Tesla when you enter a Supercharger as your navigation destination?',
      a: [
        'The car preconditions (warms) the battery to optimal fast-charging temperature en route',
        'The car switches into limp-home eco mode and shuts off cabin heating',
        'The charge port door swings open and flashes brightly to greet the stall',
        'The navigation system reserves a dedicated stall for thirty minutes'
      ],
      exp: 'Arriving at a fast charger with a cold, unconditioned battery can bottleneck initial charging speeds to a sluggish 50 kW or less.'
    },
    {
      q: 'What capabilities does Tesla\'s "Track Mode" unlock on the Model 3 Performance and Model S Plaid?',
      a: [
        'Custom front/rear torque bias, adjustable stability assist for drifting, and aggressive cooling',
        'Automatic braking ahead of every corner using preloaded GPS circuit maps',
        'Permanent power-steering shutdown for raw, unassisted road feedback',
        'Full-throttle autonomous laps around the Nürburgring Nordschleife'
      ],
      exp: 'Track Mode lets drivers dial in 100% rear-wheel bias for drifting or 50:50 for lap times, while aggressively pre-cooling the battery and motors between stints.'
    },
    {
      q: 'Why did Tesla upgrade its infotainment Media Control Unit from "MCU1" to "MCU2" and later "MCU3"?',
      a: [
        'MCU1 suffered premature eMMC flash-memory wear from incessant system log writes',
        'Intel refused to keep supplying processors to automotive manufacturers',
        'MCU1\'s touchscreen was too narrow to display streaming apps like Netflix',
        'MCU2 was legally mandated to decode digital broadcast radio stations'
      ],
      exp: 'MCU1\'s "eMMC-gate" led to a major recall—while modern AMD Ryzen-powered MCU3 units run fluid interfaces and even console-grade 3D games.'
    },
    {
      q: 'How does the Tesla smartphone app function as the primary vehicle key ("Phone Key")?',
      a: [
        'The car unlocks and starts automatically via Bluetooth Low Energy (BLE) as you approach',
        'You must hold a dynamic barcode on your phone screen against the windshield',
        'Driving requires entering a six-digit SMS verification code on the screen',
        'It works only while connected to a high-speed Wi-Fi hotspot'
      ],
      exp: 'Credit-card-sized NFC key cards tapped against the driver-side B-pillar serve as a convenient backup when your phone battery dies.'
    },
    {
      q: 'Which cheeky "Easter egg" inside Tesla\'s Toybox menu is notorious for provoking laughs among passengers?',
      a: [
        'Emissions Testing Mode ("fart mode"), playable on demand or triggered by the turn signal',
        'A voice assistant telling regional jokes in local dialects',
        'A display skin turning the car avatar into a James Bond submarine',
        'A virtual fireplace blowing scented hot air from the dashboard vents'
      ],
      exp: 'You can even assign Emissions Testing Mode to specific seats or link it to the turn signal so every lane change triggers a sound from a chosen speaker.'
    },
    {
      q: 'What is the functional difference between Tesla\'s "EAP" (Enhanced Autopilot) and "FSD" (Full Self-Driving)?',
      a: [
        'EAP adds automated lane changes, Autopark, and Summon; FSD adds traffic-light/stop-sign control and city-street driving',
        'EAP works only on country roads while FSD works strictly on divided highways',
        'FSD is included free with every car while EAP requires a monthly subscription',
        'EAP uses ultrasonic sensors while FSD navigates exclusively with laser scanners'
      ],
      exp: 'In North America, FSD (Supervised) runs an end-to-end neural network (v12+) trained directly from video frames to steering and pedal outputs.'
    },
    {
      q: 'What is the name of Tesla\'s European vehicle and battery manufacturing complex near Berlin in Brandenburg?',
      a: [
        'Gigafactory Berlin-Brandenburg (Grünheide)',
        'Tesla European Manufacturing Plant Leipzig',
        'Gigafactory Bavaria near Ingolstadt',
        'Tesla European Facility Stuttgart'
      ],
      exp: 'Located in Grünheide outside Berlin, Giga Berlin is Tesla\'s sole European car factory, building Model Ys for Europe and neighboring markets.'
    },
    {
      q: 'What does Tesla\'s "Light Show" feature perform?',
      a: [
        'Choreographs exterior lights, mirrors, windows, trunk, and music in a synchronized show',
        'Dynamically masks high beams around oncoming traffic at night',
        'Projects full-color movies onto garage walls using the matrix headlights',
        'Runs an automated bulb check ahead of mandatory safety inspections'
      ],
      exp: 'Using open-source xLights software, enthusiasts can even choreograph custom music-and-light routines and load them via USB drive.'
    },
    {
      q: 'Why did Tesla replace traditional steering-column turn-signal stalks with steering-wheel buttons on the refreshed 2023 Model 3 ("Highland")?',
      a: [
        'Part-count reduction and minimalist consolidation onto steering-wheel buttons and touchscreen',
        'New safety laws banned protruding steering-column stalks in modern cabins',
        'Traditional stalks caused frequent driver knee injuries during crashes',
        'Global suppliers stopped manufacturing mechanical turn-signal stalks'
      ],
      exp: 'Removing the indicator stalk—especially tricky when signaling out of European roundabouts—sparked lively debate among Tesla drivers.'
    },
    {
      q: 'Which unconventional open-top steering wheel did Tesla offer on refreshed Model S and Model X models?',
      a: [
        'The Yoke steering wheel (an airplane-style open-top control yoke)',
        'A center-console fighter-jet joystick',
        'A classic round wooden rim with no center airbag module',
        'Foot-pedal and head-tracking steering with no hand controls'
      ],
      exp: 'The Yoke provides an unobstructed view of the driver display, though without variable steer-by-wire ratio it required awkward hand-over-hand shuffling in tight turns.'
    },
    {
      q: 'What is the fundamental difference between AC (alternating current) charging and DC (direct current) fast charging?',
      a: [
        'With AC, the car\'s onboard charger converts AC to DC; with DC, the station feeds DC straight into the battery',
        'AC charges ten times faster than DC at the same grid current',
        'AC works only with solar electricity while DC runs solely on coal power',
        'DC charging is strictly outlawed for private residential installations'
      ],
      exp: 'That\'s why AC wallboxes are compact and inexpensive (the rectifier sits inside the car), whereas DC fast chargers are huge cabinets packed with power electronics.'
    },
    {
      q: 'Which charging connector is the mandatory European standard for highway DC fast charging?',
      a: [
        'CCS2 (Combined Charging System Type 2)',
        'CHAdeMO (Japanese DC fast-charging standard)',
        'NACS (North American Charging Standard)',
        'Schuko (standard household wall plug)'
      ],
      exp: 'CCS2 combines the standard European Type 2 AC connector on top with two heavy-duty DC power pins directly underneath.'
    },
    {
      q: 'Why does an EV\'s DC fast-charging speed drop off sharply once the battery passes roughly 80% state of charge?',
      a: [
        'Internal resistance rises and lithium ions need more time to intercalate safely without damaging the anode',
        'The utility grid automatically throttles power to protect nearby homes',
        'Charging stations raise per-kWh electricity tariffs above 80% charge',
        'The charge port cools down and loses electrical conductivity'
      ],
      exp: 'Like finding the last empty seats in a crowded theater, incoming lithium ions need slower currents near full charge to avoid concentration polarization and plating.'
    },
    {
      q: 'What does an EV\'s "charging curve" illustrate?',
      a: [
        'Real-world charging power (in kW) plotted across battery state of charge (SoC %)',
        'Hourly electricity price fluctuations on wholesale power exchanges',
        'Physical sagging of heavy charging cables in hot summer weather',
        'Battery voltage drop during sustained full-throttle highway runs'
      ],
      exp: 'An EV peaking at 200 kW that plunges to 80 kW by 50% SoC often takes longer on road trips than one holding a steady 150 kW all the way to 75%.'
    },
    {
      q: 'What frustrating limitation affected older Generation V2 Tesla Superchargers (150 kW)?',
      a: [
        'Power sharing: paired stalls (e.g., 1A and 1B) split a single power cabinet between two cars',
        'Drivers had to insert physical coins into a slot before charging began',
        'Cables were so short that tires had to touch the charging pedestal',
        'Stalls recognized only vehicles painted in white exterior finishes'
      ],
      exp: 'V3 (250 kW) and V4 Superchargers eliminated paired stall splitting, giving each stall dedicated high-power DC output.'
    },
    {
      q: 'What is the technical difference between "Plug & Charge" (ISO 15118) and "Autocharge"?',
      a: [
        'Plug & Charge uses encrypted ISO 15118 digital certificates; Autocharge identifies the car by its MAC address',
        'Plug & Charge uses coins while Autocharge bills by paper direct debit',
        'Autocharge requires scanning QR codes while Plug & Charge relies on Bluetooth',
        'Plug & Charge caps power at 11 kW while Autocharge always unlocks 300 kW'
      ],
      exp: 'Autocharge (used by EnBW and Fastned) is super convenient, but doesn\'t work on cars that randomize their MAC address on every plug-in (such as VW MEB models).'
    },
    {
      q: 'What maximum charging power does a typical private three-phase 400 V / 16 A AC wallbox deliver in Germany?',
      a: [
        'Exactly 11 kW (three-phase 400 V at 16 amps)',
        'Exactly 3.7 kW (single-phase 230 V at 16 amps)',
        'Up to 22 kW (three-phase 400 V at 32 amps)',
        'Around 50 kW (direct current tapped straight from the neighborhood grid)'
      ],
      exp: 'At 11 kW, an empty 60 kWh battery recharges completely overnight in 5 to 6 hours—and in Germany typically requires only grid-operator notification rather than formal approval.'
    },
    {
      q: 'Why are charging cables on modern 350 kW HPC ultra-fast chargers surprisingly slim and flexible despite carrying up to 500 amps?',
      a: [
        'Active liquid cooling inside the cable allows thinner copper conductors at extreme currents',
        'Uncooled thick copper cables are banned purely for aesthetic reasons',
        'Cooling fluid prevents the handle from freezing onto the car in winter',
        'The circulating coolant conducts electricity in parallel with the copper wires'
      ],
      exp: 'Without internal liquid cooling, a 500-amp copper cable would be as thick and heavy as a fire hose and nearly impossible for everyday drivers to bend.'
    },
    {
      q: 'How does a standard AC wallbox communicate the maximum permitted charging current to an EV over the CP (Control Pilot) pin?',
      a: [
        'Via a 1 kHz PWM (pulse-width modulation) duty-cycle signal on the Control Pilot pin',
        'By shifting AC grid frequency between 49 and 51 hertz inside the cable',
        'Through audible analog whistle tones transmitted down the plug',
        'Over an embedded SIM card using encrypted cellular telemetry'
      ],
      exp: 'By dynamically adjusting that PWM duty cycle, rooftop solar-surplus systems can scale EV charging current in real time to match passing clouds.'
    },
    {
      q: 'What does "V2G" (Vehicle-to-Grid) refer to in future power-grid integration of electric cars?',
      a: [
        'Bidirectional EVs feed stored battery power back into the public grid during demand peaks',
        'Vehicles charge only when wind turbines are operating within visual range',
        'Cars draw power wirelessly from inductive coils embedded in highway asphalt',
        'An onboard gasoline generator automatically tops up the EV battery during outages'
      ],
      exp: 'Millions of parked EVs connected via V2G can act as a massive distributed energy storage network, smoothing renewable lulls and peak loads.'
    },
    {
      q: 'What is "V2L" (Vehicle-to-Load), featured on EVs like the Hyundai Ioniq 5 and Kia EV6?',
      a: [
        'The car supplies standard 230 V / 120 V AC household power directly from its main battery',
        'The vehicle can tow-charge other stranded EVs while driving down the road',
        'The battery charges itself through solar panels bonded to the rear trunk lid',
        'The traction battery can be recharged at ordinary e-bike charging lockers'
      ],
      exp: 'With a simple V2L adapter plugged into the charge port, the EV becomes a giant portable power bank for camping gear, coffee makers, or job-site tools.'
    },
    {
      q: 'What does Germany\'s "Schieflastverordnung" (phase-imbalance limit) address during single-phase home EV charging?',
      a: [
        'Limiting uneven electrical load across the three grid phases when charging on a single phase',
        'Correcting uneven tire inflation between the left and right sides of the car',
        'Preventing unbalanced luggage distribution inside the rear trunk',
        'Measuring voltage drop between the charging post and the onboard inverter'
      ],
      exp: 'To keep three-phase neighborhood grids balanced, single-phase EV charging on private German hookups is capped at 20 A (4.6 kW), or typically 3.7 kW at 16 A.'
    },
    {
      q: 'What are "charging losses" when recharging an electric vehicle?',
      a: [
        'Electrical energy lost as heat in cables, power electronics, and battery cooling during charging',
        'Electricity physically leaking out through worn battery-pack gaskets',
        'Kilowatt-hours lost through evaporation of battery coolant fluid',
        'Unused prepaid credit on a charging card that expires at month-end'
      ],
      exp: 'If the meter bills 55 kWh while 50 kWh actually lands in the battery, the extra 5 kWh went into conversion heat, onboard computers, and thermal management.'
    },
    {
      q: 'Why should charging an EV for many hours from an ordinary household wall socket (Schuko at 2.3 kW) be treated only as an emergency backup?',
      a: [
        'Standard household outlets are not designed for continuous hours-long 16-amp full-load draw',
        'Household electricity runs at a different frequency than wallbox power',
        'Home circuit breakers automatically trip after 10 minutes of EV charging',
        'Plugging an EV into a standard wall outlet is prohibited by environmental law'
      ],
      exp: 'Besides fire risk on aging sockets, slow charging incurs high percentage losses (15–25%) because the car\'s control modules stay awake drawing power for 30+ hours.'
    },
    {
      q: 'What happens when a 400-volt EV (such as a Tesla Model Y) plugs into an 800-volt HPC ultra-fast charger?',
      a: [
        'The charger dynamically matches its output voltage to the car\'s 400-volt battery',
        'The car\'s battery explodes from receiving double its rated voltage',
        'The charging session immediately aborts with an incompatibility fault',
        'Current flows backward out of the car into the medium-voltage grid'
      ],
      exp: 'Modern HPC stations operate seamlessly across roughly 200 V to 1,000 V, delivering the exact voltage requested by the vehicle\'s BMS.'
    },
    {
      q: 'What is an "idle fee" (overstay fee) at public EV charging stations?',
      a: [
        'A per-minute charge levied after charging finishes to encourage freeing up the stall',
        'A parking ticket issued to combustion cars blocking an EV charging bay',
        'A surcharge billed if you grip the charging cable with both hands',
        'A refundable deposit withheld the first time you plug in'
      ],
      exp: 'Chargers are refueling bays, not all-day parking spots—idle fees keep finished vehicles moving so waiting drivers can plug in.'
    },
    {
      q: 'What does a battery\'s "C-rate" describe during charging or discharging?',
      a: [
        'The ratio of charging or discharging current to the battery\'s nominal capacity',
        'The percentage of carbon fiber used in the battery enclosure',
        'The vehicle\'s top track speed under full-throttle acceleration',
        'The total number of charge cycles covered under factory warranty'
      ],
      exp: '1C theoretically charges a battery in 1 hour, 2C in 30 minutes, and 3C in 20 minutes—leading modern EVs now peak near 3C to 4C.'
    },
    {
      q: 'How does the 800-volt Porsche Taycan charge at older 400-volt DC fast chargers?',
      a: [
        'An onboard DC/DC booster steps the station\'s 400 V supply up to the battery\'s 800 V',
        'The Taycan mechanically splits its battery pack into two separate 400 V halves',
        'It charges at 400 V stations exclusively through its slow AC inlet',
        'The vehicle refuses to charge at any DC station below 800 volts'
      ],
      exp: 'Other 800 V platforms (like Hyundai/Kia\'s E-GMP) cleverly repurpose the rear motor windings and inverter as a boost converter without adding a separate DC/DC box.'
    },
    {
      q: 'What power range (in kW) does a modern highway HPC (High Power Charger) DC fast charger typically deliver?',
      a: [
        '150 to 350 kW (with newest stations reaching up to 400 kW)',
        'Exactly 11 to 22 kW, matching a home AC wallbox',
        'Around 50 kW, like first-generation triple-standard chargers',
        'Over 1,000 kW, matching electric high-speed rail locomotives'
      ],
      exp: 'At 300 kW, a compatible EV can add 300 to 400 kilometers of highway range in just 15 to 20 minutes.'
    },
    {
      q: 'What is a roaming RFID charging card, and why do many EV drivers carry multiple apps or cards?',
      a: [
        'It authorizes charging across different network operators, though roaming tariffs vary widely',
        'It magnetically stores emergency reserve energy for road trips',
        'It automatically discounts fuel and food at all highway rest stops',
        'It serves as a physical latch key to unlock jammed charging plugs'
      ],
      exp: 'Because each CPO sets different roaming prices, savvy European drivers compare apps like EnBW mobility+, Ionity, Tesla, and EWE Go for the best kWh rate.'
    },
    {
      q: 'What is the role of the "Proximity Pilot" (PP) pin inside a European Type 2 charging cable?',
      a: [
        'A resistor tells the charger and car the cable\'s maximum safe current rating',
        'It measures the exact distance between the car bumper and charging pedestal',
        'It scans the driver\'s fingerprint to authorize billing',
        'It monitors humidity inside the plug to prevent stray currents'
      ],
      exp: 'By reading the PP pin\'s resistance value, the wallbox immediately knows not to push 32 A through a thinner cable rated only for 20 A.'
    },
    {
      q: 'What is the ideal everyday state-of-charge window to maximize the lifespan of NMC/NCA lithium-ion EV batteries?',
      a: [
        'Keeping daily charge between 20% and 80% SoC to minimize chemical stress',
        'Always staying between 95% and 100% for maximum cell voltage',
        'Frequently draining to 0% to prevent battery memory effect',
        'State of charge has zero impact on modern lithium-ion longevity'
      ],
      exp: 'In the middle 20–80% band, mechanical lattice stress inside the cathode and anode stays minimal, keeping battery degradation remarkably slow.'
    },
    {
      q: 'What does "Dynamic Load Management" (DLM) accomplish for multiple wallboxes installed in an apartment parking garage?',
      a: [
        'It dynamically shares the building\'s available grid capacity across all active chargers',
        'It automatically shuts off all wallboxes during rainy weather for safety',
        'It prioritizes the most expensive car models with the highest charge rates',
        'It diverts surplus rooftop solar power primarily into street lamps'
      ],
      exp: 'If ten cars plug in simultaneously at dusk, DLM might allocate 3 kW each—then automatically ramps up power for the remaining cars as the first ones finish.'
    },
    {
      q: 'What major operational advantage do modular silicon-carbide power blocks provide in modern charging hubs like Alpitronic Hyperchargers?',
      a: [
        'If one power module fails, the charger keeps running reliably at reduced power—and freely reallocates blocks between stalls',
        'The pedestal automatically shifts into tandem mode when two cars park together',
        'Drivers can swap faulty power modules by hand mid-session',
        'Modular silicon-carbide stacks generate zero measurable waste heat'
      ],
      exp: 'As Car A tapers down to 40 kW near 80% SoC, the Hypercharger instantly reassigns freed 50 kW power stacks to Car B plugging in at 10%.'
    },
    {
      q: 'What happens if a driver accidentally tries to shift into drive and pull away while still plugged into a DC fast charger?',
      a: [
        'Nothing—an international safety interlock locks out the gear selector so the car cannot move',
        'The charging cable snaps free and energizes the entire parking bay',
        'The charger triggers an emergency blackout across the whole neighborhood',
        'The onboard computer immediately dials the police automatically'
      ],
      exp: 'Standardized EV charging protocols include a mandatory drive-away interlock: shifting into gear while a charging plug is connected is physically blocked.'
    }
  ]);
})();
