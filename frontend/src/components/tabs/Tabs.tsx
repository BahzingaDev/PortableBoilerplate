import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

interface TabsProps {
  items: readonly TabItem[];
  ariaLabel: string;
  activeId?: string;
  defaultActiveId?: string;
  orientation?: 'horizontal' | 'vertical';
  activation?: 'automatic' | 'manual';
  className?: string;
  onActiveChange?: (id: string) => void;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function Tabs({
  items,
  ariaLabel,
  activeId,
  defaultActiveId,
  orientation = 'horizontal',
  activation = 'automatic',
  className,
  onActiveChange,
}: TabsProps) {
  const instanceId = useId();
  const enabledItems = items.filter((item) => !item.disabled);
  const fallbackId = defaultActiveId ?? enabledItems[0]?.id ?? '';
  const [internalActiveId, setInternalActiveId] = useState(fallbackId);
  const selectedId = activeId ?? internalActiveId;
  const selectedItem = items.find((item) => item.id === selectedId) ?? enabledItems[0];
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());

  function select(id: string) {
    if (activeId === undefined) {
      setInternalActiveId(id);
    }

    onActiveChange?.(id);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, itemId: string) {
    const currentIndex = enabledItems.findIndex((item) => item.id === itemId);
    const previousKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    let nextIndex = currentIndex;

    if (event.key === previousKey) {
      nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
    } else if (event.key === nextKey) {
      nextIndex = (currentIndex + 1) % enabledItems.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = enabledItems.length - 1;
    } else if ((event.key === 'Enter' || event.key === ' ') && activation === 'manual') {
      event.preventDefault();
      select(itemId);
      return;
    } else {
      return;
    }

    event.preventDefault();
    const nextItem = enabledItems[nextIndex];
    tabRefs.current.get(nextItem.id)?.focus();

    if (activation === 'automatic') {
      select(nextItem.id);
    }
  }

  return (
    <div className={classNames('tabs', `tabs-${orientation}`, className)}>
      <div
        className="tabs-list"
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation={orientation}
      >
        {items.map((item) => {
          const selected = item.id === selectedItem?.id;
          const tabId = `${instanceId}-tab-${item.id}`;
          const panelId = `${instanceId}-panel-${item.id}`;

          return (
            <button
              className={classNames('tabs-trigger', selected && 'is-active')}
              key={item.id}
              ref={(node) => {
                if (node) tabRefs.current.set(item.id, node);
                else tabRefs.current.delete(item.id);
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              disabled={item.disabled}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(item.id)}
              onKeyDown={(event) => handleKeyDown(event, item.id)}
            >
              {item.icon && <span className="tabs-icon" aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
              {item.badge !== undefined && <span className="tabs-badge">{item.badge}</span>}
            </button>
          );
        })}
      </div>

      {selectedItem && (
        <div
          className="tabs-panel"
          id={`${instanceId}-panel-${selectedItem.id}`}
          role="tabpanel"
          aria-labelledby={`${instanceId}-tab-${selectedItem.id}`}
          tabIndex={0}
        >
          {selectedItem.content}
        </div>
      )}
    </div>
  );
}
