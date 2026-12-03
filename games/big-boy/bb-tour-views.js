export const slideAim = [3.74, 1.69, 0];
// Optional detail cameras within a station. All coordinates are locomotive metres.
export const views = {
  firebox: [
    {label:'Rost und Feuergewölbe',focus:'firebox'},
    {label:'Schmelzpfropfen',focus:'fusible',eye:[-9.78,3.54,.87],aim:[-9.25,3.84,-.115],
      text:'Eine kleine Portion Weichmetall wacht über viele Tonnen Stahl. Wasser kühlt den in die Feuerbüchsdecke geschraubten Bronzekörper. Liegt die Decke trocken, kann der Zinnkern schmelzen. Dampf schießt durch die Bohrung ins Feuer und warnt die Mannschaft.'}
  ],
  concept: [
    { label: 'Drehzapfen', focus: 'hinge' },
    {
      label: 'Gleitlager',
      focus: 'bearing',
      eye: [4.9, 1.52, 2.52],
      aim: [4.2, 2.01, 0.51],
      text: 'Die breite Gleitfläche unter dem Kessel lässt den vorderen Rahmen seitlich ausweichen.'
    },
    { label: 'Gesamtüberblick', focus: 'overview' }
  ],
  four_cylinders: [
    { label: 'Kugelgelenk', focus: 'joint' },
    {
      label: 'Schieberohr',
      focus: 'joint-slide',
      eye: [3.02, 1.25, 2.24],
      aim: slideAim,
      text: 'Das Schieberohr bewegt sich in der Außenhülse. Die Kugelsitze erlauben, dass das Rohr beim Ausschwenken seinen Winkel ändert.'
    },
    {
      label: 'Vordere Zylinder',
      focus: 'joint-cylinders',
      part: 'cylinders_front',
      eye: [8.95, 1.86, 4.2],
      aim: [7.52, 1.43, 0.57]
    },
    {
      label: 'Hintere Zylinder',
      focus: 'joint-cylinders',
      part: 'cylinders_rear',
      eye: [-0.1, 1.84, 4.22],
      aim: [-1.42, 1.4, 0.61]
    }
  ],
  generator: [
    { label: 'Turbine & Dynamo', focus: 'generator' },
    {
      label: 'Leitungsnetz',
      focus: 'generator',
      eye: [-4.6, 9.3, -34.5],
      aim: [-8.6, 2.85, 0],
      overviewWidth: 42,
      text: 'Blau folgt dem Hilfsdampf, Gold dem elektrischen Leitungsnetz. An der Kupplung führt ein bewegliches Kabel zum Tenderrücklicht.'
    }
  ],
  tender: [
    { label: 'Vorräte', focus: 'tender' },
    {
      label: 'Förderschnecke',
      focus: 'tender',
      eye: [-16.5, 2.68, 4.27],
      aim: [-17.35, 2.32, -0.32],
      text: 'Die Schnecke läuft im Trog. Ihr gelenkiger Übergang führt die Kohle vom Tender zum Verteilertisch.'
    },
    {
      label: 'Speisewasser',
      focus: 'tender',
      eye: [-2.5, 7.4, 29.5],
      aim: [-6.25, 2.65, 0.2],
      overviewWidth: 34,
      text: 'Blau markiert das Wasser aus dem Tender. Es gelangt durch den Schlauch zur Speisepumpe und in den Vorwärmer. Grün führt das erwärmte Wasser über das Speiseventil in den Kessel.'
    },
    {
      label: 'Sicherheitsventile',
      focus: 'safety',
      part: 'boiler_superheater',
      eye: [-5.45, 5.28, 1.72],
      aim: [-4.51, 4.74, 0],
      text: 'Bei geschlossenem Regler sinkt die Dampfabnahme. Oberhalb von 20,7 bar heben die Sicherheitsventile ab und lassen Dampf entweichen.'
    },
    {
      label: 'Zylinderhähne',
      focus: 'drains',
      part: 'cylinders_front',
      eye: [9.42, 1.67, 4.47],
      aim: [7.89, 0.83, 0.98],
      text: 'Beim Anfahren öffnen die Zylinderhähne. Sie lassen Kondenswasser entweichen, ehe der Kolben es am Zylinderdeckel einschließen kann.'
    },
    {
      label: 'Sanden',
      focus: 'sand',
      eye: [5.58, 1.28, 4.28],
      aim: [5.08, 0.4, 0.73],
      text: 'Sand fällt vom Sanddom durch die beweglich angeschlossenen Rohre vor die Treibräder. Eine dünne Schicht auf dem Schienenkopf verbessert die Haftung.'
    },
    {
      label: 'Schmierpresse',
      focus: 'oil',
      part: 'lubricator',
      eye: [-1.04, 3.13, 3.13],
      aim: [-1.96, 2.43, 1.4],
      text: 'Die mechanische Schmierpresse dosiert mit jedem Hub Öl. Die goldenen Leitungen führen getrennt zu den Zylinderlaufbahnen und den Kolbenschiebern.'
    }
  ]
};
export const stationFocus = { firebox: 'firebox', superheater: 'superheat', piston_valve: 'piston', double_blastpipe: 'exhaust' };

const jointKey = [['#ff9b61', 'Kugelsitze und Außenhülse'], ['#83bacb', 'Schieberohr']];
const keys = {
  generator: [
    ['#65d6ff', 'Hilfsdampf'],
    ['#ffbe48', '32 V Gleichstrom']
  ],
  tender: [
    ['#56baff', 'Tenderwasser'],
    ['#46dea4', 'Warmes Speisewasser']
  ],
  superheat: [
    ['#56baff', 'Sattdampf · 216 °C'],
    ['#ff6549', 'Heißdampf · 395 °C']
  ],
  piston: [
    ['#ff6549', 'Einlass · Hochdruck'],
    ['#ffbf6a', 'Expansion'],
    ['#c5ceda', 'Auslass · Abdampf']
  ],
  joint: jointKey,
  'joint-slide': jointKey,
  'joint-cylinders': [['#ff6549', 'Frischdampf zum Zylinder']],
  exhaust: [
    ['#ff9249', 'Vorderes Triebwerk'],
    ['#56baff', 'Hinteres Triebwerk']
  ],
  oil: [['#ffcb59', 'Schmieröl']],
  sand: [['#e3bf84', 'Streusand']]
};

export function bindFlowLegend(element) {
  const ordinary = element.innerHTML;
  let previous;
  return (state) => {
    const focus = state.tourFocus,
      items = keys[focus];
    if (previous !== focus) {
      element.innerHTML = items
        ? items.map(([color, name]) => `<span><i style="background:${color}"></i>${name}</span>`).join('')
        : ordinary;
      previous = focus;
    }
    element.classList.toggle(
      'hidden',
      !items && !(state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway)
    );
  };
}
