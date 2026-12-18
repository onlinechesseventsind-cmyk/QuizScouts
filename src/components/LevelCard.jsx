import { GraduationCap, Lock, Play, Star } from 'lucide-react';
import ProgressBar from './ProgressBar';

/**
 * One difficulty card, shared by every game's level picker.
 * Locked levels stay visible so children can see what comes next.
 */
export default function LevelCard({ level, unlocked, best, maxStars, onPlay }) {
  const bestStars = best?.stars ?? 0;

  return (
    <article
      className={`level-card${unlocked ? '' : ' is-locked'}`}
      style={{ '--accent': level.accent, '--tint': level.tint }}
      aria-label={`Level ${level.id}: ${level.name}${unlocked ? '' : ' (locked)'}`}
    >
      <div className="level-card__top">
        <span className="level-card__num" aria-hidden="true">
          {unlocked ? String(level.id).padStart(2, '0') : <Lock size={20} />}
        </span>
        <span className="level-card__dots" aria-label={`Difficulty: ${level.difficulty}`}>
          {[1, 2, 3, 4, 5].map((dot) => (
            <span key={dot} className={dot <= level.dots ? 'is-on' : ''} aria-hidden="true" />
          ))}
        </span>
      </div>

      <div>
        <p className="level-card__kicker">
          Level {level.id} · {level.difficulty}
        </p>
        <h3 className="level-card__name">{level.name}</h3>
      </div>

      <p className="level-card__class">
        <GraduationCap size={15} aria-hidden="true" />
        {level.classRange} <span className="level-card__suggest">(suggested)</span>
      </p>

      <p className="level-card__desc">{level.description}</p>

      {bestStars > 0 ? (
        <div className="level-card__best">
          <Star size={16} fill="currentColor" aria-hidden="true" />
          <span>
            Best score: {bestStars} / {maxStars} stars
          </span>
        </div>
      ) : (
        <div className="level-card__best is-empty">No score yet — give it a go!</div>
      )}
      <ProgressBar
        value={bestStars}
        max={maxStars}
        color="sun"
        size="sm"
        ariaLabel={`Best stars for level ${level.id}: ${bestStars} out of ${maxStars}`}
      />

      <div className="level-card__footer">
        {unlocked ? (
          <button type="button" className="btn btn--primary btn--sm btn--block" onClick={() => onPlay(level.id)}>
            <Play size={16} fill="currentColor" /> Play Level {level.id}
          </button>
        ) : (
          <p className="level-card__locked">
            <Lock size={15} aria-hidden="true" /> Finish Level {level.id - 1} to unlock
          </p>
        )}
      </div>
    </article>
  );
}
