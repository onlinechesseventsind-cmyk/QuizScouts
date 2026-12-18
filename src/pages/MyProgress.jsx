import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Coins,
  Flame,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import ProgressBar from '../components/ProgressBar';
import { ACHIEVEMENTS, FRUIT_ACHIEVEMENTS } from '../data/achievements';
import { GAMES, AVAILABLE_GAMES } from '../data/games';
import { LEVELS, maxStarsForLevel } from '../data/levels';
import { FRUIT_LEVELS, MODES, getFruitLevel, getFruitMode } from '../games/fruit-catcher-math/fruitData';
import { MAX_STARS_PER_RUN } from '../games/fruit-catcher-math/gameLogic';
import { useGameProgress } from '../hooks/useGameProgress';
import { dateKey, daysBetween, formatShortDate } from '../utils/gameHelpers';

function todayKey() {
  return dateKey(new Date());
}

export default function MyProgress() {
  const { progress, fruitProgress, resetProgress } = useGameProgress();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const game = AVAILABLE_GAMES.find((item) => item.id === 'hanuman-word-jump') ?? AVAILABLE_GAMES[0];
  const fruitGame = GAMES.find((item) => item.id === 'fruit-catcher-math');
  const earnedCount = Object.keys(progress.achievements).length;
  const fruitEarnedCount = Object.keys(fruitProgress.achievements ?? {}).length;
  const hanumanFresh = progress.totalWords === 0 && progress.roundsCompleted === 0;
  const fruitFresh = fruitProgress.totalFruits === 0 && fruitProgress.totalChallenges === 0;
  const fresh = hanumanFresh && fruitFresh;
  const maxStarsAll = LEVELS.reduce((sum, level) => sum + maxStarsForLevel(level), 0);
  const totalBestStars = LEVELS.reduce((sum, level) => sum + (progress.best[level.id]?.stars ?? 0), 0);
  const fruitMaxStarsAll = FRUIT_LEVELS.length * MAX_STARS_PER_RUN;
  const fruitBestStars = FRUIT_LEVELS.reduce(
    (sum, level) => sum + (fruitProgress.best[level.id]?.stars ?? 0),
    0
  );
  const fruitCurrentLevel = getFruitLevel(fruitProgress.lastLevel);

  // Streak wording: active today / resting / not started.
  let streakMessage = 'Play a word today to start your learning streak!';
  if (progress.streak.lastDate) {
    const gap = daysBetween(progress.streak.lastDate, todayKey());
    if (gap === 0) {
      streakMessage =
        progress.streak.count > 1
          ? `${progress.streak.count} days in a row — your streak is glowing!`
          : 'You played today — your streak has started!';
    } else if (gap === 1) {
      streakMessage = 'Play today to keep your streak going!';
    } else {
      streakMessage = 'Your streak is resting. Play today to start a fresh one!';
    }
  }

  useEffect(() => {
    if (!confirmOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setConfirmOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmOpen]);

  const handleReset = () => {
    resetProgress();
    setConfirmOpen(false);
    setStatusNote('Progress cleared for both games. A brand-new adventure starts now!');
  };

  const stats = [
    { icon: BookOpen, label: 'Words spelled', value: progress.totalWords, tone: 'sky' },
    { icon: Star, label: 'Stars collected', value: progress.totalStars, tone: 'sun' },
    { icon: Coins, label: 'Coins earned', value: progress.totalCoins, tone: 'orange' },
    { icon: Trophy, label: 'Rounds finished', value: progress.roundsCompleted, tone: 'leaf' },
  ];

  const fruitStats = [
    { emoji: '🧺', label: 'Fruits collected', value: fruitProgress.totalFruits, tone: 'coral' },
    {
      emoji: '✅',
      label: 'Challenges completed',
      value: fruitProgress.totalChallenges,
      tone: 'leaf',
    },
    { emoji: '⭐', label: 'Stars collected', value: fruitProgress.totalStars, tone: 'sun' },
    { emoji: '🪙', label: 'Coins earned', value: fruitProgress.totalCoins, tone: 'orange' },
    { emoji: '🏆', label: 'Best score', value: fruitProgress.bestScore, tone: 'sun' },
    {
      emoji: '🗺️',
      label: `Current level: ${fruitCurrentLevel.name}`,
      value: `Level ${fruitCurrentLevel.id}`,
      tone: 'sky',
    },
    {
      emoji: '🔓',
      label: 'Levels unlocked',
      value: `${fruitProgress.unlockedLevels} / ${FRUIT_LEVELS.length}`,
      tone: 'leaf',
    },
    {
      emoji: '🔥',
      label: fruitProgress.streak?.count === 1 ? 'Day fruit streak' : 'Days fruit streak',
      value: fruitProgress.streak?.count ?? 0,
      tone: 'orange',
    },
  ];

  return (
    <div className="page progress-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="chip chip--sun">
            <Award size={14} aria-hidden="true" /> Saved on this device
          </span>
          <h1>My Progress</h1>
          <p>
            Every word you spell and every fruit you catch adds a star to your adventure. Come back
            any time — each game keeps its own progress saved right here.
          </p>
        </div>
      </section>

      <div className="container progress-layout">
        {statusNote && (
          <p className="notice" role="status">
            <Check size={18} aria-hidden="true" /> {statusNote}
          </p>
        )}

        {fresh && (
          <div className="empty-banner">
            <div>
              <h2>No stars yet — let&apos;s change that!</h2>
              <p>
                Spell your first word with Hanuman or catch your first fruit in the garden and watch
                your progress fill up.
              </p>
            </div>
            <div className="empty-banner__actions">
              {game && (
                <Link to={game.route} className="btn btn--primary">
                  <Play size={18} fill="currentColor" aria-hidden="true" /> Start playing
                </Link>
              )}
              {fruitGame && (
                <Link to={fruitGame.route} className="btn btn--ghost">
                  🍎 Try Fruit Catcher Math
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Streak */}
        <section className="streak-card" aria-label="Daily learning streak">
          <span className="streak-card__flame" aria-hidden="true">
            <Flame size={30} />
          </span>
          <div className="streak-card__text">
            <p className="streak-card__label">Learning streak</p>
            <p className="streak-card__value">
              {progress.streak.count} {progress.streak.count === 1 ? 'day' : 'days'}
              {progress.streak.best > 0 && (
                <span className="streak-card__best">Best: {progress.streak.best} {progress.streak.best === 1 ? 'day' : 'days'}</span>
              )}
            </p>
            <p className="streak-card__msg">{streakMessage}</p>
          </div>
          <div className="streak-card__dots" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <span key={day} className={day <= Math.min(progress.streak.count, 7) ? 'is-lit' : ''} />
            ))}
          </div>
        </section>

        {/* Stats */}
        <section aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="block-title">
            At a glance
          </h2>
          <div className="stat-grid">
            {stats.map(({ icon: Icon, label, value, tone }) => (
              <div key={label} className={`stat-card stat-card--${tone}`}>
                <span className="stat-card__icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <strong className="stat-card__value">{value}</strong>
                <span className="stat-card__label">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Level progress */}
        {game && (
          <section aria-labelledby="levels-progress-heading">
            <div className="block-head">
              <h2 id="levels-progress-heading" className="block-title">
                Hanuman&apos;s Word Jump — levels
              </h2>
              <Link to={game.route} className="text-link">
                Open game <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="level-progress-list">
              {LEVELS.map((level) => {
                const best = progress.best[level.id];
                const max = maxStarsForLevel(level);
                const unlocked = level.id <= progress.unlockedLevels;
                return (
                  <article
                    key={level.id}
                    className={`level-progress${unlocked ? '' : ' is-locked'}`}
                    style={{ '--accent': level.accent, '--tint': level.tint }}
                  >
                    <span className="level-progress__num" aria-hidden="true">
                      {unlocked ? level.id : <Lock size={16} />}
                    </span>
                    <div className="level-progress__main">
                      <div className="level-progress__head">
                        <div>
                          <h3>{level.name}</h3>
                          <p>
                            Level {level.id} · {level.classRange}
                          </p>
                        </div>
                        <span className="level-progress__score">
                          {best?.stars ? (
                            <>
                              <Star size={15} fill="currentColor" aria-hidden="true" /> {best.stars}/{max}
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
                        max={max}
                        color={unlocked ? 'leaf' : 'sky'}
                        size="sm"
                        ariaLabel={`Level ${level.id} best score`}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="tiny-note">
              Best scores so far: {totalBestStars} / {maxStarsAll} stars across all five levels.
            </p>
          </section>
        )}

        {/* Achievements */}
        <section aria-labelledby="achievements-heading">
          <div className="block-head">
            <h2 id="achievements-heading" className="block-title">
              Badges
            </h2>
            <span className="chip chip--leaf">
              <Sparkles size={13} aria-hidden="true" /> {earnedCount} of {ACHIEVEMENTS.length} earned
            </span>
          </div>

          <div className="badge-grid">
            {ACHIEVEMENTS.map((achievement) => {
              const earnedAt = progress.achievements[achievement.id];
              const earned = Boolean(earnedAt);
              return (
                <article
                  key={achievement.id}
                  className={`badge-card${earned ? ' is-earned' : ' is-locked'}`}
                  style={earned ? { '--badge-tint': achievement.tint } : undefined}
                >
                  <span className="badge-card__emoji" aria-hidden="true">
                    {achievement.emoji}
                  </span>
                  <div>
                    <h3>{achievement.name}</h3>
                    <p>{achievement.description}</p>
                    <span className="badge-card__status">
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
        </section>

        {/* Recent rounds */}
        {progress.recentRounds.length > 0 && (
          <section aria-labelledby="recent-heading">
            <h2 id="recent-heading" className="block-title">
              Recent rounds
            </h2>
            <ul className="recent-list">
              {progress.recentRounds.map((round) => {
                const level = LEVELS.find((item) => item.id === round.levelId) ?? LEVELS[0];
                return (
                  <li key={round.id} className="recent-item">
                    <span className="recent-item__dot" style={{ background: level.accent }} aria-hidden="true" />
                    <div className="recent-item__text">
                      <strong>
                        Level {level.id} · {level.name}
                      </strong>
                      <span>
                        {round.words} words · {round.mistakes === 0 ? 'no splashes!' : `${round.mistakes} splash${round.mistakes === 1 ? '' : 'es'}`} ·{' '}
                        {formatShortDate(round.date)}
                      </span>
                    </div>
                    <span className="recent-item__stars">
                      <Star size={15} fill="currentColor" aria-hidden="true" /> {round.stars}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* ------------------------------------------------ Fruit Catcher Math */}
        <section className="fruit-progress" aria-labelledby="fruit-progress-heading">
          <div className="fruit-progress__head">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" /> 🍎 Fruit Catcher Math
              </span>
              <h2 id="fruit-progress-heading" className="block-title">
                Fruit basket progress
              </h2>
              <p className="fruit-progress__sub">
                Saved separately from Hanuman&apos;s Word Jump, so every fruit you catch and every
                puzzle you solve stays safe right here.
              </p>
            </div>
            {fruitGame && (
              <Link to={fruitGame.route} className="text-link">
                Open game <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="fruit-stat-grid">
            {fruitStats.map(({ emoji, label, value, tone }) => (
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
              const done = fruitProgress.modeCounts?.[mode.id] ?? 0;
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
              const best = fruitProgress.best[level.id];
              const unlocked = level.id <= fruitProgress.unlockedLevels;
              const isCurrent = level.id === fruitCurrentLevel.id;
              return (
                <article
                  key={level.id}
                  className={`fruit-level-progress${unlocked ? '' : ' is-locked'}${isCurrent ? ' is-current' : ''}`}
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
                            <Star size={15} fill="currentColor" aria-hidden="true" /> {best.stars}/{MAX_STARS_PER_RUN}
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
            Best scores so far: {fruitBestStars} / {fruitMaxStarsAll} stars across all five levels ·{' '}
            {fruitProgress.unlockedLevels} of {FRUIT_LEVELS.length} levels unlocked.
          </p>

          <div className="block-head fruit-progress__badge-head">
            <h3 className="fruit-progress__subtitle">
              <Award size={18} aria-hidden="true" /> Fruit badges
            </h3>
            <span className="chip chip--leaf">
              <Sparkles size={13} aria-hidden="true" /> {fruitEarnedCount} of {FRUIT_ACHIEVEMENTS.length} earned
            </span>
          </div>
          <div className="fruit-badge-grid">
            {FRUIT_ACHIEVEMENTS.map((achievement) => {
              const earnedAt = fruitProgress.achievements?.[achievement.id];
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

          {fruitProgress.recentRuns.length > 0 && (
            <>
              <h3 className="fruit-progress__subtitle">
                <Trophy size={18} aria-hidden="true" /> Recent fruit runs
              </h3>
              <ul className="fruit-recent-list">
                {fruitProgress.recentRuns.map((run) => {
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

        {/* Danger zone */}
        <div className="reset-row">
          <div>
            <h2 className="block-title">Start fresh</h2>
            <p className="tiny-note">
              Clears saved stars, badges, unlocked levels and streaks for both games on this device.
              Always ask a grown-up first.
            </p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmOpen(true)}>
            <RotateCcw size={16} aria-hidden="true" /> Reset progress
          </button>
        </div>

        <p className="tiny-note">
          More games are on the way ({GAMES.length - AVAILABLE_GAMES.length} coming soon) — your
          progress in both games will stay safe.
        </p>
      </div>

      {confirmOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setConfirmOpen(false);
          }}
        >
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="reset-title">
            <button
              type="button"
              className="modal-card__close"
              onClick={() => setConfirmOpen(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <span className="modal-card__icon" aria-hidden="true">
              <RotateCcw size={26} />
            </span>
            <h2 id="reset-title">Clear all progress?</h2>
            <p>
              This will reset stars, coins, badges and unlocked levels for both Hanuman&apos;s Word
              Jump and Fruit Catcher Math back to the beginning. It cannot be undone.
            </p>
            <div className="modal-card__actions">
              <button type="button" className="btn btn--leaf" onClick={() => setConfirmOpen(false)}>
                Keep my progress
              </button>
              <button type="button" className="btn btn--ghost" onClick={handleReset}>
                Yes, reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
