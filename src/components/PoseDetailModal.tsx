import React, { useRef } from 'react';
import {
  X,
  Camera,
  Compass,
  CheckCircle,
  ShieldAlert,
  Sparkles,
  Smartphone,
  Eye,
  Smile,
  Hand,
  Footprints,
} from 'lucide-react';
import { PoseItem } from '../types';
import { PoseVisualizer } from './PoseVisualizer';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface PoseDetailModalProps {
  pose: PoseItem | null;
  onClose: () => void;
  onSelectPose: (pose: PoseItem) => void;
  onOpenTripodGuide?: () => void;
}

export const PoseDetailModal: React.FC<PoseDetailModalProps> = ({
  pose,
  onClose,
  onSelectPose,
  onOpenTripodGuide,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(!!pose, modalRef, onClose);

  if (!pose) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.82)',
        backdropFilter: 'blur(12px)',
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
        aria-label={`Pose Details: ${pose.name}`}
        style={{
          backgroundColor: '#0c101d',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '740px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontWeight: 700,
                  color: 'var(--accent-blue)',
                }}
              >
                {pose.category} • {pose.difficulty}
              </span>
              {pose.shotType && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    color: '#93c5fd',
                  }}
                >
                  {pose.shotType}
                </span>
              )}
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
              {pose.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          style={{
            padding: '20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Top Hero: Realistic Human Photography Reference Showcase */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(240px, 300px) 1fr',
              gap: '18px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {/* Realistic Photo Frame */}
            <div
              style={{
                height: '280px',
                borderRadius: '10px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              }}
            >
              <PoseVisualizer
                pose={pose}
                imageUrl={pose.referenceImage}
                accentColor={pose.accentColor || '#38bdf8'}
                badgeText={pose.shotType || 'Realistic Model Reference'}
              />
            </div>

            {/* Description & Vibe */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div
                style={{
                  fontSize: '14px',
                  color: '#38bdf8',
                  fontWeight: 700,
                  marginBottom: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Sparkles size={16} />
                <span>"{pose.vibe}"</span>
              </div>
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.55',
                  marginBottom: '14px',
                }}
              >
                {pose.description}
              </p>

              {/* Environment Match Reason */}
              {pose.environmentMatchReason && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#34d399',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '2px',
                    }}
                  >
                    Why this matches your environment:
                  </span>
                  <p style={{ fontSize: '13px', color: '#d1fae5', margin: 0 }}>
                    {pose.environmentMatchReason}
                  </p>
                </div>
              )}

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {pose.styles.map((st) => (
                  <span
                    key={st}
                    style={{
                      fontSize: '11px',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    #{st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Head & Facial Expression */}
          <div>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#f8fafc',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Eye size={16} color="#38bdf8" />
              Facial Expression & Head Direction
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '10px',
              }}
            >
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Eye size={13} color="#93c5fd" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                    Head Direction & Gaze
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.headDirection || pose.bodyArrangement.head}
                </p>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Smile size={13} color="#93c5fd" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                    Facial Expression
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.facialExpression || 'Natural, confident, and relaxed jaw with soft eyes.'}
                </p>
              </div>
            </div>
          </div>

          {/* Section: Step-by-Step Hands & Legs Positioning */}
          <div>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#f8fafc',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle size={16} color="#10b981" />
              Body, Hands & Legs Positioning
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '10px',
              }}
            >
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Hand size={13} color="#93c5fd" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                    Hands & Arms
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.handPosition || pose.bodyArrangement.armsAndHands}
                </p>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Footprints size={13} color="#93c5fd" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                    Legs & Feet
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.legPosition || pose.bodyArrangement.legsAndFeet}
                </p>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                  Shoulders & Torso
                </span>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {pose.bodyArrangement.shoulders}
                </p>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase' }}>
                  Weight Distribution
                </span>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {pose.bodyArrangement.weightDistribution}
                </p>
              </div>
            </div>
          </div>

          {/* Section: Camera Angle, Distance & Framing Advice */}
          <div>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#f8fafc',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Smartphone size={16} color="#3b82f6" />
              Camera Distance & Framing Instructions
            </h3>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                padding: '14px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '12px',
                fontSize: '13px',
              }}
            >
              <div>
                <strong style={{ color: '#ffffff', display: 'block', marginBottom: '2px' }}>
                  Camera Angle:
                </strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {pose.cameraAngle || pose.cameraAdvice.angle}
                </span>
              </div>
              <div>
                <strong style={{ color: '#ffffff', display: 'block', marginBottom: '2px' }}>
                  Shooting Distance:
                </strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {pose.cameraDistance || pose.cameraAdvice.distance}
                </span>
              </div>
              <div>
                <strong style={{ color: '#ffffff', display: 'block', marginBottom: '2px' }}>
                  Tripod Setup:
                </strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {pose.cameraAdvice.tripodSetup}
                </span>
              </div>
              <div>
                <strong style={{ color: '#ffffff', display: 'block', marginBottom: '2px' }}>
                  Framing & Composition:
                </strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {pose.cameraAdvice.framing}
                </span>
              </div>
            </div>
          </div>

          {/* Section: Photography Tips */}
          {pose.photographyTips && pose.photographyTips.length > 0 && (
            <div>
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#38bdf8',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Sparkles size={16} color="#38bdf8" />
                Pro Photography Tips
              </h3>
              <ul
                style={{
                  paddingLeft: '20px',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                {pose.photographyTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Section: Common Mistakes & Traps */}
          <div>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#f87171',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <ShieldAlert size={16} color="#ef4444" />
              Common Mistakes to Avoid
            </h3>
            <ul
              style={{
                paddingLeft: '20px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {pose.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            gap: '12px',
            backgroundColor: 'rgba(9, 12, 19, 0.95)',
          }}
        >
          {onOpenTripodGuide && (
            <button
              onClick={onOpenTripodGuide}
              className="btn-secondary"
              style={{ padding: '12px 16px' }}
            >
              <Compass size={16} />
              <span>Tripod Guide</span>
            </button>
          )}

          <button
            onClick={() => {
              onSelectPose(pose);
              onClose();
            }}
            className="btn-primary"
            style={{ flex: 1, padding: '12px' }}
          >
            <Camera size={18} />
            <span>Launch Live Pose Coach with this Pose</span>
          </button>
        </div>
      </div>
    </div>
  );
};
