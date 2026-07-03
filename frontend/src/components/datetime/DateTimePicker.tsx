import { useId, useRef, useState } from 'react';

export type DateTimePickerType = 'date' | 'time' | 'datetime-local';

interface DateTimePickerProps {
  label: string;
  type?: DateTimePickerType;
  value?: string;
  defaultValue?: string;
  min?: string;
  max?: string;
  step?: number;
  required?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  name?: string;
  hint?: string;
  onChange?: (value: string) => void;
}

function currentValue(type: DateTimePickerType) {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString();
  if (type === 'date') return local.slice(0, 10);
  if (type === 'time') return local.slice(11, 16);
  return local.slice(0, 16);
}

export function DateTimePicker({
  label,
  type = 'date',
  value,
  defaultValue = '',
  min,
  max,
  step,
  required = false,
  disabled = false,
  clearable = true,
  name,
  hint,
  onChange,
}: DateTimePickerProps) {
  const inputId = useId();
  const hintId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const effectiveValue = value === undefined ? internalValue : value;

  function update(next: string) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  return (
    <div className="datetime-field">
      <label className="field-label" htmlFor={inputId}>
        {label}{required && <span className="field-required"> *</span>}
      </label>
      <div className="datetime-control">
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type={type}
          value={effectiveValue}
          min={min}
          max={max}
          step={step}
          required={required}
          disabled={disabled}
          aria-describedby={hint ? hintId : undefined}
          onChange={(event) => update(event.target.value)}
        />
        {clearable && effectiveValue && !disabled && (
          <button className="datetime-clear" type="button" aria-label={`Clear ${label}`} onClick={() => update('')}>×</button>
        )}
        <button
          className="datetime-picker-button"
          type="button"
          disabled={disabled}
          aria-label={`Open ${label} picker`}
          onClick={() => {
            try { inputRef.current?.showPicker(); } catch { inputRef.current?.focus(); }
          }}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {type === 'time' ? (
              <><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10 6v4l2.8 1.8" fill="none" stroke="currentColor" strokeWidth="1.5" /></>
            ) : (
              <><rect x="3" y="4.5" width="14" height="12.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M3 8h14M7 3v3M13 3v3" fill="none" stroke="currentColor" strokeWidth="1.5" /></>
            )}
          </svg>
        </button>
      </div>
      <div className="datetime-actions">
        {hint && <span className="field-hint" id={hintId}>{hint}</span>}
        {!disabled && <button type="button" onClick={() => update(currentValue(type))}>{type === 'time' ? 'Now' : 'Today'}</button>}
      </div>
    </div>
  );
}
