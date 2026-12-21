/** Illustration shown on Emoji Word Mix's game card in the library. */
export default function MixCardArt() {
  return (
    <span className="ew-card-art" aria-hidden="true">
      <span className="ew-card-art__spark ew-card-art__spark--one">✨</span>
      <span className="ew-card-art__spark ew-card-art__spark--two">🪄</span>
      <span className="ew-card-art__bubble ew-card-art__bubble--one">☀️</span>
      <span className="ew-card-art__op">+</span>
      <span className="ew-card-art__bubble ew-card-art__bubble--two">🌸</span>
      <span className="ew-card-art__op">=</span>
      <span className="ew-card-art__word">
        <span className="ew-word-part ew-word-part--one">Sun</span>
        <span className="ew-word-part ew-word-part--two">flower</span>
      </span>
    </span>
  );
}
