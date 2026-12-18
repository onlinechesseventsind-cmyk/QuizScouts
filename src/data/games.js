import { lazy } from 'react';

/**
 * Central game registry.
 *
 * To add a new game later:
 *   1. Build it inside src/games/<game-id>/.
 *   2. Add one object below with a `Component` (lazy import).
 *   3. Set `status: 'available'`.
 *
 * The homepage, games library and the /games/:gameId route all read from here,
 * so no page needs to change.
 */
const HanumanWordJump = lazy(() => import('../games/hanuman-word-jump/HanumanWordJump.jsx'));
const FruitCatcherMath = lazy(() => import('../games/fruit-catcher-math/FruitCatcherMath.jsx'));

export const GAMES = [
  {
    id: 'hanuman-word-jump',
    name: "Hanuman's Word Jump",
    emoji: '🐒',
    art: 'hanuman',
    category: 'English',
    categoryLabel: 'English · Reading & Spelling',
    description: 'Jump across river stones and spell words correctly with Hanuman.',
    ageRange: 'Nursery – Class 6',
    status: 'available',
    route: '/games/hanuman-word-jump',
    accent: '#d9661f',
    tint: '#fff0e3',
    skills: ['Spelling', 'Letter order', 'Vocabulary'],
    Component: HanumanWordJump,
  },
  {
    id: 'fruit-catcher-math',
    name: 'Fruit Catcher Math',
    emoji: '🍎',
    art: 'fruit',
    category: 'Mathematics',
    categoryLabel: 'Mathematics · Numbers & Tables',
    description: 'Catch falling fruit and solve counting, addition, subtraction and multiplication puzzles.',
    ageRange: 'Nursery – Class 6',
    status: 'available',
    route: '/games/fruit-catcher-math',
    accent: '#e8504a',
    tint: '#ffe9e6',
    skills: ['Counting', 'Addition', 'Subtraction', 'Multiplication'],
    Component: FruitCatcherMath,
  },
  {
    id: 'alphabet-adventure',
    name: 'Alphabet Adventure',
    emoji: '🔤',
    category: 'English',
    categoryLabel: 'English · Letters',
    description: 'Learn letters and recognise alphabets on a playful journey.',
    ageRange: 'Nursery – KG',
    status: 'coming-soon',
    accent: '#1f8ac4',
    tint: '#e3f5fe',
    skills: ['Letter sounds', 'Recognition', 'Phonics'],
  },
  {
    id: 'multiplication-master',
    name: 'Multiplication Master',
    emoji: '✖️',
    category: 'Mathematics',
    categoryLabel: 'Mathematics · Times Tables',
    description: 'Practise multiplication tables through exciting challenges.',
    ageRange: 'Class 2 – 5',
    status: 'coming-soon',
    accent: '#3f9e52',
    tint: '#e8f8ea',
    skills: ['Times tables', 'Mental math', 'Speed'],
  },
  {
    id: 'memory-match',
    name: 'Memory Match',
    emoji: '🧠',
    category: 'Brain Training',
    categoryLabel: 'Brain Training · Memory',
    description: 'Match pictures, letters and numbers to train your memory.',
    ageRange: 'Nursery – Class 6',
    status: 'coming-soon',
    accent: '#b98613',
    tint: '#fff4cf',
    skills: ['Memory', 'Focus', 'Matching'],
  },
  {
    id: 'vocabulary-quest',
    name: 'Vocabulary Quest',
    emoji: '📚',
    category: 'English',
    categoryLabel: 'English · Vocabulary',
    description: 'Discover new English words and what they mean.',
    ageRange: 'Class 3 – 6',
    status: 'coming-soon',
    accent: '#3d6fb4',
    tint: '#eaf0fb',
    skills: ['Word meanings', 'Synonyms', 'Reading'],
  },
];

export const AVAILABLE_GAMES = GAMES.filter((game) => game.status === 'available');

export const GAME_CATEGORIES = ['All', ...new Set(GAMES.map((game) => game.category))];

export function getGameById(id) {
  return GAMES.find((game) => game.id === id) ?? null;
}
