// HexaPrism – Pure hexagonal Merge-3 puzzle engine (UMD: browser + Node tests)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HexaPrismEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const RADIUS = 2; // 19-cell honeycomb
  const MAX_TIER = 7; // 7★ Prism Star (3x 7★ triggers Supernova clear)

  // 6 axial neighbor directions (pointy-top hex)
  const DIRS = [
    [1, 0],   // E
    [1, -1],  // NE
    [0, -1],  // NW
    [-1, 0],  // W
    [-1, 1],  // SW
    [0, 1]    // SE
  ];

  const CELLS = [];
  for (let r = -RADIUS; r <= RADIUS; r++) {
    const qMin = Math.max(-RADIUS, -r - RADIUS);
    const qMax = Math.min(RADIUS, -r + RADIUS);
    for (let q = qMin; q <= qMax; q++) {
      CELLS.push({ q, r, key: q + ',' + r });
    }
  }

  const CELL_MAP = Object.fromEntries(CELLS.map(c => [c.key, c]));

  function keyOf(q, r) {
    return q + ',' + r;
  }

  function isValidCell(q, r) {
    return Object.hasOwn(CELL_MAP, keyOf(q, r));
  }

  function getNeighbors(q, r) {
    const out = [];
    for (let i = 0; i < DIRS.length; i++) {
      const nq = q + DIRS[i][0];
      const nr = r + DIRS[i][1];
      const k = keyOf(nq, nr);
      if (Object.hasOwn(CELL_MAP, k)) out.push(CELL_MAP[k]);
    }
    return out;
  }

  function createEmptyBoard() {
    const board = {};
    for (let i = 0; i < CELLS.length; i++) {
      board[CELLS[i].key] = 0; // 0 = empty, 1..7 = prism tier
    }
    return board;
  }

  function cloneBoard(board) {
    return Object.assign({}, board);
  }

  function maxBoardTier(board) {
    let m = 0;
    for (let i = 0; i < CELLS.length; i++) {
      const v = board[CELLS[i].key] || 0;
      if (v > m) m = v;
    }
    return m;
  }

  function countEmpty(board) {
    let n = 0;
    for (let i = 0; i < CELLS.length; i++) {
      if (!board[CELLS[i].key]) n++;
    }
    return n;
  }

  function getPieceCells(piece, anchorQ, anchorR) {
    if (piece.kind === 'single') {
      return [{ q: anchorQ, r: anchorR, key: keyOf(anchorQ, anchorR), val: piece.values[0] }];
    }
    const dir = DIRS[((piece.rot % 6) + 6) % 6];
    const q2 = anchorQ + dir[0];
    const r2 = anchorR + dir[1];
    return [
      { q: anchorQ, r: anchorR, key: keyOf(anchorQ, anchorR), val: piece.values[0] },
      { q: q2, r: r2, key: keyOf(q2, r2), val: piece.values[1] }
    ];
  }

  function canPlacePiece(board, piece, anchorQ, anchorR) {
    const cells = getPieceCells(piece, anchorQ, anchorR);
    for (let i = 0; i < cells.length; i++) {
      if (!isValidCell(cells[i].q, cells[i].r)) return false;
      if (board[cells[i].key] !== 0) return false;
    }
    return true;
  }

  function hasAnyValidPlacement(board, piece) {
    if (!piece) return false;
    const rots = piece.kind === 'single' ? 1 : 6;
    for (let rot = 0; rot < rots; rot++) {
      const testPiece = piece.kind === 'single' ? piece : { ...piece, rot };
      for (let i = 0; i < CELLS.length; i++) {
        if (canPlacePiece(board, testPiece, CELLS[i].q, CELLS[i].r)) return true;
      }
    }
    return false;
  }

  function generatePiece(board, rng) {
    const rand = rng || Math.random;
    const maxTier = maxBoardTier(board);
    const empty = countEmpty(board);

    // Unlock higher spawn tiers gradually as the player progresses
    let maxSpawn = 3;
    if (maxTier >= 4) maxSpawn = 4;
    if (maxTier >= 5) maxSpawn = 5;
    if (maxTier >= 6) maxSpawn = 6;

    function rollVal() {
      // Weighted towards lower values so setups remain tactical
      const weights = [];
      let total = 0;
      for (let v = 1; v <= maxSpawn; v++) {
        const w = Math.pow(0.68, v - 1);
        weights.push({ v, w });
        total += w;
      }
      let r = rand() * total;
      for (let i = 0; i < weights.length; i++) {
        r -= weights[i].w;
        if (r <= 0) return weights[i].v;
      }
      return 1;
    }

    // If board is very tight (<= 3 empty cells), higher chance of single piece
    const singleChance = empty <= 2 ? 0.65 : empty <= 4 ? 0.42 : 0.28;
    const isSingle = rand() < singleChance;
    if (isSingle) {
      return { kind: 'single', values: [rollVal()], rot: 0 };
    }
    const v1 = rollVal();
    let v2 = rollVal();
    // Avoid too many identical pairs unless lucky
    if (v1 === v2 && rand() < 0.35) v2 = rollVal();
    return {
      kind: 'duo',
      values: [v1, v2],
      rot: Math.floor(rand() * 6)
    };
  }

  function findCluster(board, startKey) {
    const val = board[startKey];
    if (!val) return [];
    const visited = new Set([startKey]);
    const queue = [CELL_MAP[startKey]];
    const cluster = [CELL_MAP[startKey]];

    while (queue.length) {
      const cur = queue.shift();
      const neigh = getNeighbors(cur.q, cur.r);
      for (let i = 0; i < neigh.length; i++) {
        const nb = neigh[i];
        if (!visited.has(nb.key) && board[nb.key] === val) {
          visited.add(nb.key);
          queue.push(nb);
          cluster.push(nb);
        }
      }
    }
    return cluster;
  }

  function rotatePiece(piece) {
    if (!piece || piece.kind === 'single') return piece;
    return { ...piece, rot: (piece.rot + 1) % 6 };
  }

  function createState(rng) {
    const rand = rng || Math.random;
    const board = createEmptyBoard();
    const current = generatePiece(board, rand);
    const next = generatePiece(board, rand);
    return {
      board,
      current,
      next,
      hold: null,
      holdUsedThisTurn: false,
      score: 0,
      moves: 0,
      bestChain: 0,
      supernovas: 0,
      gameOver: false
    };
  }

  function swapHold(state, rng) {
    if (state.gameOver || state.holdUsedThisTurn) return false;
    const rand = rng || Math.random;
    if (!state.hold) {
      state.hold = state.current;
      state.current = state.next;
      state.next = generatePiece(state.board, rand);
    } else {
      const tmp = state.current;
      state.current = state.hold;
      state.hold = tmp;
    }
    state.holdUsedThisTurn = true;
    // Check if the newly active piece can be placed (in case swapping into a dead piece)
    if (!hasAnyValidPlacement(state.board, state.current)) {
      state.gameOver = true;
    }
    return true;
  }

  /**
   * Places state.current at (anchorQ, anchorR) and resolves all Merge-3 cascades & 7★ Supernovas.
   * Returns a detailed step log for UI animations & audio.
   */
  function placeAt(state, anchorQ, anchorR, rng) {
    if (state.gameOver) return { placed: false };
    const rand = rng || Math.random;
    const piece = state.current;
    if (!canPlacePiece(state.board, piece, anchorQ, anchorR)) {
      return { placed: false };
    }

    const placedCells = getPieceCells(piece, anchorQ, anchorR);
    for (let i = 0; i < placedCells.length; i++) {
      state.board[placedCells[i].key] = placedCells[i].val;
    }

    // Small placement score
    let totalPoints = placedCells.length * 5;
    let chain = 0;
    const steps = [];

    // Candidate keys to check for Merge-3 clusters
    let frontier = placedCells.map(c => c.key);

    while (frontier.length > 0) {
      let mergedInPass = false;
      const nextFrontier = [];

      // Prioritize higher values first when multiple placed cells could trigger
      frontier.sort((a, b) => (state.board[b] || 0) - (state.board[a] || 0));

      for (let i = 0; i < frontier.length; i++) {
        const k = frontier[i];
        const val = state.board[k];
        if (!val) continue;
        const cluster = findCluster(state.board, k);
        if (cluster.length < 3) continue;

        mergedInPass = true;
        chain++;
        const clearedKeys = cluster.map(c => c.key);

        if (val >= MAX_TIER) {
          // SUPERNOVA! Clear cluster + all 6 surrounding neighbors of anchor
          const anchor = CELL_MAP[k];
          const blastSet = new Set(clearedKeys);
          const surround = getNeighbors(anchor.q, anchor.r);
          for (let s = 0; s < surround.length; s++) {
            if (state.board[surround[s].key] > 0) {
              blastSet.add(surround[s].key);
            }
          }
          for (const bk of blastSet) {
            state.board[bk] = 0;
          }
          const pts = (500 + blastSet.size * 40) * chain;
          totalPoints += pts;
          state.supernovas++;
          steps.push({
            kind: 'supernova',
            anchorKey: k,
            clearedKeys: Array.from(blastSet),
            fromVal: val,
            toVal: 0,
            chain,
            points: pts
          });
        } else {
          // Standard Merge-3+: collapse into anchor key & upgrade val -> val + 1
          const newVal = val + 1;
          for (let j = 0; j < cluster.length; j++) {
            state.board[cluster[j].key] = 0;
          }
          state.board[k] = newVal;
          const base = Math.pow(2, newVal) * 5 * cluster.length;
          const pts = base * chain;
          totalPoints += pts;
          steps.push({
            kind: 'merge',
            anchorKey: k,
            clearedKeys,
            fromVal: val,
            toVal: newVal,
            chain,
            points: pts
          });
          nextFrontier.push(k);
        }
      }

      if (!mergedInPass) break;
      frontier = nextFrontier;
    }

    state.score += totalPoints;
    state.moves++;
    if (chain > state.bestChain) state.bestChain = chain;

    // Advance piece queue
    state.current = state.next;
    state.next = generatePiece(state.board, rand);
    state.holdUsedThisTurn = false;

    // Game Over check: neither current nor holdable piece can fit
    const canFitCurrent = hasAnyValidPlacement(state.board, state.current);
    const canFitHold = state.hold
      ? hasAnyValidPlacement(state.board, state.hold)
      : hasAnyValidPlacement(state.board, state.next);
    if (!canFitCurrent && !canFitHold) {
      state.gameOver = true;
    }

    return {
      placed: true,
      placedCells,
      chain,
      totalPoints,
      steps,
      canFitCurrent,
      gameOver: state.gameOver
    };
  }

  return {
    RADIUS,
    MAX_TIER,
    DIRS,
    CELLS,
    CELL_MAP,
    keyOf,
    isValidCell,
    getNeighbors,
    createEmptyBoard,
    cloneBoard,
    maxBoardTier,
    countEmpty,
    getPieceCells,
    canPlacePiece,
    hasAnyValidPlacement,
    rotatePiece,
    createState,
    swapHold,
    placeAt
  };
});
