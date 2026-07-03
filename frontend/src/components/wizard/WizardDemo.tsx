import { useToast } from '../feedback/ToastProvider';
import { Wizard } from './Wizard';
import type { WizardStep } from './Wizard';

const steps: readonly WizardStep[] = [
  {
    id: 'details',
    label: 'Details',
    description: 'Basic information',
    content: <p>Collect the core information required to begin the workflow.</p>,
  },
  {
    id: 'preferences',
    label: 'Preferences',
    description: 'Choose defaults',
    optional: true,
    content: <p>Optional steps can still participate in navigation and completion state.</p>,
  },
  {
    id: 'review',
    label: 'Review',
    description: 'Confirm choices',
    content: <p>Review the collected information before completing the process.</p>,
  },
];

export function WizardDemo() {
  const { showToast } = useToast();

  return (
    <section className="component-demo" aria-labelledby="wizard-demo-title">
      <h2 id="wizard-demo-title">Stepper / wizard</h2>
      <Wizard
        steps={steps}
        onComplete={() => {
          showToast({ title: 'Wizard complete', message: 'All steps were completed.', variant: 'success' });
        }}
      />
    </section>
  );
}
