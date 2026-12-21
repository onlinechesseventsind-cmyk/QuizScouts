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
import { DIFFICULTIES, getDifficulty } from './gameData';
import './emoji-word-mix.css';

/**
 * Emoji Word Mix section on the My Progress page.
 * Every card, match row and badge reads from this game's own config and
 * progress slice, kept completely separate from other games.
 */
export default function MixProgressSection({ game, progress }) {
  const achievements = game.achievements;
  const earnedCount = Object.keys(progress.achievements ?? {}).length;

  const stats = [
    { emoji: '🧩', label: 'Matches played', value: progress.gamesPlayed, tone: 'violet' },
    { emoji: '🐬', label: 'Blue side wins', value: progress.blueWins, tone: 'sky' },
    { emoji: '🦊', label: 'Red side wins', value: progress.redWins, tone: 'coral' },
    { emoji: '🤝', label: 'Friendly draws', value: progress.draws, tone: 'leaf' },
    { emoji: '🙋', label: 'Solo matches', value: progress.soloGames, tone: 'violet' },
    { emoji: '🌟', label: 'Solo wins', value: progress.soloWins, tone: 'sun' },
    { emoji: '✅', label: 'Correct words', value: progress.totalCorrect, tone: 'leaf' },
    { emoji: '🎯', label: 'Rounds played', value: progress.totalRounds, tone: 'sun' },
    { emoji: '🏆', label: 'Best match score', value: progress.bestScore, tone: 'sun' },
    { emoji: '🌟', label: 'Perfect rounds', value: progress.perfectRounds, tone: 'orange' },
  ];

  return (
    <section className="ew-progress" aria-labelledby="ew-progress-heading">
      <div className="ew-progress__head">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" /> {game.emoji} {game.name}
          </span>
          <h2 id="ew-progress-heading" className="block-title">
            Emoji Word Mix progress
          </h2>
          <p className="ew-progress__sub">{game.progressNote}</p>
        </div>
        <Link to={game.route} className="text-link">
          Open game <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="ew-stat-grid">
        {stats.map(({ emoji, label, value, tone }) => (
          <div key={label} className={`ew-stat-card ew-stat-card--${tone}`}>
            <span className="ew-stat-card__emoji" aria-hidden="true">
              {emoji}
            </span>
            <strong className="ew-stat-card__value">{value}</strong>
            <span className="ew-stat-card__label">{label}</span>
          </div>
        ))}
      </div>

      <h3 className="ew-progress__subtitle">
        <Layers size={18} aria-hidden="true" /> Matches by puzzle level
      </h3>
      <div className="ew-mode-grid">
        {DIFFICULTIES.map((item) => {
          const played = progress.difficultyCounts?.[item.id] ?? 0;
          return (
            <article
              key={item.id}
              className="ew-mode-card"
              style={{ '--level-accent': item.accent, '--level-tint': item.tint }}
            >
              <span className="ew-mode-card__emoji" aria-hidden="true">
                {item.emoji}
              </span>
              <div className="ew-mode-card__text">
                <h4>{item.name}</h4>
                <p>
                  {played === 0
                    ? `${item.puzzleCount} puzzles · not played yet`
                    : played === 1
                      ? `1 match played · ${item.puzzleCount} puzzles`
                      : `${played} matches played · ${item.puzzleCount} puzzles`}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="ew-progress__subtitle">
        <Target size={18} aria-hidden="true" /> Word skills
      </h3>
      <div className="ew-topic-chips">
        {(game.skills ?? []).map((skill) => (
          <span key={skill} className="ew-topic-chip">
            <span aria-hidden="true">✨</span> {skill}
          </span>
        ))}
      </div>
      <p className="tiny-note">
        Last played: {getDifficulty(progress.lastDifficulty).name} puzzles.{' '}
        {progress.gamesPlayed > 0
          ? `Correct words: ${progress.totalCorrect} · Wrong picks & time-outs: ${progress.totalWrong} · Best single-match score: ${progress.bestScore}.`
          : 'Mix your first clues to start filling this page!'}
      </p>

      <div className="block-head ew-progress__badge-head">
        <h3 className="ew-progress__subtitle">
          <Award size={18} aria-hidden="true" /> Emoji Word Mix badges
        </h3>
        <span className="chip chip--leaf">
          <Sparkles size={13} aria-hidden="true" /> {earnedCount} of {achievements.length}{' '}
          earned
        </span>
      </div>
      <div className="ew-badge-grid">
        {achievements.map((achievement) => {
          const earnedAt = progress.achievements?.[achievement.id];
          const earned = Boolean(earnedAt);
          return (
            <article
              key={achievement.id}
              className={`ew-badge${earned ? ' is-earned' : ' is-locked'}`}
              style={earned ? { '--badge-tint': achievement.tint } : undefined}
            >
              <span className="ew-badge__emoji" aria-hidden="true">
                {achievement.emoji}
              </span>
              <div>
                <h4>{achievement.name}</h4>
                <p>{achievement.description}</p>
                <span className="ew-badge__status">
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
          <h3 className="ew-progress__subtitle">
            <Trophy size={18} aria-hidden="true" /> Recent matches
          </h3>
          <ul className="ew-recent-list">
            {progress.recentMatches.map((match) => {
              const difficulty = getDifficulty(match.difficulty);
              const isSoloMatch = match.modeId === 'single-player' || match.solo === true;
              if (isSoloMatch) {
                return (
                  <li key={match.id} className="ew-recent-item">
                    <span
                      className="ew-recent-item__dot ew-recent-item__dot--solo"
                      aria-hidden="true"
                    />
                    <div className="ew-recent-item__text">
                      <strong>
                        {match.soloWon
                          ? `🏆 ${match.blueName} won the solo mix!`
                          : `✨ ${match.blueName} played a solo mix`}
                      </strong>
                      <span>
                        {difficulty.emoji} {difficulty.name} · Single Player ·{' '}
                        {match.roundsPlayed} {match.roundsPlayed === 1 ? 'round' : 'rounds'} ·{' '}
                        {match.perfectRounds}{' '}
                        {match.perfectRounds === 1 ? 'round win' : 'round wins'} ·{' '}
                        {formatShortDate(match.date)}
                      </span>
                    </div>
                    <span className="ew-recent-item__score">
                      <Star size={15} fill="currentColor" aria-hidden="true" />{' '}
                      {match.totalCorrect} correct
                    </span>
                  </li>
                );
              }
              const isDraw = match.winner === 'draw';
              const winnerName = match.winner === 'blue' ? match.blueName : match.redName;
              return (
                <li key={match.id} className="ew-recent-item">
                  <span
                    className={`ew-recent-item__dot ew-recent-item__dot--${
                      isDraw ? 'draw' : match.winner
                    }`}
                    aria-hidden="true"
                  />
                  <div className="ew-recent-item__text">
                    <strong>
                      {isDraw
                        ? `🤝 Friendly draw · ${match.blueName} ${match.blueScore} – ${match.redScore} ${match.redName}`
                        : `🏆 ${winnerName} won ${match.blueScore} – ${match.redScore}`}
                    </strong>
                    <span>
                      {difficulty.emoji} {difficulty.name} · {match.roundsPlayed}{' '}
                      {match.roundsPlayed === 1 ? 'round' : 'rounds'} · {match.perfectRounds}{' '}
                      {match.perfectRounds === 1 ? 'round win' : 'round wins'} ·{' '}
                      {formatShortDate(match.date)}
                    </span>
                  </div>
                  <span className="ew-recent-item__score">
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
