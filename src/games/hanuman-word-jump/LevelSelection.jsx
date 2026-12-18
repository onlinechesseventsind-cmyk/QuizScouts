import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, LockOpen, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import HanumanCharacter from '../../components/HanumanCharacter';
import LevelCard from '../../components/LevelCard';
import { LEVELS, maxStarsForLevel } from '../../data/levels';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';

export default function LevelSelection({ onPick, onBack, onExit }) {
  const { progress, unlockAllLevels } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();
  const [announcement, setAnnouncement] = useState('');
  const allUnlocked = progress.unlockedLevels >= LEVELS.length;

  const handleUnlock = () => {
    play('unlock');
    unlockAllLevels();
    setAnnouncement('All levels are open now. Pick any level you like!');
  };

  const handlePick = (levelId) => {
    play('click');
    onPick(levelId);
  };

  return (
    <div className="levels-screen">
      <header className="game-topbar game-topbar--static">
        <button type="button" className="game-back" onClick={onBack} aria-label="Back to game start">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Start</span>
        </button>

        <Link to="/" className="game-brand" aria-label="Little Learners home">
          <span className="game-brand__mark" aria-hidden="true">
            <Sun size={19} strokeWidth={2.6} />
          </span>
          <span>Little Learners</span>
        </Link>

        <div className="game-topbar__spacer" />

        <button
          type="button"
          className={`game-icon-btn${soundOn ? ' is-on' : ''}`}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </header>

      <main className="levels">
        <div className="levels__head">
          <span className="eyebrow">
            <Sparkles size={15} aria-hidden="true" /> Hanuman&apos;s Word Jump
          </span>
          <h1>Choose your level</h1>
          <p>
            Every child learns at their own pace. Pick any unlocked level — the class ranges are
            only a friendly guide, not a rule!
          </p>
        </div>

        <div className="parent-box">
          <span className="parent-box__icon" aria-hidden="true">
            <KeyRound size={22} />
          </span>
          <div className="parent-box__text">
            <strong>For grown-ups</strong>
            <p>
              Finish a level to unlock the next one automatically, or open every level right now so
              your child can choose the difficulty that fits.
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
          <p className="notice levels__notice" role="status">
            <Sparkles size={17} aria-hidden="true" /> {announcement}
          </p>
        )}

        <div className="level-grid">
          {LEVELS.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              unlocked={level.id <= progress.unlockedLevels}
              best={progress.best[level.id]}
              maxStars={maxStarsForLevel(level)}
              onPlay={handlePick}
            />
          ))}
        </div>

        <div className="levels__foot">
          <button type="button" className="btn btn--ghost btn--sm" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to start
          </button>
          <div className="levels__tip">
            <HanumanCharacter mood="happy" size={54} />
            <p>New here? Level 1 is a lovely place to begin.</p>
          </div>
        </div>

        <button type="button" className="btn btn--quiet levels__home" onClick={onExit}>
          Back to all games
        </button>
      </main>
    </div>
  );
}
