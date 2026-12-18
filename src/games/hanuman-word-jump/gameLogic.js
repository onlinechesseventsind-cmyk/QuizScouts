import { clamp, sample, shuffle } from '../../utils/gameHelpers.js';
import { MAX_STONES } from '../../data/levels.js';
import { getWordPool } from './wordData.js';

/**
 * Pure game logic for Hanuman's Word Jump.
 * Nothing in this file imports React, so the rules stay easy to test and reuse.
 */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const EASY_ALPHABET = 'ABCDEFGHIJKLMNOPRSTUVWY';

export const ENCOURAGEMENTS = [
  'Great jump!',
  'You got it!',
  'Keep going!',
  'Super spelling!',
  'Nice one!',
  'Hop, hop, hooray!',
];

export const SPLASH_MESSAGES = [
  'Oops! Try again — you can do it!',
  'Splash! Not that one. Have another go!',
  'Almost! Tap the next letter in the word.',
  'A little splash! Try a different stone.',
];

/** Pick a fresh set of words for one round. `exclude` avoids repeats on replay. */
export function pickRoundWords(level, exclude = []) {
  const pool = getWordPool(level.id);
  const fresh = pool.filter((entry) => !exclude.includes(entry.word));
  const source = fresh.length >= level.wordsPerRound ? fresh : pool;
  return sample(source, level.wordsPerRound);
}

/** Letters used as wrong stones — never letters that appear in the target word. */
export function makeDistractors(word, count, levelId) {
  const used = new Set(word.toUpperCase().split(''));
  const source = levelId <= 2 ? EASY_ALPHABET : ALPHABET;
  const candidates = source.split('').filter((letter) => !used.has(letter));
  return sample(candidates, count);
}

/**
 * Build the floating stones for one word.
 * Every letter of the word becomes a stone (including repeats), plus a few
 * distractor stones. Stones are shuffled so the answer is never in plain order.
 */
export function buildWordRound(entry, level) {
  const word = entry.word.toUpperCase();
  const letters = word.split('');
  const extra = clamp(level.extraLetters, 0, MAX_STONES - letters.length);
  const distractors = makeDistractors(word, extra, level.id);

  const targetStones = letters.map((letter, index) => ({
    id: `w${index}-${letter}`,
    letter,
    isTarget: true,
  }));
  const extraStones = distractors.map((letter, index) => ({
    id: `d${index}-${letter}`,
    letter,
    isTarget: false,
  }));

  return {
    entry,
    word,
    letters,
    stones: shuffle([...targetStones, ...extraStones]),
  };
}

/**
 * Friendly, level-aware hint text.
 * 1st hint nudges the next letter, 2nd gives a meaning clue and the last
 * (only for younger levels) simply says the word.
 */
export function getHint({ entry, word, progress, hintNumber, level }) {
  const expected = word[progress] ?? word[word.length - 1];

  if (hintNumber <= 1) {
    return {
      text:
        progress === 0
          ? `The word starts with the letter “${expected}”. Look for it on a stone!`
          : `The next letter is “${expected}”. Find it on a stone!`,
      revealLetter: expected,
    };
  }

  if (hintNumber === 2 || level.maxHints < 3) {
    return {
      text: `Clue: ${entry.hint}`,
      revealLetter: level.maxHints >= 3 ? expected : null,
    };
  }

  return {
    text: `The word is “${word}”. It has ${word.length} letters. You can do it!`,
    revealLetter: null,
  };
}

/** Short, positive label for the 0–3 stars earned on a single word. */
export function starLabel(stars) {
  if (stars >= 3) return 'Perfect spelling!';
  if (stars === 2) return 'Great spelling!';
  return 'Word spelled!';
}
