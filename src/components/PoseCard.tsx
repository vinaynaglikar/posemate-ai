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
  const diffDotColor: Record<string, string> = {
    Beginner: 'var(--positive)',
    Intermediate: 'var(--accent)',
    Advanced: 'var(--negative)',
  };

  const dotColor = diffDotColor[pose.difficulty] || diffDotColor.Beginner;

  return (
    <article
      className="vf-brackets"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--hairline)',
        borderRadius: '16px',
        padding: '8px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'border-color var(--dur-fast) var(--ease)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--hairline-strong)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--hairline)';
      }}
    >
      {/* Visual Stage (16px outer - 8px padding = 8px inner radius) */}
      <div
        onClick={() => onOpenDetails(pose)}
        style={{
          height: '208px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-primary)',
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
        }}
      >
        <PoseVisualizer
          pose={pose}
          imageUrl={pose.referenceImage}
          accentColor={pose.accentColor}
          interactive={false}
          showModeToggle={false}
        />

        {/* Bookmark button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(pose.id);
          }}
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-hud)',
            border: isFavorite ? '1px solid var(--accent-border)' : '1px solid var(--hairline-strong)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFavorite ? 'var(--accent)' : 'var(--text-primary)',
            zIndex: 10,
          }}
          title={isFavorite ? 'Remove from saved poses' : 'Save pose'}
          aria-label={isFavorite ? 'Remove from saved poses' : 'Save pose'}
        >
          <Bookmark size={15} strokeWidth={1.5} fill={isFavorite ? 'var(--accent)' : 'none'} />
        </button>

        {/* Bottom metadata */}
        <div style={{
          position: 'absolute',
          bottom: '8px',
          left: '8px',
          right: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          zIndex: 10,
          pointerEvents: 'none',
        }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 500,
            padding: '2px 8px',
            borderRadius: '6px',
            backgroundColor: 'var(--bg-hud)',
            border: '1px solid var(--hairline)',
            color: 'var(--text-primary)',
          }}>
            {pose.mobilityLevel}
          </span>

          {pose.environmentMatchReason && (
            <span style={{
              fontSize: '11px',
              fontWeight: 500,
              padding: '2px 8px',
              borderRadius: '6px',
              backgroundColor: 'var(--bg-hud)',
              border: '1px solid var(--positive-border)',
              color: 'var(--positive)',
            }}>
              Scene match
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '12px 8px 8px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', gap: '8px' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: dotColor }} />
            <span>{pose.difficulty}</span>
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {pose.category}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetails(pose)}
          style={{
            fontSize: '16px',
            fontWeight: 500,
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
          lineHeight: 1.45,
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {pose.description}
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
          <button
            type="button"
            onClick={() => onSelectPose(pose)}
            className="btn-secondary"
            style={{ flex: 1, height: '36px', fontSize: '13px' }}
          >
            <Camera size={15} strokeWidth={1.5} />
            <span>Pose live</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(pose)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Pose instructions"
            aria-label={`Inspect ${pose.name} instructions`}
          >
            <Info size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </article>
  );
};
