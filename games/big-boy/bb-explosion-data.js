import { cabLessons, cabLessonPose } from './bb-cab-tour-data.js';
import { BIG_BOY_SPECS } from './specs.js';

const b = BIG_BOY_SPECS.layout.boiler;
export const rupture = [(b.fireboxFrontX + b.fireboxRearX) / 2, b.fireboxCrownY, 0];
export const ratedPressure = BIG_BOY_SPECS.thermo.ratedPressureBar;
export const ignition = 25;
export const duration = 51;

// Effect seconds run more slowly during the pressure pulse and closing shot.
export function blastClockAt(seconds) {
  const age = Math.max(0, seconds - ignition);
  return age - .44 * Math.min(1, age / .8) - .67 * Math.max(0, seconds - 44);
}

export const prevention = [
  'Wasserstand mit einer unabhängigen Anzeige gegenprüfen.',
  'Beide Speisewege regelmäßig auf Funktion prüfen.',
  'Deckenblech, Stehbolzen und Sicherheitseinrichtungen untersuchen.',
  'Bei unklarem Wasserstand den Betrieb nach den Sicherheitsvorschriften einstellen.'
];

export const failureSteps = [
  {
    at: 0,
    id: 'feed',
    title: 'Wasser zu niedrig',
    kicker: 'Red Butte · Ein Gedankenexperiment',
    body: 'Der Kessel gibt Dampf ab. Über der Feuerbüchse schrumpft das schützende Wasserpolster.',
    section: true,
    eye: [-4.85, 5.12, 6.35],
    aim: [-8.23, 3.21, 0]
  },
  {
    at: 4,
    id: 'glass',
    title: 'Das Glas täuscht',
    kicker: 'Führerstand · Wasserstand',
    body: 'Ein zugesetzter Anschluss kann einen scheinbar beruhigenden Pegel festhalten.',
    cab: 'water'
  },
  {
    at: 8,
    id: 'injector',
    title: 'Der Injektor streikt',
    kicker: 'Speisung · Reserve fällt aus',
    body: 'Ein Dampfstrahl kann Wasser gegen den Kesseldruck fördern. Hier bleibt auch der zweite Speiseweg aus.',
    eye: [-13.6, 2.35, 4.2],
    aim: [-11.35, 2.19, 1.14]
  },
  {
    at: 12,
    id: 'crown',
    title: 'Die Decke glüht',
    kicker: 'Feuerbüchse · Kühlung fehlt',
    body: 'Freiliegendes Deckenblech verliert Festigkeit. Schon normaler Betriebsdruck kann es jetzt überfordern.',
    section: true,
    eye: [-4.85, 5.12, 6.35],
    aim: [-8.23, 3.21, 0]
  },
  {
    at: 16,
    id: 'plug',
    title: 'Der Zinnkern schmilzt',
    kicker: 'Schmelzpfropfen · Lehrbeispiel',
    body: 'Der Bronzekörper bleibt im Gewinde. Durch seine frei gewordene Bohrung zischt Dampf ins Feuer. Das warnt die Mannschaft, ersetzt aber kein Kühlwasser.',
    section: true,
    eye: [-10.38, 3.12, .91],
    aim: [-9.05, 3.44, -.45]
  },
  {
    at: 19,
    id: 'pressure',
    title: 'Im roten Bereich',
    kicker: 'Führerstand · 300 psi Betriebsdruck',
    body: 'Der Zeiger zittert. Ein Sicherheitsventil klemmt, während die übrigen Ventile hörbar abblasen.',
    cab: 'pressure'
  },
  {
    at: 22,
    id: 'valves',
    title: 'Dampf schlägt durch',
    kicker: 'Kesselscheitel · Entlastung',
    body: 'Die Pfeife spricht an. Auch entweichender Dampf bringt das fehlende Kühlwasser nicht zurück.',
    eye: [-3, 7, -10],
    aim: [-5, 4.4, 0]
  },
  {
    at: ignition,
    id: 'rupture',
    title: 'Die Decke reißt',
    kicker: 'Drucksturz · bis zum 1.600-fachen Volumen',
    body: 'Ein Teil des heißen Wassers verdampft schlagartig. Bei 100 °C füllt ein Kilo Dampf rund 1.600 Liter.',
    eye: [7, 9, -35],
    aim: [-3, 4, 1]
  },
  {
    at: 28,
    id: 'impact',
    title: 'Der Kessel schlägt ein',
    kicker: 'Aufprall · Sand und Stahl',
    body: 'Der Druckstoß trennt den Tender ab. Kessel und Rahmen folgen jetzt verschiedenen Bahnen.',
    eye: [45, 7, -10],
    aim: [26, 2, 17]
  },
  {
    at: 30.7,
    id: 'tender',
    title: 'Die Zugstange ist ab',
    kicker: 'Tender · Kohle auf dem Gleisbett',
    body: 'Der Tender ist aus dem Gleis gedrückt. Die Vorderwand seines Kohlenkastens hat sich in Falten gelegt.',
    eye: [-35, 5.4, -12],
    aim: [-28, 2.4, -1.7]
  },
  {
    at: 33,
    id: 'running',
    title: 'Stahl auf Stahl',
    kicker: 'Auslauf · gebrochene Kuppelstangen',
    body: 'Die Triebwerke rollen weiter. Lose Stangenenden schlagen auf die Schienen.',
    eye: [25, 4, -21],
    aim: [10, 1.5, 0]
  },
  {
    at: 36.8,
    id: 'wheel',
    title: 'Ein Rad läuft weiter',
    kicker: 'Auslauf · letzte Umdrehungen',
    body: 'Auch ein freies Rad trägt Bewegungsenergie mit. Im Sand kommt es schließlich zur Ruhe.',
    eye: [42, 5, -25],
    aim: [30, 1, -9]
  },
  {
    at: 44,
    id: 'embers',
    title: 'Über Red Butte',
    kicker: 'Abendlicht · Zeitlupe',
    body: 'Verstreute Kohle glüht weiter. Funken haben das Depot und zwei Läden in Red Butte erreicht.',
    eye: [-31, 16, 44],
    aim: [-5, 4, 10]
  },
  {
    at: duration,
    id: 'after',
    title: 'Das Inferno',
    kicker: 'Lehrbeispiel · kein Unfall der 4014',
    body: prevention.join(' '),
    eye: [-35, 18, 46],
    aim: [-5, 4, 10]
  }
];

export function stepAt(time) {
  return failureSteps.findLast((step) => step.at <= time) ?? failureSteps[0];
}

export function failureView(step, mobile) {
  if (step.cab)
    return cabLessonPose(
      cabLessons.find((lesson) => lesson.id === step.cab),
      mobile
    );
  const { eye, aim } = step,
    scale = mobile && step.id !== 'plug' ? (step.section ? 1.12 : 1.38) : 1;
  return { eye: eye.map((v, i) => aim[i] + (v - aim[i]) * scale), aim };
}

export const accidentHistory = [
  'Echt passiert? Bei keiner der 25 Big Boys, gebaut 1941 und 1944. Diese Szene ist ein Lehrbeispiel.',
  'Louviers, Colorado · 19. Oktober 1952. Bei 15 mph explodierte der Kessel der Denver & Rio Grande Western 3703. Er wurde vom Fahrwerk gerissen. Laut Untersuchungsbericht war die Feuerbüchsdecke durch Wassermangel überhitzt. Vier Menschen im Führerhaus starben.',
  'Gardners, Pennsylvania · 16. Juni 1995. Bergauf blieb die Speisepumpe der Ausflugslok 1278 rund zehn Minuten abgeschaltet. Das Wasser sank unter die Decke, die daraufhin versagte. Dampf und Feuer schossen durch die Feuertür ins Führerhaus. Drei Männer wurden schwer verbrüht. Die 310 Fahrgäste blieben unverletzt.'
];
