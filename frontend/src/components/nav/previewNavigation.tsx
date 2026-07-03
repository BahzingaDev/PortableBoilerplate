import type { NavigationItem } from './navigation.types';

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m3.5 10.5 8.5-7 8.5 7" />
      <path d="M5.5 9v11h13V9M9.5 20v-6h5v6" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 8.5h-17C3.5 16 6 16 6 9Z" />
      <path d="M9.5 20a3 3 0 0 0 5 0" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10.5V17M12 7.2v.3" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </svg>
  );
}

export const desktopNavigationItems: readonly NavigationItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: <HomeIcon />, active: true },
  { id: 'features', label: 'Features', href: '#features', icon: <GridIcon /> },
  { id: 'updates', label: 'Updates', href: '#updates', icon: <BellIcon /> },
  { id: 'about', label: 'About', href: '#about', icon: <InfoIcon /> },
];

export function createMobileNavigationItems(
  openSidebar: () => void,
  sidebarOpen: boolean,
  openNotifications: () => void,
  notificationsOpen: boolean,
  unreadCount: number,
): readonly NavigationItem[] {
  return [
    {
      id: 'menu',
      label: 'Menu',
      icon: <MenuIcon />,
      action: openSidebar,
      ariaControls: 'app-sidebar-drawer',
      expanded: sidebarOpen,
    },
    { id: 'features', label: 'Features', href: '#features', icon: <GridIcon /> },
    { id: 'home', label: 'Home', href: '#home', icon: <HomeIcon />, active: true },
    {
      id: 'updates',
      label: 'Updates',
      icon: <BellIcon />,
      action: openNotifications,
      ariaControls: 'mobile-notification-sheet',
      expanded: notificationsOpen,
      badge: unreadCount > 0 ? unreadCount : undefined,
      badgeLabel: `${unreadCount} unread notifications`,
    },
    { id: 'profile', label: 'Profile', href: '#profile', icon: <UserIcon /> },
  ];
}
