import { Accordion } from './Accordion';
import type { AccordionItem } from './Accordion';

const items: readonly AccordionItem[] = [
  { id: 'accessibility', title: 'Is the component accessible?', badge: 'Recommended', content: <p>Each heading owns an ARIA-labelled region and exposes its expanded state.</p> },
  { id: 'multiple', title: 'Can several sections remain open?', content: <p>Enable the multiple option to support independently expanded sections.</p> },
  { id: 'controlled', title: 'Can expansion be controlled externally?', content: <p>Pass expandedIds and onExpandedChange to control state from a parent component.</p> },
];

export function AccordionDemo() {
  return (
    <section className="component-demo" aria-labelledby="accordion-demo-title">
      <h2 id="accordion-demo-title">Accordion</h2>
      <Accordion items={items} defaultExpandedIds={['accessibility']} ariaLabel="Component questions" />
    </section>
  );
}
