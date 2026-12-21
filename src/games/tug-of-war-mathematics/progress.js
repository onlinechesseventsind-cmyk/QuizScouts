import {
  readStoredJSON,
  removeStoredItem,
  toCount,
  writeStoredJSON,
} from '../../utils/storage';
import { dateKey } from '../../utils/gameHelpers';
import { awardAchievements } from '../progressHelpers';
import { TUG_ACHIEVEMENTS, findNewTugAchievements } from './achievements';
import {
  CATEGORY_IDS,
  DIFFICULTIES,
  DIFFICULTY_IDS,
  MODE_IDS,
} from './gameData';
import { clampRope } from './gameLogic';

/**
 * Tug of War: Mathematics keeps its own saved progress under its own key,
 * so playing it never changes Hanuman's or Fruit Catcher Math's data.
 */
export const TUG_PROGRESS_KEY = 'littlelearners.progress.tug-of-war-mathematics.v1';

function emptyDifficultyCounts() {
  const counts = {};
  DIFFICULTY_IDS.forEach((id) => {
    counts[id] = 0;
  });
  return counts;
}

export function createDefaultTugProgress() {
  return {
    version: 1,
    lastDifficulty: 'easy',
    lastCategory: 'mixed',
    lastMode: 'two-teams',
    gamesPlayed: 0,
    blueWins: 0,
    redWins: 0,
    draws: 0,
    soloGames: 0,
    soloWins: 0,
    totalCorrect: 0,
    totalWrong: 0,
    totalRounds: 0,
    perfectRounds: 0,
    ropeWins: 0,
    expertWins: 0,
    bestScore: 0,
    bestCorrectInMatch: 0,
    difficultyCounts: emptyDifficultyCounts(),
    achievements: {},
    recentMatches: [],
  };
}

function safeText(value, fallback, maxLength = 24) {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().slice(0, maxLength);
  return cleaned || fallback;
}

function normalizeRecentMatch(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
  const winner = ['blue', 'red', 'draw'].includes(item.winner) ? item.winner : 'draw';
  const winBy = ['rope', 'rounds', 'draw'].includes(item.winBy)
    ? item.winBy
    : winner === 'draw'
      ? 'draw'
      : 'rounds';
  const difficulty = DIFFICULTY_IDS.includes(item.difficulty) ? item.difficulty : 'easy';
  const category = CATEGORY_IDS.includes(item.category) ? item.category : 'mixed';
  const modeId = MODE_IDS.includes(item.modeId) ? item.modeId : 'two-teams';
  const solo = modeId === 'single-player' || item.solo === true;
  const rawRope = Number(item.ropePosition);

  return {
    id:
      typeof item.id === 'string' || typeof item.id === 'number'
        ? String(item.id)
        : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: typeof item.date === 'string' ? item.date : null,
    winner,
    winBy,
    difficulty,
    category,
    modeId,
    solo,
    blueName: safeText(item.blueName, solo ? 'Player' : 'Blue Team'),
    redName: safeText(item.redName, solo ? 'Rope Monster' : 'Red Team'),
    blueScore: toCount(item.blueScore),
    redScore: toCount(item.redScore),
    totalCorrect: toCount(item.totalCorrect),
    totalWrong: toCount(item.totalWrong),
    roundsPlayed: toCount(item.roundsPlayed),
    perfectRounds: toCount(item.perfectRounds),
    ropePosition: Number.isFinite(rawRope) ? clampRope(rawRope) : 50,
  };
}

export function normalizeTugProgress(saved) {
  const fallback = createDefaultTugProgress();
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

  const merged = {
    ...fallback,
    version: 1,
    lastDifficulty: DIFFICULTY_IDS.includes(saved.lastDifficulty) ? saved.lastDifficulty : 'easy',
    lastCategory: CATEGORY_IDS.includes(saved.lastCategory) ? saved.lastCategory : 'mixed',
    lastMode: MODE_IDS.includes(saved.lastMode) ? saved.lastMode : 'two-teams',
    gamesPlayed: toCount(saved.gamesPlayed),
    blueWins: toCount(saved.blueWins),
    redWins: toCount(saved.redWins),
    draws: toCount(saved.draws),
    soloGames: toCount(saved.soloGames),
    soloWins: toCount(saved.soloWins),
    totalCorrect: toCount(saved.totalCorrect),
    totalWrong: toCount(saved.totalWrong),
    totalRounds: toCount(saved.totalRounds),
    perfectRounds: toCount(saved.perfectRounds),
    ropeWins: toCount(saved.ropeWins),
    expertWins: toCount(saved.expertWins),
    bestScore: toCount(saved.bestScore),
    bestCorrectInMatch: toCount(saved.bestCorrectInMatch),
    difficultyCounts: emptyDifficultyCounts(),
    achievements:
      saved.achievements &&
      typeof saved.achievements === 'object' &&
      !Array.isArray(saved.achievements)
        ? saved.achievements
        : {},
    recentMatches: Array.isArray(saved.recentMatches)
      ? saved.recentMatches
          .map(normalizeRecentMatch)
          .filter(Boolean)
          .slice(0, 6)
      : [],
  };

  DIFFICULTY_IDS.forEach((id) => {
    merged.difficultyCounts[id] = toCount(saved.difficultyCounts?.[id]);
  });

  return merged;
}

export function loadTugProgress() {
  return normalizeTugProgress(readStoredJSON(TUG_PROGRESS_KEY));
}

export function saveTugProgress(progress) {
  writeStoredJSON(TUG_PROGRESS_KEY, progress);
}

export function clearTugProgress() {
  removeStoredItem(TUG_PROGRESS_KEY);
}

export function isFresh(progress) {
  return (progress?.gamesPlayed ?? 0) === 0;
}

/* ------------------------------------------------ progress adapter actions
   Called by useGameProgress through this game's config. Each returns
   `{ next, earned?, summary? }` so the shared hook only handles persistence. */

export function startMatch(state, { difficulty, category, modeId } = {}) {
  return {
    next: {
      ...state,
      lastDifficulty: DIFFICULTY_IDS.includes(difficulty) ? difficulty : state.lastDifficulty,
      lastCategory: CATEGORY_IDS.includes(category) ? category : state.lastCategory,
      lastMode: MODE_IDS.includes(modeId) ? modeId : state.lastMode,
    },
  };
}

export function recordMatch(state, payload = {}) {
  const winner = ['blue', 'red', 'draw'].includes(payload.winner) ? payload.winner : 'draw';
  const difficulty = DIFFICULTY_IDS.includes(payload.difficulty)
    ? payload.difficulty
    : state.lastDifficulty;
  const category = CATEGORY_IDS.includes(payload.category) ? payload.category : state.lastCategory;
  const modeId = MODE_IDS.includes(payload.modeId) ? payload.modeId : state.lastMode;
  const isSolo = modeId === 'single-player' || payload.solo === true;
  const blueScore = toCount(payload.blueScore);
  const redScore = toCount(payload.redScore);
  const totalCorrect = isSolo
    ? Math.max(toCount(payload.totalCorrect), blueScore)
    : Math.max(toCount(payload.totalCorrect), blueScore + redScore);
  const totalWrong = toCount(payload.totalWrong);
  const roundsPlayed = toCount(payload.roundsPlayed);
  const perfectRounds = toCount(payload.perfectRounds);
  const winBy = winner === 'draw' ? 'draw' : payload.winBy === 'rope' ? 'rope' : 'rounds';
  const rawRope = Number(payload.ropePosition);
  const ropePosition = Number.isFinite(rawRope) ? clampRope(rawRope) : 50;
  const blueName = safeText(payload.blueName, isSolo ? 'Player' : 'Blue Team');
  const redName = safeText(payload.redName, isSolo ? 'Rope Monster' : 'Red Team');
  const playerWon = isSolo ? winner === 'blue' : winner !== 'draw';
  const counts = {
    ...emptyDifficultyCounts(),
    ...(state.difficultyCounts ?? {}),
  };
  counts[difficulty] = toCount(counts[difficulty]) + 1;

  const match = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: dateKey(),
    winner,
    winBy,
    difficulty,
    category,
    modeId,
    solo: isSolo,
    blueName,
    redName,
    blueScore,
    redScore,
    totalCorrect,
    totalWrong,
    roundsPlayed,
    perfectRounds,
    ropePosition,
  };

  const next = {
    ...state,
    lastDifficulty: difficulty,
    lastCategory: category,
    lastMode: modeId,
    gamesPlayed: toCount(state.gamesPlayed) + 1,
    blueWins: toCount(state.blueWins) + (!isSolo && winner === 'blue' ? 1 : 0),
    redWins: toCount(state.redWins) + (!isSolo && winner === 'red' ? 1 : 0),
    draws: toCount(state.draws) + (!isSolo && winner === 'draw' ? 1 : 0),
    soloGames: toCount(state.soloGames) + (isSolo ? 1 : 0),
    soloWins: toCount(state.soloWins) + (isSolo && playerWon ? 1 : 0),
    totalCorrect: toCount(state.totalCorrect) + totalCorrect,
    totalWrong: toCount(state.totalWrong) + totalWrong,
    totalRounds: toCount(state.totalRounds) + roundsPlayed,
    perfectRounds: toCount(state.perfectRounds) + perfectRounds,
    ropeWins: toCount(state.ropeWins) + (winBy === 'rope' && playerWon ? 1 : 0),
    expertWins: toCount(state.expertWins) + (difficulty === 'expert' && playerWon ? 1 : 0),
    bestScore: Math.max(toCount(state.bestScore), blueScore, redScore),
    bestCorrectInMatch: Math.max(toCount(state.bestCorrectInMatch), totalCorrect),
    difficultyCounts: counts,
    achievements:
      state.achievements && typeof state.achievements === 'object' && !Array.isArray(state.achievements)
        ? { ...state.achievements }
        : {},
    recentMatches: [match, ...(Array.isArray(state.recentMatches) ? state.recentMatches : [])].slice(
      0,
      6
    ),
  };

  const earned = awardAchievements(next, findNewTugAchievements);
  const summary = {
    newAchievements: earned,
    gamesPlayed: next.gamesPlayed,
    blueWins: next.blueWins,
    redWins: next.redWins,
    draws: next.draws,
    soloGames: next.soloGames,
    soloWins: next.soloWins,
    bestScore: next.bestScore,
    totalCorrect: next.totalCorrect,
    totalWrong: next.totalWrong,
  };

  return { next, earned, summary };
}

export const TUG_PROGRESS = {
  key: TUG_PROGRESS_KEY,
  createDefault: createDefaultTugProgress,
  normalize: normalizeTugProgress,
  load: loadTugProgress,
  save: saveTugProgress,
  clear: clearTugProgress,
  isFresh,
  startMatch,
  recordMatch,
  achievements: TUG_ACHIEVEMENTS,
  difficulties: DIFFICULTIES,
};
