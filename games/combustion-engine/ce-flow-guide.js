import { bankPoint, buildPlumbing } from './ce-plumbing.js?v=0.7.0';
import { SEAT_Y } from './ce-mechanics.js?v=0.7.0';

const topics = {
  legend: {
    name: 'Was zeigen die Kügelchen?', spec: 'Blau · Rot · Dunkelbraun', part: 'intakeManifold', port: 'in0',
    description: 'Blau steht für Luft, Rot für Kraftstoff und Dunkelbraun für Abgas. Im Gemisch siehst du rote und blaue Kügelchen nebeneinander. Engere Abstände zeigen höhere Gasdichte an, etwa beim Verdichten. Die Farben und Mengen sind schematisch.'
  },
  portInjectors: {
    name: 'Saugrohreinspritzung', shortLabel: 'Einspritzleiste', port: 'nozzle0', spec: 'Eine Düse je Zylinder',
    description: 'Im Leerlauf strömt wenig Luft am Rand der Drosselklappe vorbei. Mit dem Gaspedal öffnest du den Durchlass. Kurz vor dem Einlassventil spritzt die Düse Benzin in den Luftstrom. Beim Öffnen des Ventils strömt das Gemisch ein. Bei Volllast steigt hier der Kraftstoffanteil.'
  },
  commonRail: {
    name: 'Vom Common Rail in den Brennraum', port: 'rail0', spec: 'Hochdruckpumpe · Speicher · Injektor',
    description: 'Die Pumpe füllt das Common Rail. Kurz vor dem oberen Totpunkt spritzt der zentrale Injektor Diesel in die heiße, verdichtete Luft. Der Strahl entzündet sich nach kurzem Zündverzug selbst. Die seitliche Glühkerze unterstützt den Kaltstart.'
  },
  turbocharger: {
    name: 'Turbine und Verdichter', shortLabel: 'Turbolader', port: 'turbineIn', spec: 'Zwei Laufräder auf einer Welle',
    description: 'Im Turbineneinlass beschleunigt das heiße Abgas. Es expandiert und treibt das Turbinenrad an. Hinter der Turbine ist es weniger dicht. Auf derselben Welle saugt das Verdichterrad Frischluft an und erhöht ihren Druck.'
  },
  intercooler: {
    name: 'Warum die Ladeluft kühlen?', shortLabel: 'Ladeluftkühler', port: 'coolerIn', spec: 'Zwischen Verdichter und Saugrohr',
    description: 'Verdichten erwärmt die Luft. Der Ladeluftkühler gibt Wärme über Lamellen ab. Bei ähnlichem Druck steigt die Dichte, mehr Sauerstoff passt in den Zylinder. Die kühlere Ladung kann Temperaturspitzen und damit die Bildung von Stickoxiden mindern.'
  },
  dpf: {
    name: 'Dieselpartikelfilter', shortLabel: 'DPF', port: 'dpfIn', spec: 'Abgasnachbehandlung hinter der Turbine',
    description: 'Der DPF hält Ruß in porösen Filterwänden zurück. Das gereinigte Abgas strömt zum Auspuff oder über die Niederdruck-AGR zurück. Braun kennzeichnet auch gefiltertes Abgas.'
  },
  hpEgr: {
    name: 'Hochdruck-AGR auf kurzem Weg', shortLabel: 'HD-AGR', port: 'hpCoolOut', spec: 'Krümmer → Kühler und Ventil → Saugrohr',
    description: 'Vor der Turbine zweigt heißes Abgas ab. Das Ventil dosiert die Rückführung hinter den Ladeluftkühler. Der kurze Weg reagiert bei niedriger Last schnell. Im Warmlauf kann ein Kühlerbypass die Wärme erhalten. Abgas in der Ladung senkt Verbrennungsspitzen und NOₓ.'
  },
  lpEgr: {
    name: 'Niederdruck-AGR nach dem Filter', shortLabel: 'ND-AGR', port: 'lpCoolOut', spec: 'Nach DPF → Kühler und Ventil → vor den Verdichter',
    description: 'Kühleres, rußarmes Abgas gelangt hinter Turbine und DPF zurück zum Verdichtereinlass. Die Turbine erhält den vollen Abgasstrom dieses Pfads, auch bei höherer Last. Der lange Weg reagiert träger und kann Kondensat bilden. Euro-6-Diesel kombinieren beide Wege je nach Betriebspunkt.'
  }
};

function turboTopicFor(profile) {
  const isVtg = Boolean(profile?.isVtg ?? profile?.concept?.isVtg);
  const quad = (profile?.turboCount || profile?.concept?.turboCount || 1) === 4;
  if (isVtg) {
    return {
      ...topics.turbocharger,
      name: quad ? 'Quad-Turbo mit VTG-Leitschaufeln' : 'VTG-Turbolader (Variable Geometrie)',
      shortLabel: quad ? '4× VTG-Turbo' : 'VTG-Lader',
      spec: quad
        ? '4× VTG-Turbine · 11 Leitschaufeln je Lader · Verstellring'
        : '11 schwenkbare Leitschaufeln · Verstellring · Aktuator',
      description: quad
        ? 'Alle vier Turbolader besitzen je elf verstellbare Leitschaufeln. Bei niedriger Drehzahl schließt der Verstellring den Spalt für blitzschnellen Ladedruckaufbau ohne Turboloch; bei hoher Drehzahl öffnen die Schaufeln weit für maximalen Abgasdurchsatz.'
        : 'Elf schwenkbare Leitschaufeln rund um das Turbinenrad verändern den Strömungsquerschnitt laufend. Bei niedriger Drehzahl und Last schließt der Aktuator über den Verstellring den Spalt und beschleunigt den Abgasstrahl – bei hoher Drehzahl öffnen die Schaufeln weit, um Abgasgegendruck und Überdruck zu vermeiden.'
    };
  }
  return {
    ...topics.turbocharger,
    name: quad ? 'Bugatti Quad-Turbo (4× Wastegate)' : 'Standard-Turbolader (Wastegate)',
    shortLabel: quad ? '4× Turbolader' : 'Turbolader (WG)',
    spec: quad
      ? '4× Festgeometrie-Lader · Bypass-Wastegate · Druckdose'
      : 'Feste Turbinengeometrie · Wastegate-Bypass-Klappe · Druckdose',
    description: quad
      ? 'Vier klassische Abgasturbolader mit fester Turbinengeometrie versorgen die vier Zylinderbänke. Sobald der Soll-Ladedruck erreicht ist, öffnen die Druckdosen die Wastegate-Klappen und leiten überschüssiges Abgas an der Turbine vorbei.'
      : 'Ein klassischer Turbolader mit fester Turbinengeometrie baut erst bei höherem Abgasstrom vollen Ladedruck auf (spürbares Turboloch). Erreicht der Druck sein Maximum, öffnet die Druckdose die Wastegate-Klappe und leitet überschüssiges Abgas im Bypass an der Turbine vorbei.'
  };
}

export function flowParts(profileOrDiesel) {
  const isProfile = typeof profileOrDiesel === 'object' && profileOrDiesel !== null;
  const diesel = isProfile ? Boolean(profileOrDiesel.concept?.directInjection) : Boolean(profileOrDiesel);
  const hasTurbo = isProfile ? Boolean(profileOrDiesel.hasTurbo ?? profileOrDiesel.concept?.hasTurbo) : diesel;
  const ids = diesel
    ? ['turbocharger', 'intercooler', 'dpf', 'hpEgr', 'lpEgr']
    : hasTurbo
      ? ['portInjectors', 'turbocharger', 'intercooler']
      : ['portInjectors'];
  return ids.map((id, i) => {
    const base = id === 'turbocharger' && isProfile ? turboTopicFor(profileOrDiesel) : topics[id];
    return {
      ...base, id, number: String(13 + i), category: 'Stoffwege',
      energyStage: base.shortLabel
    };
  });
}

export function turboDetailCamera(profile) {
  const graph = buildPlumbing(profile);
  const isQuad = graph.isQuadTurbo;
  // Auf W16 zeigen wir den vorderen rechten Lader (Index 2, gut von vorne/oben sichtbar)
  const portKey = isQuad ? 'turbineOut2' : 'turbineOut';
  const out = graph.nodes[portKey] || graph.nodes.turbineOut;
  const cx = out[0] - 0.25;
  const cy = out[1];
  const cz = out[2];
  return {
    target: [cx - 0.08, cy - 0.06, cz],
    pos: [cx - 1.55, cy + 0.58, cz + 1.95]
  };
}

export function flowTour(profile, strokesAndDrive) {
  const graph = buildPlumbing(profile);
  const isQuad = graph.isQuadTurbo;
  function station(id, demoLoad) {
    const topic = id === 'turbocharger' ? turboTopicFor(profile) : topics[id];
    const part = topic.part ?? id;
    const portKey = isQuad && topic.port === 'turbineIn'
      ? 'turbineIn2'
      : isQuad && topic.port === 'coolerIn'
        ? 'coolerIn2'
        : topic.port;
    const target = graph.nodes[portKey];
    if (id === 'turbocharger') {
      const detail = turboDetailCamera(profile);
      return {
        id, title: topic.name, body: topic.description, focusPart: part, badge: topic.spec,
        viewMode: 'cutaway', demoRpm: profile.isVtg ? 1650 : 2600, demoTimeScale: 0.08, demoLoad,
        cameraTarget: [detail.target[0], detail.target[1] - 0.22, detail.target[2]],
        cameraPos: [detail.pos[0] - 0.45, detail.pos[1] + 0.35, detail.pos[2] + 0.65]
      };
    }
    const intakeSide = topic.port === 'in0' || topic.port === 'nozzle0' || topic.port === 'rail0';
    const dx = intakeSide ? -3.2 : 5.6;
    const dz = target[2] < 0 ? -4.0 : intakeSide ? 4.0 : 5.4;
    // Tour-Karte liegt unten: Ziel etwas tiefer setzen, damit das Bauteil im oberen Bildteil sichtbar bleibt.
    const look = intakeSide ? target : [target[0], target[1] - 1.1, target[2]];
    return {
      id, title: topic.name, body: topic.description, focusPart: part, badge: topic.spec,
      viewMode: 'cutaway', demoRpm: 1550, demoTimeScale: 0.065, demoLoad,
      cameraTarget: look, cameraPos: [target[0] + dx, target[1] + (intakeSide ? 2.3 : 2.6), target[2] + dz]
    };
  }
  const intro = [station('legend', 0.48), station(graph.diesel ? 'commonRail' : 'portInjectors', 0.6)];
  const exhaust = graph.diesel
    ? [
      station('turbocharger', 0.76), station('intercooler', 0.82),
      station('dpf', 0.6), station('hpEgr', 0.18), station('lpEgr', 0.72)
    ]
    : graph.hasTurbo
      ? [station('turbocharger', 0.82), station('intercooler', 0.82)]
      : [];
  // Look into the open near bank, from above on the flat boxer and steep outer W16 bank.
  const angle = Math.max(...profile.layout.bankAnglesDeg);
  const spec = profile.layout.cylinderSpecs.find(c => c.bankAngleDeg === angle);
  const [x, y, z] = bankPoint(angle, graph.y0, spec.x, SEAT_Y - 0.14, 0);
  const boxer = profile.layout.id === 'boxer4' || profile.layout.id === 'boxer6';
  const steepW16 = profile.layout.id === 'w16';
  const strokes = strokesAndDrive.slice(0, 4);
  strokes[2] = {
    ...strokes[2],
    cameraPos: [x + 0.8, y + (boxer ? 5.1 : steepW16 ? 4.6 : 0.55), z + (boxer ? 2.0 : steepW16 ? 2.2 : 5.3)],
    cameraTarget: [x, y - 0.52, z + (boxer ? 0.66 : steepW16 ? 0.35 : 0)]
  };
  return [...intro, ...strokes, ...exhaust, ...strokesAndDrive.slice(4)]
    .map((s, i) => ({ ...s, step: i + 1 }));
}
