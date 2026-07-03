import type { ReactNode } from 'react';
import { Popover } from '../overlays/Popover';
import { Avatar } from './Avatar';

export interface UserMenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  danger?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

interface UserMenuProps {
  user: { name: string; email?: string; avatarUrl?: string; status?: 'online' | 'away' | 'busy' | 'offline' };
  items: readonly UserMenuItem[];
}

export function UserMenu({ user, items }: UserMenuProps) {
  return (
    <Popover
      trigger={<Avatar name={user.name} src={user.avatarUrl} status={user.status} size="small" />}
      triggerLabel={`Open menu for ${user.name}`}
      triggerClassName="user-menu-trigger"
      panelClassName="user-menu-panel"
      placement="bottom-end"
      ariaLabel="User menu"
    >
      {(close) => (
        <>
          <div className="user-menu-profile">
            <Avatar name={user.name} src={user.avatarUrl} status={user.status} />
            <div><strong>{user.name}</strong>{user.email && <span>{user.email}</span>}</div>
          </div>
          <nav aria-label="Account actions">
            <ul className="user-menu-list" role="list">
              {items.map((item) => (
                <li className={item.separatorBefore ? 'has-separator' : undefined} key={item.id}>
                  {item.href ? (
                    <a className={`user-menu-item ${item.danger ? 'is-danger' : ''}`} href={item.href} onClick={() => { item.onSelect?.(); close(); }}>
                      {item.icon && <span aria-hidden="true">{item.icon}</span>}{item.label}
                    </a>
                  ) : (
                    <button className={`user-menu-item ${item.danger ? 'is-danger' : ''}`} type="button" onClick={() => { item.onSelect?.(); close(); }}>
                      {item.icon && <span aria-hidden="true">{item.icon}</span>}{item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </Popover>
  );
}
