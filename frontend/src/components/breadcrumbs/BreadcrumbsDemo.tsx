import { Breadcrumbs } from './Breadcrumbs';

function HomeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="m3 9 7-6 7 6v8H5V9" />
    </svg>
  );
}

export function BreadcrumbsDemo() {
  return (
    <section className="component-demo" aria-labelledby="breadcrumbs-demo-title">
      <h2 id="breadcrumbs-demo-title">Breadcrumbs</h2>
      <Breadcrumbs
        maxItems={4}
        items={[
          { id: 'home', label: 'Home', href: '#home', icon: <HomeIcon /> },
          { id: 'workspace', label: 'Workspace', href: '#workspace' },
          { id: 'projects', label: 'Projects', href: '#projects' },
          { id: 'design-system', label: 'Design system', href: '#design-system' },
          { id: 'components', label: 'Components' },
        ]}
      />
    </section>
  );
}
