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
import { formatShortDate } from '../../utils/gameHelpers';
import { CATEGORIES, DIFFICULTIES, getCategory, getDifficulty } from './gameData';
import './tug-of-war.css';

/**
 * Tug of War: Mathematics section on the My Progress page.
 * Every card, match row and badge reads from this game's own config and
 * progress slice, kept completely separate from other games.
 */
export default function TugProgressSection({ game, progress }) {
  const achievements = game.achievements;
  const earnedCount = Object.keys(progress.achievements ?? {}).length;

  const stats = [
    { emoji: '🪢', label: 'Matches played', value: progress.gamesPlayed, tone: 'sky' },
    { emoji: '🔵', label: 'Blue Team wins', value: progress.blueWins, tone: 'sky' },
    { emoji: '🔴', label: 'Red Team wins', value: progress.redWins, tone: 'coral' },
    { emoji: '🤝', label: 'Friendly draws', value: progress.draws, tone: 'leaf' },
    { emoji: '🧑', label: 'Solo matches', value: progress.soloGames, tone: 'violet' },
    { emoji: '🌟', label: 'Solo wins', value: progress.soloWins, tone: 'sun' },
    { emoji: '✅', label: 'Correct answers', value: progress.totalCorrect, tone: 'leaf' },
    { emoji: '🎯', label: 'Rounds played', value: progress.totalRounds, tone: 'sun' },
    { emoji: '🏆', label: 'Best match score', value: progress.bestScore, tone: 'sun' },
    { emoji: '🌟', label: 'Perfect rounds', value: progress.perfectRounds, tone: 'orange' },
  ];

  return (
    <section className="tow-progress" aria-labelledby="tow-progress-heading">
      <div className="tow-progress__head">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" /> {game.emoji} {game.name}
          </span>
          <h2 id="tow-progress-heading" className="block-title">
            Tug of War progress
          </h2>
          <p className="tow-progress__sub">{game.progressNote}</p>
        </div>
        <Link to={game.route} className="text-link">
          Open game <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="tow-stat-grid">
        {stats.map(({ emoji, label, value, tone }) => (
          <div key={label} className={`tow-stat-card tow-stat-card--${tone}`}>
            <span className="tow-stat-card__emoji" aria-hidden="true">
              {emoji}
            </span>
            <strong className="tow-stat-card__value">{value}</strong>
            <span className="tow-stat-card__label">{label}</span>
          </div>
        ))}
      </div>

      <h3 className="tow-progress__subtitle">
        <Layers size={18} aria-hidden="true" /> Matches by difficulty
      </h3>
      <div className="tow-mode-grid">
        {DIFFICULTIES.map((item) => {
          const played = progress.difficultyCounts?.[item.id] ?? 0;
          return (
            <article
              key={item.id}
              className="tow-mode-card"
              style={{ '--accent': item.accent, '--tint': item.tint }}
            >
              <span className="tow-mode-card__emoji" aria-hidden="true">
                {item.emoji}
              </span>
              <div className="tow-mode-card__text">
                <h4>{item.name}</h4>
                <p>
                  {played === 0
                    ? 'Not played yet'
                    : played === 1
                      ? '1 match played'
                      : `${played} matches played`}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="tow-progress__subtitle">
        <Target size={18} aria-hidden="true" /> Question topics
      </h3>
      <div className="tow-topic-chips">
        {CATEGORIES.map((item) => (
          <span key={item.id} className="tow-topic-chip">
            <span aria-hidden="true">{item.emoji}</span> {item.name}
          </span>
        ))}
      </div>
      <p className="tiny-note">
        Last played: {getDifficulty(progress.lastDifficulty).name} difficulty,{' '}
        {getCategory(progress.lastCategory).name}. Correct answers: {progress.totalCorrect} ·
        Incorrect answers: {progress.totalWrong} · Best single-match score: {progress.bestScore}.
      </p>

      <div className="block-head tow-progress__badge-head">
        <h3 className="tow-progress__subtitle">
          <Award size={18} aria-hidden="true" /> Tug of War badges
        </h3>
        <span className="chip chip--leaf">
          <Sparkles size={13} aria-hidden="true" /> {earnedCount} of {achievements.length}{' '}
          earned
        </span>
      </div>
      <div className="tow-badge-grid">
        {achievements.map((achievement) => {
          const earnedAt = progress.achievements?.[achievement.id];
          const earned = Boolean(earnedAt);
          return (
            <article
              key={achievement.id}
              className={`tow-badge${earned ? ' is-earned' : ' is-locked'}`}
              style={earned ? { '--badge-tint': achievement.tint } : undefined}
            >
              <span className="tow-badge__emoji" aria-hidden="true">
                {achievement.emoji}
              </span>
              <div>
                <h4>{achievement.name}</h4>
                <p>{achievement.description}</p>
                <span className="tow-badge__status">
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

      {progress.recentMatches.length > 0 && (
        <>
          <h3 className="tow-progress__subtitle">
            <Trophy size={18} aria-hidden="true" /> Recent matches
          </h3>
          <ul className="tow-recent-list">
            {progress.recentMatches.map((match) => {
              const difficulty = getDifficulty(match.difficulty);
              const category = getCategory(match.category);
              const isSolo = match.modeId === 'single-player' || match.solo === true;
              if (isSolo) {
                return (
                  <li key={match.id} className="tow-recent-item">
                    <span
                      className="tow-recent-item__dot tow-recent-item__dot--solo"
                      aria-hidden="true"
                    />
                    <div className="tow-recent-item__text">
                      <strong>
                        {match.winner === 'blue'
                          ? `🏆 ${match.blueName} won the solo tug!`
                          : match.winner === 'red'
                            ? `👹 ${match.redName} won the solo tug`
                            : `🤝 Friendly solo draw · ${match.blueName} ${match.blueScore} – ${match.redScore} ${match.redName}`}
                      </strong>
                      <span>
                        {difficulty.emoji} {difficulty.name} · {category.emoji} {category.name} ·
                        Single Player · {match.roundsPlayed}{' '}
                        {match.roundsPlayed === 1 ? 'round' : 'rounds'} · Rope at{' '}
                        {match.ropePosition}% · {formatShortDate(match.date)}
                      </span>
                    </div>
                    <span className="tow-recent-item__score">
                      <Star size={15} fill="currentColor" aria-hidden="true" />{' '}
                      {match.totalCorrect} correct
                    </span>
                  </li>
                );
              }
              const isDraw = match.winner === 'draw';
              const winnerName = match.winner === 'blue' ? match.blueName : match.redName;
              return (
                <li key={match.id} className="tow-recent-item">
                  <span
                    className={`tow-recent-item__dot tow-recent-item__dot--${
                      isDraw ? 'draw' : match.winner
                    }`}
                    aria-hidden="true"
                  />
                  <div className="tow-recent-item__text">
                    <strong>
                      {isDraw
                        ? `🤝 Friendly draw · ${match.blueName} ${match.blueScore} – ${match.redScore} ${match.redName}`
                        : `🏆 ${winnerName} won ${match.blueScore} – ${match.redScore}`}
                    </strong>
                    <span>
                      {difficulty.emoji} {difficulty.name} · {category.emoji} {category.name} ·{' '}
                      {match.roundsPlayed}{' '}
                      {match.roundsPlayed === 1 ? 'round' : 'rounds'} · Rope at{' '}
                      {match.ropePosition}% · {formatShortDate(match.date)}
                    </span>
                  </div>
                  <span className="tow-recent-item__score">
                    <Star size={15} fill="currentColor" aria-hidden="true" />{' '}
                    {match.totalCorrect} correct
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
