import type { ReactNode } from 'react';

export interface StepperStep {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  optional?: boolean;
  disabled?: boolean;
}

interface StepperProps {
  steps: readonly StepperStep[];
  currentStepId: string;
  completedIds?: readonly string[];
  ariaLabel?: string;
  orientation?: 'horizontal' | 'vertical';
  onStepSelect?: (id: string) => void;
}

export function Stepper({
  steps,
  currentStepId,
  completedIds = [],
  ariaLabel = 'Progress',
  orientation = 'horizontal',
  onStepSelect,
}: StepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStepId);

  return (
    <nav className={`stepper stepper-${orientation}`} aria-label={ariaLabel}>
      <ol className="stepper-list">
        {steps.map((step, index) => {
          const current = step.id === currentStepId;
          const complete = completedIds.includes(step.id) || index < currentIndex;
          const selectable = Boolean(onStepSelect && !step.disabled && (complete || current));
          const content = (
            <>
              <span className="stepper-marker" aria-hidden="true">
                {complete ? '✓' : step.icon ?? index + 1}
              </span>
              <span className="stepper-copy">
                <span className="stepper-label">{step.label}</span>
                {step.description && <span className="stepper-description">{step.description}</span>}
                {step.optional && <span className="stepper-optional">Optional</span>}
              </span>
            </>
          );

          return (
            <li
              className={`stepper-item ${current ? 'is-current' : ''} ${complete ? 'is-complete' : ''}`}
              key={step.id}
              aria-current={current ? 'step' : undefined}
            >
              {selectable ? (
                <button className="stepper-control" type="button" onClick={() => onStepSelect?.(step.id)}>
                  {content}
                </button>
              ) : (
                <div className="stepper-control" aria-disabled={step.disabled || undefined}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
