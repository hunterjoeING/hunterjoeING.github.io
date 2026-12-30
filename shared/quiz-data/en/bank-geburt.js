// English quiz bank for "geburt" (75 questions: Conscious Pregnancy & Gentle Birth)
(function () {
  const DATA = [
    {
      cat: "mental_entspannung",
      diff: "easy",
      q: "Which central cycle did British obstetrician Grantly Dick-Read describe in the early 20th century as a cause of unnecessarily painful births?",
      a: [
        "The fear-tension-pain syndrome, in which fear causes muscular tension and reduced blood flow",
        "The fatigue-pressure-stress pattern, in which sleep loss blocks hormonal insulin release",
        "The doubt-breathing-trauma model, in which restless breathing causes severe tissue hypoxia",
        "The posture-position-blockade cycle, in which lying incorrectly permanently stiffens pelvic bones"
      ],
      explanation: "Dick-Read realized that fear activates the sympathetic nervous system, constricting uterine vessels and tensing muscles—calm and trust break this cycle.",
      exp: "The fear-tension-pain syndrome, in which fear causes muscular tension and reduced blood flow"
    },
    {
      cat: "mental_entspannung",
      diff: "easy",
      q: "Why do mindful birth-support concepts intentionally use the term 'waves' (or surges) instead of 'labor pains'?",
      a: [
        "Because the traditional German word derives from 'pain', whereas 'wave' accurately describes the rhythmic rise and ebb",
        "To learn esoteric spells for complete mental pain elimination without any medical preparation",
        "Because 'contraction' is reserved exclusively for pathological complications inside clinics",
        "Because 'wave' measurably reduces physical water pressure inside the amniotic sac"
      ],
      explanation: "Words shape mental imagery: Old High German 'Wê' meant pain or lament, whereas 'waves' convey power, rhythm, and movement.",
      exp: "Because the traditional German word derives from 'pain', whereas 'wave' accurately describes the rhythmic rise and ebb"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What is meant by 'calm breathing' (or gentle belly breathing) during pregnancy and between waves?",
      a: [
        "A deep, slow inhale through the nose into the belly, followed by a relaxed exhale twice as long",
        "Rapid, shallow panting in the upper chest to intentionally push maternal heart rate above 100 bpm",
        "Holding the breath for twenty seconds after each inhale to maximize carbon dioxide buildup",
        "Rhythmic forced puffing against closed lips to strengthen pelvic-floor muscles early"
      ],
      explanation: "A long, calm exhale signals safety to the autonomic nervous system, slows the pulse, and engages the soothing parasympathetic response.",
      exp: "A deep, slow inhale through the nose into the belly, followed by a relaxed exhale twice as long"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What core philosophy did Marie F. Mongan establish with her approach to mental childbirth preparation?",
      a: [
        "Birth is a healthy, natural bodily function that can unfold gently and peacefully without fear and tension",
        "Birth strictly requires continuous drug monitoring to rule out unpredictable delivery-room risks",
        "Birth can be forced to finish within minutes through sheer willpower and muscular tension",
        "Birth is only low-pain when the birthing mother remains completely silent throughout"
      ],
      explanation: "Mongan highlighted that the female body is naturally designed to give birth unless inhibited by learned fears.",
      exp: "Birth is a healthy, natural bodily function that can unfold gently and peacefully without fear and tension"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "How does physiological 'birth breathing' differ from classic coached pushing (Valsalva maneuver) as the baby descends?",
      a: [
        "The mother breathes out long and gently downward instead of holding her breath and straining with a tense diaphragm",
        "The mother holds her breath for at least thirty seconds to push intra-abdominal pressure to its maximum",
        "The mother takes quick upward gasps to tense the pelvic floor tightly during crowning",
        "The mother alternates every ten seconds between hyperventilation and full breath-holding"
      ],
      explanation: "Gentle downward breathing keeps the pelvic floor soft, stabilizes the baby's oxygen supply, and significantly lowers the risk of perineal tearing.",
      exp: "The mother breathes out long and gently downward instead of holding her breath and straining with a tense diaphragm"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What measurable physiological effect do positive birth affirmations and empowering statements have on a birthing person's brain?",
      a: [
        "They lower activity in the amygdala's fear center and dampen the release of inhibiting stress hormones",
        "They raise blood cortisol levels to speed up mechanical widening of the pelvic bones",
        "They permanently switch off all pain perception in the spinal cord by blocking nerve pathways",
        "They stimulate the thyroid to produce more thyroxine for a sudden rise in body temperature"
      ],
      explanation: "Repeated calming phrases ('My body opens with trust') interrupt negative thought loops and encourage the release of relaxation hormones.",
      exp: "They lower activity in the amygdala's fear center and dampen the release of inhibiting stress hormones"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "Which familiar image is often used in mental visualization during the first stage of labor to support cervical opening?",
      a: [
        "A flower bud or rose gently opening petal by petal without any force",
        "A taut balloon suddenly bursting under mounting uterine pressure",
        "A hard nutshell cracking open under repeated outside blows",
        "A stretched rubber band snapping open to overcome tissue resistance"
      ],
      explanation: "Because the brain translates vivid imagery into real muscular relaxation, picturing a blooming flower helps cervical tissue soften and yield.",
      exp: "A flower bud or rose gently opening petal by petal without any force"
    },
    {
      cat: "mental_entspannung",
      diff: "pro",
      q: "In relaxation training, what is an 'olfactory or tactile relaxation anchor' for the birth room?",
      a: [
        "A cue like a scent or touch conditioned to calm during pregnancy that rapidly triggers relaxation",
        "The sudden unstoppable onset of pushing exactly sixty seconds after membranes rupture",
        "A special medical disinfectant whose sharp scent erases pain memory in the brainstem",
        "A fixed metal handle on the delivery-room wall gripped with both hands during strong waves"
      ],
      explanation: "When a scent such as lavender is paired with daily relaxation, smelling it during labor instantly recalls familiar safety via the limbic system.",
      exp: "A cue like a scent or touch conditioned to calm during pregnancy that rapidly triggers relaxation"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What key task belongs to a partner or birth companion under the 'gatekeeper' principle?",
      a: [
        "Protecting the undisturbed atmosphere, keeping outside rush away, and quietly handling logistical questions with staff",
        "Independently performing vaginal exams and deciding on pain medication",
        "Shouting minute-by-minute breathing commands to drive the mother to peak performance",
        "Documenting the entire birth on a digital board and performing primary cord clamping"
      ],
      explanation: "The birthing mother should stay inside her intuitive birth bubble—the companion shields her from distracting questions and commotion.",
      exp: "Protecting the undisturbed atmosphere, keeping outside rush away, and quietly handling logistical questions with staff"
    },
    {
      cat: "mental_entspannung",
      diff: "pro",
      q: "Which brain-wave frequencies typically dominate in a birthing person experiencing deep hypnotic trance or relaxation?",
      a: [
        "Alpha and theta waves, associated with meditative absorption, heightened suggestibility, and pain dampening",
        "High beta and gamma waves indicating frantic problem-solving, alertness, and emergency readiness",
        "Pure flatline delta waves seen only in deepest dreamless coma or general anesthesia",
        "Monotonous microwave pulses artificially induced by spinal neurostimulation"
      ],
      explanation: "In the alpha and theta states (4 to 12 Hz), analytical thinking recedes, the body responds strongly to calming cues, and endorphins flow richly.",
      exp: "Alpha and theta waves, associated with meditative absorption, heightened suggestibility, and pain dampening"
    },
    {
      cat: "mental_entspannung",
      diff: "pro",
      q: "What fascinating anatomical link lies behind the classic midwifery saying 'loose jaw, loose pelvis'?",
      a: [
        "Jaw and mouth muscles are closely linked to the pelvic floor via myofascial pathways and the autonomic nervous system",
        "Clenching the lower jaw presses mechanically on the carotid artery and halts contractions",
        "Teeth connect via direct nerves to stretch receptors in the uterine ligaments",
        "An open mouth instantly quadruples oxygen concentration inside the lungs"
      ],
      explanation: "Clenching the teeth involuntarily tightens the sphincter and pelvic area too—a soft mouth, toning, or sighing helps open the space below.",
      exp: "Jaw and mouth muscles are closely linked to the pelvic floor via myofascial pathways and the autonomic nervous system"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What effect does 'light-touch massage' (feather stroking) performed by a birth partner have?",
      a: [
        "Ultra-gentle stroking over back or arms stimulates C-tactile nerve fibers and releases endorphins and oxytocin",
        "Deep kneading forces stiff fascia open and mechanically pushes the cervix wider",
        "Brisk rubbing with rough linen creates friction heat to stop lower-back pain immediately",
        "Rhythmic pressure on lumbar vertebrae completely numbs the sciatic nerve"
      ],
      explanation: "Feather-light touch without pressure engages specialized sensory nerves that trigger relaxation straight in the brain's reward center.",
      exp: "Ultra-gentle stroking over back or arms stimulates C-tactile nerve fibers and releases endorphins and oxytocin"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "Why can free, low-pitched vocal toning on vowels like 'aaaah' or 'ooooh' during a wave noticeably ease labor?",
      a: [
        "Low toning opens the glottis, relaxes diaphragm and pelvic floor, and naturally lengthens the exhale",
        "Low sound waves vibrate amniotic fluid and soften the baby's skull bones",
        "Toning drops blood pressure in the head so the placenta filters extra nutrients",
        "Loud vowel articulation instantly blocks calcium metabolism in uterine muscles"
      ],
      explanation: "High-pitched screaming tightens throat and pelvis; low, earthy toning relaxes breathing muscles and helps ride each wave.",
      exp: "Low toning opens the glottis, relaxes diaphragm and pelvic floor, and naturally lengthens the exhale"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "From a conscious birth-preparation perspective, what is the primary purpose of writing a 'birth plan' (birth wishes sheet) ahead of time?",
      a: [
        "A thoughtful reflection of personal values and a communication tool sharing priorities clearly with the care team",
        "Shortening the cervix to two millimeters while keeping it rigidly closed until late pushing",
        "A rigid minute-by-minute schedule dictating the exact timing of every stage of labor",
        "A mandatory bureaucratic form without which hospitals must legally refuse admission"
      ],
      explanation: "A birth plan is not a rigid timetable but a dialogue tool—clarifying wishes (lighting, cord clamping, bonding) for an undisturbed birth.",
      exp: "A thoughtful reflection of personal values and a communication tool sharing priorities clearly with the care team"
    },
    {
      cat: "mental_entspannung",
      diff: "pro",
      q: "At which neurobiological level does mindfulness-based mental birth preparation modulate human pain perception?",
      a: [
        "At the level of the thalamus and limbic system, decoupling emotional appraisal from the physical sensory signal",
        "Via a sudden drastic drop in core body temperature with acute shivering and unconsciousness",
        "At the myelin sheaths by permanently halving motor nerve conduction speed",
        "In the cerebral cortex by shutting down the Broca speech area during every contraction"
      ],
      explanation: "Pain equals signal plus appraisal: reframing each wave as powerful, productive work rather than threat dramatically lowers suffering.",
      exp: "At the level of the thalamus and limbic system, decoupling emotional appraisal from the physical sensory signal"
    },
    {
      cat: "mental_entspannung",
      diff: "mid",
      q: "What calming role does shaping the birth environment (dim lighting, personal music, familiar pillows) play?",
      a: [
        "It signals safety to the primitive brain, filters stimuli, and keeps the analytical neocortex from interfering",
        "It lowers bacterial counts by avoiding ultraviolet rays from standard ceiling lights",
        "It prevents the newborn from hearing any sounds afterward so it sleeps immediately",
        "It guarantees higher humidity, lowering the risk of premature membrane rupture"
      ],
      explanation: "Mammals instinctively give birth in dim, private spaces—harsh lighting and being watched activate the neocortex and slow labor's natural flow.",
      exp: "It signals safety to the primitive brain, filters stimuli, and keeps the analytical neocortex from interfering"
    },
    {
      cat: "mental_entspannung",
      diff: "pro",
      q: "What describes the 'birth trance' state many women experience during an undisturbed, low-intervention birth?",
      a: [
        "An intuitive state of deep inward focus where time dissolves and the body takes over automatically",
        "A dangerous circulatory depression with low oxygen requiring immediate wake-up medication",
        "An induced amnesia leaving the mother with zero memory of the baby afterward",
        "A motor paralysis blocking voluntary arm and leg movement for several days"
      ],
      explanation: "Women often describe losing all track of time and space and letting their bodies lead—a sign the autonomic nervous system is working seamlessly.",
      exp: "An intuitive state of deep inward focus where time dissolves and the body takes over automatically"
    },
    {
      cat: "hormone_physiologie",
      diff: "easy",
      q: "Which endogenous hormone is the primary physiological pacemaker for rhythmic uterine contractions?",
      a: [
        "Oxytocin, also known as the bonding or cuddle hormone released through touch, closeness, and love",
        "Cortisol, the primary alarm hormone driving rapid breakdown of muscle glycogen under stress",
        "Adrenaline, which spikes heart rate and blood pressure for fight-or-flight reactions",
        "Insulin, which lowers blood sugar by moving glucose into liver and fat cells"
      ],
      explanation: "Oxytocin drives waves and later milk let-down; made in the hypothalamus, it is released in pulses with trust, warmth, and affection.",
      exp: "Oxytocin, also known as the bonding or cuddle hormone released through touch, closeness, and love"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "What typically happens to labor progress if the birthing woman is suddenly exposed to cold, rush, or fear?",
      a: [
        "Adrenaline is released, inhibiting oxytocin and causing waves to weaken or stop altogether",
        "The cervix reflexively dilates several centimeters to finish birth immediately in danger",
        "The placenta detaches prematurely from the uterine wall to shield the baby from stress",
        "The kidneys halt urine production and redirect all body fluids into the amniotic sac"
      ],
      explanation: "Evolutionarily lifesaving: if danger looms, adrenaline pauses labor so the mother can flee and give birth in a safer place.",
      exp: "Adrenaline is released, inhibiting oxytocin and causing waves to weaken or stop altogether"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "Which natural body chemicals act as built-in painkillers during a low-intervention birth and create a sense of detachment?",
      a: [
        "Endorphins, whose pain-relieving potency can far surpass that of morphine",
        "Prostaglandins, which primarily spark tissue inflammation and dissolve blood clots",
        "Histamines, which trigger allergic reactions and boost stomach acid production",
        "Thyroid hormones, which regulate cellular basal metabolism and fat burning"
      ],
      explanation: "As wave intensity rises, the body releases more endorphins—an innate analgesic bringing calm focus and stamina.",
      exp: "Endorphins, whose pain-relieving potency can far surpass that of morphine"
    },
    {
      cat: "hormone_physiologie",
      diff: "pro",
      q: "What synergistic role does the sleep and darkness hormone melatonin play during the natural onset of labor?",
      a: [
        "Melatonin amplifies oxytocin's effect, explaining why natural labor especially often begins at night",
        "Melatonin breaks down relaxin completely, stiffening all maternal pelvic joints instantly",
        "Melatonin blocks cervical ripening and prevents spontaneous water breaking in daylight",
        "Melatonin stimulates fetal kidneys and doubles amniotic fluid volume within minutes"
      ],
      explanation: "Uterine cells carry melatonin receptors: paired with oxytocin, melatonin creates a potent labor-promoting synergy—dim lighting is pure birth biology.",
      exp: "Melatonin amplifies oxytocin's effect, explaining why natural labor especially often begins at night"
    },
    {
      cat: "hormone_physiologie",
      diff: "pro",
      q: "Which two functionally opposing muscle layers make up the uterus, and how do they cooperate during relaxation?",
      a: [
        "Longitudinal fibers actively pull upward to open the cervix while circular fibers below softly yield",
        "Circular fibers spasm shut while longitudinal fibers push limply against the pelvis",
        "Striated skeletal muscles fight the diaphragm while smooth muscles restrict blood flow",
        "Circular fascia bands stiffen the tissue while vertical tendons block the baby's rotation"
      ],
      explanation: "Fear makes circular fibers below tighten against longitudinal fibers above; relaxation lets upper muscles draw the cervix open effortlessly.",
      exp: "Longitudinal fibers actively pull upward to open the cervix while circular fibers below softly yield"
    },
    {
      cat: "hormone_physiologie",
      diff: "easy",
      q: "What measurable mechanical advantage do upright birthing positions (squatting, standing, hands-and-knees) offer over lying flat?",
      a: [
        "The pelvic outlet can widen by up to 20 to 30 percent, and gravity helps the baby descend",
        "Brain blood pressure drops to a minimum, temporarily numbing pain receptors body-wide",
        "The baby's weight rests entirely on abdominal muscles so the uterus needs no contractions",
        "Body weight compresses the umbilical cord to intentionally halve fetal heart rate"
      ],
      explanation: "Sitting or kneeling lets the sacrum move freely backward, whereas lying flat lets mattress pressure narrow the bony pelvic outlet.",
      exp: "The pelvic outlet can widen by up to 20 to 30 percent, and gravity helps the baby descend"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "Which hormone deliberately softens ligaments, cartilage, and joints of the maternal pelvis during pregnancy?",
      a: [
        "Relaxin, which markedly increases flexibility in the pubic symphysis and sacroiliac joints",
        "Frequent position changes double maternal heart rate and elevate fetal circulatory risk",
        "Prolactin, responsible for calcifying fetal skull bones against compression",
        "Testosterone, which suppresses uterine muscle growth and reduces abdominal skin elasticity"
      ],
      explanation: "Relaxin makes the rigid pelvis supple—allowing pubic and sacral bones to adapt flexibly around the baby's head during birth.",
      exp: "Relaxin, which markedly increases flexibility in the pubic symphysis and sacroiliac joints"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "What characterizes the 'latent phase' (early labor) physiologically at the start of birth?",
      a: [
        "The cervix shortens and softens while irregular waves gently tune the body in",
        "The cervix suddenly opens completely from zero to ten centimeters within ten minutes",
        "The placenta detaches and the baby requires an emergency C-section within seconds",
        "The amniotic sac must burst with a loud pop before the very first contraction begins"
      ],
      explanation: "The latent phase may last hours or days: here the body quietly performs the tremendous groundwork of softening and effacing.",
      exp: "The cervix shortens and softens while irregular waves gently tune the body in"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "How is the 'active first stage' (Eröffnungsphase) of labor medically defined?",
      a: [
        "From the onset of regular effective waves until full cervical dilation of ten centimeters",
        "Blocking the fetal head's descent to artificially slow the entire birth process",
        "From the first Braxton Hicks practice waves around week 20 until water breaks",
        "The period between the baby's birth and complete delivery of the placenta and membranes"
      ],
      explanation: "During this stage the cervix dilates centimeter by centimeter until the path is clear for the baby's descent.",
      exp: "From the onset of regular effective waves until full cervical dilation of ten centimeters"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "Why is the 'transition phase' just before full dilation considered emotionally especially intense?",
      a: [
        "A surge of hormones makes many women doubt themselves and hit their limits—a sure sign birth is near",
        "Pain receptors suddenly shut off completely, leaving the mother deeply indifferent",
        "Maternal heart rate instantly doubles while contractions pause entirely for hours",
        "The autonomic nervous system freezes the mother in rigidity with zero ability to speak"
      ],
      explanation: "Phrases like 'I can't do this anymore!' or 'I want to go home!' tell experienced companions that labor is rounding the final turn.",
      exp: "A surge of hormones makes many women doubt themselves and hit their limits—a sure sign birth is near"
    },
    {
      cat: "hormone_physiologie",
      diff: "pro",
      q: "What did renowned French obstetrician Michel Odent describe with the 'fetal ejection reflex'?",
      a: [
        "An involuntary, powerful pushing reflex near the end of birth occurring without coached straining",
        "Pelvic circling that stiffens the sacroiliac joints and blocks head engagement",
        "A fetal reflex in which the baby kicks off the uterine wall with both feet",
        "A sudden relaxation of all abdominal muscles from dropping uterine oxytocin tone"
      ],
      explanation: "When a woman feels completely undisturbed and safe, an archaic reflex often moves the baby out almost by itself—coached pushing is frequently unnecessary.",
      exp: "An involuntary, powerful pushing reflex near the end of birth occurring without coached straining"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "Which key event triggers the 'placental stage' (third stage of labor) right after the baby is born?",
      a: [
        "A fresh maternal oxytocin surge boosted by first skin-to-skin and eye contact with the newborn",
        "Forcefully holding breath from the very first mild wave to numb pain mentally",
        "A sharp 2°C drop in maternal body temperature to speed up wound healing",
        "The midwife pulling on the umbilical cord with maximum force within sixty seconds"
      ],
      explanation: "Once the baby rests on the chest, oxytocin surges—contracting the uterus to detach the placenta safely with minimal bleeding.",
      exp: "A fresh maternal oxytocin surge boosted by first skin-to-skin and eye contact with the newborn"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "What is meant by the 'nesting instinct' in the final weeks before delivery?",
      a: [
        "A biologically driven burst of energy leading expectant mothers to clean, organize, and prepare the home",
        "A treatable compulsion triggered by extreme calcium deficiency in the maternal brain",
        "The unborn baby's urgent desire to correct maternal sleep posture through forceful kicks",
        "A temporary sleep paralysis forcing pregnant women to remain in bed for days"
      ],
      explanation: "Guided by estrogen and prolactin: like birds before hatching, expectant mothers instinctively prepare a safe, clean space for the newborn.",
      exp: "A biologically driven burst of energy leading expectant mothers to clean, organize, and prepare the home"
    },
    {
      cat: "hormone_physiologie",
      diff: "mid",
      q: "Why are pregnant women in the third trimester and during labor advised against lying flat on their backs (vena cava syndrome)?",
      a: [
        "The heavy uterus presses on the inferior vena cava and can impede blood return to heart and baby",
        "Water temperature cools the fetal body drastically and inhibits lung reflexes",
        "Amniotic fluid pools in the upper uterus and blocks alveolar maturation",
        "Abdominal muscles stretch so far when lying down that natural recovery becomes impossible"
      ],
      explanation: "Dizziness, nausea, and racing pulse while flat are classic signs: upright or side-lying positions keep circulation and oxygen supply steady.",
      exp: "The heavy uterus presses on the inferior vena cava and can impede blood return to heart and baby"
    },
    {
      cat: "hormone_physiologie",
      diff: "pro",
      q: "What astonishing biological property does amniotic fluid possess regarding circulation and renewal?",
      a: [
        "It is continuously filtered and completely renewed every few hours via fetal swallowing and excretion",
        "It is a sterile, static liquid formed once in the first trimester and never changed",
        "It evaporates entirely through maternal skin in the final weeks, leaving a vacuum",
        "It consists 80% of maternal bone marrow serving as mechanical shock absorption"
      ],
      explanation: "The baby swallows and excretes amniotic fluid daily while membranes and placenta rapidly regenerate it in constant exchange.",
      exp: "It is continuously filtered and completely renewed every few hours via fetal swallowing and excretion"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "What legal rule applies in Germany regarding midwifery attendance during a normal pregnancy and birth?",
      a: [
        "Midwives are autonomous physiology specialists; by law, a midwife must attend every birth (even in hospitals)",
        "Midwives may attend births only with prior individual written approval from the city health office",
        "Midwives are legally obliged to document every prenatal visit with at least two ultrasounds",
        "Midwifery care is strictly private and never reimbursed by statutory health insurance"
      ],
      explanation: "Germany's mandatory midwife-attendance rule (§ 4 HebG) ensures no birth takes place without a qualified midwife—physicians aren't strictly required for normal births.",
      exp: "Midwives are autonomous physiology specialists; by law, a midwife must attend every birth (even in hospitals)"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "What is the primary difference between the role of a midwife and that of a doula (birth companion)?",
      a: [
        "The midwife bears medical responsibility, while the doula provides continuous emotional, mental, and practical support",
        "The doula performs operative deliveries like vacuum extractions while the midwife handles anesthesia",
        "The midwife may attend only home births while the doula works exclusively in university hospitals",
        "The doula prescribes pharmaceuticals while the midwife may offer only homeopathy"
      ],
      explanation: "A doula never replaces a midwife: she stays continuously by the mother's side, offering massage, encouragement, and unbroken 1-to-1 presence.",
      exp: "The midwife bears medical responsibility, while the doula provides continuous emotional, mental, and practical support"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "What is the goal of birth-preparation acupuncture (e.g., Mannheim scheme) starting around weeks 36 or 37?",
      a: [
        "Softening cervical tissue and statistically shortening the first stage of labor in first-time mothers",
        "Fixing the birth date to an exact calendar day and preventing labor before week 40",
        "Creating instant numbness in the lower abdomen for a completely sensation-free birth",
        "Boosting fetal length growth and doubling nutrient transfer across the placenta"
      ],
      explanation: "Studies at Mannheim University Women's Hospital found weekly leg and foot points support cervical ripening and measurably shorten dilation time.",
      exp: "Softening cervical tissue and statistically shortening the first stage of labor in first-time mothers"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "pro",
      q: "What is the traditional practice of 'moxibustion' used for a breech baby around weeks 33 to 36?",
      a: [
        "Gently warming acupuncture point Bladder 67 on the little toe with a glowing mugwort stick to stimulate movement",
        "A surgical external version through the abdominal wall under general anesthesia in an operating room",
        "A special hot bath with sea salt and peppermint oil to relax deep uterine ligaments",
        "Shining ultraviolet laser light on the belly to sharpen fetal gravity orientation"
      ],
      explanation: "Mild warmth at the outer corner of the little toenail encourages fetal kicks and may motivate the baby to turn head-down.",
      exp: "Gently warming acupuncture point Bladder 67 on the little toe with a glowing mugwort stick to stimulate movement"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "From which midwifery tradition does the Rebozo technique—using a long woven shawl to relax the pelvis—originate?",
      a: [
        "Traditional Mexican and Central American midwifery, where shawls have supported women for centuries",
        "19th-century Scandinavian folk medicine for treating postpartum hypothermia",
        "Ancient Greek Hippocratic temple medicine for resetting dislocated thigh bones",
        "Hawaiian Lomi-Lomi rituals for ceremonial washing along the seashore"
      ],
      explanation: "Using the Rebozo shawl, the midwife gently rocks the mother's pelvis—releasing deep tension and helping the baby settle into an optimal position.",
      exp: "Traditional Mexican and Central American midwifery, where shawls have supported women for centuries"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "Around which week of pregnancy is regular perineal massage with natural plant oil typically recommended?",
      a: [
        "Around week 34, to gradually improve elasticity and blood flow in the perineal tissue",
        "As early as week 6, to mechanically anchor the placenta in the lower uterus",
        "Only on the estimated due date to manually trigger spontaneous membrane rupture",
        "Exclusively postpartum to speed up swelling reduction at the vaginal opening"
      ],
      explanation: "Massaging for a few minutes 3–4 times a week with almond or wheat-germ oil boosts suppleness and reduces tearing or episiotomy risk.",
      exp: "Around week 34, to gradually improve elasticity and blood flow in the perineal tissue"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "Besides strengthening poses, what is the biggest functional focus of prenatal yoga?",
      a: [
        "Consciously sensing and actively releasing the pelvic floor alongside deep, trusting breathing",
        "Extreme backbends and intense crunches to prevent skin stretch marks",
        "Sweaty interval training above 180 bpm for maximum cardiovascular endurance",
        "Holding headstands for hours to take uterine weight off the pelvic opening"
      ],
      explanation: "In daily life many women only practice tightening—yet during birth, knowing how to soften and fully let go of the pelvic floor is crucial.",
      exp: "Consciously sensing and actively releasing the pelvic floor alongside deep, trusting breathing"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "What traditional effect is attributed to drinking raspberry leaf tea during the final four to six weeks of pregnancy?",
      a: [
        "Loosening pelvic muscles and the cervix while encouraging circulation in the pelvis",
        "Blocking fetal kidney function and thickening amniotic fluid before water breaks",
        "Spiking blood hemoglobin levels overnight to replace iron-rich foods completely",
        "Disinfecting amniotic fluid from within against premature bacterial infection"
      ],
      explanation: "A midwifery classic, raspberry leaf tea is traditionally used to tone and promote blood flow to the smooth pelvic musculature.",
      exp: "Loosening pelvic muscles and the cervix while encouraging circulation in the pelvis"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "How is a traditional hay-flower steam bath used from around week 38, and what is its intended effect?",
      a: [
        "Sitting over a bowl of hot hay-flower infusion so moist warmth relaxes the perineal tissue",
        "Inhaling aromatic steam through a face mask to calm the bronchi and nervous system",
        "Inhaling hay-flower broth to double lung capacity for delivery-room breathing",
        "Boiling hay flowers into a thick paste spread on the back to stop contractions"
      ],
      explanation: "Rising moist warmth boosts blood flow and softens pelvic-floor muscles; many women find it deeply soothing near term.",
      exp: "Sitting over a bowl of hot hay-flower infusion so moist warmth relaxes the perineal tissue"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "pro",
      q: "On which physiological hypothesis is Prof. Dr. Frank Louwen's late-pregnancy nutrition concept (final six weeks) based?",
      a: [
        "Cutting simple carbs lowers insulin spikes so endogenous oxytocin can bind unhindered to receptors",
        "A raw-food-only diet reduces fetal skull bone density for easier passage",
        "High sugar intake thickens amniotic fluid, causing cramped false contractions",
        "Avoiding animal fats stimulates progesterone to permanently prolong gestation"
      ],
      explanation: "Insulin and prostaglandins share similar receptor dynamics: high insulin spikes may compete with birth-hormone receptors and intensify discomfort.",
      exp: "Cutting simple carbs lowers insulin spikes so endogenous oxytocin can bind unhindered to receptors"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "Which essential oil is a time-tested companion in obstetric aromatherapy for calm, relaxation, and comfort?",
      a: [
        "True lavender oil (Lavandula angustifolia), shown to calm the central nervous system",
        "Sharp peppermint oil (Mentha piperita) to stimulate skin glands with intense cold",
        "Pure tea tree oil sprayed undiluted throughout the room for sterilization",
        "Intense clove oil to chemically numb pain transmission in the sciatic nerve"
      ],
      explanation: "Lavender scent measurably reduces anxiety and tension—whether in a diffuser, massage oil blend, or on a cloth near the pillow.",
      exp: "True lavender oil (Lavandula angustifolia), shown to calm the central nervous system"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "pro",
      q: "Why should clary sage essential oil only be used close to the estimated due date during pregnancy?",
      a: [
        "Because it contains estrogen-like compounds and can strongly stimulate contractions and the uterus",
        "Because it blocks gut iron absorption and causes severe anemia within days",
        "Because its strong aroma triggers sudden rapid heartbeat and hyperactivity in the fetus",
        "Because it permanently reduces blood clotting and causes unstoppable bleeding"
      ],
      explanation: "Clary sage is a potent labor oil: used too early it may trigger premature contractions, whereas at term it relaxes and supports waves.",
      exp: "Because it contains estrogen-like compounds and can strongly stimulate contractions and the uterus"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "easy",
      q: "How can absorption of plant-based iron from foods like oats, nuts, or millet be boosted most effectively?",
      a: [
        "By pairing them with vitamin C–rich foods such as orange juice, berries, or bell peppers",
        "By drinking plenty of black tea, filter coffee, or calcium-rich milk with main meals",
        "By consuming large quantities of pasteurized cow's milk to speed gastric emptying",
        "By boiling grains for hours in open aluminum pots to release metal ions"
      ],
      explanation: "Vitamin C converts plant ferric iron into the easily absorbed ferrous form; coffee and black tea inhibit absorption.",
      exp: "By pairing them with vitamin C–rich foods such as orange juice, berries, or bell peppers"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "What is the purpose of the optional Group B Streptococcus (GBS) screening swab between weeks 35 and 37?",
      a: [
        "Checking vaginal colonization so newborns can be protected from infection with antibiotics during labor if needed",
        "Measuring exact amniotic fluid composition to diagnose fetal kidney failure early",
        "Verifying whether the mother carries sufficient antibodies against chickenpox and rubella",
        "Measuring uterine-lining pH to predict the exact hour labor begins"
      ],
      explanation: "GBS is harmless in healthy women but can rarely trigger pneumonia in newborns during passage—targeted protection during labor prevents it.",
      exp: "Checking vaginal colonization so newborns can be protected from infection with antibiotics during labor if needed"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "pro",
      q: "What does the official clinical guideline say about routine continuous electronic fetal monitoring (CTG) in low-risk pregnancies?",
      a: [
        "In healthy low-risk women it offers no survival benefit while raising the rate of operative interventions",
        "Acupuncture should trigger labor early at week 30 to reliably prevent post-term pregnancy",
        "CTG should only ever be performed standing because heart tones cannot be detected lying down",
        "CTG ultrasound waves measurably strengthen fetal bone formation in the third trimester"
      ],
      explanation: "International guidelines recommend intermittent auscultation (Doppler or stethoscope) in normal labor to preserve mobility and calm.",
      exp: "In healthy low-risk women it offers no survival benefit while raising the rate of operative interventions"
    },
    {
      cat: "begleitung_vorsorge",
      diff: "mid",
      q: "Which holistic measure best helps many pregnant women deal with typical leg swelling (edema)?",
      a: [
        "Drinking enough water, keeping normal salt intake, elevating the legs, and cool water walking (Kneipp)",
        "A strict dehydrating cleanse cutting out table salt and sharply limiting fluids",
        "Taking strong chemical diuretic tablets for rapid tissue drainage",
        "Standing motionless for long stretches in hot saunas to sweat water out"
      ],
      explanation: "Outdated advice to cut salt and water is unsafe—the body needs adequate salt and hydration to keep placental blood volume stable.",
      exp: "Drinking enough water, keeping normal salt intake, elevating the legs, and cool water walking (Kneipp)"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "What primarily defines a midwife-led delivery unit (Hebammenkreißsaal) inside a maternity hospital?",
      a: [
        "Healthy women are cared for autonomously by midwives without medical intervention, with doctors on standby",
        "Birth is conducted entirely by medical students as a teaching project with no certified midwife present",
        "No pain relief, warm baths, or upright positions are allowed under any circumstances",
        "The mother must leave the hospital within sixty minutes after birth with no checkup"
      ],
      explanation: "The best of both worlds: self-determined 1-to-1 midwifery care in a cozy setting with a surgical team ready inside the same building.",
      exp: "Healthy women are cared for autonomously by midwives without medical intervention, with doctors on standby"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "What is a birth center (Geburtshaus), and what condition is typically required to give birth there?",
      a: [
        "An out-of-hospital, midwife-run facility for women with uncomplicated, physiological pregnancies",
        "A physician-led university specialty clinic for high-risk pregnancies with full ICU equipment",
        "A pure hotel without medical staff where births are attended solely by relatives",
        "A dedicated triplet and high-risk hospital with a Level 1 perinatal center"
      ],
      explanation: "Birth centers focus on personal continuity with a trusted midwife—if complications arise, transfer to a hospital proceeds calmly.",
      exp: "An out-of-hospital, midwife-run facility for women with uncomplicated, physiological pregnancies"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "What do studies (such as Germany's QUAG statistics) show regarding the safety of planned out-of-hospital births for healthy women?",
      a: [
        "With comparable safety for babies, they show significantly fewer interventions like episiotomies or C-sections",
        "Over fifty percent of registered cases become life-threatening emergencies due to missing oxygen tanks",
        "They triple maternal infection rates compared with university hospitals",
        "They show zero statistical difference in medical interventions versus standard delivery rooms"
      ],
      explanation: "Data from the Society for Quality in Out-of-Hospital Obstetrics show home and birth-center births are very safe with thorough prenatal screening and experienced midwives.",
      exp: "With comparable safety for babies, they show significantly fewer interventions like episiotomies or C-sections"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "Which comforting physiological benefits does spending time in a warm birthing tub (water birth) offer?",
      a: [
        "Buoyancy eases muscles and joints, warm water relieves pain, and perineal tissue softens",
        "Water deliberately chills maternal body temperature to 30°C to slow circulation",
        "Water pressure immobilizes the unborn baby in utero to halt movements",
        "Water triggers instant chemical clotting of all fluids to prevent blood loss"
      ],
      explanation: "Often dubbed 'nature's epidural', warm water makes mothers feel lighter, move effortlessly, and stretch more gently.",
      exp: "Buoyancy eases muscles and joints, warm water relieves pain, and perineal tissue softens"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "pro",
      q: "Why does a healthy newborn not inhale water during a water birth before being lifted to the surface?",
      a: [
        "Due to the innate diving reflex—the first breath is triggered only by cooler air touching the face",
        "Because newborn lungs are glued shut until unfolded by an external electrical impulse",
        "Because babies filter oxygen from water through gill-like neck folds during birth",
        "Because the epiglottis remains fused with bone to the tongue until day six"
      ],
      explanation: "While submerged with a pulsing cord, the baby receives oxygen just as in the womb—cool air hitting nose and mouth sparks the first breath.",
      exp: "Due to the innate diving reflex—the first breath is triggered only by cooler air touching the face"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "What is meant by 'optimal (delayed) cord clamping'?",
      a: [
        "Waiting to clamp and cut until the umbilical cord is limp and white and no longer pulsing blood to the baby",
        "Cutting the cord within the first five seconds to prevent toxins from flowing back to the placenta",
        "Cooling the cord with ice to artificially lower the newborn's heart rate to thirty beats",
        "Spinning all cord blood in a centrifuge before injecting it back on day two"
      ],
      explanation: "Up to a third of a baby's blood volume still sits in the placenta at birth—waiting secures vital red blood cells and iron.",
      exp: "Waiting to clamp and cut until the umbilical cord is limp and white and no longer pulsing blood to the baby"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "What does the term 'Golden Hour' right after delivery describe?",
      a: [
        "The first undisturbed hour of skin-to-skin contact and quiet bonding between parents and newborn",
        "The exact sixty minutes during which the newborn must be bathed, weighed, and dressed",
        "A medical window requiring the mother to lie flat under bright heat lamps",
        "The first hour after placental birth during which the mother receives general anesthesia"
      ],
      explanation: "Weighing and measuring can wait: uninterrupted skin-to-skin contact in hour one nurtures trust and stabilizes the baby's breathing and warmth.",
      exp: "The first undisturbed hour of skin-to-skin contact and quiet bonding between parents and newborn"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "Which vital bodily functions does direct skin-to-skin contact ('kangaroo care') measurably stabilize in a newborn?",
      a: [
        "Body temperature, heart rate, breathing rate, and blood sugar stabilize significantly faster",
        "Visual acuity permanently matches adult sharpness and color vision within minutes",
        "Skull plates harden instantly to completely prevent bump injuries",
        "The newborn loses all desire for breast milk and can immediately digest solid food"
      ],
      explanation: "A mother's chest works like a smart thermostat: if the baby cools, maternal skin temperature rises measurably to warm the infant.",
      exp: "Body temperature, heart rate, breathing rate, and blood sugar stabilize significantly faster"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "What is the fascinating innate newborn reflex known as the 'breast crawl'?",
      a: [
        "The newborn pushes upward across the mother's belly with instinctive leg kicks to reach the nipple on its own",
        "The baby grips the father's clothes with both hands to practice balancing upright",
        "The infant makes rhythmic whistling sounds to hormonally trigger milk glands from afar",
        "The baby automatically turns in circles during sleep to memorize Earth's magnetic field"
      ],
      explanation: "Placed on the mother's belly, a newborn guided by scent and sight frequently navigates straight to the breast and latches independently.",
      exp: "The newborn pushes upward across the mother's belly with instinctive leg kicks to reach the nipple on its own"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "What characterizes the alternative concept of a 'lotus birth' practiced by some parents?",
      a: [
        "The umbilical cord is never cut; baby and placenta stay attached until the cord dries and detaches naturally",
        "Birth takes place ceremonially in an outdoor basin filled with floating lotus leaves",
        "The placenta is immediately dried, powdered, and fed in capsules to the newborn",
        "The mother remains seated rigidly cross-legged on a meditation mat throughout labor"
      ],
      explanation: "In a lotus birth, the placenta is dressed with herbs and sea salt and kept wrapped beside the baby until the cord gently dries off in 3–10 days.",
      exp: "The umbilical cord is never cut; baby and placenta stay attached until the cord dries and detaches naturally"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "What is 'colostrum', and why is it often called 'liquid gold'?",
      a: [
        "The concentrated first milk of the early days, rich in protective antibodies (IgA) and growth factors",
        "An artificial substitute of fennel tea and glucose fed in hospital nurseries",
        "A special bath oil made of pure argan oil used for the baby's first delivery-room wash",
        "Clear newborn tears that protect the cornea from drying room air"
      ],
      explanation: "Just a few drops suffice: colostrum coats the newborn's gut lining against pathogens and delivers the ideal first immunization.",
      exp: "The concentrated first milk of the early days, rich in protective antibodies (IgA) and growth factors"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "What advantage does a portable inflatable birth pool offer during a planned home birth?",
      a: [
        "Soft cushioned walls to lean against and sufficient depth for full buoyancy",
        "Built-in microwave heaters bringing water to boiling temperature with no supply hose",
        "Sterile underwater cameras reading fetal heart rate via sound waves without sensors",
        "Continuous suction filtering amniotic fluid into sterile drinking water"
      ],
      explanation: "Dedicated birth pools are deeper than standard bathtubs so the belly floats effortlessly while leaning over soft padded edges.",
      exp: "Soft cushioned walls to lean against and sufficient depth for full buoyancy"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "easy",
      q: "Which five vital signs does the Apgar score (named after Virginia Apgar) routinely assess at 1, 5, and 10 minutes?",
      a: [
        "Breathing, pulse (heart rate), muscle tone, appearance (skin color), and reflex response",
        "Birth weight, head circumference, length, time of birth, and loudness of the first cry",
        "Eye color, nail texture, cord diameter, tooth buds, and foot-arch angle",
        "Blood sugar, bilirubin, liver size, core temperature, and whole-blood hemoglobin"
      ],
      explanation: "Quick and noninvasive, Apgar scores of 8 to 10 show the baby is adapting smoothly to life outside the womb.",
      exp: "Breathing, pulse (heart rate), muscle tone, appearance (skin color), and reflex response"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "mid",
      q: "How is Germany's important U2 newborn checkup usually arranged after a home birth or outpatient delivery?",
      a: [
        "Between days 3 and 10 calmly at home or at a pediatrician's office",
        "The mother must admit the newborn to a hospital for at least three days the next morning",
        "It is skipped completely because out-of-hospital births cannot receive health booklets",
        "It is completed automatically via video call with the local health office"
      ],
      explanation: "Home or outpatient birth doesn't mean skipping care: pediatricians often make house calls or families visit the practice calmly.",
      exp: "Between days 3 and 10 calmly at home or at a pediatrician's office"
    },
    {
      cat: "geburtsorte_bonding",
      diff: "pro",
      q: "Why can too many strangers or frequently rotating staff in the birth room slow down labor progress?",
      a: [
        "Feeling watched activates the neocortex and stress axis, which can disrupt rhythmic contractions",
        "Room oxygen drops so sharply that uterine contractions physically cannot occur",
        "Body heat raises room temperature past 40°C, causing maternal hyperthermia",
        "Sound waves from many voices physically cancel uterine muscle vibration"
      ],
      explanation: "Giving birth is as deeply intimate as conception: constant interruptions signal danger and sabotage delicate hormone balance.",
      exp: "Feeling watched activates the neocortex and stress axis, which can disrupt rhythmic contractions"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "Which French obstetrician revolutionized newborn care in 1974 with his bestseller 'Birth Without Violence'?",
      a: [
        "Frédérick Leboyer, advocating dim lighting, gentle voices, warm baths, and no slapping",
        "Louis Pasteur, who mandated chemical disinfection of newborns with carbolic water",
        "René Laennec, who invented the stethoscope and advised separating babies immediately",
        "Michel Foucault, who called for state commissions to monitor delivery rooms"
      ],
      explanation: "Leboyer opened the world's eyes to how harsh routine hospital births felt to babies—sparking modern gentle newborn care.",
      exp: "Frédérick Leboyer, advocating dim lighting, gentle voices, warm baths, and no slapping"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "Which American midwife founded the legendary birthing community 'The Farm' and became a global icon of natural midwifery?",
      a: [
        "Ina May Gaskin, namesake of the 'Gaskin maneuver' (hands-and-knees for shoulder dystocia)",
        "Virginia Apgar, who designed the intensive-care newborn scoring system",
        "Florence Nightingale, founder of modern Western nursing and field hospitals",
        "Margaret Sanger, who campaigned chiefly for legalizing hormonal contraception"
      ],
      explanation: "At 'The Farm', Ina May Gaskin showed that women supported with minimal intervention and high trust can birth powerfully with few complications.",
      exp: "Ina May Gaskin, namesake of the 'Gaskin maneuver' (hands-and-knees for shoulder dystocia)"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "Which period is traditionally defined in medicine and midwifery as the postpartum recovery window ('Wochenbett' / puerperium)?",
      a: [
        "The first six to eight weeks after delivery, as organs recover and hormones shift",
        "Strictly the first seven days after birth, during which the mother cannot leave the bedroom",
        "The entire nine months after birth until the child walks independently",
        "Exactly twenty-four hours after the placenta arrives until the uterus returns to size"
      ],
      explanation: "Postpartum is a protected healing phase: the uterine wound, pelvic floor, and hormone balance need at least six to eight weeks.",
      exp: "The first six to eight weeks after delivery, as organs recover and hormones shift"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "What lies behind worldwide traditions like Latin America's 'La Cuarentena' or China's 'Zuo Yuezi'?",
      a: [
        "A roughly 40-day rest period when the new mother is cared for, cooked for, and freed from housework",
        "A two-week ritual fast to cleanse the maternal body of pregnancy toxins",
        "A pilgrimage with the newborn to ancestral sites for family blessings",
        "A strict thirty-day vow of silence guaranteeing acoustic calm for the baby"
      ],
      explanation: "Nearly all traditional cultures honored a sacred 40 days: the mother rests and feeds the baby while family and neighbors cook and run the home.",
      exp: "A roughly 40-day rest period when the new mother is cared for, cooked for, and freed from housework"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "Which foods are considered especially restorative for new mothers in traditional postpartum kitchens across many cultures?",
      a: [
        "Warm slow-simmered broths, comforting stews, grain porridges, and nourishing easy-to-digest meals",
        "Ice-cold raw salads, fizzy chilled drinks, and heavy legumes",
        "Dry crispbreads with low-fat quark while avoiding all fats, oils, and hot meals",
        "Spicy fast food loaded with refined sugar and preservatives"
      ],
      explanation: "Cold foods tax digestion; warm soups and broths supply fluids, collagen, and gentle nutrients for blood recovery and healing.",
      exp: "Warm slow-simmered broths, comforting stews, grain porridges, and nourishing easy-to-digest meals"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "What is 'lochia' (postpartum discharge), and what does its natural progression reflect?",
      a: [
        "Normal uterine wound discharge after placental detachment healing over several weeks",
        "A pathological pus buildup in the pelvis requiring immediate high-dose penicillin",
        "Leftover amniotic fluid collected in abdominal muscles during pregnancy",
        "Unstoppable urine leakage caused by permanent stretching of the urethra"
      ],
      explanation: "Where the placenta sat remains a palm-sized healing site: lochia naturally shifts from red to brown to yellowish-white over 4–6 weeks.",
      exp: "Normal uterine wound discharge after placental detachment healing over several weeks"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "At the earliest, when should targeted postpartum recovery exercise begin after an uncomplicated vaginal birth?",
      a: [
        "About six to eight weeks postpartum, once healing has progressed and the pelvic floor has rested",
        "The very next day with high-intensity jogging and jumping to tighten tissue fast",
        "Not until two years later because muscles cannot respond to exercise sooner",
        "Only if acute incontinence or uterine prolapse has been diagnosed"
      ],
      explanation: "Early weeks are for resting in bed! Only once tissues have healed should gentle recovery gymnastics rebuild core and pelvic floor.",
      exp: "About six to eight weeks postpartum, once healing has progressed and the pelvic floor has rested"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "What defines the ergonomic 'spread-squat' (M-position) when carrying a baby in a wrap or carrier?",
      a: [
        "Knees tucked roughly to navel height, legs gently spread, and a naturally rounded back",
        "Legs hanging straight down while the back presses rigidly against a hard board",
        "Carrying the baby exclusively facing outward so the spine arches deeply",
        "Tying the baby's feet tightly together to train knee extension early"
      ],
      explanation: "The M-position honors infant anatomy: the hip ball seats optimally in the socket while the curved spine cushions movement.",
      exp: "Knees tucked roughly to navel height, legs gently spread, and a naturally rounded back"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "What does the shape of a pregnant belly (pointed forward vs. rounded wide) scientifically reveal about the baby's sex?",
      a: [
        "Nothing at all—belly shape depends purely on build, pelvis, abdominal muscles, and baby's position",
        "A pointed belly guarantees 100% a boy because male fetuses have heavier bones",
        "A round belly clearly proves a girl because female hormones widen maternal fat tissue",
        "Belly shape tells the team whether identical twins share a placenta"
      ],
      explanation: "A persistent myth: whether a bump looks high or wide depends on connective-tissue tone and how the baby chooses to curl up.",
      exp: "Nothing at all—belly shape depends purely on build, pelvis, abdominal muscles, and baby's position"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "Is the widespread myth true that a pregnant woman must literally 'eat for two' right from the start?",
      a: [
        "No—actual extra energy needs from the second trimester average only about 200 to 300 calories daily",
        "Yes—actual daily calorie needs literally double as early as week six",
        "No—pregnant women should cut calories in half to keep birth weight low",
        "Yes—resting metabolism burns five times more fat reserves for the fetal brain"
      ],
      explanation: "Twice the quality, not twice the quantity: vitamin and mineral needs climb sharply, yet extra energy equals just a slice of whole-grain bread with cheese.",
      exp: "No—actual extra energy needs from the second trimester average only about 200 to 300 calories daily"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "easy",
      q: "What distinguishes the common 'baby blues' from true postpartum depression?",
      a: [
        "Baby blues appear around days 3–5 from rapid hormone shifts and fade quickly; depression lasts longer and needs support",
        "Baby blues require lifelong medication while severe postpartum depression vanishes in two hours",
        "Baby blues are purely a physical intolerance to breast milk with zero emotional element",
        "Postpartum depression affects only adoptive parents while biological mothers are immune"
      ],
      explanation: "After birth, estrogen and progesterone plummet—up to 80% of mothers feel tearful around day 3. If low mood lingers for weeks, professional help is available.",
      exp: "Baby blues appear around days 3–5 from rapid hormone shifts and fade quickly; depression lasts longer and needs support"
    },
    {
      cat: "pioniere_wochenbett",
      diff: "mid",
      q: "What does science say about the old wives' tale linking pregnancy heartburn to a newborn's head of hair?",
      a: [
        "A clinical study actually found a correlation: the same hormones relax the stomach valve and boost fetal hair growth",
        "Fetal hair pokes through tiny openings in the uterus directly into the stomach",
        "It stems solely from the baby's head pushing bile upward continuously",
        "Mass studies proved severe heartburn always results in completely bald babies"
      ],
      explanation: "One rare myth with a kernel of truth: high estrogen and progesterone both relax the stomach sphincter and stimulate fetal hair growth.",
      exp: "A clinical study actually found a correlation: the same hormones relax the stomach valve and boost fetal hair growth"
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("geburt", DATA);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["geburt"] = DATA;
  }
})();
