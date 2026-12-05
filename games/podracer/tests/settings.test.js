import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { GraphicsPolicy, SETTINGS_KEY, QUALITY, loadSettings, saveSettings } from '../pod-settings.js?v=0.2.0';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
test('settings survive reload, missing storage, invalid JSON and invalid per-field types', () => {
  const data = new Map(), store = { getItem: k => data.get(k), setItem: (k, v) => data.set(k, v) };
  const defaults = loadSettings(null);
  assert.deepEqual(defaults, { quality: null, ao: null, shadows: true, ghost: true, fps: false });
  for (const bad of ['broken', 'null', '[]', '{"quality":5,"ao":-1,"shadows":42,"ghost":"no","fps":"1"}']) {
    data.set(SETTINGS_KEY, bad);
    assert.deepEqual(loadSettings(store), defaults);
  }
  const valid = { quality: 0, ao: 3, shadows: false, ghost: false, fps: true };
  saveSettings(store, valid);
  assert.deepEqual(loadSettings(store), valid);
  saveSettings(null, valid);
});
test('device defaults require a narrow screen AND weak hardware; modern phones start high', () => {
  const settings = loadSettings(null);
  const policy = (w, cores, mem) => new GraphicsPolicy(settings, w, { hardwareConcurrency: cores, deviceMemory: mem }, null, true);
  assert.equal(policy(390, 6, undefined).quality, 2);
  assert.equal(policy(390, 6, undefined).ao, 2);
  assert.equal(policy(768, 8, 4).quality, 0);
  assert.equal(policy(390, 4, 8).ao, 0);
  assert.equal(policy(1280, 4, 4).quality, 2);
  assert.deepEqual(QUALITY.map(q => q.particles), [48, 96, 160]);
});
test('two sustained slow FPS windows lower automatic choices, leaving pinned choices intact', () => {
  const cfg = loadSettings(null), p = new GraphicsPolicy(cfg, 390, { hardwareConcurrency: 8 }, null, true);
  for (let i = 0; i < 41; i++)
    p.frame(.05);
  assert.equal(p.quality, 1);
  assert.equal(p.ao, 1);
  cfg.quality = 2;
  for (let i = 0; i < 41; i++)
    p.frame(.05);
  assert.equal(p.quality, 2);
  assert.equal(p.ao, 0);
  cfg.ao = 3;
  p.resetMeter();
  for (let i = 0; i < 180; i++)
    p.frame(1 / 30);
  assert.equal(p.ao, 3);
  assert.equal(p.fps, 30);
});
test('AO URL override wins, float-buffer support gates post-processing', () => {
  const settings = { ao: 3, quality: 2 };
  for (const [arg, cap, result] of [['0', true, 0], ['1', true, 2], ['9', true, 3], ['1', false, 0]])
    assert.equal(new GraphicsPolicy(settings, 390, {}, arg, cap).ao, result);
});
test('feature release has player-facing attribution, ordered versions and an eligible update banner', () => {
  const window = {};
  runInNewContext(read('../../../shared/releases.js'), { window });
  const releases = Array.from(window.ARCADE_RELEASES.releases).filter(x => x.app === 'podracer');
  const [patch, r, previous] = releases;
  assert.deepEqual([patch.version, patch.type, patch.author, patch.model], ['0.2.1', 'patch', 'Joe', 'Neon']);
  assert.deepEqual([r.version, previous.version, r.date, r.type, r.author, r.model], ['0.2.0', '0.1.2', '2026-11-28', 'feature', 'Michi', 'Sol 6.2']);
  assert.notEqual(r.banner, false);
  assert.ok(r.highlights.length >= 3 && r.highlights.length <= 5);
  assert.doesNotMatch(JSON.stringify([patch, r]), /Codex|Cursor|Antigravity|\bCLI\b|GTA/i);
});
test('own browser imports, style sheet, release catalogue and exact GTAO mapping resolve locally', async () => {
  const html = read('../index.html');
  const loader = html.match(/<style id="pod-arcade-theme"><\/style>\s*<script>([\s\S]+?)<\/script>/)[1];
  const style = {};
  await runInNewContext(loader, {
    document: { getElementById: () => style },
    fetch: async path => {
      assert.equal(path, '../../shared/arcade.css');
      return { text: () => read('../../../shared/arcade.css') };
    }
  });
  assert.match(style.textContent, /\.arcade-topbar/);
  assert.doesNotMatch(style.textContent, /@import[^\n]*https?:/);
  const imports = JSON.parse(html.match(/<script type="importmap">([\s\S]+?)<\/script>/)[1]).imports;
  assert.equal(imports['three/addons/postprocessing/GTAOPass.js'], './vendor/three-0.170.0-addons/postprocessing/GTAOPass.js?v=0.2.0');
  const modules = readdirSync(new URL('../', import.meta.url)).filter(f => /^pod-.*\.js$/.test(f));
  const sources = [html, ...modules.map(f => read('../' + f))];
  const versions = new Map();
  for (const source of sources)
    for (const [, name, v] of source.matchAll(/["']\.\/(pod-[\w-]+\.js|styles\.css)([^"']*)["']/g)) {
      assert.match(v, /^\?v=0\.2\.0(?:&r=6)?$/, name);
      if (versions.has(name)) assert.equal(v, versions.get(name), name);
      versions.set(name, v);
      assert.ok(read('../' + name).length);
    }
  for (const name of ['pod-game.js', 'pod-scene.js', 'pod-planet.js', 'pod-wear.js', 'pod-dust.js', 'pod-fx.js'])
    assert.equal(versions.get(name), '?v=0.2.0&r=6', name);
  assert.match(html, /shared\/releases\.js\?v=0\.2\.0/);
  assert.match(html, /shared\/update-banner\.js\?v=0\.4\.0/);
});
