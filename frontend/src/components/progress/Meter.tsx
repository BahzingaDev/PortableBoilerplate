import type { CSSProperties } from 'react';

interface MeterProps {
  value: number;
  label: string;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  tone?: 'auto' | 'primary' | 'success' | 'warning' | 'danger';
  formatValue?: (value: number, max: number) => string;
}

export function Meter({
  value,
  label,
  min = 0,
  max = 100,
  low = max * 0.35,
  high = max * 0.75,
  optimum = max,
  tone = 'auto',
  formatValue = (current, maximum) => `${current} / ${maximum}`,
}: MeterProps) {
  const normalized = Math.max(min, Math.min(max, value));
  const percentage = max > min ? ((normalized - min) / (max - min)) * 100 : 0;
  const resolvedTone = tone === 'auto'
    ? normalized < low ? 'danger' : normalized < high ? 'warning' : 'success'
    : tone;
  const style = { '--meter-percentage': `${percentage}%` } as CSSProperties;

  return (
    <div className={`meter meter-${resolvedTone}`}>
      <div className="meter-copy"><span>{label}</span><span>{formatValue(normalized, max)}</span></div>
      <div
        className="meter-track"
        role="meter"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={normalized}
        aria-valuetext={formatValue(normalized, max)}
        data-low={low}
        data-high={high}
        data-optimum={optimum}
        style={style}
      >
        <span className="meter-fill" />
        <span className="meter-marker meter-marker-low" style={{ left: `${((low - min) / (max - min)) * 100}%` }} />
        <span className="meter-marker meter-marker-high" style={{ left: `${((high - min) / (max - min)) * 100}%` }} />
      </div>
    </div>
  );
}
