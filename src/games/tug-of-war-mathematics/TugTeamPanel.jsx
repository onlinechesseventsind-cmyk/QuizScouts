import { Check, Send, X } from 'lucide-react';
import TugCharacter from './TugCharacter';

/**
 * One team's play panel: team name + score, its question, four large
 * multiple-choice answer buttons and the Submit Answer button.
 */
export default function TugTeamPanel({
  side,
  teamName,
  score,
  question,
  selectedOption,
  submitted,
  phase,
  timedOut = false,
  otherTeamName = 'the other team',
  onPick,
  onSubmit,
}) {
  const isBlue = side === 'blue';
  const revealed = phase === 'result';
  const locked = submitted || phase !== 'answering';
  const pickedCorrect = submitted && selectedOption !== null && selectedOption === question.answer;
  const pickedWrong = submitted && selectedOption !== null && selectedOption !== question.answer;
  const correct = pickedCorrect;
  const unansweredTimeout = revealed && !submitted && timedOut;

  let hint;
  if (phase === 'answering') {
    if (submitted) hint = `Not quite — ${otherTeamName} can still win this round.`;
    else if (selectedOption !== null) hint = 'Answer selected. Tap Submit Answer when you are ready.';
    else hint = 'Fastest correct answer wins the round!';
  } else if (submitted) {
    hint = correct
      ? 'Correct — first to the right answer! Great pull!'
      : 'Not quite — look for the correct answer marked below.';
  } else if (unansweredTimeout) {
    hint = 'Time ran out before an answer was submitted.';
  } else {
    hint = 'No answer before the round ended.';
  }

  return (
    <article
      className={`tow-panel tow-panel--${side}${submitted ? ' is-submitted' : ''}${
        correct ? ' is-correct' : ''
      }${pickedWrong ? ' is-incorrect' : ''}`}
      data-team={side}
      aria-labelledby={`tow-panel-title-${side}`}
    >
      <header className="tow-panel__head">
        <span className="tow-panel__avatar" aria-hidden="true">
          <TugCharacter side={side} pose={revealed && correct ? 'cheer' : 'pull'} />
        </span>
        <div className="tow-panel__identity">
          <span className="tow-panel__eyebrow">{isBlue ? 'Blue Team' : 'Red Team'}</span>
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
        <p className="tow-panel__prompt" data-prompt={side}>
          {question.prompt}
        </p>
      </div>

      <div
        className="tow-panel__answers"
        role="group"
        aria-label={`${teamName} answer choices`}
      >
        {question.options.map((option) => {
          const selected = selectedOption === option;
          const showCorrect = (revealed || submitted) && option === question.answer;
          const showWrong = submitted && selected && option !== question.answer;
          const classNames = [
            'tow-answer',
            selected ? 'is-selected' : '',
            showCorrect ? 'is-correct' : '',
            showWrong ? 'is-wrong' : '',
            (revealed || submitted) && !showCorrect && !showWrong ? 'is-dimmed' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={`${question.prompt}-${option}`}
              type="button"
              className={classNames}
              data-option={option}
              aria-pressed={selected}
              disabled={locked}
              onClick={() => onPick(option)}
            >
              <span className="tow-answer__value">{option}</span>
              {showCorrect && (
                <span className="tow-answer__flag tow-answer__flag--correct">
                  <Check size={16} aria-hidden="true" /> Correct
                </span>
              )}
              {showWrong && (
                <span className="tow-answer__flag tow-answer__flag--wrong">
                  <X size={16} aria-hidden="true" /> Your pick
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={`tow-submit${submitted ? ' is-submitted' : ''}${pickedWrong ? ' is-wrong' : ''}`}
        disabled={locked || selectedOption === null}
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
