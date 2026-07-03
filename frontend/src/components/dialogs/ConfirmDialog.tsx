import { useState } from 'react';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false);

  async function confirm() {
    setPending(true);

    try {
      await onConfirm();
      onClose();
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={pending ? () => undefined : onClose}
      title={title}
      size="small"
      closeOnBackdrop={!pending}
      closeOnEscape={!pending}
      footer={(
        <>
          <button className="button button-user-action" type="button" disabled={pending} onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            className={`button ${destructive ? 'button-user-action-danger' : 'button-call-to-action'}`}
            type="button"
            disabled={pending}
            onClick={confirm}
          >
            {pending ? 'Working…' : confirmLabel}
          </button>
        </>
      )}
    >
      <p className="modal-confirm-message">{message}</p>
    </Modal>
  );
}
