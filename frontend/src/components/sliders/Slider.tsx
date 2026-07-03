import { useId, useState } from 'react';
import type { CSSProperties } from 'react';

export interface SliderMark {
  value: number;
  label: string;
}

interface SliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  marks?: readonly SliderMark[];
  formatValue?: (value: number) => string;
  onChange?: (value: number) => void;
}

export function Slider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  marks = [],
  formatValue = (current) => String(current),
  onChange,
}: SliderProps) {
  const inputId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = value ?? internalValue;
  const percentage = max > min ? ((current - min) / (max - min)) * 100 : 0;
  const style = { '--slider-percentage': `${percentage}%` } as CSSProperties;

  function update(next: number) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  return (
    <div className="slider-field" style={style}>
      <div className="slider-copy">
        <label htmlFor={inputId}>{label}</label>
        <output htmlFor={inputId}>{formatValue(current)}</output>
      </div>
      <input
        id={inputId}
        className="slider-input"
        type="range"
        value={current}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-valuetext={formatValue(current)}
        onChange={(event) => update(Number(event.target.value))}
      />
      {marks.length > 0 && (
        <div className="slider-marks" aria-hidden="true">
          {marks.map((mark) => (
            <span key={mark.value} style={{ left: `${((mark.value - min) / (max - min)) * 100}%` }}>
              <i />{mark.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
