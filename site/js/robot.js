// How well the robot plays. On normal it takes a win and blocks one, but never plans
// ahead, so a kid can beat it. On easy it plays anywhere. On hard it looks to the end of
// the game, and can be tied but not beaten.
export const LEVELS = ['easy', 'normal', 'hard'];

export class Robot {
  constructor(mark, opponent, random = Math.random) {
    this.mark = mark;
    this.opponent = opponent;
    this.random = random;
  }

  choose(board, level = 'normal') {
    if (level === 'easy') return this.#any(board.open);
    if (level === 'hard') return this.#best(board);
    return this.#finishes(board, this.mark)
      ?? this.#finishes(board, this.opponent)
      ?? this.#any(board.open);
  }

  #any(cells) {
    return cells[Math.floor(this.random() * cells.length)];
  }

  #finishes(board, mark) {
    return board.open.find((index) => board.with(index, mark).winningLine);
  }

  // Of the moves that end best, any one, so it doesn't play the same game every time.
  #best(board) {
    const moves = board.open.map((index) => ({
      index,
      worth: -this.#worth(board.with(index, this.mark), this.opponent, this.mark),
    }));
    const most = Math.max(...moves.map((move) => move.worth));
    return this.#any(moves.filter((move) => move.worth === most).map((move) => move.index));
  }

  // What a board is worth to whoever moves next, if both play as well as can be played
  // from here: above nothing for a win, below it for a loss, and more for a sooner one.
  #worth(board, next, other) {
    if (board.winningLine) return -(board.open.length + 1);
    if (board.open.length === 0) return 0;
    return Math.max(
      ...board.open.map((index) => -this.#worth(board.with(index, next), other, next)),
    );
  }
}
