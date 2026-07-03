import { Meter } from './Meter';
import { ProgressBar } from './ProgressBar';

export function ProgressDemo() {
  return (
    <section className="component-demo" aria-labelledby="progress-demo-title">
      <h2 id="progress-demo-title">Progress / meter</h2>
      <div className="progress-demo-grid">
        <div className="layout-stack">
          <ProgressBar label="Uploading assets" value={68} />
          <ProgressBar label="Preparing preview" tone="warning" />
          <Meter label="Storage used" value={72} max={100} formatValue={(value) => `${value} GB`} />
        </div>
        <div className="progress-circle-demo">
          <ProgressBar label="Profile completion" value={84} variant="circular" size="large" tone="success" />
          <ProgressBar label="Loading report" variant="circular" />
        </div>
      </div>
    </section>
  );
}
