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

  const bgColor =
    toast.type === 'success'
      ? 'rgba(16, 185, 129, 0.95)'
      : toast.type === 'error'
      ? 'rgba(239, 68, 68, 0.95)'
      : 'rgba(30, 41, 59, 0.95)';

  const icon =
    toast.type === 'success' ? (
      <CheckCircle2 size={18} style={{ color: '#fff', flexShrink: 0 }} />
    ) : toast.type === 'error' ? (
      <AlertCircle size={18} style={{ color: '#fff', flexShrink: 0 }} />
    ) : (
      <Info size={18} style={{ color: '#38bdf8', flexShrink: 0 }} />
    );

  return (
    <div
      style={{
        pointerEvents: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: bgColor,
        color: '#fff',
        padding: '10px 14px',
        borderRadius: '10px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(8px)',
        fontSize: '0.875rem',
        fontWeight: 500,
        animation: 'slideUpFade 0.25s ease-out',
      }}
    >
      {icon}
      <span style={{ flex: 1 }}>{toast.text}</span>
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'rgba(255, 255, 255, 0.8)',
          cursor: 'pointer',
          padding: '2px',
          display: 'flex',
        }}
      >
        <X size={15} />
      </button>
    </div>
  );
};

