import { useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface SegmentedControlItem {
  id: string;
  label: string;
  value?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface SegmentedControlProps {
  items: readonly SegmentedControlItem[];
  ariaLabel: string;
  selectedId?: string;
  defaultSelectedId?: string;
  name?: string;
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  onChange?: (item: SegmentedControlItem) => void;
}

export function SegmentedControl({
  items,
  ariaLabel,
  selectedId,
  defaultSelectedId,
  name,
  size = 'medium',
  fullWidth = false,
  onChange,
}: SegmentedControlProps) {
  const enabledItems = items.filter((item) => !item.disabled);
  const [internalSelectedId, setInternalSelectedId] = useState(
    defaultSelectedId ?? enabledItems[0]?.id ?? '',
  );
  const effectiveSelectedId = selectedId ?? internalSelectedId;
  const selectedItem = items.find((item) => item.id === effectiveSelectedId);
  const refs = useRef(new Map<string, HTMLButtonElement>());

  function select(item: SegmentedControlItem) {
    if (item.disabled) return;
    if (selectedId === undefined) setInternalSelectedId(item.id);
    onChange?.(item);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const index = enabledItems.findIndex((item) => item.id === id);
    let nextIndex = index;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % enabledItems.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + enabledItems.length) % enabledItems.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = enabledItems.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = enabledItems[nextIndex];
    if (next) {
      select(next);
      refs.current.get(next.id)?.focus();
    }
  }

  return (
    <div
      className={`segmented-control segmented-${size} ${fullWidth ? 'segmented-full-width' : ''}`}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const checked = item.id === effectiveSelectedId;
        return (
          <button
            className={`segmented-item ${checked ? 'is-selected' : ''}`}
            key={item.id}
            ref={(node) => { if (node) refs.current.set(item.id, node); else refs.current.delete(item.id); }}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={item.disabled}
            tabIndex={checked ? 0 : -1}
            onClick={() => select(item)}
            onKeyDown={(event) => handleKeyDown(event, item.id)}
          >
            {item.icon && <span className="segmented-icon" aria-hidden="true">{item.icon}</span>}
            <span>{item.label}</span>
          </button>
        );
      })}
      {name && <input type="hidden" name={name} value={selectedItem?.value ?? selectedItem?.id ?? ''} />}
    </div>
  );
}
