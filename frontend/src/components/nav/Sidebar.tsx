import { useId, useState } from 'react';
import type { MouseEventHandler, ReactNode } from 'react';

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
  badgeLabel?: string;
  active?: boolean;
  disabled?: boolean;
  defaultExpanded?: boolean;
  children?: readonly SidebarItem[];
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export interface SidebarCategory {
  id: string;
  label: string;
  icon?: ReactNode;
  items: readonly SidebarItem[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

interface SidebarProps {
  categories: readonly SidebarCategory[];
  bottomCategories?: readonly SidebarCategory[];
  brand?: ReactNode;
  footer?: ReactNode;
  iconBar?: ReactNode;
  activeItemId?: string;
  ariaLabel?: string;
  className?: string;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onNavigate?: () => void;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

function containsActiveItem(item: SidebarItem, activeItemId?: string): boolean {
  if (item.active || item.id === activeItemId) {
    return true;
  }

  return item.children?.some((child) => containsActiveItem(child, activeItemId)) ?? false;
}

interface SidebarTreeItemProps {
  item: SidebarItem;
  activeItemId?: string;
  sidebarCollapsed: boolean;
  onNavigate?: () => void;
}

function SidebarTreeItem({
  item,
  activeItemId,
  sidebarCollapsed,
  onNavigate,
}: SidebarTreeItemProps) {
  const childrenId = useId();
  const hasChildren = Boolean(item.children?.length);
  const active = item.active || item.id === activeItemId;
  const activeWithin = containsActiveItem(item, activeItemId);
  const [expanded, setExpanded] = useState(activeWithin || item.defaultExpanded === true);

  return (
    <li
      className={classNames(
        'sidebar-item',
        hasChildren && 'sidebar-item-parent',
        activeWithin && 'has-active-child',
      )}
    >
      <div className="sidebar-item-row">
        <a
          className={classNames(
            'sidebar-link',
            active && 'is-active',
            item.disabled && 'is-disabled',
          )}
          href={item.disabled ? undefined : item.href}
          aria-current={active ? 'page' : undefined}
          aria-disabled={item.disabled || undefined}
          tabIndex={item.disabled ? -1 : undefined}
          title={sidebarCollapsed ? item.label : undefined}
          onClick={item.disabled ? undefined : (event) => {
            item.onClick?.(event);

            if (!event.defaultPrevented && item.href) {
              onNavigate?.();
            }
          }}
        >
          <span className="sidebar-link-icon" aria-hidden="true">
            {item.icon ?? <span className="sidebar-link-marker" />}
          </span>
          <span className="sidebar-link-label">{item.label}</span>
          {item.badge !== undefined && (
            <span
              className="sidebar-badge"
              aria-label={item.badgeLabel ?? `${item.badge} notifications`}
            >
              {item.badge}
            </span>
          )}
        </a>

        {hasChildren && !sidebarCollapsed && (
          <button
            className="sidebar-branch-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={childrenId}
            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
            onClick={() => setExpanded((value) => !value)}
          >
            <ChevronIcon />
          </button>
        )}
      </div>

      {hasChildren && !sidebarCollapsed && (
        <ul
          className="sidebar-list sidebar-list-nested"
          id={childrenId}
          hidden={!expanded}
          role="list"
        >
          {item.children?.map((child) => (
            <SidebarTreeItem
              key={child.id}
              item={child}
              activeItemId={activeItemId}
              sidebarCollapsed={sidebarCollapsed}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

interface SidebarCategorySectionProps {
  category: SidebarCategory;
  activeItemId?: string;
  sidebarCollapsed: boolean;
  onNavigate?: () => void;
}

function SidebarCategorySection({
  category,
  activeItemId,
  sidebarCollapsed,
  onNavigate,
}: SidebarCategorySectionProps) {
  const categoryId = useId();
  const categoryContainsActive = category.items.some((item) =>
    containsActiveItem(item, activeItemId),
  );
  const [expanded, setExpanded] = useState(
    categoryContainsActive || category.defaultExpanded !== false,
  );
  const canCollapse = category.collapsible !== false && !sidebarCollapsed;
  const categoryExpanded = sidebarCollapsed || !canCollapse || expanded;

  return (
    <section className="sidebar-category">
      {canCollapse ? (
        <button
          className="sidebar-category-heading sidebar-category-toggle"
          type="button"
          aria-expanded={categoryExpanded}
          aria-controls={categoryId}
          onClick={() => setExpanded((value) => !value)}
        >
          <span className="sidebar-category-icon" aria-hidden="true">
            {category.icon}
          </span>
          <span className="sidebar-category-label">{category.label}</span>
          <ChevronIcon />
        </button>
      ) : (
        <div
          className="sidebar-category-heading"
          title={sidebarCollapsed ? category.label : undefined}
        >
          <span className="sidebar-category-icon" aria-hidden="true">
            {category.icon}
          </span>
          <span className="sidebar-category-label">{category.label}</span>
        </div>
      )}

      <ul
        className="sidebar-list"
        id={categoryId}
        hidden={!categoryExpanded}
        role="list"
      >
        {category.items.map((item) => (
          <SidebarTreeItem
            key={item.id}
            item={item}
            activeItemId={activeItemId}
            sidebarCollapsed={sidebarCollapsed}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </section>
  );
}

function ChevronIcon() {
  return (
    <svg className="sidebar-chevron" viewBox="0 0 20 20" aria-hidden="true">
      <path d="m6.5 8 3.5 3.5L13.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Sidebar({
  categories,
  bottomCategories = [],
  brand,
  footer,
  iconBar,
  activeItemId,
  ariaLabel = 'Sidebar navigation',
  className,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  onNavigate,
}: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isCollapsed = collapsed ?? internalCollapsed;

  function toggleCollapsed() {
    const nextValue = !isCollapsed;

    if (collapsed === undefined) {
      setInternalCollapsed(nextValue);
    }

    onCollapsedChange?.(nextValue);
  }

  return (
    <aside
      className={classNames('sidebar', isCollapsed && 'sidebar-collapsed', className)}
      aria-label={ariaLabel}
    >
      <div className="sidebar-header">
        {brand && <div className="sidebar-brand">{brand}</div>}
        <button
          className="sidebar-collapse-toggle"
          type="button"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isCollapsed}
          onClick={toggleCollapsed}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m12 5-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      <nav className="sidebar-navigation" aria-label={ariaLabel}>
        <div className="sidebar-category-region">
          {categories.map((category) => (
            <SidebarCategorySection
              key={category.id}
              category={category}
              activeItemId={activeItemId}
              sidebarCollapsed={isCollapsed}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {bottomCategories.length > 0 && (
          <div className="sidebar-bottom-section">
            {bottomCategories.map((category) => (
              <SidebarCategorySection
                key={category.id}
                category={category}
                activeItemId={activeItemId}
                sidebarCollapsed={isCollapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </nav>

      {iconBar && <div className="sidebar-icon-bar">{iconBar}</div>}
      {footer && <div className="sidebar-footer">{footer}</div>}
    </aside>
  );
}
