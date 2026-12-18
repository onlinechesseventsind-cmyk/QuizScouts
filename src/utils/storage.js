/**
 * Tiny LocalStorage wrapper.
 *
 * All progress lives under one key so it is easy to inspect, back up or reset.
 * Every read is defensive: a broken or missing value simply falls back to a
 * fresh progress object instead of crashing the app.
 */

const PROGRESS_KEY = 'littlelearners.progress.v1';
const FRUIT_PROGRESS_KEY = 'littlelearners.progress.fruit-catcher-math.v1';
const SOUND_KEY = 'littlelearners.sound.v1';

export const LEVEL_IDS = [1, 2, 3, 4, 5];
export const FRUIT_MODE_IDS = ['counting', 'addition', 'subtraction', 'multiplication'];

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function emptyBest() {
  const best = {};
  LEVEL_IDS.forEach((id) => {
    best[id] = { stars: 0, rounds: 0, words: 0, date: null };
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

function clampLevel(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 1;
  return Math.min(Math.max(Math.round(number), 1), 5);
}

function toCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
}

export function loadProgress() {
  const fallback = createDefaultProgress();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return fallback;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

    const merged = {
      ...fallback,
      ...saved,
      unlockedLevels: clampLevel(saved.unlockedLevels),
      lastLevel: clampLevel(saved.lastLevel),
      allLevelsUnlocked: Boolean(saved.allLevelsUnlocked),
      totalWords: toCount(saved.totalWords),
      totalStars: toCount(saved.totalStars),
      totalCoins: toCount(saved.totalCoins),
      totalMistakes: toCount(saved.totalMistakes),
      roundsCompleted: toCount(saved.roundsCompleted),
      perfectRounds: toCount(saved.perfectRounds),
      achievements:
        saved.achievements && typeof saved.achievements === 'object' ? saved.achievements : {},
      streak: {
        count: toCount(saved.streak?.count),
        best: toCount(saved.streak?.best),
        lastDate: typeof saved.streak?.lastDate === 'string' ? saved.streak.lastDate : null,
      },
      best: emptyBest(),
      recentRounds: Array.isArray(saved.recentRounds) ? saved.recentRounds.slice(0, 8) : [],
    };

    LEVEL_IDS.forEach((id) => {
      const item = saved.best?.[id];
      if (item && typeof item === 'object') {
        merged.best[id] = {
          stars: toCount(item.stars),
          rounds: toCount(item.rounds),
          words: toCount(item.words),
          date: typeof item.date === 'string' ? item.date : null,
        };
      }
    });

    return merged;
  } catch {
    return fallback;
  }
}

export function saveProgress(progress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* Storage can be full or blocked (private mode) — the app keeps working. */
  }
}

export function clearProgress() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------ Fruit Catcher Math progress
   Each game keeps its own saved adventure under its own key, so playing one
   game never overwrites the other's stars, levels or badges. */

function emptyFruitBest() {
  const best = {};
  LEVEL_IDS.forEach((id) => {
    best[id] = { stars: 0, runs: 0, score: 0, fruits: 0, date: null };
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

export function loadFruitProgress() {
  const fallback = createDefaultFruitProgress();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(FRUIT_PROGRESS_KEY);
    if (!raw) return fallback;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

    const merged = {
      ...fallback,
      ...saved,
      unlockedLevels: clampLevel(saved.unlockedLevels),
      lastLevel: clampLevel(saved.lastLevel),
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

    LEVEL_IDS.forEach((id) => {
      const item = saved.best?.[id];
      if (item && typeof item === 'object') {
        merged.best[id] = {
          stars: toCount(item.stars),
          runs: toCount(item.runs),
          score: toCount(item.score),
          fruits: toCount(item.fruits),
          date: typeof item.date === 'string' ? item.date : null,
        };
      }
    });

    return merged;
  } catch {
    return fallback;
  }
}

export function saveFruitProgress(progress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FRUIT_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* Storage can be full or blocked — the game keeps working. */
  }
}

export function clearFruitProgress() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(FRUIT_PROGRESS_KEY);
  } catch {
    /* ignore */
  }
}

export function loadSoundPreference() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    return false;
  }
}

export function saveSoundPreference(isOn) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_KEY, isOn ? 'on' : 'off');
  } catch {
    /* ignore */
  }
}

export { todayKey };
