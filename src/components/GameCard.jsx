import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Play } from 'lucide-react';

/**
 * One card in the games library. Available games are playable links,
 * upcoming games show a clear (non-interactive) "Coming soon" label.
 * Card artwork comes from each game's own config (`CardArt`), or an emoji.
 */
export default function GameCard({ game }) {
  const available = game.status === 'available' && Boolean(game.Component);
  const CardArt = game.CardArt;

  return (
    <article
      className={`game-card${available ? ' game-card--available' : ' game-card--soon'}`}
      style={{ '--accent': game.accent, '--tint': game.tint }}
    >
      <div className="game-card__art" aria-hidden="true">
        <span className="game-card__blob game-card__blob--one" />
        <span className="game-card__blob game-card__blob--two" />

        {CardArt ? (
          <CardArt />
        ) : (
          <span className="game-card__emoji">{game.emoji}</span>
        )}

        <span className={`game-card__badge${available ? ' is-live' : ''}`}>
          {available ? (
            <>
              <Play size={12} fill="currentColor" /> Playable
            </>
          ) : (
            <>
              <Clock3 size={12} /> Coming soon
            </>
          )}
        </span>
      </div>

      <div className="game-card__body">
        <p className="game-card__category">{game.categoryLabel}</p>
        <h3 className="game-card__title">{game.name}</h3>
        <p className="game-card__desc">{game.description}</p>

        <div className="game-card__meta">
          <span className="chip chip--muted">{game.ageRange}</span>
        </div>

        <div className="game-card__footer">
          {available ? (
            <Link to={game.route} className="btn btn--primary btn--sm">
              Play now <ArrowRight size={16} />
            </Link>
          ) : (
            <span className="game-card__soon">
              <Clock3 size={15} /> Coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
