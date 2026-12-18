import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  Layers,
  Map,
  Play,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import Basket from './Basket';
import FruitGarden from './FruitGarden';
import { FRUIT_LEVELS, MODES, getFruitLevel, getFruitMode } from './fruitData';

export default function GameIntro({
  modeId,
  levelId,
  fruitProgress,
  soundOn,
  onToggleSound,
  onSelectMode,
  onPlayNow,
  onSelectLevel,
  onOpenModes,
  onExit,
}) {
  const mode = getFruitMode(modeId);
  const level = getFruitLevel(levelId);
  const earnedBadges = Object.keys(fruitProgress.achievements ?? {}).length;

  return (
    <div className="fcm-shell fcm-intro">
      <header className="fcm-topbar fcm-topbar--static">
        <button type="button" className="fcm-back" onClick={onExit} aria-label="Back to all games">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Games</span>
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
          title={soundOn ? 'Sound is on: fruit names are read aloud' : 'Sound is off: turn on to hear fruit names'}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </header>

      <main className="fcm-intro__main">
        <section className="fcm-intro__hero" aria-labelledby="fcm-intro-title">
          <div className="fcm-intro__copy">
            <span className="chip chip--orange">
              <Sparkles size={14} aria-hidden="true" /> Mathematics · Numbers · Nursery – Class 6
            </span>

            <h1 id="fcm-intro-title" className="fcm-intro__title">
              <span className="fcm-intro__title-emoji" aria-hidden="true">
                🍎
              </span>{' '}
              Fruit Catcher Math
            </h1>

            <p className="fcm-intro__lead">Catch fruits, solve puzzles, and become a Math Superstar!</p>

            <p className="fcm-intro__text">
              Guide a cheerful basket under the fruit trees and catch just the right fruits. Count them,
              add them, take them away or group them into times tables — every catch builds your math
              confidence. Turn sound on to hear each falling fruit and every catch read aloud.
            </p>

            <div className="fcm-intro__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onPlayNow(mode.id)}
                data-action="play-now"
              >
                <Play size={21} fill="currentColor" aria-hidden="true" /> Play Now
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--lg"
                onClick={() => onSelectLevel(mode.id)}
                data-action="select-level"
              >
                <Map size={20} aria-hidden="true" /> Select Level
              </button>
            </div>

            <p className="fcm-intro__continue">
              Play Now continues with <strong>{mode.emoji} {mode.name}</strong> at{' '}
              <strong>Level {level.id}: {level.name}</strong>.
            </p>

            <div className="fcm-intro__stats" aria-label="Your Fruit Catcher Math progress">
              <span className="fcm-mini-stat">
                <Star size={15} fill="currentColor" aria-hidden="true" />
                <span>
                  <strong>{fruitProgress.totalStars}</strong> stars
                </span>
              </span>
              <span className="fcm-mini-stat">
                <span aria-hidden="true">🍎</span>
                <span>
                  <strong>{fruitProgress.totalFruits}</strong> fruits caught
                </span>
              </span>
              <span className="fcm-mini-stat">
                <Layers size={15} aria-hidden="true" />
                <span>
                  <strong>{fruitProgress.unlockedLevels}</strong> / {FRUIT_LEVELS.length} levels open
                </span>
              </span>
              <span className="fcm-mini-stat">
                <Trophy size={15} aria-hidden="true" />
                <span>
                  <strong>{earnedBadges}</strong> badges
                </span>
              </span>
              <span className="fcm-mini-stat">
                <Coins size={15} aria-hidden="true" />
                <span>
                  <strong>{fruitProgress.totalCoins}</strong> coins
                </span>
              </span>
            </div>
          </div>

          <div className="fcm-intro__art">
            <FruitGarden variant="intro">
              <div className="fcm-intro__scene" aria-hidden="true">
                <span className="fcm-intro__bubble">Catch the fruit!</span>
                <span className="fcm-intro__falling fcm-intro__falling--a">🍎</span>
                <span className="fcm-intro__falling fcm-intro__falling--b">🍌</span>
                <span className="fcm-intro__falling fcm-intro__falling--c">🍇</span>
                <span className="fcm-intro__falling fcm-intro__falling--d">🍓</span>
                <span className="fcm-intro__equation">3 + 2 = 5</span>
                <Basket className="fcm-basket--intro" peek="🍎" />
              </div>
            </FruitGarden>
          </div>
        </section>

        <section className="fcm-intro__modes" aria-labelledby="fcm-pick-mode-heading">
          <div className="fcm-section-head">
            <div>
              <span className="eyebrow">
                <Layers size={14} aria-hidden="true" /> Game modes
              </span>
              <h2 id="fcm-pick-mode-heading">Pick a mode for Play Now</h2>
              <p>All four modes are open at every unlocked level. Choose the one you feel like today!</p>
            </div>
            <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenModes}>
              See all game modes <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="fcm-mode-picks" role="group" aria-label="Choose a game mode">
            {MODES.map((item) => {
              const active = item.id === mode.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`fcm-mode-pick${active ? ' is-selected' : ''}`}
                  style={{ '--accent': item.accent, '--tint': item.tint }}
                  aria-pressed={active}
                  onClick={() => onSelectMode(item.id)}
                  data-mode-pick={item.id}
                >
                  <span className="fcm-mode-pick__emoji" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="fcm-mode-pick__text">
                    <strong>{item.name}</strong>
                    <small>{item.tagline}</small>
                  </span>
                  <span className="fcm-mode-pick__check" aria-hidden="true">
                    {active ? <Check size={16} /> : <Play size={15} />}
                  </span>
                  {active && <span className="sr-only"> (selected)</span>}
                </button>
              );
            })}
          </div>
        </section>

        <section className="fcm-intro__how" aria-labelledby="fcm-how-heading">
          <div className="fcm-section-head">
            <div>
              <span className="eyebrow">How to play</span>
              <h2 id="fcm-how-heading">Three simple steps to a full basket</h2>
            </div>
          </div>
          <ol className="fcm-how-list">
            <li className="fcm-how-card">
              <span className="fcm-how-card__num" aria-hidden="true">
                1
              </span>
              <h3>Read the clue</h3>
              <p>The game tells you exactly which fruits to catch, like “Catch 3 + 2 Apples!”</p>
            </li>
            <li className="fcm-how-card">
              <span className="fcm-how-card__num" aria-hidden="true">
                2
              </span>
              <h3>Move the basket</h3>
              <p>
                Use the arrow keys, slide your mouse, or hold the big left and right buttons on a touch
                screen.
              </p>
            </li>
            <li className="fcm-how-card">
              <span className="fcm-how-card__num" aria-hidden="true">
                3
              </span>
              <h3>Catch and cheer</h3>
              <p>Correct fruits fill your basket. Finish three challenges to unlock the next level!</p>
            </li>
          </ol>
        </section>
      </main>
    </div>
  );
}
