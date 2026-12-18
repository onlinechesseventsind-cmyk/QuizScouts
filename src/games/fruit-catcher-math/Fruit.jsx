import { FRUITS } from './fruitData';

/**
 * One juicy fruit. Position is updated imperatively from the game loop
 * (transform only), so React never re-renders while fruits are falling.
 */
export default function Fruit({ fruitKey, role = 'target', size = 48, fruitRef, style, className = '', ...rest }) {
  const fruit = FRUITS[fruitKey] ?? FRUITS.apple;
  return (
    <span
      ref={fruitRef}
      className={`fcm-fruit${className ? ` ${className}` : ''}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.88),
        ...style,
      }}
      data-fruit={fruit.key}
      data-fruit-role={role}
      aria-hidden="true"
      {...rest}
    >
      <span className="fcm-fruit__emoji">{fruit.emoji}</span>
    </span>
  );
}
