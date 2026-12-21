import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Clock3, Play, Timer, Users } from 'lucide-react';
import {
  CATEGORIES,
  DIFFICULTIES,
  GAME_MODES,
  ROUND_OPTIONS,
  getGameMode,
  isSoloMode,
} from './gameData';
import { prefersReducedMotion } from '../../utils/gameHelpers';
import TugTopBar from './TugTopBar';

export default function TugSetupScreen({
  initialSettings,
  soundOn,
  onToggleSound,
  onStart,
  onBack,
  onExit,
  focusDifficulty = false,
  onFocusHandled,
}) {
  const [modeId, setModeId] = useState(initialSettings.modeId);
  const [blueName, setBlueName] = useState(initialSettings.blueName);
  const [redName, setRedName] = useState(initialSettings.redName);
  const [difficulty, setDifficulty] = useState(initialSettings.difficulty);
  const [category, setCategory] = useState(initialSettings.category);
  const [rounds, setRounds] = useState(initialSettings.rounds);
  const [timerOn, setTimerOn] = useState(initialSettings.timerOn);

  const difficultyGroupRef = useRef(null);
  const difficultyButtonRef = useRef(null);

  useEffect(() => {
    if (!focusDifficulty) return undefined;
    difficultyGroupRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
    const timer = window.setTimeout(
      () => {
        difficultyButtonRef.current?.focus({ preventScroll: true });
        onFocusHandled?.();
      },
      prefersReducedMotion() ? 0 : 280
    );
    return () => window.clearTimeout(timer);
  }, [focusDifficulty, onFocusHandled]);

  const activeMode = getGameMode(modeId);
  const activeDifficulty = DIFFICULTIES.find((item) => item.id === difficulty) ?? DIFFICULTIES[0];
  const isSolo = isSoloMode(modeId);

  const chooseMode = (nextModeId) => {
    const nextMode = getGameMode(nextModeId);
    const currentMode = getGameMode(modeId);
    if (blueName.trim() === '' || blueName.trim() === currentMode.blueDefault) {
      setBlueName(nextMode.blueDefault);
    }
    if (redName.trim() === '' || redName.trim() === currentMode.redDefault) {
      setRedName(nextMode.redDefault);
    }
    setModeId(nextModeId);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onStart({
      modeId,
      blueName: blueName.trim().slice(0, 18) || activeMode.blueDefault,
      redName: isSolo
        ? activeMode.redDefault
        : redName.trim().slice(0, 18) || activeMode.redDefault,
      difficulty,
      category,
      rounds,
      timerOn,
    });
  };

  return (
    <div className="tow-app tow-screen">
      <TugTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta="Game Setup"
      />

      <main className="tow-setup">
        <div className="tow-setup__head">
          <span className="tow-eyebrow">Ready, teams?</span>
          <h1>Set up your battle</h1>
          <p>
            Pick a mode, difficulty and rounds. Everything can be changed before the first
            question — or use the friendly defaults and start right away.
          </p>
        </div>

        <form className="tow-setup__form" onSubmit={handleSubmit}>
          {/* Game mode */}
          <section className="tow-setup__card" aria-labelledby="tow-setup-mode">
            <div className="tow-setup__section-head">
              <h2 id="tow-setup-mode">
                <Users size={19} aria-hidden="true" /> Game Mode
              </h2>
              <span className="tow-note">You can change this any time</span>
            </div>
            <div className="tow-mode-grid" role="group" aria-labelledby="tow-setup-mode">
              {GAME_MODES.map((mode) => {
                const active = mode.id === modeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    className={`tow-choice tow-choice--mode${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => chooseMode(mode.id)}
                  >
                    <span className="tow-choice__emoji" aria-hidden="true">
                      {mode.emoji}
                    </span>
                    <span className="tow-choice__body">
                      <strong>{mode.name}</strong>
                      <span>{mode.description}</span>
                    </span>
                    {active && (
                      <span className="tow-choice__check" aria-hidden="true">
                        <Check size={15} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Player / team names */}
          <section className="tow-setup__card" aria-labelledby="tow-setup-names">
            <div className="tow-setup__section-head">
              <h2 id="tow-setup-names">{isSolo ? 'Your Name' : 'Team Names'}</h2>
              <span className="tow-note">
                {isSolo ? 'Make it your own' : 'Make them your own'}
              </span>
            </div>
            {isSolo ? (
              <div className="tow-name-grid tow-name-grid--solo">
                <label className="tow-field tow-field--solo" htmlFor="tow-blue-name">
                  <span className="tow-field__label">
                    <span className="tow-team-dot tow-team-dot--solo" aria-hidden="true" />
                    Your name
                  </span>
                  <input
                    id="tow-blue-name"
                    name="blueName"
                    type="text"
                    maxLength={18}
                    autoComplete="off"
                    value={blueName}
                    onChange={(event) => setBlueName(event.target.value)}
                    onBlur={() => {
                      if (!blueName.trim()) setBlueName(activeMode.blueDefault);
                    }}
                    placeholder={activeMode.blueDefault}
                  />
                </label>
                <p className="tow-name-grid__opponent">
                  <span aria-hidden="true">👹</span> You&apos;ll tug against the friendly{' '}
                  <strong>{activeMode.redDefault}</strong> — every correct answer pulls the rope
                  10% towards your side.
                </p>
              </div>
            ) : (
              <div className="tow-name-grid">
                <label className="tow-field tow-field--blue" htmlFor="tow-blue-name">
                  <span className="tow-field__label">
                    <span className="tow-team-dot tow-team-dot--blue" aria-hidden="true" />
                    Blue Team name
                  </span>
                  <input
                    id="tow-blue-name"
                    name="blueName"
                    type="text"
                    maxLength={18}
                    autoComplete="off"
                    value={blueName}
                    onChange={(event) => setBlueName(event.target.value)}
                    onBlur={() => {
                      if (!blueName.trim()) setBlueName(activeMode.blueDefault);
                    }}
                    placeholder={activeMode.blueDefault}
                  />
                </label>
                <div className="tow-vs" aria-hidden="true">
                  VS
                </div>
                <label className="tow-field tow-field--red" htmlFor="tow-red-name">
                  <span className="tow-field__label">
                    <span className="tow-team-dot tow-team-dot--red" aria-hidden="true" />
                    Red Team name
                  </span>
                  <input
                    id="tow-red-name"
                    name="redName"
                    type="text"
                    maxLength={18}
                    autoComplete="off"
                    value={redName}
                    onChange={(event) => setRedName(event.target.value)}
                    onBlur={() => {
                      if (!redName.trim()) setRedName(activeMode.redDefault);
                    }}
                    placeholder={activeMode.redDefault}
                  />
                </label>
              </div>
            )}
            <p className="tow-setup__hint">
              {isSolo
                ? 'Single Player gives you one panel and one question at a time. A correct answer pulls the rope 10% towards your side; a wrong answer or time-out lets the Rope Monster pull it 10% back. Reach your side — or have the higher score when the rounds finish — to win.'
                : 'Blue Team plays on the left and Red Team plays on the right. Both teams answer the same question at the same time — type answers on your number pad, and the first correct answer wins the round.'}
            </p>
          </section>

          {/* Difficulty */}
          <section
            className="tow-setup__card"
            aria-labelledby="tow-setup-difficulty"
            ref={difficultyGroupRef}
          >
            <div className="tow-setup__section-head">
              <h2 id="tow-setup-difficulty">Difficulty</h2>
              <span className="tow-note">
                <Clock3 size={14} aria-hidden="true" /> {activeDifficulty.timerSeconds}s round
                timer at this level
              </span>
            </div>
            <div className="tow-difficulty-grid" role="group" aria-labelledby="tow-setup-difficulty">
              {DIFFICULTIES.map((item) => {
                const active = item.id === difficulty;
                return (
                  <button
                    key={item.id}
                    ref={active ? difficultyButtonRef : undefined}
                    type="button"
                    className={`tow-choice tow-choice--difficulty${active ? ' is-active' : ''}`}
                    style={{ '--choice-accent': item.accent, '--choice-tint': item.tint }}
                    aria-pressed={active}
                    onClick={() => setDifficulty(item.id)}
                  >
                    <span className="tow-choice__emoji" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="tow-choice__body">
                      <strong>
                        {item.name}
                        <span className="tow-choice__tag">{item.classRange}</span>
                      </strong>
                      <span>{item.description}</span>
                    </span>
                    {active && (
                      <span className="tow-choice__check" aria-hidden="true">
                        <Check size={15} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Category */}
          <section className="tow-setup__card" aria-labelledby="tow-setup-category">
            <div className="tow-setup__section-head">
              <h2 id="tow-setup-category">Question Category</h2>
              <span className="tow-note">Pick one topic or mix them all</span>
            </div>
            <div className="tow-category-grid" role="group" aria-labelledby="tow-setup-category">
              {CATEGORIES.map((item) => {
                const active = item.id === category;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`tow-choice tow-choice--category${active ? ' is-active' : ''}`}
                    style={{ '--choice-accent': item.accent, '--choice-tint': item.tint }}
                    aria-pressed={active}
                    onClick={() => setCategory(item.id)}
                  >
                    <span className="tow-choice__emoji" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="tow-choice__body">
                      <strong>{item.name}</strong>
                    </span>
                    {active && (
                      <span className="tow-choice__check" aria-hidden="true">
                        <Check size={15} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <div className="tow-setup__row">
            {/* Rounds */}
            <section className="tow-setup__card" aria-labelledby="tow-setup-rounds">
              <div className="tow-setup__section-head">
                <h2 id="tow-setup-rounds">Number of Rounds</h2>
              </div>
              <div className="tow-round-grid" role="group" aria-labelledby="tow-setup-rounds">
                {ROUND_OPTIONS.map((option) => {
                  const active = Number(rounds) === option.value;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`tow-choice tow-choice--round${active ? ' is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setRounds(option.value)}
                    >
                      <strong>{option.label}</strong>
                      {active && (
                        <span className="tow-choice__check" aria-hidden="true">
                          <Check size={15} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="tow-setup__hint">
                {isSolo
                  ? rounds === 0
                    ? 'Unlimited play continues until you pull the rope all the way to your side — or the Rope Monster pulls it to theirs.'
                    : 'Each round gives you one question. A correct answer pulls the rope 10% towards your side, and a wrong answer or time-out lets the Rope Monster pull it back; if the rope reaches a side first, the match ends early. When the rounds finish, the higher score wins.'
                  : rounds === 0
                    ? 'Unlimited play continues until one team pulls the rope all the way to its side.'
                    : 'Each round shows both teams the same question. The first correct answer wins the round and pulls the rope; if the rope reaches a side first, the match ends early. Wrong answers lock that team for the round while the timer or the other team decides it.'}
              </p>
            </section>

            {/* Timer */}
            <section className="tow-setup__card" aria-labelledby="tow-setup-timer">
              <div className="tow-setup__section-head">
                <h2 id="tow-setup-timer">
                  <Timer size={19} aria-hidden="true" /> Round Timer
                </h2>
                <span className="tow-note">Optional</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={timerOn}
                aria-labelledby="tow-setup-timer"
                className={`tow-switch${timerOn ? ' is-on' : ''}`}
                onClick={() => setTimerOn((value) => !value)}
              >
                <span className="tow-switch__track" aria-hidden="true">
                  <span className="tow-switch__thumb" />
                </span>
                <span className="tow-switch__text">
                  <strong>Round timer: {timerOn ? 'On' : 'Off'}</strong>
                  <span>
                    {timerOn
                      ? `${activeDifficulty.timerSeconds} seconds per round at ${activeDifficulty.name} level.`
                      : 'Take your time — there is no countdown.'}
                  </span>
                </span>
              </button>
              <p className="tow-setup__hint">
                {isSolo
                  ? 'When the timer runs out before you submit an answer, the round ends and the Rope Monster pulls the rope 10% back. Leave it off for a calm, no-rush game.'
                  : 'When the timer runs out before a correct answer, any team that has not submitted is marked incorrect and the round ends. Leave it off for a calm, no-rush game.'}
              </p>
            </section>
          </div>

          <div className="tow-setup__footer">
            <button type="button" className="tow-btn tow-btn--ghost" onClick={onBack}>
              <ArrowLeft size={18} aria-hidden="true" /> Back to Home
            </button>
            <button type="submit" className="tow-btn tow-btn--primary tow-btn--lg tow-setup__start">
              <Play size={21} fill="currentColor" aria-hidden="true" /> Start Battle
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
