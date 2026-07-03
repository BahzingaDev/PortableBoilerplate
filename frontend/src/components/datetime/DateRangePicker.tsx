import { useState } from 'react';
import { DateTimePicker } from './DateTimePicker';

interface DateRangePickerProps {
  startValue?: string;
  endValue?: string;
  defaultStartValue?: string;
  defaultEndValue?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  onChange?: (range: { start: string; end: string }) => void;
}

export function DateRangePicker({
  startValue,
  endValue,
  defaultStartValue = '',
  defaultEndValue = '',
  min,
  max,
  disabled,
  onChange,
}: DateRangePickerProps) {
  const [internalStart, setInternalStart] = useState(defaultStartValue);
  const [internalEnd, setInternalEnd] = useState(defaultEndValue);
  const start = startValue ?? internalStart;
  const end = endValue ?? internalEnd;

  function updateStart(next: string) {
    if (startValue === undefined) setInternalStart(next);
    const nextEnd = end && next > end ? next : end;
    if (endValue === undefined && nextEnd !== end) setInternalEnd(nextEnd);
    onChange?.({ start: next, end: nextEnd });
  }

  function updateEnd(next: string) {
    if (endValue === undefined) setInternalEnd(next);
    onChange?.({ start, end: next });
  }

  return (
    <fieldset className="date-range-field" disabled={disabled}>
      <legend>Date range</legend>
      <DateTimePicker label="Start date" value={start} min={min} max={end || max} disabled={disabled} onChange={updateStart} />
      <span className="date-range-separator" aria-hidden="true">→</span>
      <DateTimePicker label="End date" value={end} min={start || min} max={max} disabled={disabled} onChange={updateEnd} />
    </fieldset>
  );
}
