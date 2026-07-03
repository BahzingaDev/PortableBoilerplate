import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';

export function StatesDemo() {
  return (
    <section className="component-demo" aria-labelledby="states-demo-title">
      <h2 id="states-demo-title">Loading / error / empty states</h2>
      <div className="state-demo-grid">
        <LoadingState label="Loading projects" description="Fetching the latest records…" />
        <ErrorState message="The project list could not be loaded." onRetry={() => undefined} />
        <EmptyState message="Create your first project to see it here." action={<button className="button button-call-to-action button-small" type="button">Create project</button>} />
      </div>
    </section>
  );
}
