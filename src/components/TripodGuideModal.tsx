import React, { useRef } from 'react';
import { X, Compass } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface TripodGuideModalProps {
  onClose: () => void;
}

export const TripodGuideModal: React.FC<TripodGuideModalProps> = ({ onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(true, modalRef, onClose);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'var(--bg-scrim)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Camera and tripod placement guide"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline-strong)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '540px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-float)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={16} strokeWidth={1.5} color="var(--accent)" />
            <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Camera and tripod guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tripod guide"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-raised)',
              border: '1px solid var(--hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--hairline)',
            borderRadius: '12px',
            padding: '16px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>
              1. Camera height
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              For full-body shots, mount your phone around waist height (roughly 1 meter) and tilt it back 5 degrees to keep proportions balanced. For headshots, mount at eye level.
            </p>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--hairline)',
            borderRadius: '12px',
            padding: '16px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>
              2. Stepping distance
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Stand 2.5 to 3.5 meters back for standing full-body poses and check that the live HUD reads Optimal with your shoes inside the lower frame.
            </p>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--hairline)',
            borderRadius: '12px',
            padding: '16px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>
              3. Improvised supports
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Without a tripod, lean the phone against a backpack or mug on a ledge and enable auto-capture on lock in Settings so the shutter triggers once your pose settles.
            </p>
          </div>
        </div>

        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--hairline)', display: 'flex', justifyContent: 'flex-end', backgroundColor: 'var(--bg-deep)' }}>
          <button type="button" onClick={onClose} className="btn-primary">
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
