import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Coins,
  Flame,
  MousePointerClick,
  Play,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
} from 'lucide-react';
import GameGrid from '../components/GameGrid';
import HanumanCharacter from '../components/HanumanCharacter';
import { GAMES, AVAILABLE_GAMES } from '../games/registry';
import { useGameProgress } from '../hooks/useGameProgress';
import { joinWithOr } from '../utils/gameHelpers';

const FEATURES = [
  {
    icon: MousePointerClick,
    title: 'Big, friendly buttons',
    text: 'Every tap target is large and clear, with simple words a young child can follow.',
    tone: 'sky',
  },
  {
    icon: Sprout,
    title: 'Grows with your child',
    text: 'Friendly levels and difficulty options in every game take children from first letters and counting to times tables and ten-letter words.',
    tone: 'leaf',
  },
  {
    icon: ShieldCheck,
    title: 'Safe and simple',
    text: 'No sign-up, no ads and no clutter. Progress is saved privately on this device.',
    tone: 'sun',
  },
];

const STEPS = [
  { number: 1, title: 'Pick a game', text: 'Choose from the games library.' },
  { number: 2, title: 'Choose a level', text: 'Start easy or pick a fun challenge.' },
  {
    number: 3,
    title: 'Play and learn',
    text: 'Catch fruit, tap letters, pull the rope or mix emoji clues to solve each puzzle.',
  },
  { number: 4, title: 'Collect rewards', text: 'Earn stars, coins and new badges.' },
];

export default function Home() {
  const { progress } = useGameProgress();
  const upcomingCount = GAMES.length - AVAILABLE_GAMES.length;
  const adventureWord = AVAILABLE_GAMES.length === 2 ? 'both adventures' : 'all adventures';
  const ctaIdeas = joinWithOr(AVAILABLE_GAMES.map((game) => game.homeCta));

  const stats = [
    { icon: BookOpen, label: 'Words spelled', value: progress.totalWords, tone: 'sky' },
    { icon: Star, label: 'Stars collected', value: progress.totalStars, tone: 'sun' },
    { icon: Coins, label: 'Coins earned', value: progress.totalCoins, tone: 'orange' },
    { icon: Flame, label: 'Day streak', value: progress.streak.count, tone: 'leaf' },
  ];

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="chip chip--leaf hero__chip">
              <Sparkles size={14} aria-hidden="true" /> {AVAILABLE_GAMES.length} games ready to play
            </span>

            <h1 className="hero__title">
              Learning is <span className="mark mark--sun">More Fun</span> When You{' '}
              <span className="mark mark--orange">Play!</span>
            </h1>

            <p className="hero__text">
              Play exciting games, learn new things, and become a little smarter every day!
            </p>

            <div className="hero__actions">
              <a href="#games" className="btn btn--primary btn--lg">
                <Play size={22} fill="currentColor" aria-hidden="true" /> Let&apos;s Play!
              </a>
              <Link to="/games" className="btn btn--ghost btn--lg">
                Explore games
              </Link>
            </div>

            <ul className="hero__trust">
              <li>No sign-up needed</li>
              <li>Free to play</li>
              <li>Made for ages 4–12</li>
            </ul>
          </div>

          <div className="hero-art" aria-hidden="true">
            <span className="hero-art__sun" />
            <span className="hero-art__cloud hero-art__cloud--1" />
            <span className="hero-art__cloud hero-art__cloud--2" />
            <span className="hero-art__hill hero-art__hill--back" />
            <span className="hero-art__hill hero-art__hill--front" />

            <span className="hero-tile hero-tile--a">A</span>
            <span className="hero-tile hero-tile--b">B</span>
            <span className="hero-tile hero-tile--c">C</span>

            <div className="hero-art__bubble">
              Let&apos;s spell!
              <span className="hero-art__bubble-dot" />
            </div>

            <div className="hero-art__mascot">
              <HanumanCharacter mood="happy" size={220} />
            </div>

            <div className="hero-art__stars">
              <Star size={22} fill="currentColor" />
              <Star size={28} fill="currentColor" />
              <Star size={20} fill="currentColor" />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Mini stats */}
      <section className="section--tight" aria-label="Your progress at a glance">
        <div className="container">
          <div className="stat-strip">
            {stats.map(({ icon: Icon, label, value, tone }) => (
              <div key={label} className={`stat-pill stat-pill--${tone}`}>
                <span className="stat-pill__icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="stat-pill__text">
                  <strong>{value}</strong>
                  <span>{label}</span>
                </span>
              </div>
            ))}
            <Link to="/progress" className="text-link stat-strip__link">
              My progress <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Games library */}
      <section id="games" className="section games-section" aria-labelledby="games-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">
                <Sparkles size={15} aria-hidden="true" /> Games library
              </span>
              <h2 id="games-heading">Pick a game, start an adventure</h2>
              <p>
                {AVAILABLE_GAMES.length} games ready to play and {upcomingCount} more on the way —
                there is always something new to learn.
              </p>
            </div>
            <Link to="/games" className="text-link">
              See all games <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <GameGrid games={GAMES} />
        </div>
      </section>

      {/* ------------------------------------------------ Features */}
      <section className="section section--features" aria-labelledby="features-heading">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="section-head__text">
              <span className="eyebrow">Thoughtful by design</span>
              <h2 id="features-heading">Made for little hands and curious minds</h2>
            </div>
          </div>

          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text, tone }) => (
              <article key={title} className={`feature-card feature-card--${tone}`}>
                <span className="feature-card__icon" aria-hidden="true">
                  <Icon size={26} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ How it works */}
      <section className="section" aria-labelledby="steps-heading">
        <div className="container">
          <div className="how-card">
            <div className="how-card__intro">
              <span className="eyebrow">How it works</span>
              <h2 id="steps-heading">Four easy steps to your first star</h2>
              <p>Young children can start playing on their own in less than a minute.</p>
            </div>
            <ol className="how-steps">
              {STEPS.map((step) => (
                <li key={step.number} className="how-step">
                  <span className="how-step__num" aria-hidden="true">
                    {step.number}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ CTA */}
      {AVAILABLE_GAMES.length > 0 && (
        <section className="section section--tight" aria-labelledby="cta-heading">
          <div className="container">
            <div className="cta-band">
              <div className="cta-band__copy">
                <span className="chip chip--sun">
                  🍎 {AVAILABLE_GAMES.length === 2 ? 'Two adventures' : `${AVAILABLE_GAMES.length} adventures`}{' '}
                  ready to play
                </span>
                <h2 id="cta-heading">Pick a game and learn through play!</h2>
                <p>
                  {ctaIdeas} — {adventureWord} are ready whenever you are.
                </p>
              </div>
              <div className="cta-band__actions">
                {AVAILABLE_GAMES.map((game, index) => (
                  <Link
                    key={game.id}
                    to={game.route}
                    className={`btn ${index === 0 ? 'btn--primary' : 'btn--ghost'} btn--lg`}
                  >
                    Play {game.name}
                    {index === 0 && <ArrowRight size={20} aria-hidden="true" />}
                  </Link>
                ))}
              </div>
              <span className="cta-band__art" aria-hidden="true">
                <HanumanCharacter mood="celebrate" size={150} />
              </span>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
