import { useMemo, useState } from 'react';
import { Gamepad2, Sparkles } from 'lucide-react';
import GameGrid from '../components/GameGrid';
import { GAME_CATEGORIES, GAMES, AVAILABLE_GAMES } from '../games/registry';
import { joinWithOr } from '../utils/gameHelpers';

export default function Games() {
  const [category, setCategory] = useState('All');

  const counts = useMemo(() => {
    const map = { All: GAMES.length };
    GAMES.forEach((game) => {
      map[game.category] = (map[game.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const visibleGames = useMemo(
    () => (category === 'All' ? GAMES : GAMES.filter((game) => game.category === category)),
    [category]
  );

  const upcomingCount = GAMES.length - AVAILABLE_GAMES.length;
  const playableBlurb = joinWithOr(AVAILABLE_GAMES.map((game) => game.libraryBlurb));

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="chip chip--sky">
            <Gamepad2 size={14} aria-hidden="true" /> {GAMES.length} games in the library
          </span>
          <h1>The Games Library</h1>
          <p>
            {AVAILABLE_GAMES.length} games are ready to play today — {playableBlurb}.{' '}
            {upcomingCount} more games are on their way.
          </p>
        </div>
      </section>

      <section className="section--tight" aria-labelledby="library-heading">
        <div className="container">
          <h2 id="library-heading" className="sr-only">
            Choose a game
          </h2>

          <div className="filter-row" role="group" aria-label="Filter games by subject">
            {GAME_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip${category === item ? ' is-active' : ''}`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
                <span className="filter-chip__count">{counts[item] ?? 0}</span>
              </button>
            ))}
          </div>

          <p className="filter-result" aria-live="polite">
            <Sparkles size={15} aria-hidden="true" />
            Showing {visibleGames.length} {visibleGames.length === 1 ? 'game' : 'games'}
            {category !== 'All' ? ` in ${category}` : ''}. Playable games open right away.
          </p>

          <GameGrid
            games={visibleGames}
            emptyMessage="No games in this subject yet — something new is being built!"
          />
        </div>
      </section>
    </div>
  );
}
