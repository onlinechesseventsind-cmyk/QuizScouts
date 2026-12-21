import TugCharacter from './TugCharacter';
import TugMonster from './TugMonster';
import { clampRope, ROPE_BLUE_GOAL, ROPE_RED_GOAL } from './gameLogic';

/**
 * The visual Tug of War battlefield.
 * Rope position is driven by a single numeric value (0 = Blue wins,
 * 50 = centre, 100 = Red wins) and moves with a smooth CSS transition.
 */
export default function TugArena({
  ropePosition = 50,
  blueName = 'Blue Team',
  redName = 'Red Team',
  pullSide = null,
  variant = 'game',
  solo = false,
}) {
  const position = clampRope(ropePosition);
  const leader =
    position <= ROPE_BLUE_GOAL
      ? 'blue'
      : position >= ROPE_RED_GOAL
        ? 'red'
        : position < 50
          ? 'blue'
          : position > 50
            ? 'red'
            : 'center';

  const positionSummary =
    leader === 'blue'
      ? `The rope is at ${position} percent, towards ${solo ? 'your side' : blueName}.`
      : leader === 'red'
        ? `The rope is at ${position} percent, towards ${redName}.`
        : `The rope is at ${position} percent, right in the middle.`;

  return (
    <section
      className={`tow-arena tow-arena--${variant}${solo ? ' tow-arena--solo' : ''}${
        pullSide ? ` is-pulling-${pullSide}` : ''
      }`}
      data-rope-position={position}
      aria-label={`Tug of war arena. ${positionSummary}`}
    >
      <div className="tow-arena__field" aria-hidden="true">
        <span className="tow-arena__sun" />
        <span className="tow-arena__cloud tow-arena__cloud--one" />
        <span className="tow-arena__cloud tow-arena__cloud--two" />
        <span className="tow-arena__hill tow-arena__hill--one" />
        <span className="tow-arena__hill tow-arena__hill--two" />
        <span className="tow-arena__ground" />
        <span className="tow-arena__grass tow-arena__grass--one" />
        <span className="tow-arena__grass tow-arena__grass--two" />
        <span className="tow-arena__grass tow-arena__grass--three" />

        {/* Winning boundaries */}
        <div className="tow-arena__bound tow-arena__bound--blue">
          <span className="tow-arena__flag" />
          <span className="tow-arena__bound-text">{solo ? 'You win' : 'Blue wins'}</span>
        </div>
        <div className="tow-arena__bound tow-arena__bound--red">
          <span className="tow-arena__flag" />
          <span className="tow-arena__bound-text">{solo ? 'Monster wins' : 'Red wins'}</span>
        </div>

        {/* Centre line */}
        <div className="tow-arena__center-line">
          <span>Center</span>
        </div>

        {/* Team names */}
        <span className="tow-arena__team-tag tow-arena__team-tag--blue">{blueName}</span>
        <span className="tow-arena__team-tag tow-arena__team-tag--red">{redName}</span>

        {/* Teams */}
        <div
          className={`tow-team tow-team--blue${
            solo ? ' tow-team--solo' : ''
          }${pullSide === 'blue' || pullSide === 'both' ? ' is-pulling' : ''}`}
        >
          {solo ? (
            <span className="tow-team__member tow-team__member--solo">
              <TugCharacter side="blue" pose="pull" />
            </span>
          ) : (
            <>
              <span className="tow-team__member tow-team__member--back">
                <TugCharacter side="blue" pose="pull" />
              </span>
              <span className="tow-team__member tow-team__member--front">
                <TugCharacter side="blue" pose="pull" />
              </span>
            </>
          )}
        </div>
        <div
          className={`tow-team tow-team--red${
            solo ? ' tow-team--monster' : ''
          }${pullSide === 'red' || pullSide === 'both' ? ' is-pulling' : ''}`}
        >
          {solo ? (
            <span className="tow-team__member tow-team__member--monster">
              <TugMonster />
            </span>
          ) : (
            <>
              <span className="tow-team__member tow-team__member--back">
                <TugCharacter side="red" pose="pull" />
              </span>
              <span className="tow-team__member tow-team__member--front">
                <TugCharacter side="red" pose="pull" />
              </span>
            </>
          )}
        </div>

        {/* Rope */}
        <div className="tow-arena__rope">
          <span className="tow-arena__rope-line" />
        </div>

        {/* Moving knot / marker */}
        <div
          className="tow-arena__marker"
          style={{ left: `clamp(30px, ${position}%, calc(100% - 30px))` }}
        >
          <span className="tow-arena__marker-label">{position}%</span>
          <span className="tow-arena__marker-knot" />
        </div>

        {pullSide && (
          <span className={`tow-arena__callout tow-arena__callout--${pullSide}`}>
            {pullSide === 'both'
              ? 'Both teams pull! 💪'
              : solo
                ? pullSide === 'blue'
                  ? 'You pull! 💪'
                  : `${redName} pulls! 👹`
                : `${pullSide === 'blue' ? blueName : redName} pulls! 💪`}
          </span>
        )}
      </div>

      <div className="tow-arena__caption">
        <span className="tow-arena__caption-pill">🪢 Rope at {position}%</span>
        <span className="tow-arena__caption-text">
          {leader === 'center' &&
            (solo ? 'Right in the middle — pull!' : 'Right in the middle — pull together!')}
          {leader === 'blue' &&
            (solo ? "You're pulling ahead!" : `${blueName} is pulling ahead!`)}
          {leader === 'red' && `${redName} is pulling ahead!`}
        </span>
      </div>
    </section>
  );
}
