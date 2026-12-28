// How well the robot plays: what a player has set on this device, and what a grown-up has
// set in the arcade, for everyone or for that player.
//
// A player's choice is kept in the browser, not in the arcade: it belongs to the computer
// a kid is sitting at, and the youngest and the oldest may share one. A grown-up's is one
// of the arcade's settings for this game, and where they have chosen a level it is the
// level, whatever the player set.

import { LEVELS } from './robot.js';

export const LEVEL_NAMES = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };

const KEPT_AS = 'tic-tac-toe:robot';
const USUAL = 'normal';

const known = (level) => LEVELS.includes(level);

/** The level chosen on this device, or the usual one. */
export function level(kept = globalThis.localStorage) {
  try {
    const chosen = kept.getItem(KEPT_AS);
    return known(chosen) ? chosen : USUAL;
  } catch {
    return USUAL;
  }
}

export function keepLevel(chosen, kept = globalThis.localStorage) {
  if (!known(chosen)) return;
  try {
    kept.setItem(KEPT_AS, chosen);
  } catch {
    // A browser that keeps nothing plays on the usual level next time.
  }
}

/** The arcade's setting for the robot, and what it says when the level is left to the player. */
export const SETTING = 'robot';
export const UP_TO_THE_PLAYER = "player's choice";

/** The level a grown-up chose, or nothing if they left it to the player. */
export const chosenByGrownUp = (grownUps) =>
  known(grownUps?.[SETTING]) ? grownUps[SETTING] : undefined;

/** The level the robot plays on: the grown-up's if they chose one, or else the player's. */
export const levelFor = (grownUps, kept = globalThis.localStorage) =>
  chosenByGrownUp(grownUps) ?? level(kept);
