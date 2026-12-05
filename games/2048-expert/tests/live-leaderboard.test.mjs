import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const LiveLB = require('../../../shared/live-leaderboard.js');

test('empty leaderboard places live player at rank #1 with inviting message', () => {
  const r = LiveLB.computeRanking([], 0, 'Du');
  assert.equal(r.liveRank, 1);
  assert.equal(r.isEmpty, true);
  assert.equal(r.isLeader, true);
  assert.equal(r.visibleItems.length, 1);
  assert.equal(r.visibleItems[0].entry.isLive, true);
  assert.match(LiveLB.buildGapText(r), /Platz #1/);
});

test('short list displays all entries and computes exact gap to next rank', () => {
  const entries = [
    { playerName: 'Alice', score: 2000 },
    { playerName: 'Bob', score: 1200 },
    { playerName: 'Cara', score: 500 }
  ];
  const r = LiveLB.computeRanking(entries, 800, 'Du');
  assert.equal(r.liveRank, 3);
  assert.equal(r.nextRank, 2);
  assert.equal(r.pointsToNext, 400);
  assert.equal(r.visibleItems.length, 4);
  assert.equal(LiveLB.buildGapText(r), 'noch 400 Pkt bis Platz #2');
});

test('overtaking rank #1 shows leader state and lead over #2', () => {
  const entries = [
    { playerName: 'Alice', score: 2000 },
    { playerName: 'Bob', score: 1200 }
  ];
  const r = LiveLB.computeRanking(entries, 2350, 'Du');
  assert.equal(r.liveRank, 1);
  assert.equal(r.isLeader, true);
  assert.equal(r.leadOverSecond, 350);
  assert.match(LiveLB.buildGapText(r), /\+350 Pkt Vorsprung/);
});

test('long list uses top-3 + sliding window around live player with ellipsis', () => {
  const entries = Array.from({ length: 25 }, (_, i) => ({
    playerName: 'P' + (i + 1),
    score: (25 - i) * 1000
  }));
  // Live score 5500 -> ranks right above 5000 (index 20 -> rank #21)
  const r = LiveLB.computeRanking(entries, 5500, 'Du');
  assert.equal(r.liveRank, 21);
  const rows = r.visibleItems.filter(x => x.type === 'row');
  const ellipses = r.visibleItems.filter(x => x.type === 'ellipsis');
  assert.ok(ellipses.length >= 1, 'should include ellipsis between top 3 and sliding window');
  assert.equal(rows[0].rank, 1);
  assert.equal(rows[1].rank, 2);
  assert.equal(rows[2].rank, 3);
  assert.ok(rows.some(x => x.entry.isLive && x.rank === 21));
  assert.ok(rows.some(x => x.rank === 19));
  assert.ok(rows.some(x => x.rank === 20));
});
