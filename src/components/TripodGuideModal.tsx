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
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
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
        aria-label="Tripod and Camera Placement Assistant"
        style={{
          backgroundColor: '#0f1423',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '560px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} color="#38bdf8" />
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
              Camera & Tripod Placement Assistant
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Rule 1: Height Rule */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#38bdf8', marginBottom: '6px' }}>
              1. The Golden Height Rule
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              • <strong>Full-Body Photos:</strong> Place phone at <em>hip-to-navel height</em> (approx. 1 meter high) and tilt the top of the phone back 5°. This naturally elongates legs and balances head-to-toe proportions.
              <br />
              • <strong>Portrait & Headshots:</strong> Mount at exact <em>eye level</em> for genuine, relatable gaze.
            </p>
          </div>

          {/* Rule 2: Distance Meter */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#10b981', marginBottom: '6px' }}>
              2. Stepping Distance Calibration
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              • Stand <strong>2.5 to 3.5 meters</strong> back from your phone for standing poses.
              <br />
              • Check that the PoseMate HUD indicates <em>"Optimal Distance"</em> and your feet aren't clipped by the lower border.
            </p>
          </div>

          {/* Rule 3: No Tripod? Props you can use */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f59e0b', marginBottom: '6px' }}>
              3. No Tripod? Improvised Staging
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              • Prop your phone against a water bottle, backpack, or coffee mug on a bench or wall.
              <br />
              • Turn on <strong>Pose-Locked Auto Capture</strong>: Once you step into position and match the pose, PoseMate automatically counts down and takes the shot hands-free!
            </p>
          </div>
        </div>

        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} className="btn-primary" style={{ padding: '8px 20px', fontSize: '13px' }}>
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};
