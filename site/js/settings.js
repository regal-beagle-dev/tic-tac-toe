// How well the robot plays, as a player has set it on this device.
//
// It is kept in the browser, not in the arcade: it belongs to the computer a kid is
// sitting at, and the youngest and the oldest may share one.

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
