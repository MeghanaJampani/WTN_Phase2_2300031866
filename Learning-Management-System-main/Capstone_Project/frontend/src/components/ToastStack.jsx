import { useToast } from '../context/useToast';
import { IconCheckCircle, IconX } from './Icons';

export function ToastStack() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="lms-toast-stack no-print" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`lms-toast ${toast.type}`}>
          <IconCheckCircle size={18} className="mt-1 flex-shrink-0" />
          <div className="flex-grow-1">{toast.message}</div>
          <button
            type="button"
            className="btn btn-link text-white-50 p-0 border-0 lh-1"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <IconX size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
