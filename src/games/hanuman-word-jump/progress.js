import {
  clampLevel,
  readStoredJSON,
  removeStoredItem,
  toCount,
  writeStoredJSON,
} from '../../utils/storage';
import { dateKey } from '../../utils/gameHelpers';
import { awardAchievements, growStreak } from '../progressHelpers';
import { ACHIEVEMENTS, findNewAchievements } from './achievements';
import { LEVELS, MAX_LEVEL } from './levels';

/**
 * Hanuman's Word Jump progress lives under its original key so existing
 * players keep every star, badge, streak and unlocked level.
 */
export const PROGRESS_KEY = 'littlelearners.progress.v1';

function emptyBest() {
  const best = {};
  LEVELS.forEach((level) => {
    best[level.id] = { stars: 0, rounds: 0, words: 0, date: null };
  });
  return best;
}

export function createDefaultProgress() {
  return {
    version: 1,
    unlockedLevels: 1,
    allLevelsUnlocked: false,
    lastLevel: 1,
    totalWords: 0,
    totalStars: 0,
    totalCoins: 0,
    totalMistakes: 0,
    roundsCompleted: 0,
    perfectRounds: 0,
    achievements: {},
    streak: { count: 0, best: 0, lastDate: null },
    best: emptyBest(),
    recentRounds: [],
  };
}

export function normalizeProgress(saved) {
  const fallback = createDefaultProgress();
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

  const merged = {
    ...fallback,
    ...saved,
    unlockedLevels: clampLevel(saved.unlockedLevels, MAX_LEVEL),
    lastLevel: clampLevel(saved.lastLevel, MAX_LEVEL),
    allLevelsUnlocked: Boolean(saved.allLevelsUnlocked),
    totalWords: toCount(saved.totalWords),
    totalStars: toCount(saved.totalStars),
    totalCoins: toCount(saved.totalCoins),
    totalMistakes: toCount(saved.totalMistakes),
    roundsCompleted: toCount(saved.roundsCompleted),
    perfectRounds: toCount(saved.perfectRounds),
    achievements:
      saved.achievements && typeof saved.achievements === 'object' && !Array.isArray(saved.achievements)
        ? saved.achievements
        : {},
    streak: {
      count: toCount(saved.streak?.count),
      best: toCount(saved.streak?.best),
      lastDate: typeof saved.streak?.lastDate === 'string' ? saved.streak.lastDate : null,
    },
    best: emptyBest(),
    recentRounds: Array.isArray(saved.recentRounds) ? saved.recentRounds.slice(0, 8) : [],
  };

  LEVELS.forEach((level) => {
    const item = saved.best?.[level.id];
    if (item && typeof item === 'object') {
      merged.best[level.id] = {
        stars: toCount(item.stars),
        rounds: toCount(item.rounds),
        words: toCount(item.words),
        date: typeof item.date === 'string' ? item.date : null,
      };
    }
  });

  return merged;
}

export function loadProgress() {
  return normalizeProgress(readStoredJSON(PROGRESS_KEY));
}

export function saveProgress(progress) {
  writeStoredJSON(PROGRESS_KEY, progress);
}

export function clearProgress() {
  removeStoredItem(PROGRESS_KEY);
}

export function isFresh(progress) {
  return (progress?.totalWords ?? 0) === 0 && (progress?.roundsCompleted ?? 0) === 0;
}

/* ------------------------------------------------ progress adapter actions
   Called by useGameProgress through the game config. Each returns
   `{ next, earned?, summary? }` so the shared hook only handles persistence. */

export function startSession(state, levelId) {
  const next = {
    ...state,
    lastLevel: levelId,
    streak: growStreak(state.streak),
  };
  const earned = awardAchievements(next, findNewAchievements);
  return { next, earned };
}

export function recordStep(state, { stars, coins, mistakes }) {
  const next = {
    ...state,
    totalWords: state.totalWords + 1,
    totalStars: state.totalStars + stars,
    totalCoins: state.totalCoins + coins,
    totalMistakes: state.totalMistakes + mistakes,
  };
  const earned = awardAchievements(next, findNewAchievements);
  return { next, earned };
}

export function completeRun(state, { levelId, stars, words, mistakes, perfect, bonusCoins = 0 }) {
  const today = dateKey();
  const previous = state.best[levelId] ?? { stars: 0, rounds: 0, words: 0, date: null };
  const next = {
    ...state,
    best: { ...state.best },
    streak: { ...state.streak },
  };

  next.roundsCompleted += 1;
  if (perfect) next.perfectRounds += 1;
  next.totalCoins += bonusCoins;

  next.best[levelId] = {
    stars: Math.max(previous.stars, stars),
    rounds: previous.rounds + 1,
    words: previous.words + words,
    date: today,
  };

  let unlockedLevel = null;
  if (levelId < MAX_LEVEL && next.unlockedLevels < levelId + 1) {
    next.unlockedLevels = Math.min(levelId + 1, MAX_LEVEL);
    unlockedLevel = next.unlockedLevels;
  }

  next.recentRounds = [
    {
      id: `${Date.now()}-${levelId}`,
      levelId,
      stars,
      words,
      mistakes,
      date: today,
    },
    ...state.recentRounds,
  ].slice(0, 6);

  const earned = awardAchievements(next, findNewAchievements);
  const summary = {
    newAchievements: earned,
    unlockedLevel,
    nextLevel: levelId < MAX_LEVEL ? levelId + 1 : null,
    previousBest: previous.stars,
    isNewBest: stars > previous.stars,
  };

  return { next, earned, summary };
}

export function unlockAll(state) {
  return {
    next: {
      ...state,
      unlockedLevels: MAX_LEVEL,
      allLevelsUnlocked: true,
    },
  };
}

export const HANUMAN_PROGRESS = {
  key: PROGRESS_KEY,
  createDefault: createDefaultProgress,
  normalize: normalizeProgress,
  load: loadProgress,
  save: saveProgress,
  clear: clearProgress,
  isFresh,
  startSession,
  recordStep,
  completeRun,
  unlockAll,
  achievements: ACHIEVEMENTS,
};
