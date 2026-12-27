import React, { useState } from 'react';
import { GhostLandmark, PoseItem } from '../types';
import { Box, Image as ImageIcon } from 'lucide-react';
import { HumanAvatar3D } from './HumanAvatar3D';
import { resolve3DPose } from '../services/pose3DResolver';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette, JointFeedbackMap } from '../types/avatar3D';
import { LandmarkPoint } from '../types';

export interface PoseVisualizerProps {
  pose?: PoseItem;
  imageUrl?: string;
  landmarks?: GhostLandmark[];
  accentColor?: string;
  width?: number | string;
  height?: number | string;
  showLabels?: boolean;
  alt?: string;
  objectFit?: 'cover' | 'contain';
  badgeText?: string;
  interactive?: boolean;
  feedback?: Partial<JointFeedbackMap>;
  defaultMode?: '3d' | 'photo';
  showModeToggle?: boolean;
  theme?: AvatarTheme;
  silhouette?: BodySilhouette;
  displayMode?: AvatarDisplayMode;
  liveLandmarks?: LandmarkPoint[] | null;
}

export const PoseVisualizer: React.FC<PoseVisualizerProps> = ({
  pose,
  imageUrl,
  width = '100%',
  height = '100%',
  alt = '3D pose reference',
  objectFit = 'cover',
  interactive = true,
  feedback,
  defaultMode = '3d',
  showModeToggle = true,
  theme = 'cyber-neon',
  silhouette = 'neutral',
  displayMode = 'target-pose',
  liveLandmarks,
}) => {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>(defaultMode);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const resolved3DPose = resolve3DPose(pose);
  const defaultPhotoFallback =
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80';
  const photoSrc = imageUrl || pose?.referenceImage || defaultPhotoFallback;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 'inherit',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {viewMode === '3d' ? (
        <HumanAvatar3D
          pose={resolved3DPose}
          feedback={feedback}
          theme={theme}
          silhouette={silhouette}
          displayMode={displayMode}
          liveLandmarks={liveLandmarks}
          interactive={interactive}
          showFloorGrid={true}
          showControlsOverlay={interactive}
          width="100%"
          height="100%"
        />
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {!isLoaded && !hasError && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'var(--bg-raised)',
                zIndex: 1,
              }}
            />
          )}

          {!hasError ? (
            <img
              src={photoSrc}
              alt={pose?.name ? `${pose.name} reference` : alt}
              onLoad={() => setIsLoaded(true)}
              onError={() => {
                setHasError(true);
                setIsLoaded(true);
              }}
              style={{
                width: '100%',
                height: '100%',
                objectFit,
                objectPosition: 'center 25%',
                display: 'block',
                transition: 'opacity var(--dur-med) var(--ease)',
                opacity: isLoaded ? 1 : 0,
              }}
            />
          ) : (
            <img
              src={defaultPhotoFallback}
              alt="Pose reference"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          )}

          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: 'linear-gradient(180deg, transparent 55%, rgba(15, 15, 16, 0.72) 100%)',
            }}
          />
        </div>
      )}

      {/* Mode switcher: 3D avatar vs Photo reference */}
      {showModeToggle && (
        <div
          style={{
            position: 'absolute',
            bottom: interactive ? '52px' : '12px',
            right: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            backgroundColor: 'var(--bg-hud)',
            borderRadius: '8px',
            border: '1px solid var(--hairline-strong)',
            padding: '2px',
            zIndex: 15,
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewMode('3d');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 500,
              color: viewMode === '3d' ? 'var(--text-primary)' : 'var(--text-muted)',
              backgroundColor: viewMode === '3d' ? 'var(--bg-raised)' : 'transparent',
            }}
            title="View 3D avatar"
          >
            <Box size={14} strokeWidth={1.5} />
            <span>3D</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewMode('photo');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 500,
              color: viewMode === 'photo' ? 'var(--text-primary)' : 'var(--text-muted)',
              backgroundColor: viewMode === 'photo' ? 'var(--bg-raised)' : 'transparent',
            }}
            title="View photo reference"
          >
            <ImageIcon size={14} strokeWidth={1.5} />
            <span>Photo</span>
          </button>
        </div>
      )}
    </div>
  );
};
