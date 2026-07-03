import type { SidebarCategory } from './Sidebar';

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3.5 6.5h6l2 2h9v10.5a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19Z" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19 13.5v-3l-2-.7-.7-1.7.9-1.9-2.1-2.1-1.9.9-1.7-.7-.7-2h-3l-.7 2-1.7.7-1.9-.9-2.1 2.1.9 1.9-.7 1.7-2 .7v3l2 .7.7 1.7-.9 1.9 2.1 2.1 1.9-.9 1.7.7.7 2h3l.7-2 1.7-.7 1.9.9 2.1-2.1-.9-1.9.7-1.7Z" />
    </svg>
  );
}

export const previewSidebarCategories: readonly SidebarCategory[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    icon: <GridIcon />,
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '#home', icon: <GridIcon />, active: true },
      {
        id: 'projects',
        label: 'Projects',
        href: '#projects',
        icon: <FolderIcon />,
        badge: 4,
        children: [
          { id: 'active-projects', label: 'Active', href: '#active-projects' },
          { id: 'archived-projects', label: 'Archived', href: '#archived-projects' },
          {
            id: 'project-reports',
            label: 'Reports',
            children: [
              { id: 'weekly-report', label: 'Weekly', href: '#weekly-report' },
              { id: 'monthly-report', label: 'Monthly', href: '#monthly-report' },
            ],
          },
        ],
      },
    ],
  },
];

export const previewSidebarBottomCategories: readonly SidebarCategory[] = [
  {
    id: 'administration',
    label: 'Administration',
    icon: <SettingsIcon />,
    items: [
      { id: 'profile-settings', label: 'Profile', href: '#profile', icon: <SettingsIcon /> },
      { id: 'team-settings', label: 'Team settings', href: '#team-settings', icon: <SettingsIcon /> },
    ],
  },
];
