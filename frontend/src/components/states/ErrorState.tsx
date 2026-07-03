import type { ReactNode } from 'react';

interface ErrorStateProps {
  title?: string;
  message: string;
  details?: ReactNode;
  retryLabel?: string;
  onRetry?: () => void;
  compact?: boolean;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  details,
  retryLabel = 'Try again',
  onRetry,
  compact = false,
}: ErrorStateProps) {
  return (
    <div className={`error-state ${compact ? 'state-compact' : ''}`} role="alert">
      <span className="state-icon error-state-icon" aria-hidden="true">!</span>
      <div className="state-copy">
        <strong>{title}</strong>
        <p>{message}</p>
        {details && <div className="error-state-details">{details}</div>}
      </div>
      {onRetry && (
        <button className="button button-call-to-action-outline button-small" type="button" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}
