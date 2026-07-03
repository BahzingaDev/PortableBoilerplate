import { useId, useState } from 'react';
import type { CSSProperties } from 'react';

interface RangeSliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  value?: readonly [number, number];
  defaultValue?: readonly [number, number];
  formatValue?: (value: number) => string;
  onChange?: (value: readonly [number, number]) => void;
}

export function RangeSlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = [25, 75],
  formatValue = (current) => String(current),
  onChange,
}: RangeSliderProps) {
  const lowId = useId();
  const highId = useId();
  const [internalValue, setInternalValue] = useState<readonly [number, number]>(defaultValue);
  const current = value ?? internalValue;
  const lowPercentage = ((current[0] - min) / (max - min)) * 100;
  const highPercentage = ((current[1] - min) / (max - min)) * 100;
  const style = {
    '--range-low': `${lowPercentage}%`,
    '--range-high': `${highPercentage}%`,
  } as CSSProperties;

  function update(next: readonly [number, number]) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  return (
    <fieldset className="range-slider-field" style={style}>
      <legend>{label}</legend>
      <div className="range-slider-copy">
        <output htmlFor={lowId}>{formatValue(current[0])}</output>
        <span>to</span>
        <output htmlFor={highId}>{formatValue(current[1])}</output>
      </div>
      <div className="range-slider-control">
        <span className="range-slider-track" aria-hidden="true" />
        <label className="a11y-visually-hidden" htmlFor={lowId}>Minimum {label}</label>
        <input id={lowId} type="range" min={min} max={max} step={step} value={current[0]} aria-valuetext={formatValue(current[0])} onChange={(event) => update([Math.min(Number(event.target.value), current[1] - step), current[1]])} />
        <label className="a11y-visually-hidden" htmlFor={highId}>Maximum {label}</label>
        <input id={highId} type="range" min={min} max={max} step={step} value={current[1]} aria-valuetext={formatValue(current[1])} onChange={(event) => update([current[0], Math.max(Number(event.target.value), current[0] + step)])} />
      </div>
    </fieldset>
  );
}
