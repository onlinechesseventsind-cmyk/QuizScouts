import { Check, Clock3, Send, Trophy, X } from 'lucide-react';

/**
 * One side's play panel: team identity + score, four word choices and the
 * Submit Answer button. Both panels show the same four words (in a different
 * order) for the shared puzzle.
 */
export default function MixTeamPanel({
  side,
  teamName,
  score,
  options,
  selected,
  submitted,
  phase,
  timedOut = false,
  roundOutcome = null,
  correctAnswer,
  otherTeamName = 'the other team',
  solo = false,
  onSelect,
  onSubmit,
}) {
  const isBlue = side === 'blue';
  const revealed = phase === 'result';
  const locked = submitted || phase !== 'answering';
  const pickedCorrect = submitted && selected === correctAnswer;
  const pickedWrong = submitted && selected !== correctAnswer;
  const unansweredTimeout = revealed && !submitted && timedOut;

  let hint;
  if (phase === 'answering') {
    if (submitted) hint = `Not quite — ${otherTeamName} can still win this round.`;
    else if (selected) hint = 'Word chosen! Tap Submit Answer when you are ready.';
    else hint = 'Tap the word that matches both clues.';
  } else if (submitted) {
    hint = pickedCorrect
      ? solo
        ? 'Correct — great mix!'
        : 'Correct — first to the right word! Great mix!'
      : 'Not quite — the correct word is shown.';
  } else if (unansweredTimeout) {
    hint = 'Time ran out before a word was submitted.';
  } else {
    hint = 'No answer before the round ended.';
  }

  const classNames = [
    'ew-panel',
    `ew-panel--${side}`,
    solo ? 'ew-panel--solo' : '',
    submitted ? 'is-submitted' : '',
    pickedCorrect ? 'is-correct' : '',
    pickedWrong ? 'is-incorrect' : '',
    roundOutcome === 'won' ? 'is-round-winner' : '',
    roundOutcome === 'lost' ? 'is-round-loser' : '',
    roundOutcome === 'draw' ? 'is-round-draw' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classNames} data-team={side} aria-labelledby={`ew-panel-title-${side}`}>
      {roundOutcome === 'won' && (
        <span className="ew-panel__winner-badge">
          <Trophy size={13} aria-hidden="true" /> Round winner!
        </span>
      )}

      <header className="ew-panel__head">
        <span className="ew-panel__avatar" aria-hidden="true">
          {solo ? '🙋' : isBlue ? '🐬' : '🦊'}
        </span>
        <div className="ew-panel__identity">
          <span className="ew-panel__eyebrow">
            {solo ? 'Solo player' : isBlue ? 'Blue side' : 'Red side'}
          </span>
          <h2 id={`ew-panel-title-${side}`} className="ew-panel__name" title={teamName}>
            {teamName}
          </h2>
        </div>
        <div className="ew-panel__score" aria-label={`${teamName} score`}>
          <span className="ew-panel__score-label">Score</span>
          <strong data-score={side}>{score}</strong>
        </div>
      </header>

      <p className="ew-panel__prompt" id={`ew-panel-prompt-${side}`}>
        Choose the word
      </p>

      <div
        className="ew-options"
        role="group"
        aria-labelledby={`ew-panel-prompt-${side}`}
        data-options={side}
      >
        {options.map((option) => {
          const isSelected = selected === option;
          const isCorrectOption = revealed && option === correctAnswer;
          const isWrongPick = submitted && isSelected && option !== correctAnswer;
          const optionClass = [
            'ew-option',
            isSelected && !submitted ? 'is-selected' : '',
            isCorrectOption ? 'is-correct-option' : '',
            isWrongPick ? 'is-wrong-option' : '',
            submitted && isSelected && isCorrectOption ? 'is-chosen-correct' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={option}
              type="button"
              className={optionClass}
              data-option={option}
              disabled={locked}
              aria-pressed={!locked && phase === 'answering' ? isSelected : undefined}
              onClick={() => onSelect(option)}
            >
              <span className="ew-option__mark" aria-hidden="true">
                {isCorrectOption ? (
                  <Check size={15} />
                ) : isWrongPick ? (
                  <X size={15} />
                ) : (
                  <span className="ew-option__dot" />
                )}
              </span>
              <span className="ew-option__word">{option}</span>
              {isCorrectOption && <span className="ew-sr-only"> (correct word)</span>}
              {isWrongPick && !isCorrectOption && <span className="ew-sr-only"> (not quite)</span>}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={`ew-submit${submitted ? ' is-submitted' : ''}${
          pickedCorrect ? ' is-correct' : ''
        }${pickedWrong ? ' is-wrong' : ''}`}
        data-submit={side}
        disabled={locked || selected === null || selected === undefined}
        onClick={onSubmit}
      >
        {submitted ? (
          pickedCorrect ? (
            <>
              <Check size={19} aria-hidden="true" /> Correct!
            </>
          ) : (
            <>
              <X size={19} aria-hidden="true" /> Not quite
            </>
          )
        ) : revealed ? (
          unansweredTimeout ? (
            <>
              <Clock3 size={18} aria-hidden="true" /> Time ran out
            </>
          ) : (
            'No answer'
          )
        ) : (
          <>
            <Send size={18} aria-hidden="true" /> Submit Answer
          </>
        )}
      </button>

      <p className="ew-panel__hint" aria-live="polite">
        {hint}
      </p>
    </article>
  );
}
