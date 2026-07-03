import { Fragment, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface DropdownMenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface DropdownSubsection {
  id: string;
  label: string;
  icon?: ReactNode;
  items: readonly DropdownMenuItem[];
  defaultExpanded?: boolean;
}

export interface DropdownCategory {
  id: string;
  label: string;
  icon?: ReactNode;
  items?: readonly DropdownMenuItem[];
  subsections?: readonly DropdownSubsection[];
}

interface CategorizedDropdownProps {
  triggerLabel: string;
  categories: readonly DropdownCategory[];
  triggerIcon?: ReactNode;
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
  align?: 'start' | 'end';
  layout?: 'rows' | 'columns';
  open?: boolean;
  defaultOpen?: boolean;
  closeOnSelect?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

interface DropdownItemControlProps {
  item: DropdownMenuItem;
  closeOnSelect: boolean;
  closeDropdown: () => void;
  className: string;
}

function DropdownItemControl({
  item,
  closeOnSelect,
  closeDropdown,
  className,
}: DropdownItemControlProps) {
  function selectItem() {
    item.onSelect?.();

    if (closeOnSelect) {
      closeDropdown();
    }
  }

  const content = (
    <>
      <span className="categorized-dropdown-item-icon" aria-hidden="true">
        {item.icon}
      </span>
      <span className="categorized-dropdown-item-label">{item.label}</span>
      {item.meta && <span className="categorized-dropdown-item-meta">{item.meta}</span>}
    </>
  );

  if (item.disabled) {
    return (
      <span className={classNames(className, 'is-disabled')} aria-disabled="true">
        {content}
      </span>
    );
  }

  if (item.href) {
    return (
      <a className={className} href={item.href} onClick={selectItem}>
        {content}
      </a>
    );
  }

  return (
    <button className={className} type="button" onClick={selectItem}>
      {content}
    </button>
  );
}

interface SharedDropdownContentProps {
  closeOnSelect: boolean;
  closeDropdown: () => void;
}

interface DropdownItemRowProps extends SharedDropdownContentProps {
  item: DropdownMenuItem;
  rowId?: string;
}

function DropdownItemRow({
  item,
  closeOnSelect,
  closeDropdown,
  rowId,
}: DropdownItemRowProps) {
  return (
    <tr className="categorized-dropdown-item-row" id={rowId}>
      <td colSpan={item.meta ? 1 : 2}>
        <DropdownItemControl
          item={{ ...item, meta: undefined }}
          className="categorized-dropdown-item-link"
          closeOnSelect={closeOnSelect}
          closeDropdown={closeDropdown}
        />
      </td>
      {item.meta && <td className="categorized-dropdown-meta">{item.meta}</td>}
    </tr>
  );
}

interface DropdownSubsectionRowsProps extends SharedDropdownContentProps {
  subsection: DropdownSubsection;
}

function DropdownSubsectionRows({
  subsection,
  closeOnSelect,
  closeDropdown,
}: DropdownSubsectionRowsProps) {
  const contentId = useId();
  const [expanded, setExpanded] = useState(subsection.defaultExpanded ?? true);

  return (
    <Fragment>
      <tr className="categorized-dropdown-subsection-row">
        <th colSpan={2} scope="rowgroup">
          <button
            className="categorized-dropdown-subsection-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={() => setExpanded((value) => !value)}
          >
            <span className="categorized-dropdown-heading-icon" aria-hidden="true">
              {subsection.icon}
            </span>
            <span>{subsection.label}</span>
            <Chevron />
          </button>
        </th>
      </tr>
      {expanded && subsection.items.map((item, index) => (
        <DropdownItemRow
          key={item.id}
          item={item}
          closeOnSelect={closeOnSelect}
          closeDropdown={closeDropdown}
          rowId={index === 0 ? contentId : undefined}
        />
      ))}
    </Fragment>
  );
}

interface DropdownColumnSubsectionProps extends SharedDropdownContentProps {
  subsection: DropdownSubsection;
}

function DropdownColumnSubsection({
  subsection,
  closeOnSelect,
  closeDropdown,
}: DropdownColumnSubsectionProps) {
  const contentId = useId();
  const [expanded, setExpanded] = useState(subsection.defaultExpanded ?? true);

  return (
    <div className="categorized-dropdown-column-subsection">
      <button
        className="categorized-dropdown-column-subsection-toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
      >
        <span className="categorized-dropdown-heading-icon" aria-hidden="true">
          {subsection.icon}
        </span>
        <span>{subsection.label}</span>
        <Chevron />
      </button>
      {expanded && (
        <ul className="categorized-dropdown-column-links" id={contentId} role="list">
          {subsection.items.map((item) => (
            <li key={item.id}>
              <DropdownItemControl
                item={item}
                className="categorized-dropdown-column-link"
                closeOnSelect={closeOnSelect}
                closeDropdown={closeDropdown}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m6.5 8 3.5 3.5L13.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

interface DropdownContentProps extends SharedDropdownContentProps {
  categories: readonly DropdownCategory[];
  ariaLabel: string;
}

function DropdownRows({
  categories,
  ariaLabel,
  closeOnSelect,
  closeDropdown,
}: DropdownContentProps) {
  return (
    <div className="categorized-dropdown-table-scroll">
      <table className="categorized-dropdown-table">
        <caption>{ariaLabel}</caption>
        <thead>
          <tr>
            <th scope="col">Destination</th>
            <th scope="col">Details</th>
          </tr>
        </thead>
        {categories.map((category) => (
          <tbody key={category.id}>
            <tr className="categorized-dropdown-category-row">
              <th colSpan={2} scope="rowgroup">
                <span className="categorized-dropdown-heading-icon" aria-hidden="true">
                  {category.icon}
                </span>
                <span>{category.label}</span>
              </th>
            </tr>
            {category.items?.map((item) => (
              <DropdownItemRow
                key={item.id}
                item={item}
                closeOnSelect={closeOnSelect}
                closeDropdown={closeDropdown}
              />
            ))}
            {category.subsections?.map((subsection) => (
              <DropdownSubsectionRows
                key={subsection.id}
                subsection={subsection}
                closeOnSelect={closeOnSelect}
                closeDropdown={closeDropdown}
              />
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

function DropdownColumns({
  categories,
  closeOnSelect,
  closeDropdown,
}: DropdownContentProps) {
  return (
    <div className="categorized-dropdown-columns">
      {categories.map((category) => (
        <section className="categorized-dropdown-column" key={category.id}>
          <h2 className="categorized-dropdown-column-heading">
            <span className="categorized-dropdown-heading-icon" aria-hidden="true">
              {category.icon}
            </span>
            <span>{category.label}</span>
          </h2>
          {category.items && (
            <ul className="categorized-dropdown-column-links" role="list">
              {category.items.map((item) => (
                <li key={item.id}>
                  <DropdownItemControl
                    item={item}
                    className="categorized-dropdown-column-link"
                    closeOnSelect={closeOnSelect}
                    closeDropdown={closeDropdown}
                  />
                </li>
              ))}
            </ul>
          )}
          {category.subsections?.map((subsection) => (
            <DropdownColumnSubsection
              key={subsection.id}
              subsection={subsection}
              closeOnSelect={closeOnSelect}
              closeDropdown={closeDropdown}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export function CategorizedDropdown({
  triggerLabel,
  categories,
  triggerIcon,
  ariaLabel = 'Categorized menu',
  className,
  triggerClassName,
  align = 'end',
  layout = 'rows',
  open,
  defaultOpen = false,
  closeOnSelect = true,
  onOpenChange,
}: CategorizedDropdownProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  function setOpen(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  }

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, open, onOpenChange]);

  const closeDropdown = () => setOpen(false);

  return (
    <div className={classNames('categorized-dropdown', className)} ref={rootRef}>
      <button
        className={classNames('categorized-dropdown-trigger', triggerClassName)}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen(!isOpen)}
      >
        {triggerIcon && (
          <span className="categorized-dropdown-trigger-icon" aria-hidden="true">
            {triggerIcon}
          </span>
        )}
        <span>{triggerLabel}</span>
        <span className="categorized-dropdown-trigger-chevron">
          <Chevron />
        </span>
      </button>

      {isOpen && (
        <div
          className={classNames(
            'categorized-dropdown-panel',
            `categorized-dropdown-panel-${layout}`,
            align === 'start' && 'categorized-dropdown-panel-start',
          )}
          id={panelId}
          role="region"
          aria-label={ariaLabel}
        >
          {layout === 'columns' ? (
            <DropdownColumns
              categories={categories}
              ariaLabel={ariaLabel}
              closeOnSelect={closeOnSelect}
              closeDropdown={closeDropdown}
            />
          ) : (
            <DropdownRows
              categories={categories}
              ariaLabel={ariaLabel}
              closeOnSelect={closeOnSelect}
              closeDropdown={closeDropdown}
            />
          )}
        </div>
      )}
    </div>
  );
}
