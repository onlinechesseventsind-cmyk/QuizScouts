import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';
import { useSound } from '../../hooks/useSound';
import { cancelSpeech, speakText } from '../../utils/gameHelpers';
import { getDifficulty, isSoloMode } from './gameData';
import {
  createMatchDeck,
  decideRoundWinner,
  decideWinner,
  isSoloWin,
  teamRoundStatus,
} from './gameLogic';
import MixStage from './MixStage';
import MixTeamPanel from './MixTeamPanel';
import MixTopBar from './MixTopBar';

/**
 * Emoji Word Mix — live two-sided gameplay.
 *
 * Each round shows one shared emoji puzzle on both sides. Both teams see the
 * same four word choices (in a different order per panel). The first team to
 * submit the correct word wins the round at once. A wrong pick locks only that
 * team and the answer stays hidden while the other team can still win it; the
 * answer is revealed only when the round resolves (correct pick, both wrong,
 * or the optional timer runs out). The next puzzle appears automatically.
 */
export default function MixGameplay({
  settings,
  soundOn,
  onToggleSound,
  onExit,
  onComplete,
}) {
  const { play } = useSound();
  const difficulty = getDifficulty(settings.difficulty);
  const isSolo = isSoloMode(settings.modeId);
  const timerStart = settings.timerOn ? difficulty.timerSeconds : null;

  const [deck] = useState(() => createMatchDeck(settings.difficulty, settings.rounds));
  const [roundIndex, setRoundIndex] = useState(0);
  const puzzle = deck[roundIndex];

  const [blueChoice, setBlueChoice] = useState(null);
  const [redChoice, setRedChoice] = useState(null);
  const [blueSubmitted, setBlueSubmitted] = useState(false);
  const [redSubmitted, setRedSubmitted] = useState(false);
  const [scores, setScores] = useState({ blue: 0, red: 0 });
  const [phase, setPhase] = useState('answering');
  const [roundResult, setRoundResult] = useState(null);
  const [timerLeft, setTimerLeft] = useState(timerStart);
  const [stats, setStats] = useState({
    blueWrong: 0,
    redWrong: 0,
    totalWrong: 0,
    perfectRounds: 0,
    roundsPlayed: 0,
  });
  const [history, setHistory] = useState([]);

  const stateRef = useRef({});
  const autoTimerRef = useRef(null);
  const finishedRef = useRef(false);
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  stateRef.current = {
    deck,
    roundIndex,
    puzzle,
    blueChoice,
    redChoice,
    blueSubmitted,
    redSubmitted,
    scores,
    phase,
    roundResult,
    timerLeft,
    stats,
    history,
  };

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearAutoTimer, [clearAutoTimer]);

  /* With sound on, read the answer word aloud once the round resolves. */
  useEffect(() => {
    if (!roundResult) return undefined;
    if (!soundOnRef.current) return undefined;
    const timer = window.setTimeout(() => {
      if (soundOnRef.current) speakText(roundResult.word);
    }, 280);
    return () => {
      window.clearTimeout(timer);
      cancelSpeech();
    };
  }, [roundResult]);

  useEffect(() => {
    if (!soundOn) cancelSpeech();
  }, [soundOn]);

  useEffect(() => () => cancelSpeech(), []);

  const resolveRound = useCallback(
    ({ timedOut = false, snapshot = null } = {}) => {
      const current = snapshot ?? stateRef.current;
      if (current.phase !== 'answering') return;

      const currentPuzzle = current.puzzle;
      const blueDidSubmit = Boolean(current.blueSubmitted);
      const redDidSubmit = isSolo ? false : Boolean(current.redSubmitted);
      const blueCorrect = blueDidSubmit && current.blueChoice === currentPuzzle.answer;
      const redCorrect =
        !isSolo && redDidSubmit && current.redChoice === currentPuzzle.answer;
      const bothCorrect = blueCorrect && redCorrect;
      const someoneCorrect = blueCorrect || redCorrect;
      const blueTimedOut = timedOut && !blueDidSubmit;
      const redTimedOut = isSolo ? false : timedOut && !redDidSubmit;
      // A side is only counted wrong for a wrong submission or for letting the
      // timer run out — not when the other side answered first.
      const blueWrong = (blueDidSubmit && !blueCorrect) || blueTimedOut;
      const redWrong = isSolo ? false : (redDidSubmit && !redCorrect) || redTimedOut;

      const nextScores = {
        blue: current.scores.blue + (blueCorrect ? 1 : 0),
        red: current.scores.red + (redCorrect ? 1 : 0),
      };
      const nextStats = {
        blueWrong: current.stats.blueWrong + (blueWrong ? 1 : 0),
        redWrong: current.stats.redWrong + (redWrong ? 1 : 0),
        totalWrong:
          current.stats.totalWrong + (blueWrong ? 1 : 0) + (redWrong ? 1 : 0),
        perfectRounds: current.stats.perfectRounds + (someoneCorrect ? 1 : 0),
        roundsPlayed: current.stats.roundsPlayed + 1,
      };

      const roundWinner = decideRoundWinner(blueCorrect, redCorrect);
      const isFinal = current.roundIndex >= current.deck.length - 1;

      const entry = {
        id: currentPuzzle.id,
        answer: currentPuzzle.answer,
        parts: currentPuzzle.parts,
        emojis: currentPuzzle.emojis,
        winner: roundWinner,
        blueCorrect,
        redCorrect,
        timedOut,
      };
      const nextHistory = [...current.history, entry];

      let title;
      if (isSolo) {
        if (blueCorrect) title = `Great mix, ${settings.blueName}!`;
        else if (timedOut) title = `Time's up! The word is ${currentPuzzle.answer}.`;
        else title = `Nice try! The word is ${currentPuzzle.answer}.`;
      } else if (bothCorrect) title = 'Both teams mixed it right!';
      else if (blueCorrect) title = `${settings.blueName} mixed it first!`;
      else if (redCorrect) title = `${settings.redName} mixed it first!`;
      else if (timedOut) title = `Time's up! The word is ${currentPuzzle.answer}.`;
      else title = `Good try! The word is ${currentPuzzle.answer}.`;

      const result = {
        title,
        word: currentPuzzle.answer,
        roundWinner,
        blueCorrect,
        redCorrect,
        bothCorrect,
        timedOut,
        blueTimedOut,
        redTimedOut,
        blueStatus: `${settings.blueName}: ${teamRoundStatus({
          submitted: blueDidSubmit,
          correct: blueCorrect,
          timedOut: blueTimedOut,
          someoneCorrect,
        })}`,
        redStatus: `${settings.redName}: ${teamRoundStatus({
          submitted: redDidSubmit,
          correct: redCorrect,
          timedOut: redTimedOut,
          someoneCorrect,
        })}`,
        blueScore: nextScores.blue,
        redScore: nextScores.red,
        outcome: null,
      };

      if (isFinal) {
        const matchWinner = isSolo ? 'solo' : decideWinner(nextScores.blue, nextScores.red);
        result.outcome = {
          modeId: settings.modeId,
          solo: isSolo,
          soloWon: isSolo ? isSoloWin(nextScores.blue, nextStats.roundsPlayed) : false,
          blueName: settings.blueName,
          redName: settings.redName,
          difficulty: settings.difficulty,
          winner: matchWinner,
          winBy: matchWinner === 'draw' || matchWinner === 'solo' ? matchWinner : 'words',
          blueScore: nextScores.blue,
          redScore: nextScores.red,
          totalCorrect: nextScores.blue + nextScores.red,
          totalWrong: nextStats.totalWrong,
          roundsPlayed: nextStats.roundsPlayed,
          perfectRounds: nextStats.perfectRounds,
          history: nextHistory,
        };
      }

      setScores(nextScores);
      setStats(nextStats);
      setHistory(nextHistory);
      setRoundResult(result);
      setPhase('result');
      stateRef.current = {
        ...current,
        scores: nextScores,
        stats: nextStats,
        history: nextHistory,
        roundResult: result,
        phase: 'result',
      };

      if (someoneCorrect) play('correct');
      else play('wrong');
      play('round');
    },
    [isSolo, play, settings]
  );

  /* Optional per-round countdown. */
  useEffect(() => {
    if (!settings.timerOn || phase !== 'answering' || timerLeft === null) return undefined;
    if (timerLeft <= 0) {
      resolveRound({ timedOut: true });
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setTimerLeft((value) => (value === null ? null : Math.max(0, value - 1)));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [phase, resolveRound, settings.timerOn, timerLeft]);

  const advanceRound = useCallback(() => {
    clearAutoTimer();
    const current = stateRef.current;
    if (current.phase !== 'result' || current.roundResult?.outcome) return;
    const nextIndex = current.roundIndex + 1;
    if (nextIndex >= current.deck.length) return;
    const nextTimer = settings.timerOn ? difficulty.timerSeconds : null;

    setRoundIndex(nextIndex);
    setBlueChoice(null);
    setRedChoice(null);
    setBlueSubmitted(false);
    setRedSubmitted(false);
    setRoundResult(null);
    setPhase('answering');
    setTimerLeft(nextTimer);
    stateRef.current = {
      ...current,
      roundIndex: nextIndex,
      puzzle: current.deck[nextIndex],
      blueChoice: null,
      redChoice: null,
      blueSubmitted: false,
      redSubmitted: false,
      roundResult: null,
      phase: 'answering',
      timerLeft: nextTimer,
    };
    play('click');
  }, [clearAutoTimer, difficulty.timerSeconds, play, settings.timerOn]);

  const finishMatch = useCallback(() => {
    const outcome = stateRef.current.roundResult?.outcome;
    if (!outcome || finishedRef.current) return;
    finishedRef.current = true;
    clearAutoTimer();
    onComplete(outcome);
  }, [clearAutoTimer, onComplete]);

  /* Auto-next after every non-final result; open the result screen shortly
     after the final round. The See Result button lets players skip ahead. */
  useEffect(() => {
    if (phase !== 'result' || !roundResult) return undefined;
    clearAutoTimer();
    const delay = roundResult.outcome ? 2200 : 1600;
    autoTimerRef.current = window.setTimeout(() => {
      if (roundResult.outcome) finishMatch();
      else advanceRound();
    }, delay);
    return () => clearAutoTimer();
  }, [advanceRound, clearAutoTimer, finishMatch, phase, roundResult]);

  const handleSelect = useCallback(
    (side, word) => {
      const current = stateRef.current;
      if (current.phase !== 'answering') return;
      if (side === 'blue' && current.blueSubmitted) return;
      if (side === 'red' && current.redSubmitted) return;
      if (side === 'blue') {
        setBlueChoice(word);
        stateRef.current = { ...current, blueChoice: word };
      } else {
        setRedChoice(word);
        stateRef.current = { ...current, redChoice: word };
      }
      play('pop');
    },
    [play]
  );

  const handleSubmit = useCallback(
    (side) => {
      const current = stateRef.current;
      if (current.phase !== 'answering') return;
      const submittedKey = side === 'blue' ? 'blueSubmitted' : 'redSubmitted';
      const choiceKey = side === 'blue' ? 'blueChoice' : 'redChoice';
      if (current[submittedKey]) return;
      const choice = current[choiceKey];
      if (choice === null || choice === undefined) return;

      const nextSnapshot = { ...current, [submittedKey]: true };
      stateRef.current = nextSnapshot;
      if (side === 'blue') setBlueSubmitted(true);
      else setRedSubmitted(true);

      if (isSolo) {
        // Solo: the single player's answer closes the round right away.
        resolveRound({ snapshot: nextSnapshot });
        return;
      }

      const correct = choice === current.puzzle.answer;
      if (correct) {
        resolveRound({ snapshot: nextSnapshot });
        return;
      }

      const otherSubmitted = side === 'blue' ? current.redSubmitted : current.blueSubmitted;
      if (otherSubmitted) {
        // Both sides have now chosen wrong answers — close the round and reveal.
        resolveRound({ snapshot: nextSnapshot });
        return;
      }
      // Wrong pick locks just this team; hide the answer while the other side
      // still gets its chance to choose the right word and win the round.
      play('wrong');
    },
    [isSolo, play, resolveRound]
  );

  const handleHear = () => {
    if (!soundOn) return;
    speakText(puzzle.answer);
  };

  const waitingOnWrong = phase === 'answering' && (blueSubmitted || redSubmitted);
  let bannerTitle;
  let bannerClass = 'ew-banner';
  if (phase === 'result') {
    bannerClass += ' ew-banner--result';
    bannerTitle = roundResult.title;
  } else if (waitingOnWrong) {
    bannerClass += ' ew-banner--waiting';
    bannerTitle = blueSubmitted
      ? `${settings.blueName} picked a wrong word — ${settings.redName} can still win the round!`
      : `${settings.redName} picked a wrong word — ${settings.blueName} can still win the round!`;
  } else {
    bannerClass += ' ew-banner--tip';
    bannerTitle = isSolo
      ? 'Mix the two clues into one word — pick the right word to score a point!'
      : 'Mix the two clues into one word — the first right word wins the round!';
  }

  const roundOutcomeFor = (side) => {
    if (phase !== 'result' || !roundResult) return null;
    if (isSolo) return roundResult.blueCorrect ? 'won' : 'lost';
    if (roundResult.roundWinner === 'blue') return side === 'blue' ? 'won' : 'lost';
    if (roundResult.roundWinner === 'red') return side === 'red' ? 'won' : 'lost';
    return 'draw';
  };

  const stageNode = (
    <MixStage
      puzzle={puzzle}
      revealed={phase === 'result'}
      soundOn={soundOn}
      onHear={handleHear}
    />
  );

  return (
    <div className="ew-app ew-play-page">
      <MixTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta={`Puzzle ${roundIndex + 1} of ${deck.length}`}
      />

      <main className="ew-play">
        <div className="ew-play__status" aria-live="off">
          <span className="ew-pill ew-pill--round" data-puzzle-count>
            Puzzle {roundIndex + 1} of {deck.length}
          </span>
          <span
            className={`ew-pill ew-pill--names${isSolo ? ' ew-pill--solo' : ''}`}
            title={isSolo ? settings.blueName : `${settings.blueName} vs ${settings.redName}`}
          >
            <span className="ew-pill__emoji" aria-hidden="true">
              {isSolo ? '🙋' : '🐬'}
            </span>
            <span className="ew-pill__name">{settings.blueName}</span>
            {!isSolo && (
              <>
                <em>vs</em>
                <span className="ew-pill__name">{settings.redName}</span>
                <span className="ew-pill__emoji" aria-hidden="true">
                  🦊
                </span>
              </>
            )}
          </span>
          <span className="ew-pill ew-pill--mode">
            <span aria-hidden="true">{difficulty.emoji}</span> {difficulty.name}
          </span>
          <span
            className={`ew-pill ew-pill--timer${settings.timerOn && timerLeft <= 5 ? ' is-low' : ''}${
              settings.timerOn ? '' : ' is-off'
            }`}
            data-timer
            data-timer-seconds={settings.timerOn ? timerLeft : ''}
            aria-label={
              settings.timerOn ? `${timerLeft} seconds remaining` : 'Round timer is off'
            }
          >
            <Clock3 size={15} aria-hidden="true" />
            {settings.timerOn ? `${timerLeft}s` : 'No timer'}
          </span>
        </div>

        <div className={bannerClass} role="status" aria-live="polite" data-banner>
          <p className="ew-banner__title">{bannerTitle}</p>
          {phase === 'result' && (
            <div className="ew-banner__details">
              <span
                className={`ew-banner__team ew-banner__team--${
                  isSolo ? 'solo' : 'blue'
                }${roundResult.blueCorrect ? ' is-right' : ' is-off'}`}
              >
                {roundResult.blueStatus}
              </span>
              {!isSolo && (
                <span
                  className={`ew-banner__team ew-banner__team--red${
                    roundResult.redCorrect ? ' is-right' : ' is-off'
                  }`}
                >
                  {roundResult.redStatus}
                </span>
              )}
            </div>
          )}
          {phase === 'result' &&
            (roundResult.outcome ? (
              <button
                type="button"
                className="ew-btn ew-btn--primary ew-btn--sm ew-banner__see"
                onClick={finishMatch}
              >
                See Result <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <p className="ew-banner__next">Next puzzle coming automatically…</p>
            ))}
        </div>

        <div className={`ew-arena${isSolo ? ' ew-arena--solo' : ''}`}>
          {isSolo ? (
            <>
              {stageNode}
              <MixTeamPanel
                side="blue"
                solo
                teamName={settings.blueName}
                score={scores.blue}
                options={puzzle.blueOptions}
                selected={blueChoice}
                submitted={blueSubmitted}
                phase={phase}
                timedOut={Boolean(roundResult?.blueTimedOut)}
                roundOutcome={roundOutcomeFor('blue')}
                correctAnswer={puzzle.answer}
                onSelect={(word) => handleSelect('blue', word)}
                onSubmit={() => handleSubmit('blue')}
              />
            </>
          ) : (
            <>
              <MixTeamPanel
                side="blue"
                teamName={settings.blueName}
                score={scores.blue}
                options={puzzle.blueOptions}
                selected={blueChoice}
                submitted={blueSubmitted}
                phase={phase}
                timedOut={Boolean(roundResult?.blueTimedOut)}
                roundOutcome={roundOutcomeFor('blue')}
                correctAnswer={puzzle.answer}
                otherTeamName={settings.redName}
                onSelect={(word) => handleSelect('blue', word)}
                onSubmit={() => handleSubmit('blue')}
              />

              {stageNode}

              <MixTeamPanel
                side="red"
                teamName={settings.redName}
                score={scores.red}
                options={puzzle.redOptions}
                selected={redChoice}
                submitted={redSubmitted}
                phase={phase}
                timedOut={Boolean(roundResult?.redTimedOut)}
                roundOutcome={roundOutcomeFor('red')}
                correctAnswer={puzzle.answer}
                otherTeamName={settings.blueName}
                onSelect={(word) => handleSelect('red', word)}
                onSubmit={() => handleSubmit('red')}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
