import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { FRUIT_GAME, HANUMAN_GAME, PLAYABLE_GAMES } from '../games/registry';

/**
 * One source of truth for saved progress.
 *
 * This hook is game-agnostic: it loads, saves and resets a separate progress
 * slice for every playable game in the registry using that game's own
 * `progress` adapter (`createDefault`, `normalize`, `load`, `save`, `clear`
 * and action functions). Adding a game to the registry is all that is needed
 * for its progress to be tracked and reset with the rest.
 *
 * Named helpers (startSession, recordWord, completeRound, fruitProgress, …)
 * stay on the context so existing game screens keep working. New games can
 * use `gameProgress[gameId]` and `runAction(gameId, actionName, payload)`.
 */

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [gameProgress, setGameProgress] = useState(() => {
    const initial = {};
    PLAYABLE_GAMES.forEach((game) => {
      initial[game.id] = game.progress.load();
    });
    return initial;
  });
  const latest = useRef(gameProgress);

  /**
   * Run one adapter action for a game and persist the returned `next` state.
   * The adapter returns `{ next, earned?, summary? }`; that outcome is passed
   * straight back so callers can read fresh badges or round summaries.
   */
  const runAction = useCallback((gameId, actionName, ...args) => {
    const game = PLAYABLE_GAMES.find((item) => item.id === gameId);
    const adapter = game?.progress;
    const current = latest.current[gameId];
    if (!adapter || !current || typeof adapter[actionName] !== 'function') return {};

    const outcome = adapter[actionName](current, ...args) ?? {};
    const next = outcome.next ?? current;
    const nextAll = { ...latest.current, [gameId]: next };

    latest.current = nextAll;
    adapter.save(next);
    setGameProgress(nextAll);
    return outcome;
  }, []);

  /* ------------------------------------------------ Hanuman's Word Jump */

  /** Called whenever a round starts: remembers the level and grows the streak. */
  const startSession = useCallback(
    (levelId) => runAction(HANUMAN_GAME.id, 'startSession', levelId).earned ?? [],
    [runAction]
  );

  /** Called once for every word the child spells. */
  const recordWord = useCallback(
    (payload) => runAction(HANUMAN_GAME.id, 'recordStep', payload).earned ?? [],
    [runAction]
  );

  /** Called when all words in a round are finished. */
  const completeRound = useCallback(
    (payload) =>
      runAction(HANUMAN_GAME.id, 'completeRun', payload).summary ?? {
        newAchievements: [],
        unlockedLevel: null,
        nextLevel: null,
        previousBest: 0,
        isNewBest: false,
      },
    [runAction]
  );

  /** Grown-up option: open every level at once. */
  const unlockAllLevels = useCallback(() => {
    runAction(HANUMAN_GAME.id, 'unlockAll');
  }, [runAction]);

  /* ------------------------------------------------ Fruit Catcher Math */

  /** Remember the chosen mode and level and grow the fruit streak. */
  const startFruitSession = useCallback(
    (payload) => runAction(FRUIT_GAME.id, 'startSession', payload).earned ?? [],
    [runAction]
  );

  /** Called once for every challenge the child completes. */
  const recordFruitChallenge = useCallback(
    (payload) => ({
      newAchievements: runAction(FRUIT_GAME.id, 'recordStep', payload).earned ?? [],
    }),
    [runAction]
  );

  /** Called when all challenges in a fruit-garden level run are finished. */
  const completeFruitRun = useCallback(
    (payload) => runAction(FRUIT_GAME.id, 'completeRun', payload).summary ?? {},
    [runAction]
  );

  /** Grown-up option for Fruit Catcher Math: open every level at once. */
  const unlockAllFruitLevels = useCallback(() => {
    runAction(FRUIT_GAME.id, 'unlockAll');
  }, [runAction]);

  /* ------------------------------------------------ Shared actions */

  /** Clears saved progress for every game on this device. */
  const resetProgress = useCallback(() => {
    const nextAll = { ...latest.current };
    PLAYABLE_GAMES.forEach((game) => {
      const fresh = game.progress.createDefault();
      nextAll[game.id] = fresh;
      game.progress.clear();
    });
    latest.current = nextAll;
    setGameProgress(nextAll);
  }, []);

  const value = useMemo(
    () => ({
      // Generic, registry-driven API for any current or future game
      gameProgress,
      runAction,

      // Hanuman's Word Jump (explicit aliases kept for existing screens)
      progress: gameProgress[HANUMAN_GAME.id],
      startSession,
      recordWord,
      completeRound,
      unlockAllLevels,

      // Fruit Catcher Math (explicit aliases kept for existing screens)
      fruitProgress: gameProgress[FRUIT_GAME.id],
      startFruitSession,
      recordFruitChallenge,
      completeFruitRun,
      unlockAllFruitLevels,

      resetProgress,
    }),
    [
      gameProgress,
      runAction,
      startSession,
      recordWord,
      completeRound,
      unlockAllLevels,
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
