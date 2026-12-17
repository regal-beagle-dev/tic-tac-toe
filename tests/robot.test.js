import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board } from '../site/js/board.js';
import { Robot } from '../site/js/robot.js';

const board = (cells) => new Board([...cells].map((mark) => (mark === '.' ? null : mark)));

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
