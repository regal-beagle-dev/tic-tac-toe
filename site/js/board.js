const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export class Board {
  constructor(cells = Array(9).fill(null)) {
    this.cells = cells;
  }

  with(index, mark) {
    return new Board(this.cells.with(index, mark));
  }

  get open() {
    return this.cells.flatMap((mark, index) => (mark ? [] : [index]));
  }

  get winningLine() {
    return LINES.find(([a, b, c]) =>
      this.cells[a] && this.cells[a] === this.cells[b] && this.cells[a] === this.cells[c]) ?? null;
  }

  get isOver() {
    return this.winningLine !== null || this.open.length === 0;
  }
}
