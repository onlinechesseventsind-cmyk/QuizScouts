import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Clock3, Play, Timer, Users } from 'lucide-react';
import {
  DIFFICULTIES,
  GAME_MODES,
  ROUND_OPTIONS,
  getDifficulty,
  getGameMode,
  isSoloMode,
} from './gameData';
import MixTopBar from './MixTopBar';

export default function MixSetupScreen({
  initialSettings,
  soundOn,
  onToggleSound,
  onStart,
  onBack,
  onExit,
}) {
  const [modeId, setModeId] = useState(initialSettings.modeId);
  const [blueName, setBlueName] = useState(initialSettings.blueName);
  const [redName, setRedName] = useState(initialSettings.redName);
  const [difficulty, setDifficulty] = useState(initialSettings.difficulty);
  const [rounds, setRounds] = useState(initialSettings.rounds);
  const [timerOn, setTimerOn] = useState(initialSettings.timerOn);

  const activeMode = getGameMode(modeId);
  const activeDifficulty = getDifficulty(difficulty);
  const isSolo = isSoloMode(modeId);

  const difficultyGroupRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, 0);
  }, []);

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
      redName: redName.trim().slice(0, 18) || activeMode.redDefault,
      difficulty,
      rounds,
      timerOn,
    });
  };

  return (
    <div className="ew-app ew-screen">
      <MixTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta="Game Setup"
      />

      <main className="ew-setup">
        <div className="ew-setup__head">
          <span className="ew-eyebrow">Ready, word mixers?</span>
          <h1>Set up your word mix</h1>
          <p>
            Pick a mode, a puzzle level and how many rounds to play. Everything can be changed
            before the first clue — or keep the friendly defaults and start straight away.
          </p>
        </div>

        <form className="ew-setup__form" onSubmit={handleSubmit}>
          <div className="ew-setup__grid">
            {/* Game mode */}
            <section className="ew-setup__card" aria-labelledby="ew-setup-mode">
              <div className="ew-setup__section-head">
                <h2 id="ew-setup-mode">
                  <Users size={19} aria-hidden="true" /> Who is playing?
                </h2>
                <p>
                  Choose two teams sharing one screen, two players going head-to-head, or mix
                  the clues solo.
                </p>
              </div>
              <div
                className="ew-choice-grid ew-choice-grid--two ew-choice-grid--modes"
                role="group"
                aria-label="Game mode"
              >
                {GAME_MODES.map((mode) => {
                  const chosen = mode.id === modeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      className={`ew-choice ew-choice--mode${chosen ? ' is-chosen' : ''}`}
                      onClick={() => chooseMode(mode.id)}
                      aria-pressed={chosen}
                    >
                      <span className="ew-choice__top">
                        <span className="ew-choice__emoji" aria-hidden="true">
                          {mode.emoji ?? `${mode.blueEmoji} ${mode.redEmoji}`}
                        </span>
                        {chosen && (
                          <span className="ew-choice__check" aria-hidden="true">
                            <Check size={15} />
                          </span>
                        )}
                      </span>
                      <strong>{mode.name}</strong>
                      <span className="ew-choice__desc">{mode.description}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Player / team names */}
            <section className="ew-setup__card" aria-labelledby="ew-setup-names">
              <div className="ew-setup__section-head">
                <h2 id="ew-setup-names">
                  <span aria-hidden="true">{activeMode.blueEmoji}</span>{' '}
                  {isSolo ? 'Your name' : 'Team names'}
                </h2>
                <p>
                  {isSolo
                    ? 'Make it your own — or keep the friendly default.'
                    : 'Make them your own — or keep the friendly defaults.'}
                </p>
              </div>
              {isSolo ? (
                <div className="ew-name-grid ew-name-grid--solo">
                  <label className="ew-name-field ew-name-field--solo">
                    <span className="ew-name-field__label">
                      <span aria-hidden="true">{activeMode.emoji ?? activeMode.blueEmoji}</span> Your
                      name
                    </span>
                    <input
                      type="text"
                      value={blueName}
                      maxLength={18}
                      onChange={(event) => setBlueName(event.target.value)}
                      placeholder={activeMode.blueDefault}
                      autoComplete="off"
                    />
                  </label>
                </div>
              ) : (
                <div className="ew-name-grid">
                  <label className="ew-name-field ew-name-field--blue">
                    <span className="ew-name-field__label">
                      <span aria-hidden="true">{activeMode.blueEmoji}</span> Blue side
                    </span>
                    <input
                      type="text"
                      value={blueName}
                      maxLength={18}
                      onChange={(event) => setBlueName(event.target.value)}
                      placeholder={activeMode.blueDefault}
                      autoComplete="off"
                    />
                  </label>
                  <label className="ew-name-field ew-name-field--red">
                    <span className="ew-name-field__label">
                      <span aria-hidden="true">{activeMode.redEmoji}</span> Red side
                    </span>
                    <input
                      type="text"
                      value={redName}
                      maxLength={18}
                      onChange={(event) => setRedName(event.target.value)}
                      placeholder={activeMode.redDefault}
                      autoComplete="off"
                    />
                  </label>
                </div>
              )}
            </section>

            {/* Difficulty */}
            <section className="ew-setup__card ew-setup__card--wide" aria-labelledby="ew-setup-difficulty">
              <div className="ew-setup__section-head">
                <h2 id="ew-setup-difficulty">
                  <span aria-hidden="true">🧩</span> Puzzle level
                </h2>
                <p>
                  {isSolo
                    ? 'Every puzzle gives you the same four word choices. Pick the word bank for this match.'
                    : 'Both sides always get the same clues. Pick the word bank for this match.'}
                </p>
              </div>
              <div
                className="ew-choice-grid ew-choice-grid--three"
                role="group"
                aria-label="Puzzle level"
                ref={difficultyGroupRef}
              >
                {DIFFICULTIES.map((item) => {
                  const chosen = item.id === difficulty;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`ew-choice ew-choice--level${chosen ? ' is-chosen' : ''}`}
                      style={{ '--choice-accent': item.accent, '--choice-tint': item.tint }}
                      onClick={() => setDifficulty(item.id)}
                      aria-pressed={chosen}
                    >
                      <span className="ew-choice__top">
                        <span className="ew-choice__emoji" aria-hidden="true">
                          {item.emoji}
                        </span>
                        {chosen && (
                          <span className="ew-choice__check" aria-hidden="true">
                            <Check size={15} />
                          </span>
                        )}
                      </span>
                      <strong>
                        {item.name} <span className="ew-choice__count">{item.puzzleCount} puzzles</span>
                      </strong>
                      <span className="ew-choice__desc">{item.description}</span>
                      <span className="ew-choice__meta">
                        {item.classRange} · {item.timerSeconds}s timer
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Rounds and timer */}
            <section className="ew-setup__card" aria-labelledby="ew-setup-rounds">
              <div className="ew-setup__section-head">
                <h2 id="ew-setup-rounds">
                  <span aria-hidden="true">🔢</span> How many puzzles?
                </h2>
                <p>Each puzzle is one quick round. A fresh set is picked every match.</p>
              </div>
              <div className="ew-round-grid" role="group" aria-label="Number of puzzles">
                {ROUND_OPTIONS.map((option) => {
                  const chosen = option.value === rounds;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`ew-round${chosen ? ' is-chosen' : ''}`}
                      onClick={() => setRounds(option.value)}
                      aria-pressed={chosen}
                    >
                      <strong>{option.shortLabel}</strong>
                      <span>{option.label.replace(/^\d+\s*/, '')}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="ew-setup__card" aria-labelledby="ew-setup-timer">
              <div className="ew-setup__section-head">
                <h2 id="ew-setup-timer">
                  <Timer size={19} aria-hidden="true" /> Round timer
                </h2>
                <p>
                  Turn it on for a lively race, or off for a calm, no-rush game.
                </p>
              </div>
              <button
                type="button"
                className={`ew-toggle${timerOn ? ' is-on' : ''}`}
                onClick={() => setTimerOn((value) => !value)}
                aria-pressed={timerOn}
              >
                <span className="ew-toggle__icon" aria-hidden="true">
                  <Clock3 size={20} />
                </span>
                <span className="ew-toggle__text">
                  <strong>{timerOn ? 'Timer is on' : 'Timer is off'}</strong>
                  <span>
                    {timerOn
                      ? `${activeDifficulty.name} gives ${activeDifficulty.timerSeconds} seconds per puzzle.`
                      : 'Take all the time you need to think.'}
                  </span>
                </span>
                <span className="ew-toggle__switch" aria-hidden="true">
                  <span className="ew-toggle__knob" />
                </span>
              </button>
              <p className="ew-setup__hint">
                {timerOn
                  ? 'When time runs out, the round ends, the word is revealed and the next puzzle appears automatically.'
                  : isSolo
                    ? 'Prefer to play with no clock? The round ends when you submit an answer and the next puzzle appears automatically.'
                    : 'Prefer to race with no clock? The round still ends when both sides answer or a side gets it right.'}
              </p>
            </section>
          </div>

          <div className="ew-setup__actions">
            <button type="button" className="ew-btn ew-btn--ghost" onClick={onBack}>
              <ArrowLeft size={18} aria-hidden="true" /> Back to Home
            </button>
            <button type="submit" className="ew-btn ew-btn--primary ew-btn--lg ew-setup__start">
              <Play size={21} fill="currentColor" aria-hidden="true" /> Start Mixing
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
