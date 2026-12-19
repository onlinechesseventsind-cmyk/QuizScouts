import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  Layers,
  Lock,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';
import { formatShortDate } from '../../utils/gameHelpers';
import { FRUIT_LEVELS, MAX_FRUIT_LEVEL, MODES, getFruitLevel, getFruitMode } from './fruitData';
import { MAX_STARS_PER_RUN } from './gameLogic';

/**
 * Fruit Catcher Math section on the My Progress page.
 * Every card, level row and badge reads from this game's own config and
 * progress slice, kept completely separate from other games.
 */
export default function FruitProgressSection({ game, progress }) {
  const achievements = game.achievements;
  const earnedCount = Object.keys(progress.achievements ?? {}).length;
  const maxStarsAll = FRUIT_LEVELS.length * MAX_STARS_PER_RUN;
  const bestStars = FRUIT_LEVELS.reduce(
    (sum, level) => sum + (progress.best[level.id]?.stars ?? 0),
    0
  );
  const currentLevel = getFruitLevel(progress.lastLevel);

  const stats = [
    { emoji: '🧺', label: 'Fruits collected', value: progress.totalFruits, tone: 'coral' },
    {
      emoji: '✅',
      label: 'Challenges completed',
      value: progress.totalChallenges,
      tone: 'leaf',
    },
    { emoji: '⭐', label: 'Stars collected', value: progress.totalStars, tone: 'sun' },
    { emoji: '🪙', label: 'Coins earned', value: progress.totalCoins, tone: 'orange' },
    { emoji: '🏆', label: 'Best score', value: progress.bestScore, tone: 'sun' },
    {
      emoji: '🗺️',
      label: `Current level: ${currentLevel.name}`,
      value: `Level ${currentLevel.id}`,
      tone: 'sky',
    },
    {
      emoji: '🔓',
      label: 'Levels unlocked',
      value: `${progress.unlockedLevels} / ${FRUIT_LEVELS.length}`,
      tone: 'leaf',
    },
    {
      emoji: '🔥',
      label: progress.streak?.count === 1 ? 'Day fruit streak' : 'Days fruit streak',
      value: progress.streak?.count ?? 0,
      tone: 'orange',
    },
  ];

  return (
    <section className="fruit-progress" aria-labelledby="fruit-progress-heading">
      <div className="fruit-progress__head">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" /> {game.emoji} {game.name}
          </span>
          <h2 id="fruit-progress-heading" className="block-title">
            Fruit basket progress
          </h2>
          <p className="fruit-progress__sub">{game.progressNote}</p>
        </div>
        <Link to={game.route} className="text-link">
          Open game <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="fruit-stat-grid">
        {stats.map(({ emoji, label, value, tone }) => (
          <div key={label} className={`fruit-stat-card fruit-stat-card--${tone}`}>
            <span className="fruit-stat-card__emoji" aria-hidden="true">
              {emoji}
            </span>
            <strong className="fruit-stat-card__value">{value}</strong>
            <span className="fruit-stat-card__label">{label}</span>
          </div>
        ))}
      </div>

      <h3 className="fruit-progress__subtitle">
        <Layers size={18} aria-hidden="true" /> Challenges completed by mode
      </h3>
      <div className="fruit-mode-grid">
        {MODES.map((mode) => {
          const done = progress.modeCounts?.[mode.id] ?? 0;
          return (
            <article
              key={mode.id}
              className="fruit-mode-card"
              style={{ '--accent': mode.accent, '--tint': mode.tint }}
            >
              <span className="fruit-mode-card__emoji" aria-hidden="true">
                {mode.emoji}
              </span>
              <div className="fruit-mode-card__text">
                <h4>{mode.name}</h4>
                <p>{done === 1 ? '1 challenge completed' : `${done} challenges completed`}</p>
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="fruit-progress__subtitle">
        <Target size={18} aria-hidden="true" /> Fruit-garden levels
      </h3>
      <div className="fruit-level-progress-list">
        {FRUIT_LEVELS.map((level) => {
          const best = progress.best[level.id];
          const unlocked = level.id <= progress.unlockedLevels;
          const isCurrent = level.id === currentLevel.id;
          return (
            <article
              key={level.id}
              className={`fruit-level-progress${unlocked ? '' : ' is-locked'}${
                isCurrent ? ' is-current' : ''
              }`}
              style={{ '--accent': level.accent, '--tint': level.tint }}
            >
              <span className="fruit-level-progress__num" aria-hidden="true">
                {unlocked ? level.id : <Lock size={16} />}
              </span>
              <div className="fruit-level-progress__main">
                <div className="fruit-level-progress__head">
                  <div>
                    <h4>
                      {level.name}
                      {isCurrent && <span className="fruit-level-progress__tag">Current</span>}
                    </h4>
                    <p>
                      Level {level.id} · {level.classRange}
                    </p>
                  </div>
                  <span className="fruit-level-progress__score">
                    {best?.stars ? (
                      <>
                        <Star size={15} fill="currentColor" aria-hidden="true" /> {best.stars}/
                        {MAX_STARS_PER_RUN}
                      </>
                    ) : unlocked ? (
                      'Not played yet'
                    ) : (
                      'Locked'
                    )}
                  </span>
                </div>
                <ProgressBar
                  value={best?.stars ?? 0}
                  max={MAX_STARS_PER_RUN}
                  color={unlocked ? 'sun' : 'sky'}
                  size="sm"
                  ariaLabel={`Level ${level.id} best stars`}
                />
              </div>
            </article>
          );
        })}
      </div>
      <p className="tiny-note">
        Best scores so far: {bestStars} / {maxStarsAll} stars across all five levels ·{' '}
        {progress.unlockedLevels} of {FRUIT_LEVELS.length} levels unlocked.
      </p>

      <div className="block-head fruit-progress__badge-head">
        <h3 className="fruit-progress__subtitle">
          <Award size={18} aria-hidden="true" /> Fruit badges
        </h3>
        <span className="chip chip--leaf">
          <Sparkles size={13} aria-hidden="true" /> {earnedCount} of {achievements.length} earned
        </span>
      </div>
      <div className="fruit-badge-grid">
        {achievements.map((achievement) => {
          const earnedAt = progress.achievements?.[achievement.id];
          const earned = Boolean(earnedAt);
          return (
            <article
              key={achievement.id}
              className={`fruit-badge${earned ? ' is-earned' : ' is-locked'}`}
              style={earned ? { '--badge-tint': achievement.tint } : undefined}
            >
              <span className="fruit-badge__emoji" aria-hidden="true">
                {achievement.emoji}
              </span>
              <div>
                <h4>{achievement.name}</h4>
                <p>{achievement.description}</p>
                <span className="fruit-badge__status">
                  {earned ? (
                    <>
                      <Check size={13} aria-hidden="true" /> Earned{' '}
                      {formatShortDate(String(earnedAt).slice(0, 10))}
                    </>
                  ) : (
                    <>
                      <Lock size={12} aria-hidden="true" /> Not yet
                    </>
                  )}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {progress.recentRuns.length > 0 && (
        <>
          <h3 className="fruit-progress__subtitle">
            <Trophy size={18} aria-hidden="true" /> Recent fruit runs
          </h3>
          <ul className="fruit-recent-list">
            {progress.recentRuns.map((run) => {
              const level = getFruitLevel(run.levelId);
              const mode = getFruitMode(run.modeId);
              return (
                <li key={run.id} className="fruit-recent-item">
                  <span
                    className="fruit-recent-item__dot"
                    style={{ background: mode.accent }}
                    aria-hidden="true"
                  />
                  <div className="fruit-recent-item__text">
                    <strong>
                      {mode.emoji} {mode.name} · Level {level.id}: {level.name}
                    </strong>
                    <span>
                      {run.fruits} fruits · {run.correct} correct · {run.wrong}{' '}
                      {run.wrong === 1 ? 'oops' : 'oopses'} · {formatShortDate(run.date)}
                    </span>
                  </div>
                  <span className="fruit-recent-item__score">
                    <Star size={15} fill="currentColor" aria-hidden="true" /> {run.stars}/
                    {MAX_STARS_PER_RUN} · {run.score} pts
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
