import React, { useRef, useState } from 'react';
import {
  X,
  Download,
  RotateCcw,
  Sparkles,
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
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#3b82f6';
    return '#f59e0b';
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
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
        aria-label="Photo Critic AI Review"
        style={{
          backgroundColor: '#0f1423',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '820px',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Sparkles size={16} color="#ffffff" />
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
                AI Photo Critic
              </h2>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                Pose analysis & composition review for "{pose.name}"
              </span>
            </div>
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

        {/* Modal Body */}
        <div style={{
          padding: '20px',
          overflowY: 'auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 1fr) 1.2fr',
          gap: '20px',
        }}>
          {/* Left Column: Photo Preview & Comparison */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* View Mode Toggle */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-sm)',
              padding: '3px',
              border: '1px solid var(--border-subtle)',
              gap: '4px',
            }}>
              <button
                type="button"
                onClick={() => setCompareMode('single')}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  backgroundColor: compareMode === 'single' ? '#3b82f6' : 'transparent',
                  color: compareMode === 'single' ? '#ffffff' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <ImageIcon size={13} />
                <span>Your Take</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('compare')}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  backgroundColor: compareMode === 'compare' ? '#8b5cf6' : 'transparent',
                  color: compareMode === 'compare' ? '#ffffff' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <SplitSquareVertical size={13} />
                <span>Side-by-Side</span>
              </button>
            </div>

            {compareMode === 'single' ? (
              <div style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                backgroundColor: '#05070b',
                border: '1px solid var(--border-subtle)',
                position: 'relative',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
              }}>
                <img
                  src={photo.dataUrl}
                  alt="Captured Pose"
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '420px', objectFit: 'contain' }}
                />

                {/* Watermark badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  backdropFilter: 'blur(6px)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}>
                  PoseMate AI
                </div>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
              }}>
                <div style={{
                  backgroundColor: '#05070b',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '6px',
                    left: '6px',
                    backgroundColor: 'rgba(59, 130, 246, 0.85)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '9px',
                    fontWeight: 700,
                    color: '#ffffff',
                    zIndex: 2,
                  }}>
                    Your Photo
                  </div>
                  <img
                    src={photo.dataUrl}
                    alt="Your Captured Pose"
                    style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{
                  backgroundColor: '#05070b',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '6px',
                    left: '6px',
                    backgroundColor: 'rgba(139, 92, 246, 0.85)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '9px',
                    fontWeight: 700,
                    color: '#ffffff',
                    zIndex: 2,
                  }}>
                    Target Reference
                  </div>
                  <img
                    src={pose.referenceImage}
                    alt={pose.name}
                    style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>
            )}

            {/* Quick photo action buttons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleDownload}
                className="btn-secondary"
                style={{ flex: 1, padding: '9px 12px', fontSize: '12px' }}
              >
                <Download size={14} />
                <span>Download</span>
              </button>
              <button
                onClick={() => onSaveToGallery(photo)}
                className="btn-secondary"
                style={{ flex: 1, padding: '9px 12px', fontSize: '12px' }}
              >
                <Bookmark size={14} />
                <span>Save to Gallery</span>
              </button>
            </div>
          </div>

          {/* Right Column: AI Analysis Report */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Overall Score Banner */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                border: `4px solid ${getScoreColor(critic?.overallScore || 85)}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                boxShadow: `0 0 20px ${getScoreColor(critic?.overallScore || 85)}40`,
                flexShrink: 0,
              }}>
                <span style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff' }}>
                  {critic?.overallScore ?? 85}
                </span>
                <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  SCORE
                </span>
              </div>

              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
                  {critic?.overallScore && critic.overallScore >= 85 ? 'Superb Shot!' : 'Promising Attempt!'}
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {critic?.summary}
                </p>
              </div>
            </div>

            {/* Metric Bars */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              border: '1px solid var(--border-subtle)',
            }}>
              {/* Pose Match */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Pose Match Accuracy</span>
                  <span style={{ fontWeight: 700, color: '#38bdf8' }}>{critic?.poseAccuracy ?? 80}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', borderRadius: '4px', backgroundColor: 'rgba(255, 255, 255, 0.1)', overflow: 'hidden' }}>
                  <div style={{ width: `${critic?.poseAccuracy ?? 80}%`, height: '100%', backgroundColor: '#38bdf8', borderRadius: '4px' }} />
                </div>
              </div>

              {/* Composition */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Framing & Composition</span>
                  <span style={{ fontWeight: 700, color: '#10b981' }}>{critic?.compositionScore ?? 85}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', borderRadius: '4px', backgroundColor: 'rgba(255, 255, 255, 0.1)', overflow: 'hidden' }}>
                  <div style={{ width: `${critic?.compositionScore ?? 85}%`, height: '100%', backgroundColor: '#10b981', borderRadius: '4px' }} />
                </div>
              </div>

              {/* Lighting */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Lighting Balance</span>
                  <span style={{ fontWeight: 700, color: '#f59e0b' }}>{critic?.lightingScore ?? 82}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', borderRadius: '4px', backgroundColor: 'rgba(255, 255, 255, 0.1)', overflow: 'hidden' }}>
                  <div style={{ width: `${critic?.lightingScore ?? 82}%`, height: '100%', backgroundColor: '#f59e0b', borderRadius: '4px' }} />
                </div>
              </div>
            </div>

            {/* Strengths List */}
            {critic?.strengths && critic.strengths.length > 0 && (
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#34d399', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={14} />
                  What You Did Well
                </h4>
                <ul style={{ paddingLeft: '18px', fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {critic.strengths.map((str, idx) => (
                    <li key={idx}>{str}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Next Shot Actionable Tips */}
            {critic?.nextShotTips && critic.nextShotTips.length > 0 && (
              <div style={{
                backgroundColor: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '12px',
              }}>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#fbbf24', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Lightbulb size={14} />
                  Coach Tip For Your Next Take
                </h4>
                <ul style={{ paddingLeft: '18px', fontSize: '12px', color: '#fef3c7', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {critic.nextShotTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          gap: '12px',
          backgroundColor: 'rgba(9, 12, 19, 0.95)',
        }}>
          <button
            onClick={() => {
              onRetake();
              onClose();
            }}
            className="btn-primary"
            style={{ flex: 1, padding: '12px' }}
          >
            <RotateCcw size={16} />
            <span>Retake & Improve</span>
          </button>
        </div>
      </div>
    </div>
  );
};
