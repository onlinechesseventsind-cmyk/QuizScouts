import { motion } from 'framer-motion';

/**
 * One tappable letter stone floating in the river.
 * Wrong picks give a tiny wobble and a soft splash — never a red error state.
 */
export default function LetterStone({ stone, onPick, hint = false, disabled = false, splash = false }) {
  return (
    <motion.button
      type="button"
      className={`stone${hint ? ' is-hint' : ''}${splash ? ' is-splash' : ''}`}
      onClick={() => onPick(stone)}
      disabled={disabled}
      aria-label={`Letter ${stone.letter}`}
      animate={
        splash
          ? { x: [0, -8, 8, -5, 5, 0], rotate: [0, -5, 5, -3, 3, 0] }
          : { x: 0, rotate: 0 }
      }
      transition={{ duration: 0.42, ease: 'easeInOut' }}
      whileHover={disabled ? undefined : { y: -5 }}
      whileTap={disabled ? undefined : { scale: 0.93 }}
    >
      <span className="stone__letter">{stone.letter}</span>

      {splash && (
        <span className="stone__splash" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </motion.button>
  );
}
