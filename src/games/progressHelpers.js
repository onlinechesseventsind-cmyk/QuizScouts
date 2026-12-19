import { dateKey, daysBetween } from '../utils/gameHelpers';

/** Grow a daily learning streak; shared by every game's progress adapter. */
export function growStreak(streak = {}) {
  const next = { ...streak };
  const today = dateKey();
  if (next.lastDate !== today) {
    const gap = daysBetween(next.lastDate, today);
    const count = gap === 1 ? (next.count || 0) + 1 : 1;
    next.count = count;
    next.best = Math.max(next.best || 0, count);
    next.lastDate = today;
  }
  return next;
}

/**
 * Stamp newly earned achievements onto `next` and return the fresh ones.
 * `findNewAchievements` is supplied by the game that owns the badge list.
 */
export function awardAchievements(next, findNewAchievements) {
  const fresh = findNewAchievements(next);
  if (!fresh.length) return [];
  const stamp = new Date().toISOString();
  const achievements = { ...next.achievements };
  fresh.forEach((achievement) => {
    achievements[achievement.id] = stamp;
  });
  next.achievements = achievements;
  return fresh;
}
