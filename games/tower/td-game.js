// Bastion 3D Tower Defense v0.3.1 – DOM, HUD, Abilities Bar, Synergies, Bonus Cards & Loop Controller
// Delegates pure rules/simulation to TowerSim (td-sim.js) and 3D rendering to TDScene (td-scene.js).

import {
  CAMPAIGN_WAVES, MAX_TOWER_LVL, MAX_ACTIVE_MINES, TOWER_TYPES, TARGET_MODES, BONUS_CARDS,
  getTowerEnergyCost, getGeneratorOutput, getTurnSpeedLabel,
  getUpgradeCost, getNextLevel2Stats, getBranchList, getSellValue, getEarlyWaveBonus
} from './td-data.js';
import { TowerSim } from './td-sim.js';
import { TDScene } from './td-scene.js';
import { TDAudio } from './td-audio.js';
import { createTDSettingsMenu } from './td-settings.js';

const MODE_BEST_KEY = 'bastion_td_mode_bests';

const canvas = document.getElementById('tdCanvas');
const stage = document.getElementById('tdStage');

let selectedType = 'pulse';
let selectedTower = null;
let hoverTile = null;
let pendingBuildTile = null;
let mineMode = false;
let feedbackTimer = null;
let energyHighlightTimer = null;
let highlightGenerator = false;
let lastShopKey = '';
let lastInspectorKey = '';
let lastHudCtrlKey = '';
let lastPreviewKey = '';
let lastPerksKey = '';
let lastCardOfferRef = null;
let previewCollapsed = (window.innerWidth || 1000) <= 600;
let currentRunId = ArcadeScores.newRunId('tower');

function readModeBests() {
  try {
    return JSON.parse(localStorage.getItem(MODE_BEST_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function recordModeBest(mode, wave, score) {
  const bests = readModeBests();
  const prev = bests[mode] || { bestScore: 0, bestWave: 0, clears: 0 };
  prev.bestScore = Math.max(prev.bestScore || 0, score);
  prev.bestWave = Math.max(prev.bestWave || 0, wave);
  if (mode === 'campaign' && wave >= CAMPAIGN_WAVES && sim.campaignCleared) {
    prev.clears = (prev.clears || 0) + 1;
  }
  bests[mode] = prev;
  try { localStorage.setItem(MODE_BEST_KEY, JSON.stringify(bests)); } catch { /* ignore */ }
  return prev;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function resolveFeedbackColor(color) {
  if (!(window.ArcadeTheme && ArcadeTheme.isLight())) return color;
  const map = {
    '#fbbf24': '#b45309',
    '#fde047': '#a16207',
    '#4ade80': '#15803d',
    '#7dd3fc': '#0369a1',
    '#fb7185': '#be123c',
    '#fb923c': '#c2410c',
    '#22d3ee': '#0e7490',
    '#38bdf8': '#0369a1',
    '#c084fc': '#7e22ce',
    '#a3e635': '#4d7c0f'
  };
  return map[String(color || '').toLowerCase()] || '#0369a1';
}

function showFeedback(text, color = '#fbbf24') {
  const el = document.getElementById('td-feedback');
  if (!el) return;
  el.dataset.rawColor = color;
  el.style.color = resolveFeedbackColor(color);
  el.textContent = text || '';
  clearTimeout(feedbackTimer);
  if (text) {
    feedbackTimer = setTimeout(() => {
      if (el.textContent === text) el.textContent = '';
    }, 2800);
  }
}

function refreshTopBest() {
  const b = ArcadeScores.getBest('tower');
  const el = document.getElementById('top-best');
  if (el) el.textContent = b ? b.best : 0;
}

function playSimSound({ type, isBoss }) {
  switch (type) {
    case 'pulseShot': TDAudio.pulseShot(); break;
    case 'frostPulse': TDAudio.frostPulse(); break;
    case 'mortarLaunch': TDAudio.mortarLaunch(); break;
    case 'mortarImpact': TDAudio.mortarImpact(); break;
    case 'railShot': TDAudio.railShot(); break;
    case 'shieldBreak': TDAudio.shieldBreak(); break;
    case 'enemySplit': TDAudio.enemySplit(); break;
    case 'bossDefeat': TDAudio.bossDefeat(); break;
    case 'bossPhase': TDAudio.bossPhase(); break;
    case 'chainLightning': TDAudio.chainLightning(); break;
    case 'gateClose': TDAudio.gateClose(); break;
    case 'gateOpen': TDAudio.gateOpen(); break;
    case 'emp': TDAudio.emp(); break;
    case 'minePlant': TDAudio.minePlant(); break;
    case 'mineBlast': TDAudio.mineBlast(); break;
    case 'bastionBeam': TDAudio.bastionBeam(); break;
    case 'synergy': TDAudio.synergy(); break;
    case 'cardPick': TDAudio.cardPick(); break;
    case 'victory': TDAudio.victory(); break;
    case 'build': TDAudio.build(); break;
    case 'upgrade': TDAudio.upgrade(); break;
    case 'sell': TDAudio.sell(); break;
    case 'overdrive': TDAudio.overdrive(); break;
    case 'waveStart': TDAudio.waveStart(!!isBoss); break;
    case 'perkGood': ArcadeAudio.perkGood(); break;
    case 'bad': ArcadeAudio.perkBad(); break;
    case 'fail': ArcadeAudio.fail(); break;
    default: break;
  }
}

function showEndOverlay(kind, data) {
  const modeLabel = data.mode === 'endless' ? 'Endlos' : 'Kampagne';
  const isNew = ArcadeScores.record(
    'tower',
    data.score,
    `${data.score} Pkt (${modeLabel} W${data.wave})`,
    false,
    { runId: currentRunId }
  );
  const modeBest = recordModeBest(data.mode || sim.mode, data.wave, data.score);
  refreshTopBest();

  const ov = document.getElementById('tdOverlay');
  const emoji = document.getElementById('ov-emoji');
  const title = document.getElementById('ov-title');
  const desc = document.getElementById('ov-desc');
  const stats = document.getElementById('ov-stats');
  const btnEndless = document.getElementById('btn-continue-endless');

  if (kind === 'victory') {
    emoji.textContent = '🏆';
    title.textContent = 'Bastion gerettet – Kampagnensieg!';
    desc.textContent = `Alle ${CAMPAIGN_WAVES} Wellen besiegt! (+${data.clearBonus} Lebens-Bonus)`;
    stats.innerHTML = `
      <div><span>Wellen</span><strong>${data.wave} / ${CAMPAIGN_WAVES}</strong></div>
      <div><span>Zeit</span><strong>${formatTime(data.elapsedTime)}</strong></div>
      <div><span>Punkte</span><strong>${data.score}</strong></div>
      <div><span>Best (Kampagne)</span><strong>${modeBest.bestScore}</strong></div>
    `;
    if (btnEndless) btnEndless.classList.remove('hidden');
  } else {
    emoji.textContent = isNew ? '🏆' : '💥';
    title.textContent = isNew ? 'Neuer Bastion-Rekord!' : 'Basis überrannt!';
    desc.textContent = `${modeLabel} beendet in Welle ${data.wave}.`;
    stats.innerHTML = `
      <div><span>Welle</span><strong>${data.wave}</strong></div>
      <div><span>Zeit</span><strong>${formatTime(data.elapsedTime)}</strong></div>
      <div><span>Punkte</span><strong>${data.score}</strong></div>
      <div><span>Beste Welle (${modeLabel})</span><strong>W${modeBest.bestWave}</strong></div>
    `;
    if (btnEndless) btnEndless.classList.add('hidden');
  }
  ov.classList.remove('hidden');
}

function triggerEnergyHighlight() {
  highlightGenerator = true;
  renderShop(true);
  const pill = document.getElementById('hud-energy-pill');
  if (pill) {
    pill.classList.remove('energy-pulse');
    void pill.offsetWidth;
    pill.classList.add('energy-pulse');
  }
  clearTimeout(energyHighlightTimer);
  energyHighlightTimer = setTimeout(() => {
    highlightGenerator = false;
    if (pill) pill.classList.remove('energy-pulse');
    renderShop(true);
  }, 2600);
}

const sim = new TowerSim({
  hooks: {
    sound: playSimSound,
    feedback: ({ text, color }) => showFeedback(text, color),
    energyShortage: () => triggerEnergyHighlight(),
    waveStarted: () => {
      renderCardModal();
      updateWaveBannerDOM();
      renderWavePreview(true);
      updateHUD(true);
    },
    bossSpawned: () => {
      updateBossOverlaysDOM();
    },
    bossPhase: () => {
      updateWaveBannerDOM();
      updateBossOverlaysDOM();
    },
    synergy: () => {
      updateComboPillDOM();
    },
    interestPaid: () => {
      updateHUD(true);
    },
    cardOffer: () => {
      renderCardModal(true);
      updateHUD(true);
    },
    cardPicked: () => {
      renderCardModal(true);
      renderPerksStrip(true);
      renderShop(true);
      renderInspector(true);
      updateHUD(true);
    },
    waveCleared: ({ wave, score, mode }) => {
      const modeLabel = mode === 'endless' ? 'Endlos' : 'Kampagne';
      ArcadeScores.record('tower', score, `${score} Pkt (${modeLabel} W${wave})`, false, {
        runId: currentRunId,
        silent: true
      });
      recordModeBest(mode, wave, score);
      refreshTopBest();
      renderWavePreview(true);
      updateHUD(true);
    },
    victory: (data) => {
      renderCardModal(true);
      showEndOverlay('victory', { ...data, mode: 'campaign' });
      renderWavePreview(true);
      updateHUD(true);
    },
    gameOver: (data) => {
      renderCardModal(true);
      showEndOverlay('gameover', data);
      updateHUD(true);
    }
  }
});

const tdScene = new TDScene(canvas, stage, {
  onTileTap: (col, row, pointerType) => handleTileClick(col, row, pointerType),
  onTileHover: (tile) => { hoverTile = tile; }
});

const settingsMenu = createTDSettingsMenu(document, window, (profile) => {
  tdScene.applyGraphicsProfile(profile);
});

function updateWaveBannerDOM() {
  const el = document.getElementById('tdWaveBanner');
  if (!el) return;
  const wb = sim.waveBanner;
  if (!wb) {
    el.classList.add('hidden');
    return;
  }
  const fadeIn = Math.min(1, (wb.maxTimer - wb.timer) * 4);
  const fadeOut = Math.min(1, wb.timer * 2.5);
  const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
  el.classList.remove('hidden');
  el.style.opacity = alpha.toFixed(3);
  const titleEl = document.getElementById('wb-title');
  const subEl = document.getElementById('wb-sub');
  const bCol = resolveFeedbackColor(wb.color);
  el.style.borderColor = bCol;
  if (titleEl) {
    titleEl.textContent = wb.text;
    titleEl.style.color = bCol;
  }
  if (subEl) subEl.textContent = wb.sub;
}

function updateBossOverlaysDOM() {
  const card = document.getElementById('tdBossCard');
  const bi = sim.bossIntro;
  if (card) {
    if (!bi) {
      card.classList.add('hidden');
    } else {
      const isNarrow = (window.innerWidth || 1000) <= 600;
      const effectiveDur = isNarrow ? bi.maxTimer * 0.72 : bi.maxTimer;
      const elapsed = bi.maxTimer - bi.timer;
      if (elapsed > effectiveDur) {
        card.classList.add('hidden');
      } else {
        card.classList.remove('hidden');
        const fadeIn = Math.min(1, elapsed * 5);
        const fadeOut = Math.min(1, (effectiveDur - elapsed) * 3.5);
        card.style.opacity = Math.max(0, Math.min(fadeIn, fadeOut)).toFixed(3);
        document.getElementById('bc-title').textContent = bi.title;
        document.getElementById('bc-sub').textContent = bi.sub;
      }
    }
  }

  const bar = document.getElementById('tdBossBar');
  if (!bar) return;
  const boss = sim.getActiveBoss();
  if (!boss) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  const bp = boss.bossProfile;
  const phaseName = bp?.phaseNames?.[boss.phase - 1] || `Phase ${boss.phase}`;
  const hpPct = Math.max(0, Math.min(100, (boss.hp / Math.max(1, boss.maxHp)) * 100));
  const shPct = boss.maxShield > 0 ? Math.max(0, Math.min(100, (boss.shield / boss.maxShield) * 100)) : 0;

  document.getElementById('bb-name').textContent = bp ? bp.name : 'Dreadnought Boss';
  const phaseEl = document.getElementById('bb-phase');
  phaseEl.textContent = phaseName;
  phaseEl.classList.toggle('is-enrage', !!boss.enraged);

  const hpFill = document.getElementById('bb-hp-fill');
  hpFill.style.width = `${hpPct.toFixed(1)}%`;
  hpFill.classList.toggle('is-enrage', !!boss.enraged);

  const shWrap = document.getElementById('bb-sh-wrap');
  const shFill = document.getElementById('bb-sh-fill');
  shWrap.classList.toggle('hidden', !(boss.maxShield > 0 && boss.shield > 0));
  shFill.style.width = `${shPct.toFixed(1)}%`;
}

function renderWavePreview(force = false) {
  const card = document.getElementById('tdWavePreview');
  if (!card) return;
  const nextW = sim.getNextWaveNumber();
  const isDone = sim.mode === 'campaign' && sim.wave >= CAMPAIGN_WAVES && !sim.isWaveOngoing();
  const key = `${nextW}|${sim.mode}|${isDone}|${previewCollapsed}`;
  if (!force && key === lastPreviewKey) return;
  lastPreviewKey = key;

  const summaryEl = document.getElementById('wp-summary');
  const bodyEl = document.getElementById('wp-body');
  const toggleBtn = document.getElementById('wp-toggle');

  if (isDone) {
    summaryEl.textContent = '🏆 Kampagne abgeschlossen (20/20)';
    bodyEl.innerHTML = '<div class="wp-tip">Alle Kampagnen-Wellen geschafft! Wechsle in den Endlos-Modus für Welle 21+.</div>';
    card.classList.toggle('is-collapsed', previewCollapsed);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!previewCollapsed));
    return;
  }

  const pv = sim.getNextWavePreview();
  const bossTag = pv.isBoss ? ` · ${pv.bossRole === 'endboss' ? '👑 ENDBOSS' : (pv.bossRole === 'midboss' ? '⚠️ MITTELBOSS' : '💀 BOSS')}` : '';
  summaryEl.textContent = `🔭 Vorschau W${pv.wave} (${pv.total}×)${bossTag}`;
  card.classList.toggle('is-boss', pv.isBoss);
  card.classList.toggle('is-collapsed', previewCollapsed);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!previewCollapsed));

  const chips = pv.groups.map(g =>
    `<span class="wp-chip ${g.kind === 'boss' ? 'is-boss' : ''}">${g.icon} <b>${g.count}×</b> ${g.label}</span>`
  ).join('');
  const bossLine = pv.bossName ? `<div class="wp-boss-note">Boss: <strong>${pv.bossName}</strong></div>` : '';
  bodyEl.innerHTML = `
    <div class="wp-chips">${chips}</div>
    ${bossLine}
    <div class="wp-tip">💡 ${pv.tip}</div>
  `;
}

function toggleWavePreview() {
  previewCollapsed = !previewCollapsed;
  renderWavePreview(true);
}

function updateComboPillDOM() {
  const pill = document.getElementById('tdComboPill');
  if (!pill) return;
  const c = sim.lastCombo;
  if (!c || c.timer <= 0) {
    pill.classList.add('hidden');
    return;
  }
  pill.classList.remove('hidden');
  const fade = Math.min(1, c.timer / 0.75);
  pill.style.opacity = fade.toFixed(3);
  pill.textContent = `${c.icons} ${c.name} +${c.bonusPct}% · ${c.count}×`;
}

function renderCardModal(force = false) {
  const modal = document.getElementById('tdCardModal');
  if (!modal) return;
  const offer = sim.pendingCardOffer;
  if (!force && offer === lastCardOfferRef) return;
  lastCardOfferRef = offer;

  if (!offer || !offer.cards || offer.cards.length === 0) {
    modal.classList.add('hidden');
    return;
  }
  const titleEl = document.getElementById('cm-title');
  const subEl = document.getElementById('cm-sub');
  const gridEl = document.getElementById('cm-grid');
  if (titleEl) titleEl.textContent = `🃏 Taktik-Bonus · Welle ${offer.wave} gemeistert!`;
  if (subEl) subEl.textContent = 'Wähle 1 dauerhafte Verstärkung für diese Partie (einmalig):';
  if (gridEl) {
    gridEl.innerHTML = offer.cards.map(card => `
      <button type="button" class="cm-card" onclick="pickBonusCard('${card.id}')">
        <span class="cm-icon">${card.icon}</span>
        <span class="cm-name">${card.name}</span>
        <span class="cm-short">${card.short}</span>
        <span class="cm-desc">${card.desc}</span>
        <span class="cm-cta">Auswählen</span>
      </button>
    `).join('');
  }
  modal.classList.remove('hidden');
}

function renderPerksStrip(force = false) {
  const strip = document.getElementById('tdPerksStrip');
  if (!strip) return;
  const key = sim.activePerks.join(',');
  if (!force && key === lastPerksKey) return;
  lastPerksKey = key;

  if (sim.activePerks.length === 0) {
    strip.classList.add('hidden');
    strip.innerHTML = '';
    return;
  }
  strip.classList.remove('hidden');
  strip.innerHTML = `<span class="perks-label">🃏 Aktiv:</span>` + sim.activePerks.map(id => {
    const card = BONUS_CARDS.find(c => c.id === id);
    if (!card) return '';
    return `<span class="perk-chip" title="${card.desc}">${card.icon} <strong>${card.name}</strong> · ${card.short}</span>`;
  }).join('');
}

function resetTD(newMapIdx, newMode) {
  const targetMap = newMapIdx !== undefined ? parseInt(newMapIdx, 10) : sim.mapIdx;
  const targetMode = newMode !== undefined ? newMode : sim.mode;
  currentRunId = ArcadeScores.newRunId('tower');
  sim.reset(Number.isFinite(targetMap) ? targetMap : 0, targetMode);

  // Sync map & mode dropdowns cleanly even on programmatic resetTD(idx)!
  const mapSel = document.getElementById('map-sel');
  if (mapSel) mapSel.value = String(sim.mapIdx);
  const modeSel = document.getElementById('mode-sel');
  if (modeSel) modeSel.value = sim.mode;
  const autoBtn = document.getElementById('btn-autowave');
  if (autoBtn) {
    autoBtn.classList.toggle('is-on', sim.autoWave);
    autoBtn.textContent = sim.autoWave ? '🔁 Auto AN' : '🔁 Auto';
  }
  const speedBtn = document.getElementById('btn-speed');
  if (speedBtn) speedBtn.textContent = `⏩ ${sim.speedMult}×`;

  selectedTower = null;
  pendingBuildTile = null;
  mineMode = false;
  lastShopKey = '';
  lastInspectorKey = '';
  lastHudCtrlKey = '';
  lastPreviewKey = '';
  lastPerksKey = '';
  lastCardOfferRef = null;

  tdScene.clearDynamic();
  tdScene.rebuildMap(sim.mapConfig, sim.pathCells, sim.lanes);
  tdScene.resetCamera();
  updateWaveBannerDOM();
  updateBossOverlaysDOM();
  updateComboPillDOM();
  renderCardModal(true);
  renderPerksStrip(true);

  showFeedback(
    sim.hasGate()
      ? '🗺️ Zwillings-Tor: Tippe auf das Nord-Tor oder den Tor-Button, um Gegner in den Süd-Canyon umzuleiten!'
      : '',
    '#7dd3fc'
  );
  document.getElementById('tdOverlay').classList.add('hidden');
  renderShop(true);
  renderInspector(true);
  renderWavePreview(true);
  updateHUD(true);
  ArcadeAudio.click();
}

function setGameMode(mode) {
  resetTD(sim.mapIdx, mode);
}

function continueEndless() {
  if (!sim.continueEndless()) return;
  document.getElementById('tdOverlay').classList.add('hidden');
  const modeSel = document.getElementById('mode-sel');
  if (modeSel) modeSel.value = 'endless';
  renderWavePreview(true);
  updateHUD(true);
  ArcadeAudio.click();
}

function toggleSpeed() {
  sim.speedMult = sim.speedMult === 1 ? 2 : (sim.speedMult === 2 ? 3 : 1);
  document.getElementById('btn-speed').textContent = `⏩ ${sim.speedMult}×`;
  ArcadeAudio.click();
}

function toggleAutoWave() {
  sim.autoWave = !sim.autoWave;
  const btn = document.getElementById('btn-autowave');
  if (btn) {
    btn.classList.toggle('is-on', sim.autoWave);
    btn.textContent = sim.autoWave ? '🔁 Auto AN' : '🔁 Auto';
  }
  if (sim.autoWave && sim.wave === 0 && !sim.gameOver && !sim.victory) {
    sendNextWave();
  } else {
    ArcadeAudio.click();
  }
}

function exitMinePlacement() {
  if (!mineMode) return;
  mineMode = false;
  const el = document.getElementById('td-feedback');
  if (el && /Minen-Modus|Plasma-Mine/.test(el.textContent || '')) showFeedback('');
  renderShop(true);
  renderInspector(true);
}

function syncAbilitiesDock() {
  const bar = document.getElementById('td-abilities');
  const visible = sim.abilitiesDockVisible();
  if (!visible) exitMinePlacement();
  if (!bar) return;
  bar.classList.toggle('hidden', !visible);
  bar.toggleAttribute('hidden', !visible);
  bar.setAttribute('aria-hidden', visible ? 'false' : 'true');
  if (visible) bar.removeAttribute('inert');
  else bar.setAttribute('inert', '');
  if (!visible) {
    const active = document.activeElement;
    if (active && bar.contains(active) && typeof active.blur === 'function') active.blur();
    bar.querySelectorAll('button').forEach((btn) => { btn.disabled = true; });
  }
}

function triggerOverdrive() {
  if (!sim.abilitiesDockVisible()) return;
  if (sim.triggerOverdrive()) {
    updateHUD(true);
  }
}

function triggerEmp() {
  if (!sim.abilitiesDockVisible()) return;
  const res = sim.triggerEmp();
  if (res.ok) {
    updateHUD(true);
  }
}

function toggleMineMode() {
  if (!sim.abilitiesDockVisible()) {
    exitMinePlacement();
    updateHUD(true);
    return;
  }
  if (mineMode) {
    mineMode = false;
    showFeedback('');
    updateHUD(true);
    renderInspector(true);
    ArcadeAudio.click();
    return;
  }
  if (sim.mineCooldown > 0) {
    showFeedback(`⏳ Plasma-Mine lädt noch (${Math.ceil(sim.mineCooldown)}s)!`, '#fb923c');
    ArcadeAudio.perkBad();
    return;
  }
  if (sim.mines.length >= MAX_ACTIVE_MINES) {
    showFeedback(`💣 Maximal ${MAX_ACTIVE_MINES} Plasma-Minen gleichzeitig aktiv!`, '#fb923c');
    ArcadeAudio.perkBad();
    return;
  }
  mineMode = true;
  selectedTower = null;
  pendingBuildTile = null;
  showFeedback('💣 Minen-Modus aktiv: Klicke/tippe auf ein Pfadfeld zum Platzieren!', '#fb923c');
  renderShop(true);
  renderInspector(true);
  updateHUD(true);
  ArcadeAudio.click();
}

function triggerBastionBeam() {
  if (!sim.abilitiesDockVisible()) return;
  const res = sim.triggerBastionBeam();
  if (res.ok) {
    updateHUD(true);
  }
}

function pickBonusCard(cardId) {
  const res = sim.pickBonusCard(cardId);
  if (res.ok) {
    renderCardModal(true);
    renderPerksStrip(true);
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  }
}

function skipBonusCard() {
  if (sim.skipBonusCard()) {
    renderCardModal(true);
    updateHUD(true);
    ArcadeAudio.click();
  }
}

function toggleEnergyGate() {
  if (!sim.hasGate()) return;
  const res = sim.toggleGate();
  if (res.ok) {
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  }
}

function sendNextWave() {
  exitMinePlacement();
  if (sim.sendNextWave()) {
    renderCardModal(true);
    updateWaveBannerDOM();
    renderWavePreview(true);
    updateHUD(true);
  }
}

function renderShop(force = false) {
  const energy = sim.getEnergyStats();
  const affordSig = TOWER_TYPES.map(t => {
    const eCost = getTowerEnergyCost(t, 1);
    const gOk = sim.gold >= t.cost ? '1' : '0';
    const eOk = (t.isGenerator || energy.free >= eCost) ? '1' : '0';
    return gOk + eOk;
  }).join('');
  const shopKey = `${selectedTower ? 'inspect' : (mineMode ? 'mine' : selectedType)}|${affordSig}|${highlightGenerator ? 'H' : ''}`;
  if (!force && shopKey === lastShopKey) return;
  lastShopKey = shopKey;
  const wrap = document.getElementById('tower-shop');
  const head = document.getElementById('shop-head');
  if (head) {
    head.textContent = mineMode
      ? '💣 Plasma-Mine: Pfadfeld anklicken'
      : (selectedTower ? '🛠️ Neuen Turm / Generator wählen' : '🛠️ Bauen (Feld anklicken)');
  }
  wrap.innerHTML = TOWER_TYPES.map(t => {
    const eCost = getTowerEnergyCost(t, 1);
    const eOut = t.isGenerator ? getGeneratorOutput(1) : 0;
    const lackGold = sim.gold < t.cost;
    const lackEnergy = !t.isGenerator && energy.free < eCost;
    const isSel = !selectedTower && !mineMode && selectedType === t.id;
    const turnBadge = t.isGenerator
      ? 'Stufen: +10 / +20 / +34 ⚡'
      : `⟳ ${getTurnSpeedLabel(t.turnSpeed, t.omnidirectional)}`;
    const energyHtml = t.isGenerator
      ? `<span class="tower-energy">+${eOut} ⚡</span>`
      : `<span class="tower-energy is-cost ${lackEnergy ? 'is-short' : ''}">-${eCost} ⚡</span>`;
    const tooltip = t.isGenerator
      ? `${t.name}: +${eOut} ⚡ (Stufe 2: +20 ⚡, Stufe 3: +34 ⚡) · Belegt denselben Bauplatz wie Geschütztürme`
      : `${t.name}: Schaden ${t.dmg} · Reichweite ${t.range.toFixed(1)} · Drehung ${getTurnSpeedLabel(t.turnSpeed, t.omnidirectional)} · Energie ${eCost} ⚡`;
    return `
      <button type="button" class="tower-btn ${t.isGenerator ? 'is-generator' : ''} ${isSel ? 'selected' : ''} ${lackGold ? 'cant-afford' : ''} ${!lackGold && lackEnergy ? 'no-energy' : ''} ${t.isGenerator && highlightGenerator ? 'energy-highlight' : ''}"
        onclick="selectShopTower('${t.id}')" title="${tooltip}">
        <span class="tower-name">${t.icon} ${t.name}</span>
        <span class="tower-meta">
          <span class="tower-cost">💰 ${t.cost}</span>
          ${energyHtml}
        </span>
        <span class="tower-turn">${turnBadge}</span>
        <span class="tower-desc">${t.desc}</span>
      </button>
    `;
  }).join('');
}

function selectShopTower(id) {
  selectedType = id;
  selectedTower = null;
  pendingBuildTile = null;
  mineMode = false;
  showFeedback('');
  renderShop(true);
  renderInspector(true);
  updateHUD(true);
  ArcadeAudio.click();
}

function deselectTower() {
  selectedTower = null;
  pendingBuildTile = null;
  mineMode = false;
  renderShop(true);
  renderInspector(true);
  updateHUD(true);
  ArcadeAudio.click();
}

function setTowerTargetMode(mode) {
  if (!selectedTower) return;
  selectedTower.targetMode = mode;
  renderInspector(true);
  ArcadeAudio.click();
}

function renderInspector(force = false) {
  const box = document.getElementById('inspector');
  if (selectedTower && !sim.towers.includes(selectedTower)) selectedTower = null;
  if (mineMode) {
    box.classList.remove('is-maxed');
    const key = `mine|${sim.mines.length}|${Math.ceil(sim.mineCooldown)}`;
    if (!force && key === lastInspectorKey) return;
    lastInspectorKey = key;
    box.innerHTML = `
      <div class="insp-title">💣 Plasma-Mine platzieren (${sim.mines.length}/${MAX_ACTIVE_MINES})</div>
      <div class="insp-stats">Klicke oder tippe auf ein freies <b>Pfadfeld</b>. Die Mine detoniert bei Bodengegnern und durchschlägt Rüstung!</div>
      <div style="margin-top:7px;">
        <button type="button" class="secondary-btn" style="padding:5px 10px;font-size:12px;" onclick="toggleMineMode()">✕ Minen-Modus beenden</button>
      </div>`;
    return;
  }
  const energy = sim.getEnergyStats();
  if (!selectedTower) {
    box.classList.remove('is-maxed');
    const def = TOWER_TYPES.find(t => t.id === selectedType);
    const pend = pendingBuildTile ? `${pendingBuildTile.col},${pendingBuildTile.row}` : '';
    const eCost = getTowerEnergyCost(def, 1);
    const energyOk = def.isGenerator || energy.free >= eCost;
    const key = `build|${selectedType}|${sim.gold >= def.cost}|${energyOk}|${energy.used}/${energy.capacity}|${pend}`;
    if (!force && key === lastInspectorKey) return;
    lastInspectorKey = key;

    if (pendingBuildTile) {
      const canAff = sim.gold >= def.cost && energyOk;
      const statsLine = def.isGenerator
        ? `Produktion: <b>+${getGeneratorOutput(1)} ⚡</b> · Upgrades: <b>+20 ⚡</b> (75💰) / <b>+34 ⚡</b> (120💰)`
        : `Schaden: <b>${def.dmg}</b> · Reichw.: <b>${def.range.toFixed(1)}</b> · Drehung: <b>${getTurnSpeedLabel(def.turnSpeed, def.omnidirectional)}</b> · Energie: <b>-${eCost} ⚡</b>`;
      const btnLabel = !energyOk
        ? `⚡ Zu wenig Energie (+${eCost} ⚡ nötig)`
        : `✅ Hier bauen (${def.cost}💰)`;
      box.innerHTML = `
        <div class="insp-title">📍 Bauplatz (${pendingBuildTile.col + 1}, ${pendingBuildTile.row + 1}): ${def.icon} ${def.name}</div>
        <div class="insp-stats">${statsLine}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="primary-btn" style="padding:6px 11px;font-size:12px;" onclick="confirmPendingBuild()" ${canAff ? '' : 'disabled'}>${btnLabel}</button>
          <button type="button" class="secondary-btn" style="padding:6px 10px;font-size:12px;" onclick="deselectTower()">✕ Abbrechen</button>
        </div>`;
      return;
    }
    const buildInfo = def.isGenerator
      ? `Liefert <b>+${getGeneratorOutput(1)} ⚡</b> (bis +34 ⚡ auf Stufe 3) für ${def.cost} Gold. Belegt einen Bauplatz – ideal für Rand- oder Nischenfelder!`
      : `Drehung: <b>${getTurnSpeedLabel(def.turnSpeed, def.omnidirectional)}</b> · Energie: <b>-${eCost} ⚡</b> · Klicke auf ein freies Gitterfeld zum Bauen (${def.cost}💰).`;
    box.innerHTML = `<div class="insp-title">Bau-Modus: ${def.icon} ${def.name}</div>
      <div class="insp-stats">${buildInfo}</div>`;
    return;
  }

  const tw = selectedTower;
  const isMaxed = tw.lvl >= MAX_TOWER_LVL;
  const uCost = getUpgradeCost(tw);
  const sellVal = getSellValue(tw);
  const sellCheck = sim.canSellTower(tw);

  // Generator Inspector
  if (tw.def.isGenerator) {
    const canAfford = uCost !== null && sim.gold >= uCost;
    const nextOut = tw.lvl < MAX_TOWER_LVL ? getGeneratorOutput(tw.lvl + 1) : tw.energyOutput;
    const key = `gen|${tw.id}|${tw.lvl}|${canAfford}|${sellCheck.ok}|${energy.used}/${energy.capacity}`;
    if (!force && key === lastInspectorKey) return;
    lastInspectorKey = key;

    box.classList.toggle('is-maxed', isMaxed);
    const upgBtn = isMaxed
      ? `<button type="button" class="primary-btn max-lvl-btn" style="padding:6px 10px;font-size:12px;" disabled aria-disabled="true">★ Fusions-Reaktor (Max)</button>`
      : `<button type="button" class="primary-btn" style="padding:6px 10px;font-size:12px;" onclick="upgradeSelected(${tw.id})" ${canAfford ? '' : 'disabled'}>⬆ Stufe ${tw.lvl + 1} (+${nextOut - tw.energyOutput} ⚡ · ${uCost}💰)</button>`;
    const sellTitle = sellCheck.ok
      ? `Generator für +${sellVal} Gold verkaufen`
      : `Verkauf blockiert: ${sellCheck.deficit} ⚡ werden noch von aktiven Türmen benötigt`;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <strong>${tw.def.icon} ${tw.def.name} (Stufe ${tw.lvl}/${MAX_TOWER_LVL})</strong>
        <button type="button" class="secondary-btn" style="padding:2px 7px;font-size:11px;" onclick="deselectTower()" title="Zurück in den Bau-Modus">✕</button>
      </div>
      <div class="insp-stats">
        Produktion: <b>+${tw.energyOutput} ⚡</b>${!isMaxed ? ` → +${nextOut} ⚡` : ''} · Netz: <b>${energy.used}/${energy.capacity} ⚡</b>
      </div>
      ${!sellCheck.ok ? `<div class="insp-stats" style="color:#fbbf24;margin-top:3px;">🔒 Verkauf gesperrt (${sellCheck.deficit} ⚡ in Nutzung)</div>` : ''}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
        ${upgBtn}
        <button type="button" class="secondary-btn" style="padding:6px 10px;font-size:12px;${sellCheck.ok ? '' : 'opacity:0.6;'}" onclick="sellSelected()" title="${sellTitle}">💸 Verkaufen (+${sellVal})</button>
      </div>
    `;
    return;
  }

  // Weapon Tower Inspector
  const nextEnergyCost = tw.lvl < MAX_TOWER_LVL ? getTowerEnergyCost(tw.def, tw.lvl + 1) : tw.energyCost;
  const extraEnergy = Math.max(0, nextEnergyCost - (tw.energyCost || 0));
  const hasEnergyUpg = extraEnergy <= energy.free;
  const canAfford = uCost !== null && sim.gold >= uCost && hasEnergyUpg;
  const tMode = tw.targetMode || 'first';
  const key = `tw|${tw.id}|${tw.lvl}|${tw.branch || ''}|${tw.spent}|${tw.kills || 0}|${tMode}|${canAfford}|${hasEnergyUpg}|${energy.free}`;
  if (!force && key === lastInspectorKey) return;
  lastInspectorKey = key;

  box.classList.toggle('is-maxed', isMaxed);
  const nxtL2 = tw.lvl === 1 ? getNextLevel2Stats(tw) : null;
  const slowTxt = tw.def.id === 'frost'
    ? ` · Slow: <b>${Math.round((tw.slow || 0.36) * 100)}%</b>${nxtL2 ? ` → ${Math.round(nxtL2.slow * 100)}%` : ''}`
    : '';
  const turnTxt = tw.def.omnidirectional
    ? '360° Rundum'
    : `${getTurnSpeedLabel(tw.turnSpeed, false)}${nxtL2 ? ` → ${Math.round(nxtL2.turnSpeed)}°/s` : ''}`;

  let upgradeBlock = '';
  if (tw.lvl === 1) {
    const upgLabel = !hasEnergyUpg
      ? `⚡ +${extraEnergy} ⚡ nötig (${uCost}💰)`
      : `⬆ Stufe 2 (${uCost}💰 · +${extraEnergy} ⚡)`;
    upgradeBlock = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
        <button type="button" class="primary-btn" style="padding:6px 10px;font-size:12px;" onclick="upgradeSelected(${tw.id})" ${canAfford ? '' : 'disabled'}>${upgLabel}</button>
        <button type="button" class="secondary-btn" style="padding:6px 10px;font-size:12px;" onclick="sellSelected()">💸 Verkaufen (+${sellVal})</button>
      </div>`;
  } else if (tw.lvl === 2) {
    const branches = getBranchList(tw.def.id);
    upgradeBlock = `
      <div class="branch-head">🔀 Spezialisierung wählen (Stufe 3 · ${uCost}💰 · +${extraEnergy} ⚡${!hasEnergyUpg ? ' · ⚠️ Energiemangel' : ''}):</div>
      <div class="branch-grid">
        ${branches.map(br => `
          <button type="button" class="branch-btn ${canAfford ? '' : 'cant-afford'}" onclick="upgradeSelected(${tw.id}, '${br.id}')" ${canAfford ? '' : 'disabled'} title="${br.desc}">
            <span class="br-name">${br.icon} ${br.name}</span>
            <span class="br-short">${br.short}</span>
            <span class="br-cost">💰 ${uCost} · +${extraEnergy} ⚡</span>
          </button>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:6px;">
        <button type="button" class="secondary-btn" style="padding:5px 10px;font-size:11.5px;" onclick="sellSelected()">💸 Verkaufen (+${sellVal})</button>
      </div>`;
  } else {
    const bInfo = tw.branchDef
      ? `<div class="branch-badge">★ ${tw.branchDef.icon} <strong>${tw.branchDef.name}</strong> · ${tw.branchDef.short}</div>`
      : '';
    upgradeBlock = `
      ${bInfo}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
        <button type="button" class="primary-btn max-lvl-btn" style="padding:6px 10px;font-size:12px;" disabled aria-disabled="true">★ Max-Stufe</button>
        <button type="button" class="secondary-btn" style="padding:6px 10px;font-size:12px;" onclick="sellSelected()">💸 Verkaufen (+${sellVal})</button>
      </div>`;
  }

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
      <strong>${tw.def.icon} ${tw.def.name} (Stufe ${tw.lvl}/${MAX_TOWER_LVL})</strong>
      <button type="button" class="secondary-btn" style="padding:2px 7px;font-size:11px;" onclick="deselectTower()" title="Zurück in den Bau-Modus">✕</button>
    </div>
    <div class="insp-stats">
      Schaden: <b>${Math.round(tw.dmg)}</b>${nxtL2 ? ` → ${Math.round(nxtL2.dmg)}` : ''} · Reichw.: <b>${tw.range.toFixed(2)}</b>${nxtL2 ? ` → ${nxtL2.range.toFixed(2)}` : ''}${slowTxt} · Kills: <b>${tw.kills || 0}</b>
    </div>
    <div class="insp-stats" style="margin-top:2px;">
      ⟳ Drehung: <b>${turnTxt}</b> · ⚡ Energie: <b>${tw.energyCost} ⚡</b>${!isMaxed ? ` → ${nextEnergyCost} ⚡` : ''}
    </div>
    <div class="tgt-pills" role="group" aria-label="Zielpriorität">
      ${TARGET_MODES.map(m => `<button type="button" class="tgt-btn ${tMode === m.id ? 'active' : ''}" onclick="setTowerTargetMode('${m.id}')">${m.label}</button>`).join('')}
    </div>
    ${upgradeBlock}
  `;
}

function upgradeSelected(expectedId, branchId = null) {
  if (!selectedTower) return;
  if (expectedId !== undefined && selectedTower.id !== expectedId) return;
  const res = sim.upgradeTower(selectedTower, branchId);
  if (res.ok) {
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  } else {
    renderInspector(true);
  }
}

function sellSelected() {
  if (!selectedTower) return;
  const res = sim.sellTower(selectedTower);
  if (res.ok) {
    selectedTower = null;
    pendingBuildTile = null;
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  }
}

function confirmPendingBuild() {
  if (!pendingBuildTile) return;
  const res = sim.buildTower(pendingBuildTile.col, pendingBuildTile.row, selectedType);
  if (res.ok) {
    selectedTower = res.tower;
    pendingBuildTile = null;
    showFeedback('');
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  }
}

function handleTileClick(col, row, pointerType) {
  if (sim.gameOver || sim.victory) return;

  // Mine placement mode: clicking any path tile plants a plasma mine
  if (mineMode) {
    if (!sim.abilitiesDockVisible()) {
      exitMinePlacement();
      updateHUD(true);
      return;
    }
    const res = sim.placeMine(col, row);
    if (res.ok) {
      mineMode = false;
      renderShop(true);
      renderInspector(true);
      updateHUD(true);
    }
    return;
  }

  // Interactive Energy Gate tile on forked map!
  if (sim.isGateTile(col, row)) {
    toggleEnergyGate();
    return;
  }

  const existing = sim.towers.find(t => t.col === col && t.row === row);
  if (existing) {
    selectedTower = existing;
    pendingBuildTile = null;
    showFeedback('');
    renderShop(true);
    renderInspector(true);
    ArcadeAudio.click();
    return;
  }

  if (sim.pathCells.has(`${col},${row}`)) {
    selectedTower = null;
    pendingBuildTile = null;
    showFeedback('Auf dem Gegner-Pfad kann kein Turm stehen.', '#fb7185');
    renderShop(true);
    renderInspector(true);
    return;
  }

  const def = TOWER_TYPES.find(t => t.id === selectedType);
  if (!def || sim.gold < def.cost) {
    pendingBuildTile = null;
    showFeedback(`Nicht genug Gold für ${def ? def.name : 'Turm'} (${sim.gold}/${def ? def.cost : 0}💰)!`, '#fb7185');
    ArcadeAudio.perkBad();
    renderInspector(true);
    return;
  }

  if (pointerType === 'touch') {
    if (!pendingBuildTile || pendingBuildTile.col !== col || pendingBuildTile.row !== row) {
      selectedTower = null;
      pendingBuildTile = { col, row };
      showFeedback(`Vorschau: Nochmal tippen oder "Hier bauen" (${def.cost}💰)`, '#7dd3fc');
      ArcadeAudio.click();
      renderShop(true);
      renderInspector(true);
      return;
    }
  }

  const res = sim.buildTower(col, row, selectedType);
  if (res.ok) {
    selectedTower = res.tower;
    pendingBuildTile = null;
    showFeedback('');
    renderShop(true);
    renderInspector(true);
    updateHUD(true);
  }
}

function updateHUD(force = false) {
  const waveText = sim.mode === 'campaign' ? `${sim.wave}/${CAMPAIGN_WAVES}` : `${sim.wave} ♾️`;
  document.getElementById('hud-gold').textContent = sim.gold;
  document.getElementById('hud-lives').textContent = sim.lives;
  document.getElementById('hud-wave').textContent = waveText;
  document.getElementById('hud-score').textContent = sim.score;

  const energy = sim.getEnergyStats();
  const energyEl = document.getElementById('hud-energy');
  const energyPill = document.getElementById('hud-energy-pill');
  if (energyEl) energyEl.textContent = `${energy.used}/${energy.capacity}`;
  if (energyPill) {
    energyPill.classList.toggle('is-full', energy.free <= 0);
    energyPill.classList.toggle('is-warn', energy.free > 0 && energy.ratio >= 0.8);
    energyPill.title = `Energie: ${energy.used} von ${energy.capacity} ⚡ belegt (${energy.free} ⚡ frei) – Generatoren liefern +10/+20/+34 ⚡`;
  }

  const interest = sim.getProjectedInterest();
  const intEl = document.getElementById('hud-interest');
  const intPill = document.getElementById('hud-interest-pill');
  if (intEl) intEl.textContent = `+${interest.amount}💰`;
  if (intPill) {
    intPill.title = `Wellen-Zins: ${Math.round(interest.rate * 100)} % auf ungenutztes Gold nach Wellenende (Deckel: max. ${interest.cap}💰/Welle)`;
  }

  const bGold = document.getElementById('board-gold');
  const bEnergy = document.getElementById('board-energy');
  const bLives = document.getElementById('board-lives');
  const bWave = document.getElementById('board-wave');
  if (bGold) bGold.textContent = sim.gold;
  if (bEnergy) bEnergy.textContent = `${energy.used}/${energy.capacity}`;
  if (bLives) bLives.textContent = sim.lives;
  if (bWave) bWave.textContent = waveText;

  if (!sim.abilitiesDockVisible()) exitMinePlacement();
  const ongoing = sim.isWaveOngoing();
  const locked = ongoing && sim.earlyWaveLockTimer > 0;
  const campaignEnd = sim.mode === 'campaign' && sim.wave >= CAMPAIGN_WAVES;
  const odState = sim.overdriveTimer > 0
    ? `active:${sim.overdriveTimer.toFixed(1)}`
    : (sim.overdriveCooldown > 0 ? `cd:${Math.ceil(sim.overdriveCooldown)}` : 'ready');
  const empState = sim.empCooldown > 0 ? `cd:${Math.ceil(sim.empCooldown)}` : 'ready';
  const mineState = sim.mineCooldown > 0
    ? `cd:${Math.ceil(sim.mineCooldown)}`
    : (sim.mines.length >= MAX_ACTIVE_MINES ? 'full' : (mineMode ? 'armed' : 'ready'));
  const beamState = sim.beamCooldown > 0
    ? `cd:${Math.ceil(sim.beamCooldown)}`
    : (sim.enemies.length > 0 ? 'ready' : 'idle');
  const gateSig = `${sim.hasGate()}|${sim.gateClosed}|${sim.gateWavesLeft}|${sim.gold >= (sim.mapConfig.gate?.cost || 45)}`;
  const ctrlKey = `${sim.wave}|${sim.mode}|${ongoing}|${locked}|${campaignEnd}|${sim.victory}|${sim.gameOver}|${odState}|${empState}|${mineState}|${sim.mines.length}|${beamState}|${gateSig}`;

  if (force || ctrlKey !== lastHudCtrlKey) {
    lastHudCtrlKey = ctrlKey;
    const ended = sim.gameOver || sim.victory;

    const waveBtn = document.getElementById('btn-wave');
    if (waveBtn) {
      if (campaignEnd && ongoing) {
        waveBtn.disabled = true;
        waveBtn.classList.remove('is-early');
        waveBtn.textContent = `👑 Finale Welle ${sim.wave}/${CAMPAIGN_WAVES}`;
      } else if (campaignEnd) {
        waveBtn.disabled = true;
        waveBtn.classList.remove('is-early');
        waveBtn.textContent = '🏆 Kampagne geschafft';
      } else if (ongoing) {
        waveBtn.disabled = locked || ended;
        waveBtn.classList.toggle('is-early', !locked);
        waveBtn.textContent = locked
          ? `🌊 Welle ${sim.wave} läuft...`
          : `⚡ W${sim.wave + 1} vorziehen (+${getEarlyWaveBonus(sim.wave)}💰)`;
      } else {
        waveBtn.disabled = ended;
        waveBtn.classList.remove('is-early');
        waveBtn.textContent = `▶ Welle ${sim.wave + 1} starten`;
      }
    }

    const odBtn = document.getElementById('btn-overdrive');
    if (odBtn) {
      const sub = odBtn.querySelector('.ab-sub');
      odBtn.classList.toggle('is-active', sim.overdriveTimer > 0);
      odBtn.classList.toggle('is-cd', sim.overdriveTimer <= 0 && sim.overdriveCooldown > 0);
      odBtn.disabled = !sim.abilitiesDockVisible() || ended || sim.overdriveTimer > 0 || sim.overdriveCooldown > 0;
      if (sub) {
        sub.textContent = sim.overdriveTimer > 0
          ? `Aktiv · ${sim.overdriveTimer.toFixed(1)}s`
          : (sim.overdriveCooldown > 0 ? `Lädt · ${Math.ceil(sim.overdriveCooldown)}s` : '+65% Tempo · Bereit');
      }
    }

    const empBtn = document.getElementById('btn-emp');
    if (empBtn) {
      const sub = empBtn.querySelector('.ab-sub');
      empBtn.classList.toggle('is-cd', sim.empCooldown > 0);
      empBtn.disabled = !sim.abilitiesDockVisible() || ended || sim.empCooldown > 0;
      if (sub) {
        sub.textContent = sim.empCooldown > 0
          ? `Lädt · ${Math.ceil(sim.empCooldown)}s`
          : 'Stun + Enttarnen';
      }
    }

    const mineBtn = document.getElementById('btn-mine');
    if (mineBtn) {
      const sub = mineBtn.querySelector('.ab-sub');
      const isFull = sim.mines.length >= MAX_ACTIVE_MINES;
      mineBtn.classList.toggle('is-armed', mineMode);
      mineBtn.classList.toggle('is-cd', !mineMode && (sim.mineCooldown > 0 || isFull));
      mineBtn.disabled = !sim.abilitiesDockVisible() || ended || (!mineMode && (sim.mineCooldown > 0 || isFull));
      if (sub) {
        if (mineMode) sub.textContent = 'Pfadfeld wählen (ESC)';
        else if (sim.mineCooldown > 0) sub.textContent = `Lädt · ${Math.ceil(sim.mineCooldown)}s (${sim.mines.length}/${MAX_ACTIVE_MINES})`;
        else if (isFull) sub.textContent = `Max aktiv (${sim.mines.length}/${MAX_ACTIVE_MINES})`;
        else sub.textContent = `Auf Pfad (${sim.mines.length}/${MAX_ACTIVE_MINES})`;
      }
    }

    const beamBtn = document.getElementById('btn-beam');
    if (beamBtn) {
      const sub = beamBtn.querySelector('.ab-sub');
      beamBtn.classList.toggle('is-cd', sim.beamCooldown > 0 || sim.enemies.length === 0);
      beamBtn.disabled = !sim.abilitiesDockVisible() || ended || sim.beamCooldown > 0 || sim.enemies.length === 0;
      if (sub) {
        if (sim.beamCooldown > 0) sub.textContent = `Lädt · ${Math.ceil(sim.beamCooldown)}s`;
        else if (sim.enemies.length === 0) sub.textContent = 'Wartet auf Ziel';
        else sub.textContent = 'Bricht Rüstung · Bereit';
      }
    }

    const gateBtn = document.getElementById('btn-gate');
    if (gateBtn) {
      const hasG = sim.hasGate();
      gateBtn.classList.toggle('hidden', !hasG);
      if (hasG) {
        const gCost = sim.mapConfig.gate.cost;
        gateBtn.classList.toggle('is-closed', sim.gateClosed);
        gateBtn.disabled = ended || (!sim.gateClosed && sim.gold < gCost);
        gateBtn.textContent = sim.gateClosed
          ? `🔒 Nord-Tor zu (${sim.gateWavesLeft}W) · Öffnen`
          : `🚧 Nord-Tor zu (${gCost}💰)`;
      }
    }
  }
  syncAbilitiesDock();
  renderShop();
}

let last = performance.now();
function loop(now) {
  if (document.hidden || tdScene.isPaused()) {
    last = now;
    requestAnimationFrame(loop);
    return;
  }
  const dt = tdScene.clampDelta((now - last) / 1000);
  last = now;

  const { changedStats, hudTickDirty } = sim.step(dt);
  if (changedStats || hudTickDirty) {
    updateHUD();
    if (changedStats) {
      renderInspector();
      renderWavePreview();
      renderPerksStrip();
    }
  }
  updateWaveBannerDOM();
  updateBossOverlaysDOM();
  updateComboPillDOM();
  renderCardModal();
  settingsMenu.frame(now);

  tdScene.syncAndRender(dt, {
    towers: sim.towers,
    enemies: sim.enemies,
    mines: sim.mines,
    projectiles: sim.projectiles,
    beams: sim.beams,
    lightningArcs: sim.lightningArcs,
    muzzleFlashes: sim.muzzleFlashes,
    craters: sim.craters,
    overdriveWaves: sim.overdriveWaves,
    particles: sim.particles,
    sparks: sim.sparks,
    debris: sim.debris,
    floatTexts: sim.floatTexts,
    selectedTower,
    pendingBuildTile,
    hoverTile,
    selectedType,
    towerDefs: TOWER_TYPES,
    pathCells: sim.pathCells,
    gold: sim.gold,
    energyFree: sim.getEnergyStats().free,
    overdriveTimer: sim.overdriveTimer,
    shakeTime: sim.shakeTime,
    shakeMag: sim.shakeMag,
    shakeDirX: sim.shakeDirX,
    shakeDirY: sim.shakeDirY,
    gateClosed: sim.gateClosed,
    bossIntro: sim.bossIntro,
    mineMode
  });
  requestAnimationFrame(loop);
}

window.addEventListener('resize', () => tdScene.resize());
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (mineMode || selectedTower || pendingBuildTile)) {
    deselectTower();
  }
});
window.addEventListener('arcade:theme-changed', (e) => {
  tdScene.applyTheme(e.detail === 'light');
  updateWaveBannerDOM();
});

Object.assign(window, {
  resetTD,
  setGameMode,
  continueEndless,
  toggleSpeed,
  toggleAutoWave,
  triggerOverdrive,
  triggerEmp,
  toggleMineMode,
  triggerBastionBeam,
  pickBonusCard,
  skipBonusCard,
  toggleEnergyGate,
  toggleWavePreview,
  sendNextWave,
  selectShopTower,
  deselectTower,
  setTowerTargetMode,
  upgradeSelected,
  sellSelected,
  confirmPendingBuild,
  tdCamZoom: (delta) => tdScene.zoomBy(delta),
  tdCamReset: () => tdScene.resetCamera(),
  tdCamTilt: () => tdScene.toggleTilt(),
  __tdSim: sim
});

ArcadeAudio.syncButton(document.getElementById('btn-mute'));
refreshTopBest();
resetTD(0, 'campaign');
requestAnimationFrame(loop);
