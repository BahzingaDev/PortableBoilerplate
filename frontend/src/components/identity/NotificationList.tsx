import { useNotifications } from './NotificationProvider';

interface NotificationListProps {
  onNavigate?: () => void;
  mobile?: boolean;
}

export function NotificationList({ onNavigate, mobile = false }: NotificationListProps) {
  const {
    items,
    unreadCount,
    markRead,
    markAllRead,
    dismissNotification,
    clearNotifications,
  } = useNotifications();

  return (
    <div className={`notification-centre ${mobile ? 'notification-centre-mobile' : ''}`}>
      {items.length === 0 ? (
        <p className="notification-empty">You're all caught up.</p>
      ) : (
        <ul className="notification-list" role="list">
          {items.map((item) => (
            <li className={item.read ? 'is-read' : 'is-unread'} key={item.id}>
              <a
                className="notification-item"
                href={item.href ?? '#notifications'}
                onClick={() => {
                  markRead(item.id);
                  onNavigate?.();
                }}
              >
                <span className="notification-unread-dot" aria-hidden="true" />
                <span>
                  <strong>{item.title}</strong>
                  {item.message && <span>{item.message}</span>}
                  <time>{item.timestamp}</time>
                </span>
              </a>
              <button
                className="notification-dismiss"
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={() => dismissNotification(item.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="notification-footer">
        <button type="button" disabled={unreadCount === 0} onClick={markAllRead}>Mark all read</button>
        <button type="button" disabled={items.length === 0} onClick={clearNotifications}>Clear</button>
      </div>
    </div>
  );
}
