import { useState } from 'react';
import type { ReactNode } from 'react';
import { Stepper } from './Stepper';
import type { StepperStep } from './Stepper';

export interface WizardStep extends StepperStep {
  content: ReactNode;
  validate?: () => boolean | Promise<boolean>;
}

interface WizardProps {
  steps: readonly WizardStep[];
  ariaLabel?: string;
  orientation?: 'horizontal' | 'vertical';
  currentStepId?: string;
  defaultCurrentStepId?: string;
  nextLabel?: string;
  completeLabel?: string;
  onStepChange?: (id: string) => void;
  onComplete?: () => void | Promise<void>;
}

export function Wizard({
  steps,
  ariaLabel = 'Setup progress',
  orientation = 'horizontal',
  currentStepId,
  defaultCurrentStepId,
  nextLabel = 'Continue',
  completeLabel = 'Complete',
  onStepChange,
  onComplete,
}: WizardProps) {
  const firstId = defaultCurrentStepId ?? steps[0]?.id ?? '';
  const [internalCurrentId, setInternalCurrentId] = useState(firstId);
  const [completedIds, setCompletedIds] = useState<readonly string[]>([]);
  const [pending, setPending] = useState(false);
  const activeId = currentStepId ?? internalCurrentId;
  const currentIndex = Math.max(0, steps.findIndex((step) => step.id === activeId));
  const currentStep = steps[currentIndex];
  const lastStep = currentIndex === steps.length - 1;

  function moveTo(id: string) {
    if (currentStepId === undefined) {
      setInternalCurrentId(id);
    }
    onStepChange?.(id);
  }

  async function advance() {
    if (!currentStep) return;
    setPending(true);

    try {
      const valid = currentStep.validate ? await currentStep.validate() : true;
      if (!valid) return;

      setCompletedIds((current) => current.includes(currentStep.id) ? current : [...current, currentStep.id]);

      if (lastStep) {
        await onComplete?.();
      } else {
        moveTo(steps[currentIndex + 1].id);
      }
    } finally {
      setPending(false);
    }
  }

  function back() {
    if (currentIndex > 0) {
      moveTo(steps[currentIndex - 1].id);
    }
  }

  if (!currentStep) return null;

  return (
    <div className={`wizard wizard-${orientation}`}>
      <Stepper
        steps={steps}
        currentStepId={currentStep.id}
        completedIds={completedIds}
        ariaLabel={ariaLabel}
        orientation={orientation}
        onStepSelect={(id) => {
          if (completedIds.includes(id)) moveTo(id);
        }}
      />
      <section className="wizard-panel" aria-labelledby={`wizard-title-${currentStep.id}`}>
        <header className="wizard-header">
          <span>Step {currentIndex + 1} of {steps.length}</span>
          <h2 id={`wizard-title-${currentStep.id}`}>{currentStep.label}</h2>
        </header>
        <div className="wizard-content">{currentStep.content}</div>
        <footer className="button-wizard-group wizard-actions">
          <button className="button button-wizard button-wizard-previous" type="button" disabled={currentIndex === 0 || pending} onClick={back}>
            Back
          </button>
          <button className="button button-wizard button-wizard-next" type="button" disabled={pending} onClick={advance}>
            {pending ? 'Working…' : lastStep ? completeLabel : nextLabel}
          </button>
        </footer>
      </section>
    </div>
  );
}
