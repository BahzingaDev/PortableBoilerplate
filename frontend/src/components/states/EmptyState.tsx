import type { ReactNode } from 'react';

interface EmptyStateProps {
  title?: string;
  message: string;
  icon?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
}

export function EmptyState({
  title = 'Nothing here yet',
  message,
  icon,
  action,
  compact = false,
}: EmptyStateProps) {
  return (
    <div className={`empty-state ${compact ? 'state-compact' : ''}`}>
      <span className="state-icon empty-state-icon" aria-hidden="true">{icon ?? '○'}</span>
      <div className="state-copy"><strong>{title}</strong><p>{message}</p></div>
      {action}
    </div>
  );
}
