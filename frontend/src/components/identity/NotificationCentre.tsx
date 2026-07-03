import { Popover } from '../overlays/Popover';
import { NotificationList } from './NotificationList';
import { useNotifications } from './NotificationProvider';

export function NotificationCentre() {
  const { unreadCount } = useNotifications();

  return (
    <Popover
      trigger={(
        <span className="notification-trigger-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 8.5h-17C3.5 16 6 16 6 9Z" />
            <path d="M9.5 20a3 3 0 0 0 5 0" />
          </svg>
          {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
        </span>
      )}
      triggerLabel={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
      triggerClassName="notification-trigger"
      panelClassName="notification-panel"
      title="Notifications"
      placement="bottom-end"
    >
      {(close) => <NotificationList onNavigate={close} />}
    </Popover>
  );
}
