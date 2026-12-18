import GameCard from './GameCard';

/** Responsive grid that renders any list of games from the registry. */
export default function GameGrid({ games, emptyMessage = 'No games here yet. New adventures are on the way!' }) {
  if (!games.length) {
    return <p className="game-grid__empty">{emptyMessage}</p>;
  }

  return (
    <div className="game-grid">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
