import { formatTime } from './pod-race.js?v=0.2.0';
import { DRIVERS, LAPS } from './pod-results.js?v=0.2.0';
const LOCAL_BOARD_KEY = 'podracer_leaderboard_v1';
const PILOT_NAME_KEY = 'podracer_pilot_name_v1';
const MAX_BOARD_ROWS = 8;

function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readBoard() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_BOARD_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter(row => row && typeof row === 'object') : [];
  } catch (e) {
    return [];
  }
}

function writeBoard(rows) {
  try {
    localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(rows.slice(0, MAX_BOARD_ROWS)));
  } catch (e) {}
}

function getDefaultPilotName() {
  try {
    const localPilot = (localStorage.getItem(PILOT_NAME_KEY) || '').trim();
    if (localPilot) return localPilot;
  } catch (e) {}
  if (window.ArcadeScores && window.ArcadeScores.hasCustomPlayerName()) {
    return window.ArcadeScores.getPlayerName();
  }
  return '';
}

export class PodBoard {
  constructor(start) {
    this.elOverlay = document.getElementById('pod-overlay');
    this.elOvIcon = document.getElementById('ov-icon');
    this.elOvTitle = document.getElementById('ov-title');
    this.elOvSubtitle = document.getElementById('ov-subtitle');
    this.elOvStats = document.getElementById('ov-stats');
    this.elNameBox = document.getElementById('ov-name-box');
    this.elNameInput = document.getElementById('ov-name-input');
    this.elNameSaveBtn = document.getElementById('ov-name-save');
    this.elResultTable = document.getElementById('ov-results');
    this.elResultBody = document.getElementById('ov-result-body');
    this.elBoardBody = document.getElementById('ov-board-body');
    this.elStartBtn = document.getElementById('ov-start-btn');

    this.elStartBtn.addEventListener('click',start);
    this.elNameSaveBtn.addEventListener('click',()=>this._saveOptionalName());
    this.elNameInput.addEventListener('keydown',e=>{if(e.key==='Enter') this._saveOptionalName();});
    this._renderBoard();
  }
  finish(state, persist) {
    const finalScore = Math.round(state.score);
    const { rows, player, elapsed } = state.result;
    const defaultName = getDefaultPilotName() || 'Pilot';
    const entryId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    this.lastRunEntryId = persist ? entryId : null;

    const board = readBoard();
    if (persist) {
      board.push({
        id: entryId,
        name: defaultName,
        score: finalScore,
        laps: state.lap,
        position: player.place,
        totalTime: elapsed,
        dnf: player.dnf,
        topSpeed: Math.round(state.topKmh),
        date: new Date().toISOString().slice(0, 10)
      });
      board.sort((a, b) => b.score - a.score);
      writeBoard(board);
    }

    this.elOvIcon.textContent = 'Rennergebnis';
    this.elOvTitle.textContent = player.dnf ? 'Ausgeschieden in Runde ' + state.lap : 'Im Ziel auf P' + player.place;
    this.elOvSubtitle.textContent = rows.some(row => row.estimated) ? '~ Hochgerechnete Zielzeit' : '';
    const leader = rows[0].time;
    this.elResultTable.classList.remove('hidden');
    this.elResultBody.innerHTML = rows.map(row => {
      const driver = DRIVERS[row.id];
      const time = row.dnf ? 'Ausgeschieden' : (row.estimated ? '~ ' : '') + formatTime(row.time);
      return `<tr><th scope="row">P${row.place}</th><td><span class="driver-color" style="--driver:#${driver.color.toString(16).padStart(6, '0')}"></span><span ${row.id ? '' : 'id="ov-result-pilot"'}>${escHtml(row.id ? driver.name : defaultName)}</span></td>
        <td>${time}${!row.dnf && row.place > 1 ? ' <small>+' + (row.time - leader).toFixed(2).replace('.', ',') + ' s</small>' : ''}</td></tr>`;
    }).join('');
    this.elOvStats.innerHTML = `
      <div class="ov-stat"><span>Punkte</span><strong>${finalScore.toLocaleString('de-DE')}</strong></div>
      <div class="ov-stat"><span>${player.dnf ? 'Fahrzeit' : 'Gesamtzeit'}</span><strong>${formatTime(elapsed)}</strong></div>
      <div class="ov-stat"><span>${state.newBest ? 'Neue Bestrunde' : 'Schnellste Runde'}</span><strong>${formatTime(state.bestRaceLap)}</strong></div>
      <div class="ov-stat"><span>Top-Speed</span><strong>${Math.round(state.topKmh)} km/h</strong></div>
    `;
    this.elOvStats.classList.remove('hidden');
    this.elNameBox.classList.toggle('hidden', !persist);
    this.elNameInput.value = getDefaultPilotName();
    this.elNameSaveBtn.textContent = '💾 Eintragen';
    this.elNameSaveBtn.disabled = false;
    this.elStartBtn.textContent = 'Nochmal';

    this._renderBoard();
    this.elOverlay.classList.remove('hidden');
    this.elStartBtn.focus();
  }

  _saveOptionalName() {
    if (!this.lastRunEntryId) return;
    const raw = (this.elNameInput.value || '').trim().slice(0, 20);
    const chosen = raw || 'Pilot';
    try {
      localStorage.setItem(PILOT_NAME_KEY, raw);
    } catch (e) {}

    const board = readBoard();
    const row = board.find((r) => r.id === this.lastRunEntryId);
    if (row) {
      row.name = chosen;
      writeBoard(board);
    }
    if (raw && window.ArcadeScores) {
      window.ArcadeScores.setPlayerName(raw);
    }
    if (window.ArcadeAudio) window.ArcadeAudio.perkGood();
    this.elNameSaveBtn.textContent = '✅ Gespeichert';
    const pilot = document.getElementById('ov-result-pilot');
    if (pilot) pilot.textContent = chosen;
    this._renderBoard();
  }

  _renderBoard() {
    if (!this.elBoardBody) return;
    const board = readBoard();
    if (board.length === 0) {
      this.elBoardBody.innerHTML =
        '<tr><td colspan="4" class="board-empty">Noch keine lokalen Einträge — starte deinen ersten Canyon-Lauf!</td></tr>';
      return;
    }
    this.elBoardBody.innerHTML = board
      .slice(0, 6)
      .map((row, idx) => {
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
        const isCurrent = row.id && row.id === this.lastRunEntryId;
        return `
          <tr class="${isCurrent ? 'is-current' : ''}">
            <td>${medal}</td>
            <td>${escHtml(row.name || 'Pilot')}</td>
            <td style="text-align:right;">${row.position ? (row.dnf ? 'DNF R' + Number(row.laps) : 'P' + Number(row.position) + ' · ' + LAPS + '/' + LAPS) + ' · ' + formatTime(row.totalTime) : 'R' + Number(row.laps || 1) + ' · ' + Number(row.topSpeed || 0) + ' km/h'}</td>
            <td style="text-align:right;font-weight:700;">${Number(row.score || 0).toLocaleString('de-DE')}</td>
          </tr>
        `;
      })
      .join('');
  }

}
