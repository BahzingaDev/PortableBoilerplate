import type { CSSProperties } from 'react';

interface ProgressBarProps {
  value?: number;
  max?: number;
  label: string;
  showValue?: boolean;
  valueLabel?: string;
  tone?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
  variant?: 'linear' | 'circular';
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  valueLabel,
  tone = 'primary',
  size = 'medium',
  variant = 'linear',
}: ProgressBarProps) {
  const indeterminate = value === undefined;
  const normalized = indeterminate ? 0 : Math.max(0, Math.min(max, value));
  const percentage = max > 0 ? (normalized / max) * 100 : 0;
  const displayValue = valueLabel ?? `${Math.round(percentage)}%`;
  const style = { '--progress-percentage': `${percentage}%` } as CSSProperties;

  if (variant === 'circular') {
    return (
      <div
        className={`progress-circle progress-${tone} progress-circle-${size} ${indeterminate ? 'is-indeterminate' : ''}`}
        role="progressbar"
        aria-label={label}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : max}
        aria-valuenow={indeterminate ? undefined : normalized}
        style={style}
      >
        <span>{indeterminate ? <span className="a11y-visually-hidden">Loading</span> : displayValue}</span>
      </div>
    );
  }

  return (
    <div className={`progress-field progress-${tone} progress-${size}`}>
      <div className="progress-copy">
        <span>{label}</span>
        {showValue && <span>{indeterminate ? 'Loading…' : displayValue}</span>}
      </div>
      <div
        className={`progress-track ${indeterminate ? 'is-indeterminate' : ''}`}
        role="progressbar"
        aria-label={label}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : max}
        aria-valuenow={indeterminate ? undefined : normalized}
        style={style}
      >
        <span className="progress-fill" />
      </div>
    </div>
  );
}
