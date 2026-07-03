import type { CSSProperties, HTMLAttributeAnchorTarget, ReactNode } from 'react';

export interface IconBarItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
  accentColour?: string;
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
}

interface IconBarProps {
  items: readonly IconBarItem[];
  ariaLabel?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'plain' | 'surface' | 'floating';
  size?: 'small' | 'medium' | 'large';
  position?: 'inline' | 'fixed-left' | 'fixed-right';
}

function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function IconBar({
  items,
  ariaLabel = 'Social media links',
  className,
  orientation = 'horizontal',
  variant = 'plain',
  size = 'medium',
  position = 'inline',
}: IconBarProps) {
  return (
    <nav
      className={classNames(
        'icon-bar',
        `icon-bar-${orientation}`,
        `icon-bar-${variant}`,
        `icon-bar-${size}`,
        position !== 'inline' && `icon-bar-${position}`,
        className,
      )}
      aria-label={ariaLabel}
    >
      <ul className="icon-bar-list" role="list">
        {items.map((item) => {
          const external = item.target === '_blank';
          const style = item.accentColour
            ? ({ '--icon-bar-accent': item.accentColour } as CSSProperties)
            : undefined;

          return (
            <li key={item.id}>
              <a
                className="icon-bar-link"
                href={item.href}
                target={item.target}
                rel={item.rel ?? (external ? 'noopener noreferrer' : undefined)}
                aria-label={item.label}
                title={item.label}
                style={style}
              >
                <span aria-hidden="true">{item.icon}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
