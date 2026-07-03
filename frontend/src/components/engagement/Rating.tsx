interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  label?: string;
  readOnly?: boolean;
}

export function Rating({ value, onChange, max = 5, label = 'Rating', readOnly = false }: RatingProps) {
  return <div className="rating-control" role="radiogroup" aria-label={label}>{Array.from({ length: max }, (_, index) => index + 1).map((number) => <button key={number} type="button" role="radio" aria-checked={value === number} aria-label={`${number} out of ${max}`} className={number <= value ? 'is-filled' : ''} disabled={readOnly} onClick={() => onChange?.(number)}>★</button>)}<output>{value}/{max}</output></div>;
}
