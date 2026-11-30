import { hashString } from './PlaceStyles';

export const WORK_APPROACH_KM = 1.2;
export const WORK_EXIT_KM = 0.3;

export interface WorkZone {
  startKm: number;
  endKm: number;
  limit: 60 | 80;
  machine: 'work_excavator' | 'work_tipper' | null;
}

export function workZoneFor(edgeId: string, distanceKm: number, force: boolean, previewCrew = false): WorkZone | null {
  if (!force && distanceKm < 45) return null;
  const h = hashString(edgeId);
  if (!force && h % 2 === 1) return null;
  const limit = h % 3 === 0 ? 60 : 80;
  const span = limit === 60 ? 5.5 : 7.5;
  const start = force ? Math.min(12, distanceKm * 0.22) : (0.28 + (h % 4) * 0.07) * distanceKm;
  const end = Math.min(distanceKm - 4, start + span);
  if (end - start < 3) return null;
  const staffed = h % 5 === 0 || (force && previewCrew);
  const machine = staffed ? (h & 0x1000 ? 'work_excavator' : 'work_tipper') : null;
  return { startKm: start, endKm: end, limit, machine };
}

/** Fraction of the right lane tapered away at the current route position. */
export function workTaper(zone: WorkZone | null, km: number): number {
  if (!zone) return 0;
  return Math.max(0, Math.min(1, (km - (zone.startKm - WORK_APPROACH_KM)) / WORK_APPROACH_KM,
    (zone.endKm + WORK_EXIT_KM - km) / WORK_EXIT_KM));
}
