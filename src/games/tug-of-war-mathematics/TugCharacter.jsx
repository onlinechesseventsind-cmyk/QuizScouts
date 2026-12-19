/**
 * Cute cartoon tug-of-war team character drawn with plain SVG.
 * Facing right by default (Blue Team); CSS mirrors it for the Red Team.
 */
const PALETTES = {
  blue: {
    shirt: '#2f7fc1',
    shirtDark: '#1f5f93',
    cap: '#1d6aa6',
    capDark: '#134b78',
    shoe: '#213a54',
    pants: '#38506b',
  },
  red: {
    shirt: '#d24a4a',
    shirtDark: '#a63434',
    cap: '#c13d3d',
    capDark: '#8e2626',
    shoe: '#4a2a34',
    pants: '#5d3a45',
  },
};

export default function TugCharacter({ side = 'blue', pose = 'pull', className = '' }) {
  const palette = PALETTES[side] ?? PALETTES.blue;
  const cheering = pose === 'cheer';
  const skin = '#ffd7ba';
  const skinLine = '#e7b18c';

  return (
    <svg
      viewBox="0 0 160 170"
      className={`tow-character tow-character--${side} tow-character--${pose}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* ground shadow */}
      <ellipse cx="80" cy="158" rx="44" ry="8" fill="rgba(34, 53, 76, 0.14)" />

      {/* arms behind the body */}
      {cheering ? (
        <>
          <path
            d="M62 90 Q35 70 30 42"
            fill="none"
            stroke={palette.shirt}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M98 90 Q125 70 130 42"
            fill="none"
            stroke={palette.shirt}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="30" cy="38" r="9" fill={skin} stroke={skinLine} strokeWidth="2" />
          <circle cx="130" cy="38" r="9" fill={skin} stroke={skinLine} strokeWidth="2" />
        </>
      ) : (
        <>
          <path
            d="M103 88 Q132 89 151 100"
            fill="none"
            stroke={palette.shirtDark}
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M102 101 Q128 102 147 103"
            fill="none"
            stroke={palette.shirt}
            strokeWidth="14"
            strokeLinecap="round"
          />
          <circle cx="152" cy="100" r="8.5" fill={skin} stroke={skinLine} strokeWidth="2" />
          <circle cx="148" cy="103" r="8.5" fill={skin} stroke={skinLine} strokeWidth="2" />
        </>
      )}

      {/* legs and shoes */}
      <path
        d="M68 124 L54 151"
        fill="none"
        stroke={palette.pants}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M94 124 L108 151"
        fill="none"
        stroke={palette.pants}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <rect
        x="39"
        y="147"
        width="31"
        height="15"
        rx="7.5"
        transform="rotate(-8 54 154)"
        fill={palette.shoe}
      />
      <rect
        x="94"
        y="147"
        width="32"
        height="15"
        rx="7.5"
        transform="rotate(8 109 154)"
        fill={palette.shoe}
      />

      {/* torso / jersey */}
      <rect x="49" y="74" width="62" height="56" rx="25" fill={palette.shirt} />
      <path
        d="M59 98 Q80 107 101 98"
        fill="none"
        stroke={palette.shirtDark}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M80 106 L83.4 113.1 L91.2 114.2 L85.5 119.7 L86.9 127.4 L80 123.9 L73.1 127.4 L74.5 119.7 L68.8 114.2 L76.6 113.1 Z"
        fill="#ffffff"
        opacity="0.94"
      />

      {/* ears */}
      <circle cx="48" cy="54" r="7.5" fill={skin} stroke={skinLine} strokeWidth="2" />
      <circle cx="112" cy="54" r="7.5" fill={skin} stroke={skinLine} strokeWidth="2" />

      {/* head */}
      <circle cx="80" cy="51" r="29" fill={skin} stroke={skinLine} strokeWidth="2.5" />

      {/* cap */}
      <path
        d="M51 45 A29 29 0 0 1 109 45 L109 49 L51 49 Z"
        fill={palette.cap}
      />
      <path
        d="M87 45 Q113 42 121 52 Q103 56 85 52 Z"
        fill={palette.capDark}
      />
      <circle cx="80" cy="24" r="5" fill="#ffd166" />
      <path
        d="M59 46 Q80 40 101 46"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* face */}
      <path
        d="M61 48 Q66 45 71 47"
        fill="none"
        stroke="#6d452f"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M89 47 Q94 45 99 48"
        fill="none"
        stroke="#6d452f"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="69" cy="55" r="4.6" fill="#22354c" />
      <circle cx="91" cy="55" r="4.6" fill="#22354c" />
      <circle cx="70.6" cy="53.4" r="1.7" fill="#ffffff" />
      <circle cx="92.6" cy="53.4" r="1.7" fill="#ffffff" />
      <ellipse cx="59" cy="64" rx="5.4" ry="3.2" fill="#ff9d8a" opacity="0.5" />
      <ellipse cx="101" cy="64" rx="5.4" ry="3.2" fill="#ff9d8a" opacity="0.5" />
      {cheering ? (
        <>
          <path
            d="M67 64 Q80 68 93 64 Q89 80 80 80 Q71 80 67 64 Z"
            fill="#8a4633"
          />
          <path d="M75 74 Q80 77 85 74 Q80 81 75 74 Z" fill="#ff8f8f" />
        </>
      ) : (
        <path
          d="M69 65 Q80 74 91 65"
          fill="none"
          stroke="#7a3d27"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
