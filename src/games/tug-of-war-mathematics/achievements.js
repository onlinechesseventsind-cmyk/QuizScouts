/**
 * Tug of War: Mathematics badges.
 * Plain data plus a small `check` predicate against this game's own progress
 * slice, so the same list powers the winner screen and My Progress.
 */
export const TUG_ACHIEVEMENTS = [
  {
    id: 'tug-first-match',
    name: 'First Tug',
    description: 'Finish your first Tug of War match.',
    emoji: '🪢',
    tint: '#e8f4fd',
    check: (progress) => (progress.gamesPlayed ?? 0) >= 1,
  },
  {
    id: 'tug-first-win',
    name: 'Winning Pull',
    description: 'Win a match with a team, as a pair or solo.',
    emoji: '🏆',
    tint: '#fff4cf',
    check: (progress) =>
      (progress.blueWins ?? 0) + (progress.redWins ?? 0) + (progress.soloWins ?? 0) >= 1,
  },
  {
    id: 'tug-perfect-round',
    name: 'Perfect Round',
    description: 'Win a round by submitting the correct answer first.',
    emoji: '🤝',
    tint: '#e8f8ea',
    check: (progress) => (progress.perfectRounds ?? 0) >= 1,
  },
  {
    id: 'tug-rope-master',
    name: 'Rope Master',
    description: 'Win a match by pulling the rope to the winning boundary.',
    emoji: '🚩',
    tint: '#ffe9e6',
    check: (progress) => (progress.ropeWins ?? 0) >= 1,
  },
  {
    id: 'tug-math-star',
    name: 'Math Star',
    description: 'Answer 25 questions correctly in total.',
    emoji: '⭐',
    tint: '#fff4cf',
    check: (progress) => (progress.totalCorrect ?? 0) >= 25,
  },
  {
    id: 'tug-expert-champion',
    name: 'Expert Champion',
    description: 'Win a match on Expert difficulty.',
    emoji: '🧠',
    tint: '#f1e9fb',
    check: (progress) => (progress.expertWins ?? 0) >= 1,
  },
  {
    id: 'tug-friendly-draw',
    name: 'Friendly Draw',
    description: 'Finish a match in a friendly draw.',
    emoji: '🤝',
    tint: '#e3f5fe',
    check: (progress) => (progress.draws ?? 0) >= 1,
  },
  {
    id: 'tug-five-matches',
    name: 'Tug Regular',
    description: 'Finish 5 matches.',
    emoji: '🎯',
    tint: '#e8f8ea',
    check: (progress) => (progress.gamesPlayed ?? 0) >= 5,
  },
];

/** Returns Tug of War badges that are now true but not yet stored. */
export function findNewTugAchievements(progress) {
  return TUG_ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements?.[achievement.id] && achievement.check(progress)
  );
}
