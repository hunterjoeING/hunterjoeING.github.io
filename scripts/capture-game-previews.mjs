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
    // Crop top 72% (pure pixel-art highway & traffic without clipped cockpit bar)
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
    url: '/games/minesweeper/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 2200,
    setupJs: `
      try {
        if (typeof changeGeometry === 'function') changeGeometry('icosahedron');
        else if (typeof initGame === 'function') initGame();
      } catch {}
      Array.from(document.body.children).forEach(el => {
        if (el.tagName !== 'CANVAS') el.style.display = 'none';
      });
      window.dispatchEvent(new Event('resize'));
    `,
    afterWaitMs: 2200,
    clipSelector: 'body > canvas:not(#bg-canvas), canvas'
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
    // Trim top 14% to exclude canvas-drawn top-left telemetry badge
    cropBox: [0, 0.14, 1.0, 1.0]
  },
  {
    slug: 'zombie',
    url: '/games/zombie/index.html',
    theme: 'dark',
    width: 960,
    height: 600,
    waitMs: 1200,
    setupJs: `
      if (typeof startGame === 'function') startGame();
      else { const b = document.getElementById('ov-btn'); if (b) b.click(); }
      document.querySelectorAll('.arcade-topbar, .arcade-burger-btn, #overlay').forEach(el => {
        el.style.display = 'none';
      });
    `,
    afterWaitMs: 4200,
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
      try {
        if (typeof sendNextWave === 'function') sendNextWave();
      } catch {}
      const td = document.getElementById('tdCanvas');
      if (td && td.parentElement) {
        Array.from(td.parentElement.children).forEach(el => {
          if (el !== td) el.style.display = 'none';
        });
      }
      document.querySelectorAll('.arcade-topbar, .arcade-burger-btn, #tdOverlay, .td-wave-toast, .td-wave-banner').forEach(el => {
        el.style.display = 'none';
      });
    `,
    afterWaitMs: 3200,
    clipSelector: '#tdCanvas'
  }
];

async function run() {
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
        try { localStorage.setItem('arcade_theme', 'dark'); } catch {}
        window.__FREEZE_RAF = false;
        const _origRAF = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = function(cb) {
          if (window.__FREEZE_RAF) return 0;
          return _origRAF(cb);
        };
      `
    });

    for (const game of GAMES) {
      console.log(`Capturing ${game.slug}...`);
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: game.width,
        height: game.height,
        deviceScaleFactor: 1,
        mobile: false
      });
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
