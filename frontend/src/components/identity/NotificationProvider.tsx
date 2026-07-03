import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  message?: string;
  timestamp: string;
  href?: string;
  read?: boolean;
}

interface NotificationContextValue {
  items: readonly NotificationItem[];
  unreadCount: number;
  addNotification: (item: Omit<NotificationItem, 'id'> & { id?: string }) => string;
  markRead: (id: string) => void;
  markAllRead: () => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);
let notificationSequence = 0;

export function NotificationProvider({
  children,
  initialItems = [],
}: {
  children: ReactNode;
  initialItems?: readonly NotificationItem[];
}) {
  const [items, setItems] = useState<NotificationItem[]>(() =>
    initialItems.map((item) => ({ ...item })),
  );

  function addNotification(item: Omit<NotificationItem, 'id'> & { id?: string }) {
    notificationSequence += 1;
    const id = item.id ?? `notification-${notificationSequence}`;
    setItems((current) => [{ ...item, id, read: item.read ?? false }, ...current]);
    return id;
  }

  return (
    <NotificationContext.Provider value={{
      items,
      unreadCount: items.filter((item) => !item.read).length,
      addNotification,
      markRead: (id) => setItems((current) => current.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      )),
      markAllRead: () => setItems((current) => current.map((item) => ({ ...item, read: true }))),
      dismissNotification: (id) => setItems((current) => current.filter((item) => item.id !== id)),
      clearNotifications: () => setItems([]),
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used within a NotificationProvider.');
  return context;
}
