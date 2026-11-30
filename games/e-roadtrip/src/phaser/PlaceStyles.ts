import type { ChargerStation } from '../types';
import { getEdgeById } from '../data/europeMap';
import { highwaySection } from '../sim/RoutePlanner';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type AutohofStyle = 'rural' | 'classic' | 'urban';

export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function classifyAutohof(station: ChargerStation): AutohofStyle {
  const blob = `${station.id} ${station.name} ${station.cityHint}`.toLowerCase();
  if (station.isAcOnly || station.network === 'ac_village' || station.network === 'ac_dorfladen') return 'rural';
  const ruralHit = /dorf|börde|boerde|land|sauerland|weser|pass|berg|alpen|see|heide|flur/.test(blob);
  const urbanHit = /köln|koeln|hannover|messe|düsseldorf|duesseldorf|frankfurt|hamburg|berlin|münchen|muenchen|kreuz/.test(
    blob
  );
  if (urbanHit && !ruralHit && (station.edgeProgress >= 0.55 || station.stalls >= 8)) return 'urban';
  if (ruralHit && station.stalls <= 10) return 'rural';
  const roll = hashString(station.id) % 6;
  if (roll === 0) return 'rural';
  if (roll === 1 && station.stalls >= 6) return 'urban';
  return 'classic';
}

export type ServiceBuilding = 'restaurant' | 'mcd' | 'shop' | 'inn' | 'glass' | 'lounge' | 'aire' | 'bridge' | 'pavilion' | 'chalet' | 'tankRast' | 'marche' | 'wornAire';
export type Canopy = 'none' | 'flat' | 'sawtooth' | 'solar' | 'timber' | 'truck';
export type BayLayout = 'plaza' | 'east' | 'staggered' | 'double';
type Landscape = 'fields' | 'vineyard' | 'alpine' | 'ruhr' | 'city';

export type MotorwaySide = 'north' | 'east' | 'south' | 'west';

export interface AutohofLook {
  motorwaySide: MotorwaySide;
  bayEntry: MotorwaySide;
  loopRamp: boolean;
  roundabout: boolean;
  fuel: boolean;
  seed: number;
  country: string;
  building: ServiceBuilding;
  canopy: Canopy;
  layout: BayLayout;
  landscape: Landscape;
  snow: boolean;
  picnic: boolean;
  courtSize: 'compact' | 'standard' | 'large';
  truckCapacity: number;
  chapel: boolean;
  casino: boolean;
  playground: boolean;
  truckWash: boolean;
  truckLot: boolean;
}

const stationLooks: Partial<Record<string, readonly [ServiceBuilding, Canopy, BayLayout, Landscape?]>> = {
  chg_rhynern_ionity: ['tankRast', 'flat', 'east'],
  chg_bruchsal_ionity: ['tankRast', 'solar', 'plaza'],
  chg_bresse_tesla: ['marche', 'timber', 'east'],
  chg_macon_electra: ['marche', 'flat', 'plaza'],
  chg_nevers_atlante: ['wornAire', 'none', 'staggered'],
  chg_kufstein_ac: ['chalet', 'none', 'east'],
  chg_bozen_a22: ['bridge', 'flat', 'plaza'],
  chg_affi_electra: ['bridge', 'solar', 'double'],
  chg_aachener_land_ionity: ['tankRast', 'sawtooth', 'staggered'],
  chg_eschweiler_tesla: ['lounge', 'solar', 'plaza'],
  chg_frechen_ewego: ['mcd', 'flat', 'staggered', 'city'],
  chg_frechen_enbw: ['glass', 'solar', 'double', 'city'],
  chg_kamen_enbw: ['glass', 'truck', 'double', 'ruhr'],
  chg_kamen_tesla: ['mcd', 'solar', 'east', 'ruhr'],
  chg_bielefeld_enbw: ['glass', 'sawtooth', 'east', 'city'],
  chg_herford_tesla: ['lounge', 'flat', 'plaza'],
  chg_cumbria_ac: ['inn', 'none', 'plaza'],
  chg_metz_sud_ionity: ['wornAire', 'sawtooth', 'double'],
  chg_beaune_ionity: ['aire', 'timber', 'staggered', 'vineyard'],
  chg_reims_tesla: ['lounge', 'none', 'east', 'vineyard'],
  chg_pont_dorfladen: ['shop', 'none', 'east'],
  chg_sancerre_dorfladen: ['inn', 'timber', 'staggered', 'vineyard'],
  chg_kufstein_ionity: ['chalet', 'timber', 'double'],
  chg_lermoos_ac: ['chalet', 'none', 'plaza'],
  chg_brennero_ionity: ['pavilion', 'sawtooth', 'staggered'],
  chg_schlern_a22: ['bridge', 'timber', 'east'],
  chg_paganella_a22: ['bridge', 'solar', 'plaza'],
  chg_affi_ionity: ['bridge', 'sawtooth', 'double'],
  chg_affi_tesla: ['lounge', 'solar', 'east']
};

// Known interchanges; elsewhere a small share of exits has a traffic circle.
const circles = new Set(['chg_kamen_enbw', 'chg_bresse_tesla', 'chg_frechen_ewego', 'chg_affi_electra']);
const fuelStops = new Set(['chg_bozen_a22', 'chg_schlern_a22', 'chg_paganella_a22', 'chg_bresse_tesla']);

export function autohofLook(station: ChargerStation): AutohofLook {
  const { id, network, cityHint, isAcOnly, hasMcDonalds, trailerFriendly, winterQueue } = station;
  const seed = hashString(id);
  const edge = getEdgeById(station.edgeId);
  const { country } = highwaySection(edge, false, station.edgeProgress * edge.distanceKm);
  const locality = `${station.name} ${cityHint}`;
  const alpine = /inntal \(AT\)|brenner|eisacktal|vipiteno|garmisch|lermoos|landeck|reschen|vinschgau|mebo|passeiertal|a22 bozen|a22 lavis|a22 trento/i.test(locality);
  const village = isAcOnly || network === 'ac_village' || network === 'ac_dorfladen';
  const pick = <T>(choices: readonly T[], shift: number): T => choices[(seed >>> shift) % choices.length];

  let buildings: ServiceBuilding[] = ['restaurant', 'glass', 'restaurant', 'pavilion'];
  if (country === 'FR') buildings = ['aire', 'wornAire', 'marche'];
  const autostrada = country === 'IT' && /\bA\d+/i.test(edge.highwayName) && network !== 'neogy';
  if (country === 'IT') buildings = autostrada ? ['bridge', 'pavilion', 'bridge'] : ['inn', 'pavilion'];
  if (country === 'DE' && network === 'ionity' && /\bA\d+/i.test(locality)) buildings.push('tankRast', 'tankRast');
  if (network === 'tesla') buildings = ['lounge', 'lounge', ...buildings];
  if (alpine) buildings = ['chalet', 'chalet', ...buildings];
  if (village) buildings = alpine ? ['chalet', 'inn'] : ['shop', 'inn'];
  const [authored, canopy, layout, landscape] = stationLooks[id] ?? [];
  const canopyChoices: Canopy[] = village ? ['none', 'none', 'timber']
    : alpine ? ['timber', 'solar', 'flat'] : ['none', 'flat', 'sawtooth', 'solar', 'timber'];
  if (!village && trailerFriendly) canopyChoices.push('truck', 'truck');
  const layouts: BayLayout[] = ['plaza', 'east', 'staggered'];
  if (station.stalls >= 4) layouts.push('double');
  const germanServices = country === 'DE' && /rastanlage|raststätte/i.test(locality);
  const building = hasMcDonalds ? 'mcd' : authored ?? (germanServices ? 'tankRast' : pick(buildings, 8));
  const motorwaySide = building === 'bridge' ? pick(['west', 'east'] as const, 13)
    : pick(['north', 'east', 'south', 'west'] as const, 5);
  const fuel = !village && network !== 'neogy' && (building === 'tankRast' || fuelStops.has(id) ||
    (seed >>> 10) % 10 < (building === 'bridge' ? 8 : country === 'FR' ? 4 : 5));
  const compact = village || station.stalls <= 4 || network === 'neogy';
  const large = !compact && (building === 'tankRast' || station.stalls >= 20 || id === 'chg_bresse_tesla' ||
    (station.stalls >= 12 && (trailerFriendly ? seed % 3 !== 0 : seed % 4 === 0)));
  const truckCapacity = large ? 12 + 2 * ((seed >>> 16) % 5)
    : compact ? (!village && network !== 'neogy' && seed % 3 === 0 ? 2 : 0)
    : trailerFriendly ? 6 + seed % 3 : (!fuel && ['lounge', 'glass'].includes(building) ? 0 : 4 + seed % 3);
  // A wash or casino needs a freight court with at least twelve marked spaces.
  const freightService = id === 'chg_kamen_enbw' ? 0 : id === 'chg_geiselwind_enbw' ? 1 : (seed >>> 19) % 4;
  const chapel = large && country === 'DE' && (id === 'chg_rhynern_ionity' || (seed >>> 12) % 7 === 0);
  const playground = !compact && ['mcd', 'tankRast', 'restaurant', 'marche', 'inn', 'bridge', 'aire'].includes(building)
    && (id === 'chg_bresse_tesla' || (seed >>> 18) % (hasMcDonalds ? 2 : 3) === 0);
  return {
    seed, motorwaySide, fuel,
    courtSize: large ? 'large' : compact ? 'compact' : 'standard', truckCapacity, chapel, playground,
    truckWash: truckCapacity >= 12 && freightService === 0, casino: truckCapacity >= 12 && freightService === 1,
    bayEntry: ({ chg_aachener_land_ionity: 'west', chg_bozen_a22: 'east', chg_bresse_tesla: 'north',
      chg_rhynern_ionity: 'south' } as Partial<Record<string, MotorwaySide>>)[id] ??
      pick(['north', 'south', 'west', 'east'] as const, 11),
    loopRamp: building !== 'bridge' && (id === 'chg_aachener_land_ionity' || (seed >>> 14) % 5 === 0),
    roundabout: circles.has(id) || (!village && (seed >>> 21) % 12 === 0),
    country,
    building,
    canopy: canopy === 'truck' && !truckCapacity ? 'flat' : canopy ?? pick(canopyChoices, 15),
    layout: layout ?? pick(layouts, 19),
    landscape: landscape ?? (alpine ? 'alpine' : 'fields'),
    snow: !!winterQueue || alpine,
    picnic: (seed >>> 26) % (country === 'FR' || village ? 3 : 5) < (country === 'FR' ? 2 : 1),
    truckLot: truckCapacity > 0
  };
}
