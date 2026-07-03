import { cloneElement, useId } from 'react';
import type { ReactElement, ReactNode } from 'react';

interface TooltipProps {
  children: ReactElement;
  content: ReactNode;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
}

export function Tooltip({
  children,
  content,
  placement = 'top',
  className,
}: TooltipProps) {
  const tooltipId = useId();
  const child = children as ReactElement<{ 'aria-describedby'?: string }>;
  const describedBy = [child.props['aria-describedby'], tooltipId].filter(Boolean).join(' ');

  return (
    <span className={`tooltip-root tooltip-${placement} ${className ?? ''}`}>
      {cloneElement(child, { 'aria-describedby': describedBy })}
      <span className="tooltip-bubble" id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  );
}
