import { TURBINE_SPECS } from './wt-data.js?v=0.2.0';
import { ROTOR, RADIUS } from './wt-rotor.js?v=0.2.0';

const TAU = 2*Math.PI, REACH = 4.5*RADIUS;

// Curl of transverse travelling sine modes. The growing wake envelope fades
// at its rim and keeps the approaching flow completely undisturbed.
export function wakeTurbulence(v,x,y,s,t,op,tube) {
  if (s <= .5 || !op.a) return;
  const rim = Math.max(0, 1-(x*x+y*y)/(tube*tube*1.18));
  const amp = .24*op.a*op.u*Math.min(1,(s-.5)/(2*RADIUS))*rim;
  if (!amp) return;
  const wave = Math.cos(.32*x+.27*y+.24*s-.78*t);
  v.x += amp*(.7*wave+Math.cos(.4*y-.15*s-.52*t));
  v.y -= amp*(.83*wave+Math.sin(.35*x+.22*s-.61*t));
}

export function vortexCount(total,tel) {
  if (!(tel.windSpeed > TURBINE_SPECS.cutInSpeed && tel.powerMW > .0001 && tel.rotorRpm > 0) || tel.brakeActive) return 0;
  return 3*Math.floor(total*.105/3);
}

// Rings of emission history indexed by convected distance. This preserves old
// rotor phases through wind-speed changes. Sampling is constant time per glyph.
const STEP = .07, SAMPLES = Math.ceil(REACH/STEP)+3;
export function createTipWake() {
  const phase = new Float64Array(SAMPLES), pitch = phase.slice(), skew = phase.slice();
  let travel = 0, available = 0, slot = 0, since = 0, age = 0;
  let theta = 0, beta = 0, delta = 0;
  // The initial view opens on a turbine already in operation. Backfill that
  // one steady state; subsequent starts shed new filaments from the tips.
  let first = true;
  function initialise(pose, speed, rpm) {
    if (!first) return;
    first = false;
    if (!(speed > 0 && rpm > 0)) return;
    theta = pose.angle; beta = pose.pitch; delta = pose.skew || 0;
    const omega = ROTOR.spinSign * rpm*TAU/60;
    for (let i=0;i<SAMPLES;i++) {
      const k=(slot-i+SAMPLES)%SAMPLES;
      phase[k]=theta-omega*i*STEP/speed; pitch[k]=beta; skew[k]=delta;
    }
    available=SAMPLES; travel=REACH;
  }
  function advance(dt,pose,speed,on) {
    if (!on) { travel = available = since = age = 0; return; }
    if (!available) {
      theta = pose.angle; beta = pose.pitch; delta = pose.skew || 0;
      phase[slot] = theta; pitch[slot] = beta; skew[slot] = delta; available = 1;
    }
    const dist = speed*dt;
    for (let d = STEP-since; d <= dist; d += STEP) {
      const f = d/dist;
      slot = (slot+1)%SAMPLES;
      phase[slot] = theta+(pose.angle-theta)*f;
      pitch[slot] = beta+(pose.pitch-beta)*f;
      skew[slot] = delta+((pose.skew||0)-delta)*f;
      available = Math.min(SAMPLES,available+1);
    }
    since = (since+dist)%STEP; travel += dist; age += dt;
    theta = pose.angle; beta = pose.pitch; delta = pose.skew || 0;
  }
  function sample(p,arm,d,coil,induction) {
    if (d > Math.min(REACH,travel)) return false;
    let angle = theta, tilt = beta, yaw = delta;
    if (d > 0) {
      const n = Math.max(0,(d-since)/STEP), idx = Math.floor(n);
      const k = (slot-idx+SAMPLES)%SAMPLES, older = (k+SAMPLES-1)%SAMPLES;
      const t = d < since ? d/since : n-idx;
      if (d < since) {
        angle += (phase[k]-angle)*t; tilt += (pitch[k]-tilt)*t; yaw += (skew[k]-yaw)*t;
      } else {
        angle = phase[k]+(phase[older]-phase[k])*t;
        tilt = pitch[k]+(pitch[older]-pitch[k])*t; yaw = skew[k]+(skew[older]-skew[k])*t;
      }
    }
    angle += arm*TAU/3;
    const sn = Math.sin(angle), cs = Math.cos(angle);
    const fade = d/REACH, near = Math.min(1,d/.9);
    const tube = RADIUS*Math.sqrt((1-induction)/(1-induction*(1+d/Math.hypot(RADIUS,d))));
    // Circulation about each filament, wrapped in a normal plane (radial/axial).
    const roll = coil + 2.8*age - .67*d;
    const core = near*(.10+.23*fade);
    const radial = tube + core*Math.cos(roll);
    const tipX = .22*Math.sin(tilt), tipZ = .22*Math.cos(tilt) + core*Math.sin(roll);
    const bx = cs*tipX-sn*radial;
    p.x = Math.cos(yaw)*bx-Math.sin(yaw)*tipZ;
    p.y = ROTOR.y+sn*tipX+cs*radial;
    p.z = ROTOR.z+Math.sin(yaw)*bx+Math.cos(yaw)*tipZ-d;
    p.fade = near*(1-fade);
    return true;
  }
  return { initialise, advance, sample, get reach() { return REACH; }, get distance() { return travel; } };
}
