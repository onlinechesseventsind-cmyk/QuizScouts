import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Play,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MODES, getFruitMode } from './fruitData';

export default function ModeSelection({
  modeId,
  fruitProgress,
  soundOn,
  onToggleSound,
  onPick,
  onBack,
  onExit,
}) {
  const currentMode = getFruitMode(modeId);

  return (
    <div className="fcm-shell fcm-modes-screen">
      <header className="fcm-topbar fcm-topbar--static">
        <button type="button" className="fcm-back" onClick={onBack} aria-label="Back to game start">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Start</span>
        </button>

        <Link to="/" className="fcm-brand" aria-label="Little Learners home">
          <span className="fcm-brand__mark" aria-hidden="true">
            <Sun size={19} strokeWidth={2.6} />
          </span>
          <span>Little Learners</span>
        </Link>

        <div className="fcm-topbar__spacer" />

        <button
          type="button"
          className={`fcm-icon-btn${soundOn ? ' is-on' : ''}`}
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </header>

      <main className="fcm-picker">
        <div className="fcm-picker__head">
          <span className="eyebrow">
            <Sparkles size={15} aria-hidden="true" /> 🍎 Fruit Catcher Math
          </span>
          <h1>Choose a game mode</h1>
          <p>
            Every mode is open at your unlocked levels — pick the math idea you would like to practise
            today. Next you will choose a fruit-garden level.
          </p>
        </div>

        <div className="fcm-mode-grid">
          {MODES.map((mode) => {
            const completed = fruitProgress.modeCounts?.[mode.id] ?? 0;
            const isCurrent = mode.id === currentMode.id;
            return (
              <article
                key={mode.id}
                className={`fcm-mode-card${isCurrent ? ' is-current' : ''}`}
                style={{ '--accent': mode.accent, '--tint': mode.tint }}
                data-mode-card={mode.id}
              >
                <div className="fcm-mode-card__art" aria-hidden="true">
                  <span className="fcm-mode-card__blob" />
                  <span className="fcm-mode-card__emoji">{mode.emoji}</span>
                  <span className="fcm-mode-card__fruits">
                    <span>🍎</span>
                    <span>🍌</span>
                    <span>🍇</span>
                  </span>
                </div>

                <div className="fcm-mode-card__body">
                  <p className="fcm-mode-card__kicker">
                    {mode.emoji} Mode · {completed} challenge{completed === 1 ? '' : 's'} done
                  </p>
                  <h2 className="fcm-mode-card__name">{mode.name}</h2>
                  <p className="fcm-mode-card__tagline">{mode.tagline}</p>
                  <p className="fcm-mode-card__desc">{mode.description}</p>

                  <div className="fcm-mode-card__meta">
                    <span className="fcm-mode-card__meta-item">
                      <GraduationCap size={15} aria-hidden="true" /> {mode.suggested}
                    </span>
                    <span className="fcm-mode-card__difficulty">
                      <span className="fcm-mode-card__dots" aria-hidden="true">
                        {[1, 2, 3, 4].map((dot) => (
                          <span key={dot} className={dot <= mode.dots ? 'is-on' : ''} />
                        ))}
                      </span>
                      {mode.difficulty}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn--primary btn--block"
                    onClick={() => onPick(mode.id)}
                    aria-label={`Play ${mode.name}`}
                  >
                    {isCurrent ? <CheckCircle2 size={18} aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
                    Play {mode.name}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="fcm-picker__foot">
          <button type="button" className="btn btn--ghost btn--sm" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to start
          </button>
          <button type="button" className="btn btn--quiet btn--sm" onClick={onExit}>
            Back to all games
          </button>
        </div>
      </main>
    </div>
  );
}
