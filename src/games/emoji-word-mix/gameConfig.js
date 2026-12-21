import { lazy } from 'react';
import MixCardArt from './MixCardArt';
import { MIX_ACHIEVEMENTS } from './achievements';
import {
  DIFFICULTIES,
  GAME_MODES,
  MIX_GAME_ID,
  ROUND_OPTIONS,
} from './gameData';
import { MIX_PROGRESS } from './progress';
import MixProgressSection from './ProgressSection';

const Component = lazy(() => import('./EmojiWordMix.jsx'));

/**
 * Everything the platform needs to know about 🧩 Emoji Word Mix.
 * The registry, home page, games library, My Progress and game route all read
 * from this object instead of hard-coding the game's name or rules.
 */
export const EMOJI_WORD_MIX_GAME = {
  id: MIX_GAME_ID,
  name: 'Emoji Word Mix',
  titleLead: 'Emoji Word',
  titleRest: 'Mix',
  emoji: '🧩',
  art: 'emoji-word-mix',
  category: 'English',
  categoryLabel: 'English · Compound Words',
  description:
    'Mix two emoji clues into one compound word — with two teams, two players or solo — and race to pick the right word.',
  homeCta: 'mix emoji clues into compound words in Emoji Word Mix',
  libraryBlurb: 'mix emoji clues into compound words in Emoji Word Mix',
  emptyCta: 'Try Emoji Word Mix',
  emptyHint: 'mix your first word in Emoji Word Mix',
  lead: 'Two clues. One word. Mix it!',
  progressNote:
    'Saved separately from the other games, so every word mix, win, badge and best score stays right here on this device.',
  aboutBlurb:
    'turns two emoji picture clues into a playful compound-word challenge. Children mix clues like ☀️ + 🌸 and race to pick the word they make — as two teams, two players or solo — building vocabulary, spelling and word-part awareness.',
  levelGuideTitle: 'A path from everyday compound words to big tricky ones',
  ageRange: 'Class 1 – 5',
  status: 'available',
  route: '/games/emoji-word-mix',
  accent: '#7c5cff',
  tint: '#f1ecff',
  skills: ['Compound Words', 'Vocabulary', 'Word Parts', 'Spelling', 'Teamwork', 'Independent Play'],

  // Playable module
  Component,
  CardArt: MixCardArt,

  // Game-specific data & integration
  modes: GAME_MODES,
  difficulties: DIFFICULTIES,
  roundOptions: ROUND_OPTIONS,
  levels: DIFFICULTIES,
  achievements: MIX_ACHIEVEMENTS,
  progress: MIX_PROGRESS,
  ProgressSection: MixProgressSection,
};
