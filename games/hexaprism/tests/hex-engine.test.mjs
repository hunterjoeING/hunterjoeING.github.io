import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Engine = require('../hex-engine.js');

test('honeycomb board has exactly 19 valid cells', () => {
  assert.equal(Engine.CELLS.length, 19);
  assert.equal(Engine.getNeighbors(0, 0).length, 6);
  assert.equal(Engine.getNeighbors(2, 0).length, 3);
});

test('merge-3 upgrades cluster and triggers cascading chain reaction', () => {
  const st = Engine.createState(() => 0.1);
  st.board = Engine.createEmptyBoard();
  // Two 1s adjacent to (0,0)
  st.board['1,0'] = 1;
  st.board['0,1'] = 1;
  // Two 2s adjacent to (0,0) -> when (0,0) becomes 2, it should immediately chain to 3!
  st.board['-1,0'] = 2;
  st.board['0,-1'] = 2;

  st.current = { kind: 'single', values: [1], rot: 0 };
  const res = Engine.placeAt(st, 0, 0, () => 0.1);

  assert.equal(res.placed, true);
  assert.equal(res.chain, 2);
  assert.equal(st.board['0,0'], 3);
  assert.equal(st.board['1,0'], 0);
  assert.equal(st.board['-1,0'], 0);
  assert.ok(res.totalPoints > 0);
});

test('3x 7★ triggers Supernova clearing cluster and surrounding neighbors', () => {
  const st = Engine.createState(() => 0.1);
  st.board = Engine.createEmptyBoard();
  st.board['1,0'] = 7;
  st.board['0,1'] = 7;
  st.board['-1,0'] = 3; // neighbor of (0,0) should also be blasted!
  st.board['2,-2'] = 4; // far away tile should survive

  st.current = { kind: 'single', values: [7], rot: 0 };
  const res = Engine.placeAt(st, 0, 0, () => 0.1);

  assert.equal(res.placed, true);
  assert.equal(st.supernovas, 1);
  assert.equal(res.steps[0].kind, 'supernova');
  assert.equal(st.board['0,0'], 0);
  assert.equal(st.board['1,0'], 0);
  assert.equal(st.board['0,1'], 0);
  assert.equal(st.board['-1,0'], 0);
  assert.equal(st.board['2,-2'], 4);
});

test('swapHold swaps once per turn and blocks second swap until placement', () => {
  const st = Engine.createState(() => 0.2);
  const firstPiece = st.current;
  assert.equal(Engine.swapHold(st, () => 0.2), true);
  assert.deepEqual(st.hold, firstPiece);
  assert.equal(Engine.swapHold(st, () => 0.2), false);
});

test('hasAnyValidPlacement checks all 6 rotations of duo pieces', () => {
  const board = Engine.createEmptyBoard();
  for (const c of Engine.CELLS) board[c.key] = 1;
  // Leave only (0,0) and (0,1) empty -> requires rot === 5 (SE: [0, 1]) or anchor (0,1) with rot === 2 (NW: [0, -1])
  board['0,0'] = 0;
  board['0,1'] = 0;

  const duo = { kind: 'duo', values: [2, 3], rot: 0 };
  assert.equal(Engine.canPlacePiece(board, duo, 0, 0), false);
  assert.equal(Engine.hasAnyValidPlacement(board, duo), true);

  // Fill (0,1) too -> duo cannot fit anywhere, single still fits
  board['0,1'] = 1;
  assert.equal(Engine.hasAnyValidPlacement(board, duo), false);
  assert.equal(Engine.hasAnyValidPlacement(board, { kind: 'single', values: [2], rot: 0 }), true);
});
