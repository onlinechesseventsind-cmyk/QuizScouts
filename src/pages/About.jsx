import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HeartHandshake,
  Palette,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react';
import HanumanCharacter from '../components/HanumanCharacter';
import { LEVELS } from '../data/levels';
import { GAMES, AVAILABLE_GAMES } from '../data/games';

const VALUES = [
  {
    icon: Palette,
    title: 'Play comes first',
    text: 'Children learn best when they are giggling. Every game is built like a small adventure, not a test.',
    tone: 'sun',
  },
  {
    icon: HeartHandshake,
    title: 'Kind feedback, always',
    text: 'Mistakes get a gentle splash and a cheerful “try again” — never red crosses, buzzers or lost lives.',
    tone: 'leaf',
  },
  {
    icon: ShieldCheck,
    title: 'Safe by design',
    text: 'No accounts, no ads, no chat and no personal details. Progress stays on your own device.',
    tone: 'sky',
  },
];

const FAQS = [
  {
    question: 'Is Little Learners free to use?',
    answer:
      'Yes. Every playable game on Little Learners is free. There are no ads, no subscriptions and nothing to buy.',
  },
  {
    question: 'Do we need to create an account?',
    answer:
      'No account is needed. Stars, coins, badges, unlocked levels and your daily streak are stored in this browser on your device, so they are there when you come back.',
  },
  {
    question: 'Which class or age is it for?',
    answer:
      'The platform is made for children from Nursery to Class 6 (roughly ages 4 to 12). Each game shows a suggested class range, but any child can choose any unlocked level that feels right.',
  },
  {
    question: 'A level is locked — how do we open it?',
    answer:
      'Finish the level before it and the next one unlocks automatically. Grown-ups can also unlock every level at once using the “Unlock all levels” button on the level selection screen.',
  },
  {
    question: 'Why don’t I hear any sound at first?',
    answer:
      'Sound effects start switched off so the website is calm when it opens. Tap the speaker button in the header (or inside the game) to turn them on or off at any time.',
  },
];

export default function About() {
  return (
    <div className="page about-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="chip chip--orange">
            <Sparkles size={14} aria-hidden="true" /> About Little Learners
          </span>
          <h1>Learning should feel like play</h1>
          <p>
            Little Learners is a small collection of educational games that help children practise
            reading, spelling, maths and thinking skills — one happy jump at a time.
          </p>
        </div>
      </section>

      <div className="container about-layout">
        {/* Story */}
        <section className="about-story">
          <div className="about-story__copy">
            <span className="eyebrow">Our idea</span>
            <h2>Games that encourage, never pressure</h2>
            <p>
              We believe a child who is having fun keeps trying. That is why every screen uses simple
              words, big friendly buttons, soft colours and encouraging messages. There are no
              countdowns unless a grown-up turns one on, no lost lives and no harsh error screens.
            </p>
            <p>
              Our first game, <strong>Hanuman&apos;s Word Jump</strong>, turns spelling practice into
              a river-crossing adventure. Children tap letter stones to help a friendly Hanuman hop
              across the water — and learn to spell while they play.
            </p>
            <div className="about-story__actions">
              {AVAILABLE_GAMES[0] && (
                <Link to={AVAILABLE_GAMES[0].route} className="btn btn--primary">
                  Play Hanuman&apos;s Word Jump <ArrowRight size={18} aria-hidden="true" />
                </Link>
              )}
              <Link to="/progress" className="btn btn--ghost">
                View my progress
              </Link>
            </div>
          </div>
          <div className="about-story__art" aria-hidden="true">
            <span className="about-story__sun" />
            <span className="about-story__cloud" />
            <HanumanCharacter mood="celebrate" size={200} />
            <span className="about-story__caption">
              {GAMES.length - AVAILABLE_GAMES.length} new games coming soon
            </span>
          </div>
        </section>

        {/* Values */}
        <section aria-labelledby="values-heading">
          <h2 id="values-heading" className="block-title">
            What we care about
          </h2>
          <div className="about-values">
            {VALUES.map(({ icon: Icon, title, text, tone }) => (
              <article key={title} className={`about-value about-value--${tone}`}>
                <span className="about-value__icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Level guide */}
        <section className="about-guide" aria-labelledby="guide-heading">
          <div className="about-guide__intro">
            <span className="eyebrow">Level guide</span>
            <h2 id="guide-heading">A path from first letters to big words</h2>
            <p>
              Class ranges are suggestions, not rules. Every child can choose any unlocked level that
              suits how they learn.
            </p>
          </div>
          <ol className="guide-list">
            {LEVELS.map((level) => (
              <li key={level.id} className="guide-item" style={{ '--accent': level.accent, '--tint': level.tint }}>
                <span className="guide-item__num" aria-hidden="true">
                  {level.id}
                </span>
                <div className="guide-item__body">
                  <div className="guide-item__title">
                    <h3>{level.name}</h3>
                    <span className="chip chip--muted">{level.classRange}</span>
                  </div>
                  <p>{level.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* For grown-ups */}
        <section className="parent-note" aria-labelledby="parents-heading">
          <div className="parent-note__head">
            <span className="parent-note__icon" aria-hidden="true">
              <Volume2 size={22} />
            </span>
            <div>
              <h2 id="parents-heading">A note for parents and teachers</h2>
              <p>Everything you need to know before handing over the tablet.</p>
            </div>
          </div>
          <ul className="parent-note__list">
            <li>
              <strong>Private by default.</strong> Progress is stored only in this browser using
              LocalStorage. Nothing is uploaded and there is no tracking.
            </li>
            <li>
              <strong>Calm by default.</strong> Sound effects start off and can be toggled with the
              speaker button. The optional timer in higher levels is off until switched on.
            </li>
            <li>
              <strong>Flexible levels.</strong> Finishing a level unlocks the next one. On the level
              screen, tap “Unlock all levels” to let a child choose any difficulty straight away.
            </li>
            <li>
              <strong>Accessible.</strong> The site respects reduced-motion preferences, works with a
              keyboard, and every button has a clear label for screen readers.
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="block-title">
            Questions &amp; answers
          </h2>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
