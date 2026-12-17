import { Board } from './board.js';
import { Robot } from './robot.js';

const SHAPES = {
  X: ['M15 15 85 85', 'M85 15 15 85'],
  O: ['M50 10a40 40 0 1 1 0 80a40 40 0 1 1 0-80'],
};
const NAMES = {
  robot: { X: 'You', O: 'Robot' },
  friend: { X: 'X', O: 'O' },
};
const STEPS = {
  arrowup: -3, w: -3, arrowdown: 3, s: 3,
  arrowleft: -1, a: -1, arrowright: 1, d: 1,
};
const ROBOT_PAUSE = 600;

export class Game {
  #robot = new Robot('O', 'X');
  #mode = 'robot';
  #score;
  #board;
  #turn;
  #timer;

  constructor(root) {
    this.root = root;
    this.grid = root.querySelector('.board');
    this.status = root.querySelector('.status');
    this.again = root.querySelector('.again');
    this.modes = [...root.querySelectorAll('[data-mode]')];
    this.cells = Array.from({ length: 9 }, (_, index) => this.#makeCell(index));
    this.grid.append(...this.cells);

    this.again.addEventListener('click', () => this.deal());
    this.modes.forEach((button) =>
      button.addEventListener('click', () => this.choose(button.dataset.mode)));
    document.addEventListener('keydown', (event) => this.#steer(event));
  }

  choose(mode) {
    this.#mode = mode;
    this.#score = { X: 0, O: 0, tie: 0 };
    this.modes.forEach((button) =>
      button.setAttribute('aria-pressed', button.dataset.mode === mode));
    for (const mark of ['X', 'O']) {
      this.root.querySelector(`[data-name="${mark}"]`).textContent = NAMES[mode][mark];
    }
    this.deal();
  }

  deal() {
    clearTimeout(this.#timer);
    this.#board = new Board();
    this.#turn = 'X';
    this.#draw();
  }

  get #robotIsNext() {
    return this.#mode === 'robot' && this.#turn === 'O';
  }

  #play(index) {
    if (this.#board.isOver || this.#board.cells[index]) return;
    this.#board = this.#board.with(index, this.#turn);

    if (this.#board.isOver) {
      this.#score[this.#board.winningLine ? this.#turn : 'tie'] += 1;
    } else {
      this.#turn = this.#turn === 'X' ? 'O' : 'X';
      if (this.#robotIsNext) {
        this.#timer = setTimeout(() => this.#play(this.#robot.choose(this.#board)), ROBOT_PAUSE);
      }
    }
    this.#draw();
  }

  #steer(event) {
    const step = STEPS[event.key.toLowerCase()];
    if (!step || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    const from = this.cells.indexOf(document.activeElement);
    if (from < 0) return this.cells[4].focus();
    const leavesRow = Math.abs(step) === 1 && Math.floor(from / 3) !== Math.floor((from + step) / 3);
    if (!leavesRow) this.cells[from + step]?.focus();
  }

  #makeCell(index) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell';
    cell.addEventListener('click', () => {
      if (!this.#robotIsNext) this.#play(index);
    });
    return cell;
  }

  #draw() {
    const line = this.#board.winningLine;
    const over = this.#board.isOver;

    this.cells.forEach((cell, index) => {
      const mark = this.#board.cells[index];
      if (cell.dataset.mark !== (mark ?? '')) {
        cell.dataset.mark = mark ?? '';
        cell.innerHTML = mark ? this.#shape(mark) : '';
      }
      cell.classList.toggle('win', line?.includes(index) ?? false);
      cell.setAttribute('aria-disabled', Boolean(mark) || over);
      cell.setAttribute('aria-label',
        `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${mark ?? 'empty'}`);
    });

    this.grid.classList.toggle('won', line !== null);
    this.again.hidden = !over;
    this.status.textContent = this.#message(line, over);
    for (const [name, points] of Object.entries(this.#score)) {
      this.root.querySelector(`[data-score="${name}"]`).textContent = points;
    }
  }

  #shape(mark) {
    const paths = SHAPES[mark].map((d) => `<path pathLength="1" d="${d}"/>`).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${paths}</svg>`;
  }

  #message(line, over) {
    if (this.#mode === 'robot') {
      if (line) return this.#turn === 'X' ? 'You win!' : 'The robot wins!';
      if (!over) return this.#turn === 'X' ? 'Your turn' : 'The robot is thinking';
    }
    if (line) return `${this.#turn} wins!`;
    return over ? "It's a tie!" : `${this.#turn}'s turn`;
  }
}
