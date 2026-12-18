/**
 * Achievements are plain data plus a small `check` predicate so the same list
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

/**
 * Fruit Catcher Math has its own badge collection, checked against the fruit
 * progress slice only so the two games never interfere with each other.
 */
export const FRUIT_ACHIEVEMENTS = [
  {
    id: 'fruit-first-catch',
    name: 'First Catch',
    description: 'Catch your very first fruit.',
    emoji: '🧺',
    tint: '#ffe9d6',
    check: (progress) => (progress.totalFruits ?? 0) >= 1,
  },
  {
    id: 'fruit-collector',
    name: 'Fruit Collector',
    description: 'Catch 25 fruits in total.',
    emoji: '🍉',
    tint: '#e8f8ea',
    check: (progress) => (progress.totalFruits ?? 0) >= 25,
  },
  {
    id: 'counting-star',
    name: 'Counting Star',
    description: 'Complete 10 counting challenges.',
    emoji: '🍎',
    tint: '#ffe9e6',
    check: (progress) => (progress.modeCounts?.counting ?? 0) >= 10,
  },
  {
    id: 'addition-hero',
    name: 'Addition Hero',
    description: 'Complete 10 addition challenges.',
    emoji: '➕',
    tint: '#e3f5fe',
    check: (progress) => (progress.modeCounts?.addition ?? 0) >= 10,
  },
  {
    id: 'subtraction-expert',
    name: 'Subtraction Expert',
    description: 'Complete 10 subtraction challenges.',
    emoji: '➖',
    tint: '#fff0e3',
    check: (progress) => (progress.modeCounts?.subtraction ?? 0) >= 10,
  },
  {
    id: 'multiplication-master',
    name: 'Multiplication Master',
    description: 'Complete 10 multiplication challenges.',
    emoji: '✖️',
    tint: '#f1e9fb',
    check: (progress) => (progress.modeCounts?.multiplication ?? 0) >= 10,
  },
  {
    id: 'perfect-basket',
    name: 'Perfect Basket',
    description: 'Finish a challenge without a wrong catch or a missed target fruit.',
    emoji: '🏆',
    tint: '#fff4cf',
    check: (progress) => (progress.perfectChallenges ?? 0) >= 1,
  },
  {
    id: 'fruit-garden-champion',
    name: 'Fruit Garden Champion',
    description: 'Complete all five fruit-garden levels.',
    emoji: '🌈',
    tint: '#e8f8ea',
    check: (progress) => [1, 2, 3, 4, 5].every((id) => (progress.best?.[id]?.runs ?? 0) > 0),
  },
];

export function getAchievement(id) {
  return (
    ACHIEVEMENTS.find((achievement) => achievement.id === id) ??
    FRUIT_ACHIEVEMENTS.find((achievement) => achievement.id === id) ??
    null
  );
}

/** Returns Hanuman achievements that are now true but not yet stored. */
export function findNewAchievements(progress) {
  return ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements[achievement.id] && achievement.check(progress)
  );
}

/** Returns Fruit Catcher Math achievements that are now true but not yet stored. */
export function findNewFruitAchievements(progress) {
  return FRUIT_ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements?.[achievement.id] && achievement.check(progress)
  );
}
