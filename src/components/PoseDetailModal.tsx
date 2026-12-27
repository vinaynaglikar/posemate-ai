import React, { useRef } from 'react';
import {
  X,
  Camera,
  Compass,
  CheckCircle,
  ShieldAlert,
  Smartphone,
  Eye,
  Smile,
  Hand,
  Footprints,
  Lightbulb,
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
        aria-label={`Pose details: ${pose.name}`}
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline-strong)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '760px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-float)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <span>{pose.category}</span>
              <span>·</span>
              <span>{pose.difficulty}</span>
              {pose.shotType && (
                <>
                  <span>·</span>
                  <span style={{ color: 'var(--accent)' }}>{pose.shotType}</span>
                </>
              )}
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--text-primary)', marginTop: '4px' }}>
              {pose.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pose details"
            style={{
              width: '36px',
              height: '36px',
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

        {/* Scrollable Content */}
        <div
          style={{
            padding: '20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {/* Top Hero */}
          <div
            className="pm-detail-hero"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '12px',
              padding: '12px',
              border: '1px solid var(--hairline)',
            }}
          >
            <div
              style={{
                height: '280px',
                borderRadius: '8px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <PoseVisualizer
                pose={pose}
                imageUrl={pose.referenceImage}
                accentColor={pose.accentColor}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4px' }}>
              <div style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 500, marginBottom: '8px' }}>
                {pose.vibe}
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '16px' }}>
                {pose.description}
              </p>

              {pose.environmentMatchReason && (
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--positive-subtle)',
                    border: '1px solid var(--positive-border)',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--positive)', marginBottom: '2px' }}>
                    Why this fits your scene
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-primary)', margin: 0 }}>
                    {pose.environmentMatchReason}
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {pose.styles.map((st) => (
                  <span
                    key={st}
                    className="mono-num"
                    style={{
                      fontSize: '12px',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--hairline)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Head & Expression */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Eye size={16} strokeWidth={1.5} color="var(--text-muted)" />
              <span>Head and expression</span>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Eye size={14} strokeWidth={1.5} color="var(--accent)" />
                  <span>Head direction & gaze</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.headDirection || pose.bodyArrangement.head}
                </p>
              </div>

              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Smile size={14} strokeWidth={1.5} color="var(--accent)" />
                  <span>Facial expression</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.facialExpression || 'Natural, relaxed jaw with soft eyes.'}
                </p>
              </div>
            </div>
          </div>

          {/* Body, Hands & Legs */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} strokeWidth={1.5} color="var(--text-muted)" />
              <span>Body, hands, and stance</span>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Hand size={14} strokeWidth={1.5} color="var(--accent)" />
                  <span>Hands & arms</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.handPosition || pose.bodyArrangement.armsAndHands}
                </p>
              </div>

              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Footprints size={14} strokeWidth={1.5} color="var(--accent)" />
                  <span>Legs & feet</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.legPosition || pose.bodyArrangement.legsAndFeet}
                </p>
              </div>

              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Shoulders & torso
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.bodyArrangement.shoulders}
                </p>
              </div>

              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--hairline)' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Weight distribution
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {pose.bodyArrangement.weightDistribution}
                </p>
              </div>
            </div>
          </div>

          {/* Camera Framing */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Smartphone size={16} strokeWidth={1.5} color="var(--text-muted)" />
              <span>Camera distance and framing</span>
            </h3>
            <div
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '12px',
                border: '1px solid var(--hairline)',
                padding: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '12px',
                fontSize: '13px',
              }}
            >
              <div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '2px' }}>Camera angle</div>
                <span style={{ color: 'var(--text-secondary)' }}>{pose.cameraAngle || pose.cameraAdvice.angle}</span>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '2px' }}>Shooting distance</div>
                <span style={{ color: 'var(--text-secondary)' }}>{pose.cameraDistance || pose.cameraAdvice.distance}</span>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '2px' }}>Tripod setup</div>
                <span style={{ color: 'var(--text-secondary)' }}>{pose.cameraAdvice.tripodSetup}</span>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '2px' }}>Framing</div>
                <span style={{ color: 'var(--text-secondary)' }}>{pose.cameraAdvice.framing}</span>
              </div>
            </div>
          </div>

          {/* Photography Tips */}
          {pose.photographyTips && pose.photographyTips.length > 0 && (
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lightbulb size={16} strokeWidth={1.5} color="var(--accent)" />
                <span>Photography notes</span>
              </h3>
              <ul style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {pose.photographyTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Common Mistakes */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={16} strokeWidth={1.5} color="var(--negative)" />
              <span>Common mistakes to avoid</span>
            </h3>
            <ul style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {pose.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer CTA */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--hairline)',
            display: 'flex',
            gap: '12px',
            backgroundColor: 'var(--bg-deep)',
          }}
        >
          {onOpenTripodGuide && (
            <button type="button" onClick={onOpenTripodGuide} className="btn-secondary">
              <Compass size={16} strokeWidth={1.5} />
              <span>Tripod guide</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onSelectPose(pose);
              onClose();
            }}
            className="btn-primary"
            style={{ flex: 1 }}
          >
            <Camera size={16} strokeWidth={1.5} />
            <span>Open in live coach</span>
          </button>
        </div>
      </div>
    </div>
  );
};
