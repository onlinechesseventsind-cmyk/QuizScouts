/**
 * Tug of War: Mathematics — pure gameplay rules.
 * Kept separate from React so every rule is easy to read, reason about and test.
 */

export const ROPE_START = 50;
export const ROPE_STEP = 10;
export const ROPE_BLUE_GOAL = 0;
export const ROPE_RED_GOAL = 100;

export function clampRope(position) {
  const value = Number(position);
  if (!Number.isFinite(value)) return ROPE_START;
  return Math.min(ROPE_RED_GOAL, Math.max(ROPE_BLUE_GOAL, value));
}

/**
 * Blue pulls the rope towards 0% (left), Red pulls it towards 100% (right).
 * In play the first correct answer resolves a round at once, so only one team
 * pulls at a time. If both flags are true (equal pull) or neither is correct,
 * nobody pulls — the rope stays exactly where it is.
 */
export function nextRopePosition(current, blueCorrect, redCorrect) {
  const start = clampRope(current);
  if (blueCorrect && !redCorrect) return clampRope(start - ROPE_STEP);
  if (redCorrect && !blueCorrect) return clampRope(start + ROPE_STEP);
  return start;
}

/** Which way the rope moved (used for panels, announcements and sounds). */
export function ropeDirection(before, after) {
  if (after < before) return 'blue';
  if (after > before) return 'red';
  return null;
}

/**
 * Decide whether the match is over after a completed round.
 * `totalRounds` of 0 means Unlimited, so only a rope boundary can finish it.
 * Returns null while the match should continue.
 */
export function decideOutcome({ ropePosition, blueScore, redScore, roundNumber, totalRounds }) {
  if (ropePosition <= ROPE_BLUE_GOAL) {
    return { winner: 'blue', winBy: 'rope' };
  }
  if (ropePosition >= ROPE_RED_GOAL) {
    return { winner: 'red', winBy: 'rope' };
  }
  const limited = Number(totalRounds) > 0;
  if (limited && roundNumber >= totalRounds) {
    if (blueScore > redScore) return { winner: 'blue', winBy: 'rounds' };
    if (redScore > blueScore) return { winner: 'red', winBy: 'rounds' };
    return { winner: 'draw', winBy: 'draw' };
  }
  return null;
}

/** Round label helper: 0 rounds = Unlimited. */
export function roundLimitLabel(rounds) {
  return Number(rounds) > 0 ? `${rounds} Questions` : 'Unlimited';
}
