import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Map,
  Play,
  Star,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import HanumanCharacter from '../../components/HanumanCharacter';
import RiverScene from '../../components/RiverScene';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import { ACHIEVEMENTS } from '../../data/achievements';
import { MAX_LEVEL } from '../../data/levels';

const STEPS = [
  {
    emoji: '👂',
    title: 'Listen, then tap',
    text: 'The word is said aloud and its picture clue is shown. Only the first and last letters are written — tap the stones in order and each stone says its letter.',
  },
  {
    emoji: '🦘',
    title: 'Hop across the stones',
    text: 'Tap the letters in order. Every correct letter is a happy jump for Hanuman!',
  },
  {
    emoji: '🌟',
    title: 'Reach the other side',
    text: 'Finish the word to earn stars and coins. Spell all the words to finish the level.',
  },
];

export default function GameStart({ onStart, onChooseLevel, onExit }) {
  const { progress } = useGameProgress();
  const { soundOn, toggleSound } = useSound();
  const badges = Object.keys(progress.achievements).length;

  return (
    <div className="start-screen">
      <header className="game-topbar game-topbar--static">
        <button type="button" className="game-back" onClick={onExit} aria-label="Back to all games">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>All games</span>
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

      <main className="start">
        <div className="start__grid">
          <div className="start__copy">
            <span className="chip chip--leaf">
              <Star size={13} fill="currentColor" aria-hidden="true" /> Level {progress.unlockedLevels}{' '}
              of {MAX_LEVEL} unlocked
            </span>

            <h1 className="start__title">
              Hanuman&apos;s
              <span> Word Jump</span>
            </h1>

            <p className="start__lead">
              Help Hanuman cross the river by spelling words! Tap the letter stones in the right
              order and hop all the way to the other side.
            </p>

            <div className="start__actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={onStart}>
                <Play size={22} fill="currentColor" aria-hidden="true" /> Start Adventure
              </button>
              <button type="button" className="btn btn--ghost btn--lg" onClick={onChooseLevel}>
                <Map size={20} aria-hidden="true" /> Choose a level
              </button>
            </div>

            <div className="start__stats" aria-label="Your progress so far">
              <span className="start-stat">
                <Star size={17} aria-hidden="true" /> <strong>{progress.totalStars}</strong> stars
              </span>
              <span className="start-stat">
                <BookOpen size={17} aria-hidden="true" /> <strong>{progress.totalWords}</strong>{' '}
                words
              </span>
              <span className="start-stat">
                <Award size={17} aria-hidden="true" /> <strong>{badges}</strong>/
                {ACHIEVEMENTS.length} badges
              </span>
            </div>
          </div>

          <div className="start__art">
            <RiverScene className="river--start" label="Hanuman ready to jump across the river">
              <div className="start-scene">
                <div className="start-scene__bubble">Ready to jump?</div>
                <div className="start-scene__hero">
                  <HanumanCharacter mood="happy" size={200} />
                </div>
                <div className="start-scene__stones" aria-hidden="true">
                  <span className="start-scene__stone start-scene__stone--c">C</span>
                  <span className="start-scene__stone start-scene__stone--a">A</span>
                  <span className="start-scene__stone start-scene__stone--t">T</span>
                </div>
              </div>
            </RiverScene>
          </div>
        </div>

        <section className="start-steps" aria-labelledby="how-heading">
          <h2 id="how-heading" className="start-steps__heading">
            How to play
          </h2>
          <ol className="start-steps__list">
            {STEPS.map((step, position) => (
              <li key={step.title} className="start-step">
                <span className="start-step__num" aria-hidden="true">
                  {position + 1}
                </span>
                <span className="start-step__emoji" aria-hidden="true">
                  {step.emoji}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
