import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  ariaLabel?: string;
  multiple?: boolean;
  collapsible?: boolean;
  expandedIds?: readonly string[];
  defaultExpandedIds?: readonly string[];
  onExpandedChange?: (ids: readonly string[]) => void;
}

export function Accordion({
  items,
  ariaLabel = 'Accordion',
  multiple = false,
  collapsible = true,
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
}: AccordionProps) {
  const instanceId = useId();
  const [internalExpanded, setInternalExpanded] = useState<readonly string[]>(defaultExpandedIds);
  const effectiveExpanded = expandedIds ?? internalExpanded;

  function toggle(id: string) {
    const isExpanded = effectiveExpanded.includes(id);
    let next: readonly string[];

    if (isExpanded) {
      if (!collapsible && effectiveExpanded.length === 1) return;
      next = effectiveExpanded.filter((candidate) => candidate !== id);
    } else {
      next = multiple ? [...effectiveExpanded, id] : [id];
    }

    if (expandedIds === undefined) {
      setInternalExpanded(next);
    }
    onExpandedChange?.(next);
  }

  return (
    <div className="accordion" aria-label={ariaLabel}>
      {items.map((item) => {
        const expanded = effectiveExpanded.includes(item.id);
        const triggerId = `${instanceId}-trigger-${item.id}`;
        const panelId = `${instanceId}-panel-${item.id}`;

        return (
          <section className={`accordion-item ${expanded ? 'is-expanded' : ''}`} key={item.id}>
            <h3 className="accordion-heading">
              <button
                className="accordion-trigger"
                id={triggerId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                {item.icon && <span className="accordion-icon" aria-hidden="true">{item.icon}</span>}
                <span className="accordion-title">{item.title}</span>
                {item.badge && <span className="accordion-badge">{item.badge}</span>}
                <svg className="accordion-chevron" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="m6.5 8 3.5 3.5L13.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </h3>
            <div
              className="accordion-panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!expanded}
            >
              <div className="accordion-content">{item.content}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
