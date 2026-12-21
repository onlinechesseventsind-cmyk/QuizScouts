import {
  Brain,
  Clock3,
  Play,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import MixTopBar from './MixTopBar';

const HIGHLIGHTS = [
  { icon: Users, label: '2 teams, 2 players or solo' },
  { icon: Sparkles, label: '50 emoji word puzzles' },
  { icon: Brain, label: 'Medium & Hard mixes' },
  { icon: Volume2, label: 'Words read aloud' },
  { icon: Clock3, label: 'Optional round timer' },
];

export default function MixStartScreen({
  progress,
  soundOn,
  onToggleSound,
  onStart,
  onHowTo,
  onSelectDifficulty,
  onExit,
}) {
  return (
    <div className="ew-app ew-screen">
      <MixTopBar onExit={onExit} showSound={false} />

      <main className="ew-home">
        <div className="ew-home__intro">
          <span className="ew-chip ew-chip--sun">
            <Sparkles size={15} aria-hidden="true" /> English adventure · 1 or 2 players
          </span>
          <h1 className="ew-home__title">
            <span>EMOJI WORD</span> <span className="ew-home__title-accent">MIX</span>
          </h1>
          <p className="ew-home__subtitle">Mix two clues. Pick one word. Play together or solo!</p>
          <p className="ew-home__text">
            Two emoji clues mix together to make a compound word — like ☀️ + 🌸 = Sunflower.
            Race as two teams, go head-to-head with a friend, or mix the clues all by yourself!
          </p>

          <div className="ew-home__actions">
            <button type="button" className="ew-btn ew-btn--primary ew-btn--lg" onClick={onStart}>
              <Play size={20} fill="currentColor" aria-hidden="true" /> Start Game
            </button>
            <button type="button" className="ew-btn ew-btn--ghost ew-btn--lg" onClick={onHowTo}>
              How to Play
            </button>
            <button
              type="button"
              className="ew-btn ew-btn--ghost ew-btn--lg"
              onClick={onSelectDifficulty}
            >
              Select Difficulty
            </button>
            <button
              type="button"
              className={`ew-btn ew-btn--sound ew-btn--lg${soundOn ? ' is-on' : ''}`}
              onClick={onToggleSound}
              aria-pressed={soundOn}
            >
              {soundOn ? (
                <Volume2 size={20} aria-hidden="true" />
              ) : (
                <VolumeX size={20} aria-hidden="true" />
              )}
              Sound {soundOn ? 'On' : 'Off'}
            </button>
          </div>

          {progress?.gamesPlayed > 0 && (
            <p className="ew-home__saved">
              🏅 {progress.gamesPlayed} {progress.gamesPlayed === 1 ? 'match' : 'matches'} played
              {progress.bestScore > 0 ? ` · Best score ${progress.bestScore}` : ''}
            </p>
          )}

          <ul className="ew-home__highlights" aria-label="Game highlights">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="ew-home__visual" aria-hidden="true">
          <span className="ew-home__blob ew-home__blob--one" />
          <span className="ew-home__blob ew-home__blob--two" />
          <span className="ew-home__blob ew-home__blob--three" />

          <div className="ew-hero-card ew-hero-card--main">
            <span className="ew-hero-card__tag">✨ Mix it!</span>
            <div className="ew-hero-card__row">
              <span className="ew-hero-emoji ew-hero-emoji--one">☀️</span>
              <span className="ew-hero-op">+</span>
              <span className="ew-hero-emoji ew-hero-emoji--two">🌸</span>
              <span className="ew-hero-op">=</span>
              <span className="ew-hero-word">
                <span className="ew-word-part ew-word-part--one">Sun</span>
                <span className="ew-word-part ew-word-part--two">flower</span>
              </span>
            </div>
            <div className="ew-hero-card__foot">
              <span className="ew-word-part ew-word-part--one">Sun</span>
              <span className="ew-hero-foot__x">+</span>
              <span className="ew-word-part ew-word-part--two">flower</span>
              <span className="ew-hero-foot__x">=</span>
              <strong>Sunflower</strong>
            </div>
          </div>

          <div className="ew-hero-mini ew-hero-mini--one">
            <span>🌧️ + 🏹 =</span> <strong>Rainbow</strong>
          </div>
          <div className="ew-hero-mini ew-hero-mini--two">
            <span>🧈 + 🪰 =</span> <strong>Butterfly</strong>
          </div>

          <span className="ew-hero-spark ew-hero-spark--one">✨</span>
          <span className="ew-hero-spark ew-hero-spark--two">⭐</span>
          <span className="ew-hero-spark ew-hero-spark--three">🪄</span>
          <span className="ew-hero-badge">🧩 50 puzzles</span>
        </div>
      </main>
    </div>
  );
}
