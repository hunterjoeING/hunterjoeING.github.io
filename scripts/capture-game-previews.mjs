#!/usr/bin/env node
/**
 * Captures clean, full-bleed in-game 640x400 WebP screenshots for all 8 Arcade games
 * using local HTTP server + headless Chrome DevTools Protocol (no external npm deps)
 * and Python Pillow for exact 640x400 cover cropping + WebP encoding.
 *
 * Output: shared/game-previews/<slug>.webp
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(REPO_ROOT, 'shared', 'game-previews');
const TMP_DIR = '/tmp/arcade-game-captures';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg'
};

const CAPTURE_HOOKS = {
  '/games/tower/td-game.js': `
window.__TD_CAP = { sim, tdScene, updateHUD, getBranchList };
`,
  '/games/zombie/zb-game.js': `
window.__ZB_CAP = {
  zbScene,
  stageActionScene() {
    document.getElementById('overlay')?.classList.add('hidden');
    running = true;
    gameOver = false;
    wave = 4;
    score = 2480;
    kills = 42;
    squad = 8;
    fireRate = 9.0;
    spreadLevel = 3;
    pierceLevel = 1;
    explosiveLevel = 1;
    dmgMult = 2.2;
    shield = 1;
    shieldGrace = 0.0;
    playerU = -0.06;
    targetU = -0.06;
    shootTimer = 0.11;
    roadScroll = 0.42;
    shakeAmt = 0;

    gates = [
      { side: -1, uMin: -0.94, uMax: 0, z: 0.64, kind: 'add', val: 12, maxVal: 20, dmgAccum: 2.2, stepCost: 3.0, shootable: true, locked: false },
      { side: 1, uMin: 0, uMax: 0.94, z: 0.64, kind: 'add', val: -4, maxVal: 20, dmgAccum: 0, stepCost: 3.0, shootable: false, locked: true }
    ];

    barrels = [
      { u: -0.58, z: 0.46, hp: 2.5, speed: 0.15 },
      { u: 0.62, z: 0.56, hp: 3.0, speed: 0.15 }
    ];

    zombies = [
      { id: 101, u: -0.26, z: 0.27, speed: 0.14, hp: 9, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 102, u: 0.02, z: 0.29, speed: 0.14, hp: 7, maxHp: 12, radius: 0.08, kind: 'fast', hitFlash: 0 },
      { id: 103, u: 0.24, z: 0.31, speed: 0.14, hp: 10, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 104, u: -0.46, z: 0.35, speed: 0.12, hp: 18, maxHp: 24, radius: 0.12, kind: 'brute', hitFlash: 0 },
      { id: 105, u: -0.10, z: 0.37, speed: 0.15, hp: 9, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 106, u: 0.18, z: 0.40, speed: 0.16, hp: 8, maxHp: 10, radius: 0.08, kind: 'fast', hitFlash: 0 },
      { id: 107, u: 0.44, z: 0.38, speed: 0.12, hp: 20, maxHp: 24, radius: 0.12, kind: 'brute', hitFlash: 0 },
      { id: 108, u: -0.32, z: 0.46, speed: 0.14, hp: 11, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 109, u: 0.04, z: 0.49, speed: 0.10, hp: 88, maxHp: 120, radius: 0.17, kind: 'boss', hitFlash: 0 },
      { id: 110, u: 0.36, z: 0.51, speed: 0.14, hp: 11, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 111, u: -0.52, z: 0.55, speed: 0.14, hp: 11, maxHp: 12, radius: 0.08, kind: 'fast', hitFlash: 0 },
      { id: 112, u: -0.18, z: 0.58, speed: 0.14, hp: 11, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 113, u: 0.28, z: 0.72, speed: 0.14, hp: 11, maxHp: 12, radius: 0.08, kind: 'normal', hitFlash: 0 },
      { id: 114, u: -0.22, z: 0.75, speed: 0.12, hp: 22, maxHp: 24, radius: 0.12, kind: 'brute', hitFlash: 0 }
    ];

    bullets = [];
    fx = [];
    floaters = [];
    spawnBurst(-0.26, 0.27, '#fb923c', 16, 0.18, true);
    spawnBurst(0.02, 0.29, '#fde047', 12, 0.14, false);
    spawnBurst(0.04, 0.48, '#f97316', 18, 0.22, true);
    spawnBurst(-0.10, 0.37, '#38bdf8', 10, 0.12, false);

    // Brighten twilight lighting so zombies, squad, muzzle flashes & gates pop even on small mobile tiles
    zbScene.applyTheme(false);
    zbScene.scene.background.setHex(0x16233d);
    zbScene.scene.fog.color.setHex(0x1b2b4a);
    zbScene.scene.fog.density = 0.0068;
    zbScene.hemiLight.intensity = 1.65;
    zbScene.sunLight.intensity = 2.45;
    zbScene.rimLight.intensity = 0.95;
    zbScene.flashLight.intensity = 22.0;
    zbScene.deckMat.color.setHex(0x94a3b8);
    if (zbScene.celestialHaloMat) zbScene.celestialHaloMat.opacity = 0.14;
    if (zbScene.celestial) zbScene.celestial.visible = false;
    zbScene.renderer.toneMappingExposure = 1.24;
    zbScene.bloomPass.strength = 0.34;
    zbScene.bloomPass.threshold = 0.78;

    // Step 2 short real firing cycles so multiple staggered golden plasma volleys fill the lane!
    for (let k = 0; k < 10; k++) {
      step(0.028);
    }
    // Keep zombies vividly colored (no white blowout) while muzzle flash & bullets stay mid-flight
    zombies.forEach((z) => { z.hitFlash = 0; });
    shootTimer = 0.105;
    running = false;
    zbScene.syncAndRender(0.016, {
      running: true, playerU, squad, fireRate, spreadLevel, pierceLevel, explosiveLevel, dmgMult, shield, shieldGrace,
      roadScroll, shootTimer, shakeAmt,
      bullets, zombies, gates, barrels, fx, floaters
    });
  }
};
`
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(REPO_ROOT, decodeURIComponent(cleanUrl));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      if (CAPTURE_HOOKS[cleanUrl]) {
        const body = fs.readFileSync(filePath, 'utf8') + '\n' + CAPTURE_HOOKS[cleanUrl];
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/javascript; charset=utf-8' });
        res.end(body);
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
  }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', (e) => reject(e));
      this.ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { res, rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      });
    });
  }
  send(method, params = {}) {
    return new Promise((res, rej) => {
      const id = ++this.id;
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
    }
    return r.result ? r.result.value : undefined;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function waitForCDP(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const page = list.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

const GAMES = [
  {
    slug: 'podracer',
    url: '/games/podracer/index.html?seed=42',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 1400,
    setupJs: `
      const btn = document.getElementById('ov-start-btn');
      if (btn) btn.click();
      const stage = document.getElementById('pod-stage');
      if (stage) {
        Array.from(stage.children).forEach(el => {
          if (el.id !== 'pod-canvas') el.style.display = 'none';
        });
        stage.style.position = 'fixed';
        stage.style.inset = '0';
        stage.style.width = '100vw';
        stage.style.height = '100vh';
      }
      document.querySelectorAll('.arcade-topbar, .arcade-burger-btn, header').forEach(el => {
        el.style.display = 'none';
      });
      window.dispatchEvent(new Event('resize'));
    `,
    afterWaitMs: 4600,
    clipSelector: '#pod-canvas'
  },
  {
    slug: 'eroadtrip',
    url: '/games/e-roadtrip/index.html?erpreview=autobahn',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 3200,
    setupJs: `
      document.querySelectorAll('.arcade-topbar, .arcade-burger-btn, #er-modal-overlay, #er-results-overlay, .er-hud-top, .er-topbar').forEach(el => {
        el.style.display = 'none';
      });
    `,
    afterWaitMs: 1800,
    clipSelector: '#er-phaser-host canvas, canvas',
    cropBox: [0, 0, 1.0, 0.72]
  },
  {
    slug: 'solitaire3d',
    url: '/games/solitaire3d/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2200,
    setupJs: `
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      const c = document.getElementById('sol3d-canvas');
      if (c) {
        let p = c;
        while (p && p !== document.body) {
          Array.from(p.parentElement.children).forEach(sib => {
            if (sib !== p) sib.style.display = 'none';
          });
          p = p.parentElement;
        }
        c.style.position = 'fixed';
        c.style.inset = '0';
        c.style.width = '100vw';
        c.style.height = '100vh';
      }
      window.dispatchEvent(new Event('resize'));
    `,
    afterWaitMs: 1200,
    clipSelector: '#sol3d-canvas',
    cropBox: [0, 0.04, 1.0, 0.88]
  },
  {
    slug: 'minesweeper',
    url: '/games/minesweeper/index.html?shape=cube',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2200,
    setupJs: `
      // Ensure standard 5x5x5 3D Cube game (NO showcase / NO menu!)
      if (typeof _removeShowcaseSceneOnly === 'function') _removeShowcaseSceneOnly();
      const _origLogicUI = typeof updateLogicalStatusUI === 'function' ? updateLogicalStatusUI : null;
      if (_origLogicUI) updateLogicalStatusUI = () => {};
      geoMode = 'cube';
      level = 2; // 5x5x5 standard cube
      density = 0.16;
      explodeFactor = 1.12;
      openCubesVisible = true; // show colorful 1/2/3/4 numbered cubes while 0-cells carve hollow 3D cavities!
      initGame();
      if (typeof cancelCameraZoomIntro === 'function') cancelCameraZoomIntro();

      // Clean cosmic radial backdrop without telemetry watermark text or DOM HUD
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.background = 'radial-gradient(circle at 50% 44%, #183462 0%, #0a162e 58%, #040917 100%)';
      Array.from(document.body.children).forEach(el => {
        if (el.tagName !== 'CANVAS' || el.id === 'bg-canvas') el.style.display = 'none';
      });
      window.dispatchEvent(new Event('resize'));

      // Crisp isometric 3D perspective showing 3 full cube faces (+X, +Y, +Z)
      ORBIT_CENTER.set(0, 0, 0);
      camSpherical.set(8.3, Math.PI * 0.34, Math.PI * 0.25);
      updateCameraFromSpherical();

      const maxX = Math.max(...grid.map(c => c.x));
      const maxY = Math.max(...grid.map(c => c.y));
      const maxZ = Math.max(...grid.map(c => c.z));

      // First click at front-top-right corner -> triggers safe mine placement & opens a 0-cavity + numbered rim
      const corner = grid.find(c => c.x === maxX && c.y === maxY && c.z === maxZ);
      if (corner) revealCell(corner);

      // Reveal ~16 additional safe outer cells across the 3 visible faces so we see:
      // 1) hollowed 0-cell cavities, 2) rich colorful 1/2/3/4 numbered cubes, 3) crisp intact unrevealed blocks
      const visibleSafe = grid
        .filter(c => !c.mine && !c.revealed && (c.x === maxX || c.y === maxY || c.z === maxZ))
        .sort((a, b) => {
          const da = Math.hypot(maxX - a.x, maxY - a.y, maxZ - a.z);
          const db = Math.hypot(maxX - b.x, maxY - b.y, maxZ - b.z);
          return da - db;
        });

      let opened = 0;
      for (const c of visibleSafe) {
        if (opened >= 16) break;
        if (!c.revealed && !c.mine) {
          revealCell(c);
          opened++;
        }
      }

      // Flag 5 mines right on the visible 3 faces next to the revealed numbered cubes
      const visibleMines = grid
        .filter(c => c.mine && !c.revealed && (c.x === maxX || c.y === maxY || c.z === maxZ))
        .sort((a, b) => {
          const aRev = getCellNeighbors(a).filter(n => n.revealed).length;
          const bRev = getCellNeighbors(b).filter(n => n.revealed).length;
          return bRev - aRev;
        });
      for (const m of visibleMines.slice(0, 5)) {
        toggleCellFlag(m, true);
      }

      if (typeof refreshAllCellMaterials === 'function') refreshAllCellMaterials();
      if (typeof ambientLight !== 'undefined') ambientLight.intensity = 1.1;
      if (typeof mainLight !== 'undefined') mainLight.intensity = 1.65;
      renderer.render(scene, camera);
      window.__FREEZE_RAF = true;
    `,
    afterWaitMs: 250
  },
  {
    slug: 'minesweeper-3d-prompt-test',
    url: '/games/minesweeper-3d-prompt-test/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2000,
    setupJs: `
      const slider = document.getElementById('explode-slider') || document.querySelector('input[type="range"]');
      if (slider) {
        slider.value = '0.32';
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const cc = document.getElementById('canvas-container');
      if (cc) {
        let p = cc;
        while (p && p !== document.body) {
          Array.from(p.parentElement.children).forEach(sib => {
            if (sib !== p) sib.style.display = 'none';
          });
          p = p.parentElement;
        }
        cc.style.position = 'fixed';
        cc.style.inset = '0';
        cc.style.width = '100vw';
        cc.style.height = '100vh';
      }
      window.dispatchEvent(new Event('resize'));
    `,
    afterWaitMs: 1400,
    clipSelector: '#canvas-container canvas'
  },
  {
    slug: 'roadster',
    url: '/games/roadster/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 1200,
    setupJs: `
      if (typeof startCurrentMission === 'function') startCurrentMission();
      else { const b = document.getElementById('ov-btn'); if (b) b.click(); }
      document.querySelectorAll('.arcade-topbar, .arcade-burger-btn, #overlay, #stage-controls').forEach(el => {
        el.style.display = 'none';
      });
    `,
    afterWaitMs: 2100,
    clipSelector: '#gameCanvas',
    cropBox: [0, 0.14, 1.0, 1.0]
  },
  {
    slug: 'zombie',
    url: '/games/zombie/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2000,
    setupJs: `
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      const stage = document.getElementById('stage');
      if (stage) {
        let p = stage;
        while (p && p !== document.body) {
          Array.from(p.parentElement.children).forEach(sib => {
            if (sib !== p) sib.style.display = 'none';
          });
          p = p.parentElement;
        }
        Array.from(stage.children).forEach(el => {
          if (el.id !== 'zCanvas') el.style.display = 'none';
        });
        stage.style.position = 'fixed';
        stage.style.inset = '0';
        stage.style.width = '100vw';
        stage.style.height = '100vh';
      }
      window.dispatchEvent(new Event('resize'));
      if (window.__ZB_CAP) {
        window.__ZB_CAP.zbScene.resize();
        window.__ZB_CAP.stageActionScene();
      }
    `,
    afterWaitMs: 180,
    clipSelector: '#zCanvas'
  },
  {
    slug: 'tower',
    url: '/games/tower/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2200,
    setupJs: `
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.margin = '0';
      const td = document.getElementById('tdCanvas');
      if (td) {
        document.body.appendChild(td);
        Array.from(document.body.children).forEach(el => {
          if (el !== td) el.style.setProperty('display', 'none', 'important');
        });
        td.style.cssText = 'position:fixed!important;left:0!important;top:0!important;width:960px!important;height:600px!important;display:block!important;z-index:999999!important;';
      }

      if (window.__TD_CAP) {
        const { sim, tdScene, getBranchList } = window.__TD_CAP;
        // Bright high-contrast citadel lighting: slate tiles clearly lit + neon lasers & fireballs POP!
        tdScene.applyTheme(false);
        tdScene.scene.background.setHex(0x1b2c4a);
        tdScene.hemiLight.color.setHex(0xf1f5f9);
        tdScene.hemiLight.groundColor.setHex(0x475569);
        tdScene.hemiLight.intensity = 1.85;
        tdScene.sunLight.color.setHex(0xfff7e6);
        tdScene.sunLight.intensity = 2.65;
        tdScene.rimLight.intensity = 1.25;
        tdScene.renderer.toneMappingExposure = 1.38;
        tdScene.bloomPass.strength = 0.44;
        tdScene.bloomPass.threshold = 0.70;
        tdScene.renderer.setSize(960, 600, false);
        tdScene.composer.setSize(960, 600);
        tdScene.camera.aspect = 960 / 600;
        tdScene.camera.updateProjectionMatrix();

        // Tight isometric angle framing the whole serpentine battlefield
        tdScene.cam.targetX = -0.10;
        tdScene.cam.curTargetX = -0.10;
        tdScene.cam.targetZ = 0.20;
        tdScene.cam.curTargetZ = 0.20;
        tdScene.cam.yaw = 0.14;
        tdScene.cam.curYaw = 0.14;
        tdScene.cam.pitch = 0.80;
        tdScene.cam.curPitch = 0.80;
        tdScene.cam.dist = 10.6;
        tdScene.cam.curDist = 10.6;

        // Place 10 varied towers across ALL bends of Cyber-Serpentinen
        sim.gold = 9999;
        const placements = [
          [2, 2, 'pulse', 3],
          [4, 2, 'frost', 3],
          [4, 5, 'mortar', 3],
          [5, 5, 'pulse', 2],
          [7, 4, 'rail', 3],
          [8, 4, 'frost', 3],
          [8, 5, 'mortar', 3],
          [5, 6, 'rail', 2],
          [2, 5, 'pulse', 2],
          [11, 4, 'pulse', 3]
        ];
        for (const [col, row, typeId, targetLvl] of placements) {
          const r = sim.buildTower(col, row, typeId);
          if (r.ok && targetLvl >= 2) {
            sim.upgradeTower(r.tower);
            if (targetLvl >= 3) {
              const branches = getBranchList(typeId);
              if (branches && branches.length) sim.upgradeTower(r.tower, branches[0].id);
            }
          }
        }

        // Launch tough Wave 10 (armored, shielded, fast, boss)
        sim.wave = 9;
        sim.sendNextWave();
        sim.waveBanner = null;

        // Step wave 10 until plenty of enemies are active
        for (let i = 0; i < 200; i++) {
          sim.step(0.04);
          sim.waveBanner = null;
          sim.pendingCardOffer = null;
          if (sim.enemies.length >= 10) break;
        }

        // Spread active enemies cleanly across left, middle AND right bends
        const lane0 = sim.lanes[0];
        const wps = lane0.waypoints;
        const spreadPos = [
          [1.8, 7.5, 5],
          [3.7, 7.5, 5],
          [5.5, 7.5, 5],
          [6.5, 5.4, 6],
          [6.5, 3.6, 6],
          [8.0, 2.5, 7],
          [9.6, 2.5, 7],
          [10.5, 4.2, 8],
          [10.5, 5.8, 8],
          [3.5, 2.8, 2]
        ];
        spreadPos.forEach(([ex, ey, wpIdx], idx) => {
          const existing = sim.enemies[idx];
          if (existing) {
            existing.x = ex;
            existing.y = ey;
            existing.wp = Math.min(wpIdx, wps.length - 1);
            existing.hp = existing.maxHp * (0.45 + (idx % 4) * 0.14);
            if (idx % 3 === 0) existing.slowTimer = 2.0;
            if (idx % 3 === 1) existing.markTimer = 2.0;
          }
        });

        // Add vivid simultaneous combat VFX: Railgun lasers, Pulse beams, Chain Lightning, Mortar fireballs & explosions!
        const t = sim.towers;
        const e = sim.enemies;
        if (t.length >= 8 && e.length >= 8) {
          sim.beams.push(
            { x1: t[4].x, y1: t[4].y, x2: e[3].x, y2: e[3].y, color: '#f472b6', life: 0.24, maxLife: 0.26, width: 4.5 },
            { x1: t[7].x, y1: t[7].y, x2: e[1].x, y2: e[1].y, color: '#f472b6', life: 0.22, maxLife: 0.26, width: 4.0 },
            { x1: t[0].x, y1: t[0].y, x2: e[9].x, y2: e[9].y, color: '#38bdf8', life: 0.22, maxLife: 0.24, width: 3.2 },
            { x1: t[3].x, y1: t[3].y, x2: e[2].x, y2: e[2].y, color: '#38bdf8', life: 0.22, maxLife: 0.24, width: 3.2 },
            { x1: t[9].x, y1: t[9].y, x2: e[7].x, y2: e[7].y, color: '#38bdf8', life: 0.22, maxLife: 0.24, width: 3.2 }
          );
          sim.lightningArcs.push(
            { x1: t[1].x, y1: t[1].y, x2: e[4].x, y2: e[4].y, color: '#67e8f9', life: 0.22, maxLife: 0.24 },
            { x1: t[5].x, y1: t[5].y, x2: e[5].x, y2: e[5].y, color: '#67e8f9', life: 0.22, maxLife: 0.24 }
          );
          sim.projectiles.push(
            { x: (t[2].x + e[1].x) * 0.5, y: (t[2].y + e[1].y) * 0.5, tx: e[1].x, ty: e[1].y, sx: t[2].x, sy: t[2].y, progress: 0.55, color: '#fb923c', mortar: true, speed: 6, r: 0.24 },
            { x: (t[6].x + e[6].x) * 0.5, y: (t[6].y + e[6].y) * 0.5, tx: e[6].x, ty: e[6].y, sx: t[6].x, sy: t[6].y, progress: 0.5, color: '#fb923c', mortar: true, speed: 6, r: 0.24 }
          );
          sim.particles.push(
            { x: e[3].x, y: e[3].y, maxR: 1.55, life: 0.20, maxLife: 0.30, color: '#fb923c', ring: true },
            { x: e[1].x, y: e[1].y, maxR: 1.35, life: 0.22, maxLife: 0.30, color: '#f472b6', ring: true },
            { x: e[5].x, y: e[5].y, maxR: 1.25, life: 0.22, maxLife: 0.30, color: '#67e8f9', ring: true }
          );
          sim.addSparkBurst(e[3].x, e[3].y, '#fde047', 16, 3.2);
          sim.addSparkBurst(e[1].x, e[1].y, '#fb923c', 14, 2.8);
          sim.addSparkBurst(e[7].x, e[7].y, '#38bdf8', 12, 2.6);
        }
        sim.floatTexts = [];
        sim.overdriveTimer = 0;

        // Render twice synchronously & freeze loop so the exact peak-action frame is captured
        tdScene.syncAndRender(0.016, sim, {
          selectedType: 'pulse',
          selectedTower: null,
          hoverTile: null,
          pendingBuildTile: null,
          mineMode: false
        });
        tdScene.syncAndRender(0.016, sim, {
          selectedType: 'pulse',
          selectedTower: null,
          hoverTile: null,
          pendingBuildTile: null,
          mineMode: false
        });
        window.__FREEZE_RAF = true;
      }
    `,
    afterWaitMs: 120
  }
];

async function run() {
  const filterSlugs = process.argv.slice(2).filter(Boolean);
  const targets = filterSlugs.length
    ? GAMES.filter((g) => filterSlugs.includes(g.slug))
    : GAMES;

  const { server, port } = await startServer();
  const cdpPort = 9222 + Math.floor(Math.random() * 500);
  const chrome = spawn('/usr/bin/google-chrome', [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--autoplay-policy=no-user-gesture-required',
    `--remote-debugging-port=${cdpPort}`,
    '--window-size=960,600',
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    const wsUrl = await waitForCDP(cdpPort);
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__FREEZE_RAF = false;
        const _origRAF = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = function(cb) {
          if (window.__FREEZE_RAF) return 0;
          return _origRAF(cb);
        };
      `
    });

    for (const game of targets) {
      console.log(`Capturing ${game.slug}...`);
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: game.width,
        height: game.height,
        deviceScaleFactor: 1,
        mobile: false
      });
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
      await sleep(250);
      await cdp.eval(`localStorage.setItem('arcade_theme', ${JSON.stringify(game.theme || 'dark')});`);
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}${game.url}` });
      await sleep(game.waitMs);
      if (game.setupJs) {
        try {
          await cdp.eval(`(function(){ ${game.setupJs} })()`);
        } catch (err) {
          console.warn(`  setupJs warning for ${game.slug}:`, err.message);
        }
      }
      await sleep(game.afterWaitMs || 1000);
      await cdp.eval('window.__FREEZE_RAF = true;');
      await sleep(250);

      let clip = null;
      if (game.clipSelector) {
        try {
          const rect = await cdp.eval(`(function(){
            const el = document.querySelector(${JSON.stringify(game.clipSelector)});
            if (!el) return null;
            const r = el.getBoundingClientRect();
            if (r.width < 100 || r.height < 100) return null;
            return { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.min(window.innerWidth - Math.max(0, r.left), r.width), height: Math.min(window.innerHeight - Math.max(0, r.top), r.height), scale: 1 };
          })()`);
          if (rect) clip = rect;
        } catch {}
      }

      const shotParams = { format: 'png' };
      if (clip) shotParams.clip = clip;
      const { data } = await cdp.send('Page.captureScreenshot', shotParams);
      const rawPng = path.join(TMP_DIR, `${game.slug}.png`);
      fs.writeFileSync(rawPng, Buffer.from(data, 'base64'));

      const outWebp = path.join(OUT_DIR, `${game.slug}.webp`);
      const cropCode = game.cropBox
        ? `w, h = im.size; im = im.crop((int(w*${game.cropBox[0]}), int(h*${game.cropBox[1]}), int(w*${game.cropBox[2]}), int(h*${game.cropBox[3]})))`
        : '';
      execFileSync('python3', ['-c', `
from PIL import Image, ImageOps
im = Image.open(${JSON.stringify(rawPng)}).convert("RGB")
${cropCode}
im = ImageOps.fit(im, (640, 400), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
im.save(${JSON.stringify(outWebp)}, "WEBP", quality=86, method=6)
print("  saved", ${JSON.stringify(outWebp)}, im.size)
`], { stdio: 'inherit' });
    }

    cdp.close();
  } finally {
    chrome.kill('SIGTERM');
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
