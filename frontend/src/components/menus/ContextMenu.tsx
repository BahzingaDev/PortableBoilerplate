import { useEffect, useState } from 'react';
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { MenuSurface } from './MenuSurface';
import type { MenuItem } from './MenuSurface';

interface ContextMenuProps {
  children: ReactNode;
  items: readonly MenuItem[];
  ariaLabel?: string;
}

export function ContextMenu({ children, items, ariaLabel = 'Context actions' }: ContextMenuProps) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!position) return undefined;
    const close = () => setPosition(null);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', close, true);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [position]);

  function openAt(x: number, y: number) {
    setPosition({
      x: Math.max(8, Math.min(x, window.innerWidth - 220)),
      y: Math.max(8, Math.min(y, window.innerHeight - 260)),
    });
  }

  function handleContextMenu(event: MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    openAt(event.clientX, event.clientY);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();
      openAt(rect.left + 24, rect.top + 24);
    }
  }

  return (
    <>
      <div className="context-menu-target" tabIndex={0} onContextMenu={handleContextMenu} onKeyDown={handleKeyDown}>
        {children}
      </div>
      {position && createPortal(
        <>
          <button className="context-menu-dismiss" type="button" aria-label="Close context menu" onClick={() => setPosition(null)} />
          <MenuSurface
            items={items}
            ariaLabel={ariaLabel}
            className="context-menu-surface"
            style={{ left: position.x, top: position.y }}
            onClose={() => setPosition(null)}
          />
        </>,
        document.body,
      )}
    </>
  );
}
