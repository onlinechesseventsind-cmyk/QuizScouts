import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

const COLORS = ['#FFD166', '#F08A3C', '#6BCB77', '#3AA6DD', '#F48FB1', '#B39DDB'];

/** Light, happy confetti made of pure CSS — skipped for reduced-motion users. */
export default function Confetti({ count = 28, className = '' }) {
  const reduceMotion = useReducedMotion();

  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 1.4,
        duration: 2.6 + Math.random() * 1.8,
        size: 7 + Math.random() * 7,
        color: COLORS[index % COLORS.length],
        round: index % 3 === 0,
        drift: (Math.random() - 0.5) * 120,
      })),
    [count]
  );

  if (reduceMotion) return null;

  return (
    <div className={`confetti ${className}`.trim()} aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={`confetti__piece${piece.round ? ' is-round' : ''}`}
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.round ? piece.size : piece.size * 1.7,
            background: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            '--drift': `${piece.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
