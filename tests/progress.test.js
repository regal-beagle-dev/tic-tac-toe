import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board } from '../site/js/board.js';
import { outcome, readSave } from '../site/js/progress.js';

const board = (cells) => new Board([...cells].map((mark) => (mark === '.' ? null : mark)));

test('against the robot, a line is a win for whoever made it', () => {
  assert.equal(outcome('robot', board('XXXOO....'), 'X'), 'won');
  assert.equal(outcome('robot', board('OOOXX.X..'), 'O'), 'lost');
});

test('against the robot, a full board with no line is a tie', () => {
  assert.equal(outcome('robot', board('XOXXOOOXX'), 'X'), 'tied');
});

test('with a friend, a game counts as played, whoever made the line', () => {
  assert.equal(outcome('friend', board('XXXOO....'), 'X'), 'completed');
  assert.equal(outcome('friend', board('OOOXX.X..'), 'O'), 'completed');
  assert.equal(outcome('friend', board('XOXXOOOXX'), 'X'), 'completed');
});

const saved = {
  mode: 'robot',
  turn: 'O',
  cells: ['X', null, null, null, 'O', null, null, null, 'X'],
  score: { X: 2, O: 1, tie: 0 },
};

test('a save comes back as it was written', () => {
  assert.deepEqual(readSave(saved), saved);
});

test('what comes back is a copy: changing it leaves the save alone', () => {
  const read = readSave(saved);
  read.cells[1] = 'O';
  read.score.X = 99;
  assert.equal(saved.cells[1], null);
  assert.equal(saved.score.X, 2);
});

test('anything else a save may carry is dropped', () => {
  assert.deepEqual(readSave({ ...saved, extra: 'from a later version' }), saved);
});

test('no save, or something that is not a game of this, is no save', () => {
  for (const data of [
    null,
    undefined,
    'a string',
    7,
    [],
    {},
    { wins: 3 },
    { ...saved, mode: 'chess' },
    { ...saved, turn: 'Z' },
    { ...saved, cells: ['X'] },
    { ...saved, cells: [...saved.cells.slice(0, 8), 'Q'] },
    { ...saved, cells: 'XOXOXOXOX' },
    { ...saved, score: { X: 1, O: 1 } },
    { ...saved, score: { X: -1, O: 0, tie: 0 } },
    { ...saved, score: { X: 1.5, O: 0, tie: 0 } },
    { ...saved, score: null },
  ]) {
    assert.equal(readSave(data), null, JSON.stringify(data));
  }
});
