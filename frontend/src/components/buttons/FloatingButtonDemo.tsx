import { useToast } from '../feedback/ToastProvider';
import { FloatingContentButton } from './FloatingContentButton';

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function FloatingButtonDemo() {
  const { showToast } = useToast();

  return (
    <FloatingContentButton
      label="Open quick actions"
      title="Quick actions"
      icon={<PlusIcon />}
    >
      {(close) => (
        <div className="floating-action-list">
          <p>Floating buttons can reveal any compact content or action group.</p>
          <button
            className="button button-user-action button-user-action-confirm button-full-width"
            type="button"
            onClick={() => {
              showToast({
                title: 'Quick action complete',
                message: 'The floating panel can connect to any application action.',
                variant: 'success',
                duration: 4000,
              });
              close();
            }}
          >
            Complete action
          </button>
          <button
            className="button button-user-action button-full-width"
            type="button"
            onClick={close}
          >
            Cancel
          </button>
        </div>
      )}
    </FloatingContentButton>
  );
}
