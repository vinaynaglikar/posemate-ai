import React from 'react';
import { Camera, Bookmark, Info } from 'lucide-react';
import { PoseItem } from '../types';
import { PoseVisualizer } from './PoseVisualizer';

interface PoseCardProps {
  pose: PoseItem;
  isFavorite: boolean;
  onToggleFavorite: (poseId: string) => void;
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
}

export const PoseCard: React.FC<PoseCardProps> = ({
  pose,
  isFavorite,
  onToggleFavorite,
  onSelectPose,
  onOpenDetails,
}) => {
  const diffColors: Record<string, { bg: string; text: string }> = {
    Beginner: { bg: 'rgba(16, 185, 129, 0.15)', text: '#34d399' },
    Intermediate: { bg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24' },
    Advanced: { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171' },
  };

  const diffStyle = diffColors[pose.difficulty] || diffColors.Beginner;

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.borderColor = 'var(--border-medium)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-subtle)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Visual Header / Realistic Human Photo Reference */}
      <div
        onClick={() => onOpenDetails(pose)}
        style={{
          height: '210px',
          background: '#090d16',
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
        }}
      >
        <PoseVisualizer
          pose={pose}
          imageUrl={pose.referenceImage}
          accentColor={pose.accentColor || '#38bdf8'}
          badgeText={pose.shotType || 'Real Reference'}
          interactive={false}
          showModeToggle={false}
        />

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(pose.id);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            backgroundColor: isFavorite ? 'rgba(236, 72, 153, 0.3)' : 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
            border: isFavorite ? '1px solid #ec4899' : '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFavorite ? '#ec4899' : '#ffffff',
            zIndex: 10,
            transition: 'all 0.2s ease',
          }}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Bookmark size={15} fill={isFavorite ? '#ec4899' : 'none'} />
        </button>

        {/* Bottom Metadata Badges */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '12px',
          right: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 10,
          pointerEvents: 'none',
        }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 600,
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#f8fafc',
          }}>
            {pose.mobilityLevel}
          </span>

          {pose.environmentMatchReason && (
            <span style={{
              fontSize: '10px',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              color: '#ffffff',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
            }}>
              Matched to Scene
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: diffStyle.bg,
            color: diffStyle.text,
          }}>
            {pose.difficulty}
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {pose.category}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetails(pose)}
          style={{
            fontSize: '16px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '6px',
            cursor: 'pointer',
          }}
        >
          {pose.name}
        </h3>

        <p style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: '1.4',
          marginBottom: '14px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {pose.description}
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
          <button
            onClick={() => onSelectPose(pose)}
            style={{
              flex: 1,
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: '#60a5fa',
              padding: '8px 12px',
              borderRadius: 'var(--radius-md)',
              fontSize: '13px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.15)';
              e.currentTarget.style.color = '#60a5fa';
            }}
          >
            <Camera size={14} />
            <span>Pose Live</span>
          </button>

          <button
            onClick={() => onOpenDetails(pose)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="View Details & Instructions"
          >
            <Info size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
