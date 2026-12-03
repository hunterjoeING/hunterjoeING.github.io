import { cabLessons, cabLessonPose } from './bb-cab-tour-data.js';
import { BIG_BOY_SPECS } from './specs.js';

const B = BIG_BOY_SPECS.layout.boiler;
export const rupture = [(B.fireboxFrontX + B.fireboxRearX) / 2, B.fireboxCrownY, 0];
export const ratedPressure = BIG_BOY_SPECS.thermo.ratedPressureBar;
const normalPressure = new Intl.NumberFormat('de-DE').format(ratedPressure);

export const explodedParts = [
  { id: 'domes', label: 'Dampf- und Sanddome', delta: [0, 9.4, -.35], anchor: [B.steamDomeX, 4.65, 0] },
  { id: 'boiler', label: 'Kessel und Feuerbüchse', delta: [-1.4, 5.9, -.8], anchor: [-3.6, 4.45, .35] },
  { id: 'smokebox', label: 'Rauchkammer', delta: [6.8, 3.5, 0], anchor: [8.2, 4.96, 0] },
  { id: 'cab', label: 'Führerhaus', delta: [-4, 3.6, -.25], anchor: [-12.0, 4.8, 0] },
  { id: 'tubes', label: 'Heizrohre und Überhitzer', delta: [.45, 2.85, 2.35], anchor: [2.4, 3.9, 0] },
  { id: 'pipes', label: 'Dampf- und Gelenkleitungen', delta: [0, .45, 5.9], anchor: [2, 1.65, 0] },
  { id: 'front', label: 'Vorderes Triebwerk', delta: [1.9, .18, -.95], anchor: [4.1, 1.32, .78] },
  { id: 'rear', label: 'Hinteres Triebwerk', delta: [-1.9, .12, -.37], anchor: [-5.0, 1.38, .82] },
  { id: 'frontCylinders', label: 'Zylinder', delta: [3.4, .45, 2.55], anchor: [9.18, 1.75, .85], parent: 'front' },
  { id: 'rearCylinders', delta: [.28, .5, 2.76] },
  { id: 'tender', label: 'Kohletender', delta: [-5.5, .15, 0], anchor: [-20, 4.28, 0] }
];

export const failureSteps = [
  {
    id: 'feed', title: 'Die Speisung bleibt aus', caption: 'Der Wasserspiegel fällt', section: true, seconds: 8,
    body: 'Der Kessel gibt laufend Dampf ab. Bleibt die Speisung aus, sinkt der Wasserspiegel weiter. Zwei unabhängige Speisewege geben der Besatzung eine Reserve, falls einer ausfällt.',
    eye: [-4.3, 5.65, 16.4], aim: [-5.2, 3.35, 0]
  },
  {
    id: 'glass', title: 'Der Pegel bleibt unbemerkt', caption: 'Leeres Glas · keine Gegenprobe', cab: 'water', seconds: 9,
    body: 'Die Gläser zeigen die Wasserlinie nur mit freien Anschlüssen. Ein zugesetzter Anschluss kann einen falschen Pegel vortäuschen. Die Probierhähne geben eine unabhängige Gegenprobe. In dieser Szene bleibt sie aus.'
  },
  {
    id: 'crown', title: 'Die Decke liegt trocken', caption: 'Rot markiert die überhitzte Stahlplatte', section: true, seconds: 8,
    body: 'Wasser nimmt am Blech Wärme auf und verdampft. Liegt die Feuerbüchsdecke frei, fehlt diese Kühlung. Der Stahl verliert Festigkeit und kann unter dem ganz normalen Kesseldruck nachgeben.',
    eye: [-8.4, 4.75, 8.8], aim: [rupture[0], B.fireboxCrownY - .38, 0]
  },
  {
    id: 'plug', title: 'Die Dampfwarnung bleibt aus', caption: 'Beispiel eines Schmelzpfropfens', section: true, seconds: 9,
    body: 'Bei manchen Dampfloks öffnet ein Schmelzpfropfen in der überhitzten Decke einen Weg für Dampf ins Feuer. Ablagerungen können seine Funktion beeinträchtigen. Hier bleibt die Warnung aus.',
    eye: [-8.7, 4.7, 4.5], aim: [rupture[0] + .3, B.fireboxCrownY - .08, .18]
  },
  {
    id: 'pressure', title: 'Der Druckschutz hat Grenzen', caption: 'Zeiger oberhalb des Betriebsdrucks', cab: 'pressure', seconds: 9,
    body: 'Beim Big Boy beträgt der Betriebsdruck ' + normalPressure + ' bar (300 psi). Sicherheitsventile lassen überschüssigen Dampf ab. Hier bleibt diese Entlastung aus und der Druck steigt zusätzlich. Die Ventile schützen vor Überdruck, die trockene Stahlplatte braucht weiterhin Wasser.'
  },
  {
    id: 'rupture', title: 'Der Kessel hebt ab', caption: 'Dampfrückstoß reißt den Kessel vom Rahmen', seconds: 7.5,
    body: 'Beim Bruch sackt der Druck ab und ein Teil des heißen Wassers verdampft sofort. Bei 100 °C nimmt Dampf pro Kilogramm etwa 1.600-mal so viel Raum ein wie flüssiges Wasser. Dieser Volumensprung erklärt die Wucht der Dampfwolke.',
    eye: [18, 24.7, 75], aim: [6.8, 8.6, 7.0]
  },
  {
    id: 'after', title: 'Mehrere Schutzschichten', caption: 'Unfallrekonstruktion im Modell',
    body: 'Wasserstandskontrollen und regelmäßige Inspektionen machen solche Unfälle selten. Wo Schmelzpfropfen verbaut sind, kommt eine zusätzliche Warnung hinzu. Die Szene ist ein Lehrbeispiel, kein Unfall der 4014.',
    eye: [17.5, 22.8, 81.5], aim: [8.6, 1.1, 8.5]
  }
];

export function failureView(step, mobile) {
  if (step.cab) return cabLessonPose(cabLessons.find(lesson => lesson.id === step.cab), mobile);
  const { eye, aim } = step;
  const scale = mobile ? (step.section ? 1.2 : step.id === 'after' ? 1.56 : 1.36) : 1;
  return { eye: eye.map((v, i) => aim[i] + (v - aim[i]) * scale), aim };
}
