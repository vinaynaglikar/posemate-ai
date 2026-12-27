import React from 'react';
import { PhotographyPose3D } from '../types/avatar3D';
import { PHOTOGRAPHY_3D_POSES } from '../data/photographyPoses3D';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PoseControllerProps {
  currentPose: PhotographyPose3D;
  onSelectPose: (pose: PhotographyPose3D) => void;
  className?: string;
}

export const PoseController: React.FC<PoseControllerProps> = ({
  currentPose,
  onSelectPose,
  className = '',
}) => {
  const currentIndex = PHOTOGRAPHY_3D_POSES.findIndex((p) => p.id === currentPose.id);

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + PHOTOGRAPHY_3D_POSES.length) % PHOTOGRAPHY_3D_POSES.length;
    onSelectPose(PHOTOGRAPHY_3D_POSES[nextIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % PHOTOGRAPHY_3D_POSES.length;
    onSelectPose(PHOTOGRAPHY_3D_POSES[nextIdx]);
  };

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--hairline)',
        padding: '16px',
      }}
    >
      {/* Header with carousel controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
            Studio pose presets
          </div>
          <div className="mono-num" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {currentIndex + 1} / {PHOTOGRAPHY_3D_POSES.length} · {currentPose.category}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            type="button"
            onClick={handlePrev}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-raised)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Previous pose"
            aria-label="Previous pose"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-raised)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Next pose"
            aria-label="Next pose"
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Horizontal pose selection strip */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
        }}
      >
        {PHOTOGRAPHY_3D_POSES.map((pose, idx) => {
          const isSelected = pose.id === currentPose.id;
          return (
            <button
              key={pose.id}
              type="button"
              onClick={() => onSelectPose(pose)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '10px 12px',
                minWidth: '148px',
                borderRadius: '8px',
                border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                backgroundColor: isSelected ? 'var(--bg-raised)' : 'var(--bg-primary)',
                boxShadow: isSelected ? 'var(--highlight-top)' : 'none',
                textAlign: 'left',
              }}
            >
              <div
                className="mono-num"
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                  marginBottom: '4px',
                }}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  width: '100%',
                }}
              >
                {pose.name}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {pose.shotType}
              </div>
            </button>
          );
        })}
      </div>

      {/* Current pose details card */}
      <div
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderRadius: '8px',
          padding: '16px',
          border: '1px solid var(--hairline)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' }}>
            {currentPose.name}
          </h4>
          <span
            style={{
              fontSize: '12px',
              color: 'var(--accent)',
              fontWeight: 500,
            }}
          >
            {currentPose.vibe}
          </span>
        </div>

        <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {currentPose.description}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '8px',
            fontSize: '12px',
          }}
        >
          <div style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Head & gaze: </span>
            {currentPose.bodyArrangementText.head}
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Arms & hands: </span>
            {currentPose.bodyArrangementText.armsAndHands}
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Legs & balance: </span>
            {currentPose.bodyArrangementText.legsAndFeet}
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Camera setup: </span>
            {currentPose.cameraAdviceText.angle}
          </div>
        </div>
      </div>
    </div>
  );
};
