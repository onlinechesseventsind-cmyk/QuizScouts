import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import {
  CATEGORY_IDS,
  DEFAULT_SETTINGS,
  DIFFICULTY_IDS,
  MODE_IDS,
  TUG_GAME_ID,
  defaultNamesForMode,
} from './gameData';
import { TUG_PROGRESS } from './progress';
import HowToPlayModal from './HowToPlayModal';
import TugCompleteScreen from './TugCompleteScreen';
import TugGameplay from './TugGameplay';
import TugSetupScreen from './TugSetupScreen';
import TugStartScreen from './TugStartScreen';
import './tug-of-war.css';

function settingsFromProgress(progress) {
  const modeId = MODE_IDS.includes(progress.lastMode) ? progress.lastMode : DEFAULT_SETTINGS.modeId;
  const names = defaultNamesForMode(modeId);
  return {
    ...DEFAULT_SETTINGS,
    modeId,
    blueName: names.blueName,
    redName: names.redName,
    difficulty: DIFFICULTY_IDS.includes(progress.lastDifficulty)
      ? progress.lastDifficulty
      : DEFAULT_SETTINGS.difficulty,
    category: CATEGORY_IDS.includes(progress.lastCategory)
      ? progress.lastCategory
      : DEFAULT_SETTINGS.category,
  };
}

/**
 * Tug of War: Mathematics — game controller.
 * Stages: home → setup → play → complete. Progress is saved through the shared
 * registry-driven useGameProgress hook under this game's own storage key.
 */
export default function TugOfWarMath() {
  const navigate = useNavigate();
  const { gameProgress, runAction } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();
  const progress = gameProgress[TUG_GAME_ID] ?? TUG_PROGRESS.createDefault();

  const [stage, setStage] = useState('home');
  const [draftSettings, setDraftSettings] = useState(() => settingsFromProgress(progress));
  const [matchSettings, setMatchSettings] = useState(() => settingsFromProgress(progress));
  const [matchKey, setMatchKey] = useState(0);
  const [result, setResult] = useState(null);
  const [howToOpen, setHowToOpen] = useState(false);
  const [focusDifficulty, setFocusDifficulty] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Tug of War: Mathematics · Little Learners';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [stage]);

  const closeHowTo = useCallback(() => setHowToOpen(false), []);
  const handleFocusHandled = useCallback(() => setFocusDifficulty(false), []);

  const openSetup = useCallback(
    (shouldFocusDifficulty = false) => {
      setDraftSettings(settingsFromProgress(progress));
      setFocusDifficulty(shouldFocusDifficulty);
      setResult(null);
      play('click');
      setStage('setup');
    },
    [play, progress]
  );

  const beginMatch = useCallback(
    (settings) => {
      runAction(TUG_GAME_ID, 'startMatch', {
        difficulty: settings.difficulty,
        category: settings.category,
        modeId: settings.modeId,
      });
      setDraftSettings(settings);
      setMatchSettings(settings);
      setResult(null);
      setMatchKey((value) => value + 1);
      play('click');
      setStage('play');
    },
    [play, runAction]
  );

  const handleComplete = useCallback(
    (outcome) => {
      const { earned } = runAction(TUG_GAME_ID, 'recordMatch', outcome);
      setResult({ ...outcome, earned: earned ?? [] });
      setStage('complete');
      play('celebrate');
    },
    [play, runAction]
  );

  const handlePlayAgain = useCallback(() => {
    beginMatch(matchSettings);
  }, [beginMatch, matchSettings]);

  const handleChangeDifficulty = useCallback(() => {
    play('click');
    setDraftSettings(matchSettings);
    setResult(null);
    setFocusDifficulty(true);
    setStage('setup');
  }, [matchSettings, play]);

  const goExit = useCallback(() => {
    setHowToOpen(false);
    navigate('/games');
  }, [navigate]);

  const goHomePage = useCallback(() => {
    play('click');
    navigate('/');
  }, [navigate, play]);

  return (
    <div className="tow-root">
      {stage === 'home' && (
        <TugStartScreen
          progress={progress}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onStart={() => openSetup(false)}
          onHowTo={() => {
            play('click');
            setHowToOpen(true);
          }}
          onSelectDifficulty={() => openSetup(true)}
          onExit={goExit}
        />
      )}

      {stage === 'setup' && (
        <TugSetupScreen
          initialSettings={draftSettings}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onStart={beginMatch}
          onBack={() => {
            play('click');
            setFocusDifficulty(false);
            setStage('home');
          }}
          onExit={goExit}
          focusDifficulty={focusDifficulty}
          onFocusHandled={handleFocusHandled}
        />
      )}

      {stage === 'play' && (
        <TugGameplay
          key={matchKey}
          settings={matchSettings}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onExit={goExit}
          onComplete={handleComplete}
        />
      )}

      {stage === 'complete' && result && (
        <TugCompleteScreen
          result={result}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onPlayAgain={handlePlayAgain}
          onChangeDifficulty={handleChangeDifficulty}
          onHome={goHomePage}
          onExit={goExit}
        />
      )}

      {howToOpen && <HowToPlayModal onClose={closeHowTo} />}
    </div>
  );
}
