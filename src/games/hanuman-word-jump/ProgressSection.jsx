import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Coins,
  Flame,
  Lock,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';
import { dateKey, daysBetween, formatShortDate } from '../../utils/gameHelpers';
import { LEVELS, maxStarsForLevel } from './levels';

function todayKey() {
  return dateKey(new Date());
}

/** Streak wording for saved progress: active today / resting / not started. */
function streakMessageFor(streak) {
  if (!streak.lastDate) return 'Play a word today to start your learning streak!';
  const gap = daysBetween(streak.lastDate, todayKey());
  if (gap === 0) {
    return streak.count > 1
      ? `${streak.count} days in a row — your streak is glowing!`
      : 'You played today — your streak has started!';
  }
  if (gap === 1) return 'Play today to keep your streak going!';
  return 'Your streak is resting. Play today to start a fresh one!';
}

/**
 * Hanuman's Word Jump section on the My Progress page.
 * Every number, level row and badge comes from this game's own config and
 * progress slice, so other games never need to know about it.
 */
export default function HanumanProgressSection({ game, progress }) {
  const achievements = game.achievements;
  const earnedCount = Object.keys(progress.achievements ?? {}).length;
  const maxStarsAll = LEVELS.reduce((sum, level) => sum + maxStarsForLevel(level), 0);
  const totalBestStars = LEVELS.reduce((sum, level) => sum + (progress.best[level.id]?.stars ?? 0), 0);
  const streakMessage = streakMessageFor(progress.streak);

  const stats = [
    { icon: BookOpen, label: 'Words spelled', value: progress.totalWords, tone: 'sky' },
    { icon: Star, label: 'Stars collected', value: progress.totalStars, tone: 'sun' },
    { icon: Coins, label: 'Coins earned', value: progress.totalCoins, tone: 'orange' },
    { icon: Trophy, label: 'Rounds finished', value: progress.roundsCompleted, tone: 'leaf' },
  ];

  return (
    <>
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
              <span className="streak-card__best">
                Best: {progress.streak.best} {progress.streak.best === 1 ? 'day' : 'days'}
              </span>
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
      <section aria-labelledby="levels-progress-heading">
        <div className="block-head">
          <h2 id="levels-progress-heading" className="block-title">
            {game.name} — levels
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

      {/* Achievements */}
      <section aria-labelledby="achievements-heading">
        <div className="block-head">
          <h2 id="achievements-heading" className="block-title">
            Badges
          </h2>
          <span className="chip chip--leaf">
            <Sparkles size={13} aria-hidden="true" /> {earnedCount} of {achievements.length} earned
          </span>
        </div>

        <div className="badge-grid">
          {achievements.map((achievement) => {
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
                      {round.words} words ·{' '}
                      {round.mistakes === 0
                        ? 'no splashes!'
                        : `${round.mistakes} splash${round.mistakes === 1 ? '' : 'es'}`}{' '}
                      · {formatShortDate(round.date)}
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
    </>
  );
}
