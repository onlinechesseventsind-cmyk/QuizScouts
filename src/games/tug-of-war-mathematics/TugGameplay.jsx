import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock3, Trophy } from 'lucide-react';
import { useSound } from '../../hooks/useSound';
import { getCategory, getDifficulty, getGameMode, isSoloMode } from './gameData';
import {
  ROPE_BLUE_GOAL,
  ROPE_RED_GOAL,
  ROPE_START,
  ROPE_STEP,
  decideOutcome,
  nextRopePosition,
  ropeDirection,
} from './gameLogic';
import { generateQuestion } from './mathEngine';
import TugArena from './TugArena';
import TugTeamPanel from './TugTeamPanel';
import TugTopBar from './TugTopBar';

function makeFirstRound(settings) {
  const question = generateQuestion({
    difficulty: settings.difficulty,
    category: settings.category,
  });
  return { number: 1, question };
}

export default function TugGameplay({
  settings,
  soundOn,
  onToggleSound,
  onExit,
  onComplete,
}) {
  const { play } = useSound();
  const difficulty = getDifficulty(settings.difficulty);
  const category = getCategory(settings.category);
  const isSolo = isSoloMode(settings.modeId);

  const [round, setRound] = useState(() => makeFirstRound(settings));
  const [blueEntry, setBlueEntry] = useState('');
  const [redEntry, setRedEntry] = useState('');
  const [blueSubmitted, setBlueSubmitted] = useState(false);
  const [redSubmitted, setRedSubmitted] = useState(false);
  const [scores, setScores] = useState({ blue: 0, red: 0 });
  const [rope, setRope] = useState(ROPE_START);
  const [phase, setPhase] = useState('answering');
  const [roundResult, setRoundResult] = useState(null);
  const [timerLeft, setTimerLeft] = useState(settings.timerOn ? difficulty.timerSeconds : null);
  const [stats, setStats] = useState({
    blueWrong: 0,
    redWrong: 0,
    totalWrong: 0,
    perfectRounds: 0,
    roundsPlayed: 0,
  });

  const usedPromptsRef = useRef(new Set());
  const finishedRef = useRef(false);
  const autoTimerRef = useRef(null);

  const stateRef = useRef({});
  stateRef.current = {
    roundNumber: round.number,
    question: round.question,
    blueEntry,
    redEntry,
    blueSubmitted,
    redSubmitted,
    scores,
    rope,
    phase,
    roundResult,
    stats,
  };

  useEffect(() => {
    usedPromptsRef.current.add(round.question.prompt);
  }, [round]);

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearAutoTimer, [clearAutoTimer]);

  const resolveRound = useCallback(
    ({ timedOut = false, snapshot = null } = {}) => {
      const current = snapshot ?? stateRef.current;
      if (current.phase !== 'answering') return;

      const blueDidSubmit = Boolean(current.blueSubmitted);
      const redDidSubmit = isSolo ? false : Boolean(current.redSubmitted);
      const blueEntered = current.blueEntry !== '';
      const redEntered = isSolo ? false : current.redEntry !== '';
      const blueCorrect =
        blueDidSubmit && blueEntered && Number(current.blueEntry) === current.question.answer;
      const redCorrect =
        !isSolo &&
        redDidSubmit &&
        redEntered &&
        Number(current.redEntry) === current.question.answer;
      const blueTimedOut = timedOut && !blueDidSubmit;
      const redTimedOut = isSolo ? false : timedOut && !redDidSubmit;
      const bothCorrect = blueCorrect && redCorrect;
      const someoneCorrect = blueCorrect || redCorrect;
      // A side is only counted wrong for a wrong submission or for letting the
      // timer run out - not when the other side answered correctly first.
      const blueWrong = (blueDidSubmit && !blueCorrect) || blueTimedOut;
      const redWrong = isSolo ? false : (redDidSubmit && !redCorrect) || redTimedOut;
      // In solo play every missed answer lets the Rope Monster pull the rope.
      const monsterPulls = isSolo && !blueCorrect;

      const nextRope = isSolo
        ? nextRopePosition(current.rope, blueCorrect, monsterPulls)
        : nextRopePosition(current.rope, blueCorrect, redCorrect);
      const direction = ropeDirection(current.rope, nextRope);
      const nextScores = {
        blue: current.scores.blue + (blueCorrect ? 1 : 0),
        red:
          current.scores.red +
          (isSolo ? (monsterPulls ? 1 : 0) : redCorrect ? 1 : 0),
      };
      const nextStats = {
        blueWrong: current.stats.blueWrong + (blueWrong ? 1 : 0),
        redWrong: current.stats.redWrong + (redWrong ? 1 : 0),
        totalWrong:
          current.stats.totalWrong + (blueWrong ? 1 : 0) + (redWrong ? 1 : 0),
        perfectRounds: current.stats.perfectRounds + (someoneCorrect ? 1 : 0),
        roundsPlayed: current.stats.roundsPlayed + 1,
      };

      const completion = decideOutcome({
        ropePosition: nextRope,
        blueScore: nextScores.blue,
        redScore: nextScores.red,
        roundNumber: current.roundNumber,
        totalRounds: settings.rounds,
      });

      const teamStatus = (submitted, correct, didTimeOut) => {
        if (correct) return 'answered correctly ✓';
        if (submitted) return 'answered incorrectly ✗';
        if (didTimeOut) return 'ran out of time';
        return someoneCorrect ? 'did not answer first' : 'did not answer';
      };

      let title;
      if (isSolo) {
        if (blueCorrect) title = `Correct! ${settings.blueName} pulled the rope!`;
        else if (timedOut) title = `Time's up — the answer is ${current.question.answer}. ${settings.redName} pulled back!`;
        else title = `Not quite — the answer is ${current.question.answer}. ${settings.redName} pulled back!`;
      } else if (bothCorrect) title = 'Both teams answered correctly!';
      else if (blueCorrect) title = `${settings.blueName} answered correctly first!`;
      else if (redCorrect) title = `${settings.redName} answered correctly first!`;
      else if (timedOut) title = `Time's up — the answer is ${current.question.answer}.`;
      else title = `No one was right — the answer is ${current.question.answer}.`;

      let ropeText;
      if (isSolo) {
        if (direction === 'blue') {
          ropeText = `${settings.blueName} pulled the rope ${ROPE_STEP}% towards your side — now at ${nextRope}%${
            nextRope <= ROPE_BLUE_GOAL ? ', right at the winning boundary!' : '.'
          }`;
        } else if (direction === 'red') {
          ropeText = `${settings.redName} pulled the rope ${ROPE_STEP}% towards the monster side — now at ${nextRope}%${
            nextRope >= ROPE_RED_GOAL ? ', right at the winning boundary!' : '.'
          }`;
        } else {
          ropeText = `The rope stayed at ${nextRope}%.`;
        }
      } else if (direction === 'blue') {
        ropeText = `${settings.blueName} pulled the rope ${ROPE_STEP}% towards the blue side — now at ${nextRope}%${
          nextRope <= ROPE_BLUE_GOAL ? ', right at the winning boundary!' : '.'
        }`;
      } else if (direction === 'red') {
        ropeText = `${settings.redName} pulled the rope ${ROPE_STEP}% towards the red side — now at ${nextRope}%${
          nextRope >= ROPE_RED_GOAL ? ', right at the winning boundary!' : '.'
        }`;
      } else if (bothCorrect) {
        ropeText = `Both teams pulled with equal strength — the rope stayed at ${nextRope}%.`;
      } else {
        ropeText = `The rope stayed at ${nextRope}%.`;
      }

      const result = {
        title,
        blueStatus: `${settings.blueName}: ${teamStatus(
          blueDidSubmit,
          blueCorrect,
          blueTimedOut
        )}`,
        redStatus: `${settings.redName}: ${teamStatus(redDidSubmit, redCorrect, redTimedOut)}`,
        ropeText,
        blueCorrect,
        redCorrect,
        timedOut,
        blueTimedOut,
        redTimedOut,
        bothCorrect,
        pullSide: direction ?? null,
        ropeBefore: current.rope,
        ropeAfter: nextRope,
        blueScore: nextScores.blue,
        redScore: nextScores.red,
        outcome: completion
          ? {
              modeId: settings.modeId,
              solo: isSolo,
              blueName: settings.blueName,
              redName: settings.redName,
              difficulty: settings.difficulty,
              category: settings.category,
              winner: completion.winner,
              winBy: completion.winBy,
              blueScore: nextScores.blue,
              redScore: nextScores.red,
              blueWrong: nextStats.blueWrong,
              redWrong: nextStats.redWrong,
              totalCorrect: isSolo ? nextScores.blue : nextScores.blue + nextScores.red,
              totalWrong: nextStats.totalWrong,
              roundsPlayed: nextStats.roundsPlayed,
              perfectRounds: nextStats.perfectRounds,
              ropePosition: nextRope,
            }
          : null,
      };

      setScores(nextScores);
      setRope(nextRope);
      setStats(nextStats);
      setRoundResult(result);
      setPhase('result');
      stateRef.current = {
        ...current,
        scores: nextScores,
        rope: nextRope,
        stats: nextStats,
        roundResult: result,
        phase: 'result',
      };

      if (someoneCorrect) play('correct');
      else play('wrong');
      if (result.pullSide) play('pull');
      play('round');
    },
    [isSolo, play, settings]
  );

  /* Optional round countdown. */
  useEffect(() => {
    if (!settings.timerOn || phase !== 'answering' || timerLeft === null) return undefined;
    if (timerLeft <= 0) {
      resolveRound({ timedOut: true });
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setTimerLeft((current) => (current === null ? null : Math.max(0, current - 1)));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [settings.timerOn, phase, timerLeft, resolveRound]);

  const advanceRound = useCallback(() => {
    clearAutoTimer();
    const current = stateRef.current;
    if (current.phase !== 'result' || current.roundResult?.outcome) return;

    const used = usedPromptsRef.current;
    const question = generateQuestion({
      difficulty: settings.difficulty,
      category: settings.category,
      exclude: used,
    });
    used.add(question.prompt);

    setRound((previous) => ({
      number: previous.number + 1,
      question,
    }));
    setBlueEntry('');
    setRedEntry('');
    setBlueSubmitted(false);
    setRedSubmitted(false);
    setRoundResult(null);
    setPhase('answering');
    setTimerLeft(settings.timerOn ? difficulty.timerSeconds : null);
    play('click');
  }, [clearAutoTimer, difficulty.timerSeconds, play, settings]);

  const finishMatch = useCallback(() => {
    const outcome = roundResult?.outcome;
    if (!outcome || finishedRef.current) return;
    finishedRef.current = true;
    clearAutoTimer();
    onComplete(outcome);
  }, [clearAutoTimer, onComplete, roundResult]);

  /* Show the next question quickly by itself after every non-final round, and
     open the winner screen shortly after the match ends. A visible See Result
     button lets players move on immediately at the end. */
  useEffect(() => {
    if (phase !== 'result' || !roundResult) return undefined;
    clearAutoTimer();
    const delay = roundResult.outcome ? 1800 : 1400;
    autoTimerRef.current = window.setTimeout(() => {
      if (roundResult.outcome) {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onComplete(roundResult.outcome);
      } else {
        advanceRound();
      }
    }, delay);
    return () => clearAutoTimer();
  }, [phase, roundResult, clearAutoTimer, advanceRound, onComplete]);

  const setEntry = (side, next) => {
    if (side === 'blue') {
      setBlueEntry(next);
      stateRef.current = { ...stateRef.current, blueEntry: next };
    } else {
      setRedEntry(next);
      stateRef.current = { ...stateRef.current, redEntry: next };
    }
  };

  const handleDigit = (side, digit) => {
    const current = stateRef.current;
    if (current.phase !== 'answering') return;
    const submitted = side === 'blue' ? current.blueSubmitted : current.redSubmitted;
    if (submitted) return;

    const previous = (side === 'blue' ? current.blueEntry : current.redEntry) || '';
    if (previous.length >= 3) return;

    // No leading zeros, and three digits is plenty for every answer (max 169).
    let next;
    if (previous === '') next = digit;
    else if (previous === '0') next = digit;
    else next = previous + digit;
    if (next === previous) return;

    setEntry(side, next);
    play('click');
  };

  const handleBackspace = (side) => {
    const current = stateRef.current;
    if (current.phase !== 'answering') return;
    if (side === 'blue' ? current.blueSubmitted : current.redSubmitted) return;
    const previous = (side === 'blue' ? current.blueEntry : current.redEntry) || '';
    if (previous === '') return;
    setEntry(side, previous.slice(0, -1));
    play('click');
  };

  const handleClear = (side) => {
    const current = stateRef.current;
    if (current.phase !== 'answering') return;
    if (side === 'blue' ? current.blueSubmitted : current.redSubmitted) return;
    const previous = (side === 'blue' ? current.blueEntry : current.redEntry) || '';
    if (previous === '') return;
    setEntry(side, '');
    play('click');
  };

  const handleSubmit = (side) => {
    const current = stateRef.current;
    if (current.phase !== 'answering') return;

    const isBlue = side === 'blue';
    const alreadySubmitted = isBlue ? current.blueSubmitted : current.redSubmitted;
    const entered = isBlue ? current.blueEntry : current.redEntry;
    // Both teams answer the same shared question each round.
    const question = current.question;
    const otherSubmitted = isBlue ? current.redSubmitted : current.blueSubmitted;
    if (alreadySubmitted || entered === '') return;

    const correct = Number(entered) === question.answer;
    const snapshot = {
      ...current,
      ...(isBlue ? { blueSubmitted: true } : { redSubmitted: true }),
    };

    if (isBlue) setBlueSubmitted(true);
    else setRedSubmitted(true);
    stateRef.current = snapshot;

    if (isSolo) {
      // Solo: the player's answer closes the round at once, right or wrong.
      resolveRound({ snapshot });
      return;
    }

    if (correct) {
      // First correct answer wins the round immediately - no waiting for the
      // other team or the timer. The next question appears automatically.
      resolveRound({ snapshot });
      return;
    }

    if (otherSubmitted) {
      // Both teams have now submitted wrong answers: close the round.
      resolveRound({ snapshot });
      return;
    }

    // A wrong answer locks that team for this round, while the other team
    // still gets its chance to answer correctly and win the round.
    play('pop');
    play('wrong');
  };

  const isUnlimited = Number(settings.rounds) === 0;
  const roundLabel = isUnlimited
    ? `Round ${round.number} · Unlimited`
    : `Round ${round.number} of ${settings.rounds}`;
  const waitingMessage = isSolo
    ? 'Solve it solo! Type your answer, then tap Submit Answer.'
    : blueSubmitted && !redSubmitted
      ? `${settings.blueName} answered incorrectly — ${settings.redName} can still win the round!`
      : redSubmitted && !blueSubmitted
        ? `${settings.redName} answered incorrectly — ${settings.blueName} can still win the round!`
        : 'First correct answer wins the round! Type your answer, then tap Submit Answer.';

  const waitingOnWrong = phase === 'answering' && (blueSubmitted || redSubmitted);
  const roundOutcomeFor = (side) => {
    if (phase !== 'result' || !roundResult) return null;
    if (isSolo) return roundResult.blueCorrect ? 'won' : 'lost';
    const { blueCorrect, redCorrect } = roundResult;
    if (blueCorrect && redCorrect) return 'draw';
    if (blueCorrect) return side === 'blue' ? 'won' : 'lost';
    if (redCorrect) return side === 'red' ? 'won' : 'lost';
    return 'draw';
  };

  return (
    <div className="tow-app tow-play-page">
      <TugTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta={`${difficulty.name} · ${category.name}`}
      />

      <main className="tow-play">
        <div className="tow-play__status" aria-label="Match status">
          <span className="tow-status-pill tow-status-pill--round">{roundLabel}</span>
          <span
            className={`tow-status-pill tow-status-pill--names${
              isSolo ? ' tow-status-pill--solo' : ''
            }`}
          >
            <span className="tow-status-pill__text">
              {isSolo
                ? `🧑 ${settings.blueName} · solo`
                : `vs ${settings.blueName} · ${settings.redName}`}
            </span>
          </span>
          <span className="tow-status-pill tow-status-pill--mode">
            {getGameMode(settings.modeId).name}
          </span>
          {settings.timerOn ? (
            <span
              className={`tow-timer${timerLeft !== null && timerLeft <= 5 ? ' is-low' : ''}${
                phase === 'result' ? ' is-paused' : ''
              }`}
              role="timer"
              aria-label={
                phase === 'result'
                  ? 'Round timer stopped'
                  : `${timerLeft ?? difficulty.timerSeconds} seconds remaining`
              }
            >
              <Clock3 size={16} aria-hidden="true" />
              {phase === 'result' ? 'Timer stopped' : `${timerLeft ?? difficulty.timerSeconds}s`}
            </span>
          ) : (
            <span className="tow-timer tow-timer--off">
              <Clock3 size={16} aria-hidden="true" /> Timer off
            </span>
          )}
        </div>

        <div
          className={`tow-play__grid${isSolo ? ' tow-play__grid--solo' : ''}${
            phase === 'result' ? ' tow-play__grid--result' : ''
          }`}
        >
          <TugTeamPanel
            side="blue"
            solo={isSolo}
            teamName={settings.blueName}
            score={scores.blue}
            question={round.question}
            entered={blueEntry}
            submitted={blueSubmitted}
            phase={phase}
            timedOut={Boolean(roundResult?.blueTimedOut)}
            otherTeamName={settings.redName}
            roundOutcome={roundOutcomeFor('blue')}
            onDigit={(digit) => handleDigit('blue', digit)}
            onClear={() => handleClear('blue')}
            onBackspace={() => handleBackspace('blue')}
            onSubmit={() => handleSubmit('blue')}
          />

          <section className="tow-play__center" aria-label="Tug of war arena and round updates">
            <TugArena
              ropePosition={rope}
              blueName={settings.blueName}
              redName={settings.redName}
              pullSide={phase === 'result' ? roundResult?.pullSide : null}
              solo={isSolo}
            />

            <div
              className={`tow-banner${phase === 'result' ? ' tow-banner--result' : ''}${
                waitingOnWrong ? ' tow-banner--waiting' : ''
              }${roundResult?.outcome ? ' tow-banner--final' : ''}`}
              role="status"
              aria-live="polite"
            >
              {phase === 'result' ? (
                <>
                  <div className="tow-banner__grades" aria-hidden="true">
                    <span
                      className={`tow-grade tow-grade--blue${
                        roundResult.blueCorrect ? ' is-correct' : ' is-wrong'
                      }`}
                    >
                      {roundResult.blueCorrect ? '✓' : '✗'}
                    </span>
                    {!isSolo && (
                      <span
                        className={`tow-grade tow-grade--red${
                          roundResult.redCorrect ? ' is-correct' : ' is-wrong'
                        }`}
                      >
                        {roundResult.redCorrect ? '✓' : '✗'}
                      </span>
                    )}
                  </div>
                  <div className="tow-banner__body">
                    <h2 className="tow-banner__title">{roundResult.title}</h2>
                    <p className="tow-banner__line">
                      <span>{roundResult.blueStatus}</span>
                      {!isSolo && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{roundResult.redStatus}</span>
                        </>
                      )}
                    </p>
                    <p className="tow-banner__line tow-banner__rope">{roundResult.ropeText}</p>
                  </div>
                </>
              ) : (
                <div className="tow-banner__body">
                  <p className="tow-banner__title tow-banner__title--small">
                    {waitingMessage}
                  </p>
                  <p className="tow-banner__line">
                    {isSolo
                      ? 'Each correct answer pulls the rope 10% towards your side. A wrong answer or time-out lets the Rope Monster pull it 10% the other way.'
                      : 'The first team to submit a correct answer pulls the rope 10% and wins the round. Then both teams get the next question automatically.'}
                  </p>
                </div>
              )}
            </div>

            <div className="tow-play__actions">
              {phase === 'result' && !roundResult?.outcome && (
                <p className="tow-next-note" role="status">
                  <ArrowRight size={18} aria-hidden="true" /> Next question coming
                  automatically…
                </p>
              )}
              {phase === 'result' && roundResult?.outcome && (
                <button type="button" className="tow-btn tow-btn--primary tow-btn--lg" onClick={finishMatch}>
                  <Trophy size={20} aria-hidden="true" /> See Result
                </button>
              )}
            </div>
          </section>

          {!isSolo && (
            <TugTeamPanel
              side="red"
              teamName={settings.redName}
              score={scores.red}
              question={round.question}
              entered={redEntry}
              submitted={redSubmitted}
              phase={phase}
              timedOut={Boolean(roundResult?.redTimedOut)}
              otherTeamName={settings.blueName}
              roundOutcome={roundOutcomeFor('red')}
              onDigit={(digit) => handleDigit('red', digit)}
              onClear={() => handleClear('red')}
              onBackspace={() => handleBackspace('red')}
              onSubmit={() => handleSubmit('red')}
            />
          )}
        </div>
      </main>
    </div>
  );
}
