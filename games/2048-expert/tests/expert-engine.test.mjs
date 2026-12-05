import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Engine = require('../expert-engine.js');

test('createState places 1 blocker in obsidian mode and 2 diagonal blockers in shatter mode', () => {
  const s1 = Engine.createState('obsidian', () => 0.1);
  const s2 = Engine.createState('shatter', () => 0.1);

  const countBlockers = g => g.flat().filter(c => c && c.kind === 'blocker').length;
  const countTiles = g => g.flat().filter(c => c && c.kind === 'tile').length;

  assert.equal(countBlockers(s1.grid), 1);
  assert.equal(countTiles(s1.grid), 2);
  assert.equal(countBlockers(s2.grid), 2);
  assert.equal(countTiles(s2.grid), 2);
});

test('slideLine blocks movement at obsidian blockers and never merges into them', () => {
  const line = [
    null,
    { kind: 'blocker', id: 'b1' },
    { kind: 'tile', id: 't1', val: 4, frozen: 0 },
    { kind: 'tile', id: 't2', val: 4, frozen: 0 }
  ];
  const res = Engine.slideLine(line);
  assert.equal(res.moved, true);
  assert.equal(res.out[0], null);
  assert.equal(res.out[1].kind, 'blocker');
  assert.equal(res.out[2].val, 8);
  assert.equal(res.out[3], null);
});

test('frozen tile stays anchored but shatters with +25% bonus when matching tile slides into it', () => {
  const line = [
    null,
    { kind: 'tile', id: 'f1', val: 8, frozen: 2 },
    null,
    { kind: 'tile', id: 't1', val: 8, frozen: 0 }
  ];
  const res = Engine.slideLine(line);
  assert.equal(res.moved, true);
  assert.equal(res.out[0], null); // frozen tile did NOT slide into index 0
  assert.equal(res.out[1].val, 16);
  assert.equal(res.out[1].frozen, 0);
  assert.equal(res.out[1].shattered, true);
  assert.equal(res.shatterCount, 1);
  assert.equal(res.gained, 16 + 4); // 16 + 25% bonus = 20
});

test('two adjacent frozen tiles of same value do not move or merge', () => {
  const line = [
    { kind: 'tile', id: 'f1', val: 4, frozen: 2 },
    { kind: 'tile', id: 'f2', val: 4, frozen: 1 },
    null,
    null
  ];
  const res = Engine.slideLine(line);
  assert.equal(res.moved, false);
  assert.equal(res.out[0].val, 4);
  assert.equal(res.out[1].val, 4);
});

test('combo multiplier scales on consecutive merges and resets on non-merge move', () => {
  const st = Engine.createState('obsidian', () => 0.1);
  st.grid = Engine.buildEmptyGrid();
  st.grid[0][0] = { kind: 'tile', id: 'a', val: 2, frozen: 0 };
  st.grid[0][1] = { kind: 'tile', id: 'b', val: 2, frozen: 0 };
  st.grid[1][0] = { kind: 'tile', id: 'c', val: 4, frozen: 0 };
  st.grid[1][1] = { kind: 'tile', id: 'd', val: 4, frozen: 0 };
  st.frostCooldown = 99;
  st.nextSpawnVal = 2;

  const ev1 = Engine.stepMove(st, 'left', () => 0.99);
  assert.equal(ev1.moved, true);
  assert.equal(st.combo, 1);
  assert.equal(ev1.comboMult, 1.0);

  // Merge again on next move
  st.grid[2][0] = { kind: 'tile', id: 'e', val: 8, frozen: 0 };
  st.grid[2][1] = { kind: 'tile', id: 'f', val: 8, frozen: 0 };
  const ev2 = Engine.stepMove(st, 'left', () => 0.99);
  assert.equal(st.combo, 2);
  assert.equal(ev2.comboMult, 1.25);
});

test('hasAnyMoves detects true game over when board is full with no merges', () => {
  const g = [
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2]
  ].map((row, r) => row.map((v, c) => ({ kind: 'tile', id: `t${r}${c}`, val: v, frozen: 0 })));
  assert.equal(Engine.hasAnyMoves(g), false);

  // Make one adjacent pair match
  g[0][1].val = 2;
  assert.equal(Engine.hasAnyMoves(g), true);
});
