import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import TugCharacter from './TugCharacter';

const STEPS = [
  { emoji: '🔵', title: 'Blue Team plays on the left' },
  { emoji: '🔴', title: 'Red Team plays on the right' },
  { emoji: '🧮', title: 'Both teams answer the same maths question at the same time' },
  { emoji: '🔢', title: 'Type your answer on the number pad, then tap Submit Answer' },
  { emoji: '⚡', title: 'First team to submit a correct answer pulls the rope 10% and wins the round' },
  { emoji: '🔄', title: 'Both teams get the next question right away. Pull the rope to your side to win!' },
];

export default function HowToPlayModal({ onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="tow-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="tow-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tow-howto-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="tow-modal__close"
          onClick={onClose}
          aria-label="Close How to Play"
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="tow-howto__art" aria-hidden="true">
          <TugCharacter side="blue" pose="pull" />
          <span className="tow-howto__rope">🪢</span>
          <TugCharacter side="red" pose="pull" />
        </div>

        <span className="tow-eyebrow">Simple rules</span>
        <h2 id="tow-howto-title">How to Play</h2>
        <p className="tow-modal__lead">
          Two teams, two players or a solo tug against the Rope Monster — one rope and lots of
          happy maths practice. Here is how it works:
        </p>

        <ol className="tow-howto__steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="tow-howto__step">
              <span className="tow-howto__num" aria-hidden="true">
                {index + 1}
              </span>
              <span className="tow-howto__emoji" aria-hidden="true">
                {step.emoji}
              </span>
              <span>{step.title}</span>
            </li>
          ))}
        </ol>

        <p className="tow-howto__note">
          <strong>Two teams or two players:</strong> a wrong answer locks that side for the round
          — the answer stays hidden while the other side can still type an answer and win it.
          When the round ends, the question fills in the correct answer. If neither side answers
          correctly, the rope stays still and the next question appears right away.
        </p>
        <p className="tow-howto__note">
          <strong>Playing solo?</strong> Choose Single Player on the setup screen. There is one
          panel and one question at a time: a correct answer pulls the rope 10% towards your
          side, while a wrong answer or time-out lets the friendly Rope Monster pull it 10% the
          other way. Pull the rope all the way to your side — or have the higher score when the
          rounds finish — to win. A grown-up can switch the round timer on or off before the
          match starts.
        </p>

        <button type="button" className="tow-btn tow-btn--primary tow-btn--wide" onClick={onClose}>
          Got it — let&apos;s play!
        </button>
      </div>
    </div>
  );
}
