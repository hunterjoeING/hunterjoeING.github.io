// English mirror quiz bank for "american_football_regeln" (75 questions: NFL rules, officials, positions & tactics)
(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;

  window.ArcadeQuizEngine.registerBankEn('american_football_regeln', [
    {
      q: "How many points does a team receive in the NFL for scoring a regular touchdown?",
      a: ["6 points", "7 points", "3 points", "4 points"],
      exp: "A touchdown is worth 6 points. The subsequent extra point (PAT) or two-point conversion is scored separately."
    },
    {
      q: "How many points is a successful field goal worth during live play?",
      a: ["3 points", "2 points", "4 points", "1 point"],
      exp: "A field goal from live play is always worth 3 points, regardless of distance."
    },
    {
      q: "What is a “safety,” and how many points does the defense earn on this rare play?",
      a: [
        "2 points for tackling the ball carrier in their own end zone",
        "3 points for intercepting a pass in the opponent's end zone",
        "1 point for blocking a punt near the line of scrimmage",
        "4 points for recovering a fumble past the goal line"
      ],
      exp: "When the ball carrier is downed in their own end zone, the defense gets 2 points plus possession via a free kick."
    },
    {
      q: "How many downs does the offense get by default to gain at least 10 yards?",
      a: ["4 downs", "3 downs", "5 downs", "2 downs"],
      exp: "If the offense gains 10 yards within 4 downs, it earns a new first down (four fresh attempts)."
    },
    {
      q: "What decision is a head coach making by going for a “two-point conversion” after a touchdown?",
      a: [
        "Attempting one play from the 2-yard line to reach the end zone",
        "Having the kicker attempt an extra-long 35-yard field goal",
        "Having the quarterback drop-kick the ball through the uprights",
        "Having the punter throw to the center on the goal line"
      ],
      exp: "Instead of kicking the PAT, the team runs or passes from the 2-yard line to try for 2 bonus points."
    },
    {
      q: "What is the ultra-rare “one-point safety” in official NFL rules?",
      a: [
        "A safety committed during an extra-point or conversion attempt",
        "A safety when the punter trips out the back of his own end zone",
        "A safety caused by a technical foul from the center at the goal line",
        "A safety awarded if the quarterback is fouled while kneeling"
      ],
      exp: "If a safety occurs during a PAT or two-point try, that extraordinary play is worth exactly 1 point."
    },
    {
      q: "From which yard line is the traditional NFL extra-point kick (PAT) snapped since the 2015 rule change?",
      a: ["The 15-yard line", "The 2-yard line", "The 20-yard line", "The 10-yard line"],
      exp: "To make the PAT more exciting, the NFL moved the snap back to the 15-yard line (about a 33-yard kick)."
    },
    {
      q: "What happens to possession immediately after a safety is scored?",
      a: [
        "The team that gave up the safety kicks the ball away via a free kick",
        "The scoring team automatically starts at its own 25-yard line",
        "A normal kickoff is taken from the opponent's 35-yard line",
        "Both teams flip a coin for the next offensive drive"
      ],
      exp: "After conceding a safety, the team must free-kick (usually punt) the ball to the opponent from its own 20-yard line."
    },
    {
      q: "What is the “line to gain” in American football?",
      a: [
        "The yard line the offense must reach for a first down",
        "The back boundary of the end zone where catches are legal",
        "The starting line where both teams align before each snap",
        "The dashed boundary marking the coaching box on the sideline"
      ],
      exp: "The line to gain marks the exact yard line the ball must cross to earn four new downs."
    },
    {
      q: "What is the line called where the ball sits before each play and both teams line up?",
      a: ["Line of Scrimmage", "Line of Engagement", "Neutral Battle Line", "Front Snap Border"],
      exp: "The line of scrimmage marks the ball's spot; the space spanning the ball's length is the neutral zone."
    },
    {
      q: "How long is a regulation American football field between the two goal lines (excluding the end zones)?",
      a: ["100 yards (~91.44 m)", "120 yards (~109.7 m)", "90 yards (~82.30 m)", "110 yards (~100.6 m)"],
      exp: "The main playing field is 100 yards long; adding two 10-yard end zones makes the full length 120 yards."
    },
    {
      q: "How deep is each end zone on a standard NFL field?",
      a: ["10 yards (~9.14 m)", "15 yards (~13.7 m)", "12 yards (~11.0 m)", "8 yards (~7.31 m)"],
      exp: "Each end zone is exactly 10 yards deep and spans the entire 53 1/3-yard width of the field."
    },
    {
      q: "What is the official width of an NFL football field in yards?",
      a: ["53 1/3 yards (160 feet)", "50 yards (150 feet wide)", "55 yards (165 feet wide)", "60 yards (180 feet wide)"],
      exp: "An NFL field is exactly 160 feet wide, which equals 53 1/3 yards (about 48.77 meters)."
    },
    {
      q: "What purpose do the hash marks serve on the field?",
      a: [
        "Marking the lateral limits for spotting the next snap",
        "Showing kickers the ideal angle for field-goal attempts",
        "Defining the protected zone for linebackers before a pass",
        "Marking where opponents are not allowed to be blocked"
      ],
      exp: "When a play ends outside the hash marks, the ball is spotted at the nearest hash mark for the next snap."
    },
    {
      q: "How does NFL hash-mark spacing compare to college football (NCAA)?",
      a: [
        "NFL hash marks are narrower (exact goalpost width)",
        "NFL hash marks are much wider apart than in college",
        "The NFL has no inner hash marks unlike college",
        "NFL hash marks are angled diagonally toward the sidelines"
      ],
      exp: "NFL hash marks are just 18 feet 6 inches apart (matching the goalposts), compared to 40 feet in college."
    },
    {
      q: "Which area of the field is known as the “Red Zone”?",
      a: [
        "The final 20 yards before the opponent's end zone",
        "The area between the two 40-yard lines at midfield",
        "The protected space around the quarterback in the pocket",
        "The sideline zone reserved for coaches and backups"
      ],
      exp: "Once an offense crosses the opponent's 20-yard line, it's in the Red Zone — tighter space where scoring matters most."
    },
    {
      q: "What role do the four orange foam pylons at each end-zone corner serve?",
      a: [
        "They mark the intersections of the goal line, end line, and sidelines",
        "They solely house audio beacons for referee signals",
        "They act as safety buffers for sideline photographers",
        "They indicate where a player may call for a fair catch"
      ],
      exp: "Pylons are in-bounds markers: if the ball hits or passes over the front pylon while controlled, it's a touchdown."
    },
    {
      q: "What is the idea behind a “football move” when judging a completed catch?",
      a: [
        "Time to perform an act common to the game after securing the ball",
        "The receiver must pin the ball with both hands against his chest",
        "The receiver must immediately run at least three yards forward",
        "The ball must be secured above shoulder height"
      ],
      exp: "After securing control and getting two feet down, the receiver must have time for a football move (step, tuck, turn, etc.)."
    },
    {
      q: "How many quarters make up a regulation NFL game, and how long is each quarter?",
      a: [
        "4 quarters of 15 minutes game clock",
        "2 halves of 40 minutes game clock",
        "4 quarters of 12 minutes game clock",
        "4 quarters of 20 minutes game clock"
      ],
      exp: "A regulation NFL game consists of four 15-minute quarters, totaling 60 minutes of game time."
    },
    {
      q: "What happens at the famous “two-minute warning” in the NFL?",
      a: [
        "The clock stops automatically with 2 minutes left in the 2nd and 4th quarters",
        "The referee blows full time and overtime starts immediately",
        "Both teams must use all remaining timeouts at once",
        "The leading team must call a pass on every play afterward"
      ],
      exp: "At 2:00 left in the 2nd and 4th quarters, the clock stops for an official timeout — originally to sync the stadium clock."
    },
    {
      q: "How many seconds are normally on the play clock between snaps?",
      a: [
        "40 seconds (or 25 after administrative stoppages)",
        "30 seconds (or 15 after administrative stoppages)",
        "45 seconds (or 20 after administrative stoppages)",
        "50 seconds (or 30 after administrative stoppages)"
      ],
      exp: "The offense typically gets 40 seconds after the previous play ends; hitting 0 triggers a delay-of-game penalty."
    },
    {
      q: "How many timeouts does each NFL team get per half?",
      a: ["3 timeouts", "2 timeouts", "4 timeouts", "1 timeout"],
      exp: "Each team gets 3 timeouts per half, which do not carry over into the second half or overtime."
    },
    {
      q: "Which of the following stops the regulation game clock in American football?",
      a: [
        "An incomplete forward pass",
        "A running back tackled in bounds after a 2-yard gain",
        "A completed pass caught over the middle",
        "A blocked punt picked up inside the hash marks"
      ],
      exp: "An incomplete pass stops the clock immediately, as do timeouts, penalties, and going out of bounds."
    },
    {
      q: "What is the dreaded “10-second runoff” in the NFL rulebook?",
      a: [
        "Automatic deduction of 10 seconds after certain late offensive penalties",
        "An optional timeout extension for the trailing team",
        "Extra time for officials to conduct a chain measurement",
        "A shortened play clock after a coach's challenge"
      ],
      exp: "If the offense commits a penalty (like a false start) with a running clock in the final 2 minutes of a half, 10 seconds run off."
    },
    {
      q: "Why does a quarterback hurriedly throw the ball straight into the ground right after the snap (“spike”)?",
      a: [
        "To legally stop the clock while sacrificing one down",
        "To draw a face-mask penalty on a rushing defender",
        "To prep the turf for a long field-goal attempt",
        "To force the defense into a substitution penalty"
      ],
      exp: "A spike counts as an incomplete pass and stops the clock immediately at the cost of a single down."
    },
    {
      q: "How many yards is the offense penalized for “offensive holding”?",
      a: ["10-yard loss", "5-yard loss", "15-yard loss", "20-yard loss"],
      exp: "Offensive holding is one of the most common fouls in football and pushes the offense back 10 yards."
    },
    {
      q: "How does NFL “defensive pass interference” fundamentally differ from the college rule?",
      a: [
        "In the NFL, it is a spot foul placed where the foul occurred",
        "In the NFL, it is always a fixed 10-yard penalty",
        "In the NFL, it automatically ejects the offending defender",
        "In the NFL, the referee may halve the yardage at discretion"
      ],
      exp: "In the NFL, defensive PI is a spot foul plus an automatic first down — even if it happens at the 1-yard line."
    },
    {
      q: "What is the standard penalty for a “false start” by an offensive player before the snap?",
      a: ["5-yard loss", "10-yard loss", "15-yard loss", "Loss of down with no yardage"],
      exp: "A false start is a dead-ball foul (whistled dead immediately) that costs the offense 5 yards."
    },
    {
      q: "What distinguishes a defensive “neutral zone infraction” from plain “offside”?",
      a: [
        "In a neutral zone infraction, a defender's jump causes an offensive lineman to flinch",
        "Offside is always blown dead before the ball is snapped",
        "Neutral zone infractions apply only to safeties and cornerbacks",
        "Offside carries a 15-yard penalty and automatic ejection"
      ],
      exp: "If a defender jumps across and makes an offensive lineman react, it's whistled dead immediately; offside often allows a free play."
    },
    {
      q: "When do officials call “intentional grounding” on a quarterback?",
      a: [
        "Throwing the ball away with no eligible receiver nearby to avoid a sack in the pocket",
        "Intentionally throwing a backward pass that no teammate catches",
        "Accidentally dropping the ball on a running-back handoff",
        "Kicking the ball away voluntarily on third down"
      ],
      exp: "If a QB stays inside the tackle box and throws to no realistic receiver to avoid a sack, it's intentional grounding."
    },
    {
      q: "What happens if a quarterback commits intentional grounding inside his own end zone?",
      a: [
        "The defense is automatically awarded a safety (2 points)",
        "The ball is spotted at the 1-yard line and the down replays",
        "The offense forfeits possession on the spot",
        "The quarterback must sit out the rest of the quarter"
      ],
      exp: "Intentional grounding in the QB's own end zone automatically results in a safety (2 points plus possession)."
    },
    {
      q: "What yardage penalty is assessed for “roughing the passer” and similar personal fouls?",
      a: [
        "15 yards plus an automatic first down",
        "10 yards without an automatic first down",
        "20 yards plus an automatic first down",
        "5 yards and replay of the down"
      ],
      exp: "Personal fouls like roughing the passer, unnecessary roughness, and facemasks cost 15 yards and grant a first down."
    },
    {
      q: "What is an illegal “horse-collar tackle”?",
      a: [
        "Pulling a ball carrier down by the inside back collar or shoulder pads",
        "Blocking an unsuspecting opponent below the knees from the side",
        "Pinning an opponent's helmet between both thighs",
        "Grabbing the hip jersey while tripping from the front"
      ],
      exp: "Made notorious by Roy Williams, this dangerous grab risks severe knee/ankle injury and carries a 15-yard penalty."
    },
    {
      q: "What penalty is called for an “illegal formation” (e.g., fewer than 7 players on the line of scrimmage)?",
      a: ["5-yard loss", "10-yard loss", "15-yard loss", "Loss of down with no yardage"],
      exp: "The offense must have at least 7 players on the line of scrimmage at the snap; missing one costs 5 yards."
    },
    {
      q: "What separates an “illegal shift” from “illegal motion”?",
      a: [
        "In a shift, multiple players move and fail to stay set for 1 full second before the snap",
        "Illegal motion can only be called on tight ends and running backs",
        "An illegal shift is a dead-ball foul whistled dead pre-snap",
        "Illegal motion always costs a loss of down"
      ],
      exp: "When multiple players shift, all must freeze for 1 full second; only one player may stay in legal motion parallel or backward."
    },
    {
      q: "What does a referee penalize with a “taunting” flag?",
      a: [
        "Mocking or provoking an opposing player in an unsportsmanlike way",
        "Calling tactical plays from the coaching box",
        "Slowly handing the ball back to an official",
        "Wearing non-regulation socks or cleats"
      ],
      exp: "Taunting carries a strict 15-yard unsportsmanlike penalty in the NFL, and two in one game lead to ejection."
    },
    {
      q: "What is an illegal “chop block” in American football?",
      a: [
        "A low block on a defender who is already engaged high by a teammate",
        "Punching the chest plate of a defensive lineman",
        "Diving knees-first into an opposing punter",
        "Shoving the center immediately after the snap"
      ],
      exp: "High-low combo blocks put defenders at severe risk of knee injuries, so they draw a 15-yard penalty."
    },
    {
      q: "When is a forward pass ruled an “illegal forward pass”?",
      a: [
        "When thrown after the passer has crossed the line of scrimmage",
        "When caught by a tight end who reported eligible",
        "When tipped in flight by a defensive pass rusher",
        "When pushed forward by the quarterback with both hands"
      ],
      exp: "Only one forward pass is permitted per play, and it must be released from behind the line of scrimmage."
    },
    {
      q: "Which position serves as the primary leader and field general of the offense?",
      a: ["Quarterback (QB)", "Middle Linebacker (MLB)", "Center (C)", "Wide Receiver (WR)"],
      exp: "The quarterback calls plays in the huddle, takes the snap, and distributes the ball via handoff or pass."
    },
    {
      q: "Why is the left tackle considered a premium protector for a right-handed quarterback?",
      a: [
        "Protecting the QB's blind side from unseen pass rushers",
        "He is the only lineman allowed to catch end-zone passes",
        "He automatically takes over snapping if the center is hurt",
        "He dictates the running-back lane against the defensive front"
      ],
      exp: "A right-handed QB turns toward the right to throw, leaving his left flank blind — making the left tackle immensely valuable."
    },
    {
      q: "Which five players make up a standard offensive line (O-line)?",
      a: [
        "Center, two guards, and two tackles",
        "Quarterback, two running backs, and two wide receivers",
        "Three tight ends and two fullbacks",
        "Two defensive ends and three defensive tackles"
      ],
      exp: "The standard O-line comprises the center in the middle, flanked by two guards and two outer tackles."
    },
    {
      q: "What dual role defines the modern “tight end” (TE)?",
      a: [
        "Physical blocker on the line and pass catcher downfield",
        "Alternating between quarterback and kicking-team duties",
        "Defending the edge and handling all team punts",
        "Snapping on field goals then sprinting down as a gunner"
      ],
      exp: "Modern tight ends like Travis Kelce or Rob Gronkowski are athletic hybrids who block for the run and catch touchdowns."
    },
    {
      q: "Which defensive position is often nicknamed the “quarterback of the defense”?",
      a: ["Middle Linebacker (MLB)", "Strong Safety (SS)", "Defensive End (DE)", "Cornerback (CB)"],
      exp: "The middle linebacker (“Mike”) aligns the defense, calls adjustments, and usually wears the helmet radio."
    },
    {
      q: "How does a “free safety” typically differ from a “strong safety”?",
      a: [
        "Free safety plays deep center field; strong safety plays closer to the line",
        "Free safeties cannot tackle; strong safeties can only intercept",
        "Free safeties play exclusively on field-goal attempts",
        "Strong safeties always shadow the smallest wide receiver"
      ],
      exp: "The strong safety aligns toward the tight-end (“strong”) side to help vs. the run; the free safety patrols deep as the last line."
    },
    {
      q: "Which jersey numbers historically marked offensive linemen as ineligible receivers?",
      a: ["Numbers 50 to 79", "Numbers 1 to 19", "Numbers 80 to 89", "Numbers 20 to 49"],
      exp: "Players wearing 50–79 cannot catch forward passes unless they report as eligible to the referee before the snap."
    },
    {
      q: "What does it mean when the referee announces: “Number 74 has reported as eligible”?",
      a: [
        "An offensive lineman has declared himself an eligible pass receiver",
        "A defender announces plans to block the next kick",
        "A substitute entered after the normal window closed",
        "A player is waiving a piece of protective gear"
      ],
      exp: "By reporting eligible, a tackle can line up on the end of the formation and legally catch a forward pass."
    },
    {
      q: "Which special-teams specialist executes the punt?",
      a: ["Punter", "Placekicker", "Long Snapper", "Gunner"],
      exp: "The punter drops and kicks the ball deep downfield when the offense gives up possession on fourth down."
    },
    {
      q: "What is the primary job of a “gunner” on the punt team?",
      a: [
        "Fast outside player who sprints downfield to stop the returner",
        "Blocking the incoming edge rusher off the line",
        "Snapping the ball cleanly to the punter's hands",
        "Distracting the opposing quarterback on the sideline"
      ],
      exp: "Gunners line up wide and sprint flat-out to tackle the returner the moment he catches the punt."
    },
    {
      q: "What is a “nickel defense”?",
      a: [
        "A formation using 5 defensive backs (an extra cornerback)",
        "A front with exactly 5 defensive tackles on the line",
        "A kicking unit with 5 blockers protecting the kicker",
        "A defense used strictly in the final five minutes"
      ],
      exp: "Named after the 5-cent nickel, it brings 5 defensive backs onto the field instead of the base 4 to counter passing sets."
    },
    {
      q: "How many defensive backs are on the field in a “dime defense”?",
      a: ["6 defensive backs", "7 defensive backs", "5 defensive backs", "8 defensive backs"],
      exp: "Two nickels make a dime (10 cents): a dime package deploys 6 defensive backs in obvious passing situations."
    },
    {
      q: "What is a defensive “blitz” in American football?",
      a: [
        "Linebackers or safeties unexpectedly rushing forward after the QB",
        "All defenders dropping back to the goal line together",
        "The kicker driving a hard squib kick along the turf",
        "Every defender switching simultaneously into man coverage"
      ],
      exp: "A blitz sends extra rushers beyond the standard four linemen to hurry or sack the quarterback."
    },
    {
      q: "What is the core idea behind a “play-action pass”?",
      a: [
        "The QB fakes a handoff to the running back before throwing downfield",
        "The QB immediately pitches to the kicker for a drop kick",
        "Two receivers cross routes to block the referee's view",
        "The center snaps the ball straight to the outside receiver"
      ],
      exp: "The run fake pulls linebackers and safeties forward, opening up passing lanes behind them."
    },
    {
      q: "What does the modern offensive acronym “RPO” stand for?",
      a: [
        "Run-Pass Option (the QB decides run vs. pass after the snap)",
        "Return-Punt Order (fixed substitution chart for kickoffs)",
        "Right-Pocket Operation (a pass designed strictly to the right)",
        "Redzone-Protection Offensive (a special goal-line block)"
      ],
      exp: "On an RPO, the QB reads a key defender after the snap: if he crashes the run, the QB fires a quick pass."
    },
    {
      q: "What characterizes a classic “screen pass”?",
      a: [
        "A short pass behind a moving wall of offensive linemen",
        "A 50+ yard bomb straight into the end zone",
        "A pass thrown above the stadium's giant video board",
        "A play pre-approved on a tablet by two coaches"
      ],
      exp: "On a screen, the O-line invites pass rushers past them, then slides out in front of the receiver to clear a convoy."
    },
    {
      q: "What is a “Hail Mary” in football slang?",
      a: [
        "A desperate last-second deep throw into the end zone",
        "A perfectly placed onside kick late in regulation",
        "A coach's prayer before a game-winning field goal",
        "The quarterback kneeling in his own end zone to run clock"
      ],
      exp: "Roger Staubach popularized the phrase in 1975, saying he threw up a prayer before his game-winning TD pass."
    },
    {
      q: "How does a returner signal for a “fair catch” on a punt or kickoff?",
      a: [
        "Waving one outstretched arm clearly back and forth overhead",
        "Dropping his helmet and turning his back to the kicker",
        "Kneeling on both knees before the ball hits the ground",
        "Shouting 'Stop!' three times toward the nearest official"
      ],
      exp: "Waving waives the right to return the ball, protecting the catcher from hits; play starts where he catches it."
    },
    {
      q: "What condition must an “onside kick” meet before the kicking team can legally recover it?",
      a: [
        "The ball must travel at least 10 yards or be touched by an opponent",
        "The ball must fly at least 25 yards before touching down",
        "An opponent must deflect the ball out of bounds",
        "The ball must bounce exactly three times off the turf"
      ],
      exp: "The ball becomes live for the kicking team once it travels 10 yards — or sooner if an opponent touches it."
    },
    {
      q: "What is the difference between a “fumble” and an “interception”?",
      a: [
        "A fumble is losing a live ball after control; an interception is catching an opponent's pass",
        "Only the offense can recover a fumble; only defense can intercept",
        "An interception scores 6 automatically; a fumble is a 2-point safety",
        "Fumbles occur only on kickoffs; interceptions only in the final 2 minutes"
      ],
      exp: "Dropping a ball after establishing control creates a live fumble; picking off a forward pass in flight is an interception."
    },
    {
      q: "What is a “touchback” after a punt or kickoff into the end zone?",
      a: [
        "The ball is downed/rolls out in the end zone; offense starts at a fixed yard line",
        "The kicker automatically gets a second kick attempt",
        "The defending team gets 2 points and possession",
        "Play halts and both teams immediately swap sides"
      ],
      exp: "A touchback ends the play dead and spots the receiving offense at the 20-, 25-, or 30-yard line depending on the kick."
    },
    {
      q: "What is special about a “lateral pass” (backward pass) in American football?",
      a: [
        "It may be thrown backward unlimited times from anywhere on the field",
        "It is only legal behind your own 10-yard line on first down",
        "It must be announced via hand signal beforehand",
        "Only the fullback may throw one to the quarterback"
      ],
      exp: "Unlike forward passes, backward or lateral passes are unlimited — but if dropped, they remain live as fumbles!"
    },
    {
      q: "What is the “victory formation” (kneel-down)?",
      a: [
        "The quarterback kneels right after the snap to run out the clock safely",
        "All 11 players line up at midfield to congratulate the opponent",
        "The offense forms a circle to celebrate the final touchdown",
        "The head coach walks onto the field with arms raised early"
      ],
      exp: "When the opponent has no timeouts left, taking a knee lets the clock expire with zero fumble or injury risk."
    },
    {
      q: "What is the goal of a quarterback's “hard count” at the line of scrimmage?",
      a: [
        "Using cadence changes and pauses to draw the defense offside",
        "Loudly counting down the play clock for teammates",
        "Sending a secret signal for an upcoming coach's challenge",
        "Telling the center to snap the ball extra hard"
      ],
      exp: "Varying cadence (“Omaha!”, “Blue 80 — Hut!”) tries to trick anxious pass rushers into jumping early."
    },
    {
      q: "What is an “audible” in football?",
      a: [
        "Changing the called play verbally right at the line of scrimmage",
        "A coach shouting loudly at an official from the sideline",
        "The stadium announcer reading the attendance figure",
        "The buzzer signaling the two-minute warning"
      ],
      exp: "When a QB spots a mismatch or blitz look before the snap, he calls out an audible to switch into a better play."
    },
    {
      q: "How does a “draw play” fool the defense?",
      a: [
        "The offense shows pass before handing the ball late to the runner",
        "Two quarterbacks pass the ball back and forth behind the line",
        "The O-line lets everyone through hoping for a holding flag",
        "The running back stops at the goal line and pitches to the kicker"
      ],
      exp: "By faking pass protection, the O-line draws aggressive pass rushers upfield, opening lanes underneath for the back."
    },
    {
      q: "What defines the iconic “Tampa 2” defense popularized by Tony Dungy?",
      a: [
        "A Cover-2 zone where the middle linebacker drops deep down the middle",
        "An aggressive 8-man box blitzing both safeties constantly",
        "Pure man coverage with zero pass rushers attacking the line",
        "A scheme asking defensive tackles to cover wide receivers"
      ],
      exp: "Two safeties split the deep halves outside while the middle linebacker (the “Urlacher role”) patrols the deep middle."
    },
    {
      q: "How many on-field officials work an official NFL game?",
      a: [
        "7 officials (led by the Referee in the white hat)",
        "4 officials (two on the lines and two deep)",
        "5 officials (matching the five O-linemen)",
        "9 officials (including two behind the goalposts)"
      ],
      exp: "The on-field crew has 7 officials; only the lead Referee wears a white cap (the other six wear black)."
    },
    {
      q: "How does an NFL head coach signal a replay challenge?",
      a: [
        "Throwing a red challenge flag onto the field",
        "Throwing a yellow flag onto the field",
        "Pressing a red emergency button on the bench",
        "Forming a large 'T' with both index fingers"
      ],
      exp: "Head coaches throw a red challenge flag; yellow flags belong exclusively to officials calling penalties."
    },
    {
      q: "What does a team lose if its coach's replay challenge is unsuccessful?",
      a: ["One timeout", "10 yards on the next snap", "Post-game interview rights", "First down on the next drive"],
      exp: "Losing a challenge costs one charged timeout — and a coach cannot challenge if the team has zero timeouts left."
    },
    {
      q: "Are coaches allowed to throw a red challenge flag inside the final two minutes of a half?",
      a: [
        "No, all reviews in that window come from the replay booth automatically",
        "Yes, provided the team still has at least two timeouts",
        "Yes, though a failed challenge costs an extra 15 yards",
        "Only if an official missed a personal foul beforehand"
      ],
      exp: "After the two-minute warning and in overtime, every review is initiated automatically by the booth — no red flags allowed."
    },
    {
      q: "What key change took effect for NFL playoff overtime starting in 2022?",
      a: [
        "Both teams are guaranteed at least one possession, even after an opening touchdown",
        "The game ends immediately on the first field goal (sudden death)",
        "Overtime is settled by a 45-yard field-goal shootout",
        "Teams must play 7-on-7 with no defensive line"
      ],
      exp: "After criticism of coin-toss luck, playoff overtime now guarantees each team at least one offensive drive."
    },
    {
      q: "What happens in the NFL regular season if a game is still tied after 10 minutes of overtime?",
      a: [
        "The game officially ends in a tie",
        "A second 15-minute overtime period begins",
        "The team with more total yards is declared winner",
        "Both quarterbacks enter a passing accuracy contest"
      ],
      exp: "Regular-season games cap at one 10-minute overtime and can end tied; playoff games continue until someone wins."
    },
    {
      q: "What is the rare “fair catch kick” in the NFL rulebook?",
      a: [
        "An uncontested free field-goal attempt from the spot of a fair catch with no snap",
        "A clearance kick thrown by the QB as time expires",
        "A kickoff pushed 15 yards forward after a fair catch",
        "A special kick worth 4 points on the scoreboard"
      ],
      exp: "After a fair catch, a team can elect a free kick through the uprights — worth 3 points just like a regular field goal!"
    },
    {
      q: "What is the job of the sideline “chain gang”?",
      a: [
        "Measuring with a 10-yard chain to confirm whether a first down was gained",
        "Carrying injured players off the field on stretchers",
        "Guarding the end-zone pylons from fans",
        "Tracking completed passes for the box score"
      ],
      exp: "Two crew members hold the 10-yard sticks and a third marks the clip; close calls bring the chains onto the field."
    },
    {
      q: "Why do NFL players often wear black grease under their eyes (“eye black”)?",
      a: [
        "To reduce distracting glare from the sun and stadium floodlights",
        "As a required badge for defensive linemen",
        "To look more intimidating during face-offs",
        "To stop mouthguards from slipping when sweating"
      ],
      exp: "The dark strips absorb light so sunlight and floodlights don't reflect off cheekbones into a player's eyes."
    },
    {
      q: "What happens if a showboating player drops the ball just before crossing the goal line?",
      a: [
        "It's a fumble; if it rolls out of the end zone, it's a touchback for the defense",
        "The touchdown still counts if his feet were inside the end zone",
        "Officials assess a 5-yard delay-of-game penalty",
        "The play is whistled dead and replayed from the 1-yard line"
      ],
      exp: "Dropping the ball early is a costly fumble — and if it rolls out of the opponent's end zone, the other team gets it via touchback!"
    }
  ]);
})();
