import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  icon?: ReactNode;
  removable?: boolean;
  removeLabel?: string;
  onRemove?: () => void;
}

export function Tag({
  children,
  tone = 'neutral',
  icon,
  removable = false,
  removeLabel = 'Remove tag',
  onRemove,
}: TagProps) {
  return (
    <span className={`tag tag-${tone}`}>
      {icon && <span className="tag-icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {removable && (
        <button type="button" aria-label={removeLabel} onClick={onRemove}>×</button>
      )}
    </span>
  );
}
