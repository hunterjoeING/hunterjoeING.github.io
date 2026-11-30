import {
  ChargerStation,
  CityDrivePreset,
  CityPoliceOffense,
  CollisionInfo,
  LevelConfig,
  PassName,
  ProviderFilterMap,
  RunState,
  TripPlan
} from '../types';
import type { PropertyDamage } from '../sim/PropertyDamage';
import type { HighwayDisplay } from '../ui/HighwayDisplay';
import type { cockpitReadoutLayout } from './AutobahnCockpit';

export interface TouchInputState {
  steering: number;
  pedal: number;
  hornPressed: boolean;
}

export type AlpineEvent =
  | { kind: 'pass'; name: PassName }
  | { kind: 'descent' }
  | { kind: 'overheat' };

export interface ERoadtripBridge {
  level: LevelConfig;
  plan: TripPlan;
  runState: RunState | null;
  selectedLegIndex: number;
  planningMapFocus?: 'route' | 'stage';
  providerFilter: ProviderFilterMap;
  /** When true, the selected stage shows coloured/grey provider icons and a hover detail card. */
  showChargerStations: boolean;
  timeScale: number; // 1 | 5 | 15
  paused: boolean;
  highwayDisplay?: HighwayDisplay;
  touch: TouchInputState;
  isLightTheme: () => boolean;

  onBootReady: () => void;
  onMapSelectCharger: (station: ChargerStation, legIndex: number) => void;
  onMapSelectRoute: (routeId: string) => void;
  onMapSelectLeg: (legIndex: number) => void;
  onAutobahnHudTick: (run: RunState) => void;
  onAutobahnCockpitLayout?: (layout: ReturnType<typeof cockpitReadoutLayout>) => void;
  onAutobahnCockpitAvailability?: (paused: boolean, overlayOpen: boolean) => void;
  onCityStressChanged: (run: RunState) => void;
  onCityGuidanceChanged?: (guidance: string) => void;
  onTriggerChargerSegment: (station: ChargerStation) => void;
  onTriggerCitySegment: (preset: CityDrivePreset) => void;
  onCitySegmentComplete: (preset: CityDrivePreset, cleanArrival: boolean) => void;
  onAlpineEvent: (event: AlpineEvent) => void;
  onDynamicEventTrigger: (eventId: string) => void;
  onWifeDialogueTrigger: (dialogueId: string) => void;
  onCollisionEvent: (info: CollisionInfo) => void;
  onPropertyImpact: (damage: PropertyDamage) => void;
  onDestinationArrival: () => void;
  onCityPoliceActive?: (active: boolean) => void;
  onCityPoliceStop: (offense: CityPoliceOffense, onResolved: () => void) => void;
  onBatteryDepleted: () => void;
}

export const TouchInput: TouchInputState = { steering: 0, pedal: 0, hornPressed: false };
export type TouchControlKey = 'steering' | 'pedal' | 'horn';
const touchPointers = new Map<number, TouchControlKey>();

export function resetTouchInput(): void {
  touchPointers.clear();
  TouchInput.steering = TouchInput.pedal = 0;
  TouchInput.hornPressed = false;
}

export function touchPointerCount(): number {
  return touchPointers.size;
}

export function touchControlFor(pointerId: number): TouchControlKey | undefined {
  return touchPointers.get(pointerId);
}

/** A stick has one owner until release. Another finger can independently use the other stick or horn. */
export function pressTouchPointer(pointerId: number, key: TouchControlKey): boolean {
  if (touchPointers.has(pointerId) || [...touchPointers.values()].includes(key)) return false;
  touchPointers.set(pointerId, key);
  if (key === 'horn') TouchInput.hornPressed = true;
  return true;
}

export function moveTouchPointer(pointerId: number, value: number): void {
  const key = touchControlFor(pointerId);
  if (key && key !== 'horn') TouchInput[key] = Math.max(-1, Math.min(1, value));
}

export function releaseTouchPointer(pointerId: number): void {
  moveTouchPointer(pointerId, 0);
  touchPointers.delete(pointerId);
}
