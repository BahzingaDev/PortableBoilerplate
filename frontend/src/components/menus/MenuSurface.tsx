import { useEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface MenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

interface MenuSurfaceProps {
  items: readonly MenuItem[];
  ariaLabel: string;
  onClose: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function MenuSurface({ items, ariaLabel, onClose, className, style }: MenuSurfaceProps) {
  const itemRefs = useRef(new Map<string, HTMLElement>());
  const enabledItems = items.filter((item) => !item.disabled);

  useEffect(() => {
    const first = enabledItems[0];
    if (first) itemRefs.current.get(first.id)?.focus();
  }, []);

  function select(item: MenuItem) {
    item.onSelect?.();
    onClose();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const currentId = document.activeElement?.getAttribute('data-menu-id');
    const currentIndex = enabledItems.findIndex((item) => item.id === currentId);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % enabledItems.length;
    else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = enabledItems.length - 1;
    else if (event.key === 'Escape' || event.key === 'Tab') {
      onClose();
      return;
    } else return;

    event.preventDefault();
    const next = enabledItems[nextIndex];
    if (next) itemRefs.current.get(next.id)?.focus();
  }

  return (
    <ul
      className={`menu-surface ${className ?? ''}`}
      role="menu"
      aria-label={ariaLabel}
      style={style}
      onKeyDown={handleKeyDown}
    >
      {items.map((item) => {
        const content = (
          <>
            <span className="menu-item-icon" aria-hidden="true">{item.icon}</span>
            <span className="menu-item-label">{item.label}</span>
            {item.shortcut && <kbd>{item.shortcut}</kbd>}
          </>
        );

        return (
          <li className={item.separatorBefore ? 'has-separator' : undefined} key={item.id} role="none">
            {item.href && !item.disabled ? (
              <a
                className={`menu-item ${item.danger ? 'is-danger' : ''}`}
                ref={(node) => { if (node) itemRefs.current.set(item.id, node); else itemRefs.current.delete(item.id); }}
                href={item.href}
                role="menuitem"
                tabIndex={-1}
                data-menu-id={item.id}
                onClick={() => select(item)}
              >
                {content}
              </a>
            ) : (
              <button
                className={`menu-item ${item.danger ? 'is-danger' : ''}`}
                ref={(node) => { if (node) itemRefs.current.set(item.id, node); else itemRefs.current.delete(item.id); }}
                type="button"
                role="menuitem"
                tabIndex={-1}
                data-menu-id={item.id}
                disabled={item.disabled}
                onClick={() => select(item)}
              >
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
