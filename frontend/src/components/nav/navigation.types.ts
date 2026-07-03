import type { MouseEventHandler, ReactNode } from 'react';

export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
  badgeLabel?: string;
  active?: boolean;
  disabled?: boolean;
  action?: () => void;
  ariaControls?: string;
  expanded?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}
