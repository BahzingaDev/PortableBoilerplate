import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface SidebarDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel?: string;
}

export function SidebarDrawer({
  open,
  onClose,
  children,
  ariaLabel = 'Application menu',
}: SidebarDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="sidebar-drawer" id="app-sidebar-drawer">
      <button
        className="sidebar-drawer-backdrop"
        type="button"
        aria-label="Close sidebar"
        onClick={onClose}
      />
      <div className="sidebar-drawer-panel" role="dialog" aria-modal="true" aria-label={ariaLabel}>
        <button
          className="sidebar-drawer-close"
          ref={closeButtonRef}
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
