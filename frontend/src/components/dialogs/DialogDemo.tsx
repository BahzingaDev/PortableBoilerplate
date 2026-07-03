import { useState } from 'react';
import { useToast } from '../feedback/ToastProvider';
import { ConfirmDialog } from './ConfirmDialog';
import { Modal } from './Modal';

export function DialogDemo() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <section className="component-demo" aria-labelledby="dialog-demo-title">
      <h2 id="dialog-demo-title">Dialogs</h2>
      <div className="component-demo-actions">
        <button className="button button-call-to-action-outline" type="button" onClick={() => setModalOpen(true)}>
          Open modal
        </button>
        <button className="button button-user-action-danger" type="button" onClick={() => setConfirmOpen(true)}>
          Confirm deletion
        </button>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Example modal"
        ariaDescription="A focus-trapped dialog with optional header, body, and footer content."
        footer={(
          <button className="button button-call-to-action" type="button" onClick={() => setModalOpen(false)}>
            Done
          </button>
        )}
      >
        <p>Modal content can contain forms, settings, media, or any other React content.</p>
        <label className="field">
          <span className="field-label">Example field</span>
          <input className="field-control" placeholder="Focusable content" />
        </label>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          showToast({
            title: 'Item deleted',
            message: 'The confirmation action completed successfully.',
            variant: 'success',
            duration: 4000,
          });
        }}
        title="Delete this item?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        destructive
      />
    </section>
  );
}
