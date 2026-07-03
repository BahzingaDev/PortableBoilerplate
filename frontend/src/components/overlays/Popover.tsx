import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface PopoverProps {
  trigger: ReactNode;
  triggerLabel: string;
  children: ReactNode | ((close: () => void) => ReactNode);
  title?: string;
  ariaLabel?: string;
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  triggerClassName?: string;
  panelClassName?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({
  trigger,
  triggerLabel,
  children,
  title,
  ariaLabel = 'Popover',
  placement = 'bottom-end',
  triggerClassName,
  panelClassName,
  open,
  defaultOpen = false,
  onOpenChange,
}: PopoverProps) {
  const panelId = useId();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  function setOpen(next: boolean) {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onOpenChange, open]);

  return (
    <div className="popover-root" ref={rootRef}>
      <button
        className={`popover-trigger ${triggerClassName ?? ''}`}
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen(!isOpen)}
      >
        {trigger}
      </button>
      {isOpen && (
        <section
          className={`popover-panel popover-${placement} ${panelClassName ?? ''}`}
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-label={title ? undefined : ariaLabel}
          aria-labelledby={title ? titleId : undefined}
        >
          {title && (
            <header className="popover-header">
              <h2 id={titleId}>{title}</h2>
              <button className="popover-close" type="button" aria-label={`Close ${title}`} onClick={close}>×</button>
            </header>
          )}
          <div className="popover-content">
            {typeof children === 'function' ? children(close) : children}
          </div>
        </section>
      )}
    </div>
  );
}
