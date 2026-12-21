import {
  Brain,
  Clock3,
  Play,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import TugArena from './TugArena';
import TugTopBar from './TugTopBar';

const HIGHLIGHTS = [
  { icon: Users, label: '2 teams, 2 players or solo' },
  { icon: Brain, label: '4 difficulty levels' },
  { icon: Sparkles, label: '5 maths categories' },
  { icon: Clock3, label: 'Optional round timer' },
];

export default function TugStartScreen({
  progress,
  soundOn,
  onToggleSound,
  onStart,
  onHowTo,
  onSelectDifficulty,
  onExit,
}) {
  return (
    <div className="tow-app tow-screen">
      <TugTopBar onExit={onExit} showSound={false} />

      <main className="tow-home">
        <div className="tow-home__intro">
          <span className="tow-chip tow-chip--sun">
            <Sparkles size={15} aria-hidden="true" /> Maths adventure · 1 or 2 players
          </span>
          <h1 className="tow-home__title">
            <span>TUG OF WAR:</span> <span>MATHEMATICS</span>
          </h1>
          <p className="tow-home__subtitle">
            Think Fast. Solve Smart. Pull Together. Win Together!
          </p>
          <p className="tow-home__text">
            Answer the maths question, pull the rope towards your side and celebrate — play as
            two teams, go head-to-head with a friend, or take on the friendly Rope Monster all
            by yourself!
          </p>

          <div className="tow-home__actions">
            <button type="button" className="tow-btn tow-btn--primary tow-btn--lg" onClick={onStart}>
              <Play size={20} fill="currentColor" aria-hidden="true" /> Start Game
            </button>
            <button type="button" className="tow-btn tow-btn--ghost tow-btn--lg" onClick={onHowTo}>
              How to Play
            </button>
            <button
              type="button"
              className="tow-btn tow-btn--ghost tow-btn--lg"
              onClick={onSelectDifficulty}
            >
              Select Difficulty
            </button>
            <button
              type="button"
              className={`tow-btn tow-btn--sound tow-btn--lg${soundOn ? ' is-on' : ''}`}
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
            <p className="tow-home__saved">
              🏅 {progress.gamesPlayed} {progress.gamesPlayed === 1 ? 'match' : 'matches'} played
              {progress.bestScore > 0 ? ` · Best score ${progress.bestScore}` : ''}
            </p>
          )}

          <ul className="tow-home__highlights" aria-label="Game highlights">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="tow-home__visual">
          <span className="tow-home__blob tow-home__blob--one" aria-hidden="true" />
          <span className="tow-home__blob tow-home__blob--two" aria-hidden="true" />
          <div className="tow-home__arena">
            <TugArena variant="hero" ropePosition={50} blueName="Blue Team" redName="Red Team" />
          </div>
          <div className="tow-home__equation tow-home__equation--one" aria-hidden="true">
            7 + 8 = 15
          </div>
          <div className="tow-home__equation tow-home__equation--two" aria-hidden="true">
            6 × 4 = 24
          </div>
          <div className="tow-home__equation tow-home__equation--three" aria-hidden="true">
            36 ÷ 6 = 6
          </div>
        </div>
      </main>
    </div>
  );
}
