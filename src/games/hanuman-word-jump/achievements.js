/**
 * Hanuman's Word Jump badges.
 * Each badge is plain data plus a small `check` predicate, so the same list
 * powers the celebration popups and the My Progress page.
 */
export const ACHIEVEMENTS = [
  {
    id: 'first-jump',
    name: 'First Jump',
    description: 'Spell your very first word.',
    emoji: '🐾',
    tint: '#fff4cf',
    check: (progress) => progress.totalWords >= 1,
  },
  {
    id: 'word-explorer',
    name: 'Word Explorer',
    description: 'Spell 10 words.',
    emoji: '🧭',
    tint: '#e8f6fe',
    check: (progress) => progress.totalWords >= 10,
  },
  {
    id: 'spelling-star',
    name: 'Spelling Star',
    description: 'Spell 20 words in total.',
    emoji: '🌟',
    tint: '#fff4cf',
    check: (progress) => progress.totalWords >= 20,
  },
  {
    id: 'river-champion',
    name: 'River Champion',
    description: 'Finish a whole level.',
    emoji: '🏆',
    tint: '#fff0e3',
    check: (progress) => progress.roundsCompleted >= 1,
  },
  {
    id: 'perfect-jumper',
    name: 'Perfect Jumper',
    description: 'Finish a level without a single splash.',
    emoji: '💎',
    tint: '#e8f6fe',
    check: (progress) => progress.perfectRounds >= 1,
  },
  {
    id: 'streak-3',
    name: 'Three-Day Streak',
    description: 'Play three days in a row.',
    emoji: '🔥',
    tint: '#fff0e3',
    check: (progress) => progress.streak.count >= 3,
  },
  {
    id: 'coin-collector',
    name: 'Coin Collector',
    description: 'Collect 100 coins.',
    emoji: '🪙',
    tint: '#fff4cf',
    check: (progress) => progress.totalCoins >= 100,
  },
  {
    id: 'word-master',
    name: 'Word Master',
    description: 'Complete Level 5.',
    emoji: '👑',
    tint: '#eaf0fb',
    check: (progress) => (progress.best?.[5]?.rounds ?? 0) > 0,
  },
];

/** Returns Hanuman achievements that are now true but not yet stored. */
export function findNewAchievements(progress) {
  return ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements[achievement.id] && achievement.check(progress)
  );
}
