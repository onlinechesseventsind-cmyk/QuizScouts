/** Friendly rounded progress bar used in level cards and My Progress. */
export default function ProgressBar({
  value,
  max = 100,
  label,
  ariaLabel,
  color = 'sky',
  size = 'md',
  showValue = false,
}) {
  const safeMax = max > 0 ? max : 1;
  const safeValue = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((safeValue / safeMax) * 100);

  return (
    <div className={`progress progress--${color} progress--${size}`}>
      {(label || showValue) && (
        <div className="progress__head">
          {label && <span>{label}</span>}
          {showValue && (
            <span className="progress__value">
              {safeValue} / {safeMax}
            </span>
          )}
        </div>
      )}
      <div
        className="progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        aria-label={ariaLabel || label || 'Progress'}
      >
        <span className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
