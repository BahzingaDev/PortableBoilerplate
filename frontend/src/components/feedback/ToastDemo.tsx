import { useToast } from './ToastProvider';

export function ToastDemo() {
  const { showToast } = useToast();

  return (
    <section className="mt-4" aria-labelledby="toast-demo-title">
      <h2 className="h4" id="toast-demo-title">Toast notifications</h2>
      <div className="d-flex flex-wrap gap-2">
        <button
          className="btn btn-success"
          type="button"
          onClick={() => showToast({
            title: 'Changes saved',
            message: 'Your settings were updated successfully.',
            variant: 'success',
            duration: 4000,
          })}
        >
          Show 4s toast
        </button>
        <button
          className="btn btn-warning"
          type="button"
          onClick={() => showToast({
            title: 'Review required',
            message: 'One item still needs your attention.',
            variant: 'warning',
            duration: 7000,
          })}
        >
          Show 7s toast
        </button>
        <button
          className="btn btn-outline-info"
          type="button"
          onClick={() => showToast({
            title: 'Persistent update',
            message: 'This notification remains until manually closed.',
            variant: 'info',
            duration: null,
          })}
        >
          Show persistent toast
        </button>
      </div>
    </section>
  );
}
