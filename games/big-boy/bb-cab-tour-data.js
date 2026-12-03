import { instruments } from './bb-cab-instruments.js';
import { BIG_BOY_SPECS } from './specs.js';

const percent = new Intl.NumberFormat('de-DE', { style: 'percent', maximumFractionDigits: 1 });
const number = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });
const bar = (value) => number.format(value) + ' bar';
const water = (p) => 'Wasserstand ' + percent.format(p.cab.water);
const toggle = (id) => (p) => { p.cab[id] = !p.cab[id]; };
const position = (id) => (p) => p.cab[id] ? 'Offen' : 'Geschlossen';
const pressure = (p) => 'Leitung ' + bar(p.brake.pipe) + ' · Lokzylinder ' + bar(p.brake.engineBar);
const steam = (p, t) => 'Schieberkastendruck ' + bar(t.steamChestPressureBar);

const lessons = {
  throttle: ['Lokführer',
    'Der Regler bestimmt, wie viel Dampf vom Kessel zu den Zylindern strömt. Bei gleichmäßiger Fahrt spart ein weit offener Regler mit kurzer Füllung Dampf, weil weniger Druck am Ventil verloren geht und der Dampf länger im Zylinder arbeitet. Bei rascher Dampfentnahme und hohem Pegel kann Wasser aus dem Kessel mitgerissen werden. Das nennt man Priming.',
    'Regler öffnen', (p) => { p.throttle = .65; }, steam],
  reverser: ['Lokführer',
    'Die Umsteuerung legt über die Walschaerts-Steuerung Fahrtrichtung und Füllung fest, also wann beim Kolbenhub der Dampfeinlass schließt. Lange Füllung liefert beim Anfahren viel Zugkraft, solange die Räder haften. Bei kurzer Füllung dehnt sich dieselbe Dampfportion über einen größeren Teil des Hubs aus und liefert mehr Arbeit pro Kilogramm Dampf.',
    'Füllung zurücknehmen', (p) => { p.throttle = .45; p.cutoff = .25; }, (p) => 'Füllung ' + percent.format(p.cutoff)],
  automatic: ['Lokführer',
    'Weniger Luftdruck bedeutet hier mehr Bremse. Sinkt der Druck in der Hauptleitung, schicken die Steuerventile der Wagen Luft aus den Hilfsbehältern in die Bremszylinder. Das ist der Kniff der automatischen Westinghouse-Bremse. Reißt der Zug auseinander, entweicht Luft aus der Leitung und beide Zugteile bremsen selbsttätig.',
    'Betriebsbremsung', (p) => { p.brake.notch = 2; }, pressure],
  independent: ['Lokführer',
    'Die Zusatzbremse wirkt nur auf die Lok und kann sie beim Rangieren unabhängig vom Zug festhalten. Beim Anfahren am Hang hilft ihr dosiertes Lösen, die Lok beim Übergang von Brems- zu Zugkraft ruhig zu halten. Auf langer Talfahrt würde sie allein die Bremsarbeit auf wenige Räder konzentrieren und Klötze und Radreifen stark erhitzen.',
    'Lokbremse anlegen', (p) => { p.brake.independent = .85; }, pressure],
  pressure: ['Lokführer und Heizer',
    `Beim Big Boy lag der Betriebsdruck bei ${bar(BIG_BOY_SPECS.thermo.ratedPressureBar)}. Im Manometer biegt der Druck ein gekrümmtes Metallrohr auf und bewegt so den Zeiger. Der wassergefüllte Siphon darunter überträgt den Druck und hält heißen Dampf vom Messwerk fern. Sinkt der Zeiger unter Last, verbraucht die Lok gerade mehr Dampf, als das Feuer nachliefert.`,
    null, null, (p) => bar(p.boilerPressureBar)],
  air: ['Lokführer',
    'Beim Bremsen fällt der Druck in der Hauptleitung, während er im Lokbremszylinder steigt. Der eine Zeiger zeigt den Befehl für den Zug, der andere die Antwort der Lokbremse. Auch bei unverändertem Leitungsdruck kann der Zylinderzeiger steigen, wenn nur die Zusatzbremse wirkt.',
    'Zeiger bei Bremsung beobachten', (p) => { p.brake.notch = 3; }, pressure],
  reservoir: ['Lokführer',
    'Die dampfgetriebene Luftpumpe lädt den Hauptluftbehälter auf einen höheren Druck als die Zugleitung. Dieses Gefälle lässt beim Lösen wieder Luft durch die Leitung in die Hilfsbehälter der Wagen strömen. Folgen Bremsungen zu schnell aufeinander, kann den Wagen die Zeit zum Nachladen fehlen.',
    null, null, (p) => bar(p.brake.main)],
  steam: ['Heizer',
    'Ein hoher Dampfdruck kann auch Stillstand bedeuten. Klemmt die Förderschnecke, nimmt ihre Dampfmaschine kaum noch Dampf ab und der Druck vor ihr kann bis nahe an den Kesseldruck steigen. Der Zeiger im Modell zeigt nur den verfügbaren Druck im Stokerzweig.',
    'Stokerdampf absperren', (p) => { p.cab.stoker = false; }, (p) => bar(p.cab.stoker ? .63 * p.boilerPressureBar : 0)],
  water: ['Heizer',
    'Das Glas ist oben mit dem Dampfraum und unten mit dem Wasserraum verbunden und zeigt so den Pegel im Kessel. Für Gefällestrecken hatte der Big Boy ein tieferes Glas, weil der Pegel hinten absinkt. Wasser kühlt die Feuerbüchsdecke von oben. Fällt sie trocken, kann der Stahl unter Kesseldruck nachgeben und der Kessel explodieren.',
    'Wasser nachspeisen', (p) => { p.cab.feed = true; }, water],
  testCock: ['Heizer',
    'Ein verstopfter Anschluss kann im Glas einen falschen Wasserstand vortäuschen. Die Probierhähne haben eigene Öffnungen auf unterschiedlichen Höhen. Unter dem Wasserspiegel kommt Wasser, darüber Dampf. Bei manchen Dampfloks warnte zusätzlich ein Schmelzpfropfen, der bei freiliegender, überhitzter Feuerbüchsdecke Dampf ins Feuer entließ.',
    'Nächsten Probierhahn öffnen', (p) => { p.cab.testCock = (p.cab.testCock % 3) + 1; }, (p) => {
      const n = p.cab.testCock;
      return n ? (p.cab.water >= (n - 1) * .35 + .025 ? 'Wasser' : 'Dampf') + ' · ' + ['', 'unten', 'mittig', 'oben'][n] : 'Alle Hähne zu';
    }],
  injector: ['Besatzung',
    'Der Injektor speist den Kessel mit dessen eigenem Dampf. Ein schneller Dampfstrahl reißt Tenderwasser mit und kondensiert darin. In einem sich weitenden Rohr wird der Wasserstrahl langsamer und sein Druck steigt so weit, dass er das Speiseventil gegen den Kesseldruck aufdrückt.',
    'Injektor einschalten', toggle('injector'), water],
  feed: ['Heizer',
    'Das Modell zeigt die Speisung als Pumpe mit Vorwärmer. Beim Big Boy ließ der Elesco-Injektor den Abdampf der Zylinder im Speisewasser kondensieren. Das Wasser kam so schon warm am Kessel an. Ein Rückschlagventil verhindert, dass Kesselwasser in die Speiseleitung zurückströmt.',
    'Speisung vorführen', toggle('feed'), water],
  stoker: ['Heizer',
    'Der Kohlerost des Big Boy war mit rund 14 Quadratmetern so groß wie ein kleines Zimmer. Die Kohle dafür schob eine Förderschnecke bis zum Verteilertisch. Ihre Dampfmaschine fuhr im Tender mit.',
    'Kohleförderer schalten', toggle('stoker'), (p) => p.cab.stoker ? 'Stoker läuft' : 'Stoker hält'],
  jets: ['Heizer',
    'Die Schnecke liefert Kohle nur bis zur Feuerbüchse. Dampfstrahlen werfen sie vom Verteilertisch bis in die Ecken des Rosts. Durch kahle Stellen zieht Luft am Brennstoff vorbei, während ein zu dicker Kohlehaufen den Luftstrom bremst. Darum kommt es bei den Düsen auf die Verteilung an.',
    'Düsendampf schalten', toggle('jets'), position('jets')],
  door: ['Heizer',
    'Durch die Feuertür erkennt der Heizer kahle Stellen, Schlackeklumpen (Klinker) und Schäden am Feuergewölbe. Dosierte Zweitluft über dem Rost hilft, Rauchgase zu verbrennen. Ein Schwall kalter Luft kann Rohrwand und Feuerbüchse verspannen, Rohre undicht machen und Kesseldruck kosten. Darum öffnet der Heizer die Tür kurz mit Bläserzug, der die Flammen in der Feuerbüchse hält.',
    'Feuertür betätigen', toggle('door'), position('door')],
  whistle: ['Lokführer',
    'Ein Dampfstrahl versetzt die Luft in der Pfeife in Schwingung. Hörst du zwei lange, einen kurzen und wieder einen langen Ton, kündigt der Zug damit in den USA einen Bahnübergang an. Der Rhythmus trägt die Nachricht.',
    'Am Pfeifenzug ziehen', (p) => { p.cab.whistle = 2.4; }, (p) => p.cab.whistle ? 'Pfeifenzug gezogen' : 'Pfeifenzug in Ruhe'],
  bell: ['Lokführer',
    'Die Glocke warnt Menschen in Gleisnähe mit einem wiederkehrenden Klang. Im Regelwerk der Union Pacific gehört sie etwa vor dem Anfahren und bei der Annäherung an Personal am Gleis dazu. So ist die Lok schon zu hören, bevor du ihre Räder rollen siehst.',
    'Glocke schalten', toggle('bell'), (p) => p.cab.bell ? 'Glocke an' : 'Glocke aus'],
  sand: ['Lokführer',
    'Vier Dampfzylinder können beim Anfahren mehr Kraft liefern, als die Räder auf nasser Schiene übertragen. Beim Big Boy kann auch ein Triebwerk allein durchdrehen, denn die Kuppelstangen verbinden nur die Räder desselben Triebwerks. Sand zwischen Rad und Schiene erhöht die Haftung, damit die Zylinderkraft wieder am Zughaken ankommt.',
    'Sandstreuer schalten', toggle('sand'), position('sand')],
  cocks: ['Lokführer',
    'In kalten Zylindern kondensiert ein Teil des ersten Dampfs. Am Hubende braucht der Kolben Platz, doch Wasser lässt sich fast nicht zusammendrücken. Die Hähne lassen den Zylinder ablaufen, bevor ein Wasserschlag den Deckel oder das Triebwerk beschädigt.',
    'Zylinderhähne schalten', (p) => { p.cab.manualCocks = true; p.cab.cocks = !p.cab.cocks; }, position('cocks')],
  oil: ['Kontrollstelle',
    'Die vom Triebwerk bewegte Schmierpresse dosiert Öl gegen den Dampfdruck zu Schiebern und Zylindern. Der heiße Dampf trägt den Schmierstoff weiter, der Ölfilm hält die Gleitflächen auseinander. Das Schauglas im Modell macht die Ölversorgung sichtbar.',
    null, null, () => 'Sichtkontrolle am Schauglas'],
  blower: ['Heizer',
    'Bei geschlossenem Regler fehlt der Abdampf aus den Zylindern, der sonst das Feuer anfacht. Ein Dampfstrahl am Schornstein saugt Rauchgase durch die Kesselrohre. Kippt der Zug um, etwa durch eine Druckwelle am Tunnelportal, können Flammen aus der offenen Feuertür schlagen. Darum helfen Bläserzug und geschlossene Feuertür im Tunnel.',
    'Bläser schalten', toggle('blower'), (p) => 'Saugzug ' + number.format(p.draftVacuumKPa) + ' kPa'],
  lights: ['Besatzung',
    'Der Big Boy konnte sich auch im Stand selbst mit Strom versorgen. Kesseldampf dreht eine kleine Turbine, ihr Dynamo erzeugt 32 Volt Gleichstrom. So bleibt der Scheinwerfer unabhängig davon, ob sich die Achsen drehen.',
    'Betriebslicht schalten', (p, s) => { s.lights = !s.lights; }, (p, t, s) => s.lights ? 'Beleuchtung an' : 'Beleuchtung aus']
};

const order = ['throttle', 'reverser', 'automatic', 'independent', 'pressure', 'air', 'reservoir', 'steam',
  'water', 'testCock', 'injector', 'feed', 'stoker', 'conveyor', 'jets', 'door', 'whistle', 'bell', 'sand', 'cocks', 'oil', 'blower', 'lights'];

export const cabLessons = order.map(id => {
  if(id==='conveyor')return {id,control:'stoker',title:'Kohle unter den Stiefeln',role:'Heizer',
    aim:[-16.05,1.50,-.18],text:'Bei Volllast verschwinden über 300 Kilo Kohle pro Minute auf dem Rost. Eine kleine Zweizylinder-Dampfmaschine am Tender dreht die Förderschnecke über eine Querwelle. Das dicke Rohr unter den Stiefeln ist das Gleitstück zwischen zwei Kugelgelenken und folgt dem Tender in die Kurve. Der Elevator hebt die Kohle zum Verteiltisch an der Feuertür, wo drei Dampfstrahlen die Brocken über den Rost fächern.',
    action:null,demo:null,readout:()=> 'Tendertrog → Kugelgelenke → Elevator'};
  const [, title, ...aim] = instruments.find(([key]) => key === id);
  const [role, text, action, demo, readout] = lessons[id];
  return { id, title, aim, role, text, action, demo, readout };
});

export function cabLessonPose({ id, aim }, mobile) {
  const [x, y, z] = aim;
  if(id==='conveyor')return {eye:mobile?[-30.1,6.4,4.6]:[-11.9,5.85,10.45],aim};
  if (id === 'independent') return { eye: [x - .66, y + .39, z * .36], aim };
  const room = id === 'door' ? 1.16 : mobile ? .95 : 1.14;
  return { eye: [x - room, Math.min(4.02, y + .09), z * .68 - .12], aim };
}
