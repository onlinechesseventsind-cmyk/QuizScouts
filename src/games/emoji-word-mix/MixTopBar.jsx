import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';

/** Slim top bar used on every Emoji Word Mix screen (the game route is full-screen). */
export default function MixTopBar({
  onExit,
  soundOn = false,
  onToggleSound,
  showSound = true,
  meta = '',
}) {
  return (
    <header className="ew-topbar">
      <button type="button" className="ew-topbar__back" onClick={onExit}>
        <ArrowLeft size={18} aria-hidden="true" />
        <span>All games</span>
      </button>

      <div className="ew-topbar__brand">
        <span className="ew-topbar__mark" aria-hidden="true">
          🧩
        </span>
        <span className="ew-topbar__name">Emoji Word Mix</span>
        {meta && <span className="ew-topbar__meta">{meta}</span>}
      </div>

      <div className="ew-topbar__actions">
        {showSound && onToggleSound && (
          <button
            type="button"
            className={`ew-topbar__sound${soundOn ? ' is-on' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundOn}
            title={soundOn ? 'Turn sound off' : 'Turn sound on'}
          >
            {soundOn ? (
              <Volume2 size={18} aria-hidden="true" />
            ) : (
              <VolumeX size={18} aria-hidden="true" />
            )}
            <span>Sound {soundOn ? 'On' : 'Off'}</span>
          </button>
        )}
      </div>
    </header>
  );
}
