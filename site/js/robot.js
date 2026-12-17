// Takes a win and blocks one, but never plans ahead, so a kid can beat it.
export class Robot {
  constructor(mark, opponent, random = Math.random) {
    this.mark = mark;
    this.opponent = opponent;
    this.random = random;
  }

  choose(board) {
    return this.#finishes(board, this.mark)
      ?? this.#finishes(board, this.opponent)
      ?? board.open[Math.floor(this.random() * board.open.length)];
  }

  #finishes(board, mark) {
    return board.open.find((index) => board.with(index, mark).winningLine);
  }
}
