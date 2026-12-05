#!/usr/bin/env node
/**
 * Generates full-bleed 640x400 cover previews for all 28 public + 3 hidden quizzes:
 * - 5 Photo quizzes: center-cropped 640x400 WebP from real quiz photos in games/quiz-<slug>/img/
 * - 26 Text/Topic quizzes: bespoke 640x400 SVG covers with rich dark topic gradients,
 *   subtle geometric background patterns, radial spotlight glow, and crisp Lucide-style
 *   vector centerpieces (stroke-width 2.0).
 *
 * Output: shared/quiz-previews/<id>.webp (photos) or shared/quiz-previews/<id>.svg (topics)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(REPO_ROOT, 'shared', 'quiz-previews');
fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. 5 Photo Quizzes -> real local photo cropped to 640x400 WebP
const PHOTO_QUIZZES = [
  { id: 'quiz_cpus', src: 'games/quiz-cpus/img/cpu-01.jpg', center: [0.5, 0.5] },
  { id: 'quiz_gpus', src: 'games/quiz-gpus/img/gpu-01.jpg', center: [0.5, 0.5] },
  { id: 'quiz_phones', src: 'games/quiz-phones/img/phone-01.jpg', center: [0.5, 0.45] },
  { id: 'quiz_pilze_aachen', src: 'games/quiz-pilze-aachen/img/pilz-01.jpg', center: [0.5, 0.5] },
  { id: 'quiz_swiss_trains', src: 'games/quiz-swiss-trains/img/lok-01.jpg', center: [0.5, 0.5] }
];

for (const pq of PHOTO_QUIZZES) {
  const srcAbs = path.join(REPO_ROOT, pq.src);
  const outAbs = path.join(OUT_DIR, `${pq.id}.webp`);
  execFileSync('python3', ['-c', `
from PIL import Image, ImageOps, ImageEnhance
im = Image.open(${JSON.stringify(srcAbs)}).convert("RGB")
im = ImageOps.fit(im, (640, 400), method=Image.Resampling.LANCZOS, centering=(${pq.center[0]}, ${pq.center[1]}))
im = ImageEnhance.Contrast(im).enhance(1.06)
im = ImageEnhance.Color(im).enhance(1.05)
im.save(${JSON.stringify(outAbs)}, "WEBP", quality=86, method=6)
print("photo cover:", ${JSON.stringify(outAbs)})
`], { stdio: 'inherit' });
}

// 2. Background geometric pattern generators (subtle 7-12% opacity)
const PATTERNS = {
  pitch: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.5" fill="none">
      <rect x="44" y="34" width="552" height="332" rx="8"/>
      <line x1="320" y1="34" x2="320" y2="366"/>
      <circle cx="320" cy="200" r="68"/>
      <rect x="44" y="116" width="84" height="168"/>
      <rect x="512" y="116" width="84" height="168"/>
      <path d="M128 164a48 48 0 0 1 0 72"/>
      <path d="M512 164a48 48 0 0 0 0 72"/>
    </g>`,
  yardlines: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.5" fill="none">
      ${[80, 140, 200, 260, 320, 380, 440, 500, 560].map(x => `<line x1="${x}" y1="24" x2="${x}" y2="376"/>`).join('')}
      <line x1="24" y1="120" x2="616" y2="120" stroke-dasharray="6 14"/>
      <line x1="24" y1="280" x2="616" y2="280" stroke-dasharray="6 14"/>
    </g>`,
  contours: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.4" fill="none">
      <ellipse cx="320" cy="210" rx="260" ry="135"/>
      <ellipse cx="320" cy="210" rx="205" ry="102"/>
      <ellipse cx="320" cy="210" rx="148" ry="70"/>
      <ellipse cx="320" cy="210" rx="92" ry="40"/>
    </g>`,
  radar: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.3" fill="none">
      <circle cx="320" cy="200" r="175"/>
      <circle cx="320" cy="200" r="130"/>
      <circle cx="320" cy="200" r="85"/>
      <line x1="120" y1="200" x2="520" y2="200"/>
      <line x1="320" y1="15" x2="320" y2="385"/>
      <line x1="320" y1="200" x2="465" y2="75" stroke-opacity="0.28" stroke-width="2"/>
    </g>`,
  routes: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.4" fill="none">
      <path d="M-20 340 Q 200 60 660 120" stroke-dasharray="6 8"/>
      <path d="M-20 260 Q 320 140 660 300" stroke-dasharray="4 8"/>
      <path d="M40 390 Q 320 40 600 390"/>
      <circle cx="140" cy="182" r="4" fill="${c}" fill-opacity="0.28"/>
      <circle cx="492" cy="150" r="4" fill="${c}" fill-opacity="0.28"/>
    </g>`,
  chart: (c) => `
    <g stroke="${c}" stroke-opacity="0.13" stroke-width="1.3" fill="none">
      ${[80, 140, 200, 260, 320].map(y => `<line x1="24" y1="${y}" x2="616" y2="${y}"/>`).join('')}
      ${[100, 210, 320, 430, 540].map(x => `<line x1="${x}" y1="30" x2="${x}" y2="370"/>`).join('')}
      <polyline points="24,335 120,295 205,310 310,220 420,245 535,135 616,95" stroke-opacity="0.26" stroke-width="2.2"/>
    </g>`,
  hex: (c) => `
    <g stroke="${c}" stroke-opacity="0.13" stroke-width="1.3" fill="none">
      <polygon points="120,60 165,86 165,138 120,164 75,138 75,86"/>
      <polygon points="210,60 255,86 255,138 210,164 165,138 165,86"/>
      <polygon points="430,60 475,86 475,138 430,164 385,138 385,86"/>
      <polygon points="520,60 565,86 565,138 520,164 475,138 475,86"/>
      <polygon points="165,138 210,164 210,216 165,242 120,216 120,164"/>
      <polygon points="475,138 520,164 520,216 475,242 430,216 430,164"/>
      <polygon points="120,216 165,242 165,294 120,320 75,294 75,242"/>
      <polygon points="520,216 565,242 565,294 520,320 475,294 475,242"/>
    </g>`,
  speed: (c) => `
    <g stroke="${c}" stroke-opacity="0.15" stroke-width="1.8" fill="none">
      <line x1="-20" y1="90" x2="220" y2="90"/>
      <line x1="40" y1="130" x2="260" y2="130"/>
      <line x1="-10" y1="270" x2="210" y2="270"/>
      <line x1="420" y1="100" x2="660" y2="100"/>
      <line x1="390" y1="265" x2="650" y2="265"/>
      <line x1="450" y1="310" x2="660" y2="310"/>
      <path d="M-20 360 L120 40 M520 360 L660 40" stroke-opacity="0.12"/>
    </g>`,
  neural: (c) => `
    <g stroke="${c}" stroke-opacity="0.16" stroke-width="1.4" fill="none">
      <line x1="90" y1="100" x2="210" y2="160"/><line x1="90" y1="100" x2="210" y2="260"/>
      <line x1="90" y1="290" x2="210" y2="160"/><line x1="90" y1="290" x2="210" y2="260"/>
      <line x1="550" y1="100" x2="430" y2="160"/><line x1="550" y1="100" x2="430" y2="260"/>
      <line x1="550" y1="290" x2="430" y2="160"/><line x1="550" y1="290" x2="430" y2="260"/>
      <circle cx="90" cy="100" r="6" fill="${c}" fill-opacity="0.22"/>
      <circle cx="90" cy="290" r="6" fill="${c}" fill-opacity="0.22"/>
      <circle cx="210" cy="160" r="5" fill="${c}" fill-opacity="0.22"/>
      <circle cx="210" cy="260" r="5" fill="${c}" fill-opacity="0.22"/>
      <circle cx="430" cy="160" r="5" fill="${c}" fill-opacity="0.22"/>
      <circle cx="430" cy="260" r="5" fill="${c}" fill-opacity="0.22"/>
      <circle cx="550" cy="100" r="6" fill="${c}" fill-opacity="0.22"/>
      <circle cx="550" cy="290" r="6" fill="${c}" fill-opacity="0.22"/>
    </g>`,
  cinema: (c) => `
    <g stroke="${c}" stroke-opacity="0.15" stroke-width="1.4" fill="none">
      <line x1="78" y1="0" x2="78" y2="400"/><line x1="562" y1="0" x2="562" y2="400"/>
      ${[28, 92, 156, 220, 284, 348].map(y => `<rect x="26" y="${y}" width="32" height="24" rx="4"/><rect x="582" y="${y}" width="32" height="24" rx="4"/>`).join('')}
    </g>`,
  waves: (c) => `
    <g stroke="${c}" stroke-opacity="0.15" stroke-width="1.6" fill="none">
      ${[80, 140, 200, 260, 320].map(y => `<path d="M-20 ${y} Q 80 ${y - 26} 180 ${y} T 380 ${y} T 580 ${y} T 700 ${y}"/>`).join('')}
    </g>`,
  rays: (c) => `
    <g stroke="${c}" stroke-opacity="0.13" stroke-width="1.4" fill="none">
      <polygon points="320,38 585,365 55,365"/>
      <polygon points="320,96 510,330 130,330"/>
      <line x1="320" y1="20" x2="320" y2="380" stroke-dasharray="4 10"/>
    </g>`,
  grid: (c) => `
    <g stroke="${c}" stroke-opacity="0.11" stroke-width="1.2" fill="none">
      ${[64, 128, 192, 256, 320, 384, 448, 512, 576].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="400"/>`).join('')}
      ${[66, 132, 200, 268, 334].map(y => `<line x1="0" y1="${y}" x2="640" y2="${y}"/>`).join('')}
    </g>`,
  rings: (c) => `
    <g stroke="${c}" stroke-opacity="0.14" stroke-width="1.4" fill="none">
      <circle cx="110" cy="95" r="88"/><circle cx="110" cy="95" r="54"/>
      <circle cx="535" cy="310" r="102"/><circle cx="535" cy="310" r="64"/>
    </g>`
};

// Crisp Lucide-style 24x24 vector icon paths for each topic cover centerpiece
const ICON_PATHS = {
  football: '<circle cx="12" cy="12" r="10"/><path d="M12 6.8 15.8 9.6 14.3 14.1H9.7L8.2 9.6Z"/><path d="M12 2v4.8"/><path d="m21.5 9-5.7.6"/><path d="m18 20-3.7-5.9"/><path d="m6 20 3.7-5.9"/><path d="m2.5 9 5.7.6"/>',
  nfl: '<path d="M19.07 4.93a10 10 0 0 0-14.14 14.14 10 10 0 0 0 14.14-14.14Z"/><path d="m9.17 14.83 5.66-5.66"/><path d="m10.59 10.59 2.82 2.82"/><path d="m12.71 8.47 2.82 2.82"/><path d="m8.47 12.71 2.82 2.82"/>',
  golf: '<path d="M12 18V3l7 3.5-7 3.5"/><ellipse cx="12" cy="19" rx="6" ry="2.2"/><circle cx="17.5" cy="17.5" r="1.5"/>',
  fighter: '<path d="M12 2 14.5 9.5 21 15l-.8 2.2-5.7-1.7-.7 4.5 2.7 1.8V23l-4.5-1.2L7.5 23v-1.2l2.7-1.8-.7-4.5-5.7 1.7L3 15l6.5-5.5Z"/>',
  airliner: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  etf: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/><line x1="2" y1="21" x2="22" y2="21"/>',
  bitcoin: '<circle cx="12" cy="12" r="9.5"/><path d="M9.5 7.5v9"/><path d="M11.5 6v1.5"/><path d="M14 6v1.5"/><path d="M11.5 16.5V18"/><path d="M14 16.5V18"/><path d="M9.5 8h4a2 2 0 0 1 0 4h-4h4.5a2.1 2.1 0 0 1 0 4.2h-4.5"/>',
  porsche: '<path d="M3 15c1.2-3.2 4.3-5.2 8.5-5.2h4.2c2.5 0 4.6 1.2 5.3 3.4l-.8 1.8H3Z"/><path d="M7.5 9.8 11 7h4l2 2.8"/><circle cx="7.5" cy="16" r="2.2"/><circle cx="17.5" cy="16" r="2.2"/><path d="M13 2.5 11.2 5h1.6L11.8 7"/>',
  f1: '<path d="M2 15h4l2.2-4.5h6.5L17 15h5v1.8H2Z"/><path d="M8.5 10.5h5.8l-1.5-3h-2.8Z"/><circle cx="6.5" cy="16.8" r="2.2"/><circle cx="17.5" cy="16.8" r="2.2"/><path d="M2 12.5h2.5v2.5H2Z"/><path d="M20 11h2v4h-2Z"/>',
  apple: '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
  trijet: '<path d="M10.5 3.5h3l.7 6.5h-4.4Z"/><circle cx="12" cy="6.8" r="1.4"/><path d="M2 16l10-3.5L22 16l-1.2 2-8.8-1.8L3.2 18Z"/><circle cx="7" cy="18.2" r="1.8"/><circle cx="17" cy="18.2" r="1.8"/><ellipse cx="12" cy="14.5" rx="2" ry="2.8"/>',
  nail: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  cake: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  ai: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
  movies: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  egypt: '<path d="M2.5 19h19L12 4.5Z"/><path d="M12 4.5V19"/><circle cx="18.5" cy="6.5" r="2.2"/>',
  diving: '<rect x="3" y="8" width="15" height="9" rx="3.5"/><path d="M10.5 17v-3.5"/><path d="M20 4v11a4 4 0 0 1-4 4h-3"/><circle cx="7" cy="4.5" r="1.2"/><circle cx="10.5" cy="3" r="0.8"/>',
  emob: '<circle cx="12" cy="12" r="9.5"/><path d="M13 6.5 8.5 13h4l-1.5 4.5L15.5 11h-4Z"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  landmark: '<line x1="3" x2="21" y1="21" y2="21"/><line x1="6" x2="6" y1="18" y2="10"/><line x1="10" x2="10" y1="18" y2="10"/><line x1="14" x2="14" y1="18" y2="10"/><line x1="18" x2="18" y1="18" y2="10"/><polygon points="12 2.5 20.5 7.5 3.5 7.5"/>',
  china: '<path d="M4 9c3-2.5 5.5-4 8-4s5 1.5 8 4"/><path d="M5 10h14"/><path d="M8 10v9"/><path d="M16 10v9"/><path d="M4 19h16"/><circle cx="12" cy="14.5" r="2"/>',
  arena: '<path d="M12 2 20 12 12 22 4 12Z"/><path d="M9.8 9.8a2.3 2.3 0 0 1 4.4.8c0 1.4-2.2 2-2.2 3.2"/><path d="M12 17h.01"/>',
  forest: '<path d="M12 3 6.5 12h3.2L5 19h14l-4.7-7h3.2Z"/><path d="M12 19v3"/>',
  pizza: '<path d="M12 3 21 19a14 14 0 0 1-18 0Z"/><circle cx="12" cy="11.5" r="1.4"/><circle cx="9.2" cy="15.5" r="1.2"/><circle cx="14.8" cy="15.8" r="1.2"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'
};

const TOPIC_QUIZZES = [
  { id: 'quiz_fussball', bg1: '#052e16', bg2: '#0f4c2a', accent: '#22c55e', pattern: 'pitch', icon: 'football' },
  { id: 'quiz_american_football', bg1: '#0f172a', bg2: '#1e3a8a', accent: '#60a5fa', pattern: 'yardlines', icon: 'nfl' },
  { id: 'quiz_golf', bg1: '#022c22', bg2: '#065f46', accent: '#34d399', pattern: 'contours', icon: 'golf' },
  { id: 'quiz_mil_air', bg1: '#0b1120', bg2: '#1e293b', accent: '#38bdf8', pattern: 'radar', icon: 'fighter' },
  { id: 'quiz_airliners', bg1: '#082f49', bg2: '#0c4a6e', accent: '#38bdf8', pattern: 'routes', icon: 'airliner' },
  { id: 'quiz_etfs', bg1: '#042f2e', bg2: '#115e59', accent: '#2dd4bf', pattern: 'chart', icon: 'etf' },
  { id: 'quiz_bitcoin', bg1: '#1c1208', bg2: '#431407', accent: '#f7931a', pattern: 'hex', icon: 'bitcoin' },
  { id: 'quiz_porsche', bg1: '#1c0711', bg2: '#4c0519', accent: '#fb7185', pattern: 'speed', icon: 'porsche' },
  { id: 'quiz_f1', bg1: '#1f0808', bg2: '#7f1d1d', accent: '#f87171', pattern: 'speed', icon: 'f1' },
  { id: 'quiz_apple', bg1: '#0f172a', bg2: '#1e293b', accent: '#7dd3fc', pattern: 'grid', icon: 'apple' },
  { id: 'quiz_md11', bg1: '#1c1917', bg2: '#451a03', accent: '#fbbf24', pattern: 'routes', icon: 'trijet' },
  { id: 'quiz_naildesign', bg1: '#2e0b22', bg2: '#831843', accent: '#f472b6', pattern: 'rings', icon: 'nail' },
  { id: 'quiz_torten', bg1: '#2b0d16', bg2: '#6b122b', accent: '#fda4af', pattern: 'rings', icon: 'cake' },
  { id: 'quiz_geburt', bg1: '#2a0f21', bg2: '#701a45', accent: '#f9a8d4', pattern: 'rings', icon: 'heart' },
  { id: 'quiz_ai', bg1: '#120b2e', bg2: '#2e1065', accent: '#a78bfa', pattern: 'neural', icon: 'ai' },
  { id: 'quiz_movies', bg1: '#170b18', bg2: '#4c0519', accent: '#fb7185', pattern: 'cinema', icon: 'movies' },
  { id: 'quiz_egypt', bg1: '#1f1505', bg2: '#713f12', accent: '#fbbf24', pattern: 'rays', icon: 'egypt' },
  { id: 'quiz_diving', bg1: '#041f2c', bg2: '#0e4f6b', accent: '#22d3ee', pattern: 'waves', icon: 'diving' },
  { id: 'quiz_emob', bg1: '#061a2e', bg2: '#0c4a6e', accent: '#38bdf8', pattern: 'grid', icon: 'emob' },
  { id: 'quiz_pol', bg1: '#1c1917', bg2: '#422006', accent: '#facc15', pattern: 'grid', icon: 'scale' },
  { id: 'quiz_hist', bg1: '#1a140c', bg2: '#451a03', accent: '#f59e0b', pattern: 'rays', icon: 'landmark' },
  { id: 'quiz_china', bg1: '#24080c', bg2: '#6b101d', accent: '#fb7185', pattern: 'grid', icon: 'china' },
  { id: 'quiz', bg1: '#062426', bg2: '#134e4a', accent: '#2dd4bf', pattern: 'rings', icon: 'arena' },
  // Hidden / Admin quizzes (consistent covers when viewed in admin mode)
  { id: 'quiz_waldgarten', bg1: '#052e16', bg2: '#14532d', accent: '#4ade80', pattern: 'contours', icon: 'forest' },
  { id: 'quiz_napoli72h', bg1: '#240c05', bg2: '#7c2d12', accent: '#fb923c', pattern: 'rings', icon: 'pizza' },
  { id: 'quiz_herr_tutto', bg1: '#111827', bg2: '#27272a', accent: '#e4e4e7', pattern: 'grid', icon: 'utensils' }
];

for (const q of TOPIC_QUIZZES) {
  const pat = PATTERNS[q.pattern] ? PATTERNS[q.pattern](q.accent) : '';
  const iconPath = ICON_PATHS[q.icon] || ICON_PATHS.arena;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${q.bg1}"/>
      <stop offset="100%" stop-color="${q.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="${q.accent}" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="${q.accent}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${q.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.06"/>
      <stop offset="65%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.45"/>
    </linearGradient>
  </defs>
  <rect width="640" height="400" fill="url(#bg)"/>
  ${pat}
  <rect width="640" height="400" fill="url(#glow)"/>
  <circle cx="320" cy="186" r="88" fill="${q.accent}" fill-opacity="0.10" stroke="${q.accent}" stroke-opacity="0.32" stroke-width="1.6"/>
  <circle cx="320" cy="186" r="68" fill="#090d16" fill-opacity="0.46" stroke="${q.accent}" stroke-opacity="0.48" stroke-width="1.4"/>
  <g transform="translate(260, 126) scale(5)" fill="none" stroke="${q.accent}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    ${iconPath}
  </g>
  <rect width="640" height="400" fill="url(#scrim)"/>
</svg>
`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg, 'utf8');
}

console.log(`Generated ${PHOTO_QUIZZES.length} photo WebP covers + ${TOPIC_QUIZZES.length} bespoke SVG covers in ${OUT_DIR}`);
