/**
 * Difficulty levels for Hanuman's Word Jump.
 * Class ranges are only suggestions — every unlocked level is open to everyone.
 */
export const LEVELS = [
  {
    id: 1,
    name: 'Little Beginner',
    difficulty: 'Easy',
    dots: 1,
    classRange: 'Nursery – KG',
    tagline: 'Tiny words, big smiles',
    description: 'Two and three letter words with big stones and gentle hints.',
    wordsPerRound: 4,
    extraLetters: 1,
    maxHints: 3,
    autoHighlight: true,
    timerSeconds: null,
    accent: '#3f9e52',
    tint: '#e8f8ea',
  },
  {
    id: 2,
    name: 'Word Explorer',
    difficulty: 'Easy going',
    dots: 2,
    classRange: 'Class 1',
    tagline: 'A little more to explore',
    description: 'Three and four letter words with a few extra stones to spot.',
    wordsPerRound: 5,
    extraLetters: 2,
    maxHints: 2,
    autoHighlight: true,
    timerSeconds: null,
    accent: '#1f8ac4',
    tint: '#e8f6fe',
  },
  {
    id: 3,
    name: 'Smart Speller',
    difficulty: 'Medium',
    dots: 3,
    classRange: 'Class 2 – 3',
    tagline: 'Think, spell, jump',
    description: 'Longer words, more stones and fewer hints along the way.',
    wordsPerRound: 5,
    extraLetters: 2,
    maxHints: 2,
    autoHighlight: false,
    timerSeconds: null,
    accent: '#b98613',
    tint: '#fff6dd',
  },
  {
    id: 4,
    name: 'Word Champion',
    difficulty: 'Tricky',
    dots: 4,
    classRange: 'Class 4 – 5',
    tagline: 'Champion-level spelling',
    description: 'Six to eight letter words and a friendly timer you can switch on.',
    wordsPerRound: 5,
    extraLetters: 3,
    maxHints: 1,
    autoHighlight: false,
    timerSeconds: 45,
    accent: '#d9661f',
    tint: '#fff0e3',
  },
  {
    id: 5,
    name: 'Word Master',
    difficulty: 'Expert',
    dots: 5,
    classRange: 'Class 6',
    tagline: 'Master every word',
    description: 'Seven to ten letter words, clever stones and bonus rewards.',
    wordsPerRound: 5,
    extraLetters: 4,
    maxHints: 1,
    autoHighlight: false,
    timerSeconds: 40,
    accent: '#3d6fb4',
    tint: '#eaf0fb',
  },
];

export const MAX_LEVEL = LEVELS.length;
/** Enough room for the longest Level 5 word (10 letters) plus its 4 extra stones. */
export const MAX_STONES = 14;

export function getLevel(levelId) {
  return LEVELS.find((level) => level.id === Number(levelId)) ?? LEVELS[0];
}

export function maxStarsForLevel(level) {
  return level.wordsPerRound * 3;
}

export function isLevelUnlocked(levelId, progress) {
  if (!progress) return Number(levelId) === 1;
  return Number(levelId) <= progress.unlockedLevels;
}
