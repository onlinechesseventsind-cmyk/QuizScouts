/**
 * The sunny fruit-garden backdrop shared by the start screen and the game.
 * Purely decorative (CSS shapes + emoji), so gameplay logic never depends on it.
 */
export default function FruitGarden({ variant = 'intro', children }) {
  return (
    <div className={`fcm-garden fcm-garden--${variant}`}>
      <div className="fcm-garden__sky" aria-hidden="true">
        <span className="fcm-garden__sun">
          <span className="fcm-garden__sun-glow" />
          <span className="fcm-garden__sun-eye fcm-garden__sun-eye--left" />
          <span className="fcm-garden__sun-eye fcm-garden__sun-eye--right" />
          <span className="fcm-garden__sun-smile" />
        </span>
        <span className="fcm-garden__cloud fcm-garden__cloud--one" />
        <span className="fcm-garden__cloud fcm-garden__cloud--two" />
        <span className="fcm-garden__cloud fcm-garden__cloud--three" />
      </div>

      <div className="fcm-garden__hills" aria-hidden="true">
        <span className="fcm-garden__hill fcm-garden__hill--back" />
        <span className="fcm-garden__hill fcm-garden__hill--front" />
      </div>

      <div className="fcm-garden__trees" aria-hidden="true">
        <span className="fcm-tree fcm-tree--one">
          <span className="fcm-tree__crown">
            <span className="fcm-tree__fruit">🍎</span>
            <span className="fcm-tree__fruit fcm-tree__fruit--b">🍎</span>
          </span>
          <span className="fcm-tree__trunk" />
        </span>
        <span className="fcm-tree fcm-tree--two">
          <span className="fcm-tree__crown fcm-tree__crown--orange">
            <span className="fcm-tree__fruit">🍊</span>
            <span className="fcm-tree__fruit fcm-tree__fruit--b">🍊</span>
          </span>
          <span className="fcm-tree__trunk" />
        </span>
        <span className="fcm-tree fcm-tree--three">
          <span className="fcm-tree__crown fcm-tree__crown--pear">
            <span className="fcm-tree__fruit">🍐</span>
            <span className="fcm-tree__fruit fcm-tree__fruit--b">🍇</span>
          </span>
          <span className="fcm-tree__trunk" />
        </span>
      </div>

      <div className="fcm-garden__grass" aria-hidden="true">
        <span className="fcm-flower fcm-flower--one">🌼</span>
        <span className="fcm-flower fcm-flower--two">🌷</span>
        <span className="fcm-flower fcm-flower--three">🌼</span>
        <span className="fcm-flower fcm-flower--four">🌻</span>
      </div>

      {children}
    </div>
  );
}
