import {
  clampLevel,
  readStoredJSON,
  removeStoredItem,
  toCount,
  writeStoredJSON,
} from '../../utils/storage';
import { dateKey } from '../../utils/gameHelpers';
import { awardAchievements, growStreak } from '../progressHelpers';
import { FRUIT_ACHIEVEMENTS, findNewFruitAchievements } from './achievements';
import { FRUIT_LEVELS, MAX_FRUIT_LEVEL, MODES } from './fruitData';

/**
 * Fruit Catcher Math keeps its own saved adventure under its own key, so
 * playing one game never overwrites the other game's stars, levels or badges.
 */
export const FRUIT_PROGRESS_KEY = 'littlelearners.progress.fruit-catcher-math.v1';
export const FRUIT_MODE_IDS = MODES.map((mode) => mode.id);

function emptyFruitBest() {
  const best = {};
  FRUIT_LEVELS.forEach((level) => {
    best[level.id] = { stars: 0, runs: 0, score: 0, fruits: 0, date: null };
  });
  return best;
}

function emptyFruitModeCounts() {
  const counts = {};
  FRUIT_MODE_IDS.forEach((id) => {
    counts[id] = 0;
  });
  return counts;
}

export function createDefaultFruitProgress() {
  return {
    version: 1,
    unlockedLevels: 1,
    allLevelsUnlocked: false,
    lastLevel: 1,
    lastMode: 'counting',
    totalFruits: 0,
    totalChallenges: 0,
    totalStars: 0,
    totalCoins: 0,
    totalCorrect: 0,
    totalWrongCatches: 0,
    levelCompletions: 0,
    perfectChallenges: 0,
    bestScore: 0,
    modeCounts: emptyFruitModeCounts(),
    achievements: {},
    streak: { count: 0, best: 0, lastDate: null },
    best: emptyFruitBest(),
    recentRuns: [],
  };
}

export function normalizeFruitProgress(saved) {
  const fallback = createDefaultFruitProgress();
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

  const merged = {
    ...fallback,
    ...saved,
    unlockedLevels: clampLevel(saved.unlockedLevels, MAX_FRUIT_LEVEL),
    lastLevel: clampLevel(saved.lastLevel, MAX_FRUIT_LEVEL),
    lastMode: FRUIT_MODE_IDS.includes(saved.lastMode) ? saved.lastMode : 'counting',
    allLevelsUnlocked: Boolean(saved.allLevelsUnlocked),
    totalFruits: toCount(saved.totalFruits),
    totalChallenges: toCount(saved.totalChallenges),
    totalStars: toCount(saved.totalStars),
    totalCoins: toCount(saved.totalCoins),
    totalCorrect: toCount(saved.totalCorrect),
    totalWrongCatches: toCount(saved.totalWrongCatches),
    levelCompletions: toCount(saved.levelCompletions),
    perfectChallenges: toCount(saved.perfectChallenges),
    bestScore: toCount(saved.bestScore),
    modeCounts: emptyFruitModeCounts(),
    achievements:
      saved.achievements && typeof saved.achievements === 'object' && !Array.isArray(saved.achievements)
        ? saved.achievements
        : {},
    streak: {
      count: toCount(saved.streak?.count),
      best: toCount(saved.streak?.best),
      lastDate: typeof saved.streak?.lastDate === 'string' ? saved.streak.lastDate : null,
    },
    best: emptyFruitBest(),
    recentRuns: Array.isArray(saved.recentRuns) ? saved.recentRuns.slice(0, 8) : [],
  };

  FRUIT_MODE_IDS.forEach((id) => {
    merged.modeCounts[id] = toCount(saved.modeCounts?.[id]);
  });

  FRUIT_LEVELS.forEach((level) => {
    const item = saved.best?.[level.id];
    if (item && typeof item === 'object') {
      merged.best[level.id] = {
        stars: toCount(item.stars),
        runs: toCount(item.runs),
        score: toCount(item.score),
        fruits: toCount(item.fruits),
        date: typeof item.date === 'string' ? item.date : null,
      };
    }
  });

  return merged;
}

export function loadFruitProgress() {
  return normalizeFruitProgress(readStoredJSON(FRUIT_PROGRESS_KEY));
}

export function saveFruitProgress(progress) {
  writeStoredJSON(FRUIT_PROGRESS_KEY, progress);
}

export function clearFruitProgress() {
  removeStoredItem(FRUIT_PROGRESS_KEY);
}

export function isFresh(progress) {
  return (progress?.totalFruits ?? 0) === 0 && (progress?.totalChallenges ?? 0) === 0;
}

/* ------------------------------------------------ progress adapter actions
   Called by useGameProgress through the game config. Each returns
   `{ next, earned?, summary? }` so the shared hook only handles persistence. */

export function startSession(state, { modeId, levelId }) {
  const next = {
    ...state,
    lastMode: modeId || state.lastMode,
    lastLevel: levelId || state.lastLevel,
    streak: growStreak(state.streak),
  };
  const earned = awardAchievements(next, findNewFruitAchievements);
  return { next, earned };
}

export function recordStep(state, { modeId, levelId, stars = 1, coins = 0, caught = 0, wrong = 0, missed = 0 }) {
  const next = {
    ...state,
    totalChallenges: state.totalChallenges + 1,
    totalStars: state.totalStars + Math.max(0, stars),
    totalCoins: state.totalCoins + Math.max(0, coins),
    totalFruits: state.totalFruits + Math.max(0, caught) + Math.max(0, wrong),
    totalCorrect: state.totalCorrect + Math.max(0, caught),
    totalWrongCatches: state.totalWrongCatches + Math.max(0, wrong),
    perfectChallenges: state.perfectChallenges + (wrong === 0 && missed === 0 ? 1 : 0),
    modeCounts: {
      ...state.modeCounts,
      [modeId]: (state.modeCounts?.[modeId] ?? 0) + 1,
    },
    lastMode: modeId || state.lastMode,
    lastLevel: levelId || state.lastLevel,
  };
  const earned = awardAchievements(next, findNewFruitAchievements);
  return { next, earned };
}

export function completeRun(state, { levelId, modeId, stars, score, fruits = 0, correct = 0, wrong = 0 }) {
  const today = dateKey();
  const previous = state.best[levelId] ?? { stars: 0, runs: 0, score: 0, fruits: 0, date: null };
  const cappedStars = Math.min(Math.max(0, stars), 9);
  const next = {
    ...state,
    best: { ...state.best },
    streak: { ...state.streak },
  };

  next.levelCompletions = state.levelCompletions + 1;
  next.bestScore = Math.max(state.bestScore, Math.max(0, Math.round(score || 0)));

  next.best[levelId] = {
    stars: Math.max(previous.stars, cappedStars),
    runs: previous.runs + 1,
    score: Math.max(previous.score, Math.max(0, Math.round(score || 0))),
    fruits: previous.fruits + Math.max(0, fruits),
    date: today,
  };

  let unlockedLevel = null;
  if (levelId < MAX_FRUIT_LEVEL && next.unlockedLevels < levelId + 1) {
    next.unlockedLevels = Math.min(levelId + 1, MAX_FRUIT_LEVEL);
    unlockedLevel = next.unlockedLevels;
  }

  next.recentRuns = [
    {
      id: `${Date.now()}-${levelId}-${modeId}`,
      levelId,
      modeId,
      stars: cappedStars,
      score: Math.max(0, Math.round(score || 0)),
      fruits: Math.max(0, fruits),
      correct: Math.max(0, correct),
      wrong: Math.max(0, wrong),
      date: today,
    },
    ...state.recentRuns,
  ].slice(0, 6);

  const earned = awardAchievements(next, findNewFruitAchievements);
  const summary = {
    newAchievements: earned,
    unlockedLevel,
    nextLevel: levelId < MAX_FRUIT_LEVEL ? levelId + 1 : null,
    previousBest: previous.stars,
    isNewBest: cappedStars > previous.stars,
    totalStars: next.totalStars,
    totalCoins: next.totalCoins,
    bestScore: next.bestScore,
  };

  return { next, earned, summary };
}

export function unlockAll(state) {
  return {
    next: {
      ...state,
      unlockedLevels: MAX_FRUIT_LEVEL,
      allLevelsUnlocked: true,
    },
  };
}

export const FRUIT_PROGRESS = {
  key: FRUIT_PROGRESS_KEY,
  createDefault: createDefaultFruitProgress,
  normalize: normalizeFruitProgress,
  load: loadFruitProgress,
  save: saveFruitProgress,
  clear: clearFruitProgress,
  isFresh,
  startSession,
  recordStep,
  completeRun,
  unlockAll,
  achievements: FRUIT_ACHIEVEMENTS,
};
