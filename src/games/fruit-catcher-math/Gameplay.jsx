import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Coins,
  Flag,
  Lightbulb,
  Map as MapIcon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useSound } from '../../hooks/useSound';
import { cancelSpeech, clamp, speakText } from '../../utils/gameHelpers';
import { FRUITS } from './fruitData';
import { buildRun } from './challengeData';
import {
  CHALLENGES_PER_RUN,
  MAX_STARS_PER_RUN,
  bonusForChallenge,
  coinsForChallenge,
  basketLimits,
  estimateSpeechMs,
  formatClock,
  friendlyWrongCatch,
  fruitCatchCallout,
  fruitComingCallout,
  fruitOopsCallout,
  isCaught,
  isFruitGone,
  pickFallSpeed,
  pickSpawnKind,
  pointsForCatch,
  praiseForCatch,
  spawnDelay,
  starsForChallenge,
} from './gameLogic';
import Basket from './Basket';
import Fruit from './Fruit';
import FruitGarden from './FruitGarden';

const MAX_ACTIVE_FRUITS_HARD_CAP = 10;

function ChallengeCelebration({ data, challengeIndex, total, onContinue }) {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef(null);

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="fcm-celebrate" role="dialog" aria-modal="true" aria-labelledby="fcm-celebrate-title">
      <motion.div
        className="fcm-celebrate__card"
        initial={reduceMotion ? false : { scale: 0.86, y: 22, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <p className="fcm-celebrate__kicker">
          <Sparkles size={14} aria-hidden="true" /> Challenge {challengeIndex + 1} of {total} complete
        </p>
        <h2 id="fcm-celebrate-title" className="fcm-celebrate__title">
          Wonderful! You got the answer right!
        </h2>

        <div className="fcm-celebrate__stars" aria-label={`${data.stars} of 3 stars earned`}>
          {[1, 2, 3].map((position) => (
            <Star
              key={position}
              size={32}
              className={position <= data.stars ? 'is-filled' : ''}
              fill="currentColor"
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="fcm-celebrate__result" data-testid="fcm-result-line">
          {data.resultLine}
        </p>
        <p className="fcm-celebrate__explain">{data.explanation}</p>

        <div className="fcm-celebrate__pills">
          <span className="chip chip--sun">
            <Star size={14} fill="currentColor" aria-hidden="true" /> +{data.stars} stars
          </span>
          <span className="chip chip--sun">
            <Coins size={14} aria-hidden="true" /> +{data.coins} coins
          </span>
          <span className="chip chip--leaf">Score +{data.bonus}</span>
        </div>

        {data.newAchievements.length > 0 && (
          <div className="fcm-celebrate__badges">
            {data.newAchievements.map((achievement) => (
              <div key={achievement.id} className="fcm-achievement-pop">
                <span className="fcm-achievement-pop__emoji" aria-hidden="true">
                  {achievement.emoji}
                </span>
                <span>
                  <strong>New badge: {achievement.name}</strong>
                  <small>{achievement.description}</small>
                </span>
              </div>
            ))}
          </div>
        )}

        <button
          ref={buttonRef}
          type="button"
          className="btn btn--leaf btn--block btn--lg"
          onClick={onContinue}
          data-action="challenge-continue"
        >
          {data.isLast ? (
            <>
              Finish level <Flag size={18} aria-hidden="true" />
            </>
          ) : (
            <>
              Next challenge <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}

/**
 * Fruit Catcher Math gameplay.
 * A single requestAnimationFrame loop moves fruits and the basket by mutating
 * DOM transforms directly; React only re-renders for HUD/catch events.
 */
export default function Gameplay({ mode, level, onExit, onComplete, onHome, onRestart }) {
  const { fruitProgress, startFruitSession, recordFruitChallenge, completeFruitRun } = useGameProgress();
  const { soundOn, toggleSound, play } = useSound();
  const playRef = useRef(play);
  playRef.current = play;
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  const challenges = useMemo(
    () => buildRun(mode.id, level.id, CHALLENGES_PER_RUN),
    [mode.id, level.id]
  );

  const [challengeIndex, setChallengeIndex] = useState(0);
  const [caught, setCaught] = useState(0);
  const [phase, setPhase] = useState('playing');
  const [fruits, setFruits] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [runFruits, setRunFruits] = useState(0);
  const [celebration, setCelebration] = useState(null);
  const [basketPeek, setBasketPeek] = useState('');
  const [showTimer, setShowTimer] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const challenge = challenges[challengeIndex] ?? challenges[0];

  const propsRef = useRef({ onExit, onComplete, onHome, onRestart });
  propsRef.current = { onExit, onComplete, onHome, onRestart };

  /* ------------------------------------------------ Game engine refs */
  const fieldRef = useRef(null);
  const basketSlotRef = useRef(null);
  const basketRef = useRef(null);
  const fruitNodesRef = useRef(new Map());
  const fruitDataRef = useRef(new Map());
  const fieldSizeRef = useRef({ w: 0, h: 0, left: 0, top: 0 });
  const basketGeoRef = useRef({ width: 0, height: 0, top: 0 });
  const basketXRef = useRef(0);
  const basketReadyRef = useRef(false);
  const inputRef = useRef({ left: false, right: false, pointerActive: false, pointerX: null });

  const challengeRef = useRef(challenge);
  const challengeIndexRef = useRef(0);
  const phaseRef = useRef('playing');
  const pausedRef = useRef(false);
  const hintOpenRef = useRef(false);
  const caughtRef = useRef(0);
  const progressRef = useRef({ caught: 0, wrong: 0, missed: 0, hints: 0, hintUsed: false });
  const runRef = useRef({
    score: 0,
    stars: 0,
    coins: 0,
    fruits: 0,
    correct: 0,
    wrong: 0,
    hints: 0,
    results: [],
    newAchievements: [],
  });
  const loopRef = useRef({
    raf: 0,
    spawnTimer: 0,
    elapsed: 0,
    lastWhole: 0,
    nextId: 1,
    lastWasDistractor: false,
    activeDelay: spawnDelay(level, challenge.targetCount),
  });
  const timersRef = useRef(new Set());
  const bounceTimerRef = useRef(null);
  const peekTimerRef = useRef(null);
  const feedbackIdRef = useRef(0);
  const advancingRef = useRef(false);
  const speechBusyUntilRef = useRef(0);
  const speechPriorityRef = useRef('none');
  const speechTimerRef = useRef(null);

  const later = useCallback((fn, ms) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
    return id;
  }, []);

  /* ------------------------------------------------ Read-aloud callouts */
  const clearSpeechTimer = useCallback(() => {
    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
      timersRef.current.delete(speechTimerRef.current);
      speechTimerRef.current = null;
    }
  }, []);

  const hushSpeech = useCallback(() => {
    clearSpeechTimer();
    speechBusyUntilRef.current = 0;
    speechPriorityRef.current = 'none';
    cancelSpeech();
  }, [clearSpeechTimer]);

  const speakCallout = useCallback((text, priority = 'catch') => {
    if (!soundOnRef.current || pausedRef.current || !text) return false;
    const started = speakText(text);
    if (started) {
      speechPriorityRef.current = priority;
      speechBusyUntilRef.current = Date.now() + estimateSpeechMs(text);
    }
    return started;
  }, []);

  // Several fruits can land in the same frame — read the final count once, clearly.
  const announceCatch = useCallback(
    (text) => {
      if (!soundOnRef.current || pausedRef.current || !text) return;
      clearSpeechTimer();
      const id = window.setTimeout(() => {
        timersRef.current.delete(id);
        speechTimerRef.current = null;
        if (!soundOnRef.current || pausedRef.current) return;
        speakCallout(text, 'catch');
      }, 30);
      speechTimerRef.current = id;
      timersRef.current.add(id);
    },
    [clearSpeechTimer, speakCallout]
  );

  const announceFruitComing = useCallback(
    (fruitKey) => {
      if (!soundOnRef.current || pausedRef.current) return;
      // Never let a falling-fruit name cut off an important count callout.
      if (speechPriorityRef.current === 'catch' && Date.now() < speechBusyUntilRef.current) return;
      speakCallout(fruitComingCallout(fruitKey), 'spawn');
    },
    [speakCallout]
  );

  // Turning sound off (or leaving the play screen) silences the voice too.
  useEffect(() => {
    if (!soundOn) hushSpeech();
  }, [hushSpeech, soundOn]);

  /* ------------------------------------------------ Measuring & basket */
  const applyBasketX = useCallback((x) => {
    const slot = basketSlotRef.current;
    const width = basketGeoRef.current.width || (slot ? slot.offsetWidth : 0);
    if (slot && width) {
      slot.style.transform = `translate3d(${x - width / 2}px, 0, 0)`;
    }
  }, []);

  const measure = useCallback(() => {
    const field = fieldRef.current;
    const slot = basketSlotRef.current;
    if (!field || !slot) return;
    const fieldRect = field.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();
    const width = slotRect.width || slot.offsetWidth;
    const height = slotRect.height || slot.offsetHeight;
    if (!fieldRect.width || !fieldRect.height || !width) return;

    fieldSizeRef.current = {
      w: fieldRect.width,
      h: fieldRect.height,
      left: fieldRect.left,
      top: fieldRect.top,
    };
    basketGeoRef.current = {
      width,
      height,
      top: slotRect.top - fieldRect.top,
    };

    const limits = basketLimits(fieldRect.width, width);
    if (!basketReadyRef.current) {
      basketXRef.current = fieldRect.width / 2;
      basketReadyRef.current = true;
    }
    basketXRef.current = clamp(basketXRef.current, limits.min, limits.max);
    applyBasketX(basketXRef.current);
  }, [applyBasketX]);

  const registerFruitNode = useCallback((id, node) => {
    if (node) {
      fruitNodesRef.current.set(id, node);
      const fruit = fruitDataRef.current.get(id);
      if (fruit) {
        node.style.transform = `translate3d(${fruit.cx - fruit.size / 2}px, ${fruit.y}px, 0) rotate(${fruit.rot}deg)`;
      }
    } else {
      fruitNodesRef.current.delete(id);
    }
  }, []);

  /* ------------------------------------------------ Small visual helpers */
  const showFeedback = useCallback(
    (text, tone) => {
      feedbackIdRef.current += 1;
      const id = feedbackIdRef.current;
      setFeedback({ id, text, tone });
      later(() => {
        setFeedback((current) => (current && current.id === id ? null : current));
      }, 2200);
    },
    [later]
  );

  const pulseBasket = useCallback((kind) => {
    const el = basketRef.current;
    if (!el) return;
    el.classList.remove('is-bouncing', 'is-shaking');
    // Force a reflow so the same animation can replay on rapid catches.
    void el.offsetWidth;
    el.classList.add(kind === 'wrong' ? 'is-shaking' : 'is-bouncing');
    if (bounceTimerRef.current) {
      window.clearTimeout(bounceTimerRef.current);
      timersRef.current.delete(bounceTimerRef.current);
    }
    const timerId = window.setTimeout(() => {
      timersRef.current.delete(timerId);
      bounceTimerRef.current = null;
      el.classList.remove('is-bouncing', 'is-shaking');
    }, 460);
    bounceTimerRef.current = timerId;
    timersRef.current.add(timerId);
  }, []);

  const peekWithFruit = useCallback(
    (emoji) => {
      setBasketPeek(emoji);
      if (peekTimerRef.current) {
        window.clearTimeout(peekTimerRef.current);
        timersRef.current.delete(peekTimerRef.current);
      }
      const timerId = window.setTimeout(() => {
        timersRef.current.delete(timerId);
        peekTimerRef.current = null;
        setBasketPeek('');
      }, 950);
      peekTimerRef.current = timerId;
      timersRef.current.add(timerId);
    },
    []
  );

  /* ------------------------------------------------ Challenge completion */
  const finishChallenge = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    const current = challengeRef.current;
    const progress = progressRef.current;
    const run = runRef.current;

    phaseRef.current = 'won';
    setPhase('won');

    const stars = starsForChallenge({ wrong: progress.wrong, hints: progress.hints });
    const coins = coinsForChallenge({ stars, caught: progress.caught });
    const bonus = bonusForChallenge({ stars, caught: progress.caught });

    run.score += bonus;
    run.stars += stars;
    run.coins += coins;
    run.hints += progress.hints;
    run.results.push({
      id: current.id,
      stars,
      caught: progress.caught,
      wrong: progress.wrong,
      missed: progress.missed,
      coins,
    });

    const recorded = recordFruitChallenge({
      modeId: mode.id,
      levelId: level.id,
      stars,
      coins,
      caught: progress.caught,
      wrong: progress.wrong,
      missed: progress.missed,
      hintUsed: progress.hints > 0,
    });
    const fresh = recorded?.newAchievements ?? [];
    fresh.forEach((achievement) => {
      if (!run.newAchievements.some((item) => item.id === achievement.id)) {
        run.newAchievements.push(achievement);
      }
    });

    const isLast = challengeIndexRef.current >= challenges.length - 1;
    const resultLine =
      current.equation?.after ?? `${current.fruitEmoji} ${current.targetCount} ${current.progressLabel}`;

    setScore(run.score);
    setCelebration({
      stars,
      coins,
      bonus,
      wrong: progress.wrong,
      missed: progress.missed,
      hints: progress.hints,
      newAchievements: fresh,
      resultLine,
      explanation: current.explanation,
      prompt: current.prompt,
      targetCount: current.targetCount,
      caught: progress.caught,
      fruitEmoji: current.fruitEmoji,
      isLast,
    });
    playRef.current('celebrate');
  }, [challenges.length, level.id, mode.id, recordFruitChallenge]);

  /* ------------------------------------------------ Catching */
  const handleCatch = useCallback(
    (fruit) => {
      if (phaseRef.current !== 'playing') return;
      const current = challengeRef.current;
      const progress = progressRef.current;
      const run = runRef.current;
      const fruitDef = FRUITS[fruit.key] ?? FRUITS.apple;

      pulseBasket(fruit.role === 'target' ? 'right' : 'wrong');
      peekWithFruit(fruitDef.emoji);

      if (fruit.role === 'target') {
        caughtRef.current += 1;
        progress.caught = caughtRef.current;
        run.correct += 1;
        run.fruits += 1;
        run.score += pointsForCatch(level);

        setCaught(caughtRef.current);
        setScore(run.score);
        setRunFruits(run.fruits);
        announceCatch(fruitCatchCallout(fruit.key, caughtRef.current));

        if (caughtRef.current >= current.targetCount) {
          playRef.current('correct');
          showFeedback(praiseForCatch(caughtRef.current, current.targetCount), 'good');
          finishChallenge();
        } else {
          playRef.current('pop');
          showFeedback(praiseForCatch(caughtRef.current, current.targetCount), 'good');
        }
      } else {
        progress.wrong += 1;
        run.wrong += 1;
        run.fruits += 1;
        setRunFruits(run.fruits);
        announceCatch(fruitOopsCallout(fruit.key));
        playRef.current('splash');
        showFeedback(friendlyWrongCatch(), 'oops');
      }
    },
    [announceCatch, finishChallenge, level, peekWithFruit, pulseBasket, showFeedback]
  );

  /* ------------------------------------------------ Spawning */
  const spawnFruit = useCallback(() => {
    const current = challengeRef.current;
    const size = fieldSizeRef.current;
    if (!size.w || !size.h) return;

    const remaining = current.targetCount - caughtRef.current;
    if (remaining <= 0) return;

    let activeTargets = 0;
    fruitDataRef.current.forEach((item) => {
      if (item.role === 'target') activeTargets += 1;
    });

    const loop = loopRef.current;
    const kind = pickSpawnKind({
      level,
      remaining,
      activeTargets,
      lastWasDistractor: loop.lastWasDistractor,
      hasDistractors: current.distractorKeys.length > 0,
    });
    loop.lastWasDistractor = kind === 'distractor';

    const key =
      kind === 'target'
        ? current.fruitKey
        : current.distractorKeys[Math.floor(Math.random() * current.distractorKeys.length)] ??
          current.fruitKey;

    const baseSize = clamp(size.w * 0.095, 36, 62) * (level.fruitScale ?? 1);
    const fruitSize = Math.round(clamp(baseSize, 30, 78));
    const speed = pickFallSpeed(level) * size.h;
    const margin = 12;
    const x = fruitSize / 2 + margin + Math.random() * Math.max(1, size.w - fruitSize - margin * 2);

    const id = loop.nextId;
    loop.nextId += 1;

    const entry = {
      id,
      key,
      role: kind,
      size: fruitSize,
      x,
      cx: x,
      y: -fruitSize - 8,
      speed,
      rot: Math.round(Math.random() * 26 - 13),
      wobble: Math.random() * Math.PI * 2,
      wobbleAmp: 5 + Math.random() * 8,
    };

    fruitDataRef.current.set(id, entry);
    announceFruitComing(key);
    setFruits((previous) => [
      ...previous,
      {
        id,
        key,
        role: kind,
        size: fruitSize,
        x: entry.cx,
        y: entry.y,
        rot: entry.rot,
      },
    ]);
  }, [announceFruitComing, level]);

  const actionsRef = useRef({});
  actionsRef.current = { handleCatch, spawnFruit, measure };

  /* ------------------------------------------------ Session start */
  useEffect(() => {
    startFruitSession({ modeId: mode.id, levelId: level.id });
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ------------------------------------------------ Main animation loop */
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return undefined;

    const runMeasure = () => actionsRef.current.measure();
    runMeasure();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(runMeasure);
      resizeObserver.observe(field);
    }
    window.addEventListener('resize', runMeasure);

    // Stop the page from scrolling while a child drags inside the garden.
    const preventTouchScroll = (event) => {
      if (event.cancelable) event.preventDefault();
    };
    field.addEventListener('touchmove', preventTouchScroll, { passive: false });

    let raf = 0;
    let last = 0;

    const step = (time) => {
      raf = requestAnimationFrame(step);
      if (!last) {
        last = time;
        return;
      }
      let dt = (time - last) / 1000;
      last = time;
      if (dt <= 0) return;
      dt = Math.min(dt, 0.05);

      if (pausedRef.current || phaseRef.current !== 'playing') return;

      const size = fieldSizeRef.current;
      const geo = basketGeoRef.current;
      if (!size.w || !size.h || !geo.width) return;

      const loop = loopRef.current;

      // Gentle optional timer on higher levels (never ends the game).
      if (level.timer) {
        loop.elapsed += dt;
        const whole = Math.floor(loop.elapsed);
        if (whole !== loop.lastWhole) {
          loop.lastWhole = whole;
          setElapsedSeconds(whole);
        }
      }

      // Move the basket: drag / mouse first, keyboard & hold buttons always.
      const limits = basketLimits(size.w, geo.width);
      const input = inputRef.current;
      let x = basketXRef.current;
      const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);

      if (dir !== 0) {
        x += dir * size.w * 0.95 * (level.keyMove ?? 1) * dt;
      } else if (input.pointerActive && input.pointerX != null) {
        const diff = input.pointerX - x;
        const maxStep = size.w * 3.6 * dt;
        x += Math.abs(diff) <= maxStep ? diff : Math.sign(diff) * maxStep;
      }

      x = clamp(x, limits.min, limits.max);
      if (Math.abs(x - basketXRef.current) > 0.05) {
        basketXRef.current = x;
        const slot = basketSlotRef.current;
        if (slot) slot.style.transform = `translate3d(${x - geo.width / 2}px, 0, 0)`;
      }

      // Spawn fruits at a comfortable, target-aware pace.
      const current = challengeRef.current;
      const remaining = current.targetCount - caughtRef.current;
      if (remaining > 0) {
        loop.spawnTimer += dt * 1000;
        const delay = loop.activeDelay;
        const cap = Math.min(level.maxActive, MAX_ACTIVE_FRUITS_HARD_CAP);
        if (loop.spawnTimer >= delay) {
          if (fruitDataRef.current.size < cap) {
            loop.spawnTimer = 0;
            actionsRef.current.spawnFruit();
          } else {
            loop.spawnTimer = delay;
          }
        }
      }

      // Move fruits, check catches.
      const basket = {
        x: basketXRef.current,
        y: geo.top,
        width: geo.width,
        height: geo.height,
      };
      const caughtNow = [];
      const goneNow = [];

      fruitDataRef.current.forEach((fruit) => {
        fruit.y += fruit.speed * dt;
        fruit.wobble += dt * 2.1;
        fruit.cx = fruit.x + Math.sin(fruit.wobble) * fruit.wobbleAmp;

        const node = fruitNodesRef.current.get(fruit.id);
        if (node) {
          node.style.transform = `translate3d(${(fruit.cx - fruit.size / 2).toFixed(1)}px, ${fruit.y.toFixed(1)}px, 0) rotate(${fruit.rot}deg)`;
        }

        if (isCaught({ x: fruit.cx - fruit.size / 2, y: fruit.y, size: fruit.size }, basket)) {
          caughtNow.push(fruit);
        } else if (isFruitGone(fruit, size.h)) {
          goneNow.push(fruit);
        }
      });

      if (caughtNow.length || goneNow.length) {
        const removedIds = new Set();
        caughtNow.forEach((fruit) => {
          removedIds.add(fruit.id);
          fruitDataRef.current.delete(fruit.id);
        });
        goneNow.forEach((fruit) => {
          removedIds.add(fruit.id);
          fruitDataRef.current.delete(fruit.id);
          if (fruit.role === 'target') progressRef.current.missed += 1;
        });
        setFruits((previous) => previous.filter((item) => !removedIds.has(item.id)));
        caughtNow.forEach((fruit) => actionsRef.current.handleCatch(fruit));
      }
    };

    raf = requestAnimationFrame(step);
    loopRef.current.raf = raf;

    return () => {
      cancelAnimationFrame(raf);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', runMeasure);
      field.removeEventListener('touchmove', preventTouchScroll);
    };
  }, [level]);

  /* ------------------------------------------------ Keyboard, pause, visibility */
  const setDirection = useCallback((direction, active) => {
    inputRef.current[direction] = active;
    if (active) inputRef.current.pointerActive = false;
  }, []);

  const setPausedState = useCallback(
    (next) => {
      pausedRef.current = next;
      setPaused(next);
      if (next) {
        inputRef.current.left = false;
        inputRef.current.right = false;
        inputRef.current.pointerActive = false;
        hushSpeech();
      }
    },
    [hushSpeech]
  );

  useEffect(() => {
    const isTypingTarget = (target) =>
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    const onKeyDown = (event) => {
      if (isTypingTarget(event.target)) return;
      const key = event.key;
      const playing = phaseRef.current === 'playing' && !pausedRef.current;

      if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        if (playing) {
          event.preventDefault();
          setDirection('left', true);
        }
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        if (playing) {
          event.preventDefault();
          setDirection('right', true);
        }
      } else if (key === 'Escape') {
        if (phaseRef.current === 'playing') {
          event.preventDefault();
          setPausedState(!pausedRef.current);
        }
      }
    };

    const onKeyUp = (event) => {
      const key = event.key;
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') inputRef.current.left = false;
      if (key === 'ArrowRight' || key === 'd' || key === 'D') inputRef.current.right = false;
    };

    const onWindowBlur = () => {
      inputRef.current.left = false;
      inputRef.current.right = false;
      inputRef.current.pointerActive = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [setDirection, setPausedState]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && phaseRef.current === 'playing' && !pausedRef.current) {
        setPausedState(true);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [setPausedState]);

  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current.clear();
      cancelSpeech();
    },
    []
  );

  /* ------------------------------------------------ Pointer controls on the field */
  const updatePointer = useCallback((event) => {
    const field = fieldRef.current;
    if (!field) return;
    const rect = field.getBoundingClientRect();
    inputRef.current.pointerX = clamp(event.clientX - rect.left, 0, rect.width);
    inputRef.current.pointerActive = true;
  }, []);

  const handleFieldPointerDown = useCallback(
    (event) => {
      if (phaseRef.current !== 'playing' || pausedRef.current) return;
      updatePointer(event);
      if (event.pointerType !== 'mouse') {
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          /* pointer capture is best-effort */
        }
      }
    },
    [updatePointer]
  );

  const handleFieldPointerMove = useCallback(
    (event) => {
      if (phaseRef.current !== 'playing' || pausedRef.current) return;
      if (event.pointerType === 'mouse' || inputRef.current.pointerActive) {
        updatePointer(event);
      }
    },
    [updatePointer]
  );

  const handleFieldPointerEnd = useCallback((event) => {
    if (event.pointerType !== 'mouse') inputRef.current.pointerActive = false;
  }, []);

  const handleFieldPointerLeave = useCallback((event) => {
    if (event.pointerType === 'mouse') inputRef.current.pointerActive = false;
  }, []);

  /* ------------------------------------------------ UI actions */
  const handleHint = useCallback(() => {
    if (phaseRef.current !== 'playing' || pausedRef.current) return;
    const next = !hintOpenRef.current;
    hintOpenRef.current = next;
    if (next && !progressRef.current.hintUsed) {
      progressRef.current.hintUsed = true;
      progressRef.current.hints += 1;
    }
    setHintOpen(next);
    playRef.current('click');
  }, []);

  const clearActiveFruits = useCallback(() => {
    fruitDataRef.current.clear();
    fruitNodesRef.current.clear();
    setFruits([]);
  }, []);

  const continueAfterCelebration = useCallback(() => {
    if (phaseRef.current !== 'won' || advancingRef.current) return;
    advancingRef.current = true;
    later(() => {
      advancingRef.current = false;
    }, 320);
    const run = runRef.current;
    const isLast = challengeIndexRef.current >= challenges.length - 1;

    if (isLast) {
      const perfect = run.results.every((item) => item.wrong === 0 && item.missed === 0);
      const summary = completeFruitRun({
        levelId: level.id,
        modeId: mode.id,
        stars: run.stars,
        score: run.score,
        fruits: run.fruits,
        correct: run.correct,
        wrong: run.wrong,
        perfect,
      });

      const badges = [...run.newAchievements];
      (summary?.newAchievements ?? []).forEach((achievement) => {
        if (!badges.some((item) => item.id === achievement.id)) badges.push(achievement);
      });

      const result = {
        levelId: level.id,
        modeId: mode.id,
        score: run.score,
        stars: run.stars,
        maxStars: MAX_STARS_PER_RUN,
        coins: run.coins,
        fruits: run.fruits,
        correct: run.correct,
        wrong: run.wrong,
        hints: run.hints,
        challengesCompleted: run.results.length,
        results: run.results,
        newAchievements: badges,
        unlockedLevel: summary?.unlockedLevel ?? null,
        nextLevel: summary?.nextLevel ?? null,
        isNewBest: Boolean(summary?.isNewBest),
        previousBest: summary?.previousBest ?? 0,
        totalStars: summary?.totalStars ?? fruitProgress.totalStars,
        totalCoins: summary?.totalCoins ?? fruitProgress.totalCoins,
        bestScore: summary?.bestScore ?? run.score,
        perfect,
      };
      propsRef.current.onComplete(result);
      return;
    }

    const nextIndex = challengeIndexRef.current + 1;
    const nextChallenge = challenges[nextIndex];
    hushSpeech();
    challengeIndexRef.current = nextIndex;
    challengeRef.current = nextChallenge;
    setChallengeIndex(nextIndex);

    caughtRef.current = 0;
    setCaught(0);
    progressRef.current = { caught: 0, wrong: 0, missed: 0, hints: 0, hintUsed: false };
    phaseRef.current = 'playing';
    setPhase('playing');
    setCelebration(null);
    hintOpenRef.current = false;
    setHintOpen(false);
    setFeedback(null);
    setBasketPeek('');
    clearActiveFruits();

    const loop = loopRef.current;
    loop.lastWasDistractor = false;
    loop.activeDelay = spawnDelay(level, nextChallenge.targetCount);
    loop.spawnTimer = loop.activeDelay * 0.45;

    inputRef.current.left = false;
    inputRef.current.right = false;
    inputRef.current.pointerActive = false;
  }, [challenges, clearActiveFruits, completeFruitRun, fruitProgress.totalCoins, fruitProgress.totalStars, hushSpeech, later, level, mode.id]);

  const handlePauseClick = useCallback(() => {
    if (phaseRef.current === 'playing' && !pausedRef.current) setPausedState(true);
  }, [setPausedState]);

  const handleResume = useCallback(() => {
    setPausedState(false);
  }, [setPausedState]);

  const handleRestart = useCallback(() => {
    hushSpeech();
    setPausedState(false);
    propsRef.current.onRestart?.();
  }, [hushSpeech, setPausedState]);

  const handleExitToLevels = useCallback(() => {
    hushSpeech();
    setPausedState(false);
    propsRef.current.onExit?.();
  }, [hushSpeech, setPausedState]);

  const handleQuit = useCallback(() => {
    hushSpeech();
    setPausedState(false);
    propsRef.current.onExit?.();
  }, [hushSpeech, setPausedState]);

  const handleHome = useCallback(() => {
    hushSpeech();
    setPausedState(false);
    propsRef.current.onHome?.();
  }, [hushSpeech, setPausedState]);

  const handleContinue = useCallback(() => {
    continueAfterCelebration();
  }, [continueAfterCelebration]);

  const holdProps = (direction) => ({
    onPointerDown: (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* pointer capture is best-effort */
      }
      setDirection(direction, true);
    },
    onPointerUp: () => setDirection(direction, false),
    onPointerCancel: () => setDirection(direction, false),
    onLostPointerCapture: () => setDirection(direction, false),
    onKeyDown: (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setDirection(direction, true);
      }
    },
    onKeyUp: (event) => {
      if (event.key === ' ' || event.key === 'Enter') setDirection(direction, false);
    },
    onBlur: () => setDirection(direction, false),
    onContextMenu: (event) => event.preventDefault(),
  });

  const progressPercentLabel = challenge.progressLabel;
  const caughtText = `${caught} / ${challenge.targetCount} ${progressPercentLabel}`;

  return (
    <div
      className={`fcm-shell fcm-play${paused ? ' is-paused' : ''}`}
      data-mode={mode.id}
      data-level={level.id}
      data-phase={phase}
      data-challenge-index={challengeIndex}
    >
      <header className="fcm-header fcm-header--play">
        <div className="fcm-topbar">
          <button type="button" className="fcm-back" onClick={handleExitToLevels} aria-label="Back to levels">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Levels</span>
          </button>

          <Link to="/" className="fcm-brand fcm-brand--compact" aria-label="Little Learners home">
            <span className="fcm-brand__mark" aria-hidden="true">
              <Sun size={19} strokeWidth={2.6} />
            </span>
            <span>Little Learners</span>
          </Link>

          <div className="fcm-topbar__spacer" />

          <span className="fcm-chip fcm-chip--stars" aria-label={`${fruitProgress.totalStars} stars collected`}>
            <Star size={16} fill="currentColor" aria-hidden="true" />
            <strong data-testid="fcm-total-stars">{fruitProgress.totalStars}</strong>
          </span>

          <button
            type="button"
            className={`fcm-icon-btn${soundOn ? ' is-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
            title={soundOn ? 'Sound is on: fruit names are read aloud' : 'Sound is off: turn on to hear fruit names'}
          >
            {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>

          <button
            type="button"
            className="fcm-icon-btn fcm-icon-btn--pause"
            onClick={handlePauseClick}
            aria-label="Pause game"
            disabled={paused || phase !== 'playing'}
          >
            <Pause size={20} fill="currentColor" />
          </button>
        </div>

        <div className="fcm-subbar">
          <span className="fcm-subbar__title">🍎 Fruit Catcher Math</span>
          <span className="fcm-chip fcm-chip--level" style={{ '--accent': level.accent, '--tint': level.tint }}>
            Level {level.id} · {level.name}
          </span>
          <span className="fcm-chip fcm-chip--mode" style={{ '--accent': mode.accent, '--tint': mode.tint }}>
            {mode.emoji} {mode.name}
          </span>
        </div>
      </header>

      <main className="fcm-play__main">
        <section className="fcm-challenge" aria-label="Current challenge" style={{ '--accent': mode.accent, '--tint': mode.tint }}>
          <div className="fcm-challenge__main">
            <div className="fcm-challenge__copy">
              <p className="fcm-challenge__kicker">
                Challenge {challengeIndex + 1} of {challenges.length} · {mode.emoji} {mode.name}
              </p>
              <h1 className="fcm-challenge__prompt" data-testid="fcm-prompt">
                {challenge.prompt}
              </h1>
              {challenge.equation && (
                <p
                  className={`fcm-challenge__equation${phase === 'won' ? ' is-solved' : ''}`}
                  data-testid="fcm-equation"
                >
                  {phase === 'won' && celebration?.resultLine
                    ? celebration.resultLine
                    : challenge.equation.before}
                </p>
              )}
            </div>

            <div className="fcm-challenge__progress">
              <p className="fcm-caught" aria-live="polite" data-testid="fcm-caught-text">
                <span>Caught:</span>{' '}
                <strong data-testid="fcm-caught">{caught}</strong>{' '}
                <span className="fcm-caught__slash">/</span>{' '}
                <span data-testid="fcm-target">{challenge.targetCount}</span>{' '}
                <span className="fcm-caught__label">{progressPercentLabel}</span>
              </p>
              <ProgressBar
                value={caught}
                max={challenge.targetCount}
                color={mode.barColor}
                size="md"
                ariaLabel={`Caught ${caughtText}`}
              />
            </div>
          </div>

          <div className="fcm-challenge__foot">
            <p
              className={`fcm-feedback${feedback ? ` is-visible fcm-feedback--${feedback.tone}` : ''}`}
              role="status"
              aria-live="polite"
            >
              {feedback?.text ?? 'Catch the fruits in your clue and drop them into the basket!'}
            </p>
            {level.timer && showTimer && (
              <span className="fcm-timer" aria-label={`Gentle timer ${formatClock(elapsedSeconds)}`}>
                <Timer size={15} aria-hidden="true" /> {formatClock(elapsedSeconds)}
              </span>
            )}
          </div>
        </section>

        <div className="fcm-field-wrap">
          <div
            ref={fieldRef}
            className="fcm-field"
            data-testid="fcm-field"
            role="application"
            aria-label="Fruit catching garden. Move the basket left and right to catch fruits."
            onPointerDown={handleFieldPointerDown}
            onPointerMove={handleFieldPointerMove}
            onPointerUp={handleFieldPointerEnd}
            onPointerCancel={handleFieldPointerEnd}
            onLostPointerCapture={handleFieldPointerEnd}
            onPointerLeave={handleFieldPointerLeave}
          >
            <FruitGarden variant="field" />

            <div className="fcm-field__fruits">
              {fruits.map((item) => (
                <Fruit
                  key={item.id}
                  fruitKey={item.key}
                  role={item.role}
                  size={item.size}
                  fruitRef={(node) => registerFruitNode(item.id, node)}
                  style={{
                    transform: `translate3d(${item.x - item.size / 2}px, ${item.y}px, 0) rotate(${item.rot}deg)`,
                  }}
                  data-fruit-id={item.id}
                />
              ))}
            </div>

            <div ref={basketSlotRef} className="fcm-basket-slot">
              <Basket ref={basketRef} peek={basketPeek} />
            </div>

            {hintOpen && phase === 'playing' && (
              <div className="fcm-hint-bubble" id="fcm-hint-note" role="note" data-testid="fcm-hint">
                <Lightbulb size={19} aria-hidden="true" />
                <span>{challenge.hint}</span>
              </div>
            )}

            {celebration && (
              <ChallengeCelebration
                data={celebration}
                challengeIndex={challengeIndex}
                total={challenges.length}
                onContinue={handleContinue}
              />
            )}
          </div>
        </div>

        <footer className="fcm-controls" aria-label="Game controls">
          <button
            type="button"
            className="fcm-hold fcm-hold--left"
            aria-label="Move basket left"
            data-hold="left"
            {...holdProps('left')}
          >
            <ArrowLeft size={28} aria-hidden="true" />
            <span>LEFT</span>
          </button>

          <div className="fcm-controls__center">
            <button
              type="button"
              className={`fcm-hint-btn${hintOpen ? ' is-open' : ''}`}
              onClick={handleHint}
              aria-expanded={hintOpen}
              aria-controls="fcm-hint-note"
              data-action="hint"
            >
              <Lightbulb size={19} aria-hidden="true" />
              <span>{hintOpen ? 'Hide hint' : 'Hint'}</span>
            </button>
            <div className="fcm-score" aria-label={`Score ${score}. Fruits collected ${runFruits}.`}>
              <span className="fcm-score__item">
                <Star size={15} fill="currentColor" aria-hidden="true" />
                <strong data-testid="fcm-score">{score}</strong>
                <span className="fcm-score__unit">pts</span>
              </span>
              <span className="fcm-score__item">
                <span aria-hidden="true">🧺</span>
                <strong data-testid="fcm-fruits">{runFruits}</strong>
                <span className="fcm-score__unit">fruits</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            className="fcm-hold fcm-hold--right"
            aria-label="Move basket right"
            data-hold="right"
            {...holdProps('right')}
          >
            <ArrowRight size={28} aria-hidden="true" />
            <span>RIGHT</span>
          </button>
        </footer>
      </main>

      {paused && (
        <div className="fcm-pause" role="dialog" aria-modal="true" aria-labelledby="fcm-pause-title">
          <div className="fcm-pause__card">
            <span className="fcm-pause__emoji" aria-hidden="true">
              🧺
            </span>
            <h2 id="fcm-pause-title">Paused</h2>
            <p>Take a little breath. Your fruits will wait right here for you.</p>
            <p className="fcm-pause__progress">
              Challenge {challengeIndex + 1} of {challenges.length} · Caught {caught} / {challenge.targetCount}
            </p>

            <div className="fcm-pause__actions">
              <button type="button" className="btn btn--leaf btn--block" onClick={handleResume} data-action="resume" autoFocus>
                <Play size={18} fill="currentColor" aria-hidden="true" /> Resume
              </button>
              <button type="button" className="btn btn--ghost btn--block" onClick={handleRestart}>
                <RotateCcw size={17} aria-hidden="true" /> Restart run
              </button>
              {level.timer && (
                <button
                  type="button"
                  className="btn btn--ghost btn--block"
                  onClick={() => setShowTimer((value) => !value)}
                  aria-pressed={showTimer}
                >
                  <Timer size={17} aria-hidden="true" /> Gentle timer: {showTimer ? 'On' : 'Off'}
                </button>
              )}
              <button type="button" className="btn btn--ghost btn--block" onClick={handleQuit}>
                <MapIcon size={17} aria-hidden="true" /> Quit to levels
              </button>
            </div>

            <div className="fcm-pause__row">
              <button
                type="button"
                className={`fcm-pause__sound${soundOn ? ' is-on' : ''}`}
                onClick={toggleSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
                title={soundOn ? 'Sound is on: fruit names are read aloud' : 'Sound is off: turn on to hear fruit names'}
              >
                {soundOn ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
                Sound {soundOn ? 'on' : 'off'}
              </button>
              <button type="button" className="fcm-pause__sound" onClick={handleHome}>
                🏠 Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
