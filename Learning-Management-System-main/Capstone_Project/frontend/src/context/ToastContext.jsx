import { useState, useCallback, useMemo } from 'react';
import { ToastContext } from './toastContextObject';

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type = 'info', duration = 3800) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, duration);
      }
    },
    []
  );

  const value = useMemo(
    () => ({
      toasts,
      removeToast,
      pushToast,
      success: (msg) => pushToast(msg, 'success'),
      error: (msg) => pushToast(msg, 'error', 4800),
      info: (msg) => pushToast(msg, 'info'),
      warning: (msg) => pushToast(msg, 'warning'),
    }),
    [toasts, removeToast, pushToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}
