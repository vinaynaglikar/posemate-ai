import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
  duration?: number;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Notifications"
      style={{
        position: 'fixed',
        bottom: '84px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxWidth: '90vw',
        width: '380px',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration || 3200);

    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  const borderColor =
    toast.type === 'success'
      ? 'var(--positive-border)'
      : toast.type === 'error'
      ? 'var(--negative-border)'
      : 'var(--hairline-strong)';

  const icon =
    toast.type === 'success' ? (
      <CheckCircle2 size={16} strokeWidth={1.5} color="var(--positive)" style={{ flexShrink: 0 }} />
    ) : toast.type === 'error' ? (
      <AlertCircle size={16} strokeWidth={1.5} color="var(--negative)" style={{ flexShrink: 0 }} />
    ) : (
      <Info size={16} strokeWidth={1.5} color="var(--accent)" style={{ flexShrink: 0 }} />
    );

  return (
    <div
      style={{
        pointerEvents: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: 'var(--bg-card)',
        border: `1px solid ${borderColor}`,
        color: 'var(--text-primary)',
        padding: '10px 14px',
        borderRadius: '8px',
        boxShadow: 'var(--shadow-float)',
        fontSize: '13px',
        fontWeight: 500,
      }}
    >
      {icon}
      <span style={{ flex: 1 }}>{toast.text}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        style={{
          color: 'var(--text-muted)',
          padding: '2px',
          display: 'flex',
        }}
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
};
