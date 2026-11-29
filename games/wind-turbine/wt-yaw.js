// Positive yaw rotates the upwind (+Z) rotor axis towards +X.
export const DEG = Math.PI / 180;
export function createYawController() {
  const state = { wind: 0, heading: 0, active: false, delay: 0 };
  let beforeTour = null;
  function set(degrees) {
    state.wind = Math.max(-180, Math.min(180, Number(degrees) || 0)) * DEG;
  }
  function tour(active) {
    if (active && beforeTour === null) {
      beforeTour = state.wind;
      set(state.heading / DEG + (state.heading > 45 * DEG ? -40 : 40));
    } else if (!active && beforeTour !== null) {
      state.wind = beforeTour;
      beforeTour = null;
    }
  }
  function advance(dt) {
    const error = state.wind - state.heading;
    if (!state.active) {
      const old = state.delay;
      state.delay = Math.abs(error) > 8 * DEG ? state.delay + dt : 0;
      if (state.delay < 2) return;
      dt = Math.min(dt, old + dt - 2);
      state.active = true;
    }
    const travel = 7 * DEG * dt;
    if (Math.abs(error) <= travel) {
      state.heading = state.wind;
      state.active = false;
      state.delay = 0;
    } else state.heading += Math.sign(error) * travel;
  }
  function reset() {
    beforeTour = null;
    state.wind = state.heading = state.delay = 0;
    state.active = false;
  }
  return { state, set, tour, advance, reset };
}

// Transform the wind-local scene about the current, gondola-mounted hub.
export function orientWind(object, wind, heading, arm) {
  object.rotation.y = wind;
  object.position.x = arm * (Math.sin(heading) - Math.sin(wind));
  object.position.z = arm * (Math.cos(heading) - Math.cos(wind));
}

export function applyYaw(t, wind, heading, active = false) {
  t.windAngle = wind; t.heading = heading; t.yawActive = active;
  t.normalFraction = Math.max(0, Math.cos(wind - heading));
  t.yawFactor = t.normalFraction ** 3;
  t.powerMW = t.alignedPower * t.yawFactor * (t.generationFraction ?? 1);
  t.powerKW = Math.round(t.powerMW * 1000);
  t.cp = t.alignedCp * t.yawFactor * (t.generationFraction ?? 1);
  t.homesPowered = Math.round(t.powerMW * 1000 / .42);
  return t;
}
