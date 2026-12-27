import React, { useState } from 'react';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette, CameraViewPreset, PhotographyPose3D } from '../types/avatar3D';
import { HumanAvatar3D } from './HumanAvatar3D';
import { CameraController } from './CameraController';
import { PoseController } from './PoseController';
import { PoseFeedback } from './PoseFeedback';
import { EnvironmentPoseSuggestions } from './EnvironmentPoseSuggestions';
import { AvatarCustomizer } from './AvatarCustomizer';
import { Pose3DEditor } from './Pose3DEditor';
import { PoseItem, PoseMatchResult } from '../types';
import { Camera } from 'lucide-react';
import { mapMatchResultToRigFeedback } from '../services/poseFeedbackMapper';
import { resolve3DPose } from '../services/pose3DResolver';

export interface Pose3DStudioViewProps {
  currentPose?: PoseItem | null;
  onApplyPoseToCamera?: (pose: PoseItem) => void;
  liveMatchResult?: PoseMatchResult | null;
}

export const Pose3DStudioView: React.FC<Pose3DStudioViewProps> = ({
  currentPose,
  onApplyPoseToCamera,
  liveMatchResult,
}) => {
  const initial3DPose = resolve3DPose(currentPose);
  const [selected3DPose, setSelected3DPose] = useState<PhotographyPose3D>(initial3DPose);
  const [cameraPreset, setCameraPreset] = useState<CameraViewPreset>('threeQuarterLeft');
  const [avatarTheme, setAvatarTheme] = useState<AvatarTheme>('cyber-neon');
  const [avatarSilhouette, setAvatarSilhouette] = useState<BodySilhouette>('neutral');
  const [displayMode, setDisplayMode] = useState<AvatarDisplayMode>('target-pose');
  const [activeTab, setActiveTab] = useState<'poses' | 'environment' | 'customizer' | 'editor' | 'feedback'>('poses');

  const liveFeedbackMap = mapMatchResultToRigFeedback(liveMatchResult);

  const handleSelect3DPose = (p3d: PhotographyPose3D) => {
    setSelected3DPose(p3d);
  };

  const handleApplyToCamera = () => {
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
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-primary)',
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        padding: '24px',
        gap: '20px',
      }}
    >
      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
            3D Pose Studio
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Inspect pose geometry, camera angles, and joint balance on an articulated 3D figure.
          </p>
        </div>

        {onApplyPoseToCamera && (
          <button type="button" onClick={handleApplyToCamera} className="btn-primary">
            <Camera size={16} strokeWidth={1.5} />
            <span>Use in live coach</span>
          </button>
        )}
      </div>

      {/* Main Studio Workspace Grid */}
      <div className="pm-studio-grid" style={{ minHeight: '600px' }}>
        {/* Left Column: 3D Stage */}
        <div
          className="vf-brackets is-active"
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--bg-deep)',
            borderRadius: '16px',
            border: '1px solid var(--hairline)',
            overflow: 'hidden',
          }}
        >
          <div style={{ flex: 1, minHeight: '440px', position: 'relative' }}>
            <HumanAvatar3D
              pose={selected3DPose}
              feedback={liveFeedbackMap}
              cameraPreset={cameraPreset}
              theme={avatarTheme}
              silhouette={avatarSilhouette}
              displayMode={displayMode}
              interactive={true}
              showFloorGrid={true}
              showControlsOverlay={false}
              onDisplayModeChange={setDisplayMode}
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

        {/* Right Column: Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              gap: '4px',
              padding: '4px',
              backgroundColor: 'var(--bg-card)',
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
                    minWidth: '88px',
                    height: '32px',
                    padding: '0 10px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--bg-raised)' : 'transparent',
                    border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                    boxShadow: isActive ? 'var(--highlight-top)' : 'none',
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
              overallScore={liveMatchResult?.overallScore ?? 84}
              isMatched={liveMatchResult?.isMatched ?? true}
              primaryCorrection={
                liveMatchResult?.primaryCorrection ||
                'Maintain relaxed shoulders and natural weight shift.'
              }
              feedbackMap={liveFeedbackMap}
            />
          )}
        </div>
      </div>
    </div>
  );
};
