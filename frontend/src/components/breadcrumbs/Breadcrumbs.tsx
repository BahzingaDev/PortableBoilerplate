import type { ReactNode } from 'react';

export interface BreadcrumbItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  ariaLabel?: string;
  maxItems?: number;
  separator?: ReactNode;
}

export function Breadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
  maxItems = 5,
  separator = '/',
}: BreadcrumbsProps) {
  const shouldCollapse = maxItems >= 3 && items.length > maxItems;
  const visibleItems = shouldCollapse
    ? [items[0], ...items.slice(-(maxItems - 2))]
    : items;

  return (
    <nav className="breadcrumbs" aria-label={ariaLabel}>
      <ol className="breadcrumbs-list">
        {visibleItems.map((item, index) => {
          const current = item.id === items[items.length - 1]?.id;
          const showEllipsisBefore = shouldCollapse && index === 1;

          return (
            <li className="breadcrumbs-entry" key={item.id}>
              {showEllipsisBefore && (
                <>
                  <span className="breadcrumbs-separator" aria-hidden="true">{separator}</span>
                  <span className="breadcrumbs-ellipsis" title={`${items.length - visibleItems.length} levels omitted`}>
                    <span aria-hidden="true">…</span>
                    <span className="a11y-visually-hidden">More levels omitted</span>
                  </span>
                </>
              )}
              {index > 0 && <span className="breadcrumbs-separator" aria-hidden="true">{separator}</span>}
              {current || !item.href ? (
                <span className="breadcrumbs-current" aria-current={current ? 'page' : undefined} title={item.label}>
                  {item.icon && <span className="breadcrumbs-icon" aria-hidden="true">{item.icon}</span>}
                  <span>{item.label}</span>
                </span>
              ) : (
                <a className="breadcrumbs-link" href={item.href} title={item.label}>
                  {item.icon && <span className="breadcrumbs-icon" aria-hidden="true">{item.icon}</span>}
                  <span>{item.label}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
