import { shuffle } from '../../utils/gameHelpers';
import { getPuzzlePool, PUZZLES } from './puzzles';

/**
 * Emoji Word Mix — pure gameplay rules.
 * Kept separate from React so every rule (options, deck order, round scoring
 * and match winner) is easy to read, reason about and test.
 */

function hashString(value) {
  let hash = 2166136261;
  const text = String(value);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates shuffle with a repeatable seed (same input → same order). */
export function stableShuffle(list, seedText) {
  const items = [...list];
  const random = seededRandom(hashString(seedText));
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

function normalParts(puzzle) {
  return puzzle.parts.map((part) => part.toLowerCase());
}

/**
 * Pick three plausible wrong words for a puzzle.
 * Distractors come from the same puzzle pool: first words that share a word
 * part (e.g. Fireman / Firefly, Rainbow / Raincoat), then words of a similar
 * length so every choice feels fair and readable.
 */
export function buildDistractors(puzzle, pool = PUZZLES) {
  const targetParts = normalParts(puzzle);
  const others = pool.filter((item) => item.id !== puzzle.id);
  const sharesPart = others.filter((item) =>
    normalParts(item).some((part) => targetParts.includes(part))
  );
  const rest = others
    .filter((item) => !sharesPart.includes(item))
    .sort((a, b) => {
      const lengthGap =
        Math.abs(a.answer.length - puzzle.answer.length) -
        Math.abs(b.answer.length - puzzle.answer.length);
      if (lengthGap !== 0) return lengthGap;
      return a.id.localeCompare(b.id);
    });

  const chosen = [];
  const pushUnique = (item) => {
    if (chosen.length < 3 && !chosen.includes(item.answer)) chosen.push(item.answer);
  };

  stableShuffle(sharesPart, `${puzzle.id}:share`).forEach(pushUnique);
  rest.forEach(pushUnique);

  // The bank is always much larger than three distractors, but stay defensive.
  PUZZLES.forEach((item) => {
    if (item.id !== puzzle.id) pushUnique(item);
  });

  return chosen.slice(0, 3);
}

/** Four word choices: the correct answer plus three distractors (unsorted). */
export function buildWordOptions(puzzle, pool = PUZZLES) {
  return [puzzle.answer, ...buildDistractors(puzzle, pool)];
}

/**
 * Build one match deck. Puzzles are picked without repeats; Mixed alternates
 * Medium and Hard puzzles so every match feels varied.
 */
export function createMatchDeck(difficultyId, rounds = 5) {
  const pool = getPuzzlePool(difficultyId);
  let ordered;

  if (difficultyId === 'mixed') {
    const medium = shuffle(pool.filter((puzzle) => puzzle.difficulty === 'medium'));
    const hard = shuffle(pool.filter((puzzle) => puzzle.difficulty === 'hard'));
    ordered = [];
    for (let index = 0; index < Math.max(medium.length, hard.length); index += 1) {
      if (medium[index]) ordered.push(medium[index]);
      if (hard[index]) ordered.push(hard[index]);
    }
  } else {
    ordered = shuffle(pool);
  }

  const requested = Number(rounds);
  const count = Math.max(1, Math.min(Number.isFinite(requested) ? requested : 5, ordered.length));

  return ordered.slice(0, count).map((puzzle, index) => {
    const options = buildWordOptions(puzzle, pool);
    const blueOptions = stableShuffle(options, `${puzzle.id}:blue:${index}`);
    let redOptions = stableShuffle(options, `${puzzle.id}:red:${index}`);
    // Keep the two panels from showing the exact same order side by side.
    if (options.length > 1 && redOptions.every((word, optionIndex) => word === blueOptions[optionIndex])) {
      redOptions = [...redOptions];
      [redOptions[0], redOptions[1]] = [redOptions[1], redOptions[0]];
    }
    return { ...puzzle, options, blueOptions, redOptions };
  });
}

/** Match winner from the final scores: 'blue', 'red' or a friendly 'draw'. */
export function decideWinner(blueScore, redScore) {
  if (blueScore > redScore) return 'blue';
  if (redScore > blueScore) return 'red';
  return 'draw';
}

/** Round winner from the resolved correctness flags. */
export function decideRoundWinner(blueCorrect, redCorrect) {
  if (blueCorrect && !redCorrect) return 'blue';
  if (redCorrect && !blueCorrect) return 'red';
  return 'draw';
}

/** In solo play, mixing at least 70% of the puzzles correctly counts as a win. */
export const SOLO_WIN_RATIO = 0.7;

export function isSoloWin(totalCorrect, roundsPlayed) {
  const total = Number(roundsPlayed) || 0;
  if (total <= 0) return false;
  return (Number(totalCorrect) || 0) / total >= SOLO_WIN_RATIO;
}

/** Friendly status text for one side after a round resolves. */
export function teamRoundStatus({ submitted, correct, timedOut, someoneCorrect }) {
  if (correct) return 'picked the right word ✓';
  if (submitted) return 'picked a wrong word ✗';
  if (timedOut) return 'ran out of time';
  return someoneCorrect ? 'did not answer first' : 'did not answer';
}
