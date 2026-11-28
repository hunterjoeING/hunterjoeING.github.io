import { formatTime } from './pod-race.js?v=0.2.0';
import { saveSettings } from './pod-settings.js?v=0.2.0';
import { LAPS } from './pod-results.js?v=0.2.0';
import { damageStage } from './pod-damage.js?v=0.2.0';
const byId = id => document.getElementById(id);
const qualityNames = ['Niedrig', 'Mittel', 'Hoch'], aoNames = ['Aus', 'Niedrig', 'Mittel', 'Stark'];
export class HUD {
  constructor(game) {
    this.game = game;
    this.el = {};
    for (const key of ['speed', 'lap', 'position', 'score', 'combo', 'boost', 'shield', 'damage', 'time', 'draft', 'sector', 'split', 'delta', 'fps'])
      this.el[key] = byId('hud-' + key);
    this.panel = byId('pod-settings');
    this.toggle = byId('pod-gear');
    this.toastEl = byId('pod-lap-toast');
    this.flashEl = byId('pod-flash');
    this.toggle.addEventListener('click', () => this.setOpen(this.panel.hidden));
    this.panel.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        this.setOpen(false);
        this.toggle.focus();
      }
    });
    document.addEventListener('pointerdown', e => {
      if (!this.panel.hidden && !this.panel.contains(e.target) && !this.toggle.contains(e.target))
        this.setOpen(false);
    });
    for (const key of ['quality', 'ao', 'shadows', 'ghost', 'fps']) {
      const el = byId('set-' + key), select = el.tagName === 'SELECT';
      if (select)
        el.value = game.settings[key] ?? '';
      else
        el.checked = game.settings[key];
      el.addEventListener('change', () => {
        game.settings[key] = select ? (el.value === '' ? null : Number(el.value)) : el.checked;
        if (!game.debug) saveSettings(game.storage, game.settings);
        game.scene.applySettings();
        this.update();
      });
    }
    byId('set-ao').disabled = !game.scene.policy.capable || game.scene.policy.forced !== null;
    byId('btn-pod-restart').addEventListener('click', () => { this.setOpen(false); game.start(); });
    const version = byId('pod-version');
    version.addEventListener('click', () => window.ArcadeUpdates?.openChangelog('podracer', version));
  }

  setOpen(open) {
    this.panel.hidden = !open;
    this.toggle.setAttribute('aria-expanded', String(open));
    this.game.settingsOpen = open;
    this.game.controls.keys.clear();
    if (open) {
      this.update();
      byId('set-quality').focus();
      this.game.audio.stopEngine();
    }
  }

  toast(text, duration = 1.3) {
    this.toastEl.textContent = text;
    this.toastEl.classList.toggle('visible', Boolean(text));
    this.toastLeft = duration;
  }

  tick(dt) {
    if (this.toastLeft > 0 && (this.toastLeft -= dt) <= 0)
      this.toastEl.classList.remove('visible');
  }

  flash() {
    this.flashEl.classList.remove('hit');
    void this.flashEl.offsetWidth;
    this.flashEl.classList.add('hit');
  }

  split(e) {
    this.el.split.textContent = (e.finish ? 'Runde ' : 'Sektor ') + formatTime(e.finish ? e.time : e.sector);
    const d = e.delta;
    this.el.delta.textContent = d === null ? '' : (d <= 0 ? '−' : '+') + Math.abs(d).toFixed(2).replace('.', ',') + ' s';
    this.el.delta.className = d === null ? '' : d <= 0 ? 'fast' : 'slow';
  }

  update() {
    const { drive: d, scene, settings, mode } = this.game, el = this.el;
    el.speed.textContent = mode === 'menu' || mode === 'countdown' ? '0' : Math.round(d.speed * 3.6);
    el.lap.textContent = d.lap + '/' + LAPS;
    const damage = damageStage(d.hull);
    el.damage.hidden = !damage;
    el.damage.textContent = damage < 3 ? '◆' : '⚠';
    el.damage.dataset.level = damage;
    el.damage.title = 'Rumpfschaden ' + Math.round(d.hull * 100) + ' %';
    el.time.textContent = formatTime(d.finishTime ?? (d.result ? d.raceTime : d.clock.elapsed));
    el.position.textContent = 'P' + d.position + '/4';
    el.score.textContent = Math.round(d.score).toLocaleString('de-DE');
    el.combo.textContent = d.combo + '×';
    el.shield.value = d.shield;
    el.boost.value = d.boostEnergy;
    el.draft.hidden = !d.draft;
    el.sector.textContent = d.section.name;
    el.fps.hidden = !settings.fps;
    if (settings.fps)
      el.fps.textContent = scene.policy.fps + ' FPS';
    if (!this.panel.hidden)
      byId('pod-quality-status').textContent =
        'Aktiv · ' + qualityNames[scene.policy.quality] + ' / AO ' + aoNames[scene.policy.ao] +
          (scene.policy.forced !== null ? ' (URL)' : '') + ' · ' + scene.policy.fps + ' FPS';
  }
}
