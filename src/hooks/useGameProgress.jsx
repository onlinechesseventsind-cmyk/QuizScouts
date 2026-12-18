import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import {
  clearFruitProgress,
  clearProgress,
  createDefaultFruitProgress,
  createDefaultProgress,
  loadFruitProgress,
  loadProgress,
  saveFruitProgress,
  saveProgress,
} from '../utils/storage';
import { dateKey, daysBetween } from '../utils/gameHelpers';
import { findNewAchievements, findNewFruitAchievements } from '../data/achievements';
import { MAX_LEVEL } from '../data/levels';

/**
 * One source of truth for saved progress.
 * Every action writes to LocalStorage immediately, so progress survives a
 * closed tab or a refreshed browser without any account.
 *
 * Hanuman's Word Jump keeps its original data shape under
 * `littlelearners.progress.v1`. Fruit Catcher Math lives in a completely
 * separate slice under its own key, so neither game can overwrite the other.
 */

const ProgressContext = createContext(null);

function awardAchievements(next) {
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

function awardFruitAchievements(next) {
  const fresh = findNewFruitAchievements(next);
  if (!fresh.length) return [];
  const stamp = new Date().toISOString();
  const achievements = { ...next.achievements };
  fresh.forEach((achievement) => {
    achievements[achievement.id] = stamp;
  });
  next.achievements = achievements;
  return fresh;
}

function growStreak(streak) {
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

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const latest = useRef(progress);

  const commit = useCallback((updater) => {
    const next = updater(latest.current);
    latest.current = next;
    saveProgress(next);
    setProgress(next);
    return next;
  }, []);

  /** Called whenever a round starts: remembers the level and grows the streak. */
  const startSession = useCallback(
    (levelId) => {
      let earned = [];
      commit((current) => {
        const next = { ...current, lastLevel: levelId, streak: { ...current.streak } };
        const today = dateKey();
        if (next.streak.lastDate !== today) {
          const gap = daysBetween(next.streak.lastDate, today);
          const count = gap === 1 ? next.streak.count + 1 : 1;
          next.streak = {
            count,
            best: Math.max(next.streak.best || 0, count),
            lastDate: today,
          };
        }
        earned = awardAchievements(next);
        return next;
      });
      return earned;
    },
    [commit]
  );

  /** Called once for every word the child spells. */
  const recordWord = useCallback(
    ({ stars, coins, mistakes }) => {
      let earned = [];
      commit((current) => {
        const next = {
          ...current,
          totalWords: current.totalWords + 1,
          totalStars: current.totalStars + stars,
          totalCoins: current.totalCoins + coins,
          totalMistakes: current.totalMistakes + mistakes,
        };
        earned = awardAchievements(next);
        return next;
      });
      return earned;
    },
    [commit]
  );

  /** Called when all words in a round are finished. */
  const completeRound = useCallback(
    ({ levelId, stars, words, mistakes, perfect, bonusCoins = 0 }) => {
      let summary = {
        newAchievements: [],
        unlockedLevel: null,
        nextLevel: levelId < MAX_LEVEL ? levelId + 1 : null,
        previousBest: 0,
        isNewBest: false,
      };

      commit((current) => {
        const next = {
          ...current,
          best: { ...current.best },
          streak: { ...current.streak },
        };
        const today = dateKey();
        const previous = next.best[levelId] ?? { stars: 0, rounds: 0, words: 0, date: null };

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
          ...next.recentRounds,
        ].slice(0, 6);

        const newAchievements = awardAchievements(next);

        summary = {
          newAchievements,
          unlockedLevel,
          nextLevel: levelId < MAX_LEVEL ? levelId + 1 : null,
          previousBest: previous.stars,
          isNewBest: stars > previous.stars,
        };

        return next;
      });

      return summary;
    },
    [commit]
  );

  /** Grown-up option: open every level at once. */
  const unlockAllLevels = useCallback(() => {
    commit((current) => ({
      ...current,
      unlockedLevels: MAX_LEVEL,
      allLevelsUnlocked: true,
    }));
  }, [commit]);

  /* ------------------------------------------------ Fruit Catcher Math */

  const [fruitProgress, setFruitProgress] = useState(loadFruitProgress);
  const fruitLatest = useRef(fruitProgress);

  const commitFruit = useCallback((updater) => {
    const next = updater(fruitLatest.current);
    fruitLatest.current = next;
    saveFruitProgress(next);
    setFruitProgress(next);
    return next;
  }, []);

  /** Remember the chosen mode and level and grow the fruit streak. */
  const startFruitSession = useCallback(
    ({ modeId, levelId }) => {
      let earned = [];
      commitFruit((current) => {
        const next = {
          ...current,
          lastMode: modeId || current.lastMode,
          lastLevel: levelId || current.lastLevel,
          streak: growStreak(current.streak),
        };
        earned = awardFruitAchievements(next);
        return next;
      });
      return earned;
    },
    [commitFruit]
  );

  /** Called once for every challenge the child completes. */
  const recordFruitChallenge = useCallback(
    ({ modeId, levelId, stars = 1, coins = 0, caught = 0, wrong = 0, missed = 0, hintUsed = false }) => {
      let earned = [];
      commitFruit((current) => {
        const next = {
          ...current,
          totalChallenges: current.totalChallenges + 1,
          totalStars: current.totalStars + Math.max(0, stars),
          totalCoins: current.totalCoins + Math.max(0, coins),
          totalFruits: current.totalFruits + Math.max(0, caught) + Math.max(0, wrong),
          totalCorrect: current.totalCorrect + Math.max(0, caught),
          totalWrongCatches: current.totalWrongCatches + Math.max(0, wrong),
          perfectChallenges:
            current.perfectChallenges + (wrong === 0 && missed === 0 ? 1 : 0),
          modeCounts: {
            ...current.modeCounts,
            [modeId]: (current.modeCounts?.[modeId] ?? 0) + 1,
          },
          lastMode: modeId || current.lastMode,
          lastLevel: levelId || current.lastLevel,
        };
        earned = awardFruitAchievements(next);
        return next;
      });
      return { newAchievements: earned };
    },
    [commitFruit]
  );

  /** Called when all challenges in a fruit-garden level run are finished. */
  const completeFruitRun = useCallback(
    ({ levelId, modeId, stars, score, fruits = 0, correct = 0, wrong = 0, perfect = false }) => {
      let summary = {
        newAchievements: [],
        unlockedLevel: null,
        nextLevel: levelId < MAX_LEVEL ? levelId + 1 : null,
        previousBest: 0,
        isNewBest: false,
        totalStars: fruitLatest.current.totalStars,
        totalCoins: fruitLatest.current.totalCoins,
        bestScore: fruitLatest.current.bestScore,
      };

      commitFruit((current) => {
        const today = dateKey();
        const previous = current.best[levelId] ?? {
          stars: 0,
          runs: 0,
          score: 0,
          fruits: 0,
          date: null,
        };
        const cappedStars = Math.min(Math.max(0, stars), 9);
        const next = {
          ...current,
          best: { ...current.best },
          streak: { ...current.streak },
        };

        next.levelCompletions = current.levelCompletions + 1;
        next.bestScore = Math.max(current.bestScore, Math.max(0, Math.round(score || 0)));

        next.best[levelId] = {
          stars: Math.max(previous.stars, cappedStars),
          runs: previous.runs + 1,
          score: Math.max(previous.score, Math.max(0, Math.round(score || 0))),
          fruits: previous.fruits + Math.max(0, fruits),
          date: today,
        };

        let unlockedLevel = null;
        if (levelId < MAX_LEVEL && next.unlockedLevels < levelId + 1) {
          next.unlockedLevels = Math.min(levelId + 1, MAX_LEVEL);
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
          ...current.recentRuns,
        ].slice(0, 6);

        const newAchievements = awardFruitAchievements(next);

        summary = {
          newAchievements,
          unlockedLevel,
          nextLevel: levelId < MAX_LEVEL ? levelId + 1 : null,
          previousBest: previous.stars,
          isNewBest: cappedStars > previous.stars,
          totalStars: next.totalStars,
          totalCoins: next.totalCoins,
          bestScore: next.bestScore,
        };

        return next;
      });

      return summary;
    },
    [commitFruit]
  );

  /** Grown-up option for Fruit Catcher Math: open every level at once. */
  const unlockAllFruitLevels = useCallback(() => {
    commitFruit((current) => ({
      ...current,
      unlockedLevels: MAX_LEVEL,
      allLevelsUnlocked: true,
    }));
  }, [commitFruit]);

  /** Clears saved progress for every game on this device. */
  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    latest.current = fresh;
    clearProgress();
    setProgress(fresh);

    const freshFruit = createDefaultFruitProgress();
    fruitLatest.current = freshFruit;
    clearFruitProgress();
    setFruitProgress(freshFruit);
  }, []);

  const value = useMemo(
    () => ({
      progress,
      startSession,
      recordWord,
      completeRound,
      unlockAllLevels,
      fruitProgress,
      startFruitSession,
      recordFruitChallenge,
      completeFruitRun,
      unlockAllFruitLevels,
      resetProgress,
    }),
    [
      progress,
      startSession,
      recordWord,
      completeRound,
      unlockAllLevels,
      fruitProgress,
      startFruitSession,
      recordFruitChallenge,
      completeFruitRun,
      unlockAllFruitLevels,
      resetProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useGameProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useGameProgress must be used inside a <ProgressProvider>');
  return context;
}
