import type { ReactNode } from 'react';
import type { NavigationItem } from './navigation.types';

interface TopNavProps {
  brand: ReactNode;
  brandHref?: string;
  items: readonly NavigationItem[];
  actions?: ReactNode;
  iconBar?: ReactNode;
  ariaLabel?: string;
  className?: string;
  sticky?: boolean;
  menuOpen?: boolean;
  onMenuClick?: () => void;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function TopNav({
  brand,
  brandHref = '/',
  items,
  actions,
  iconBar,
  ariaLabel = 'Primary navigation',
  className,
  sticky = false,
  menuOpen = false,
  onMenuClick,
}: TopNavProps) {
  return (
    <header className={classNames('topnav', sticky && 'topnav-sticky', className)}>
      <div className="topnav-start">
        {onMenuClick && (
          <button
            className="button button-icon button-icon-soft topnav-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close sidebar' : 'Open sidebar'}
            aria-controls="app-sidebar-drawer"
            aria-expanded={menuOpen}
            onClick={onMenuClick}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        )}
        <a className="topnav-brand" href={brandHref}>
          {brand}
        </a>
      </div>

      <nav className="topnav-navigation" aria-label={ariaLabel}>
        <ul className="topnav-list" role="list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                className={classNames(
                  'button button-navigation topnav-link',
                  item.active && 'is-active',
                  item.disabled && 'is-disabled',
                )}
                href={item.disabled ? undefined : item.href}
                aria-current={item.active ? 'page' : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
                onClick={item.disabled ? undefined : item.onClick}
              >
                {item.icon && (
                  <span className="topnav-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className="topnav-badge"
                    aria-label={item.badgeLabel ?? `${item.badge} notifications`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {(iconBar || actions) && (
        <div className="topnav-actions">
          {iconBar && <div className="topnav-icon-bar">{iconBar}</div>}
          {actions}
        </div>
      )}
    </header>
  );
}
