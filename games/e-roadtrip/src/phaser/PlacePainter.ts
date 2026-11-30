import * as Phaser from 'phaser';
import { ChargerStation, CityDrivePreset, type PassName } from '../types';
import { ALPINE_PASS_PRESET } from '../sim/AlpineDriving';
import { paintAlpinePass, type PassRoad } from './AlpinePass';
import { aachenCityDrive, isAachenCity } from '../sim/AachenCity';
import { isRegionalCity, regionalCityDrive } from '../sim/RegionalCity';
import { regionalLandmarkArt } from './RegionalCityLandmarks';
import { montpellierCityStyle, montpellierLandmarkArt } from './MontpellierLandmarks';
import {
  mappedCityNavigator, mappedRoadSpans, placeOnTravelLane,
  type CityRoadPose, type TravelLaneSpan
} from '../sim/MappedCity';
import { aachenLandmarkFootprint, drawAachenLandmark } from './AachenLandmarks';
import { paintMappedCity } from './MappedCityPainter';
import { isWinterCity } from '../sim/WinterCity';
import type { CityPoint, CityRect, CitySignal, MappedCityRoad } from '../data/cityLayouts/types';
import { paintWinterCity } from './WinterCityPainter';
import { ChargingBay } from '../sim/ChargingBay';
import { PedestrianZebraLink, ZebraCrosswalk } from './CityTraffic';
import type { LeisureWalk } from './AutohofPeople';
import type { TrafficRoute } from './CityLanes';
import { CHARGER_FOOTPRINT, CHARGER_SIZE, spriteFootprint } from './CityCollision';
import { hashString, type Rect } from './PlaceStyles';
import { paintAutohof, type PaintedChargingBay } from './AutohofPainter';

export interface NeonMark {
  x: number;
  y: number;
  roadX: number;
  roadY: number;
  color: number;
  phase: number;
  flicker?: boolean;
}

interface LitePedestrian {
  tex: string;
  wps: Array<{ x: number; y: number }>;
  speed: number;
  zebraLink?: PedestrianZebraLink;
}

type CityNavigator = (point: CityPoint) => { aim: CityPoint; distance: number };

export interface PlacePaint {
  worldW: number;
  worldH: number;
  autohof: boolean;
  cityId: string;
  grass: Rect[];
  asphalt: Rect[];
  buildings: Rect[];
  water?: CityRect[];
  trees: Array<{ x: number; y: number }>;
  lamps: Array<{ x: number; y: number }>;
  neons: NeonMark[];
  zebras: ZebraCrosswalk[];
  targetZone: Phaser.Geom.Rectangle;
  zoneLabel?: string;
  zoneColor?: number;
  passThrough: boolean;
  passRoad?: PassRoad;
  cityGuide?: {
    label: string;
    completionLabel: string;
    snow?: boolean;
    cones: CityPoint[];
    wrongExits: Array<CityPoint & { label: string; zone: CityRect }>;
    wrongExitHint?: string;
    navigate: CityNavigator;
    approach?: { goal: CityPoint; label: string; navigate: CityNavigator };
  };
  cityMinimap?: MappedCityRoad[];
  signals?: CitySignal[];
  roadSurface?: (point: CityPoint) => boolean;
  slowZone?: (point: CityPoint) => boolean;
  chargingBays?: PaintedChargingBay[];
  arrivalBay?: ChargingBay;
  parkedVehicles?: Rect[];
  spawn: CityRoadPose;
  travelLanes: TravelLaneSpan[];
  spinners: Phaser.GameObjects.Image[];
  traffic: TrafficRoute[];
  trafficJunctions: Rect[];
  litePeds?: LitePedestrian[];
  leisureWalks?: LeisureWalk[];
  previewPoint?: CityRoadPose;
  previewBounds?: Rect;
  backgroundColor?: number;
}

export function paintDrivingPlace(
  scene: Phaser.Scene,
  opts: { preset: CityDrivePreset; station?: ChargerStation; mobile: boolean; passName?: PassName; passSeed?: string; light?: boolean; routeId?: string; levelOrder?: number; night?: boolean }
): PlacePaint {
  const routeId = opts.routeId ?? '';
  const aachen = isAachenCity(opts.preset) ? aachenCityDrive(opts.preset, opts.levelOrder ?? 1, routeId) : undefined;
  const regional = isRegionalCity(opts.preset) ? regionalCityDrive(opts.preset, routeId) : undefined;
  const drive = aachen ?? regional;
  if (drive) {
    const coast = opts.preset === 'montpellier_finish';
    const art = aachen ? { footprint: aachenLandmarkFootprint, draw: drawAachenLandmark }
      : coast ? montpellierLandmarkArt : regionalLandmarkArt;
    const place = paintMappedCity(scene, drive.layout, art, {
      light: coast || !!opts.light, mobile: opts.mobile, night: !coast && (!!opts.night || opts.preset === 'aachen_finish'),
      signedExit: drive.exitPoint, signLabel: drive.signLabel,
      style: coast ? montpellierCityStyle : undefined
    });
    const arrivalBay = regional?.arrivalBay;
    if (arrivalBay) {
      const { x, y } = arrivalBay.pillar;
      scene.add.image(x, y, 'charger_ac_village').setScale(1.12).setDepth(5);
      place.buildings.push(spriteFootprint(x, y, CHARGER_SIZE, CHARGER_FOOTPRINT, 1.12));
    }
    const { x, y, w, h } = drive.target;
    return {
      ...place, autohof: false, passThrough: drive.passThrough,
      spawn: placeOnTravelLane(drive.spawn, place.travelLanes), spinners: [],
      targetZone: new Phaser.Geom.Rectangle(x, y, w, h),
      zoneLabel: aachen ? (aachen.passThrough ? aachen.motorway : 'Zuhause') : regional?.zoneLabel,
      zoneColor: regional?.zoneColor ?? 0x86efac,
      arrivalBay,
      cityGuide: {
        label: drive.navLabel, completionLabel: drive.completionLabel,
        cones: drive.layout.cones, wrongExits: drive.wrongExits,
        wrongExitHint: regional?.wrongExitHint,
        navigate: mappedCityNavigator(mappedRoadSpans(drive.layout.roads), drive.goal)
      }
    };
  }
  if (isWinterCity(opts.preset)) return paintWinterCity(scene, opts.preset, routeId, !!opts.light, opts.mobile);
  if (opts.preset === ALPINE_PASS_PRESET) return paintAlpinePass(scene, opts.passName ?? 'Fernpass', !!opts.light, hashString(opts.passSeed ?? ''));
  if (opts.preset === 'charger_park' && opts.station) return paintAutohof(scene, opts.station, opts.mobile);
  throw new Error(`Missing driving layout or charging station for ${opts.preset}`);
}
