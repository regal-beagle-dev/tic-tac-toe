// What the arcade is told about a game, and what is read back from a save.

const MARKS = ['X', 'O'];
const MODES = ['robot', 'friend'];

// How a finished board ended for whoever picked themselves, who always plays X.
// Against the robot that is won, lost or tied. With a friend on the same computer only one
// of the two picked themselves, so it counts as played, not as a win or a loss.
export function outcome(mode, board, lastToMove) {
  if (mode !== 'robot') return 'completed';
  if (!board.winningLine) return 'tied';
  return lastToMove === 'X' ? 'won' : 'lost';
}

// A save as this version writes it, or null for anything else: no save, one from a
// version that kept something different, or one that couldn't be a real game.
export function readSave(data) {
  const count = (value) => Number.isInteger(value) && value >= 0;
  const valid =
    data !== null &&
    typeof data === 'object' &&
    MODES.includes(data.mode) &&
    MARKS.includes(data.turn) &&
    Array.isArray(data.cells) &&
    data.cells.length === 9 &&
    data.cells.every((mark) => mark === null || MARKS.includes(mark)) &&
    ['X', 'O', 'tie'].every((name) => count(data.score?.[name]));
  if (!valid) return null;

  const { mode, turn, cells, score } = data;
  return { mode, turn, cells: [...cells], score: { X: score.X, O: score.O, tie: score.tie } };
}
