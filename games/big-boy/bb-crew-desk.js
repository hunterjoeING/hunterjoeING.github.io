import { Vector3 } from 'three';
import { cabAim, cabEye, instruments } from './bb-cab-instruments.js';
import { brakeContactBar } from './bb-brake-rig.js';
import { brakeNotches } from './bb-air-brake.js';
const $ = (id) => document.getElementById(id);
const formats = [0, 1, 2].map(
  (n) => new Intl.NumberFormat('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n })
);
const fmt = (n, d = 1) => formats[d].format(n);
export function bindCrewDesk(
  physics,
  state,
  studio,
  viewport,
  audio,
  sync,
  syncSound,
  fly,
  drawer,
  apply,
  cabAnchor
) {
  const b = physics.brake,
    c = physics.cab,
    auto = $('bb-auto-brake'),
    ind = $('bb-loco-brake'),
    layer = $('bb-cab-pins'),
    picker = $('bb-crew-picker'),
    list = $('bb-cab-select'),
    operate = $('bb-operate');
  brakeNotches.forEach((name, i) => auto.add(new Option(name, i)));
  auto.value = b.notch;
  auto.onchange = () => (b.notch = Number(auto.value));
  ind.oninput = () => {
    b.independent = ind.valueAsNumber / 100;
    readouts();
  };
  const meters = [
    ['main', 'Hauptbehälter', 10],
    ['pipe', 'Hauptleitung', 6],
    ['engineBar', 'Bremszylinder', 4]
  ].map(([key, title, max]) => {
    const el = document.createElement('div');
    el.className = 'bb-air-meter';
    el.setAttribute('role', 'meter');
    el.setAttribute('aria-label', title);
    el.setAttribute('aria-valuemin', '0');
    el.setAttribute('aria-valuemax', String(max));
    el.innerHTML = '<i aria-hidden="true"></i><strong></strong><span></span>';
    el.lastChild.textContent = title;
    $('bb-air-dials').append(el);
    return { el, key, max, centibar: NaN };
  });
  function readouts() {
    auto.value = b.notch;
    ind.value = Math.round(b.independent * 100);
    $('bb-loco-percent').value = ind.value + ' %';
    for (const meter of meters) {
      const { el, key, max } = meter;
      const centibar = Math.round(b[key] * 100);
      if (centibar === meter.centibar) continue;
      meter.centibar = centibar;
      el.firstChild.style.setProperty('--pointer', (b[key] / max) * 142 - 71 + 'deg');
      el.children[1].textContent = fmt(b[key]) + ' bar';
      el.setAttribute('aria-valuenow', b[key].toFixed(2));
      el.setAttribute('aria-valuetext', el.children[1].textContent);
    }
    $('bb-deceleration').value = fmt(b.deceleration, 2) + ' m/s²';
    $('bb-stop-distance').value = fmt(b.distance, 0) + ' m';
  }
  const choose = (n, steps) => steps.find((v) => v > n + 0.005) ?? steps[0];
  let selected = 'throttle',
    lastBell = 0,
    autoDoor = false,
    aimRequested = false,
    gazeTime = 0,
    gazePreview = false;
  const indicators = new Set(['air', 'water', 'steam', 'pressure', 'reservoir', 'oil']);
  function select(id, aim = true, previewDoor = true) {
    operate.disabled = indicators.has(id);
    aimRequested = aim;
    state.cabSelection = selected = id;
    list.value = id;
    if (autoDoor && id !== 'door') {
      c.door = false;
      autoDoor = false;
    }
    if (previewDoor && !state.cabTourActive && id === 'door' && !c.door) {
      c.door = true;
      autoDoor = true;
    }
  }
  function use(id) {
    if (state.cabTourActive || indicators.has(id)) return;
    const previouslyOpen = c.door,
      preview = autoDoor && id === 'door';
    select(id);
    autoDoor = false;
    if (id === 'cocks') c.manualCocks = true;
    if (id === 'throttle') physics.throttle = choose(physics.throttle, [0, 0.25, 0.5, 0.75, 1]);
    else if (id === 'reverser') physics.cutoff = choose(physics.cutoff, [-0.6, 0, 0.25, 0.5, 0.75]);
    else if (id === 'automatic') b.notch = (b.notch + 1) % 4;
    else if (id === 'independent') b.independent = choose(b.independent, [0, 0.5, 1]);
    else if (id === 'testCock') c.testCock = (c.testCock + 1) % 4;
    else if (id === 'whistle') {
      audio.blowWhistle();
      c.whistle = 1.65;
      syncSound();
    } else if (id === 'bell') {
      c.bell = !c.bell;
      if (c.bell) {
        audio.setEnabled(true);
        audio.ringBell();
        lastBell = 0;
        syncSound();
      }
    } else if (id === 'lights') document.querySelector('[data-bb-toggle="lights"]').click();
    else if (id === 'door') c.door = preview || !previouslyOpen;
    else if (typeof c[id] === 'boolean') c[id] = !c[id];
    sync();
    readouts();
  }
  const vp = new Vector3(),
    backhead = new Vector3(-11.1, 3.26, 0);
  const pins = instruments.map(([id, label, ...at]) => {
    list.add(new Option(label, id));
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'bb-crew-pin';
    el.ariaLabel = label;
    el.dataset.instrument = id;
    const name = document.createElement('span');
    name.textContent = label;
    el.append(name);
    layer.append(el);
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !state.cabTourActive) select(id);
    });
    el.onfocus = () => { if (!state.cabTourActive) select(id); };
    el.onclick = () => use(id);
    return { id, label, at: new Vector3(...at), el };
  });
  function inspect(id = 'throttle') {
    drawer(false);
    state.cabSurvey = true;
    state.boilerCutaway = false;
    apply();
    select(id);
    if (id === 'automatic' && viewport.clientWidth >= 600) fly([-12.72, 3.31, 0.64], [-11.38, 2.94, 1.17], 0.8);
    else fly(cabEye, cabAim, 0.75);
  }
  list.onchange = () => select(list.value);
  operate.onclick = () => use(selected);
  const callouts = [
    [-3.05, 1.58, 1.21],
    [-3.87, 0.91, 0.83]
  ].map((at) => {
    const el = document.createElement('span');
    el.className = 'bb-brake-label';
    el.hidden = true;
    viewport.append(el);
    return { el, at: new Vector3(...at) };
  });
  function frame(dt, simDt) {
    if (c.bell && simDt > 0) {
      lastBell += simDt;
      if (lastBell > 1.2) {
        audio.ringBell();
        lastBell %= 1.2;
      }
    }
    const cam = studio.camera,
      near =
        cam.position.distanceToSquared(backhead) < 17 && cam.position.x < -11.15 && Math.abs(cam.position.z) < 1.9;
    state.cabNear = near;
    state.cabInterior =
      near &&
      cam.position.x >= -13.56 &&
      cam.position.y > 2.12 &&
      cam.position.y < 4.4 &&
      Math.abs(cam.position.z) < 1.5;
    state.cabVisible = cam.position.distanceToSquared(backhead) < 225;
    layer.hidden = !near;
    picker.hidden = !near || state.cabTourActive;
    const survey = state.crewTour || state.cabSurvey;
    const fov = state.cabTourActive && near ? (viewport.clientWidth <= 660 ? 61 : 36)
      : near && viewport.clientWidth < 600 ? 76 : near && survey && cam.position.x < -12.8 ? 48 : 40;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    for (const [i, { el, at }] of callouts.entries()) {
      el.hidden = near || state.selectedPartId !== 'air_brake' || (state.tourIndex < 0 && !state.showLabels);
      if (!el.hidden) {
        vp.copy(at).project(cam);
        el.hidden = vp.z > 1 || vp.z < -1 || Math.abs(vp.x) > 0.96 || Math.abs(vp.y) > 0.94;
        el.style.left = 50 + vp.x * 50 + '%';
        el.style.top = 50 - vp.y * 50 + '%';
        el.textContent = i
          ? b.engineBar >= brakeContactBar
            ? 'Klotz liegt an'
            : 'Klotz frei'
          : 'Bremszylinder · ' + fmt(b.engineBar) + ' bar';
      }
    }
    if (!near) {
      if (gazePreview && autoDoor) {
        c.door = false;
        autoDoor = false;
      }
      gazeTime = 0;
      gazePreview = false;
      return;
    }
    const cabTour = state.cabTourActive || state.crewTour;
    if (!state.cabTourActive && aimRequested && viewport.clientWidth < 600) {
      const pin = pins.find((p) => p.id === selected);
      cabAnchor(selected, pin.at, vp);
      fly(cabEye, [vp.x, vp.y - 0.17, vp.z * 0.93], 0.38);
      aimRequested = false;
    }
    let status = '';
    for (const { id, at, el } of pins) {
      cabAnchor(id, at, vp).project(cam);
      const inView = vp.z >= -1 && vp.z <= 1 && Math.abs(vp.x) < 1.02 && Math.abs(vp.y) < 1;
      if (id === 'door' && !cabTour) {
        const looking = inView && Math.abs(vp.x) < 0.11 && Math.abs(vp.y) < 0.13;
        gazeTime = looking ? gazeTime + dt : 0;
        if (!looking && gazePreview) {
          if (autoDoor) c.door = false;
          autoDoor = false;
          gazePreview = false;
        }
        if (looking && gazeTime > 0.55 && !gazePreview) {
          select('door');
          gazePreview = true;
        }
      }
      el.hidden = !inView || Boolean(state.cabTourActive && id !== selected);
      if (inView) {
        el.style.left = 50 + 50 * vp.x + '%';
        el.style.top = 50 - 50 * vp.y + '%';
        el.style.setProperty('--pin-shift', vp.x > 0.72 ? '-94%' : vp.x < -0.72 ? '-6%' : '-50%');
      }
      el.classList.toggle('is-current', id === selected);
      if (id === selected) {
        if (id === 'throttle' || id === 'reverser')
          status = fmt(100 * (id === 'throttle' ? physics.throttle : physics.cutoff), 0) + ' %';
        else if (id === 'automatic') status = brakeNotches[b.notch];
        else if (id === 'independent') status = fmt(b.independent * 100, 0) + ' %';
        else if (id === 'testCock') {
          const value = c.testCock,
            level = (value - 1) * 0.35 + 0.025;
          status = value
            ? (c.water >= level ? 'Wasser' : 'Dampf') + ' · ' + ['', 'unten', 'mittig', 'oben'][value]
            : 'Zu';
        } else if (id === 'water') status = fmt(c.water * 100, 0) + ' %';
        else if (id === 'reservoir') status = fmt(b.main) + ' bar';
        else if (id === 'air') status = fmt(b.pipe) + ' / ' + fmt(b.engineBar) + ' bar';
        else if (id === 'pressure' || id === 'steam')
          status =
            fmt(id === 'pressure' ? physics.boilerPressureBar : c.stoker ? physics.boilerPressureBar * 0.63 : 0) +
            ' bar';
        else if (id === 'door') status = c.door ? 'Offen' : 'Geschlossen';
        else if (id === 'lights') status = state.lights ? 'Ein' : 'Aus';
        else if (typeof c[id] === 'boolean') status = c[id] ? 'Ein' : 'Aus';
      }
    }
    const readonly = indicators.has(selected);
    operate.textContent = status ? (readonly ? status : 'Bedienen · ' + status) : 'Bedienen';
  }
  return {
    frame,
    readouts,
    inspect,
    select,
    use,
    previewSound(id) {
      if (id === 'whistle' && audio.enabled) audio.blowWhistle();
    },
    leave() {
      if (autoDoor) c.door = false;
      autoDoor = false;
    }
  };
}
