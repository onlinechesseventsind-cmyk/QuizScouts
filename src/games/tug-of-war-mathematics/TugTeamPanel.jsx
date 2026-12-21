import { Check, Delete, Send, Trophy, X } from 'lucide-react';
import TugCharacter from './TugCharacter';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * One team's play panel: team name + score, the shared round question, a
 * numeric keypad for typing the answer (0-9, Clear, Backspace) and the Submit
 * Answer button.
 */
export default function TugTeamPanel({
  side,
  teamName,
  score,
  question,
  entered = '',
  submitted,
  phase,
  timedOut = false,
  otherTeamName = 'the other team',
  roundOutcome = null,
  solo = false,
  onDigit,
  onClear,
  onBackspace,
  onSubmit,
}) {
  const isBlue = side === 'blue';
  const revealed = phase === 'result';
  const locked = submitted || phase !== 'answering';
  const hasEntry = entered !== '';
  const pickedCorrect = submitted && hasEntry && Number(entered) === question.answer;
  const pickedWrong = submitted && hasEntry && !pickedCorrect;
  const correct = pickedCorrect;
  const unansweredTimeout = revealed && !submitted && timedOut;
  const showCorrectAnswer = revealed && !correct;
  // Only fill the answer into the question once the round has ended. While
  // one team is locked after a wrong answer, the other team can still win, so
  // the answer must stay hidden until the round is resolved.
  const showSolvedPrompt = revealed;
  const promptExpression = question.prompt.replace(/\?\s*$/, '').trimEnd();
  const displayValue = revealed && !submitted ? '—' : entered || '—';

  let hint;
  if (phase === 'answering') {
    if (submitted) hint = `Not quite — ${otherTeamName} can still win this round.`;
    else if (hasEntry) hint = 'Answer typed. Tap Submit Answer when you are ready.';
    else if (solo) hint = 'Solve the question, type your answer and tap Submit Answer.';
    else hint = 'Fastest correct answer wins the round! Type your answer with the keypad.';
  } else if (submitted) {
    hint = correct
      ? solo
        ? 'Correct — great pull!'
        : 'Correct — first to the right answer! Great pull!'
      : solo
        ? `Not quite — ${otherTeamName} pulled the rope back.`
        : 'Not quite — the correct answer is shown.';
  } else if (unansweredTimeout) {
    hint = solo
      ? `Time ran out — ${otherTeamName} pulled the rope back.`
      : 'Time ran out before an answer was submitted.';
  } else {
    hint = 'No answer before the round ended.';
  }

  const classNames = [
    'tow-panel',
    `tow-panel--${side}`,
    solo ? 'tow-panel--solo' : '',
    submitted ? 'is-submitted' : '',
    correct ? 'is-correct' : '',
    pickedWrong ? 'is-incorrect' : '',
    roundOutcome === 'won' ? 'is-round-winner' : '',
    roundOutcome === 'lost' ? 'is-round-loser' : '',
    roundOutcome === 'draw' ? 'is-round-draw' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classNames} data-team={side} aria-labelledby={`tow-panel-title-${side}`}>
      {roundOutcome === 'won' && (
        <span className="tow-panel__winner-badge">
          <Trophy size={13} aria-hidden="true" /> Round winner!
        </span>
      )}

      <header className="tow-panel__head">
        <span className="tow-panel__avatar" aria-hidden="true">
          <TugCharacter side={side} pose={revealed && correct ? 'cheer' : 'pull'} />
        </span>
        <div className="tow-panel__identity">
          <span className="tow-panel__eyebrow">
            {solo ? 'Solo Player' : isBlue ? 'Blue Team' : 'Red Team'}
          </span>
          <h2 id={`tow-panel-title-${side}`} className="tow-panel__name" title={teamName}>
            {teamName}
          </h2>
        </div>
        <div className="tow-panel__score" aria-label={`${teamName} score`}>
          <span className="tow-panel__score-label">Score</span>
          <strong data-score={side}>{score}</strong>
        </div>
      </header>

      <div className="tow-panel__question">
        <span className="tow-panel__q-label">Solve it</span>
        <p
          className={`tow-panel__prompt${showSolvedPrompt ? ' is-solved' : ''}`}
          data-prompt={side}
        >
          {showSolvedPrompt ? (
            <>
              {promptExpression}{' '}
              <strong className="tow-panel__prompt-answer">{question.answer}</strong>
            </>
          ) : (
            question.prompt
          )}
        </p>
      </div>

      <div
        className={`tow-entry${correct ? ' is-correct' : ''}${pickedWrong ? ' is-wrong' : ''}`}
      >
        <div className="tow-entry__field">
          <span className="tow-entry__label">Your answer</span>
          <output
            className={`tow-entry__value${displayValue === '—' ? ' is-empty' : ''}`}
            data-entry={side}
            aria-live="polite"
          >
            {displayValue}
            {correct && <Check size={18} aria-hidden="true" />}
            {pickedWrong && <X size={18} aria-hidden="true" />}
          </output>
        </div>
        {showCorrectAnswer && (
          <span
            className="tow-entry__correct"
            data-correct-answer={side}
            aria-label={`Correct answer ${question.answer}`}
          >
            <span>Correct</span>
            <strong>{question.answer}</strong>
          </span>
        )}
      </div>

      <div className="tow-keypad" role="group" aria-label={`${teamName} number pad`}>
        {DIGITS.map((digit) => (
          <button
            key={digit}
            type="button"
            className="tow-key"
            data-key={digit}
            disabled={locked}
            onClick={() => onDigit(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className="tow-key tow-key--action"
          data-key="clear"
          disabled={locked}
          aria-label="Clear answer"
          onClick={onClear}
        >
          Clear
        </button>
        <button
          type="button"
          className="tow-key"
          data-key="0"
          disabled={locked}
          onClick={() => onDigit('0')}
        >
          0
        </button>
        <button
          type="button"
          className="tow-key tow-key--action"
          data-key="backspace"
          disabled={locked}
          aria-label="Backspace"
          onClick={onBackspace}
        >
          <Delete size={20} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        className={`tow-submit${submitted ? ' is-submitted' : ''}${pickedWrong ? ' is-wrong' : ''}`}
        disabled={locked || entered === ''}
        onClick={onSubmit}
      >
        {submitted ? (
          pickedCorrect ? (
            <>
              <Check size={20} aria-hidden="true" /> Correct!
            </>
          ) : (
            <>
              <X size={20} aria-hidden="true" /> Not quite
            </>
          )
        ) : revealed ? (
          unansweredTimeout ? 'Time ran out' : 'No answer'
        ) : (
          <>
            <Send size={19} aria-hidden="true" /> Submit Answer
          </>
        )}
      </button>

      <p className="tow-panel__hint" aria-live="polite">
        {hint}
      </p>
    </article>
  );
}
