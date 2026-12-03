import { aaModes, defaultAA } from './bb-quality.js';

const STORAGE_KEY = 'big_boy_settings';

export function loadSettings(win) {
  let saved;
  try { saved = JSON.parse(win.localStorage.getItem(STORAGE_KEY)); } catch { /* Storage can be unavailable. */ }
  const level = saved?.aoLevel;
  const legacy = {true:'fxaa', false:'off', ssaa:'ssaa4'};
  const previous = saved?.antialias;
  const migrated = typeof previous === 'boolean' || previous === 'ssaa' ? legacy[previous] : null;
  if (migrated) {
    try { win.localStorage.setItem(STORAGE_KEY, JSON.stringify({...saved,antialias:migrated})); }
    catch { /* The in-memory choice still applies with read-only storage. */ }
  }
  return {
    lights: saved?.lights === true,
    aoLevel: Number.isInteger(level) && level >= 0 && level <= 3 ? level : null,
    antialias: migrated ?? (aaModes.includes(previous) ? previous : defaultAA(win)),
    shadows: typeof saved?.shadows === 'boolean' ? saved.shadows : true
  };
}

export function createGraphicsSettings(doc, win, pipe) {
  const settings = loadSettings(win);
  const byId = id => doc.getElementById(id);
  const toggle = byId('bb-btn-settings'), panel = byId('bb-settings');
  const group = byId('bb-ao-options'), status = byId('bb-ao-status');
  const levels = Array.from(doc.querySelectorAll('[name="bb-ao"]'));
  const shadows = byId('bb-shadows'), antialias = byId('bb-antialias');
  const fps = byId('bb-settings-fps');
  let displayedLevel, since = null, frames = 0;

  function save() {
    try { win.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* Keep this session's choice. */ }
  }
  function showAO() {
    displayedLevel = pipe.aoLevel;
    for (const radio of levels) radio.checked = Number(radio.value) === displayedLevel;
    group.disabled = !settings.shadows || !pipe.capable || pipe.forcedLevel !== null;
    if (!settings.shadows) status.textContent = 'Kontaktschatten · Schatten ausgeschaltet';
    else if (!pipe.capable) status.textContent = 'Kontaktschatten auf diesem Gerät nicht verfügbar';
    else if (pipe.forcedLevel !== null) status.textContent = 'Kontaktschatten · per URL vorgegeben';
    else status.textContent = settings.aoLevel === null ? 'Kontaktschatten · automatisch' : 'Kontaktschatten · manuell';
  }
  for (const radio of levels) {
    function select() {
      const level = Number(radio.value);
      if (group.disabled || settings.aoLevel === level) return;
      settings.aoLevel = level;
      pipe.setAoLevel(level);
      showAO();
      save();
    }
    radio.addEventListener('change', select);
    // Clicking the already active automatic level pins it, too.
    radio.addEventListener('click', select);
  }
  shadows.checked = settings.shadows;
  pipe.setShadows(settings.shadows);
  shadows.addEventListener('change', () => {
    settings.shadows = shadows.checked;
    pipe.setShadows(settings.shadows);
    showAO();
    resetFps();
    save();
  });
  const multisample = antialias.querySelector?.('[value="msaa"]');
  if (multisample && !pipe.supportsMSAA) {
    multisample.disabled = true;
    multisample.textContent += ' · nicht verfügbar';
    if (settings.antialias === 'msaa') settings.antialias = 'fxaa';
  }
  antialias.value = settings.antialias;
  pipe.setAntialias(settings.antialias);
  antialias.addEventListener('change', () => {
    settings.antialias = antialias.value;
    pipe.setAntialias(settings.antialias);
    resetFps();
    save();
  });
  pipe.setAoLevel(settings.aoLevel);

  function close(restoreFocus = false) {
    if (panel.hidden) return false;
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
    return true;
  }
  function resetFps() {
    since = null;
    frames = 0;
    fps.textContent = '–';
  }
  toggle.addEventListener('click', () => {
    if (close(true)) return;
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    showAO();
    resetFps();
    (group.disabled ? shadows : levels[displayedLevel]).focus();
  });
  function outside(event) {
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) close();
  }
  doc.addEventListener('click', outside);
  doc.addEventListener('focusin', outside);
  doc.addEventListener('visibilitychange', resetFps);

  function frame(now) {
    if (panel.hidden || doc.hidden) return;
    if (displayedLevel !== pipe.aoLevel) showAO();
    if (since === null) { since = now; return; }
    frames++;
    if (now - since < 500) return;
    fps.textContent = String(Math.round(frames * 1000 / (now - since)));
    since = now;
    frames = 0;
  }
  return { close, frame, get lights() { return settings.lights; },
    setLights(on) { settings.lights = on; save(); } };
}
