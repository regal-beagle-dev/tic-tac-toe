import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LEVELS } from '../site/js/robot.js';
import {
  chosenByGrownUp,
  keepLevel,
  level,
  LEVEL_NAMES,
  levelFor,
  SETTING,
  UP_TO_THE_PLAYER,
} from '../site/js/settings.js';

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

test('until a grown-up chooses, the robot plays on the player’s own level', () => {
  const kept = shelf();
  keepLevel('easy', kept);

  for (const grownUps of [{}, undefined, null, { robot: UP_TO_THE_PLAYER }]) {
    assert.equal(chosenByGrownUp(grownUps), undefined);
    assert.equal(levelFor(grownUps, kept), 'easy');
  }
});

test('a level a grown-up chose is the level, whatever the player set', () => {
  const kept = shelf();
  keepLevel('easy', kept);

  assert.equal(chosenByGrownUp({ robot: 'hard' }), 'hard');
  assert.equal(levelFor({ robot: 'hard' }, kept), 'hard');
});

test('something that isn’t a level is not a grown-up’s choice', () => {
  const kept = shelf();

  for (const not of ['impossible', '', 7, null]) {
    assert.equal(chosenByGrownUp({ robot: not }), undefined);
    assert.equal(levelFor({ robot: not }, kept), 'normal');
  }
});

test('arcade.json offers a grown-up every level, and leaves it to the player', () => {
  const said = JSON.parse(readFileSync(new URL('../site/arcade.json', import.meta.url), 'utf8'));

  assert.equal(said.settings.length, 1);
  const [setting] = said.settings;
  assert.equal(setting.key, SETTING);
  assert.ok(setting.name.trim() !== '');
  assert.deepEqual(setting.choices, [UP_TO_THE_PLAYER, ...LEVELS]);
  assert.equal(setting.default, UP_TO_THE_PLAYER);
});
