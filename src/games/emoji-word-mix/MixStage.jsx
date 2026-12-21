import { Volume2 } from 'lucide-react';

/**
 * Central "mix-o-meter" stage: two emoji clues combine into one mystery word.
 * On a round result the word fills in, split into its two coloured word parts.
 */
export default function MixStage({ puzzle, revealed, soundOn, onHear }) {
  const [first, second] = puzzle.parts;
  const [emojiOne, emojiTwo] = puzzle.emojis;
  const questionLabel = `Clue one: ${first}. Clue two: ${second}. What compound word do they make?`;
  const solvedLabel = `${first} plus ${second} makes ${puzzle.answer}.`;

  return (
    <section
      className={`ew-stage${revealed ? ' is-revealed' : ''}`}
      aria-label={revealed ? solvedLabel : questionLabel}
      data-stage
    >
      <div className="ew-stage__bubbles" aria-hidden="true">
        <span className="ew-stage__bubble ew-stage__bubble--one" />
        <span className="ew-stage__bubble ew-stage__bubble--two" />
        <span className="ew-stage__bubble ew-stage__bubble--three" />
        <span className="ew-stage__spark ew-stage__spark--one">✨</span>
        <span className="ew-stage__spark ew-stage__spark--two">✨</span>
      </div>

      <span className="ew-stage__label">{revealed ? 'Word mixed!' : 'Mix the clues'}</span>

      <div className="ew-stage__equation" aria-hidden="true">
        <span className="ew-clue ew-clue--one" data-clue="one">
          <span>{emojiOne}</span>
        </span>
        <span className="ew-stage__op">+</span>
        <span className="ew-clue ew-clue--two" data-clue="two">
          <span>{emojiTwo}</span>
        </span>
        <span className="ew-stage__op">=</span>
        <span className={`ew-result${revealed ? ' is-revealed' : ''}`} data-answer-tile>
          {revealed ? (
            <span className="ew-result__word" data-word-revealed>
              <span className="ew-word-part ew-word-part--one">{first}</span>
              <span className="ew-word-part ew-word-part--two">{second}</span>
            </span>
          ) : (
            <span className="ew-result__unknown">?</span>
          )}
        </span>
      </div>

      <div className="ew-stage__foot">
        {revealed ? (
          <>
            <span className="ew-stage__parts" data-solved-parts>
              {first} + {second} = {puzzle.answer}
            </span>
            <button
              type="button"
              className="ew-hear"
              onClick={onHear}
              disabled={!soundOn}
              aria-label={`Hear ${puzzle.answer}`}
              title={soundOn ? `Hear ${puzzle.answer}` : 'Turn sound on to hear the word'}
            >
              <Volume2 size={15} aria-hidden="true" />
              <span>Hear it</span>
            </button>
          </>
        ) : (
          <span className="ew-stage__parts">
            <span className="ew-stage__dot" aria-hidden="true" />
            Two clues, one word!
          </span>
        )}
      </div>
    </section>
  );
}
