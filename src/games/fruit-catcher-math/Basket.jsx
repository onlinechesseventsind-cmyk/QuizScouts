import { forwardRef } from 'react';

/**
 * The friendly basket character. Its horizontal position is driven by the game
 * loop through the forwarded ref, with CSS handling the bounce and wobble.
 */
const Basket = forwardRef(function Basket({ peek = '', className = '' }, ref) {
  return (
    <div ref={ref} className={`fcm-basket${className ? ` ${className}` : ''}`} data-basket="true" aria-hidden="true">
      {peek && <span className="fcm-basket__peek">{peek}</span>}
      <span className="fcm-basket__handle" />
      <span className="fcm-basket__rim" />
      <span className="fcm-basket__body">
        <span className="fcm-basket__weave" />
        <span className="fcm-basket__face">
          <span className="fcm-basket__eye" />
          <span className="fcm-basket__eye" />
        </span>
        <span className="fcm-basket__smile" />
        <span className="fcm-basket__cheek fcm-basket__cheek--left" />
        <span className="fcm-basket__cheek fcm-basket__cheek--right" />
      </span>
    </div>
  );
});

export default Basket;
