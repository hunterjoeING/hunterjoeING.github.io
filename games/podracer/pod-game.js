import { PodScene } from './pod-scene.js?v=0.2.0';
import { PodAudio } from './pod-audio.js?v=0.2.0';
import { Drive } from './pod-drive.js?v=0.2.0';
import { HUD } from './pod-hud.js?v=0.2.0';
import { PodBoard } from './pod-board.js?v=0.2.0';
import { Controls } from './pod-input.js?v=0.2.0';
import { SECTIONS, JUMP } from './pod-course.js?v=0.2.0';
import { BEST_KEY, loadBest, newScoreRun, recordScore, formatTime } from './pod-race.js?v=0.2.0';
import { GHOST_KEY, loadGhost } from './pod-ghost.js?v=0.2.0';
import { loadSettings } from './pod-settings.js?v=0.2.0';
class PodracerGame {
  constructor() {
    const params = new URLSearchParams(location.search);
    this.debug = params.get('debug') === '1';
    this.seed = params.has('seed') ? Number(params.get('seed')) | 0 : Math.floor(Math.random() * 0x7fffffff);
    try {
      this.storage = window.localStorage;
    }
    catch {
      this.storage = null;
    }
    this.settings = loadSettings(this.storage);
    this.stage = document.getElementById('pod-stage');
    this.canvas = document.getElementById('pod-canvas');
    this.audio = new PodAudio();
    this.scene = new PodScene(this.canvas, this.stage, this.settings);
    this.receive = this.event.bind(this);
    this.input = { steer: 0, target: null, boost: false, auto: false, ghost: true };
    this.controls = new Controls(this);
    this.board = new PodBoard(() => this.start());
    this.reset();
    this.mode = 'menu';
    this.hud = new HUD(this);
    this.hud.update();
    const theme = () => this.scene.applyTheme(document.documentElement.dataset.theme === 'light');
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.ArcadeAudio?.syncButton(document.getElementById('btn-mute'));
    if (this.debug)
      this.enableDebug();
    document.addEventListener('visibilitychange', () => {
      this.previous = null;
      this.scene.policy.resetMeter();
      if (document.hidden)
        this.audio.stopEngine();
    });
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  reset() {
    const best = loadBest(this.storage);
    this.drive = new Drive(this.seed, best, loadGhost(this.storage, best), this.receive);
    this.scene.track.setLayout(this.drive.layout);
    this.scene.snap = true;
    this.controls.pointerActive = false;
    this.controls.keys.clear();
    this.hudTimer = 0;
    this.paused = false;
  }

  start() {
    this.reset();
    this.previous = performance.now();
    this.mode = 'countdown';
    this.countdown = 3;
    this.runId = this.debug ? null : newScoreRun(window.ArcadeScores);
    this.board.elOverlay.classList.add('hidden');
    this.canvas.focus({ preventScroll: true });
    this.hud.el.split.textContent = this.hud.el.delta.textContent = '';
    this.hud.toast('3', 1.1);
    this.audio.unlock();
    this.audio.playCue('count');
    this.hud.update();
  }

  finish() {
    const d = this.drive;
    this.mode = 'gameover';
    d.isPlaying = false;
    this.audio.stopEngine();
    window.ArcadeAudio?.fail();
    if (!this.debug)
      recordScore(window.ArcadeScores, this.runId, d.score, d.lap, d.position, d.topKmh);
    this.board.finish(d, !this.debug);
    this.hud.update();
  }

  enableDebug() {
    const race = () => {
      this.settingsOpen = false;
      this.hud.panel.hidden = true;
      this.hud.toggle.setAttribute('aria-expanded', 'false');
      if (this.mode !== 'playing') {
        this.mode = 'playing';
        this.drive.isPlaying = true;
        this.board.elOverlay.classList.add('hidden');
        this.hud.toast('');
      }
    };
    window.__pod = {
      sections: () => SECTIONS.map(({ name, type, s0, s1 }) => ({ name, type, s0, s1 })),
      teleport: (s, u = 0) => {
        if (!Number.isFinite(s) || !Number.isFinite(u))
          return;
        race();
        this.drive.seek(s, u);
        this.scene.snap = true;
        this.hud.el.split.textContent = this.hud.el.delta.textContent = '';
        this.scene.renderFrame(0, this.drive);
        this.hud.update();
      },
      pause: value => { this.paused = Boolean(value); if (this.paused)
        this.audio.stopEngine(); },
      autopilot: value => { this.input.auto = Boolean(value); if (value)
        race(); },
      state: () => { const d = this.drive; return { s: d.s, u: d.u, lap: d.lap, position: d.position, section: d.section.name, fps: this.scene.policy.fps }; }
    };
  }

  event(type, a, b) {
    const d = this.drive, h = this.hud;
    switch (type) {
      case 'record':
        if (!this.debug) {
          try {
            this.storage.setItem(BEST_KEY, JSON.stringify(a));
            if (b)
              this.storage.setItem(GHOST_KEY, JSON.stringify(b));
            else
              this.storage.removeItem(GHOST_KEY);
          }
          catch { /* The record stays usable for this race. */ }
        }
        break;
      case 'gate':
        h.split(a);
        if (a.finish) {
          this.scene.track.setLayout(d.layout);
          this.audio.playLap();
          h.toast((a.record ? 'Bestrunde · ' : 'Rundenzeit · ') + formatTime(a.time) + ' · P' + d.position, 2);
        }
        else {
          this.audio.playCue('gate');
          h.toast('Checkpoint · ' + formatTime(a.sector));
        }
        break;
      case 'section':
        // Timing-line messages have their own split readout; retain the finish toast.
        if (a.s0)
          h.toast(a.name + (a.type === 'fork' ? ' · Spur wählen' : ''), 1.7);
        break;
      case 'ramp':
        h.toast('Sprungkante · ab ' + Math.ceil(JUMP.minSpeed * 3.6) + ' km/h', 1.1);
        break;
      case 'fork':
        h.toast('Gabelung voraus · links weit, rechts kurz', 2);
        break;
      case 'near':
        h.toast('Knapp vorbei!');
        break;
      case 'pass':
        h.toast('Überholt · P' + a + ' · +55');
        break;
      case 'place':
        h.toast('Zurück auf P' + a);
        break;
      case 'pad':
        this.audio.playBoostPad();
        break;
      case 'pickup':
        this.audio.playPickup(a);
        break;
      case 'scrape':
      case 'crash':
        this.scene.burst(d.s, d.u, a, type === 'scrape');
        h.flash();
        this.audio.playCrash();
        break;
      case 'land':
        this.audio.playCue('land');
        break;
      case 'respawn':
        h.toast('Spalte · Zurück am Rand');
        h.flash();
        this.audio.playCrash();
        this.scene.snap = true;
        break;
    }
  }

  loop(now) {
    requestAnimationFrame(this.loop);
    if (document.hidden)
      return;
    const dt = this.previous == null ? 0 : Math.max(0, (now - this.previous) / 1000);
    this.previous = now;
    if (dt > 0 && this.scene.policy.frame(dt))
      this.scene.applySettings();
    const halted = this.paused || this.settingsOpen || document.querySelector('dialog[open],.arcade-modal-backdrop,#abm-drawer.open');
    const step = halted ? 0 : dt;
    this.hud.tick(step);
    if (this.mode === 'countdown' && step) {
      const before = Math.ceil(this.countdown);
      this.countdown -= step;
      if (this.countdown <= 0) {
        this.mode = 'playing';
        this.drive.isPlaying = true;
        this.hud.toast('Start · Offener Canyon');
        this.audio.playCue('go');
      }
      else if (Math.ceil(this.countdown) !== before) {
        this.hud.toast(String(Math.ceil(this.countdown)), 1.1);
        this.audio.playCue('count');
      }
    }
    else if (this.mode === 'playing' && step) {
      this.controls.read(this.input);
      this.input.ghost = this.settings.ghost;
      const steps = Math.ceil(step * 60);
      for (let i = 0; i < steps; i++) {
        this.drive.step(step / steps, this.input);
        if (this.drive.shield <= 0) {
          this.finish();
          break;
        }
      }
      const d = this.drive;
      this.audio.updateEngine(d.speedRatio, d.boostLevel, Math.abs(d.steerInput), d.isPlaying);
    }
    else if (halted)
      this.audio.stopEngine();
    this.hudTimer += dt;
    if (this.hudTimer >= .10) {
      this.hudTimer = 0;
      this.hud.update();
    }
    if (!this.settings.ghost)
      this.drive.showGhost = false;
    this.scene.renderFrame(Math.min(.12, step), this.drive);
  }
}
window.addEventListener('DOMContentLoaded', () => new PodracerGame());
