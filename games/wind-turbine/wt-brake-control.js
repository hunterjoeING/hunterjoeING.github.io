import { TURBINE_SPECS } from './wt-data.js?v=0.2.0';
import { applyYaw } from './wt-yaw.js?v=0.2.0';

export const PARK_RPM = 2.5;
const PRESSURE_TRAVEL_SECONDS = .42;
const RESTART_RPM_PER_SECOND = 3.5;

export function createBrakeControl() {
  let rpm, pitch, pressure;
  let restarting = false;

  function update(dt, telemetry) {
    const { targetRpm, targetPitch, parkRequested } = telemetry;
    if (rpm === undefined) {
      rpm = targetRpm;
      pitch = targetPitch;
      pressure = parkRequested ? 0 : 1;
    }
    const oldRpm = rpm, oldPitch = pitch, oldPressure = pressure;
    pitch += (targetPitch - pitch) * -Math.expm1(-2.2 * dt);
    if (Math.abs(pitch - targetPitch) < .04) pitch = targetPitch;

    if (parkRequested) {
      restarting = true;
      if (rpm <= PARK_RPM) pressure = Math.max(0, pressure - dt / PRESSURE_TRAVEL_SECONDS);
      const pitchDrag = Math.sin(pitch * Math.PI / 180) ** 2;
      const deceleration = .24 + 2.12 * pitchDrag + 2.8 * (1 - pressure);
      rpm = Math.max(0, rpm - dt * deceleration);
    } else {
      pressure = Math.min(1, pressure + dt / PRESSURE_TRAVEL_SECONDS);
      if (!restarting) {
        rpm = targetRpm;
      } else if (pressure === 1) {
        const step = Math.min(Math.abs(targetRpm - rpm), RESTART_RPM_PER_SECOND * dt);
        rpm += Math.sign(targetRpm - rpm) * step;
        if (rpm === targetRpm) restarting = false;
      }
    }

    telemetry.rotorRpm = rpm;
    telemetry.generatorRpm = rpm * TURBINE_SPECS.gearRatio;
    telemetry.tipSpeedMs = rpm * Math.PI * TURBINE_SPECS.rotorDiameterM / 60;
    telemetry.pitchDeg = pitch;
    telemetry.releasePressure = pressure;
    telemetry.brakeActive = pressure === 0;
    telemetry.generationFraction = 1;
    if (restarting && targetRpm > 0) {
      telemetry.generationFraction = pressure === 1 ? Math.min(1, rpm / targetRpm) : 0;
    }
    applyYaw(telemetry, telemetry.windAngle, telemetry.heading, telemetry.yawActive);
    return rpm !== oldRpm || pitch !== oldPitch || pressure !== oldPressure;
  }
  return { update };
}

export function brakeStatus(telemetry) {
  if (telemetry.parkRequested && telemetry.rotorRpm > PARK_RPM) return 'Pitch bremst · Lösedruck an · Beläge offen';
  if (telemetry.releasePressure === 0) {
    return telemetry.rotorRpm > 0 ? 'Beläge angelegt · Rotor läuft aus' : 'Parkbremse geschlossen · Lösedruck abgebaut';
  }
  if (telemetry.releasePressure < 1) return telemetry.parkRequested ? 'Federn legen die Beläge an' : 'Lösedruck baut sich auf';
  return 'Lösedruck an · Beläge offen';
}
