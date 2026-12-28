import { Game } from './game.js';
import { readSave } from './progress.js';
import { LEVELS } from './robot.js';
import { chosenByGrownUp, keepLevel, level, LEVEL_NAMES, levelFor } from './settings.js';
import { VERSION } from './version.js';

// The arcade's script. Outside the arcade it isn't there, and the game plays on without it:
// no menu, nobody playing, nothing recorded.
const { jamma } = await import('/jamma.js').catch(() => ({}));

const main = document.querySelector('main');
const find = (selector) => main.querySelector(selector);
const show = (screen) => {
  main.dataset.screen = screen;
};

// What a grown-up has set for this game in the arcade: how well the robot plays. It is
// asked for again as each board begins, and never waited for: the robot's next move goes
// by the newest that is known.
let grownUps = {};
function askTheGrownUps() {
  jamma?.settings?.().then((set) => {
    grownUps = set ?? {};
  });
}

// One board is one run: it starts with the first move, and ends when the board does.
let run;
const game = new Game(
  main,
  {
    began: () => {
      askTheGrownUps();
      run = jamma?.start({ version: VERSION });
    },
    moved: (state) => jamma?.save(state),
    ended: (outcome, moves) => {
      run?.finish({ outcome, stats: { moves } });
      run = undefined;
    },
  },
  () => levelFor(grownUps),
);

// The main menu: who is playing?
async function whoIsPlaying() {
  game.pause();
  run = undefined;
  drawOnTheirSide(null);
  show('menu');

  const players = await jamma.players();
  find('.players').replaceChildren(
    ...players.map((player) => {
      const button = document.createElement('button');
      button.type = 'button';
      const drawn = jamma.avatar?.(player);
      if (drawn) button.append(drawn);
      button.append(player.nickname);
      button.addEventListener('click', () => startOrContinue(player));
      return button;
    }),
  );
  // An arcade with no players yet can still be played. The lobby asks whose game it was.
  find('.nobody').hidden = players.length > 0;
  find('.just-play').hidden = players.length > 0;
}

// Whoever picked themselves plays X, so the arcade's picture of them stands on X's side of
// the score. With nobody picked, the side shows only its mark.
function drawOnTheirSide(player) {
  const side = find('.x .face');
  side.querySelector('.jamma-avatar')?.remove();
  const drawn = player ? jamma.avatar?.(player) : undefined;
  if (drawn) side.prepend(drawn);
}

// Then "start new", and "continue" when they have a save.
async function startOrContinue(player) {
  if (player) await jamma.pick(player.id);
  game.seat(player?.nickname);
  drawOnTheirSide(player);
  const saved = readSave(await jamma.load());

  find('.who').textContent = player ? `Playing as ${player.nickname}` : '';
  find('.continue').hidden = !saved;
  find('.continue').onclick = () => {
    game.resume(saved);
    show('game');
  };
  show('start');
}

// Settings: how well the robot plays, and how to play. The robot waits while they are
// open, and makes its next move on the level they were closed on.
const settings = document.querySelector('.settings');
settings.querySelector('.level').append(
  ...LEVELS.map((each) => {
    const choice = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'level';
    radio.value = each;
    radio.checked = each === level();
    radio.addEventListener('change', () => keepLevel(each));
    choice.append(radio, LEVEL_NAMES[each]);
    return choice;
  }),
);
find('.gear').addEventListener('click', () => {
  game.pause();
  // A kid who picks Easy and sees no change should know why.
  const chosen = chosenByGrownUp(grownUps);
  const note = settings.querySelector('.set-for-all');
  note.hidden = !chosen;
  note.textContent = chosen ? `A grown-up chose ${LEVEL_NAMES[chosen]} for everyone.` : '';
  settings.querySelector('.level').disabled = Boolean(chosen);
  settings.showModal();
});
settings.querySelector('.done').addEventListener('click', () => settings.close());
settings.addEventListener('close', () => {
  if (main.dataset.screen === 'game') game.carryOn();
});

if (jamma) {
  askTheGrownUps();
  settings.querySelector('.grown-ups').hidden = false;
  find('.new').addEventListener('click', () => {
    game.choose('robot');
    show('game');
  });
  find('.just-play').addEventListener('click', () => startOrContinue(null));
  find('.stop').hidden = false;
  find('.stop').addEventListener('click', () => {
    jamma.stop();
    whoIsPlaying();
  });
  jamma.onIdle(whoIsPlaying);
  whoIsPlaying();
} else {
  game.choose('robot');
  show('game');
}
