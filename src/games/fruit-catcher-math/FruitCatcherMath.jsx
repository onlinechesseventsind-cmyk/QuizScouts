import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import {
  MAX_FRUIT_LEVEL,
  MODES,
  clampFruitLevel,
  getFruitLevel,
  getFruitMode,
} from './fruitData';
import GameIntro from './GameIntro';
import ModeSelection from './ModeSelection';
import LevelSelection from './LevelSelection';
import Gameplay from './Gameplay';
import GameComplete from './GameComplete';
import './fruit-catcher.css';

/**
 * Fruit Catcher Math — game controller.
 * Stages: start -> modes -> levels -> play -> complete
 * Progress and rewards are saved through the shared useGameProgress hook
 * (under the game's own storage key), and the screens live in small files.
 */
export default function FruitCatcherMath() {
  const navigate = useNavigate();
  const {
    fruitProgress,
    unlockAllFruitLevels,
  } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();

  const initialMode = MODES.some((mode) => mode.id === fruitProgress.lastMode)
    ? fruitProgress.lastMode
    : 'counting';
  const initialLevel = Math.min(
    clampFruitLevel(fruitProgress.lastLevel || 1),
    Math.max(1, fruitProgress.unlockedLevels || 1)
  );

  const [stage, setStage] = useState('start');
  const [modeId, setModeId] = useState(initialMode);
  const [levelId, setLevelId] = useState(initialLevel);
  const [run, setRun] = useState({ modeId: initialMode, levelId: initialLevel, key: 0 });
  const [result, setResult] = useState(null);
  const runCounter = useRef(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Fruit Catcher Math · Little Learners';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [stage]);

  const goStart = useCallback(() => {
    setResult(null);
    setStage('start');
  }, []);

  const goModes = useCallback(() => {
    setResult(null);
    setStage('modes');
  }, []);

  const goLevels = useCallback(() => {
    setResult(null);
    setStage('levels');
  }, []);

  const beginLevel = useCallback(
    (requestedLevelId, requestedModeId) => {
      const nextLevelId = clampFruitLevel(requestedLevelId);
      const unlocked = Math.max(1, fruitProgress.unlockedLevels || 1);
      if (nextLevelId > unlocked) return;
      const nextModeId = MODES.some((mode) => mode.id === requestedModeId)
        ? requestedModeId
        : modeId;
      runCounter.current += 1;
      setModeId(nextModeId);
      setLevelId(nextLevelId);
      setRun({ modeId: nextModeId, levelId: nextLevelId, key: runCounter.current });
      setResult(null);
      setStage('play');
    },
    [fruitProgress.unlockedLevels, modeId]
  );

  const handleComplete = useCallback((summary) => {
    setResult(summary);
    setStage('complete');
  }, []);

  const handleRestart = useCallback(() => {
    beginLevel(run.levelId, run.modeId);
  }, [beginLevel, run.levelId, run.modeId]);

  const handleUnlockAll = useCallback(() => {
    unlockAllFruitLevels();
    play('unlock');
  }, [play, unlockAllFruitLevels]);

  const playNow = useCallback(
    (requestedModeId) => {
      const unlocked = Math.max(1, fruitProgress.unlockedLevels || 1);
      const targetLevel = Math.min(clampFruitLevel(levelId || 1), unlocked);
      beginLevel(targetLevel, requestedModeId || modeId);
    },
    [beginLevel, fruitProgress.unlockedLevels, levelId, modeId]
  );

  const selectLevelFor = useCallback(
    (requestedModeId) => {
      setModeId(requestedModeId || modeId);
      setStage('levels');
    },
    [modeId]
  );

  const runMode = getFruitMode(run.modeId);
  const runLevel = getFruitLevel(run.levelId);
  const pickedMode = getFruitMode(modeId);

  return (
    <div className="fcm-app">
      {stage === 'start' && (
        <GameIntro
          modeId={modeId}
          levelId={Math.min(clampFruitLevel(levelId || 1), Math.max(1, fruitProgress.unlockedLevels || 1))}
          fruitProgress={fruitProgress}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onSelectMode={setModeId}
          onPlayNow={playNow}
          onSelectLevel={selectLevelFor}
          onOpenModes={goModes}
          onExit={() => navigate('/games')}
        />
      )}

      {stage === 'modes' && (
        <ModeSelection
          modeId={modeId}
          fruitProgress={fruitProgress}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onPick={(pickedId) => {
            play('click');
            setModeId(pickedId);
            setStage('levels');
          }}
          onBack={goStart}
          onExit={() => navigate('/games')}
        />
      )}

      {stage === 'levels' && (
        <LevelSelection
          modeId={pickedMode.id}
          fruitProgress={fruitProgress}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onPick={(pickedLevelId) => beginLevel(pickedLevelId, modeId)}
          onUnlockAll={handleUnlockAll}
          onChangeMode={() => setStage('modes')}
          onBack={goStart}
          onExit={() => navigate('/games')}
        />
      )}

      {stage === 'play' && (
        <Gameplay
          key={`${run.modeId}-${run.levelId}-${run.key}`}
          mode={runMode}
          level={runLevel}
          onExit={goLevels}
          onComplete={handleComplete}
          onHome={() => navigate('/')}
          onRestart={handleRestart}
        />
      )}

      {stage === 'complete' && result && (
        <GameComplete
          result={result}
          level={getFruitLevel(result.levelId ?? run.levelId)}
          mode={getFruitMode(result.modeId ?? run.modeId)}
          onNextLevel={() => beginLevel((result.levelId ?? run.levelId) + 1, run.modeId)}
          onReplay={() => beginLevel(result.levelId ?? run.levelId, run.modeId)}
          onChooseLevel={goLevels}
          onHome={() => navigate('/')}
        />
      )}
    </div>
  );
}
