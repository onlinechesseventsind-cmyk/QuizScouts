/**
 * Fruit Catcher Math — fruits, game modes and the five fruit-garden levels.
 * Pure data only, so every screen (and the challenge builder) can share it.
 */

export const FRUITS = {
  apple: { key: 'apple', emoji: '🍎', name: 'apple', plural: 'Apples', lower: 'apples', color: '#e8504a' },
  banana: { key: 'banana', emoji: '🍌', name: 'banana', plural: 'Bananas', lower: 'bananas', color: '#e8b21e' },
  orange: { key: 'orange', emoji: '🍊', name: 'orange', plural: 'Oranges', lower: 'oranges', color: '#f08a3c' },
  grape: { key: 'grape', emoji: '🍇', name: 'grape', plural: 'Grapes', lower: 'grapes', color: '#8e5bd0' },
  strawberry: {
    key: 'strawberry',
    emoji: '🍓',
    name: 'strawberry',
    plural: 'Strawberries',
    lower: 'strawberries',
    color: '#e8506a',
  },
  pear: { key: 'pear', emoji: '🍐', name: 'pear', plural: 'Pears', lower: 'pears', color: '#8fbf3f' },
  watermelon: {
    key: 'watermelon',
    emoji: '🍉',
    name: 'watermelon',
    plural: 'Watermelons',
    lower: 'watermelons',
    color: '#e8504a',
  },
  pineapple: {
    key: 'pineapple',
    emoji: '🍍',
    name: 'pineapple',
    plural: 'Pineapples',
    lower: 'pineapples',
    color: '#e0a81e',
  },
};

export const FRUIT_KEYS = Object.keys(FRUITS);

export const MODES = [
  {
    id: 'counting',
    emoji: '🍎',
    name: 'Count the Fruits',
    tagline: 'Learn counting and number recognition.',
    description: 'Catch exactly as many fruits as the basket asks for and watch your count grow.',
    suggested: 'Nursery – Class 1',
    difficulty: 'Easy start',
    dots: 1,
    accent: '#e8504a',
    tint: '#ffe9e6',
    barColor: 'leaf',
  },
  {
    id: 'addition',
    emoji: '➕',
    name: 'Addition Adventure',
    tagline: 'Learn addition by catching fruits.',
    description: 'Two groups of fruit fall together — catch them all to discover the total.',
    suggested: 'Class 1 – 3',
    difficulty: 'Growing',
    dots: 2,
    accent: '#1f8ac4',
    tint: '#e3f5fe',
    barColor: 'sky',
  },
  {
    id: 'subtraction',
    emoji: '➖',
    name: 'Subtraction Challenge',
    tagline: 'Learn subtraction with visual fruit puzzles.',
    description: 'Start with a full basket, catch the fruits to take away, and see what is left.',
    suggested: 'Class 2 – 4',
    difficulty: 'Thinking',
    dots: 3,
    accent: '#d9661f',
    tint: '#fff0e3',
    barColor: 'orange',
  },
  {
    id: 'multiplication',
    emoji: '✖️',
    name: 'Multiplication Master',
    tagline: 'Practice multiplication through fruit-catching challenges.',
    description: 'Catch equal groups of fruit and turn repeated addition into times tables.',
    suggested: 'Class 3 – 6',
    difficulty: 'Challenge',
    dots: 4,
    accent: '#3f9e52',
    tint: '#e8f8ea',
    barColor: 'leaf',
  },
];

export const MAX_FRUIT_LEVEL = 5;

/**
 * The five fruit-garden levels.
 * Class ranges are friendly suggestions only — children pick by ability.
 * `speed` is a fraction of the garden height per second, so fruits move at
 * the same comfortable pace on every screen size.
 */
export const FRUIT_LEVELS = [
  {
    id: 1,
    name: 'Little Fruit Picker',
    difficulty: 'Gentle start',
    dots: 1,
    classRange: 'Nursery – KG',
    tagline: 'Big fruits, slow falls, no timer.',
    description: 'Catch 1 to 5 big, slow fruits with no timer and unlimited tries — every catch is a win.',
    accent: '#e8504a',
    tint: '#ffe9e6',
    speed: [0.15, 0.2],
    baseInterval: 1150,
    distractorChance: 0,
    maxActive: 3,
    fruitScale: 1.18,
    keyMove: 0.82,
    timer: false,
    catchPoints: 10,
  },
  {
    id: 2,
    name: 'Counting Explorer',
    difficulty: 'Easy',
    dots: 2,
    classRange: 'Class 1',
    tagline: 'Count to 10 with a few fruity friends.',
    description: 'Count up to 10, meet different fruits with a few distractors and try simple addition.',
    accent: '#f08a3c',
    tint: '#fff0e3',
    speed: [0.18, 0.24],
    baseInterval: 1000,
    distractorChance: 0.24,
    maxActive: 4,
    fruitScale: 1.08,
    keyMove: 0.92,
    timer: false,
    catchPoints: 12,
  },
  {
    id: 3,
    name: 'Addition Champion',
    difficulty: 'Growing',
    dots: 3,
    classRange: 'Class 2 – 3',
    tagline: 'Add, subtract and keep catching.',
    description: 'Add and take away bigger numbers while more fruits tumble down a little faster.',
    accent: '#3f9e52',
    tint: '#e8f8ea',
    speed: [0.22, 0.29],
    baseInterval: 880,
    distractorChance: 0.28,
    maxActive: 5,
    fruitScale: 1,
    keyMove: 1,
    timer: false,
    catchPoints: 14,
  },
  {
    id: 4,
    name: 'Math Superstar',
    difficulty: 'Challenge',
    dots: 4,
    classRange: 'Class 4 – 5',
    tagline: 'Bigger numbers and a gentle timer.',
    description: 'Addition, subtraction and multiplication challenges with a gentle timer you can hide.',
    accent: '#1f8ac4',
    tint: '#e3f5fe',
    speed: [0.25, 0.33],
    baseInterval: 760,
    distractorChance: 0.3,
    maxActive: 6,
    fruitScale: 0.94,
    keyMove: 1.08,
    timer: true,
    catchPoints: 16,
  },
  {
    id: 5,
    name: 'Fruit Math Master',
    difficulty: 'Master',
    dots: 5,
    classRange: 'Class 6',
    tagline: 'Times tables and a fruit frenzy.',
    description: 'Big multi-step problems, times tables up to 9 × 9 and a fast fruit frenzy with a gentle timer.',
    accent: '#8e5bd0',
    tint: '#f1e9fb',
    speed: [0.29, 0.38],
    baseInterval: 640,
    distractorChance: 0.32,
    maxActive: 8,
    fruitScale: 0.88,
    keyMove: 1.15,
    timer: true,
    catchPoints: 18,
  },
];

export function getFruitMode(id) {
  return MODES.find((mode) => mode.id === id) ?? MODES[0];
}

export function getFruitLevel(id) {
  const numeric = Number(id);
  return FRUIT_LEVELS.find((level) => level.id === numeric) ?? FRUIT_LEVELS[0];
}

export function clampFruitLevel(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 1;
  return Math.min(Math.max(Math.round(number), 1), MAX_FRUIT_LEVEL);
}
