import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Home,
  Lightbulb,
  Map,
  Pause,
  Play,
  RotateCcw,
  Star,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import HanumanCharacter from '../../components/HanumanCharacter';
import RiverScene from '../../components/RiverScene';
import LetterStone from '../../components/LetterStone';
import RewardPopup from '../../components/RewardPopup';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import {
  bridgePosition,
  coinsForWord,
  randomOf,
  speakText,
  starsForWord,
} from '../../utils/gameHelpers';
import {
  buildWordRound,
  ENCOURAGEMENTS,
  getHint,
  pickRoundWords,
  SPLASH_MESSAGES,
} from './gameLogic';

export default function Gameplay({ level, onExit, onComplete, onHome }) {
  const { recordWord, completeRound, startSession } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();
  const reduceMotion = useReducedMotion();

  // Round setup (one Gameplay instance = one round of words)
  const [roundWords] = useState(() => pickRoundWords(level));
  const [index, setIndex] = useState(0);
  const entry = roundWords[index];

  // Per-word state
  const [picked, setPicked] = useState([]);
  const [mistakesWord, setMistakesWord] = useState(0);
  const [hintsWord, setHintsWord] = useState(0);
  const [hint, setHint] = useState(null);
  const [splashId, setSplashId] = useState(null);
  const [mood, setMood] = useState('idle');
  const [feedback, setFeedback] = useState({
    text: 'Listen to the word, then tap the first letter!',
    tone: 'neutral',
    key: 0,
  });

  // Round state
  const [wordDone, setWordDone] = useState(null);
  const [roundStars, setRoundStars] = useState(0);
  const [paused, setPaused] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(level.timerSeconds ?? 0);

  const statsRef = useRef({ stars: 0, coins: 0, mistakes: 0, words: 0 });
  const earnedRef = useRef([]);
  const timersRef = useRef([]);
  const finishedRef = useRef(false);
  const advancingRef = useRef(false);
  const pickRef = useRef(null);
  const advanceRef = useRef(null);

  const round = useMemo(() => (entry ? buildWordRound(entry, level) : null), [entry, level]);
  const word = round?.word ?? '';
  const progress = picked.length;
  const expectedLetter = word[progress] ?? null;
  const availableStones = round ? round.stones.filter((stone) => !picked.includes(stone.id)) : [];

  /* ---------------------------------------------- helpers */
  const addTimer = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const say = (text, tone = 'neutral') => {
    setFeedback((previous) => ({ text, tone, key: previous.key + 1 }));
  };

  // Start the daily session once (streak + remember last level).
  useEffect(() => {
    startSession(level.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Every new word is shown with its picture clue and said aloud, so the child
  // hears the whole word before spelling it one letter at a time.
  useEffect(() => {
    if (!word) return undefined;
    const id = window.setTimeout(() => speakText(word), 450);
    return () => window.clearTimeout(id);
  }, [word]);

  // Clear any pending timers when leaving the game.
  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    },
    []
  );

  /* ---------------------------------------------- scoring */
  const finishWord = () => {
    const stars = starsForWord(mistakesWord, hintsWord);
    const coins = coinsForWord(stars);
    statsRef.current.stars += stars;
    statsRef.current.coins += coins;
    statsRef.current.words += 1;

    const newAchievements = recordWord({ stars, coins, mistakes: mistakesWord });
    if (newAchievements.length) {
      const known = new Set(earnedRef.current.map((item) => item.id));
      earnedRef.current = [
        ...earnedRef.current,
        ...newAchievements.filter((item) => !known.has(item.id)),
      ];
    }

    setRoundStars(statsRef.current.stars);
    play('celebrate');
    // Let the last letter's name finish first, then say the whole word clearly.
    addTimer(() => speakText(word), 650);
    setMood('celebrate');
    setHint(null);
    setWordDone({ stars, coins, achievements: newAchievements, entry });
  };

  const finishRound = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const stats = statsRef.current;
    const perfect = stats.mistakes === 0;
    const bonusCoins = 10 + (perfect ? 10 : 0);

    const summary = completeRound({
      levelId: level.id,
      stars: stats.stars,
      words: stats.words,
      mistakes: stats.mistakes,
      perfect,
      bonusCoins,
    });

    const known = new Set(earnedRef.current.map((item) => item.id));
    const merged = [
      ...earnedRef.current,
      ...summary.newAchievements.filter((item) => !known.has(item.id)),
    ];

    onComplete({
      levelId: level.id,
      levelName: level.name,
      stars: stats.stars,
      maxStars: level.wordsPerRound * 3,
      words: stats.words,
      totalWords: roundWords.length,
      mistakes: stats.mistakes,
      coins: stats.coins + bonusCoins,
      bonusCoins,
      perfect,
      newAchievements: merged,
      unlockedLevel: summary.unlockedLevel,
      nextLevel: summary.nextLevel,
      isNewBest: summary.isNewBest,
      previousBest: summary.previousBest,
    });
  };

  /* ---------------------------------------------- tapping a stone */
  const handlePick = (stone) => {
    if (!round || paused || wordDone || finishedRef.current) return;

    // Say the name of the letter that was tapped: tap "T" and hear "T".
    speakText(stone.letter);

    if (stone.letter === expectedLetter) {
      const nextPicked = [...picked, stone.id];
      setPicked(nextPicked);
      setHint(null);
      play('jump');
      play('correct');
      setMood('happy');

      if (nextPicked.length === word.length) {
        finishWord();
      } else {
        say(randomOf(ENCOURAGEMENTS), 'good');
        addTimer(() => setMood('idle'), 900);
      }
      return;
    }

    // Gentle splash for a wrong pick — always encouraging.
    setMistakesWord((value) => value + 1);
    statsRef.current.mistakes += 1;
    setSplashId(stone.id);
    setMood('splash');
    say(randomOf(SPLASH_MESSAGES), 'splash');
    play('splash');
    addTimer(() => {
      setSplashId((current) => (current === stone.id ? null : current));
      setMood('idle');
    }, 650);
  };
  pickRef.current = handlePick;

  /* ---------------------------------------------- moving on */
  const advance = () => {
    if (!wordDone || advancingRef.current) return;
    advancingRef.current = true;

    if (index + 1 < roundWords.length) {
      setWordDone(null);
      setIndex((value) => value + 1);
      setPicked([]);
      setMistakesWord(0);
      setHintsWord(0);
      setHint(null);
      setSplashId(null);
      setMood('idle');
      setTimeLeft(level.timerSeconds ?? 0);
      say('Listen to the word, then tap the first letter!', 'neutral');
      window.setTimeout(() => {
        advancingRef.current = false;
      }, 0);
    } else {
      finishRound();
    }
  };
  advanceRef.current = advance;

  // Auto-advance after a short celebration so nobody gets stuck.
  useEffect(() => {
    if (!wordDone) return undefined;
    advancingRef.current = false;
    const id = window.setTimeout(() => advanceRef.current?.(), 3200);
    return () => window.clearTimeout(id);
  }, [wordDone]);

  /* ---------------------------------------------- hints, voice, pause */
  const handleHint = (auto = false) => {
    if (!round || paused || wordDone) return;

    if (!auto && hintsWord >= level.maxHints) {
      say('You have used all the hints for this word. You can do it!', 'neutral');
      return;
    }

    const hintNumber = Math.min(hintsWord + 1, level.maxHints);
    const nextHint = getHint({
      entry: round.entry,
      word,
      progress,
      hintNumber,
      level,
    });

    if (!auto) setHintsWord((value) => value + 1);
    setHint(nextHint);
    play('pop');
    say(
      auto
        ? 'Time is up — no worries! Here is a little clue.'
        : 'Here is a clue just for you!',
      'neutral'
    );
  };

  const speakWord = () => {
    if (!word || paused || wordDone) return;
    play('click');
    const started = speakText(word);
    say(
      started
        ? 'Listen to the word, then tap its next letter!'
        : `Picture clue: ${round.entry.meaning}`,
      'neutral'
    );
  };

  const toggleTimer = () => {
    if (!level.timerSeconds || paused || wordDone) return;
    play('click');
    if (timerOn) {
      setTimerOn(false);
      say('Timer off. Play at your own pace!', 'neutral');
    } else {
      setTimerOn(true);
      if (timeLeft <= 0) setTimeLeft(level.timerSeconds);
      say('Timer on — take your time, this is just for fun!', 'neutral');
    }
  };

  const restartWord = () => {
    setPaused(false);
    setPicked([]);
    setMistakesWord(0);
    setHintsWord(0);
    setHint(null);
    setSplashId(null);
    setMood('idle');
    setTimeLeft(level.timerSeconds ?? 0);
    say('Fresh start! Listen to the word, then tap the first letter.', 'neutral');
  };

  /* ---------------------------------------------- optional gentle timer */
  useEffect(() => {
    if (!timerOn || paused || wordDone || !round) return undefined;
    if (timeLeft <= 0) {
      setTimerOn(false);
      const nextHint = getHint({
        entry: round.entry,
        word,
        progress,
        hintNumber: Math.min(hintsWord + 1, level.maxHints),
        level,
      });
      setHint(nextHint);
      say('Time is up — no worries! Here is a little clue.', 'neutral');
      return undefined;
    }
    const id = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerOn, paused, wordDone, timeLeft, round, word, progress, hintsWord, level]);

  /* ---------------------------------------------- keyboard play */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (!wordDone && !finishedRef.current) setPaused((value) => !value);
        return;
      }
      if (paused || wordDone || finishedRef.current) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!round) return;

      const key = event.key.toUpperCase();
      if (key.length === 1 && key >= 'A' && key <= 'Z') {
        const stone = round.stones.find(
          (item) => item.letter === key && !picked.includes(item.id)
        );
        if (stone) {
          event.preventDefault();
          pickRef.current?.(stone);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paused, wordDone, round, picked]);

  if (!round) return null;

  const heroLeft = `${bridgePosition(progress, word.length)}%`;
  const hintsLeft = Math.max(level.maxHints - hintsWord, 0);
  const showNextTileHint = level.autoHighlight || hintsWord > 0;

  return (
    <div className="gameplay">
      {/* ---------------------------------------------- Top bar */}
      <header className="game-topbar">
        <button type="button" className="game-back" onClick={onExit} aria-label="Back to levels">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Levels</span>
        </button>

        <div className="game-topbar__title">
          <span
            className="game-topbar__level"
            style={{ '--accent': level.accent, '--tint': level.tint }}
          >
            Level {level.id}
          </span>
          <span className="game-topbar__name">Word Jump</span>
        </div>

        <span className="hud-chip hud-chip--stars" aria-label={`${roundStars} stars this round`}>
          <Star size={16} fill="currentColor" aria-hidden="true" /> {roundStars}
        </span>

        <button
          type="button"
          className={`game-icon-btn${soundOn ? ' is-on' : ''}`}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        <button
          type="button"
          className="game-icon-btn"
          onClick={() => {
            play('click');
            setPaused(true);
          }}
          aria-label="Pause game"
          disabled={Boolean(wordDone)}
        >
          <Pause size={20} />
        </button>
      </header>

      <main className="gameplay__main">
        {/* ---------------------------------------------- Word panel */}
        <section className="word-panel" aria-label="Word to spell">
          <div className="word-panel__top">
            <div className="word-panel__lead">
              <div className="word-panel__heading">
                <p className="word-panel__prompt">Help Hanuman spell this word!</p>
                {/* The picture clue is always visible, right beside the prompt. */}
                <motion.span
                  key={`clue-${word}`}
                  className="word-clue"
                  role="img"
                  aria-label={`Picture clue: ${round.entry.meaning}`}
                  initial={reduceMotion ? false : { scale: 0.3, opacity: 0, rotate: -14 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 17 }}
                >
                  {round.entry.emoji}
                </motion.span>
              </div>

              <div
                className="word-tiles"
                role="group"
                aria-label={`Spell the word ${word}`}
              >
                {word.split('').map((letter, position) => {
                  const done = position < progress;
                  const isNext = position === progress;
                  const isEdge = position === 0 || position === word.length - 1;
                  // Only the first and last letters are shown up front. Middle
                  // letters appear one by one as the child taps them correctly.
                  const visible = isEdge || done;
                  const recentHint =
                    hint?.revealLetter === letter && letter === expectedLetter;
                  const glowing = isNext && (showNextTileHint || recentHint);
                  return (
                    <span
                      key={`${letter}-${position}`}
                      className={`word-tile${done ? ' is-done' : ''}${
                        visible ? '' : ' is-hidden'
                      }${glowing ? ' is-next' : ''}`}
                      aria-hidden="true"
                    >
                      {visible ? (
                        <span className="word-tile__letter">{letter}</span>
                      ) : (
                        <span className="word-tile__dot" />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="word-tools">
              <button
                type="button"
                className="tool-btn tool-btn--hear"
                onClick={speakWord}
                disabled={paused || Boolean(wordDone)}
              >
                <Volume2 size={18} aria-hidden="true" />
                <span>Hear it</span>
              </button>

              <button
                type="button"
                className="tool-btn tool-btn--hint"
                onClick={() => handleHint(false)}
                disabled={paused || Boolean(wordDone) || hintsLeft === 0}
                aria-label={`Hint, ${hintsLeft} left`}
              >
                <Lightbulb size={18} aria-hidden="true" />
                <span>Hint</span>
                <em>{hintsLeft}</em>
              </button>

              {level.timerSeconds && (
                <button
                  type="button"
                  className={`tool-btn tool-btn--timer${timerOn ? ' is-active' : ''}`}
                  onClick={toggleTimer}
                  aria-pressed={timerOn}
                  disabled={paused || Boolean(wordDone)}
                >
                  <Timer size={18} aria-hidden="true" />
                  <span>{timerOn ? `${timeLeft}s` : 'Timer off'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="word-panel__foot">
            <span className="word-panel__count">
              Word {index + 1} of {roundWords.length}
            </span>
            <div className="round-dots" aria-hidden="true">
              {roundWords.map((item, position) => (
                <span
                  key={item.word}
                  className={`round-dot${position < index ? ' is-done' : ''}${
                    position === index ? ' is-current' : ''
                  }`}
                />
              ))}
            </div>
            <span className="word-panel__letters">
              {progress} / {word.length} letters
            </span>
          </div>

          {hint && (
            <p className="hint-bubble" role="status">
              <Lightbulb size={17} aria-hidden="true" />
              <span>{hint.text}</span>
            </p>
          )}
        </section>

        {/* ---------------------------------------------- River scene */}
        <RiverScene className="river--play" label="River with floating letter stones">
          <div className="bridge">
            <motion.div
              className="bridge__hero"
              animate={{ left: heroLeft }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 240, damping: 22 }
              }
            >
              <motion.div
                key={`${index}-${progress}`}
                animate={
                  reduceMotion || progress === 0
                    ? undefined
                    : { y: [0, -16, 0], rotate: [0, -5, 0] }
                }
                transition={{ duration: 0.38, ease: 'easeOut' }}
              >
                <HanumanCharacter
                  mood={wordDone ? 'celebrate' : mood}
                  size={68}
                  className="bridge__hanuman"
                />
              </motion.div>
            </motion.div>

            <span className="bridge__flag" aria-hidden="true">
              🚩
            </span>

            <ol
              className="bridge__stones"
              style={{ '--stone-count': word.length }}
              aria-label={`Spelled ${progress} of ${word.length} letters`}
            >
              {word.split('').map((letter, position) => {
                const filled = position < progress;
                const isNext = position === progress;
                return (
                  <li
                    key={`${letter}-${position}`}
                    className={`bridge-stone${filled ? ' is-filled' : ''}${
                      isNext ? ' is-next' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {filled ? (
                      <motion.span
                        className="bridge-stone__letter"
                        initial={reduceMotion ? false : { scale: 0.4, y: -12 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 17 }}
                      >
                        {letter}
                      </motion.span>
                    ) : (
                      <span className="bridge-stone__dot" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="stone-pool" role="group" aria-label="Letter stones. Tap the next letter of the word.">
            {availableStones.map((stone, position) => (
              <div
                key={stone.id}
                className="stone-slot"
                style={{ '--delay': `${(position % 7) * 0.24}s` }}
              >
                <LetterStone
                  stone={stone}
                  onPick={(selected) => pickRef.current?.(selected)}
                  hint={
                    Boolean(hint?.revealLetter) &&
                    stone.letter === expectedLetter &&
                    hint.revealLetter === expectedLetter
                  }
                  splash={splashId === stone.id}
                  disabled={paused || Boolean(wordDone)}
                />
              </div>
            ))}
          </div>
        </RiverScene>

        <p
          key={feedback.key}
          className={`feedback feedback--${feedback.tone}`}
          role="status"
          aria-live="polite"
        >
          {feedback.text}
        </p>
      </main>

      {/* ---------------------------------------------- Word celebration */}
      <AnimatePresence>
        {wordDone && (
          <RewardPopup
            key="reward"
            word={word}
            emoji={wordDone.entry.emoji}
            meaning={wordDone.entry.meaning}
            stars={wordDone.stars}
            coins={wordDone.coins}
            achievements={wordDone.achievements}
            buttonLabel={index + 1 === roundWords.length ? 'See my results' : 'Next word'}
            note={
              index + 1 === roundWords.length
                ? 'Your river results are coming up…'
                : 'The next word starts by itself in a moment…'
            }
            onNext={() => advanceRef.current?.()}
          />
        )}
      </AnimatePresence>

      {/* ---------------------------------------------- Pause */}
      <AnimatePresence>
        {paused && (
          <motion.div
            className="pause-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pause-title"
          >
            <motion.div
              className="pause-card"
              initial={reduceMotion ? false : { scale: 0.92, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <span className="pause-card__emoji" aria-hidden="true">
                🌿
              </span>
              <h2 id="pause-title">Taking a little break</h2>
              <p>Hanuman is resting on a stone. Come back whenever you are ready!</p>
              <div className="pause-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--lg btn--block"
                  onClick={() => {
                    play('click');
                    setPaused(false);
                  }}
                >
                  <Play size={20} fill="currentColor" aria-hidden="true" /> Keep playing
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--block"
                  onClick={() => {
                    play('click');
                    restartWord();
                  }}
                >
                  <RotateCcw size={18} aria-hidden="true" /> Restart this word
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--block"
                  onClick={() => {
                    play('click');
                    onExit();
                  }}
                >
                  <Map size={18} aria-hidden="true" /> Choose another level
                </button>
                <button
                  type="button"
                  className="btn btn--quiet btn--block"
                  onClick={() => {
                    play('click');
                    onHome();
                  }}
                >
                  <Home size={18} aria-hidden="true" /> Go to home
                </button>
              </div>

              <button
                type="button"
                className={`sound-toggle pause-card__sound${soundOn ? ' is-on' : ''}`}
                onClick={toggleSound}
                aria-pressed={soundOn}
              >
                {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                Sound is {soundOn ? 'on' : 'off'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
