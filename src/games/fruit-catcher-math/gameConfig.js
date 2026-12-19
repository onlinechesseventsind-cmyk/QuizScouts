import { lazy } from 'react';
import FruitCardArt from './CardArt';
import { FRUIT_ACHIEVEMENTS } from './achievements';
import { FRUIT_LEVELS, MAX_FRUIT_LEVEL, MODES, getFruitLevel, getFruitMode } from './fruitData';
import { MAX_STARS_PER_RUN } from './gameLogic';
import { FRUIT_PROGRESS } from './progress';
import FruitProgressSection from './ProgressSection';

const Component = lazy(() => import('./FruitCatcherMath.jsx'));

/**
 * Everything the platform needs to know about 🍎 Fruit Catcher Math.
 * The registry, home page, games library, My Progress and game route all read
 * from this object instead of hard-coding the game's name or progress rules.
 */
export const FRUIT_GAME = {
  id: 'fruit-catcher-math',
  name: 'Fruit Catcher Math',
  emoji: '🍎',
  art: 'fruit',
  category: 'Mathematics',
  categoryLabel: 'Mathematics · Numbers & Tables',
  description:
    'Catch falling fruit and solve counting, addition, subtraction and multiplication puzzles.',
  homeCta: 'catch falling fruit to solve math puzzles',
  libraryBlurb: 'catch falling fruit in Fruit Catcher Math',
  emptyCta: 'Try Fruit Catcher Math',
  emptyHint: 'catch your first fruit in the garden',
  lead: 'Catch fruits, solve puzzles, and become a Math Superstar!',
  progressNote:
    "Saved separately from Hanuman's Word Jump, so every fruit you catch and every puzzle you solve stays safe right here.",
  aboutBlurb:
    'turns counting, addition, subtraction and multiplication into a fruit-catching adventure. Children guide a cheerful basket under the fruit trees and solve a fruity math puzzle with every catch.',
  levelGuideTitle: 'A path from counting to times tables',
  ageRange: 'Nursery – Class 6',
  status: 'available',
  route: '/games/fruit-catcher-math',
  accent: '#e8504a',
  tint: '#ffe9e6',
  skills: ['Counting', 'Addition', 'Subtraction', 'Multiplication'],

  // Playable module
  Component,
  CardArt: FruitCardArt,

  // Game-specific data & integration
  modes: MODES,
  levels: FRUIT_LEVELS,
  maxLevel: MAX_FRUIT_LEVEL,
  maxStarsPerRun: MAX_STARS_PER_RUN,
  getLevel: getFruitLevel,
  getMode: getFruitMode,
  achievements: FRUIT_ACHIEVEMENTS,
  progress: FRUIT_PROGRESS,
  ProgressSection: FruitProgressSection,
};
