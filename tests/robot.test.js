import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board } from '../site/js/board.js';
import { LEVELS, Robot } from '../site/js/robot.js';

const board = (cells) => new Board([...cells].map((mark) => (mark === '.' ? null : mark)));

test('there are three levels, easiest first', () => {
  assert.deepEqual(LEVELS, ['easy', 'normal', 'hard']);
});

test('takes a win before blocking one', () => {
  assert.equal(new Robot('O', 'X').choose(board('XX.OO....')), 5);
});

test('blocks when it cannot win', () => {
  assert.equal(new Robot('O', 'X').choose(board('XX..O....')), 2);
});

test('otherwise picks any open cell', () => {
  assert.equal(new Robot('O', 'X', () => 0).choose(board('X........')), 1);
  assert.equal(new Robot('O', 'X', () => 0.999).choose(board('X........')), 8);
});

test('with no level named it plays on normal', () => {
  const robot = new Robot('O', 'X', () => 0);

  assert.equal(robot.choose(board('XX..O....')), robot.choose(board('XX..O....'), 'normal'));
});

test('on easy it plays anywhere, and walks past a win and a block', () => {
  const first = new Robot('O', 'X', () => 0);

  assert.equal(first.choose(board('XX.OO....'), 'easy'), 2);
  assert.equal(first.choose(board('XX..O....'), 'easy'), 2);
  assert.equal(new Robot('O', 'X', () => 0.999).choose(board('XX.OO....'), 'easy'), 8);
});

test('on hard it takes a win, and blocks when it cannot', () => {
  const robot = new Robot('O', 'X');

  assert.equal(robot.choose(board('XX.OO....'), 'hard'), 5);
  assert.equal(robot.choose(board('XX..O....'), 'hard'), 2);
});

test('on hard it answers a corner with the middle, the only move that holds', () => {
  for (const random of [() => 0, () => 0.999]) {
    assert.equal(new Robot('O', 'X', random).choose(board('X........'), 'hard'), 4);
  }
});

// Every game X could play against it, to the end.
function everyEnding(robot, level, from = new Board()) {
  if (from.isOver) return [from];
  return from.open.flatMap((x) => {
    const afterX = from.with(x, 'X');
    if (afterX.isOver) return [afterX];
    return everyEnding(robot, level, afterX.with(robot.choose(afterX, level), 'O'));
  });
}

const wonBy = (ending) => (ending.winningLine ? ending.cells[ending.winningLine[0]] : null);

test('on hard it is never beaten, whatever X plays', () => {
  for (const random of [() => 0, () => 0.5, () => 0.999]) {
    const endings = everyEnding(new Robot('O', 'X', random), 'hard');

    assert.ok(endings.length > 50);
    assert.equal(endings.filter((ending) => wonBy(ending) === 'X').length, 0);
    assert.ok(endings.some((ending) => wonBy(ending) === 'O'));
    assert.ok(endings.some((ending) => wonBy(ending) === null));
  }
});

test('on normal and on easy a kid can win', () => {
  for (const level of ['normal', 'easy']) {
    const endings = everyEnding(new Robot('O', 'X', () => 0), level);

    assert.ok(endings.some((ending) => wonBy(ending) === 'X'));
  }
});
