import type { DropdownCategory } from './CategorizedDropdown';

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 4.5h11a3 3 0 0 1 3 3V20H7a3 3 0 0 1-3-3Z" />
      <path d="M7 4.5v11A1.5 1.5 0 0 0 8.5 17H18" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6Z" />
    </svg>
  );
}

export const previewDropdownCategories: readonly DropdownCategory[] = [
  {
    id: 'products',
    label: 'Products',
    icon: <LayersIcon />,
    items: [
      {
        id: 'components',
        label: 'Components',
        href: '#features',
        icon: <LayersIcon />,
        meta: '24 items',
      },
      {
        id: 'patterns',
        label: 'Patterns',
        href: '#patterns',
        icon: <SparkIcon />,
        meta: 'New',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    icon: <BookIcon />,
    subsections: [
      {
        id: 'learn',
        label: 'Learn',
        icon: <BookIcon />,
        items: [
          {
            id: 'documentation',
            label: 'Documentation',
            href: '#documentation',
            meta: 'Updated',
          },
          {
            id: 'tutorials',
            label: 'Tutorials',
            href: '#tutorials',
          },
        ],
      },
      {
        id: 'support',
        label: 'Support',
        icon: <SparkIcon />,
        defaultExpanded: false,
        items: [
          {
            id: 'help-centre',
            label: 'Help centre',
            href: '#help',
          },
          {
            id: 'contact',
            label: 'Contact',
            href: '#contact',
          },
        ],
      },
    ],
  },
];

export const dropdownTriggerIcon = <LayersIcon />;
