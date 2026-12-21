/**
 * Emoji Word Mix badges.
 * Plain data plus a small `check` predicate against this game's own progress
 * slice, so the same list powers the complete screen and My Progress.
 */
export const MIX_ACHIEVEMENTS = [
  {
    id: 'mix-first-match',
    name: 'First Mix',
    description: 'Finish your first Emoji Word Mix match.',
    emoji: '🧩',
    tint: '#f1ecff',
    check: (progress) => (progress.gamesPlayed ?? 0) >= 1,
  },
  {
    id: 'mix-first-win',
    name: 'Winning Mix',
    description: 'Win a match with a team, as a pair or solo.',
    emoji: '🏆',
    tint: '#fff4cf',
    check: (progress) =>
      (progress.blueWins ?? 0) + (progress.redWins ?? 0) + (progress.soloWins ?? 0) >= 1,
  },
  {
    id: 'mix-perfect-round',
    name: 'Perfect Pick',
    description: 'Win a round by choosing the right word first.',
    emoji: '🎯',
    tint: '#e8f8ea',
    check: (progress) => (progress.perfectRounds ?? 0) >= 1,
  },
  {
    id: 'mix-word-wizard',
    name: 'Word Wizard',
    description: 'Choose 25 correct words in total.',
    emoji: '🪄',
    tint: '#ffe9f1',
    check: (progress) => (progress.totalCorrect ?? 0) >= 25,
  },
  {
    id: 'mix-hard-champion',
    name: 'Hard Mix Champion',
    description: 'Win a match on Hard difficulty.',
    emoji: '🚀',
    tint: '#e0f8f5',
    check: (progress) => (progress.hardWins ?? 0) >= 1,
  },
  {
    id: 'mix-friendly-draw',
    name: 'Friendly Mix',
    description: 'Finish a match in a friendly draw.',
    emoji: '🤝',
    tint: '#e3f5fe',
    check: (progress) => (progress.draws ?? 0) >= 1,
  },
  {
    id: 'mix-quick-mixer',
    name: 'Quick Mixer',
    description: 'Score 5 or more points in one match.',
    emoji: '⚡',
    tint: '#fff0e3',
    check: (progress) => (progress.bestScore ?? 0) >= 5,
  },
  {
    id: 'mix-five-matches',
    name: 'Word Mix Regular',
    description: 'Finish 5 matches.',
    emoji: '📚',
    tint: '#e8f8ea',
    check: (progress) => (progress.gamesPlayed ?? 0) >= 5,
  },
];

/** Returns Emoji Word Mix badges that are now true but not yet stored. */
export function findNewMixAchievements(progress) {
  return MIX_ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements?.[achievement.id] && achievement.check(progress)
  );
}
