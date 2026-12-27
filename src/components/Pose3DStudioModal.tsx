import React, { useState } from 'react';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette, CameraViewPreset, PhotographyPose3D } from '../types/avatar3D';
import { HumanAvatar3D } from './HumanAvatar3D';
import { CameraController } from './CameraController';
import { PoseController } from './PoseController';
import { PoseFeedback } from './PoseFeedback';
import { EnvironmentPoseSuggestions } from './EnvironmentPoseSuggestions';
import { AvatarCustomizer } from './AvatarCustomizer';
import { Pose3DEditor } from './Pose3DEditor';
import { X, Check } from 'lucide-react';
import { LandmarkPoint, PoseItem, PoseMatchResult } from '../types';
import { mapMatchResultToRigFeedback } from '../services/poseFeedbackMapper';
import { resolve3DPose } from '../services/pose3DResolver';

export interface Pose3DStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPose?: PoseItem | null;
  onApplyPoseToCamera?: (pose: PoseItem) => void;
  liveMatchResult?: PoseMatchResult | null;
  liveLandmarks?: LandmarkPoint[] | null;
}

export const Pose3DStudioModal: React.FC<Pose3DStudioModalProps> = ({
  isOpen,
  onClose,
  currentPose,
  onApplyPoseToCamera,
  liveMatchResult,
  liveLandmarks,
}) => {
  const initial3DPose = resolve3DPose(currentPose);
  const [selected3DPose, setSelected3DPose] = useState<PhotographyPose3D>(initial3DPose);
  const [cameraPreset, setCameraPreset] = useState<CameraViewPreset>('threeQuarterLeft');
  const [avatarTheme, setAvatarTheme] = useState<AvatarTheme>('cyber-neon');
  const [avatarSilhouette, setAvatarSilhouette] = useState<BodySilhouette>('neutral');
  const [displayMode, setDisplayMode] = useState<AvatarDisplayMode>('target-pose');
  const [activeTab, setActiveTab] = useState<'poses' | 'environment' | 'customizer' | 'editor' | 'feedback'>('poses');

  if (!isOpen) return null;

  const liveFeedbackMap = mapMatchResultToRigFeedback(liveMatchResult);

  const handleSelect3DPose = (p3d: PhotographyPose3D) => {
    setSelected3DPose(p3d);
  };

  const handleApply = () => {
    if (onApplyPoseToCamera) {
      const matchingPoseItem: PoseItem = {
        id: selected3DPose.id,
        name: selected3DPose.name,
        category: selected3DPose.category as any,
        sceneCompat: ['outdoor', 'street', 'beach', 'garden', 'indoor', 'wall'],
        difficulty: 'Beginner',
        mobilityLevel: selected3DPose.shotType === 'Seated' ? 'Seated' : 'Standing',
        styles: selected3DPose.tags,
        description: selected3DPose.description,
        vibe: selected3DPose.vibe,
        tags: selected3DPose.tags,
        referenceImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        shotType: selected3DPose.shotType,
        headDirection: selected3DPose.bodyArrangementText.head,
        handPosition: selected3DPose.bodyArrangementText.armsAndHands,
        legPosition: selected3DPose.bodyArrangementText.legsAndFeet,
        cameraAngle: selected3DPose.cameraAdviceText.angle,
        bodyArrangement: {
          head: selected3DPose.bodyArrangementText.head,
          shoulders: selected3DPose.bodyArrangementText.shoulders,
          armsAndHands: selected3DPose.bodyArrangementText.armsAndHands,
          legsAndFeet: selected3DPose.bodyArrangementText.legsAndFeet,
          weightDistribution: selected3DPose.bodyArrangementText.weightDistribution,
        },
        cameraAdvice: {
          angle: selected3DPose.cameraAdviceText.angle,
          height: selected3DPose.cameraAdviceText.height,
          framing: selected3DPose.cameraAdviceText.framing,
          distance: selected3DPose.cameraAdviceText.distance,
          tripodSetup: 'Stable tripod at recommended height.',
        },
        commonMistakes: [
          'Looking directly into harsh sun',
          'Holding shoulders tense or squared flat to camera',
          'Locking both knees stiffly',
        ],
        alternatives: ['Natural Standing Pose', 'Casual Walking Pose'],
        targetAngles: { torsoLean: 0, facingAngle: 'front' },
        ghostLandmarks: [],
      };

      onApplyPoseToCamera(matchingPoseItem);
      onClose();
    }
  };

  const studioTabs: Array<{ id: typeof activeTab; label: string }> = [
    { id: 'poses', label: 'Presets' },
    { id: 'environment', label: 'Surroundings' },
    { id: 'customizer', label: 'Appearance' },
    { id: 'editor', label: 'Joint editor' },
    { id: 'feedback', label: 'Alignment' },
  ];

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
        role="dialog"
        aria-modal="true"
        aria-label="3D Pose Studio"
        style={{
          width: '100%',
          maxWidth: '1120px',
          maxHeight: '94vh',
          backgroundColor: 'var(--bg-card)',
          borderRadius: '16px',
          border: '1px solid var(--hairline-strong)',
          boxShadow: 'var(--shadow-float)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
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
            <h3 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
              3D Pose Studio
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Orbit, adjust camera perspective, and inspect target posture in 3D
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button type="button" onClick={handleApply} className="btn-primary" style={{ height: '36px' }}>
              <Check size={16} strokeWidth={1.5} />
              <span>Use in live coach</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close 3D studio"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-raised)',
                border: '1px solid var(--hairline)',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          className="pm-studio-grid"
          style={{
            flex: 1,
            gap: 0,
            overflow: 'hidden',
          }}
        >
          {/* Left: 3D Stage */}
          <div
            style={{
              position: 'relative',
              backgroundColor: 'var(--bg-deep)',
              display: 'flex',
              flexDirection: 'column',
              borderRight: '1px solid var(--hairline)',
              minHeight: '380px',
            }}
          >
            <div style={{ flex: 1, position: 'relative' }}>
              <HumanAvatar3D
                pose={selected3DPose}
                feedback={liveFeedbackMap}
                cameraPreset={cameraPreset}
                theme={avatarTheme}
                silhouette={avatarSilhouette}
                displayMode={displayMode}
                liveLandmarks={liveLandmarks}
                onDisplayModeChange={setDisplayMode}
                interactive={true}
                showFloorGrid={true}
                showControlsOverlay={false}
                width="100%"
                height="100%"
              />
            </div>

            <div style={{ padding: '12px', borderTop: '1px solid var(--hairline)', backgroundColor: 'var(--bg-card)' }}>
              <CameraController
                activePreset={cameraPreset}
                onSelectPreset={setCameraPreset}
                onReset={() => setCameraPreset('threeQuarterLeft')}
              />
            </div>
          </div>

          {/* Right: Controls */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              maxHeight: 'calc(94vh - 72px)',
              padding: '16px',
              gap: '12px',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '4px',
                padding: '4px',
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '10px',
                border: '1px solid var(--hairline)',
                flexWrap: 'wrap',
              }}
            >
              {studioTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1,
                      minWidth: '80px',
                      height: '32px',
                      padding: '0 8px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      backgroundColor: isActive ? 'var(--bg-raised)' : 'transparent',
                      border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'poses' && (
              <PoseController currentPose={selected3DPose} onSelectPose={handleSelect3DPose} />
            )}

            {activeTab === 'environment' && (
              <EnvironmentPoseSuggestions selectedPose={selected3DPose} onSelectPose={handleSelect3DPose} />
            )}

            {activeTab === 'customizer' && (
              <AvatarCustomizer
                currentTheme={avatarTheme}
                onThemeChange={setAvatarTheme}
                currentSilhouette={avatarSilhouette}
                onSilhouetteChange={setAvatarSilhouette}
                displayMode={displayMode}
                onDisplayModeChange={setDisplayMode}
              />
            )}

            {activeTab === 'editor' && (
              <Pose3DEditor
                currentPose={selected3DPose}
                onUpdatePoseRotations={(rot) =>
                  setSelected3DPose((prev) => ({ ...prev, rotations: rot }))
                }
                onSaveCustomPose={(newPose) => setSelected3DPose(newPose)}
              />
            )}

            {activeTab === 'feedback' && (
              <PoseFeedback
                overallScore={liveMatchResult?.overallScore ?? 78}
                isMatched={liveMatchResult?.isMatched ?? false}
                primaryCorrection={
                  liveMatchResult?.primaryCorrection ||
                  'Turn shoulders 45 degrees toward the key light for natural depth.'
                }
                feedbackMap={liveFeedbackMap}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
