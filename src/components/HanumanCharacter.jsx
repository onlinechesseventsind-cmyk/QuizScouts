import './HanumanCharacter.css';

/**
 * A cute, child-safe cartoon Hanuman drawn entirely in SVG.
 * Moods: 'idle' | 'happy' | 'celebrate' | 'splash'
 */
export default function HanumanCharacter({ mood = 'idle', size = 180, className = '' }) {
  const happyEyes = mood === 'happy' || mood === 'celebrate';
  const bigSmile = mood === 'happy' || mood === 'celebrate';

  let leftHand = { x: 44, y: 168 };
  let rightHand = { x: 166, y: 168 };
  if (mood === 'celebrate') {
    leftHand = { x: 34, y: 104 };
    rightHand = { x: 176, y: 104 };
  } else if (mood === 'happy') {
    leftHand = { x: 38, y: 148 };
    rightHand = { x: 172, y: 148 };
  } else if (mood === 'splash') {
    leftHand = { x: 40, y: 138 };
    rightHand = { x: 170, y: 138 };
  }

  return (
    <span
      className={`hanuman hanuman--${mood} ${className}`.trim()}
      style={{ width: size, height: size * (240 / 220) }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* soft ground shadow */}
        <ellipse cx="105" cy="224" rx="54" ry="9" fill="rgba(34, 53, 76, 0.12)" />

        {/* tail */}
        <g className="hanuman__tail">
          <path
            d="M154 182 C 190 186 208 156 192 128 C 184 114 166 116 168 132"
            stroke="#E0742A"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="168" cy="133" r="9" fill="#FFD166" stroke="#E0A21F" strokeWidth="3" />
        </g>

        {/* feet */}
        <ellipse cx="84" cy="206" rx="19" ry="12" fill="#FFD9B8" stroke="#D9661F" strokeWidth="3" />
        <ellipse cx="126" cy="206" rx="19" ry="12" fill="#FFD9B8" stroke="#D9661F" strokeWidth="3" />
        <path d="M76 208 v5 M84 209 v6 M92 208 v5 M118 208 v5 M126 209 v6 M134 208 v5" stroke="#D9661F" strokeWidth="2" strokeLinecap="round" />

        {/* body */}
        <ellipse cx="105" cy="158" rx="46" ry="48" fill="#F08A3C" stroke="#D9661F" strokeWidth="3" />
        <ellipse cx="105" cy="150" rx="29" ry="30" fill="#FFE6CC" />

        {/* dhoti */}
        <path
          d="M62 180 Q105 170 148 180 L143 204 Q105 213 67 204 Z"
          fill="#FFD166"
          stroke="#E0A21F"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M105 176 V209" stroke="#E0A21F" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M78 186 Q82 194 79 201 M132 186 Q128 194 131 201" stroke="#E0A21F" strokeWidth="2.5" strokeLinecap="round" />

        {/* arms */}
        <path
          d={`M70 142 L${leftHand.x} ${leftHand.y}`}
          stroke="#F08A3C"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d={`M140 142 L${rightHand.x} ${rightHand.y}`}
          stroke="#F08A3C"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <circle cx={leftHand.x} cy={leftHand.y} r="11" fill="#FFD9B8" stroke="#D9661F" strokeWidth="3" />
        <circle cx={rightHand.x} cy={rightHand.y} r="11" fill="#FFD9B8" stroke="#D9661F" strokeWidth="3" />

        {/* ears */}
        <circle cx="57" cy="94" r="17" fill="#F08A3C" stroke="#D9661F" strokeWidth="3" />
        <circle cx="153" cy="94" r="17" fill="#F08A3C" stroke="#D9661F" strokeWidth="3" />
        <circle cx="59" cy="95" r="8.5" fill="#FFD3B0" />
        <circle cx="151" cy="95" r="8.5" fill="#FFD3B0" />

        {/* head */}
        <circle cx="105" cy="90" r="47" fill="#F08A3C" stroke="#D9661F" strokeWidth="3" />

        {/* crown */}
        <path
          d="M75 56 L68 28 L88 41 L105 20 L122 41 L142 28 L135 56 Z"
          fill="#FFD166"
          stroke="#E0A21F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="105" cy="43" r="5" fill="#E5604A" />
        <circle cx="80" cy="46" r="3" fill="#E5604A" />
        <circle cx="130" cy="46" r="3" fill="#E5604A" />

        {/* face mask */}
        <path
          d="M105 95 C 92 79, 66 88, 71 108 C 75 124, 96 127, 105 116 C 114 127, 135 124, 139 108 C 144 88, 118 79, 105 95 Z"
          fill="#FFE9D2"
        />

        {/* tilak */}
        <path d="M105 66 V78" stroke="#D9563F" strokeWidth="4" strokeLinecap="round" />

        {/* cheeks */}
        <circle cx="78" cy="106" r="7" fill="#FF9E8A" opacity="0.55" />
        <circle cx="132" cy="106" r="7" fill="#FF9E8A" opacity="0.55" />

        {/* eyes */}
        {happyEyes ? (
          <>
            <path d="M81 92 Q88 83 95 92" stroke="#2B3A55" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M115 92 Q122 83 129 92" stroke="#2B3A55" strokeWidth="4.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="88" cy="90" r={mood === 'splash' ? 7.5 : 6.5} fill="#2B3A55" />
            <circle cx="122" cy="90" r={mood === 'splash' ? 7.5 : 6.5} fill="#2B3A55" />
            <circle cx="86" cy="88" r="2.2" fill="#FFFFFF" />
            <circle cx="120" cy="88" r="2.2" fill="#FFFFFF" />
          </>
        )}

        {/* brows */}
        <path d="M80 79 Q88 75 95 79" stroke="#9C4A16" strokeWidth="3" strokeLinecap="round" />
        <path d="M115 79 Q122 75 130 79" stroke="#9C4A16" strokeWidth="3" strokeLinecap="round" />

        {/* nose */}
        <path d="M100 99 Q105 96 110 99 Q108 104 105 104 Q102 104 100 99 Z" fill="#D9661F" />

        {/* mouth */}
        {mood === 'splash' ? (
          <ellipse cx="105" cy="112" rx="6.5" ry="7.5" fill="#9C3D2E" />
        ) : bigSmile ? (
          <>
            <path d="M92 105 Q105 124 118 105 Z" fill="#9C3D2E" />
            <path d="M100 116 Q105 112 110 116 Q105 121 100 116 Z" fill="#F08A8A" />
          </>
        ) : (
          <path d="M96 107 Q105 115 114 107" stroke="#8A3A1F" strokeWidth="4.5" strokeLinecap="round" />
        )}
      </svg>

      {mood === 'celebrate' && (
        <>
          <span className="hanuman__spark hanuman__spark--1">✦</span>
          <span className="hanuman__spark hanuman__spark--2">✦</span>
          <span className="hanuman__spark hanuman__spark--3">✧</span>
        </>
      )}

      {mood === 'splash' && (
        <>
          <span className="hanuman__drop hanuman__drop--1" />
          <span className="hanuman__drop hanuman__drop--2" />
          <span className="hanuman__drop hanuman__drop--3" />
        </>
      )}
    </span>
  );
}
