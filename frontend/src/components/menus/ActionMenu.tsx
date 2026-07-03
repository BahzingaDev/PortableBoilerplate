import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { MenuSurface } from './MenuSurface';
import type { MenuItem } from './MenuSurface';

interface ActionMenuProps {
  trigger: ReactNode;
  triggerLabel: string;
  items: readonly MenuItem[];
  align?: 'start' | 'end';
  triggerClassName?: string;
}

export function ActionMenu({
  trigger,
  triggerLabel,
  items,
  align = 'end',
  triggerClassName,
}: ActionMenuProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    function outside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="action-menu" ref={rootRef}>
      <button
        className={triggerClassName}
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        {trigger}
      </button>
      {open && (
        <MenuSurface
          items={items}
          ariaLabel={triggerLabel}
          className={`action-menu-surface action-menu-${align}`}
          onClose={close}
        />
      )}
    </div>
  );
}
