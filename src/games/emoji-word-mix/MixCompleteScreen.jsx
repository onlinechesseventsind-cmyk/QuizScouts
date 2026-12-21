import {
  CheckCircle2,
  Home,
  RotateCcw,
  Settings2,
  Sparkles,
} from 'lucide-react';
import Confetti from '../../components/Confetti';
import { getDifficulty, getGameMode, isSoloMode } from './gameData';
import MixTopBar from './MixTopBar';

/**
 * Emoji Word Mix — end-of-match screen.
 * Celebrates the winning side (or a friendly draw), shows a quick word review
 * of every puzzle in the match and lists any badges earned.
 */
export default function MixCompleteScreen({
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
  const mode = getGameMode(result.modeId);
  const isSolo = isSoloMode(result.modeId) || result.solo === true;
  const soloWon = Boolean(result.soloWon);
  const earned = Array.isArray(result.earned) ? result.earned : [];
  const history = Array.isArray(result.history) ? result.history : [];

  const heading = isSolo
    ? soloWon
      ? `${result.blueName} Wins the Solo Mix!`
      : `Great Mixing, ${result.blueName}!`
    : winner === 'draw'
      ? "It's a Friendly Draw!"
      : `${winnerName} Wins the Mix!`;
  const subtitle = isSolo
    ? soloWon
      ? 'You mixed the clues and picked the right words all by yourself — brilliant solo work!'
      : 'Every puzzle you mix makes you sharper. Ready for another solo round?'
    : winner === 'draw'
      ? 'Both sides mixed the clues beautifully and finished on the same score. What a team!'
      : `${winnerName} picked more right words first — and mixed up a brilliant win!`;

  const stats = isSolo
    ? [
        {
          key: 'score',
          label: 'Your score',
          value: `${result.blueScore} / ${result.roundsPlayed}`,
          caption: result.blueName,
          tone: 'sky',
        },
        {
          key: 'correct',
          label: 'Words mixed right',
          value: result.totalCorrect,
          caption: 'correct words in this mix',
          tone: 'leaf',
        },
        {
          key: 'rounds',
          label: 'Rounds played',
          value: result.roundsPlayed,
          caption: `${difficulty.emoji} ${difficulty.name} · ${mode.shortName}`,
          tone: 'violet',
        },
        {
          key: 'perfect',
          label: 'Rounds won',
          value: result.perfectRounds,
          caption: 'you picked the right word',
          tone: 'sun',
        },
        {
          key: 'wrong',
          label: 'Wrong picks & time-outs',
          value: result.totalWrong,
          caption: 'gentle misses — great practice',
          tone: 'orange',
        },
      ]
    : [
        {
          key: 'score',
          label: 'Final score',
          value: `${result.blueScore} – ${result.redScore}`,
          caption: `${result.blueName} vs ${result.redName}`,
          tone: 'sky',
        },
        {
          key: 'correct',
          label: 'Words mixed right',
          value: result.totalCorrect,
          caption: 'correct words across both sides',
          tone: 'leaf',
        },
        {
          key: 'rounds',
          label: 'Rounds played',
          value: result.roundsPlayed,
          caption: `${difficulty.emoji} ${difficulty.name} · ${mode.shortName}`,
          tone: 'violet',
        },
        {
          key: 'perfect',
          label: 'Rounds won',
          value: result.perfectRounds,
          caption: 'someone picked the right word',
          tone: 'sun',
        },
        {
          key: 'wrong',
          label: 'Wrong picks & time-outs',
          value: result.totalWrong,
          caption: 'gentle misses — great practice',
          tone: 'orange',
        },
      ];

  return (
    <div className="ew-app ew-complete-page">
      <MixTopBar
        onExit={onExit}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        meta="Match complete"
      />

      <main className="ew-complete">
        <Confetti count={36} />

        <div className="ew-complete__content">
          <span className="ew-chip ew-chip--sun">
            <Sparkles size={15} aria-hidden="true" /> Match complete · {mode.name} ·{' '}
            {difficulty.name}
          </span>

          <h1 className="ew-complete__title">{heading}</h1>
          <p className="ew-complete__subtitle">{subtitle}</p>

          {isSolo ? (
            <div
              className="ew-complete__celebration ew-complete__celebration--solo"
              aria-label={`${result.blueName} celebrating a solo mix`}
            >
              <div
                className={`ew-complete__team ew-complete__team--solo${
                  soloWon ? ' is-winner' : ''
                }`}
              >
                <span className="ew-complete__avatar" aria-hidden="true">
                  🙋
                </span>
                <span className="ew-complete__team-name">
                  {result.blueName}
                  {soloWon && ' 🏆'}
                </span>
                <span className="ew-complete__team-score">
                  {result.blueScore} / {result.roundsPlayed}
                </span>
              </div>

              <div className="ew-complete__trophy" aria-hidden="true">
                {soloWon ? '🏆' : '🌱'}
              </div>
            </div>
          ) : (
            <div
              className={`ew-complete__celebration ew-complete__celebration--${winner}`}
              aria-label={
                winner === 'draw'
                  ? 'Both sides celebrating together'
                  : `${winnerName} celebrating their win`
              }
            >
              <div
                className={`ew-complete__team ew-complete__team--blue${
                  winner === 'blue' || winner === 'draw' ? ' is-winner' : ''
                }`}
              >
                <span className="ew-complete__avatar" aria-hidden="true">
                  🐬
                </span>
                <span className="ew-complete__team-name">
                  {result.blueName}
                  {winner === 'blue' && ' 🏆'}
                </span>
                <span className="ew-complete__team-score">{result.blueScore}</span>
              </div>

              <div className="ew-complete__trophy" aria-hidden="true">
                {winner === 'draw' ? '🤝' : '🏆'}
              </div>

              <div
                className={`ew-complete__team ew-complete__team--red${
                  winner === 'red' || winner === 'draw' ? ' is-winner' : ''
                }`}
              >
                <span className="ew-complete__avatar" aria-hidden="true">
                  🦊
                </span>
                <span className="ew-complete__team-name">
                  {result.redName}
                  {winner === 'red' && ' 🏆'}
                </span>
                <span className="ew-complete__team-score">{result.redScore}</span>
              </div>
            </div>
          )}

          <div className="ew-result-grid">
            {stats.map((item) => (
              <article
                key={item.key}
                className={`ew-result-card ew-result-card--${item.tone}`}
              >
                <span className="ew-result-card__label">{item.label}</span>
                <strong className="ew-result-card__value">{item.value}</strong>
                <span className="ew-result-card__caption">{item.caption}</span>
              </article>
            ))}
          </div>

          {history.length > 0 && (
            <section className="ew-review" aria-labelledby="ew-review-title">
              <h2 id="ew-review-title" className="ew-complete__section-title">
                <span aria-hidden="true">🧩</span> Words from this mix
              </h2>
              <ul className="ew-review__grid">
                {history.map((item, index) => {
                  const [first, second] = item.parts;
                  const [emojiOne, emojiTwo] = item.emojis;
                  const roundTone = isSolo
                    ? item.blueCorrect
                      ? 'solo'
                      : 'none'
                    : item.winner === 'blue'
                      ? 'blue'
                      : item.winner === 'red'
                        ? 'red'
                        : 'none';
                  const roundWho = isSolo
                    ? item.blueCorrect
                      ? `${result.blueName} mixed it right`
                      : item.timedOut
                        ? 'Time ran out — word revealed'
                        : 'Not quite — word revealed'
                    : item.winner === 'blue'
                      ? `${result.blueName} won the round`
                      : item.winner === 'red'
                        ? `${result.redName} won the round`
                        : item.timedOut
                          ? "Time ran out — word revealed"
                          : 'Revealed at the end of the round';
                  return (
                    <li
                      key={`${item.id}-${index}`}
                      className={`ew-review-card ew-review-card--${roundTone}`}
                    >
                      <span className="ew-review-card__eq" aria-hidden="true">
                        <span className="ew-review-card__emoji">{emojiOne}</span>
                        <span className="ew-review-card__op">+</span>
                        <span className="ew-review-card__emoji">{emojiTwo}</span>
                        <span className="ew-review-card__op">=</span>
                      </span>
                      <strong className="ew-review-card__word">
                        <span className="ew-word-part ew-word-part--one">{first}</span>
                        <span className="ew-word-part ew-word-part--two">{second}</span>
                      </strong>
                      <span className="ew-review-card__meta">
                        <span className="ew-review-card__dot" aria-hidden="true" />
                        {roundWho}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {earned.length > 0 && (
            <section className="ew-new-badges" aria-labelledby="ew-new-badges-title">
              <h2 id="ew-new-badges-title" className="ew-complete__section-title">
                <Sparkles size={18} aria-hidden="true" />{' '}
                {earned.length === 1 ? 'New badge earned!' : 'New badges earned!'}
              </h2>
              <div className="ew-new-badges__grid">
                {earned.map((badge) => (
                  <article
                    key={badge.id}
                    className="ew-new-badge"
                    style={{ '--badge-tint': badge.tint }}
                  >
                    <span className="ew-new-badge__emoji" aria-hidden="true">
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

          <div className="ew-complete__actions">
            <button
              type="button"
              className="ew-btn ew-btn--primary ew-btn--lg"
              onClick={onPlayAgain}
            >
              <RotateCcw size={20} aria-hidden="true" /> Play Again
            </button>
            <button
              type="button"
              className="ew-btn ew-btn--ghost ew-btn--lg"
              onClick={onChangeDifficulty}
            >
              <Settings2 size={20} aria-hidden="true" /> Change Setup
            </button>
            <button type="button" className="ew-btn ew-btn--ghost ew-btn--lg" onClick={onHome}>
              <Home size={20} aria-hidden="true" /> Back to Home
            </button>
          </div>

          <p className="ew-complete__saved">
            <CheckCircle2 size={15} aria-hidden="true" /> Your match is saved in My Progress —
            every badge and score stays on this device.
          </p>
        </div>
      </main>
    </div>
  );
}
