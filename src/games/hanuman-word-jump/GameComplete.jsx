import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Coins,
  Crown,
  Droplets,
  Gift,
  Home,
  LockOpen,
  Map,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import Confetti from '../../components/Confetti';
import HanumanCharacter from '../../components/HanumanCharacter';
import { getLevel } from '../../data/levels';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';

export default function GameComplete({ result, level, onNextLevel, onReplay, onChooseLevel, onHome }) {
  const { progress } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();

  // A little "ta-da" if a brand-new level just opened up.
  useEffect(() => {
    if (result.unlockedLevel) play('unlock');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextLevel = result.nextLevel ? getLevel(result.nextLevel) : null;

  const stats = [
    { icon: BookOpen, label: 'Words spelled', value: result.words, tone: 'sky' },
    {
      icon: Droplets,
      label: 'Splash tries',
      value: result.mistakes,
      tone: 'sky',
    },
    { icon: Coins, label: 'Coins earned', value: `+${result.coins}`, tone: 'sun' },
    { icon: Gift, label: 'Round bonus', value: `+${result.bonusCoins}`, tone: 'leaf' },
  ];

  return (
    <div className="complete-screen">
      <header className="game-topbar game-topbar--static">
        <button type="button" className="game-back" onClick={onChooseLevel} aria-label="Back to levels">
          <Map size={18} aria-hidden="true" />
          <span>Levels</span>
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

      <main className="complete">
        <div className="complete__card">
          <Confetti count={30} />

          <div className="complete__content">
            {result.isNewBest && (
              <span className="complete__ribbon">
                <Sparkles size={14} aria-hidden="true" /> New best score!
              </span>
            )}

            <div className="complete__art" aria-hidden="true">
              <span className="complete__art-ring" />
              <HanumanCharacter mood="celebrate" size={180} />
            </div>

            <p className="complete__kicker">
              Level {level.id} complete · {level.name}
            </p>
            <h1 className="complete__title">
              {result.perfect ? 'Perfect crossing!' : 'Hooray! You crossed the river!'}
            </h1>
            <p className="complete__sub">
              {result.perfect
                ? 'Not a single splash — Hanuman is so proud of your spelling!'
                : 'Hanuman made it safely to the other side. Wonderful spelling!'}
            </p>

            <div className="complete__stars" aria-label={`${result.stars} of ${result.maxStars} stars earned`}>
              <Star size={38} fill="currentColor" aria-hidden="true" />
              <strong>{result.stars}</strong>
              <span>/ {result.maxStars} stars</span>
            </div>

            <dl className="complete-stats">
              {stats.map(({ icon: Icon, label, value, tone }) => (
                <div key={label} className={`complete-stat complete-stat--${tone}`}>
                  <dt>
                    <Icon size={16} aria-hidden="true" /> {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {result.unlockedLevel && (
              <div className="unlock-banner" role="status">
                <span className="unlock-banner__icon" aria-hidden="true">
                  <LockOpen size={20} />
                </span>
                <p>
                  <strong>New level unlocked!</strong> Level {result.unlockedLevel} —{' '}
                  {getLevel(result.unlockedLevel).name} is ready for you.
                </p>
              </div>
            )}

            {result.newAchievements.length > 0 && (
              <div className="complete__badges">
                <h2 className="complete__badges-title">
                  <Sparkles size={16} aria-hidden="true" /> New badges earned
                </h2>
                <ul className="complete-badges">
                  {result.newAchievements.map((achievement) => (
                    <li
                      key={achievement.id}
                      className="complete-badge"
                      style={{ '--badge-tint': achievement.tint }}
                    >
                      <span className="complete-badge__emoji" aria-hidden="true">
                        {achievement.emoji}
                      </span>
                      <span>
                        <strong>{achievement.name}</strong>
                        <small>{achievement.description}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="complete__actions">
              {nextLevel ? (
                <button type="button" className="btn btn--primary btn--lg btn--block" onClick={onNextLevel}>
                  Next level: {nextLevel.name} <ArrowRight size={20} aria-hidden="true" />
                </button>
              ) : (
                <p className="complete__master">
                  <Crown size={20} aria-hidden="true" /> You finished every level — you are a true
                  Word Master!
                </p>
              )}

              <div className="complete__row">
                <button type="button" className="btn btn--ghost" onClick={onReplay}>
                  <RotateCcw size={17} aria-hidden="true" /> Play again
                </button>
                <button type="button" className="btn btn--ghost" onClick={onChooseLevel}>
                  <Map size={17} aria-hidden="true" /> Choose level
                </button>
                <button type="button" className="btn btn--ghost" onClick={onHome}>
                  <Home size={17} aria-hidden="true" /> Home
                </button>
              </div>
            </div>

            <p className="complete__pouch">
              <Coins size={16} aria-hidden="true" /> Your coin pouch now holds{' '}
              <strong>{progress.totalCoins}</strong> coins · {progress.totalWords} words spelled in
              total
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
