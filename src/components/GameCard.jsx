import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Play } from 'lucide-react';
import HanumanCharacter from './HanumanCharacter';

/**
 * One card in the games library. Available games are playable links,
 * upcoming games show a clear (non-interactive) "Coming soon" label.
 */
export default function GameCard({ game }) {
  const available = game.status === 'available';

  return (
    <article
      className={`game-card${available ? ' game-card--available' : ' game-card--soon'}`}
      style={{ '--accent': game.accent, '--tint': game.tint }}
    >
      <div className="game-card__art" aria-hidden="true">
        <span className="game-card__blob game-card__blob--one" />
        <span className="game-card__blob game-card__blob--two" />

        {game.art === 'hanuman' ? (
          <HanumanCharacter mood="happy" size={118} className="game-card__hanuman" />
        ) : game.art === 'fruit' ? (
          <span className="game-card__fruit-art">
            <span className="game-card__fruit game-card__fruit--apple">🍎</span>
            <span className="game-card__fruit game-card__fruit--banana">🍌</span>
            <span className="game-card__fruit game-card__fruit--grape">🍇</span>
            <span className="game-card__fruit game-card__fruit--orange">🍊</span>
            <span className="game-card__fruit game-card__fruit--strawberry">🍓</span>
            <span className="game-card__fruit-basket">🧺</span>
          </span>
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
