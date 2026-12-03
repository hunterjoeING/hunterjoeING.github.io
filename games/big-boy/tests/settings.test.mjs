import assert from 'node:assert/strict';
import test from 'node:test';
import { antialiasBuffer, modelQuality } from '../bb-quality.js';
import { createGraphicsSettings, loadSettings } from '../bb-settings.js';

test('Invalid or blocked storage restores defaults', () => {
  const defaults = { aoLevel: null, shadows: true, lights: false, antialias: 'fxaa' };
  for (const win of [{}, { get localStorage() { throw Error('blocked'); } },
    ...['null', '5', '{', '{"aoLevel":"3","shadows":0}'].map(s => ({ localStorage: { getItem: () => s } }))]) {
    assert.deepEqual(loadSettings(win), defaults);
  }
});

test('The settings menu applies live choices, persists them and samples FPS while open', () => {
  const data = new Map(), controls = new Map();
  const win = { localStorage: { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) } };
  function element(id) {
    const events = new Map(), el = {
      id, addEventListener(type, fn) { events.set(type, fn); },
      setAttribute(k, v) { this[k] = v; }, focus() { doc.activeElement = this; },
      emit(type) { events.get(type)(); }
    };
    controls.set(id, el);
    return el;
  }
  const levels = [0, 1, 2, 3].map(i => Object.assign(element('ao' + i), { value: String(i) }));
  const doc = {
    getElementById(id) { return controls.get(id) ?? element(id); },
    querySelectorAll: () => levels, addEventListener() {}
  };
  const pipe = { aoLevel: 2, forcedLevel: null, capable: true,
    setShadows(on) { this.shadows = on; }, setAntialias(on) { this.antialias = on; }, setAoLevel(n) { this.aoLevel = n ?? 2; } };
  const graphics = createGraphicsSettings(doc, win, pipe);
  const panel = controls.get('bb-settings'), toggle = controls.get('bb-btn-settings');
  panel.hidden = true;
  toggle.emit('click');
  assert.equal(panel.hidden, false);
  assert.equal(doc.activeElement, levels[2]);
  levels[3].emit('change');
  assert.equal(pipe.aoLevel, 3);
  const shadows = controls.get('bb-shadows');
  shadows.checked = false; shadows.emit('change');
  assert.equal(pipe.shadows, false);
  assert.equal(controls.get('bb-ao-options').disabled, true);
  assert.ok(!shadows.disabled);
  const antialias = controls.get('bb-antialias');
  antialias.value = 'ssaa'; antialias.emit('change');
  assert.equal(pipe.antialias, 'ssaa');
  assert.deepEqual([...data.keys()], ['big_boy_settings']);
  graphics.setLights(true);
  assert.deepEqual(loadSettings(win), { aoLevel: 3, shadows: false, lights: true, antialias: 'ssaa' });
  assert.equal(createGraphicsSettings(doc, win, pipe).lights, true);
  assert.equal(antialias.value, 'ssaa');
  assert.equal(shadows.checked, false);
  assert.equal(pipe.antialias, 'ssaa');
  shadows.checked = true; shadows.emit('change');
  assert.equal(controls.get('bb-ao-options').disabled, false);
  assert.equal(pipe.aoLevel, 3);
  for (let i = 0; i <= 25; i++) graphics.frame(1000 + i * 20);
  assert.equal(controls.get('bb-settings-fps').textContent, '50');
  graphics.close(true);
  assert.ok(panel.hidden);
  assert.equal(doc.activeElement, toggle);
});


test('R8 booleans migrate and the supersampling buffer is bounded in a narrow viewport', () => {
  for (const [stored, expected] of [[true, 'fxaa'], [false, 'off'], ['ssaa', 'ssaa'], ['invalid', 'fxaa']]) {
    const win = { localStorage: { getItem: () => JSON.stringify({ antialias: stored }) } };
    assert.equal(loadSettings(win).antialias, expected);
  }
  const low = modelQuality({ hardwareConcurrency: 4 });
  assert.deepEqual(antialiasBuffer('fxaa', 390, 844, 1, low), { width: 312, height: 675 });
  assert.deepEqual(antialiasBuffer('ssaa', 390, 844, 1, low), { width: 488, height: 1055 });
  assert.deepEqual(antialiasBuffer('ssaa', 1400, 785, 1, low), { width: 2100, height: 1178 });
});
