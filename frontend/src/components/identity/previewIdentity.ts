import type { NotificationItem } from './NotificationProvider';
import type { UserMenuItem } from './UserMenu';

export const previewNotifications: readonly NotificationItem[] = [
  { id: 'deploy', title: 'Deployment complete', message: 'Version 1.4 is now live.', timestamp: '2 minutes ago' },
  { id: 'review', title: 'Review requested', message: 'Amelia mentioned you in a project.', timestamp: '1 hour ago' },
  { id: 'report', title: 'Weekly report ready', timestamp: 'Yesterday', read: true },
];

export const previewUserMenuItems: readonly UserMenuItem[] = [
  { id: 'profile', label: 'Profile', href: '#profile' },
  { id: 'settings', label: 'Settings', href: '#settings' },
  { id: 'sign-out', label: 'Sign out', danger: true, separatorBefore: true },
];
