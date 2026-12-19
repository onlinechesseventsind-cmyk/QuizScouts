import { FRUIT_LEVELS } from './fruitData';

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
    check: (progress) => FRUIT_LEVELS.every((level) => (progress.best?.[level.id]?.runs ?? 0) > 0),
  },
];

/** Returns Fruit Catcher Math achievements that are now true but not yet stored. */
export function findNewFruitAchievements(progress) {
  return FRUIT_ACHIEVEMENTS.filter(
    (achievement) => !progress.achievements?.[achievement.id] && achievement.check(progress)
  );
}
