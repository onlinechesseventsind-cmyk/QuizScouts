import {
  readStoredJSON,
  removeStoredItem,
  toCount,
  writeStoredJSON,
} from '../../utils/storage';
import { dateKey } from '../../utils/gameHelpers';
import { awardAchievements } from '../progressHelpers';
import { MIX_ACHIEVEMENTS, findNewMixAchievements } from './achievements';
import { DIFFICULTIES, DIFFICULTY_IDS, MODE_IDS } from './gameData';
import { isSoloWin } from './gameLogic';

/**
 * Emoji Word Mix keeps its own saved progress under its own key, so playing
 * it never changes Hanuman's Word Jump, Fruit Catcher Math or Tug of War data.
 */
export const MIX_PROGRESS_KEY = 'littlelearners.progress.emoji-word-mix.v1';

function emptyDifficultyCounts() {
  const counts = {};
  DIFFICULTY_IDS.forEach((id) => {
    counts[id] = 0;
  });
  return counts;
}

export function createDefaultMixProgress() {
  return {
    version: 1,
    lastDifficulty: 'medium',
    lastMode: 'two-teams',
    gamesPlayed: 0,
    blueWins: 0,
    redWins: 0,
    draws: 0,
    soloGames: 0,
    soloWins: 0,
    hardWins: 0,
    totalCorrect: 0,
    totalWrong: 0,
    totalRounds: 0,
    perfectRounds: 0,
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
  const difficulty = DIFFICULTY_IDS.includes(item.difficulty) ? item.difficulty : 'medium';
  const modeId = MODE_IDS.includes(item.modeId) ? item.modeId : 'two-teams';
  const isSolo = modeId === 'single-player' || item.solo === true;
  const winner = ['blue', 'red', 'draw', 'solo'].includes(item.winner)
    ? item.winner
    : isSolo
      ? 'solo'
      : 'draw';
  const blueScore = toCount(item.blueScore);
  const redScore = toCount(item.redScore);
  const totalCorrect = toCount(item.totalCorrect);
  const roundsPlayed = toCount(item.roundsPlayed);

  return {
    id:
      typeof item.id === 'string' || typeof item.id === 'number'
        ? String(item.id)
        : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: typeof item.date === 'string' ? item.date : null,
    winner,
    difficulty,
    modeId,
    solo: isSolo,
    soloWon: isSolo
      ? typeof item.soloWon === 'boolean'
        ? item.soloWon
        : isSoloWin(totalCorrect || blueScore, roundsPlayed)
      : false,
    blueName: safeText(item.blueName, isSolo ? 'Solo Mixer' : 'Blue Team'),
    redName: safeText(item.redName, isSolo ? 'Solo Mixer' : 'Red Team'),
    blueScore,
    redScore,
    totalCorrect,
    totalWrong: toCount(item.totalWrong),
    roundsPlayed,
    perfectRounds: toCount(item.perfectRounds),
  };
}

export function normalizeMixProgress(saved) {
  const fallback = createDefaultMixProgress();
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return fallback;

  const merged = {
    ...fallback,
    version: 1,
    lastDifficulty: DIFFICULTY_IDS.includes(saved.lastDifficulty) ? saved.lastDifficulty : 'medium',
    lastMode: MODE_IDS.includes(saved.lastMode) ? saved.lastMode : 'two-teams',
    gamesPlayed: toCount(saved.gamesPlayed),
    blueWins: toCount(saved.blueWins),
    redWins: toCount(saved.redWins),
    draws: toCount(saved.draws),
    soloGames: toCount(saved.soloGames),
    soloWins: toCount(saved.soloWins),
    hardWins: toCount(saved.hardWins),
    totalCorrect: toCount(saved.totalCorrect),
    totalWrong: toCount(saved.totalWrong),
    totalRounds: toCount(saved.totalRounds),
    perfectRounds: toCount(saved.perfectRounds),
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
      ? saved.recentMatches.map(normalizeRecentMatch).filter(Boolean).slice(0, 6)
      : [],
  };

  DIFFICULTY_IDS.forEach((id) => {
    merged.difficultyCounts[id] = toCount(saved.difficultyCounts?.[id]);
  });

  return merged;
}

export function loadMixProgress() {
  return normalizeMixProgress(readStoredJSON(MIX_PROGRESS_KEY));
}

export function saveMixProgress(progress) {
  writeStoredJSON(MIX_PROGRESS_KEY, progress);
}

export function clearMixProgress() {
  removeStoredItem(MIX_PROGRESS_KEY);
}

export function isFresh(progress) {
  return (progress?.gamesPlayed ?? 0) === 0;
}

/* ------------------------------------------------ progress adapter actions
   Called by useGameProgress through this game's config. Each returns
   `{ next, earned?, summary? }` so the shared hook only handles persistence. */

export function startMatch(state, { difficulty, modeId } = {}) {
  return {
    next: {
      ...state,
      lastDifficulty: DIFFICULTY_IDS.includes(difficulty) ? difficulty : state.lastDifficulty,
      lastMode: MODE_IDS.includes(modeId) ? modeId : state.lastMode,
    },
  };
}

export function recordMatch(state, payload = {}) {
  const difficulty = DIFFICULTY_IDS.includes(payload.difficulty)
    ? payload.difficulty
    : state.lastDifficulty;
  const modeId = MODE_IDS.includes(payload.modeId) ? payload.modeId : state.lastMode;
  const isSolo = modeId === 'single-player' || payload.solo === true;
  const winner = isSolo
    ? 'solo'
    : ['blue', 'red', 'draw'].includes(payload.winner)
      ? payload.winner
      : 'draw';
  const blueScore = toCount(payload.blueScore);
  const redScore = toCount(payload.redScore);
  const totalCorrect = Math.max(toCount(payload.totalCorrect), blueScore + redScore);
  const totalWrong = toCount(payload.totalWrong);
  const roundsPlayed = toCount(payload.roundsPlayed);
  const perfectRounds = toCount(payload.perfectRounds);
  const soloWon = isSolo
    ? typeof payload.soloWon === 'boolean'
      ? payload.soloWon
      : isSoloWin(totalCorrect || blueScore, roundsPlayed)
    : false;
  const blueName = safeText(payload.blueName, isSolo ? 'Solo Mixer' : 'Blue Team');
  const redName = safeText(payload.redName, isSolo ? 'Solo Mixer' : 'Red Team');

  const counts = {
    ...emptyDifficultyCounts(),
    ...(state.difficultyCounts ?? {}),
  };
  counts[difficulty] = toCount(counts[difficulty]) + 1;

  const match = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: dateKey(),
    winner,
    difficulty,
    modeId,
    solo: isSolo,
    soloWon,
    blueName,
    redName,
    blueScore,
    redScore,
    totalCorrect,
    totalWrong,
    roundsPlayed,
    perfectRounds,
  };

  const next = {
    ...state,
    lastDifficulty: difficulty,
    lastMode: modeId,
    gamesPlayed: toCount(state.gamesPlayed) + 1,
    blueWins: toCount(state.blueWins) + (!isSolo && winner === 'blue' ? 1 : 0),
    redWins: toCount(state.redWins) + (!isSolo && winner === 'red' ? 1 : 0),
    draws: toCount(state.draws) + (!isSolo && winner === 'draw' ? 1 : 0),
    soloGames: toCount(state.soloGames) + (isSolo ? 1 : 0),
    soloWins: toCount(state.soloWins) + (isSolo && soloWon ? 1 : 0),
    hardWins:
      toCount(state.hardWins) +
      (difficulty === 'hard' && (isSolo ? soloWon : winner !== 'draw') ? 1 : 0),
    totalCorrect: toCount(state.totalCorrect) + totalCorrect,
    totalWrong: toCount(state.totalWrong) + totalWrong,
    totalRounds: toCount(state.totalRounds) + roundsPlayed,
    perfectRounds: toCount(state.perfectRounds) + perfectRounds,
    bestScore: Math.max(toCount(state.bestScore), blueScore, redScore),
    bestCorrectInMatch: Math.max(toCount(state.bestCorrectInMatch), totalCorrect),
    difficultyCounts: counts,
    achievements:
      state.achievements &&
      typeof state.achievements === 'object' &&
      !Array.isArray(state.achievements)
        ? { ...state.achievements }
        : {},
    recentMatches: [match, ...(Array.isArray(state.recentMatches) ? state.recentMatches : [])].slice(
      0,
      6
    ),
  };

  const earned = awardAchievements(next, findNewMixAchievements);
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

export const MIX_PROGRESS = {
  key: MIX_PROGRESS_KEY,
  createDefault: createDefaultMixProgress,
  normalize: normalizeMixProgress,
  load: loadMixProgress,
  save: saveMixProgress,
  clear: clearMixProgress,
  isFresh,
  startMatch,
  recordMatch,
  achievements: MIX_ACHIEVEMENTS,
  difficulties: DIFFICULTIES,
};
