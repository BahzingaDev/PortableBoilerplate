import type { NavigationItem } from './navigation.types';

interface MobileTrayProps {
  items: readonly NavigationItem[];
  ariaLabel?: string;
  className?: string;
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function MobileTray({
  items,
  ariaLabel = 'Mobile navigation',
  className,
}: MobileTrayProps) {
  return (
    <nav className={classNames('mobile-tray', className)} aria-label={ariaLabel}>
      <ul className="mobile-tray-list" role="list">
        {items.map((item) => (
          <li className="mobile-tray-item" key={item.id}>
            {item.action ? (
              <button
                className={classNames(
                  'mobile-tray-link',
                  item.active && 'is-active',
                  item.disabled && 'is-disabled',
                )}
                type="button"
                disabled={item.disabled}
                aria-controls={item.ariaControls}
                aria-expanded={item.expanded}
                onClick={item.action}
              >
                <TrayItemContent item={item} />
              </button>
            ) : (
              <a
                className={classNames(
                  'mobile-tray-link',
                  item.active && 'is-active',
                  item.disabled && 'is-disabled',
                )}
                href={item.disabled ? undefined : item.href}
                aria-current={item.active ? 'page' : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
                onClick={item.disabled ? undefined : item.onClick}
              >
                <TrayItemContent item={item} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TrayItemContent({ item }: { item: NavigationItem }) {
  return (
    <>
      <span className="mobile-tray-icon" aria-hidden="true">
        {item.icon}
        {item.badge !== undefined && (
          <span className="mobile-tray-badge">{item.badge}</span>
        )}
      </span>
      <span className="mobile-tray-label">{item.label}</span>
      {item.badge !== undefined && (
        <span className="mobile-tray-badge-label">
          {item.badgeLabel ?? `${item.badge} notifications`}
        </span>
      )}
    </>
  );
}
