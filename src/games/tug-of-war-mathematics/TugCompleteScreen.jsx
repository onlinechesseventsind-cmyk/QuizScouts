import {
  CheckCircle2,
  Home,
  RotateCcw,
  Settings2,
  Sparkles,
} from 'lucide-react';
import Confetti from '../../components/Confetti';
import { getCategory, getDifficulty, getGameMode, isSoloMode } from './gameData';
import TugCharacter from './TugCharacter';
import TugMonster from './TugMonster';
import TugTopBar from './TugTopBar';

export default function TugCompleteScreen({
  result,
  soundOn,
  onToggleSound,
  onPlayAgain,
  onChangeDifficulty,
  onHome,
  onExit,
}) {
  const winner = result.winner;
  const winnerName =
    winner === 'blue' ? result.blueName : winner === 'red' ? result.redName : null;
  const difficulty = getDifficulty(result.difficulty);
  const category = getCategory(result.category);
  const mode = getGameMode(result.modeId);
  const isSolo = isSoloMode(result.modeId) || result.solo === true;
  const earned = Array.isArray(result.earned) ? result.earned : [];

  const heading = isSolo
    ? winner === 'draw'
      ? "It's a Friendly Draw!"
      : winner === 'blue'
        ? `You Won the Tug, ${result.blueName}!`
        : `The ${result.redName} Won!`
    : winner === 'draw'
      ? "It's a Friendly Draw!"
      : `${winnerName} Wins!`;
  const subtitle = isSolo
    ? winner === 'draw'
      ? 'You and the Rope Monster finished on the same score — what a tug!'
      : winner === 'blue'
        ? result.winBy === 'rope'
          ? 'You pulled the rope all the way to your side — brilliant solo tugging!'
          : 'You answered more questions correctly than the Rope Monster — great solo work!'
        : result.winBy === 'rope'
          ? 'The Rope Monster pulled the rope all the way to its side this time. Ready for a rematch?'
          : 'The Rope Monster edged ahead on score this time. Every round makes you sharper!'
    : winner === 'draw'
      ? 'Both teams pulled together and finished with the same score. Great teamwork!'
      : result.winBy === 'rope'
        ? `${winnerName} pulled the rope all the way to their side!`
        : `The rounds are complete — ${winnerName} had the higher score!`;

  const ropeSide = isSolo
    ? result.ropePosition < 50
      ? 'towards your side'
      : result.ropePosition > 50
        ? `towards the ${result.redName}`
        : 'right in the centre'
    : result.ropePosition < 50
      ? 'towards the blue side'
      : result.ropePosition > 50
        ? 'towards the red side'
        : 'right in the centre';

  const stats = isSolo
    ? [
        {
          key: 'score',
          label: 'Final pull score',
          value: `${result.blueScore} – ${result.redScore}`,
          caption: `${result.blueName} vs ${result.redName}`,
          tone: 'sky',
        },
        {
          key: 'correct',
          label: 'Correct answers',
          value: result.totalCorrect,
          caption: 'your correct answers',
          tone: 'leaf',
        },
        {
          key: 'incorrect',
          label: 'Incorrect answers',
          value: result.totalWrong,
          caption: 'including time-outs',
          tone: 'orange',
        },
        {
          key: 'rounds',
          label: 'Rounds completed',
          value: result.roundsPlayed,
          caption: `${difficulty.name} · ${category.name}`,
          tone: 'sun',
        },
        {
          key: 'rope',
          label: 'Final rope position',
          value: `${result.ropePosition}%`,
          caption: ropeSide,
          tone: 'sky',
        },
      ]
    : [
        {
          key: 'score',
          label: 'Total score',
          value: `${result.blueScore} – ${result.redScore}`,
          caption: `${result.blueName} vs ${result.redName}`,
          tone: 'sky',
        },
        {
          key: 'correct',
          label: 'Correct answers',
          value: result.totalCorrect,
          caption: 'across both teams',
          tone: 'leaf',
        },
        {
          key: 'incorrect',
          label: 'Incorrect answers',
          value: result.totalWrong,
          caption: 'including time-outs',
          tone: 'orange',
        },
        {
          key: 'rounds',
          label: 'Rounds completed',
          value: result.roundsPlayed,
          caption: `${difficulty.name} · ${category.name}`,
          tone: 'sun',
        },
        {
          key: 'rope',
          label: 'Final rope position',
          value: `${result.ropePosition}%`,
          caption: ropeSide,
          tone: 'sky',
        },
      ];

  return (
    <div className="tow-app tow-complete-page">
      <TugTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta="Match complete"
      />

      <main className="tow-complete">
        <Confetti count={36} />

        <div className="tow-complete__content">
          <span className="tow-chip tow-chip--sun">
            <Sparkles size={15} aria-hidden="true" /> Match complete · {mode.name} ·{' '}
            {difficulty.name}
          </span>

          <h1 className="tow-complete__title">{heading}</h1>
          <p className="tow-complete__subtitle">{subtitle}</p>

          <div
            className={`tow-complete__celebration tow-complete__celebration--${winner}${
              isSolo ? ' tow-complete__celebration--solo' : ''
            }`}
            aria-label={
              isSolo
                ? winner === 'draw'
                  ? `${result.blueName} and the Rope Monster celebrating a draw`
                  : winner === 'blue'
                    ? `${result.blueName} celebrating their solo win`
                    : `${result.redName} celebrating the win`
                : winner === 'draw'
                  ? 'Both teams celebrating together'
                  : `${winnerName} celebrating their win`
            }
          >
            <div
              className={`tow-complete__team tow-complete__team--blue${
                winner === 'blue' || winner === 'draw' ? ' is-winner' : ''
              }`}
            >
              <div className="tow-complete__characters" aria-hidden="true">
                <TugCharacter side="blue" pose="cheer" />
                {!isSolo && <TugCharacter side="blue" pose="cheer" />}
              </div>
              <span className="tow-complete__team-name">
                {result.blueName}
                {winner === 'blue' && ' 🏆'}
              </span>
            </div>

            <div className="tow-complete__trophy" aria-hidden="true">
              {winner === 'draw' ? '🤝' : '🏆'}
            </div>

            <div
              className={`tow-complete__team tow-complete__team--red${
                winner === 'red' || winner === 'draw' ? ' is-winner' : ''
              }`}
            >
              {isSolo ? (
                <div className="tow-complete__characters tow-complete__characters--monster" aria-hidden="true">
                  <TugMonster />
                </div>
              ) : (
                <div className="tow-complete__characters" aria-hidden="true">
                  <TugCharacter side="red" pose="cheer" />
                  <TugCharacter side="red" pose="cheer" />
                </div>
              )}
              <span className="tow-complete__team-name">
                {result.redName}
                {winner === 'red' && ' 🏆'}
              </span>
            </div>
          </div>

          {/* Scoreboard */}
          <div className="tow-scoreboard" aria-label="Final score">
            <div className="tow-scoreboard__side tow-scoreboard__side--blue">
              <span className="tow-scoreboard__eyebrow">{isSolo ? 'Solo Player' : 'Blue Team'}</span>
              <strong>{result.blueName}</strong>
              <span className="tow-scoreboard__score">{result.blueScore}</span>
            </div>
            <span className="tow-scoreboard__divider" aria-hidden="true">
              –
            </span>
            <div className="tow-scoreboard__side tow-scoreboard__side--red">
              <span className="tow-scoreboard__eyebrow">{isSolo ? 'Opponent' : 'Red Team'}</span>
              <strong>{result.redName}</strong>
              <span className="tow-scoreboard__score">{result.redScore}</span>
            </div>
          </div>

          <div className="tow-result-grid">
            {stats.map((item) => (
              <article
                key={item.key}
                className={`tow-result-card tow-result-card--${item.tone}`}
              >
                <span className="tow-result-card__label">{item.label}</span>
                <strong className="tow-result-card__value">{item.value}</strong>
                <span className="tow-result-card__caption">{item.caption}</span>
              </article>
            ))}
          </div>

          {earned.length > 0 && (
            <section className="tow-new-badges" aria-labelledby="tow-new-badges-title">
              <h2 id="tow-new-badges-title">
                <Sparkles size={18} aria-hidden="true" />{' '}
                {earned.length === 1 ? 'New badge earned!' : 'New badges earned!'}
              </h2>
              <div className="tow-new-badges__grid">
                {earned.map((badge) => (
                  <article
                    key={badge.id}
                    className="tow-new-badge"
                    style={{ '--badge-tint': badge.tint }}
                  >
                    <span className="tow-new-badge__emoji" aria-hidden="true">
                      {badge.emoji}
                    </span>
                    <div>
                      <strong>{badge.name}</strong>
                      <p>{badge.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="tow-complete__actions">
            <button type="button" className="tow-btn tow-btn--primary tow-btn--lg" onClick={onPlayAgain}>
              <RotateCcw size={20} aria-hidden="true" /> Play Again
            </button>
            <button type="button" className="tow-btn tow-btn--ghost tow-btn--lg" onClick={onChangeDifficulty}>
              <Settings2 size={20} aria-hidden="true" /> Change Difficulty
            </button>
            <button type="button" className="tow-btn tow-btn--ghost tow-btn--lg" onClick={onHome}>
              <Home size={20} aria-hidden="true" /> Back to Home
            </button>
          </div>

          <p className="tow-complete__saved">
            <CheckCircle2 size={15} aria-hidden="true" /> Your match is saved in My Progress —
            every badge and score stays on this device.
          </p>
        </div>
      </main>
    </div>
  );
}
