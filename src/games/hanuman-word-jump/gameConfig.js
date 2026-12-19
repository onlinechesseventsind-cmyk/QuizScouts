import { lazy } from 'react';
import HanumanCardArt from './CardArt';
import { ACHIEVEMENTS } from './achievements';
import {
  LEVELS,
  MAX_LEVEL,
  MAX_STONES,
  getLevel,
  isLevelUnlocked,
  maxStarsForLevel,
} from './levels';
import { HANUMAN_PROGRESS } from './progress';
import HanumanProgressSection from './ProgressSection';

const Component = lazy(() => import('./HanumanWordJump.jsx'));

/**
 * Everything the platform needs to know about Hanuman's Word Jump.
 * The registry, home page, games library, My Progress and game route all read
 * from this object instead of hard-coding the game's name or rules.
 */
export const HANUMAN_GAME = {
  id: 'hanuman-word-jump',
  name: "Hanuman's Word Jump",
  titleLead: "Hanuman's",
  titleRest: 'Word Jump',
  emoji: '🐒',
  art: 'hanuman',
  category: 'English',
  categoryLabel: 'English · Reading & Spelling',
  description: 'Jump across river stones and spell words correctly with Hanuman.',
  homeCta: 'Help Hanuman spell words across the river',
  libraryBlurb: 'help Hanuman spell words across the river',
  emptyCta: 'Start playing',
  emptyHint: 'Spell your first word with Hanuman',
  aboutBlurb:
    'turns spelling practice into a river-crossing adventure. Children tap letter stones to help a friendly Hanuman hop across the water — and learn to spell while they play.',
  levelGuideTitle: 'A path from first letters to big words',
  ageRange: 'Nursery – Class 6',
  status: 'available',
  route: '/games/hanuman-word-jump',
  accent: '#d9661f',
  tint: '#fff0e3',
  skills: ['Spelling', 'Letter order', 'Vocabulary'],

  // Playable module
  Component,
  CardArt: HanumanCardArt,

  // Game-specific data & integration
  levels: LEVELS,
  maxLevel: MAX_LEVEL,
  maxStones: MAX_STONES,
  getLevel,
  maxStarsForLevel,
  isLevelUnlocked,
  achievements: ACHIEVEMENTS,
  progress: HANUMAN_PROGRESS,
  ProgressSection: HanumanProgressSection,
};
