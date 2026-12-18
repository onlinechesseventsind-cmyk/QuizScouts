import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Crown,
  Gift,
  Home,
  LockOpen,
  Map,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import Confetti from '../../components/Confetti';
import Basket from './Basket';
import { FRUIT_LEVELS, getFruitLevel, getFruitMode } from './fruitData';
import { useSound } from '../../hooks/useSound';

export default function GameComplete({ result, level, mode, onNextLevel, onReplay, onChooseLevel, onHome }) {
  const { soundOn, toggleSound, play } = useSound();
  const headingRef = useRef(null);
  const nextLevel = result.nextLevel ? getFruitLevel(result.nextLevel) : null;
  const nextMode = getFruitMode(mode?.id ?? result.modeId);
  const isLastLevel = level.id >= FRUIT_LEVELS.length;

  useEffect(() => {
    if (result.unlockedLevel) play('unlock');
    headingRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = [
    { icon: Trophy, label: 'Total score', value: result.score, tone: 'sun' },
    { icon: Basket, label: 'Fruits collected', value: result.fruits, tone: 'leaf', emoji: '🧺' },
    { icon: Target, label: 'Correct catches', value: result.correct, tone: 'sky' },
    { icon: XCircle, label: 'Incorrect catches', value: result.wrong, tone: 'orange' },
    { icon: Star, label: 'Stars earned', value: `${result.stars} / ${result.maxStars}`, tone: 'sun' },
    { icon: Coins, label: 'Coins earned', value: `+${result.coins}`, tone: 'leaf' },
  ];

  return (
    <div className="fcm-shell fcm-complete-screen">
      <header className="fcm-topbar fcm-topbar--static">
        <button type="button" className="fcm-back" onClick={onChooseLevel} aria-label="Back to levels">
          <Map size={18} aria-hidden="true" />
          <span>Levels</span>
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
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </header>

      <main className="fcm-complete">
        <div className="fcm-complete__card">
          <Confetti count={32} />

          <div className="fcm-complete__content">
            {result.isNewBest && (
              <span className="fcm-complete__ribbon">
                <Sparkles size={14} aria-hidden="true" /> New best score!
              </span>
            )}

            <div className="fcm-complete__art" aria-hidden="true">
              <span className="fcm-complete__art-ring" />
              <span className="fcm-complete__art-fruits">
                <span className="fcm-complete__art-fruit fcm-complete__art-fruit--a">🍎</span>
                <span className="fcm-complete__art-fruit fcm-complete__art-fruit--b">🍌</span>
                <span className="fcm-complete__art-fruit fcm-complete__art-fruit--c">🍇</span>
                <span className="fcm-complete__art-fruit fcm-complete__art-fruit--d">🍓</span>
              </span>
              <Basket className="fcm-basket--complete" peek="🍎" />
            </div>

            <p className="fcm-complete__kicker">
              Level {level.id} complete · {level.name} · {nextMode.emoji} {nextMode.name}
            </p>
            <h1 className="fcm-complete__title" ref={headingRef} tabIndex={-1}>
              {result.perfect ? 'A perfect basket!' : 'Hooray! Level complete!'}
            </h1>
            <p className="fcm-complete__sub">
              {result.perfect
                ? 'Not a single fruit out of place — your basket is bursting with brilliance!'
                : 'Your basket is full of fruit and your brain is bursting with math. Wonderful work!'}
            </p>

            <div
              className="fcm-complete__stars"
              aria-label={`${result.stars} of ${result.maxStars} stars earned`}
            >
              <Star size={38} fill="currentColor" aria-hidden="true" />
              <strong data-testid="fcm-complete-stars">{result.stars}</strong>
              <span>/ {result.maxStars} stars</span>
            </div>

            <dl className="fcm-complete-stats">
              {stats.map(({ icon: Icon, label, value, tone, emoji }) => (
                <div key={label} className={`fcm-complete-stat fcm-complete-stat--${tone}`}>
                  <dt>
                    {emoji ? (
                      <span aria-hidden="true">{emoji}</span>
                    ) : (
                      <Icon size={16} aria-hidden="true" />
                    )}{' '}
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div className="fcm-complete-stat fcm-complete-stat--sky">
                <dt>
                  <CheckCircle2 size={16} aria-hidden="true" /> Challenges completed
                </dt>
                <dd>
                  {result.challengesCompleted} / {result.results?.length ?? result.challengesCompleted}
                </dd>
              </div>
              <div className="fcm-complete-stat fcm-complete-stat--sun">
                <dt>
                  <Gift size={16} aria-hidden="true" /> Best score ever
                </dt>
                <dd>{result.bestScore}</dd>
              </div>
            </dl>

            {result.unlockedLevel && (
              <div className="fcm-unlock-banner" role="status">
                <span className="fcm-unlock-banner__icon" aria-hidden="true">
                  <LockOpen size={20} />
                </span>
                <p>
                  <strong>New level unlocked!</strong> Level {result.unlockedLevel} —{' '}
                  {getFruitLevel(result.unlockedLevel).name} is ready for you.
                </p>
              </div>
            )}

            {result.newAchievements.length > 0 && (
              <div className="fcm-complete__badges">
                <h2 className="fcm-complete__badges-title">
                  <Sparkles size={16} aria-hidden="true" /> New badges earned
                </h2>
                <ul className="fcm-complete-badges">
                  {result.newAchievements.map((achievement) => (
                    <li
                      key={achievement.id}
                      className="fcm-complete-badge"
                      style={{ '--badge-tint': achievement.tint }}
                    >
                      <span className="fcm-complete-badge__emoji" aria-hidden="true">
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

            <div className="fcm-complete__actions">
              {nextLevel && !isLastLevel ? (
                <button
                  type="button"
                  className="btn btn--primary btn--lg btn--block"
                  onClick={onNextLevel}
                  data-action="next-level"
                >
                  Next Level: {nextLevel.name} <ArrowRight size={20} aria-hidden="true" />
                </button>
              ) : (
                <p className="fcm-complete__master">
                  <Crown size={20} aria-hidden="true" /> You finished every fruit-garden level — you are a
                  true Fruit Math Master!
                </p>
              )}

              <div className="fcm-complete__row">
                <button type="button" className="btn btn--ghost" onClick={onReplay} data-action="play-again">
                  <RotateCcw size={17} aria-hidden="true" /> Play Again
                </button>
                <button type="button" className="btn btn--ghost" onClick={onChooseLevel}>
                  <Map size={17} aria-hidden="true" /> Choose level
                </button>
                <button type="button" className="btn btn--ghost" onClick={onHome} data-action="home">
                  <Home size={17} aria-hidden="true" /> Home
                </button>
              </div>
            </div>

            <p className="fcm-complete__pouch">
              <Coins size={16} aria-hidden="true" /> Your fruit pouch now holds{' '}
              <strong>{result.totalCoins}</strong> coins · {result.totalStars} stars in total
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
