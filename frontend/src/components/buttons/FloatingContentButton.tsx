import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface FloatingContentButtonProps {
  label: string;
  title: string;
  icon: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
  panelClassName?: string;
  position?: 'bottom-left' | 'bottom-right';
  offset?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function FloatingContentButton({
  label,
  title,
  icon,
  children,
  className,
  panelClassName,
  position = 'bottom-right',
  offset = '0rem',
  open,
  defaultOpen = false,
  onOpenChange,
}: FloatingContentButtonProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  function setOpen(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  }

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        close();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, onOpenChange, open]);

  const style = { '--floating-content-offset': offset } as CSSProperties;

  return (
    <div
      className={classNames(
        'floating-content-root',
        `floating-content-${position}`,
        className,
      )}
      ref={rootRef}
      style={style}
    >
      {isOpen && (
        <section
          className={classNames('floating-content-panel', panelClassName)}
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={`${panelId}-title`}
        >
          <header className="floating-content-header">
            <h2 id={`${panelId}-title`}>{title}</h2>
            <button
              className="floating-content-close"
              ref={closeRef}
              type="button"
              aria-label={`Close ${title}`}
              onClick={close}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </header>
          <div className="floating-content-body">
            {typeof children === 'function' ? children(close) : children}
          </div>
        </section>
      )}

      <button
        className="button floating-content-trigger"
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen(!isOpen)}
      >
        <span aria-hidden="true">{icon}</span>
      </button>
    </div>
  );
}
