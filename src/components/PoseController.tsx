import React from 'react';
import { PhotographyPose3D } from '../types/avatar3D';
import { PHOTOGRAPHY_3D_POSES } from '../data/photographyPoses3D';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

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
        gap: '12px',
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '16px',
      }}
    >
      {/* Header with Navigation Carousel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              backgroundColor: 'rgba(56, 189, 248, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8',
            }}
          >
            <Sparkles size={16} />
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
              Dynamic Photography Pose
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
              Pose {currentIndex + 1} of {PHOTOGRAPHY_3D_POSES.length} • {currentPose.category}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={handlePrev}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title="Previous Pose"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={handleNext}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title="Next Pose"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Horizontal Pose Selection Strip */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'thin',
        }}
      >
        {PHOTOGRAPHY_3D_POSES.map((pose, idx) => {
          const isSelected = pose.id === currentPose.id;
          return (
            <button
              key={pose.id}
              onClick={() => onSelectPose(pose)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '8px 12px',
                minWidth: '150px',
                borderRadius: '10px',
                border: isSelected ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                backgroundColor: isSelected ? 'rgba(2, 132, 199, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                boxShadow: isSelected ? '0 0 12px rgba(56, 189, 248, 0.25)' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: isSelected ? '#38bdf8' : '#94a3b8',
                  marginBottom: '2px',
                }}
              >
                #{idx + 1}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: isSelected ? '#ffffff' : '#cbd5e1',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  width: '100%',
                }}
              >
                {pose.name}
              </div>
              <div style={{ fontSize: '10px', color: '#64748b', marginTop: '2px' }}>
                {pose.shotType}
              </div>
            </button>
          );
        })}
      </div>

      {/* Current Pose Details Card */}
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.25)',
          borderRadius: '10px',
          padding: '12px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>
            {currentPose.name}
          </h4>
          <span
            style={{
              fontSize: '11px',
              padding: '2px 8px',
              borderRadius: '4px',
              backgroundColor: 'rgba(56, 189, 248, 0.15)',
              color: '#38bdf8',
              fontWeight: 600,
            }}
          >
            {currentPose.vibe}
          </span>
        </div>

        <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>
          {currentPose.description}
        </p>

        {/* Photography Arrangement Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '8px',
            fontSize: '11px',
          }}
        >
          <div style={{ color: '#94a3b8' }}>
            <strong style={{ color: '#ffffff' }}>Head & Gaze:</strong>{' '}
            {currentPose.bodyArrangementText.head}
          </div>
          <div style={{ color: '#94a3b8' }}>
            <strong style={{ color: '#ffffff' }}>Arms & Hands:</strong>{' '}
            {currentPose.bodyArrangementText.armsAndHands}
          </div>
          <div style={{ color: '#94a3b8' }}>
            <strong style={{ color: '#ffffff' }}>Legs & Balance:</strong>{' '}
            {currentPose.bodyArrangementText.legsAndFeet}
          </div>
          <div style={{ color: '#38bdf8' }}>
            <strong style={{ color: '#ffffff' }}>Camera Setup:</strong>{' '}
            {currentPose.cameraAdviceText.angle}
          </div>
        </div>
      </div>
    </div>
  );
};
