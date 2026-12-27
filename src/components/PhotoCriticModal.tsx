import React, { useRef, useState } from 'react';
import {
  X,
  Download,
  RotateCcw,
  CheckCircle,
  Lightbulb,
  Bookmark,
  SplitSquareVertical,
  Image as ImageIcon,
} from 'lucide-react';
import { CapturedPhoto, PoseItem } from '../types';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface PhotoCriticModalProps {
  photo: CapturedPhoto | null;
  pose: PoseItem;
  onClose: () => void;
  onRetake: () => void;
  onSaveToGallery: (photo: CapturedPhoto) => void;
}

export const PhotoCriticModal: React.FC<PhotoCriticModalProps> = ({
  photo,
  pose,
  onClose,
  onRetake,
  onSaveToGallery,
}) => {
  const [compareMode, setCompareMode] = useState<'single' | 'compare'>('single');
  const modalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(!!photo, modalRef, onClose);

  if (!photo) return null;

  const critic = photo.criticResult;

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = photo.dataUrl;
    a.download = `PoseMate_${pose.id}_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'var(--positive)';
    if (score >= 70) return 'var(--accent)';
    return 'var(--negative)';
  };

  const overallScore = critic?.overallScore ?? 85;
  const scoreColor = getScoreColor(overallScore);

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
        aria-label="Photo Critic review"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline-strong)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '840px',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-float)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Photo Critic
            </h2>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {pose.name}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review"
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

        {/* Modal Body */}
        <div
          className="pm-modal-split"
          style={{
            padding: '20px',
            overflowY: 'auto',
          }}
        >
          {/* Left Column: Photo Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '8px',
              padding: '4px',
              border: '1px solid var(--hairline)',
              gap: '4px',
            }}>
              <button
                type="button"
                onClick={() => setCompareMode('single')}
                style={{
                  flex: 1,
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 500,
                  backgroundColor: compareMode === 'single' ? 'var(--bg-raised)' : 'transparent',
                  color: compareMode === 'single' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <ImageIcon size={14} strokeWidth={1.5} />
                <span>Your take</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('compare')}
                style={{
                  flex: 1,
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 500,
                  backgroundColor: compareMode === 'compare' ? 'var(--bg-raised)' : 'transparent',
                  color: compareMode === 'compare' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <SplitSquareVertical size={14} strokeWidth={1.5} />
                <span>Side-by-side</span>
              </button>
            </div>

            {compareMode === 'single' ? (
              <div
                className="vf-brackets"
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  backgroundColor: 'var(--bg-deep)',
                  border: '1px solid var(--hairline)',
                  position: 'relative',
                }}
              >
                <img
                  src={photo.dataUrl}
                  alt="Captured pose"
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '420px', objectFit: 'contain' }}
                />
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
              }}>
                <div style={{
                  backgroundColor: 'var(--bg-deep)',
                  border: '1px solid var(--hairline)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: 'var(--bg-hud)',
                    border: '1px solid var(--hairline)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    zIndex: 2,
                  }}>
                    Your photo
                  </div>
                  <img
                    src={photo.dataUrl}
                    alt="Your captured pose"
                    style={{ width: '100%', height: '224px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{
                  backgroundColor: 'var(--bg-deep)',
                  border: '1px solid var(--hairline)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: 'var(--bg-hud)',
                    border: '1px solid var(--hairline)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                    zIndex: 2,
                  }}>
                    Reference
                  </div>
                  <img
                    src={pose.referenceImage}
                    alt={pose.name}
                    style={{ width: '100%', height: '224px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={handleDownload}
                className="btn-secondary"
                style={{ flex: 1, height: '36px', fontSize: '13px' }}
              >
                <Download size={14} strokeWidth={1.5} />
                <span>Download</span>
              </button>
              <button
                type="button"
                onClick={() => onSaveToGallery(photo)}
                className="btn-secondary"
                style={{ flex: 1, height: '36px', fontSize: '13px' }}
              >
                <Bookmark size={14} strokeWidth={1.5} />
                <span>Save to gallery</span>
              </button>
            </div>
          </div>

          {/* Right Column: Analysis */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Overall Score */}
            <div style={{
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '12px',
              border: '1px solid var(--hairline)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}>
              <div style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                border: `2px solid ${scoreColor}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--bg-card)',
                flexShrink: 0,
              }}>
                <span className="mono-num" style={{ fontSize: '22px', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1 }}>
                  {overallScore}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  / 100
                </span>
              </div>

              <div>
                <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {overallScore >= 85 ? 'Strong frame' : 'Solid take'}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {critic?.summary}
                </p>
              </div>
            </div>

            {/* Metric Bars */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '12px',
              padding: '16px',
              border: '1px solid var(--hairline)',
            }}>
              {[
                { label: 'Pose alignment', value: critic?.poseAccuracy ?? 80, color: 'var(--accent)' },
                { label: 'Framing & composition', value: critic?.compositionScore ?? 85, color: 'var(--positive)' },
                { label: 'Lighting balance', value: critic?.lightingScore ?? 82, color: 'var(--text-primary)' },
              ].map((metric) => (
                <div key={metric.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{metric.label}</span>
                    <span className="mono-num" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                      {metric.value}%
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '4px', borderRadius: '4px', backgroundColor: 'var(--bg-raised)', overflow: 'hidden' }}>
                    <div style={{ width: `${metric.value}%`, height: '100%', backgroundColor: metric.color, borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths */}
            {critic?.strengths && critic.strengths.length > 0 && (
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--positive)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={14} strokeWidth={1.5} />
                  <span>What worked</span>
                </h4>
                <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {critic.strengths.map((str, idx) => (
                    <li key={idx}>{str}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Next Shot Tips */}
            {critic?.nextShotTips && critic.nextShotTips.length > 0 && (
              <div style={{
                backgroundColor: 'var(--accent-subtle)',
                border: '1px solid var(--accent-border)',
                borderRadius: '12px',
                padding: '12px 16px',
              }}>
                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Lightbulb size={14} strokeWidth={1.5} />
                  <span>For the next take</span>
                </h4>
                <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {critic.nextShotTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--hairline)',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          backgroundColor: 'var(--bg-deep)',
        }}>
          <button
            type="button"
            onClick={() => {
              onRetake();
              onClose();
            }}
            className="btn-primary"
          >
            <RotateCcw size={16} strokeWidth={1.5} />
            <span>Retake shot</span>
          </button>
        </div>
      </div>
    </div>
  );
};
