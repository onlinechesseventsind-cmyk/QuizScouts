import { lazy } from 'react';
import TugCardArt from './TugCardArt';
import { TUG_ACHIEVEMENTS } from './achievements';
import {
  CATEGORIES,
  DIFFICULTIES,
  GAME_MODES,
  ROUND_OPTIONS,
  TUG_GAME_ID,
} from './gameData';
import { TUG_PROGRESS } from './progress';
import TugProgressSection from './ProgressSection';

const Component = lazy(() => import('./TugOfWarMath.jsx'));

/**
 * Everything the platform needs to know about 🪢 Tug of War: Mathematics.
 * The registry, home page, games library, My Progress and game route all read
 * from this object instead of hard-coding the game's name or rules.
 */
export const TUG_OF_WAR_GAME = {
  id: TUG_GAME_ID,
  name: 'Tug of War: Mathematics',
  titleLead: 'Tug of War:',
  titleRest: 'Mathematics',
  emoji: '🪢',
  art: 'tug',
  category: 'Mathematics',
  categoryLabel: 'Mathematics · Two-Team Challenge',
  description:
    'Team up, solve maths questions and pull the rope to your side in a friendly two-team challenge.',
  homeCta: 'pull the rope together in Tug of War: Mathematics',
  libraryBlurb: 'pull the rope in Tug of War: Mathematics',
  emptyCta: 'Try Tug of War: Mathematics',
  emptyHint: 'solve a round in Tug of War: Mathematics',
  lead: 'Think Fast. Solve Smart. Pull Together. Win Together!',
  progressNote:
    'Saved separately from the other games, so every match, win, badge and best score stays right here on this device.',
  aboutBlurb:
    'turns maths practice into a friendly two-team tug of war. Children answer questions on the Blue and Red sides to pull the rope towards their team — and practise addition, subtraction, multiplication and division together.',
  levelGuideTitle: 'A path from easy sums to expert multi-step maths',
  ageRange: 'Class 1 – 6',
  status: 'available',
  route: '/games/tug-of-war-mathematics',
  accent: '#2f7fc1',
  tint: '#e8f4fd',
  skills: ['Addition', 'Subtraction', 'Multiplication', 'Division', 'Teamwork'],

  // Playable module
  Component,
  CardArt: TugCardArt,

  // Game-specific data & integration
  modes: GAME_MODES,
  difficulties: DIFFICULTIES,
  categories: CATEGORIES,
  roundOptions: ROUND_OPTIONS,
  levels: DIFFICULTIES,
  achievements: TUG_ACHIEVEMENTS,
  progress: TUG_PROGRESS,
  ProgressSection: TugProgressSection,
};
