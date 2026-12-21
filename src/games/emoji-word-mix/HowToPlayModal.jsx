import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const STEPS = [
  {
    emoji: '🧩',
    title: 'Two clues make one word',
    text: 'Each puzzle shows two picture clues. Mix them together to make one compound word.',
  },
  {
    emoji: '☀️',
    title: 'Say it out loud',
    text: 'For example, ☀️ + 🌸 = Sunflower and 🧈 + 🪰 = Butterfly. The two pictures give you the two parts of the word.',
  },
  {
    emoji: '⚡',
    title: 'Both teams race — or play solo',
    text: 'Players see the same clues and the same four word choices — in a different order on each side. Tap the word you think is right, then tap Submit Answer. In Single Player there is just one panel and every puzzle is yours.',
  },
  {
    emoji: '🏆',
    title: 'First correct word wins',
    text: 'The first team to submit the correct word wins the round and scores a point. In solo play, each correct pick adds a point to your score. A winning panel lights up with a Round winner! badge.',
  },
  {
    emoji: '🔒',
    title: 'A wrong pick locks that team',
    text: 'A wrong answer locks that team for the round. The answer stays hidden while the other team can still pick and win it. In solo play, a wrong pick or a time-out ends the round at once. When the round ends, the correct word is shown split into its two parts — like Sun + flower = Sunflower.',
  },
  {
    emoji: '🔄',
    title: 'Next mix, right away',
    text: 'After a quick result, the next puzzle appears automatically. If every team is wrong or time runs out, the word is revealed and the next puzzle comes along. A grown-up can switch the round timer on or off before the match starts.',
  },
];

export default function HowToPlayModal({ onClose }) {
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      openerRef.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="ew-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="ew-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ew-howto-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="ew-modal__close"
          onClick={onClose}
          aria-label="Close How to Play"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="ew-modal__head">
          <span className="ew-chip ew-chip--violet">🧩 How to Play</span>
          <h2 id="ew-howto-title">Mix clues. Pick a word. Win the round!</h2>
        </div>

        <ol className="ew-howto__steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="ew-howto__step">
              <span className="ew-howto__emoji" aria-hidden="true">
                {step.emoji}
              </span>
              <div>
                <h3>
                  <span className="ew-howto__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="ew-howto__note">
          <strong>Playing solo?</strong> Choose Single Player on the setup screen. Every puzzle
          is yours — pick a word and tap Submit Answer. A right pick scores a point, and the
          match counts as a solo win when you get at least 70% of the puzzles right.
        </p>

        <p className="ew-howto__note">
          <strong>Sound on?</strong> The correct word is read aloud when the round ends, and the
          <strong> Hear it</strong> button repeats it. Sound starts off — tap Sound to turn it on.
        </p>

        <button type="button" className="ew-btn ew-btn--primary ew-btn--wide" onClick={onClose}>
          Got it — let&apos;s mix!
        </button>
      </div>
    </div>
  );
}
