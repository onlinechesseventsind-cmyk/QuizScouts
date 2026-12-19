import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';

/** Slim top bar used on every Tug of War screen (the game route is full-screen). */
export default function TugTopBar({
  onExit,
  soundOn = false,
  onToggleSound,
  showSound = true,
  meta = '',
}) {
  return (
    <header className="tow-topbar">
      <button type="button" className="tow-topbar__back" onClick={onExit}>
        <ArrowLeft size={18} aria-hidden="true" />
        <span>All games</span>
      </button>

      <div className="tow-topbar__brand">
        <span className="tow-topbar__mark" aria-hidden="true">
          🪢
        </span>
        <span className="tow-topbar__name">Tug of War: Mathematics</span>
        {meta && <span className="tow-topbar__meta">{meta}</span>}
      </div>

      <div className="tow-topbar__actions">
        {showSound && onToggleSound && (
          <button
            type="button"
            className={`tow-topbar__sound${soundOn ? ' is-on' : ''}`}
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
