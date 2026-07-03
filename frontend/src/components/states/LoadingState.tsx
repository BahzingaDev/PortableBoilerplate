interface LoadingStateProps {
  label?: string;
  description?: string;
  variant?: 'spinner' | 'skeleton';
  skeletonRows?: number;
  compact?: boolean;
}

export function LoadingState({
  label = 'Loading',
  description,
  variant = 'spinner',
  skeletonRows = 3,
  compact = false,
}: LoadingStateProps) {
  return (
    <div className={`loading-state ${compact ? 'loading-state-compact' : ''}`} role="status" aria-live="polite">
      {variant === 'spinner' ? (
        <span className="loading-spinner" aria-hidden="true" />
      ) : (
        <div className="loading-skeleton-group" aria-hidden="true">
          {Array.from({ length: skeletonRows }, (_, index) => (
            <span className="loading-skeleton-line" key={index} />
          ))}
        </div>
      )}
      <div className="state-copy">
        <strong>{label}</strong>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
