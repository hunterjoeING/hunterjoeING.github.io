import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { bindVersionBadge } = await import('../bb-main.js');

test('The Big Boy version button opens its changelog and supplies the focus return target', () => {
  let click, args;
  const badge = { addEventListener(type, handler) {
    assert.equal(type, 'click');
    click = handler;
  } };
  const win = {};
  bindVersionBadge(badge, win);
  assert.doesNotThrow(click);
  win.ArcadeUpdates = { openChangelog: (...values) => { args = values; } };
  click();
  assert.deepEqual(args, ['big_boy', badge]);
});
