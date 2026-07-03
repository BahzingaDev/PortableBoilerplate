import { Tabs } from './Tabs';
import type { TabItem } from './Tabs';

const demoTabs: readonly TabItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    content: <p>Overview content can contain summaries, cards, or introductory controls.</p>,
  },
  {
    id: 'activity',
    label: 'Activity',
    badge: 4,
    content: <p>Activity panels work well for audit history, updates, and recent events.</p>,
  },
  {
    id: 'settings',
    label: 'Settings',
    content: <p>Settings can be grouped without navigating away from the current page.</p>,
  },
  {
    id: 'disabled',
    label: 'Unavailable',
    disabled: true,
    content: null,
  },
];

export function TabsDemo() {
  return (
    <section className="component-demo" aria-labelledby="tabs-demo-title">
      <h2 id="tabs-demo-title">Tabs</h2>
      <Tabs items={demoTabs} ariaLabel="Component example sections" />
    </section>
  );
}
