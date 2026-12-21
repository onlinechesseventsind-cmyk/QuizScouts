/**
 * Emoji Word Mix — shared game data.
 * Everything in this folder is owned by the game; shared pages only read the
 * exported config from `gameConfig.js`.
 */

export const MIX_GAME_ID = 'emoji-word-mix';

export const GAME_MODES = [
  {
    id: 'two-teams',
    name: 'Two Teams',
    shortName: '2 teams',
    description: 'Blue Team and Red Team huddle around one screen and play together.',
    blueDefault: 'Blue Team',
    redDefault: 'Red Team',
    blueEmoji: '🐬',
    redEmoji: '🦊',
  },
  {
    id: 'two-players',
    name: 'Two Players',
    shortName: '2 players',
    description: 'Two players take a side each for a friendly head-to-head word race.',
    blueDefault: 'Player 1',
    redDefault: 'Player 2',
    blueEmoji: '🐬',
    redEmoji: '🦊',
  },
  {
    id: 'single-player',
    name: 'Single Player',
    shortName: '1 player',
    description: 'One player mixes clues solo and chases their own best score.',
    blueDefault: 'Solo Mixer',
    redDefault: 'Solo Mixer',
    blueEmoji: '🙋',
    redEmoji: '🙋',
    emoji: '🙋',
  },
];

export const DIFFICULTIES = [
  {
    id: 'medium',
    name: 'Medium',
    emoji: '🌈',
    puzzleCount: 25,
    classRange: 'Class 1 – 3',
    description: 'Everyday compound words like Sunflower, Rainbow and Cupcake.',
    timerSeconds: 25,
    accent: '#7c5cff',
    tint: '#f1ecff',
  },
  {
    id: 'hard',
    name: 'Hard',
    emoji: '🚀',
    puzzleCount: 25,
    classRange: 'Class 3 – 5',
    description: 'Longer, trickier words like Thunderstorm, Skyscraper and Strawberry.',
    timerSeconds: 20,
    accent: '#0d8f88',
    tint: '#e0f8f5',
  },
  {
    id: 'mixed',
    name: 'Mixed',
    emoji: '🎲',
    puzzleCount: 50,
    classRange: 'Class 1 – 5',
    description: 'A surprise mix of all 50 Medium and Hard puzzles.',
    timerSeconds: 22,
    accent: '#d9661f',
    tint: '#fff0e3',
  },
];

export const ROUND_OPTIONS = [
  { id: 'rounds-5', label: '5 Puzzles', shortLabel: '5', value: 5 },
  { id: 'rounds-8', label: '8 Puzzles', shortLabel: '8', value: 8 },
  { id: 'rounds-10', label: '10 Puzzles', shortLabel: '10', value: 10 },
  { id: 'rounds-12', label: '12 Puzzles', shortLabel: '12', value: 12 },
];

export const DEFAULT_SETTINGS = {
  modeId: 'two-teams',
  blueName: 'Blue Team',
  redName: 'Red Team',
  difficulty: 'medium',
  rounds: 5,
  timerOn: true,
};

export const DIFFICULTY_IDS = DIFFICULTIES.map((item) => item.id);
export const MODE_IDS = GAME_MODES.map((item) => item.id);
export const ROUND_VALUES = ROUND_OPTIONS.map((item) => item.value);

export function getDifficulty(id) {
  return DIFFICULTIES.find((item) => item.id === id) ?? DIFFICULTIES[0];
}

export function getGameMode(id) {
  return GAME_MODES.find((item) => item.id === id) ?? GAME_MODES[0];
}

export function getRoundOption(value) {
  return ROUND_OPTIONS.find((item) => item.value === Number(value)) ?? ROUND_OPTIONS[0];
}

export function defaultNamesForMode(modeId) {
  const mode = getGameMode(modeId);
  return { blueName: mode.blueDefault, redName: mode.redDefault };
}

export function isSoloMode(modeId) {
  return modeId === 'single-player';
}
