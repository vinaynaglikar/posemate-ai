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
  accentColor: _accentColor = '#38bdf8',
  width = '100%',
  height = '100%',
  alt = 'Dynamic 3D Human Pose Reference',
  objectFit = 'cover',
  badgeText: _badgeText,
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

  // Resolved 3D photography pose configuration
  const resolved3DPose = resolve3DPose(pose);

  // Fallback curated realistic photography reference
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
        backgroundColor: '#090d16',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {viewMode === '3d' ? (
        /* 1. Dynamic 3D Human Avatar (Procedural Bones, Rigging & Lighting) */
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
        /* 2. Photo Reference View */
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {!isLoaded && !hasError && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, #111827 0%, #1f2937 50%, #111827 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.6s infinite',
                zIndex: 1,
              }}
            />
          )}

          {!hasError ? (
            <img
              src={photoSrc}
              alt={pose?.name ? `${pose.name} - Photography Pose Reference` : alt}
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
                transition: 'opacity 0.3s ease',
                opacity: isLoaded ? 1 : 0,
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0d1322',
              }}
            >
              <img
                src={defaultPhotoFallback}
                alt="Default Model Reference"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}

          {/* Vignette Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, transparent 40%, rgba(9,12,19,0.7) 100%)',
            }}
          />
        </div>
      )}

      {/* Mode Switcher Toggle Pill (3D Avatar vs Photo Reference) */}
      {showModeToggle && (
        <div
          style={{
            position: 'absolute',
            bottom: interactive ? '54px' : '10px',
            right: '10px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '2px',
            zIndex: 15,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setViewMode('3d');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              color: viewMode === '3d' ? '#ffffff' : '#94a3b8',
              backgroundColor: viewMode === '3d' ? '#0284c7' : 'transparent',
              transition: 'all 0.15s ease',
            }}
            title="View Dynamic 3D Human Avatar"
          >
            <Box size={12} />
            <span>3D Avatar</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setViewMode('photo');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              color: viewMode === 'photo' ? '#ffffff' : '#94a3b8',
              backgroundColor: viewMode === 'photo' ? '#0284c7' : 'transparent',
              transition: 'all 0.15s ease',
            }}
            title="View Real Photo Reference"
          >
            <ImageIcon size={12} />
            <span>Photo</span>
          </button>
        </div>
      )}
    </div>
  );
};
