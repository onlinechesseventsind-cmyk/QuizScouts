/**
 * Tug of War: Mathematics — shared game data.
 * Everything in this folder is owned by the game; shared pages only read
 * the exported config from `gameConfig.js`.
 */

export const TUG_GAME_ID = 'tug-of-war-mathematics';

export const GAME_MODES = [
  {
    id: 'two-teams',
    name: 'Two Teams',
    description: 'Blue Team and Red Team play side by side.',
    blueDefault: 'Blue Team',
    redDefault: 'Red Team',
    emoji: '👥',
  },
  {
    id: 'two-players',
    name: 'Two Players',
    description: 'Two players take a side each and play together.',
    blueDefault: 'Player 1',
    redDefault: 'Player 2',
    emoji: '🙋',
  },
  {
    id: 'single-player',
    name: 'Single Player',
    description: 'Play on your own and out-pull the friendly Rope Monster.',
    blueDefault: 'Player',
    redDefault: 'Rope Monster',
    emoji: '🧑',
  },
];

export const DIFFICULTIES = [
  {
    id: 'easy',
    name: 'Easy',
    emoji: '🌱',
    classRange: 'Class 1 – 2',
    description: 'Addition and subtraction up to 10, tables 1–5 and simple division.',
    timerSeconds: 30,
    accent: '#3f9e52',
    tint: '#e8f8ea',
  },
  {
    id: 'medium',
    name: 'Medium',
    emoji: '🌿',
    classRange: 'Class 2 – 3',
    description: 'Addition and subtraction up to 50, tables 1–10 and simple division.',
    timerSeconds: 20,
    accent: '#c17b12',
    tint: '#fff4cf',
  },
  {
    id: 'hard',
    name: 'Hard',
    emoji: '🌳',
    classRange: 'Class 4 – 5',
    description: 'Addition and subtraction up to 100, tables up to 12 and larger division.',
    timerSeconds: 15,
    accent: '#c25a25',
    tint: '#fff0e3',
  },
  {
    id: 'expert',
    name: 'Expert',
    emoji: '🚀',
    classRange: 'Class 5 – 6',
    description: 'Multi-step calculations, larger numbers and mixed operations.',
    timerSeconds: 10,
    accent: '#6b4fb3',
    tint: '#f1e9fb',
  },
];

export const CATEGORIES = [
  { id: 'addition', name: 'Addition', emoji: '➕', accent: '#2f7fc1', tint: '#e8f4fd' },
  { id: 'subtraction', name: 'Subtraction', emoji: '➖', accent: '#3f9e52', tint: '#e8f8ea' },
  { id: 'multiplication', name: 'Multiplication', emoji: '✖️', accent: '#c17b12', tint: '#fff4cf' },
  { id: 'division', name: 'Division', emoji: '➗', accent: '#c25a25', tint: '#fff0e3' },
  { id: 'mixed', name: 'Mixed Mathematics', emoji: '🎲', accent: '#6b4fb3', tint: '#f1e9fb' },
];

export const ROUND_OPTIONS = [
  { id: 'rounds-5', label: '5 Questions', value: 5 },
  { id: 'rounds-10', label: '10 Questions', value: 10 },
  { id: 'rounds-15', label: '15 Questions', value: 15 },
  { id: 'rounds-unlimited', label: 'Unlimited', value: 0 },
];

export const DEFAULT_SETTINGS = {
  modeId: 'two-teams',
  blueName: 'Blue Team',
  redName: 'Red Team',
  difficulty: 'easy',
  category: 'mixed',
  rounds: 5,
  timerOn: true,
};

export const DIFFICULTY_IDS = DIFFICULTIES.map((item) => item.id);
export const CATEGORY_IDS = CATEGORIES.map((item) => item.id);
export const MODE_IDS = GAME_MODES.map((item) => item.id);

export function getDifficulty(id) {
  return DIFFICULTIES.find((item) => item.id === id) ?? DIFFICULTIES[0];
}

export function getCategory(id) {
  return CATEGORIES.find((item) => item.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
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
