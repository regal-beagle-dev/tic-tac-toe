import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board } from '../site/js/board.js';

const board = (cells) => new Board([...cells].map((mark) => (mark === '.' ? null : mark)));

test('finds a row, a column and a diagonal', () => {
  assert.deepEqual(board('XXXOO....').winningLine, [0, 1, 2]);
  assert.deepEqual(board('OX.OX.O..').winningLine, [0, 3, 6]);
  assert.deepEqual(board('XO.OX...X').winningLine, [0, 4, 8]);
});

test('a full board without a line is a tie', () => {
  const tie = board('XOXXOOOXX');
  assert.equal(tie.winningLine, null);
  assert.equal(tie.isOver, true);
});

test('a new board is open and not over', () => {
  assert.equal(new Board().open.length, 9);
  assert.equal(new Board().isOver, false);
});

test('playing a cell leaves the old board alone', () => {
  const before = new Board();
  assert.equal(before.with(4, 'X').cells[4], 'X');
  assert.equal(before.cells[4], null);
});
