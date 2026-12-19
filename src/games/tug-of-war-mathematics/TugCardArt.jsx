import TugCharacter from './TugCharacter';

/** Illustration shown on Tug of War: Mathematics's game card in the library. */
export default function TugCardArt() {
  return (
    <span className="game-card__tug-art" aria-hidden="true">
      <span className="game-card__tug-sun" />
      <span className="game-card__tug-cloud game-card__tug-cloud--one" />
      <span className="game-card__tug-cloud game-card__tug-cloud--two" />
      <span className="game-card__tug-ground" />
      <span className="game-card__tug-rope" />
      <span className="game-card__tug-char game-card__tug-char--blue">
        <TugCharacter side="blue" pose="pull" />
      </span>
      <span className="game-card__tug-char game-card__tug-char--red">
        <TugCharacter side="red" pose="pull" />
      </span>
      <span className="game-card__tug-knot" />
    </span>
  );
}
