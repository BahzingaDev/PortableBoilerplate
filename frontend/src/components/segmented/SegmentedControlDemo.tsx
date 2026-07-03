import { SegmentedControl } from './SegmentedControl';

export function SegmentedControlDemo() {
  return (
    <section className="component-demo" aria-labelledby="segmented-demo-title">
      <h2 id="segmented-demo-title">Segmented control</h2>
      <SegmentedControl
        ariaLabel="Event view"
        defaultSelectedId="grid"
        items={[
          { id: 'list', label: 'List' },
          { id: 'grid', label: 'Grid' },
          { id: 'calendar', label: 'Calendar' },
          { id: 'map', label: 'Map', disabled: true },
        ]}
      />
    </section>
  );
}
