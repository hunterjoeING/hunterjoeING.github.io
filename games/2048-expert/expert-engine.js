// 2048 Prism Expert – Pure deterministic game engine (UMD: browser + Node tests)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PrismExpertEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SIZE = 4;

  const MODES = {
    obsidian: {
      id: 'obsidian',
      label: 'Obsidian (1 Kern)',
      blockers: 1,
      frostInterval: 8,
      scoreMult: 1.0
    },
    shatter: {
      id: 'shatter',
      label: 'Shatter (2 Kerne)',
      blockers: 2,
      frostInterval: 6,
      scoreMult: 1.3
    }
  };

  function buildEmptyGrid() {
    return Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  }

  function cloneCell(cell) {
    if (!cell) return null;
    if (cell.kind === 'blocker') return { kind: 'blocker', id: cell.id };
    return {
      kind: 'tile',
      id: cell.id,
      val: cell.val,
      frozen: cell.frozen || 0
    };
  }

  function cloneGrid(grid) {
    return grid.map(row => row.map(cloneCell));
  }

  function rollNextVal(maxVal, rng) {
    const r = (rng || Math.random)();
    if (maxVal >= 512) {
      if (r < 0.56) return 2;
      if (r < 0.84) return 4;
      return 8;
    }
    if (maxVal >= 128) {
      if (r < 0.62) return 2;
      if (r < 0.88) return 4;
      return 8;
    }
    return r < 0.72 ? 2 : 4;
  }

  function maxTileVal(grid) {
    let m = 0;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const cell = grid[r][c];
        if (cell && cell.kind === 'tile' && cell.val > m) m = cell.val;
      }
    }
    return m;
  }

  /**
   * Slides a single line of 4 cells towards index 0.
   * - Blockers ('blocker') are immovable walls; nothing passes or merges with them.
   * - Frozen tiles (frozen > 0) stay anchored at their index, but an incoming matching
   *   movable tile from the right can smash into them, merging and shattering the ice (+25% bonus).
   */
  function slideLine(line) {
    const out = Array(SIZE).fill(null);
    const mergedFlags = Array(SIZE).fill(false);
    let gained = 0;
    let mergeCount = 0;
    let shatterCount = 0;
    let moved = false;

    // Place blockers and frozen tiles first at their fixed indices
    for (let i = 0; i < SIZE; i++) {
      const c = line[i];
      if (!c) continue;
      if (c.kind === 'blocker') {
        out[i] = { kind: 'blocker', id: c.id };
      } else if (c.kind === 'tile' && c.frozen > 0) {
        out[i] = { kind: 'tile', id: c.id, val: c.val, frozen: c.frozen };
      }
    }

    // Now process movable tiles from left to right
    for (let i = 0; i < SIZE; i++) {
      const cur = line[i];
      if (!cur || cur.kind !== 'tile' || cur.frozen > 0) continue;

      // Scan leftward from i - 1 until hitting a blocker, frozen tile, or occupied tile
      let target = i;
      let mergedInto = -1;

      for (let j = i - 1; j >= 0; j--) {
        const occ = out[j];
        if (!occ) {
          target = j;
          continue;
        }
        if (occ.kind === 'blocker') {
          break;
        }
        if (occ.kind === 'tile') {
          if (occ.val === cur.val && !mergedFlags[j]) {
            mergedInto = j;
          }
          break;
        }
      }

      if (mergedInto !== -1) {
        const dest = out[mergedInto];
        const wasFrozen = dest.frozen > 0;
        const newVal = dest.val * 2;
        const bonus = wasFrozen ? Math.round(newVal * 0.25) : 0;
        gained += newVal + bonus;
        mergeCount++;
        if (wasFrozen) shatterCount++;
        out[mergedInto] = {
          kind: 'tile',
          id: cur.id,
          val: newVal,
          frozen: 0,
          isMerged: true,
          shattered: wasFrozen
        };
        mergedFlags[mergedInto] = true;
        moved = true;
      } else {
        out[target] = {
          kind: 'tile',
          id: cur.id,
          val: cur.val,
          frozen: 0
        };
        if (target !== i) moved = true;
      }
    }

    return { out, gained, mergeCount, shatterCount, moved };
  }

  function extractLine(grid, dir, idx) {
    const arr = [];
    for (let i = 0; i < SIZE; i++) {
      if (dir === 'left') arr.push(grid[idx][i]);
      else if (dir === 'right') arr.push(grid[idx][SIZE - 1 - i]);
      else if (dir === 'up') arr.push(grid[i][idx]);
      else if (dir === 'down') arr.push(grid[SIZE - 1 - i][idx]);
    }
    return arr;
  }

  function writeLine(grid, dir, idx, arr) {
    for (let i = 0; i < SIZE; i++) {
      const item = arr[i];
      if (dir === 'left') grid[idx][i] = item;
      else if (dir === 'right') grid[idx][SIZE - 1 - i] = item;
      else if (dir === 'up') grid[i][idx] = item;
      else if (dir === 'down') grid[SIZE - 1 - i][idx] = item;
    }
  }

  function hasAnyMoves(grid) {
    const dirs = ['left', 'right', 'up', 'down'];
    for (let d = 0; d < dirs.length; d++) {
      const dir = dirs[d];
      for (let idx = 0; idx < SIZE; idx++) {
        if (slideLine(extractLine(grid, dir, idx)).moved) return true;
      }
    }
    return false;
  }

  function createState(modeId, rng) {
    const rand = rng || Math.random;
    const mode = MODES[modeId] || MODES.obsidian;
    let nextId = 1;
    const grid = buildEmptyGrid();

    // Place central obsidian blocker(s)
    const innerCoords = [
      [1, 1], [1, 2],
      [2, 1], [2, 2]
    ];
    if (mode.blockers === 2) {
      const diag = rand() < 0.5 ? [[1, 1], [2, 2]] : [[1, 2], [2, 1]];
      for (const [r, c] of diag) {
        grid[r][c] = { kind: 'blocker', id: 'blk-' + (nextId++) };
      }
    } else {
      const [r, c] = innerCoords[Math.floor(rand() * innerCoords.length)];
      grid[r][c] = { kind: 'blocker', id: 'blk-' + (nextId++) };
    }

    const state = {
      modeId: mode.id,
      grid,
      score: 0,
      moves: 0,
      combo: 0,
      frostCooldown: mode.frostInterval,
      nextSpawnVal: 2,
      nextId,
      reached2048: false,
      gameOver: false,
      lastEvent: null
    };

    // Spawn 2 initial tiles
    spawnTile(state, 2, rand);
    spawnTile(state, rand() < 0.72 ? 2 : 4, rand);
    state.nextSpawnVal = rollNextVal(maxTileVal(state.grid), rand);
    return state;
  }

  function spawnTile(state, forcedVal, rng) {
    const rand = rng || Math.random;
    const empty = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (!state.grid[r][c]) empty.push([r, c]);
      }
    }
    if (!empty.length) return false;
    const [r, c] = empty[Math.floor(rand() * empty.length)];
    const val = forcedVal || state.nextSpawnVal || 2;
    state.grid[r][c] = {
      kind: 'tile',
      id: 't-' + (state.nextId++),
      val,
      frozen: 0,
      isNew: true
    };
    return true;
  }

  function applyFrostPulse(state, rng) {
    const rand = rng || Math.random;
    const maxVal = maxTileVal(state.grid);
    const preferred = [];
    const fallback = [];

    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const cell = state.grid[r][c];
        if (!cell || cell.kind !== 'tile' || cell.frozen > 0 || cell.isNew) continue;
        if (cell.val <= 64 && cell.val < maxVal) preferred.push(cell);
        else if (cell.val < maxVal || maxVal <= 16) fallback.push(cell);
      }
    }

    const pool = preferred.length ? preferred : fallback;
    if (!pool.length) return null;
    const chosen = pool[Math.floor(rand() * pool.length)];
    chosen.frozen = 2;
    chosen.justFroze = true;
    return chosen;
  }

  function stepMove(state, dir, rng) {
    if (state.gameOver) return { moved: false };
    const rand = rng || Math.random;
    const mode = MODES[state.modeId] || MODES.obsidian;

    const nextGrid = buildEmptyGrid();
    let moved = false;
    let baseGain = 0;
    let mergeCount = 0;
    let shatterCount = 0;

    for (let idx = 0; idx < SIZE; idx++) {
      const line = extractLine(state.grid, dir, idx);
      const res = slideLine(line);
      writeLine(nextGrid, dir, idx, res.out);
      if (res.moved) moved = true;
      baseGain += res.gained;
      mergeCount += res.mergeCount;
      shatterCount += res.shatterCount;
    }

    if (!moved) return { moved: false };

    // Decrement remaining frost timers on tiles that survived the move still frozen
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const cell = nextGrid[r][c];
        if (cell && cell.kind === 'tile' && cell.frozen > 0) {
          cell.frozen = Math.max(0, cell.frozen - 1);
        }
      }
    }

    state.grid = nextGrid;
    state.moves++;

    // Combo multiplier: consecutive merge turns scale up to 2.0x
    if (mergeCount > 0) {
      state.combo = Math.min(5, state.combo + 1);
    } else {
      state.combo = 0;
    }
    const comboMult = state.combo > 1 ? 1 + (state.combo - 1) * 0.25 : 1.0;
    const totalGain = Math.round(baseGain * comboMult * mode.scoreMult);
    state.score += totalGain;

    // Spawn the previewed tile, then roll the next preview
    spawnTile(state, state.nextSpawnVal, rand);
    state.nextSpawnVal = rollNextVal(maxTileVal(state.grid), rand);

    // Frost pulse countdown
    let frostedTile = null;
    state.frostCooldown--;
    if (state.frostCooldown <= 0) {
      frostedTile = applyFrostPulse(state, rand);
      state.frostCooldown = mode.frostInterval;
    }

    const newlyReached2048 = !state.reached2048 && maxTileVal(state.grid) >= 2048;
    if (newlyReached2048) state.reached2048 = true;

    const dead = !hasAnyMoves(state.grid);
    if (dead) state.gameOver = true;

    state.lastEvent = {
      moved: true,
      gained: totalGain,
      mergeCount,
      shatterCount,
      comboMult,
      frostedTile: frostedTile ? frostedTile.val : null,
      newlyReached2048,
      gameOver: dead
    };
    return state.lastEvent;
  }

  return {
    SIZE,
    MODES,
    buildEmptyGrid,
    cloneGrid,
    maxTileVal,
    slideLine,
    hasAnyMoves,
    createState,
    stepMove
  };
});
