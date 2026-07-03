import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { CSSProperties, ReactNode } from 'react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  title: string;
  message?: ReactNode;
  variant?: ToastVariant;
  duration?: number | null;
  icon?: ReactNode;
}

interface ToastRecord extends ToastOptions {
  id: string;
  variant: ToastVariant;
  duration: number | null;
  status: 'visible' | 'closing';
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);
let toastSequence = 0;

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider.');
  }

  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const closingTimers = useRef(new Map<string, number>());

  const dismissToast = useCallback((id: string) => {
    if (closingTimers.current.has(id)) {
      return;
    }

    setToasts((current) =>
      current.map((toast) =>
        toast.id === id ? { ...toast, status: 'closing' } : toast,
      ),
    );

    const timer = window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
      closingTimers.current.delete(id);
    }, 240);

    closingTimers.current.set(id, timer);
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    toastSequence += 1;
    const id = `toast-${toastSequence}`;
    const duration = options.duration === null
      ? null
      : Math.max(options.duration ?? 5000, 1000);

    setToasts((current) => [
      ...current,
      {
        ...options,
        id,
        duration,
        variant: options.variant ?? 'info',
        status: 'visible',
      },
    ]);

    return id;
  }, []);

  useEffect(() => () => {
    closingTimers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div className="toast-viewport" aria-live="polite" aria-relevant="additions">
        {toasts.map((toast) => (
          <ToastNotification key={toast.id} toast={toast} dismiss={dismissToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

interface ToastNotificationProps {
  toast: ToastRecord;
  dismiss: (id: string) => void;
}

function ToastNotification({ toast, dismiss }: ToastNotificationProps) {
  useEffect(() => {
    if (toast.duration === null || toast.status === 'closing') {
      return undefined;
    }

    const timer = window.setTimeout(() => dismiss(toast.id), toast.duration);
    return () => window.clearTimeout(timer);
  }, [dismiss, toast.duration, toast.id, toast.status]);

  const style = toast.duration === null
    ? undefined
    : ({ '--toast-duration': `${toast.duration}ms` } as CSSProperties);

  return (
    <article
      className={`toast-notification toast-${toast.variant} ${toast.status === 'closing' ? 'is-closing' : ''}`}
      role={toast.variant === 'danger' ? 'alert' : 'status'}
      style={style}
    >
      <span className="toast-icon" aria-hidden="true">
        {toast.icon ?? <ToastStatusIcon variant={toast.variant} />}
      </span>
      <div className="toast-content">
        <h2 className="toast-title">{toast.title}</h2>
        {toast.message && <div className="toast-message">{toast.message}</div>}
      </div>
      <button
        className="toast-close"
        type="button"
        aria-label={`Close ${toast.title} notification`}
        onClick={() => dismiss(toast.id)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      {toast.duration !== null && <span className="toast-countdown-outline" aria-hidden="true" />}
    </article>
  );
}

function ToastStatusIcon({ variant }: { variant: ToastVariant }) {
  const symbol = variant === 'success'
    ? '✓'
    : variant === 'warning'
      ? '!'
      : variant === 'danger'
        ? '×'
        : 'i';

  return <span>{symbol}</span>;
}
