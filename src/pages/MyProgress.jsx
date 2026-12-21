import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, Play, RotateCcw, X } from 'lucide-react';
import { GAMES, PLAYABLE_GAMES } from '../games/registry';
import { useGameProgress } from '../hooks/useGameProgress';
import { joinWithAnd, joinWithOr } from '../utils/gameHelpers';

export default function MyProgress() {
  const { gameProgress, resetProgress } = useGameProgress();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const fresh = PLAYABLE_GAMES.every((game) => game.progress.isFresh(gameProgress[game.id]));
  const upcomingCount = GAMES.length - PLAYABLE_GAMES.length;
  const resetScope = joinWithAnd(PLAYABLE_GAMES.map((game) => game.name));
  const emptyHints = joinWithOr(
    PLAYABLE_GAMES.map((game) => game.emptyHint),
    { commaBeforeOr: false }
  );
  const scopeWord = PLAYABLE_GAMES.length === 2 ? 'both' : 'all';
  const gamesWord = PLAYABLE_GAMES.length === 2 ? 'both games' : 'all games';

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
    setStatusNote(`Progress cleared for ${gamesWord}. A brand-new adventure starts now!`);
  };

  return (
    <div className="page progress-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="chip chip--sun">
            <Award size={14} aria-hidden="true" /> Saved on this device
          </span>
          <h1>My Progress</h1>
          <p>
            Every word you spell, fruit you catch, rope you pull and clue you mix adds a little
            sparkle to your adventure. Come back any time — each game keeps its own progress saved
            right here.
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
                {emptyHints} and watch your progress fill up.
              </p>
            </div>
            <div className="empty-banner__actions">
              {PLAYABLE_GAMES.map((game, index) => (
                <Link
                  key={game.id}
                  to={game.route}
                  className={`btn ${index === 0 ? 'btn--primary' : 'btn--ghost'}`}
                >
                  {index === 0 && <Play size={18} fill="currentColor" aria-hidden="true" />}{' '}
                  {index === 0 ? game.emptyCta : `${game.emoji} ${game.emptyCta}`}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* One self-contained progress section per playable game */}
        {PLAYABLE_GAMES.map((game) => {
          const Section = game.ProgressSection;
          if (!Section) return null;
          return (
            <Section key={game.id} game={game} progress={gameProgress[game.id]} />
          );
        })}

        {/* Danger zone */}
        <div className="reset-row">
          <div>
            <h2 className="block-title">Start fresh</h2>
            <p className="tiny-note">
              Clears saved progress, badges, scores and streaks for {gamesWord} on this device.
              Always ask a grown-up first.
            </p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmOpen(true)}>
            <RotateCcw size={16} aria-hidden="true" /> Reset progress
          </button>
        </div>

        <p className="tiny-note">
          More games are on the way ({upcomingCount} coming soon) — your progress in {gamesWord} will
          stay safe.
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
              This will reset stars, coins, badges, unlocked levels and scores for {scopeWord}{' '}
              {resetScope} back to the beginning. It cannot be undone.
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
