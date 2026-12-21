import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import {
  DEFAULT_SETTINGS,
  DIFFICULTY_IDS,
  MIX_GAME_ID,
  MODE_IDS,
  defaultNamesForMode,
} from './gameData';
import { MIX_PROGRESS } from './progress';
import HowToPlayModal from './HowToPlayModal';
import MixCompleteScreen from './MixCompleteScreen';
import MixGameplay from './MixGameplay';
import MixSetupScreen from './MixSetupScreen';
import MixStartScreen from './MixStartScreen';
import './emoji-word-mix.css';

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
  };
}

/**
 * Emoji Word Mix — game controller.
 * Stages: home → setup → play → complete. Progress is saved through the shared
 * registry-driven useGameProgress hook under this game's own storage key.
 */
export default function EmojiWordMix() {
  const navigate = useNavigate();
  const { gameProgress, runAction } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();
  const progress = gameProgress[MIX_GAME_ID] ?? MIX_PROGRESS.createDefault();

  const [stage, setStage] = useState('home');
  const [draftSettings, setDraftSettings] = useState(() => settingsFromProgress(progress));
  const [matchSettings, setMatchSettings] = useState(() => settingsFromProgress(progress));
  const [matchKey, setMatchKey] = useState(0);
  const [result, setResult] = useState(null);
  const [howToOpen, setHowToOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Emoji Word Mix · Little Learners';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [stage]);

  const closeHowTo = useCallback(() => setHowToOpen(false), []);

  const openSetup = useCallback(() => {
    setDraftSettings(settingsFromProgress(progress));
    setResult(null);
    play('click');
    setStage('setup');
  }, [play, progress]);

  const beginMatch = useCallback(
    (settings) => {
      runAction(MIX_GAME_ID, 'startMatch', {
        difficulty: settings.difficulty,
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
      const { earned } = runAction(MIX_GAME_ID, 'recordMatch', outcome);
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
    <div className="ew-root">
      {stage === 'home' && (
        <MixStartScreen
          progress={progress}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onStart={openSetup}
          onHowTo={() => {
            play('click');
            setHowToOpen(true);
          }}
          onSelectDifficulty={openSetup}
          onExit={goExit}
        />
      )}

      {stage === 'setup' && (
        <MixSetupScreen
          initialSettings={draftSettings}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onStart={beginMatch}
          onBack={() => {
            play('click');
            setStage('home');
          }}
          onExit={goExit}
        />
      )}

      {stage === 'play' && (
        <MixGameplay
          key={matchKey}
          settings={matchSettings}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onExit={goExit}
          onComplete={handleComplete}
        />
      )}

      {stage === 'complete' && result && (
        <MixCompleteScreen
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
