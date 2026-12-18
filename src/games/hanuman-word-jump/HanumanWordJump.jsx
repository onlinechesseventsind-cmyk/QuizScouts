import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAX_LEVEL, getLevel } from '../../data/levels';
import { useGameProgress } from '../../hooks/useGameProgress';
import GameStart from './GameStart';
import LevelSelection from './LevelSelection';
import Gameplay from './Gameplay';
import GameComplete from './GameComplete';
import './game.css';
import './gameplay.css';

const clampLevel = (value) => Math.min(Math.max(Number(value) || 1, 1), MAX_LEVEL);

/**
 * Hanuman's Word Jump — game controller.
 * Stages: start -> levels -> play -> complete
 * All screens are small components; rules live in gameLogic.js.
 */
export default function HanumanWordJump() {
  const navigate = useNavigate();
  const { progress } = useGameProgress();

  const [stage, setStage] = useState('start');
  const [levelId, setLevelId] = useState(() => clampLevel(progress.lastLevel || 1));
  const [roundId, setRoundId] = useState(0);
  const [result, setResult] = useState(null);

  // Give the browser tab a fitting title while the game is open.
  useEffect(() => {
    const previous = document.title;
    document.title = "Hanuman's Word Jump · Little Learners";
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [stage]);

  const goStart = () => {
    setResult(null);
    setStage('start');
  };

  const goLevels = () => {
    setResult(null);
    setStage('levels');
  };

  const beginLevel = useCallback((id) => {
    setLevelId(clampLevel(id));
    setResult(null);
    setRoundId((value) => value + 1);
    setStage('play');
  }, []);

  const handleComplete = useCallback((summary) => {
    setResult(summary);
    setStage('complete');
  }, []);

  const level = getLevel(levelId);

  return (
    <div className="game-page">
      {stage === 'start' && (
        <GameStart
          onStart={() => beginLevel(progress.lastLevel || 1)}
          onChooseLevel={goLevels}
          onExit={() => navigate('/games')}
        />
      )}

      {stage === 'levels' && (
        <LevelSelection onPick={beginLevel} onBack={goStart} onExit={() => navigate('/games')} />
      )}

      {stage === 'play' && (
        <Gameplay
          key={`${level.id}-${roundId}`}
          level={level}
          onExit={goLevels}
          onComplete={handleComplete}
          onHome={() => navigate('/')}
        />
      )}

      {stage === 'complete' && result && (
        <GameComplete
          result={result}
          level={level}
          onNextLevel={() => beginLevel(level.id + 1)}
          onReplay={() => beginLevel(level.id)}
          onChooseLevel={goLevels}
          onHome={() => navigate('/')}
        />
      )}
    </div>
  );
}
