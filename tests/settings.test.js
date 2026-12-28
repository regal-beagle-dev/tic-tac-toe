import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LEVELS } from '../site/js/robot.js';
import { keepLevel, level, LEVEL_NAMES } from '../site/js/settings.js';

const shelf = () => {
  const held = new Map();
  return { getItem: (key) => held.get(key) ?? null, setItem: (key, value) => held.set(key, value) };
};
const broken = {
  getItem() {
    throw new Error('storage is off');
  },
  setItem() {
    throw new Error('storage is off');
  },
};

test('until someone chooses, the robot plays on normal', () => {
  assert.equal(level(shelf()), 'normal');
});

test('a level that was chosen is the level next time', () => {
  const kept = shelf();
  keepLevel('hard', kept);

  assert.equal(level(kept), 'hard');
});

test('something that isn’t a level is neither kept nor believed', () => {
  const kept = shelf();
  keepLevel('impossible', kept);
  assert.equal(level(kept), 'normal');

  kept.setItem('tic-tac-toe:robot', 'impossible');
  assert.equal(level(kept), 'normal');
});

test('a browser that keeps nothing plays on normal, and nothing throws', () => {
  assert.doesNotThrow(() => keepLevel('easy', broken));
  assert.equal(level(broken), 'normal');
});

test('every level has a name a player reads', () => {
  assert.deepEqual(LEVELS.map((each) => LEVEL_NAMES[each]), ['Easy', 'Normal', 'Hard']);
});
