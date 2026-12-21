/**
 * The friendly Rope Monster — Single Player's cheerful tug-of-war opponent.
 * Drawn facing right by default (mirrored in CSS like the Red Team character)
 * so it lines up with the arena and celebration scenes.
 */
export default function TugMonster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 160 170"
      className={`tow-monster${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* ground shadow */}
      <ellipse cx="80" cy="158" rx="46" ry="8" fill="rgba(34, 53, 76, 0.14)" />

      {/* grabbing arms reaching towards the rope */}
      <path
        d="M112 92 Q136 92 152 101"
        fill="none"
        stroke="#b53a31"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M112 105 Q134 106 149 107"
        fill="none"
        stroke="#e0554a"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="153" cy="101" r="9.5" fill="#ffe08a" stroke="#d3ab4e" strokeWidth="2" />
      <circle cx="150" cy="108" r="9.5" fill="#ffe08a" stroke="#d3ab4e" strokeWidth="2" />

      {/* feet */}
      <ellipse cx="57" cy="149" rx="22" ry="11" fill="#8f2f28" />
      <ellipse cx="103" cy="149" rx="22" ry="11" fill="#8f2f28" />

      {/* furry body */}
      <circle cx="43" cy="106" r="10" fill="#e0554a" />
      <circle cx="117" cy="106" r="10" fill="#e0554a" />
      <circle cx="49" cy="81" r="10" fill="#e0554a" />
      <circle cx="111" cy="81" r="10" fill="#e0554a" />
      <path
        d="M80 42 C116 42 136 68 132 100 C128 132 108 148 80 148 C52 148 32 132 28 100 C24 68 44 42 80 42 Z"
        fill="#e0554a"
      />
      <ellipse cx="80" cy="113" rx="35" ry="27" fill="#ffb3a6" />

      {/* horns */}
      <path
        d="M55 49 Q41 30 45 17 Q60 21 68 40 Z"
        fill="#ffe08a"
        stroke="#d3ab4e"
        strokeWidth="2"
      />
      <path
        d="M105 49 Q119 30 115 17 Q100 21 92 40 Z"
        fill="#ffe08a"
        stroke="#d3ab4e"
        strokeWidth="2"
      />

      {/* face */}
      <circle cx="63" cy="84" r="15" fill="#ffffff" />
      <circle cx="97" cy="84" r="15" fill="#ffffff" />
      <circle cx="67" cy="87" r="6.2" fill="#26364d" />
      <circle cx="93" cy="87" r="6.2" fill="#26364d" />
      <circle cx="69" cy="85" r="2.2" fill="#ffffff" />
      <circle cx="95" cy="85" r="2.2" fill="#ffffff" />
      <path
        d="M49 69 Q60 62 72 66"
        fill="none"
        stroke="#8f2f28"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M88 66 Q100 62 111 69"
        fill="none"
        stroke="#8f2f28"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M55 111 Q80 135 105 111 Q80 121 55 111 Z"
        fill="#7a2420"
        stroke="#7a2420"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M66 119 L70 130 L74 121 Z" fill="#ffffff" />
      <path d="M86 121 L90 130 L94 119 Z" fill="#ffffff" />
      <ellipse cx="48" cy="100" rx="6" ry="3.4" fill="#ff8f8f" opacity="0.55" />
      <ellipse cx="112" cy="100" rx="6" ry="3.4" fill="#ff8f8f" opacity="0.55" />
    </svg>
  );
}
