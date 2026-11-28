// The rotor sets the model scale. The tower coordinate origin is 4.8 units
// above the bottom of the steel tube; service fittings use that local frame.
import { ROTOR, RADIUS } from './wt-rotor.js?v=0.2.0';

export const ROTOR_DIAMETER_M = 126, HUB_HEIGHT_M = 114;
export const BASE_Y = ROTOR.y - 2 * RADIUS * HUB_HEIGHT_M / ROTOR_DIAMETER_M;
export const TOWER_Y = BASE_Y + 5.31;
export const TOWER_TOP = -1.45 - TOWER_Y;
export const TOWER_HEIGHT = TOWER_TOP + 4.8;
export const TOWER_FLANGES = [-2.6, 0.4, 3.2, 6.1, 8.75];
export function towerRadius(localY) {
  return 1.55 - .60 * (localY + 4.8) / TOWER_HEIGHT;
}
