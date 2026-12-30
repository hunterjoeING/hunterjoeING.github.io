// English quiz bank for "pferde_verhalten" (75 questions)
(function () {
  const DATA = [
    {
      cat: "pferde_verhalten",
      q: "Which anatomical mechanism allows horses to doze effortlessly while standing without their hind legs buckling?",
      a: [
        "The stay apparatus (locking stifle mechanism)",
        "The rigid knee ligament system",
        "The suspensory ligament lock",
        "The static hoof lock"
      ],
      correctIndex: 0,
      explanation: "With the stay apparatus, the kneecap hooks over a ridge on the thighbone and links the stifle and hock via tendons so the horse can stand with almost no muscular effort and even rest one hind leg.",
      exp: "With the stay apparatus, the kneecap hooks over a ridge on the thighbone and links the stifle and hock via tendons so the horse can stand with almost no muscular effort and even rest one hind leg."
    },
    {
      cat: "pferde_verhalten",
      q: "Why must horses regularly lie flat on their sides to fully recover despite their ingenious stay apparatus?",
      a: [
        "Only when lying down does their resting pulse drop below 40",
        "Only when lying down can they enter REM sleep",
        "Only when lying down does large-intestine digestion work",
        "Only when lying down does the hoof mechanism recover"
      ],
      correctIndex: 1,
      explanation: "During restorative REM (dream) sleep, all skeletal muscles relax completely; a standing horse would collapse immediately—horses need about 30 to 60 minutes of undisturbed recumbent sleep daily.",
      exp: "During restorative REM (dream) sleep, all skeletal muscles relax completely; a standing horse would collapse immediately—horses need about 30 to 60 minutes of undisturbed recumbent sleep daily."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the term for the behavior in which a horse curls its upper lip back, raises its head, and draws in air deeply?",
      a: [
        "Cribbing",
        "Yawning",
        "Flehmen response",
        "Weaving"
      ],
      correctIndex: 2,
      explanation: "During the flehmen response, the horse channels fine scents and pheromones (such as from mares in heat or unfamiliar odors) into the Jacobson's (vomeronasal) organ above the palate for chemical analysis.",
      exp: "During the flehmen response, the horse channels fine scents and pheromones (such as from mares in heat or unfamiliar odors) into the Jacobson's (vomeronasal) organ above the palate for chemical analysis."
    },
    {
      cat: "pferde_verhalten",
      q: "Roughly how wide is a horse's total panoramic field of vision thanks to the eyes positioned on the sides of its head?",
      a: [
        "About 180 degrees",
        "About 240 degrees",
        "About 290 degrees",
        "About 350 degrees"
      ],
      correctIndex: 3,
      explanation: "As a prey animal of open plains, a horse monitors nearly the entire horizon simultaneously—only directly in front of its muzzle and straight behind its tail lie small blind spots.",
      exp: "As a prey animal of open plains, a horse monitors nearly the entire horizon simultaneously—only directly in front of its muzzle and straight behind its tail lie small blind spots."
    },
    {
      cat: "pferde_verhalten",
      q: "Where are the two most important blind spots in the field of vision of a horse looking straight ahead?",
      a: [
        "Directly in front of the nose and behind the croup",
        "Left of the shoulder and above the back",
        "Directly under the belly and in front of the ears",
        "Right of the withers and at the hooves"
      ],
      correctIndex: 0,
      explanation: "That is why horses startle easily if approached silently from directly behind—speak calmly and run a hand along the shoulder before walking behind them.",
      exp: "That is why horses startle easily if approached silently from directly behind—speak calmly and run a hand along the shoulder before walking behind them."
    },
    {
      cat: "pferde_verhalten",
      q: "Which colors can horses with their dichromatic vision barely distinguish from each other compared to humans?",
      a: [
        "Blue and yellow",
        "Red and green",
        "White and black",
        "Blue and gray"
      ],
      correctIndex: 1,
      explanation: "Horses possess only two types of color cones (blue and yellow-green), seeing much like a human with red-green color blindness—so jump designers use strong light-dark or blue-yellow contrasts.",
      exp: "Horses possess only two types of color cones (blue and yellow-green), seeing much like a human with red-green color blindness—so jump designers use strong light-dark or blue-yellow contrasts."
    },
    {
      cat: "pferde_verhalten",
      q: "Which reflective cell layer inside the equine eye lets horses see far better at dusk and night than humans?",
      a: [
        "Corpus luteum",
        "Membrana tympani",
        "Tapetum lucidum",
        "Fovea centralis"
      ],
      correctIndex: 2,
      explanation: "The tapetum lucidum reflects residual light back across the retina a second time and makes horse eyes glow greenish-blue in headlights; however, adjusting from bright light to a dark trailer takes longer than for humans.",
      exp: "The tapetum lucidum reflects residual light back across the retina a second time and makes horse eyes glow greenish-blue in headlights; however, adjusting from bright light to a dark trailer takes longer than for humans."
    },
    {
      cat: "pferde_verhalten",
      q: "Why is trimming or shaving the long whiskers (vibrissae) around a horse's muzzle and eyes prohibited under German animal welfare law?",
      a: [
        "Because they shield the nostrils from rain",
        "Because they regulate body temperature",
        "Because cutting them triggers severe bleeding",
        "Because they are vital tactile sensory organs"
      ],
      correctIndex: 3,
      explanation: "Deeply rooted in nerve endings, vibrissae replace vision inside the front blind spot: horses use them to inspect food, distances, and obstacles—cutting them is considered amputating a sensory organ.",
      exp: "Deeply rooted in nerve endings, vibrissae replace vision inside the front blind spot: horses use them to inspect food, distances, and obstacles—cutting them is considered amputating a sensory organ."
    },
    {
      cat: "pferde_verhalten",
      q: "By how many degrees can a horse rotate each ear independently of the other to pinpoint sounds accurately?",
      a: [
        "Up to 180 degrees",
        "Up to 90 degrees",
        "Up to 60 degrees",
        "Up to 270 degrees"
      ],
      correctIndex: 0,
      explanation: "Ten dedicated muscles per ear turn the horse's ear into a steerable directional microphone—horses also hear high frequencies up to roughly 33,000 Hz, far beyond human hearing.",
      exp: "Ten dedicated muscles per ear turn the horse's ear into a steerable directional microphone—horses also hear high frequencies up to roughly 33,000 Hz, far beyond human hearing."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the exact order of the six elements of the classical German 'Training Scale' (Skala der Ausbildung)?",
      a: [
        "Contact, Rhythm, Impulsion, Suppleness, Collection, Straightness",
        "Rhythm, Suppleness, Contact, Impulsion, Straightness, Collection",
        "Suppleness, Rhythm, Straightness, Contact, Impulsion, Collection",
        "Rhythm, Impulsion, Suppleness, Contact, Collection, Straightness"
      ],
      correctIndex: 1,
      explanation: "The six stages build systematically upon one another through familiarization (rhythm, suppleness, contact), developing thrust (impulsion), and developing carrying power (straightness, collection) toward throughness.",
      exp: "The six stages build systematically upon one another through familiarization (rhythm, suppleness, contact), developing thrust (impulsion), and developing carrying power (straightness, collection) toward throughness."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the overarching ultimate goal emerging from the harmonious interplay of all six elements of the Training Scale?",
      a: [
        "High base speed",
        "Maximum jump height",
        "True throughness (Durchlässigkeit)",
        "Absolute elevation"
      ],
      correctIndex: 2,
      explanation: "A through horse accepts the rider's driving, restraining, and guiding aids willingly, without tension, and trustingly through its entire swinging body.",
      exp: "A through horse accepts the rider's driving, restraining, and guiding aids willingly, without tension, and trustingly through its entire swinging body."
    },
    {
      cat: "pferde_verhalten",
      q: "In a free-roaming herd, what role does an experienced lead mare typically take compared to the herd stallion?",
      a: [
        "She fights rival stallions alone",
        "She always stays at the rear of the herd",
        "She guards resting foals at night",
        "She leads the herd to water and grazing"
      ],
      correctIndex: 3,
      explanation: "The experienced lead mare usually sets departure, direction, and safe grazing grounds from the front, while the stallion drives the herd together from behind and wards off rival stallions or predators.",
      exp: "The experienced lead mare usually sets departure, direction, and safe grazing grounds from the front, while the stallion drives the herd together from behind and wards off rival stallions or predators."
    },
    {
      cat: "pferde_verhalten",
      q: "What is a young foal expressing when it approaches an adult horse, stretches its neck, and chews the air with drawn-back lips?",
      a: [
        "Peaceful submissive gesture",
        "Strong hunger for mare's milk",
        "Acute pain while teething",
        "Invitation to a wild gallop"
      ],
      correctIndex: 0,
      explanation: "Foal 'snapping' clearly signals to adult horses: 'I am just a baby and no threat!'—defusing potential defensive reactions inside the herd.",
      exp: "Foal 'snapping' clearly signals to adult horses: 'I am just a baby and no threat!'—defusing potential defensive reactions inside the herd."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the significance when two friendly horses groom each other intensely at the withers and crest with their incisors?",
      a: [
        "It is a dominance fight",
        "It strengthens bonds and lowers heart rate",
        "It signals acute itching from parasites",
        "It prepares exclusively for mating"
      ],
      correctIndex: 1,
      explanation: "Behavioral studies confirm that mutual grooming at the withers measurably lowers horses' heart rates—the withers act as a natural relaxation zone even when scratched gently by humans.",
      exp: "Behavioral studies confirm that mutual grooming at the withers measurably lowers horses' heart rates—the withers act as a natural relaxation zone even when scratched gently by humans."
    },
    {
      cat: "pferde_verhalten",
      q: "What body language unmistakably signals a serious threat from a horse rather than mere alertness?",
      a: [
        "Ears pricked forward and an alert gaze",
        "Ears drooping loosely sideways and a slack lip",
        "Ears pinned flat back and wrinkled nostrils",
        "One ear forward and the other ear back"
      ],
      correctIndex: 2,
      explanation: "Ears pinned flat against the neck combined with tense nostrils and a swishing tail warn unmistakably of biting or kicking—unlike relaxed sideways 'sleepy ears'.",
      exp: "Ears pinned flat against the neck combined with tense nostrils and a swishing tail warn unmistakably of biting or kicking—unlike relaxed sideways 'sleepy ears'."
    },
    {
      cat: "pferde_verhalten",
      q: "What does frequent, pronounced chewing and licking after a training session or groundwork usually indicate?",
      a: [
        "Acute thirst for cold water",
        "A painful blockage in the jaw",
        "Oncoming fatigue before lying down",
        "Release of stress and relaxation"
      ],
      correctIndex: 3,
      explanation: "Chewing and licking often appear when the autonomic nervous system shifts from stress (sympathetic) to relaxation (parasympathetic), increasing saliva flow again.",
      exp: "Chewing and licking often appear when the autonomic nervous system shifts from stress (sympathetic) to relaxation (parasympathetic), increasing saliva flow again."
    },
    {
      cat: "pferde_verhalten",
      q: "What does a calm, deep snort (fluttering exhale) signal during the warm-up or stretching phase under saddle?",
      a: [
        "Physical and mental relaxation (suppleness)",
        "The onset of a bronchial cold",
        "Discomfort with the saddle girth",
        "Acute fear of a noise outside"
      ],
      correctIndex: 0,
      explanation: "A loose, fluttering snort with a lowered neck is regarded in classical horsemanship as a classic sign of relaxation—quite distinct from the sharp, short alarm snort at danger.",
      exp: "A loose, fluttering snort with a lowered neck is regarded in classical horsemanship as a classic sign of relaxation—quite distinct from the sharp, short alarm snort at danger."
    },
    {
      cat: "pferde_verhalten",
      q: "What message does a horse's soft, low nicker with a closed mouth convey?",
      a: [
        "Warning of a predator at the fence",
        "Friendly greeting or anticipation",
        "Sharp rejection of another horse",
        "Expression of severe physical pain"
      ],
      correctIndex: 1,
      explanation: "Mares use the gentle nicker to soothe their foals, stallions during courtship, and stabled horses to joyfully greet trusted humans—especially right around feeding time.",
      exp: "Mares use the gentle nicker to soothe their foals, stallions during courtship, and stabled horses to joyfully greet trusted humans—especially right around feeding time."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the term for jerky tail swishing under saddle that often indicates tension, discomfort, or overly harsh rider aids?",
      a: [
        "Tail swinging",
        "Tail carriage",
        "Tail swishing (Schweifschlagen)",
        "Tail clamping"
      ],
      correctIndex: 2,
      explanation: "Whereas a loosely swinging, gently carried tail signals suppleness, restless tail swishing (or clamping the tail tightly) is an important warning sign of stress or pain in dressage.",
      exp: "Whereas a loosely swinging, gently carried tail signals suppleness, restless tail swishing (or clamping the tail tightly) is an important warning sign of stress or pain in dressage."
    },
    {
      cat: "pferde_verhalten",
      q: "What do equine behaviorists call 'weaving' in stabled horses?",
      a: [
        "Diligently pulling hay from hay nets",
        "Playfully nibbling at the stall door",
        "Calmly rolling after unsaddling",
        "Rhythmic swaying from side to side"
      ],
      correctIndex: 3,
      explanation: "Weaving and cribbing are classic behavioral stereotypies usually caused by lack of movement, social isolation, or long fasting gaps in low-stimulus box stalls—never by 'bad manners'.",
      exp: "Weaving and cribbing are classic behavioral stereotypies usually caused by lack of movement, social isolation, or long fasting gaps in low-stimulus box stalls—never by 'bad manners'."
    },
    {
      cat: "pferde_verhalten",
      q: "What exactly does a horse do when 'crib-biting' (Aufsetzkoppen)?",
      a: [
        "It hooks its incisors onto a surface and tenses its neck",
        "It repeatedly strikes the stall door with a front hoof",
        "It presses its head constantly into the corner of the stall",
        "It rubs its tailhead nonstop against the wooden wall"
      ],
      correctIndex: 0,
      explanation: "When cribbing, the horse sets its upper incisors onto edges, tenses its lower neck muscles, and produces a characteristic gulping sound; cribbing straps suppress only the symptom, not underlying stress or stomach ulcers.",
      exp: "When cribbing, the horse sets its upper incisors onto edges, tenses its lower neck muscles, and produces a characteristic gulping sound; cribbing straps suppress only the symptom, not underlying stress or stomach ulcers."
    },
    {
      cat: "pferde_verhalten",
      q: "What does the term 'natural crookedness' (natürliche Schiefe) mean in horse training?",
      a: [
        "A congenital injury to the pelvic bone",
        "Uneven bend and musculature on both sides",
        "Intentionally drifting away from an obstacle",
        "Misaligned posture caused by crooked horseshoes"
      ],
      correctIndex: 1,
      explanation: "Much like humans are right- or left-handed, every horse has a hollow (more easily bent) side and a stiffer side—straightening exercises gymnastically balance this asymmetry.",
      exp: "Much like humans are right- or left-handed, every horse has a hollow (more easily bent) side and a stiffer side—straightening exercises gymnastically balance this asymmetry."
    },
    {
      cat: "pferde_verhalten",
      q: "Which element of the Training Scale describes the fine, elastic, steady trust between the horse's mouth and the rider's hand?",
      a: [
        "Rhythm",
        "Impulsion",
        "Contact (Anlehnung)",
        "Collection"
      ],
      correctIndex: 2,
      explanation: "True contact is never forced by pulling on the reins; it develops from back to front as the horse steps confidently through a swinging back onto a quiet, steady bit.",
      exp: "True contact is never forced by pulling on the reins; it develops from back to front as the horse steps confidently through a swinging back onto a quiet, steady bit."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the horse-friendly warm-up frame called in which the horse stretches its neck long, forward, and downward while lifting its back?",
      a: [
        "Relative elevation",
        "High elevation",
        "Absolute flexion",
        "Long and low (forward-downward)"
      ],
      correctIndex: 3,
      explanation: "In forward-downward stretching, the long nuchal ligament from poll to withers tensions like a bow, fanning the spinous processes apart and opening the back to carry the rider pain-free.",
      exp: "In forward-downward stretching, the long nuchal ligament from poll to withers tensions like a bow, fanning the spinous processes apart and opening the back to carry the rider pain-free."
    },
    {
      cat: "pferde_verhalten",
      q: "Which extreme, coercive head-neck position with the chin pulled hard behind the vertical is banned by the FEI as harmful to welfare?",
      a: [
        "Hyperflexion (Rollkur)",
        "Stretching frame",
        "Working frame",
        "Remonte frame"
      ],
      correctIndex: 0,
      explanation: "Aggressively forced Rollkur (hyperflexion) restricts airways, blocks forward vision, and causes stress and pain in the poll and back—fundamentally contradicting classical horsemanship.",
      exp: "Aggressively forced Rollkur (hyperflexion) restricts airways, blocks forward vision, and causes stress and pain in the poll and back—fundamentally contradicting classical horsemanship."
    },
    {
      cat: "pferde_verhalten",
      q: "How does desirable 'relative elevation' differ from faulty 'absolute elevation'?",
      a: [
        "In relative elevation the reins hang completely loose",
        "Relative elevation arises from lowering the croup",
        "Absolute elevation occurs only in extended canter",
        "Relative elevation always requires a double bridle"
      ],
      correctIndex: 1,
      explanation: "When a collected horse bends its hind joints, the croup lowers and the forehand rises naturally—if a rider simply pulls the head up, the horse hollows its back instead.",
      exp: "When a collected horse bends its hind joints, the croup lowers and the forehand rises naturally—if a rider simply pulls the head up, the horse hollows its back instead."
    },
    {
      cat: "pferde_verhalten",
      q: "Why is 'überstreichen' (briefly pushing the rein hands forward toward the horse's ears) one of the most honest tests of true self-carriage?",
      a: [
        "Because the horse must stop immediately",
        "Because the rider drops the stirrups",
        "Because the horse must hold frame and rhythm alone",
        "Because the horse then canters faster"
      ],
      correctIndex: 2,
      explanation: "If the horse keeps the same rhythm, tempo, and outline when contact is briefly released, it truly carries itself—if it falls onto the forehand or speeds up, it was leaning on the hand.",
      exp: "If the horse keeps the same rhythm, tempo, and outline when contact is briefly released, it truly carries itself—if it falls onto the forehand or speeds up, it was leaning on the hand."
    },
    {
      cat: "pferde_verhalten",
      q: "What does classical horsemanship mean by 'engagement of the haunches' (Hankenbeugung) during collection?",
      a: [
        "Bending the poll sharply inward",
        "Lifting both front knees high in trot",
        "Stretching the neck far forward in walk",
        "Increased flexion of the hind-leg joints"
      ],
      correctIndex: 3,
      explanation: "The 'haunches' are the major joints of the hind leg (hip, stifle, and hock); bending them more shifts weight rearward and relieves the sensitive forelegs.",
      exp: "The 'haunches' are the major joints of the hind leg (hip, stifle, and hock); bending them more shifts weight rearward and relieves the sensitive forelegs."
    },
    {
      cat: "pferde_verhalten",
      q: "Why does 'impulsion' (Schwung) on the Training Scale apply by definition only to trot and canter, not walk?",
      a: [
        "Because the walk has no moment of suspension",
        "Because horses cannot bend in the walk",
        "Because the hind legs rest during the walk",
        "Because riders never apply leg aids in walk"
      ],
      correctIndex: 0,
      explanation: "Impulsion comes from energetic push-off into a free moment of suspension; because at least two hooves touch the ground in the four-beat walk, riders speak of activity and overtrack instead.",
      exp: "Impulsion comes from energetic push-off into a free moment of suspension; because at least two hooves touch the ground in the four-beat walk, riders speak of activity and overtrack instead."
    },
    {
      cat: "pferde_verhalten",
      q: "Which piece of tack is especially horse-friendly for lungeing because the lunge attaches to a nose ring without pulling sideways on the bit?",
      a: [
        "The martingale",
        "The cavesson (Kappzaum)",
        "Draw reins",
        "The breastplate"
      ],
      correctIndex: 1,
      explanation: "A well-fitting cavesson enables clear flexion, bend, and half-halts directly across the nose bridge—without disturbing the horse's mouth with uneven lunge pull.",
      exp: "A well-fitting cavesson enables clear flexion, bend, and half-halts directly across the nose bridge—without disturbing the horse's mouth with uneven lunge pull."
    },
    {
      cat: "pferde_verhalten",
      q: "How should a lead rope or lunge line be held when leading or lungeing to prevent serious hand injuries?",
      a: [
        "Wrapped tightly around the closed fist",
        "Looped snugly around the wrist",
        "Folded into neat, loose loops",
        "Trailing loosely on the arena floor"
      ],
      correctIndex: 2,
      explanation: "Never wrap a rope or lunge line around your hand or fingers: if a horse spooks, the loop tightens dangerously—neat figure-eight loops release safely in an emergency.",
      exp: "Never wrap a rope or lunge line around your hand or fingers: if a horse spooks, the loop tightens dangerously—neat figure-eight loops release safely in an emergency."
    },
    {
      cat: "pferde_verhalten",
      q: "How do classic sliding triangle side reins (Vienna reins) work compared to rigid side reins?",
      a: [
        "They pull the head rigidly up and back",
        "They attach the lunge line to the stirrups",
        "They act exclusively on the crownpiece",
        "They allow forward-downward stretching in trot"
      ],
      correctIndex: 3,
      explanation: "Because triangle reins slide from the girth between the front legs through the bit rings to the sides, they limit upward evasion while letting the horse stretch forward and downward trustingly.",
      exp: "Because triangle reins slide from the girth between the front legs through the bit rings to the sides, they limit upward evasion while letting the horse stretch forward and downward trustingly."
    },
    {
      cat: "pferde_verhalten",
      q: "Which demanding form of groundwork uses two long lines to gymnastically work a horse on straight lines, lateral movements, and rein changes without unclipping?",
      a: [
        "Double lungeing",
        "Free jumping",
        "Horse-walker exercise",
        "Paddock-paradise track work"
      ],
      correctIndex: 0,
      explanation: "With two lunge lines, the trainer can frame the outside and even develop advanced movements up to piaffe from the ground—ideal preparation for young horses and driving horses.",
      exp: "With two lunge lines, the trainer can frame the outside and even develop advanced movements up to piaffe from the ground—ideal preparation for young horses and driving horses."
    },
    {
      cat: "pferde_verhalten",
      q: "In learning theory for humane horse training, what is meant by 'negative reinforcement' (often confused with punishment)?",
      a: [
        "Physically punishing a mistake",
        "Immediately releasing pressure as the reward",
        "Completely ignoring every wrong response",
        "Withholding food after a training session"
      ],
      correctIndex: 1,
      explanation: "In behavioral science, 'negative' simply means 'subtracting': the horse learns not from leg or rein pressure itself, but at the exact split second pressure is released for the right response.",
      exp: "In behavioral science, 'negative' simply means 'subtracting': the horse learns not from leg or rein pressure itself, but at the exact split second pressure is released for the right response."
    },
    {
      cat: "pferde_verhalten",
      q: "How does split-second clicker training (positive reinforcement) work in modern horse training?",
      a: [
        "The click sound startles the horse into fleeing",
        "The horse gets a treat before every cue",
        "A marker signal precisely predicts a reward",
        "The horse responds only to hand signals without praise"
      ],
      correctIndex: 2,
      explanation: "The click acts as an acoustic bridge marking the exact instant the correct behavior occurred before a food reward follows—ideal for stress-free trailer loading and vet training.",
      exp: "The click acts as an acoustic bridge marking the exact instant the correct behavior occurred before a food reward follows—ideal for stress-free trailer loading and vet training."
    },
    {
      cat: "pferde_verhalten",
      q: "Which learning-theory term describes gradually and calmly getting a horse used to initially scary stimuli like rustling tarps or umbrellas?",
      a: [
        "Sensitization",
        "Imprinting",
        "Conditioning",
        "Habituation"
      ],
      correctIndex: 3,
      explanation: "Through habituation (desensitization), the prey animal learns in controlled, tiny steps below its panic threshold that the new stimulus is harmless and requires no flight.",
      exp: "Through habituation (desensitization), the prey animal learns in controlled, tiny steps below its panic threshold that the new stimulus is harmless and requires no flight."
    },
    {
      cat: "pferde_verhalten",
      q: "Why should a young warmblood not be started under saddle at age two, according to modern sports medicine, but gently at age three to four?",
      a: [
        "Growth plates in the back and legs close late",
        "Younger horses cannot learn gaits yet",
        "Baby teeth prevent wearing any halter",
        "Two-year-olds lack a sense of balance"
      ],
      correctIndex: 0,
      explanation: "The final growth plates in the spine do not fuse until around age five or six—gentle starting at three to four with short, playful sessions protects joints and backs for life.",
      exp: "The final growth plates in the spine do not fuse until around age five or six—gentle starting at three to four with short, playful sessions protects joints and backs for life."
    },
    {
      cat: "pferde_verhalten",
      q: "At minimum, how long should the calm walk warm-up last at the start of every riding or lungeing session?",
      a: [
        "About 2 to 3 minutes",
        "At least 10 to 15 minutes",
        "At least 35 to 40 minutes",
        "Exactly 5 minutes on a circle"
      ],
      correctIndex: 1,
      explanation: "Only after roughly 10 to 15 minutes of calm walking does the body produce enough synovial joint fluid for cartilage and fully perfuse tendons and back muscles for trot and canter.",
      exp: "Only after roughly 10 to 15 minutes of calm walking does the body produce enough synovial joint fluid for cartilage and fully perfuse tendons and back muscles for trot and canter."
    },
    {
      cat: "pferde_verhalten",
      q: "What anatomical reason explains why riders should use a mounting block whenever possible instead of pulling up from the ground?",
      a: [
        "Stirrup leathers otherwise snap on the first try",
        "The horse otherwise forgets how to stand still",
        "It prevents asymmetric pressure on the withers",
        "It saves at least five minutes before riding"
      ],
      correctIndex: 2,
      explanation: "Saddle-pressure measurements show that mounting from the ground puts huge asymmetrical shear forces on the withers and thoracic spine—a simple block dramatically spares both back and saddle tree.",
      exp: "Saddle-pressure measurements show that mounting from the ground puts huge asymmetrical shear forces on the withers and thoracic spine—a simple block dramatically spares both back and saddle tree."
    },
    {
      cat: "pferde_verhalten",
      q: "What historical reason lies behind the centuries-old convention of leading and mounting horses from the left side almost everywhere?",
      a: [
        "Horses see worse out of their right eye",
        "A horse's heart beats on the right side",
        "Ribs are more sensitive on the right side",
        "Cavalrymen wore their swords on the left hip"
      ],
      correctIndex: 3,
      explanation: "With a sword hanging on the left hip, mounted soldiers could swing their right leg cleanly over the croup without snagging—today, good training teaches horses to accept handling from both sides.",
      exp: "With a sword hanging on the left hip, mounted soldiers could swing their right leg cleanly over the croup without snagging—today, good training teaches horses to accept handling from both sides."
    },
    {
      cat: "pferde_verhalten",
      q: "What maximum guideline for rider weight including tack (as a percentage of the horse's body weight) do modern veterinary studies cite to protect the back?",
      a: [
        "About 15 to at most 20 percent",
        "About 25 to at most 30 percent",
        "About 30 to at most 35 percent",
        "About 5 to at most 10 percent"
      ],
      correctIndex: 0,
      explanation: "For a 550 kg (1,210 lb) horse, 15 to 20 percent equals roughly 82 to 110 kg (180–240 lb) including tack—fitness, back muscling, and rider balance also matter greatly.",
      exp: "For a 550 kg (1,210 lb) horse, 15 to 20 percent equals roughly 82 to 110 kg (180–240 lb) including tack—fitness, back muscling, and rider balance also matter greatly."
    },
    {
      cat: "pferde_verhalten",
      q: "Why do many horses initially find stepping into a dark, enclosed horse trailer particularly frightening?",
      a: [
        "They fear the soft sound of rubber tires",
        "As plains animals, they avoid tight, dark caves",
        "They lose their sense of smell on the ramp",
        "They cannot recognize metallic wall colors"
      ],
      correctIndex: 1,
      explanation: "To a prey animal of open spaces, a narrow, dark 'cave' with no exit forward feels instinctively threatening—plus horse eyes adapt slowly to abrupt light-to-dark shifts.",
      exp: "To a prey animal of open spaces, a narrow, dark 'cave' with no exit forward feels instinctively threatening—plus horse eyes adapt slowly to abrupt light-to-dark shifts."
    },
    {
      cat: "pferde_verhalten",
      q: "What do behaviorists call 'social facilitation' (mood contagion) inside a horse herd?",
      a: [
        "Deliberately imitating dressage movements",
        "Eating together at fixed barn schedules",
        "Instantly catching flight or calm from herd mates",
        "Recognizing familiar voices from afar"
      ],
      correctIndex: 2,
      explanation: "On the steppe, instant contagion saved lives: if one horse bolts, the entire herd bolts—conversely, a calm 'schoolmaster' horse on a trail dramatically reassures a nervous youngster.",
      exp: "On the steppe, instant contagion saved lives: if one horse bolts, the entire herd bolts—conversely, a calm 'schoolmaster' horse on a trail dramatically reassures a nervous youngster."
    },
    {
      cat: "pferde_verhalten",
      q: "How do most horses react to direct, staring eye contact and a fast, straight-on approach compared to predators like dogs?",
      a: [
        "They immediately lie down submissively",
        "They automatically read it as a friendly hello",
        "They close both eyes in deep relaxation",
        "They perceive it as pressure and step back"
      ],
      correctIndex: 3,
      explanation: "Predators lock eyes straight onto prey; soft posture, approaching slightly at an angle toward the shoulder, and a calm gaze build far more trust with horses.",
      exp: "Predators lock eyes straight onto prey; soft posture, approaching slightly at an angle toward the shoulder, and a calm gaze build far more trust with horses."
    },
    {
      cat: "pferde_verhalten",
      q: "What remarkable cognitive ability have behavioral scientists demonstrated in horses regarding human faces?",
      a: [
        "They distinguish friendly and angry expressions",
        "They count accurately up to twenty",
        "They understand complex subordinate clauses",
        "They immediately recognize themselves in mirrors"
      ],
      correctIndex: 0,
      explanation: "Experiments at the Universities of Sussex and Portsmouth showed horses not only distinguish happy from angry human faces, but remember a person's expression hours later.",
      exp: "Experiments at the Universities of Sussex and Portsmouth showed horses not only distinguish happy from angry human faces, but remember a person's expression hours later."
    },
    {
      cat: "pferde_verhalten",
      q: "How sensitive is a horse's skin and muzzle when sensing its surroundings?",
      a: [
        "Its thick hide feels only firm pressure",
        "It can feel even a single landing fly",
        "It registers touch only on the legs",
        "It feels stimuli only above 500 grams of force"
      ],
      correctIndex: 1,
      explanation: "A horse's skin is laced with dense nerve receptors and the fine panniculus muscle—remembering that a horse feels a feather-light fly shows just how subtle rider aids can be.",
      exp: "A horse's skin is laced with dense nerve receptors and the fine panniculus muscle—remembering that a horse feels a feather-light fly shows just how subtle rider aids can be."
    },
    {
      cat: "pferde_verhalten",
      q: "What does the sharp squeal during first nose-to-nose contact between two unfamiliar horses (often with a quick stomp) mean?",
      a: [
        "Deep affection and invitation to play",
        "Sign of acute shortness of breath",
        "Tension, posturing, and a clear boundary",
        "Submissive request for mutual grooming"
      ],
      correctIndex: 2,
      explanation: "A shrill squeal while sniffing signals high inner tension and boundary-setting—often followed instantly by a strike with a front leg, so never let horses meet nose-to-nose uncontrolled on lead ropes.",
      exp: "A shrill squeal while sniffing signals high inner tension and boundary-setting—often followed instantly by a strike with a front leg, so never let horses meet nose-to-nose uncontrolled on lead ropes."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the classic loosening exercise in which the horse stays almost straight while moving sideways and forward away from the driving leg?",
      a: [
        "Canter half-pass",
        "Shoulder-in",
        "Canter pirouette",
        "Leg-yield (Schenkelweichen)"
      ],
      correctIndex: 3,
      explanation: "Leg-yield is not a true collected lateral movement, but an excellent loosening gymnastic exercise teaching the horse to yield smoothly to one leg and cross its legs loosely.",
      exp: "Leg-yield is not a true collected lateral movement, but an excellent loosening gymnastic exercise teaching the horse to yield smoothly to one leg and cross its legs loosely."
    },
    {
      cat: "pferde_verhalten",
      q: "What diameter does a correctly ridden dressage volte typically have in basic levels (German classes A and L)?",
      a: [
        "About 10 meters (later down to 8 meters)",
        "Exactly 20 meters across the full arena width",
        "About 4 meters right in the arena corner",
        "At least 25 meters on a large arena"
      ],
      correctIndex: 0,
      explanation: "While a large circle measures 20 meters across, the smaller volte (10 m, or 8 m from class M up) demands significantly more longitudinal bend, balance, and active inside hind-leg engagement.",
      exp: "While a large circle measures 20 meters across, the smaller volte (10 m, or 8 m from class M up) demands significantly more longitudinal bend, balance, and active inside hind-leg engagement."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the classic distinction between 'flexion' (Stellung) and 'bend' (Biegung) in horsemanship?",
      a: [
        "Flexion affects the hindquarters, bend the head",
        "Flexion occurs at the poll, bend through the whole body",
        "Both terms mean anatomically the exact same thing",
        "Bend is ridden only at halt, flexion only in canter"
      ],
      correctIndex: 1,
      explanation: "With flexion, the horse yields slightly sideways at the first neck vertebra (poll) so you just glimpse the inner eyebrow; with bend, the entire thoracic and lumbar spine curves evenly around the inside leg.",
      exp: "With flexion, the horse yields slightly sideways at the first neck vertebra (poll) so you just glimpse the inner eyebrow; with bend, the entire thoracic and lumbar spine curves evenly around the inside leg."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the term for moving rhythmically in trot by alternately rising and sitting in a two-beat cadence?",
      a: [
        "Sitting trot",
        "Two-point seat",
        "Posting / rising trot",
        "Deep seat"
      ],
      correctIndex: 2,
      explanation: "When posting, the rider ideally rises whenever the outside foreleg (and inside hind leg) swings forward ('on the correct diagonal') to spare the backs of young or un-warmed horses.",
      exp: "When posting, the rider ideally rises whenever the outside foreleg (and inside hind leg) swings forward ('on the correct diagonal') to spare the backs of young or un-warmed horses."
    },
    {
      cat: "pferde_verhalten",
      q: "When do riders use the 'light seat' (two-point / half-seat) out on trails or over fences?",
      a: [
        "To sit deeply during piaffe",
        "When reining back in dressage",
        "When halting before the judge's booth",
        "In canter, uphill, and over jumps"
      ],
      correctIndex: 3,
      explanation: "In two-point, the rider lifts the seat slightly off the saddle, absorbs motion through ankles, knees, and hips, and balances over the horse's center of gravity—leaving the back completely free.",
      exp: "In two-point, the rider lifts the seat slightly off the saddle, absorbs motion through ankles, knees, and hips, and balances over the horse's center of gravity—leaving the back completely free."
    },
    {
      cat: "pferde_verhalten",
      q: "Which training exercise is one of the most effective ways to playfully improve a horse's focus, hind-leg activity, and throughness?",
      a: [
        "Frequent, cleanly prepared transitions",
        "Long laps at the exact same speed",
        "Galloping straight ahead as fast as possible",
        "Continuously riding very tight circles"
      ],
      correctIndex: 0,
      explanation: "Transitions between gaits (e.g., walk–trot, walk–canter) and within a gait (tempo changes) keep the horse listening attentively and strengthen carrying hindquarters far better than monotonous laps.",
      exp: "Transitions between gaits (e.g., walk–trot, walk–canter) and within a gait (tempo changes) keep the horse listening attentively and strengthen carrying hindquarters far better than monotonous laps."
    },
    {
      cat: "pferde_verhalten",
      q: "Which well-known gymnastic exercise using low wooden poles improves rhythm, back swing, and coordination?",
      a: [
        "Free jumping over 1.40 meters",
        "Cavaletti and ground-pole work",
        "Steep downhill galloping",
        "Pure walking on a long rein"
      ],
      correctIndex: 1,
      explanation: "Poles and low cavaletti at appropriate spacing (for a warmblood in trot roughly 1.20–1.30 m) encourage the horse to lower its neck, lift its back, and flex its joints elastically.",
      exp: "Poles and low cavaletti at appropriate spacing (for a warmblood in trot roughly 1.20–1.30 m) encourage the horse to lower its neck, lift its back, and flex its joints elastically."
    },
    {
      cat: "pferde_verhalten",
      q: "What role does the 'outside guarding rein' play when riding turns and curved lines?",
      a: [
        "It pulls the horse's head sharply outward",
        "It hangs completely slack in turns",
        "It controls the outside shoulder and tempo",
        "It handles all forward driving aids"
      ],
      correctIndex: 2,
      explanation: "Riders don't steer by hauling the inside rein: the outside rein frames the horse, prevents drifting out through the outside shoulder, and regulates bend, while the inside rein softly flexes and gives.",
      exp: "Riders don't steer by hauling the inside rein: the outside rein frames the horse, prevents drifting out through the outside shoulder, and regulates bend, while the inside rein softly flexes and gives."
    },
    {
      cat: "pferde_verhalten",
      q: "What is the training issue called when a horse avoids the bit, curls its neck, and drops behind the vertical?",
      a: [
        "Leaning on the bit",
        "Going in front of the vertical",
        "Swinging over the back",
        "Going behind the bit (behind the vertical)"
      ],
      correctIndex: 3,
      explanation: "A horse 'behind the bit' evades honest contact, braces its back, and only looks 'pretty and round' to untrained eyes—forward-downward riding and soft hands solve it.",
      exp: "A horse 'behind the bit' evades honest contact, braces its back, and only looks 'pretty and round' to untrained eyes—forward-downward riding and soft hands solve it."
    },
    {
      cat: "pferde_verhalten",
      q: "What does the term 'counter-canter' (Außengalopp) mean in dressage training?",
      a: [
        "Deliberately cantering on the outside lead",
        "Accidentally swapping leads behind",
        "Fast cantering along the outer rail",
        "Cantering without any rein contact"
      ],
      correctIndex: 0,
      explanation: "Deliberately cantering on the right lead while tracking left (with slight right flexion) develops balance, straightness, and carrying power—preparing flying lead changes later.",
      exp: "Deliberately cantering on the right lead while tracking left (with slight right flexion) develops balance, straightness, and carrying power—preparing flying lead changes later."
    },
    {
      cat: "pferde_verhalten",
      q: "Why must pawing with a front hoof be interpreted differently depending on context?",
      a: [
        "It signals solely excitement to be ridden",
        "It signals impatience, frustration, or colic pain",
        "It occurs only in sleepy foals before napping",
        "It always means a horseshoe is loose"
      ],
      correctIndex: 1,
      explanation: "At the crossties or before feeding, pawing often means simple impatience; suddenly paired with restlessness, sweating, and looking at the belly, it is a classic alarm sign of colic.",
      exp: "At the crossties or before feeding, pawing often means simple impatience; suddenly paired with restlessness, sweating, and looking at the belly, it is a classic alarm sign of colic."
    },
    {
      cat: "pferde_verhalten",
      q: "What practical purpose does rolling enthusiastically in sand or grass serve after unsaddling or on pasture?",
      a: [
        "They train their neck muscles intentionally",
        "They always mean to report itchy eczema",
        "Coat care, insect protection, and relaxation",
        "They try to shake off the weight of the saddle"
      ],
      correctIndex: 2,
      explanation: "A thin layer of dust or mud naturally shields horses from biting flies and sun, loosens back muscles, and shares the group scent—a horse that rolls happily and shakes is usually feeling good.",
      exp: "A thin layer of dust or mud naturally shields horses from biting flies and sun, loosens back muscles, and shares the group scent—a horse that rolls happily and shakes is usually feeling good."
    },
    {
      cat: "pferde_verhalten",
      q: "Which method of groundwork dispenses completely with halter, rope, or bridle and relies purely on body language, energy, and trust?",
      a: [
        "Double lungeing",
        "Long reining",
        "Work in hand on the bit",
        "Liberty work (Freiarbeit)"
      ],
      correctIndex: 3,
      explanation: "Liberty work reveals the unvarnished relationship between human and horse: with nothing holding the horse, it stays attentively with its partner only when communication and timing ring true.",
      exp: "Liberty work reveals the unvarnished relationship between human and horse: with nothing holding the horse, it stays attentively with its partner only when communication and timing ring true."
    },
    {
      cat: "pferde_verhalten",
      q: "How does modern behavioral biology evaluate the well-known 'Join-Up' technique from Natural Horsemanship?",
      a: [
        "It uses flight pressure and precise timing",
        "It relies purely on treat-based positive rewards",
        "It is completely identical to foal play",
        "It fully replaces all future starting under saddle"
      ],
      correctIndex: 0,
      explanation: "Studies show chasing a horse around a round pen triggers stress and flight responses; following develops via pressure release (negative reinforcement)—done harshly, it overwhelms sensitive horses.",
      exp: "Studies show chasing a horse around a round pen triggers stress and flight responses; following develops via pressure release (negative reinforcement)—done harshly, it overwhelms sensitive horses."
    },
    {
      cat: "pferde_verhalten",
      q: "Roughly how many hours per day do free-roaming horses spend slowly foraging and walking in natural environments?",
      a: [
        "About 4 to 6 hours",
        "About 14 to 16 hours",
        "About 8 to 10 hours",
        "About 20 to 22 hours"
      ],
      correctIndex: 1,
      explanation: "Horses evolved for constant movement on sparse steppe grass: they forage slowly for roughly two-thirds of the day, while true sleep totals only about three to four hours.",
      exp: "Horses evolved for constant movement on sparse steppe grass: they forage slowly for roughly two-thirds of the day, while true sleep totals only about three to four hours."
    },
    {
      cat: "pferde_verhalten",
      q: "What role does a horse's sense of smell play in recognizing herd mates, foals, and its human handler?",
      a: [
        "It is barely stronger than a human's",
        "It works only in damp morning air",
        "It is ultra-acute and detects stress odor",
        "It is used almost exclusively to locate food"
      ],
      correctIndex: 2,
      explanation: "Horses have around 300 cm² of olfactory lining (vs. ~5 cm² in humans) and can even detect tiny biochemical shifts in human sweat—sensing whether a rider is anxious or calm.",
      exp: "Horses have around 300 cm² of olfactory lining (vs. ~5 cm² in humans) and can even detect tiny biochemical shifts in human sweat—sensing whether a rider is anxious or calm."
    },
    {
      cat: "pferde_verhalten",
      q: "Which distinct preference do horses show among the four basic tastes?",
      a: [
        "Strong preference for bitter",
        "Strong preference for sour",
        "Preference for pungent herbs",
        "Preference for sweet and salty"
      ],
      correctIndex: 3,
      explanation: "Evolutionarily, bitter flavors often warn of toxic alkaloids, so horses instinctively avoid them—while eagerly welcoming sweet flavors like apples, carrots, and sugary grass.",
      exp: "Evolutionarily, bitter flavors often warn of toxic alkaloids, so horses instinctively avoid them—while eagerly welcoming sweet flavors like apples, carrots, and sugary grass."
    },
    {
      cat: "pferde_verhalten",
      q: "What does the 'Horse Grimace Scale' used by veterinarians to objectively detect pain measure?",
      a: [
        "Tense eyes, nostrils, ears, and chewing muscles",
        "Solely rapid pawing with a front hoof",
        "Loud, continuous whinnying in the stall",
        "Laying the head completely flat on the floor"
      ],
      correctIndex: 0,
      explanation: "Because prey animals quietly mask pain, experts read subtle facial cues: stiffly rotated ears, a triangular tense upper eyelid ('worry wrinkle'), squared nostrils, and tightly pressed lips.",
      exp: "Because prey animals quietly mask pain, experts read subtle facial cues: stiffly rotated ears, a triangular tense upper eyelid ('worry wrinkle'), squared nostrils, and tightly pressed lips."
    },
    {
      cat: "pferde_verhalten",
      q: "What classic basic rule applies when picking up a horse's hoof to clean it safely and build trust?",
      a: [
        "Grab the leg quickly with your back to the horse",
        "Start at the shoulder and stroke calmly downward",
        "Pull the leg as high and far outward as possible",
        "Tap firmly against the cannon bone first"
      ],
      correctIndex: 1,
      explanation: "Stand close and parallel facing the hindquarters, stroke calmly down from shoulder or croup to the fetlock, and lift the hoof naturally underneath without twisting joints outward.",
      exp: "Stand close and parallel facing the hindquarters, stroke calmly down from shoulder or croup to the fetlock, and lift the hoof naturally underneath without twisting joints outward."
    },
    {
      cat: "pferde_verhalten",
      q: "Why should a newcomer joining an existing open-stall herd never be turned loose directly into a tight paddock without gradual introduction?",
      a: [
        "Other horses otherwise refuse hay for a week",
        "The lead mare instantly loses her status",
        "High risk of injury from unresolved pecking order",
        "The horses forget how to graze together"
      ],
      correctIndex: 2,
      explanation: "Structured integration via visual contact over a fence, gradual pairing with one or two calm herd members, and plenty of escape space prevents severe kick injuries.",
      exp: "Structured integration via visual contact over a fence, gradual pairing with one or two calm herd members, and plenty of escape space prevents severe kick injuries."
    },
    {
      cat: "pferde_verhalten",
      q: "What classical training principle calls for praising a horse immediately after mastering a demanding new step and ending on a high note?",
      a: [
        "The repetition rule",
        "The overload principle",
        "The endurance method",
        "Quit on a good note (stop at the best point)"
      ],
      correctIndex: 3,
      explanation: "Horses link the end of a session to what happened last: ending right after a successful step with a long rein and praise leaves the lesson positive and motivating.",
      exp: "Horses link the end of a session to what happened last: ending right after a successful step with a long rein and praise leaves the lesson positive and motivating."
    },
    {
      cat: "pferde_verhalten",
      q: "What purpose does walking a horse off ('cool-down') on a long rein serve after an intense workout?",
      a: [
        "Clearing lactate and gradually lowering pulse",
        "Building maximum muscle mass in the back",
        "Acclimating the horse to the next show",
        "Preventing laminitis after turnout"
      ],
      correctIndex: 0,
      explanation: "At least 10 to 15 minutes of calm walking lets heart rate, breathing, and body temperature fall smoothly, clears metabolic waste, and helps prevent muscle soreness.",
      exp: "At least 10 to 15 minutes of calm walking lets heart rate, breathing, and body temperature fall smoothly, clears metabolic waste, and helps prevent muscle soreness."
    },
    {
      cat: "pferde_verhalten",
      q: "What does the principle of 'varied weekly training design' stand for in horse conditioning?",
      a: [
        "Perfecting the exact same dressage test every day",
        "Mixing gymnastics, trails, poles, and rest days",
        "Riding intensely only once per week",
        "Completely changing riding disciplines every two days"
      ],
      correctIndex: 1,
      explanation: "Blending dressage gymnastics, trail rides on firm footing, pole work, groundwork, and relaxed recovery days keeps tendons resilient, muscles supple, and minds eager.",
      exp: "Blending dressage gymnastics, trail rides on firm footing, pole work, groundwork, and relaxed recovery days keeps tendons resilient, muscles supple, and minds eager."
    },
    {
      cat: "pferde_verhalten",
      q: "Which typical behavior do horses often show when turned onto fresh pasture or after prolonged stalling to burn off excess energy?",
      a: [
        "Immediately lying down for deep sleep",
        "Standing quietly at the entrance gate",
        "Exuberant bucking and galloping",
        "Hours of flehmen into the wind"
      ],
      correctIndex: 2,
      explanation: "Spontaneous zooming with bucks ('freshness') is natural play and release—if it happens excessively, it often signals insufficient daily free movement.",
      exp: "Spontaneous zooming with bucks ('freshness') is natural play and release—if it happens excessively, it often signals insufficient daily free movement."
    },
    {
      cat: "pferde_verhalten",
      q: "What classic physical sign on a horse's neck points to faulty training with a hollowed back and excessive hand pressure?",
      a: [
        "Arched crest/topline",
        "Clean throatlatch",
        "Free shoulder",
        "Overdeveloped underneck (ewe neck)"
      ],
      correctIndex: 3,
      explanation: "When a horse hollows its back and raises its head from pain, tension, or harsh reins ('deer neck'), it builds the wrong underside muscles instead of the carrying topline.",
      exp: "When a horse hollows its back and raises its head from pain, tension, or harsh reins ('deer neck'), it builds the wrong underside muscles instead of the carrying topline."
    },
    {
      cat: "pferde_verhalten",
      q: "What does riding master Gustav Steinbrecht's famous quote 'Ride your horse forward and set it straight' mean?",
      a: [
        "Fluid forward energy enables true straightening",
        "You must never ride on curved lines",
        "Fast galloping replaces every lateral exercise",
        "Young horses should only be ridden on trails"
      ],
      correctIndex: 0,
      explanation: "Steinbrecht's maxim from 'The Gymnasium of the Horse' (1886) captures the heart of horsemanship: without willing, relaxed forward energy from behind, no horse can become straight and load-bearing.",
      exp: "Steinbrecht's maxim from 'The Gymnasium of the Horse' (1886) captures the heart of horsemanship: without willing, relaxed forward energy from behind, no horse can become straight and load-bearing."
    },
    {
      cat: "pferde_verhalten",
      q: "How does a relaxed, healthy herd typically behave when most horses lie flat on the ground for deep sleep?",
      a: [
        "Every horse lies flat at the exact same time",
        "At least one horse stays standing on guard duty",
        "Foals stand sentry around the sleeping mares",
        "All horses crowd tightly in a circle"
      ],
      correctIndex: 1,
      explanation: "The herd's sentinel system protects vital REM sleep: horses take turns so at least one alert animal watches the surroundings—isolated single horses often suffer chronic sleep deprivation.",
      exp: "The herd's sentinel system protects vital REM sleep: horses take turns so at least one alert animal watches the surroundings—isolated single horses often suffer chronic sleep deprivation."
    },
    {
      cat: "pferde_verhalten",
      q: "What simple reason explains why horses often stand closely head-to-tail during heavy summer fly season?",
      a: [
        "They warm each other against cold wind",
        "They silently renegotiate herd hierarchy",
        "They swish flies off each other's faces",
        "They fall deeply asleep in that stance"
      ],
      correctIndex: 2,
      explanation: "The clever 'head-to-tail' partnership is true social teamwork: a horse cannot reach its own head with its tail, so two partners mutually fan annoying flies from each other's faces and eyes.",
      exp: "The clever 'head-to-tail' partnership is true social teamwork: a horse cannot reach its own head with its tail, so two partners mutually fan annoying flies from each other's faces and eyes."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("pferde_verhalten", DATA);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["pferde_verhalten"] = DATA;
  }
})();
