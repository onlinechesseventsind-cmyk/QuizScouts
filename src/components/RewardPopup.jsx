import { useEffect, useId, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Coins, Star } from 'lucide-react';

/**
 * Celebration card shown after every spelled word.
 * It is a modal dialog, focus lands on the primary button and Escape / Enter
 * both continue the game.
 */
export default function RewardPopup({
  word,
  emoji,
  meaning,
  stars = 3,
  coins = 0,
  achievements = [],
  buttonLabel = 'Next word',
  note = 'The next word starts by itself in a moment…',
  onNext,
}) {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      className="reward"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === 'Escape' || event.key === 'Enter') {
          event.stopPropagation();
          onNext?.();
        }
      }}
    >
      <motion.div
        className="reward__card"
        initial={reduceMotion ? false : { scale: 0.86, y: 22, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <div className="reward__stars" aria-label={`${stars} of 3 stars earned`}>
          {[1, 2, 3].map((position) => (
            <motion.span
              key={position}
              className={`reward__star${position <= stars ? ' is-filled' : ''}`}
              initial={reduceMotion ? false : { scale: 0, rotate: -35 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.12 + position * 0.12,
                type: 'spring',
                stiffness: 380,
                damping: 15,
              }}
            >
              <Star size={46} fill="currentColor" strokeWidth={1.6} aria-hidden="true" />
            </motion.span>
          ))}
        </div>

        <p className="reward__kicker">Amazing!</p>
        <h2 id={titleId} className="reward__title">
          You spelled <span className="reward__word">{word}</span>!
        </h2>

        {meaning && (
          <p className="reward__meaning">
            <span aria-hidden="true">{emoji}</span> {meaning}
          </p>
        )}

        <div className="reward__pills">
          <span className="chip chip--sun">
            <Star size={14} fill="currentColor" aria-hidden="true" /> +{stars} stars
          </span>
          <span className="chip chip--sun">
            <Coins size={14} aria-hidden="true" /> +{coins} coins
          </span>
        </div>

        {achievements.length > 0 && (
          <div className="reward__achievements">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="achievement-pop">
                <span className="achievement-pop__emoji" aria-hidden="true">
                  {achievement.emoji}
                </span>
                <span>
                  <strong>New badge: {achievement.name}</strong>
                  <small>{achievement.description}</small>
                </span>
              </div>
            ))}
          </div>
        )}

        <button ref={buttonRef} type="button" className="btn btn--leaf btn--block btn--lg" onClick={onNext}>
          {buttonLabel} <ArrowRight size={20} aria-hidden="true" />
        </button>

        {note && <p className="reward__note">{note}</p>}
      </motion.div>
    </motion.div>
  );
}
