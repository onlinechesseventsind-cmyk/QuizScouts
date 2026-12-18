import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  KeyRound,
  Layers,
  LockOpen,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import LevelCard from '../../components/LevelCard';
import Basket from './Basket';
import { FRUIT_LEVELS, MAX_FRUIT_LEVEL, getFruitMode } from './fruitData';
import { MAX_STARS_PER_RUN } from './gameLogic';

export default function LevelSelection({
  modeId,
  fruitProgress,
  soundOn,
  onToggleSound,
  onPick,
  onUnlockAll,
  onChangeMode,
  onBack,
  onExit,
}) {
  const mode = getFruitMode(modeId);
  const [announcement, setAnnouncement] = useState('');
  const allUnlocked = fruitProgress.unlockedLevels >= MAX_FRUIT_LEVEL;

  const handleUnlock = () => {
    if (allUnlocked) return;
    onUnlockAll();
    setAnnouncement('All five levels are open now. Pick any level you like!');
  };

  return (
    <div className="fcm-shell fcm-levels-screen">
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

      <main className="fcm-picker fcm-levels">
        <div className="fcm-picker__head">
          <span className="eyebrow">
            <Sparkles size={15} aria-hidden="true" /> 🍎 Fruit Catcher Math · {mode.emoji} {mode.name}
          </span>
          <h1>Choose your level</h1>
          <p>
            Every child learns at their own pace. Pick any unlocked level — the class ranges are only a
            friendly guide, not a rule! Each level has three fruity challenges.
          </p>
        </div>

        <div className="fcm-mode-banner" style={{ '--accent': mode.accent, '--tint': mode.tint }}>
          <span className="fcm-mode-banner__emoji" aria-hidden="true">
            {mode.emoji}
          </span>
          <div className="fcm-mode-banner__text">
            <strong>Playing mode: {mode.name}</strong>
            <p>{mode.tagline}</p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onChangeMode}>
            <Layers size={16} aria-hidden="true" /> Change mode
          </button>
        </div>

        <div className="fcm-parent-box">
          <span className="fcm-parent-box__icon" aria-hidden="true">
            <KeyRound size={22} />
          </span>
          <div className="fcm-parent-box__text">
            <strong>For grown-ups</strong>
            <p>
              Finish a level to unlock the next one automatically, or open every level right now so your
              child can choose the difficulty that fits.
            </p>
          </div>
          {allUnlocked ? (
            <span className="chip chip--leaf">
              <LockOpen size={14} aria-hidden="true" /> All levels unlocked
            </span>
          ) : (
            <button type="button" className="btn btn--sun btn--sm" onClick={handleUnlock}>
              <LockOpen size={16} aria-hidden="true" /> Unlock all levels
            </button>
          )}
        </div>

        {announcement && (
          <p className="notice fcm-levels__notice" role="status">
            <Sparkles size={17} aria-hidden="true" /> {announcement}
          </p>
        )}

        <div className="level-grid">
          {FRUIT_LEVELS.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              unlocked={level.id <= fruitProgress.unlockedLevels}
              best={fruitProgress.best[level.id]}
              maxStars={MAX_STARS_PER_RUN}
              onPlay={onPick}
            />
          ))}
        </div>

        <div className="fcm-levels__foot">
          <button type="button" className="btn btn--ghost btn--sm" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to start
          </button>
          <div className="fcm-levels__tip">
            <Basket className="fcm-basket--tip" peek="🍓" />
            <p>New here? Level 1 is a lovely, slow place to begin.</p>
          </div>
          <button type="button" className="btn btn--quiet btn--sm" onClick={onExit}>
            Back to all games
          </button>
        </div>
      </main>
    </div>
  );
}
