import { PodScene } from './pod-scene.js?v=0.2.0&r=6';
import { PodAudio } from './pod-audio.js?v=0.2.0';
import { Drive } from './pod-drive.js?v=0.2.0&r=6';
import { HUD } from './pod-hud.js?v=0.2.0';
import { PodBoard } from './pod-board.js?v=0.2.0';
import { Controls } from './pod-input.js?v=0.2.0';
import { JUMP, LENGTH } from './pod-course.js?v=0.2.0';
import { BEST_KEY, loadBest, formatTime } from './pod-race.js?v=0.2.0';
import { GHOST_KEY, loadGhost } from './pod-ghost.js?v=0.2.0';
import { loadSettings } from './pod-settings.js?v=0.2.0';
import { FINISH, ScoreRun } from './pod-results.js?v=0.2.0';
import { installDebug } from './pod-debug.js?v=0.2.0&r=6';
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
      installDebug(this);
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
    this.scene.skyView = false;
    this.scene.contactView = null;
    this.scene.fx.clear();
    this.scene.dust.reset();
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
    this.scoreRun = new ScoreRun(window.ArcadeScores, this.debug);
    this.board.elOverlay.classList.add('hidden');
    this.canvas.focus({ preventScroll: true });
    this.hud.el.split.textContent = this.hud.el.delta.textContent = '';
    this.hud.toast('3', 1.1);
    this.audio.unlock();
    this.audio.playCue('count');
    this.hud.update();
  }

  showResult() {
    const d = this.drive;
    this.mode = 'results';
    this.audio.stopEngine();
    if (d.result.player.dnf) window.ArcadeAudio?.fail();
    this.scoreRun?.submit(d);
    this.board.finish(d, !this.debug);
    this.hud.update();
  }

  event(type, a, b, y, player, energy, carry) {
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
      case 'finish':
        this.mode = 'rollout';
        this.hud.toast('🏁 Im Ziel · P' + d.position, 3.6);
        this.audio.playLap();
        break;
      case 'result':
        this.showResult();
        break;
      case 'contact':
        this.scene.impact(a, b, y, energy, carry);
        if (player) h.flash();
        if (player || Math.min(Math.abs(d.s-a), LENGTH-Math.abs(d.s-a)) < 65)
          this.audio.playCrash(true, energy);
        break;
      case 'gate':
        h.split(a);
        if (a.finish) {
          this.scene.track.setLayout(d.layout);
          if (d.distance < FINISH) this.audio.playLap();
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
        this.scene.burst(d.s, d.u, a, type === 'scrape', d.speed);
        h.flash();
        this.audio.playCrash();
        break;
      case 'land':
        this.scene.land(d);
        this.audio.playCue('land');
        break;
      case 'respawn':
        this.scene.land(d);
        h.toast('Spalte · Zurück am Rand');
        h.flash();
        this.audio.playCrash();
        this.scene.snap = true;
        break;
    }
  }

  loop(now) {
    requestAnimationFrame(this.loop);
    if (document.hidden || this.scene.isPaused()) {
      this.previous = null;
      return;
    }
    const rawDt = this.previous == null ? 0 : Math.max(0, (now - this.previous) / 1000);
    const dt = this.scene.clampDelta(rawDt);
    this.previous = now;
    if (dt > 0 && !this.scene.isInGracePeriod() && this.scene.policy.frame(dt))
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
    else if ((this.mode === 'playing' || this.mode === 'rollout') && step) {
      this.controls.read(this.input);
      this.input.ghost = this.settings.ghost;
      const steps = Math.ceil(step * 60);
      for (let i = 0; i < steps; i++) {
        this.drive.step(step / steps, this.input);
        if (this.drive.result) break;
      }
      const d = this.drive;
      this.audio.updateEngine(d.speedRatio, d.boostLevel, Math.abs(d.steerInput), this.mode === 'playing' || this.mode === 'rollout');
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
