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
import { Sparkles, Camera } from 'lucide-react';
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

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#090d16',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
        padding: '20px',
        gap: '16px',
      }}
    >
      {/* Studio Header Banner */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '16px 20px',
          borderRadius: '16px',
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #0284c7, #6366f1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)',
            }}
          >
            <Sparkles size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>
                Dynamic 3D Pose Studio
              </h1>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(56, 189, 248, 0.2)',
                  color: '#38bdf8',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                }}
              >
                360° SKELETAL RIG
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#94a3b8' }}>
              Realistic 3D human avatar demonstrating photography poses with joint rigging, smooth animations, and camera presets.
            </p>
          </div>
        </div>

        {onApplyPoseToCamera && (
          <button
            onClick={handleApplyToCamera}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              backgroundColor: '#0284c7',
              border: 'none',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(2, 132, 199, 0.45)',
              transition: 'transform 0.15s ease',
            }}
          >
            <Camera size={18} />
            <span>Apply to Live Camera Coach</span>
          </button>
        )}
      </div>

      {/* Main Studio Workspace Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(340px, 1.35fr) minmax(320px, 1fr)',
          gap: '16px',
          minHeight: '620px',
        }}
      >
        {/* Left Column: 3D Human Avatar Stage */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#0b101d',
            borderRadius: '18px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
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

          <div style={{ padding: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <CameraController
              activePreset={cameraPreset}
              onSelectPreset={setCameraPreset}
              onReset={() => setCameraPreset('threeQuarterLeft')}
            />
          </div>
        </div>

        {/* Right Column: Controls, Environments, and Guidance */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {/* Section Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '6px',
              padding: '4px',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              flexWrap: 'wrap',
            }}
          >
            <button
              onClick={() => setActiveTab('poses')}
              style={{
                flex: 1,
                minWidth: '100px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                color: activeTab === 'poses' ? '#ffffff' : '#94a3b8',
                backgroundColor: activeTab === 'poses' ? '#0284c7' : 'transparent',
                transition: 'all 0.15s ease',
              }}
            >
              10 Poses
            </button>

            <button
              onClick={() => setActiveTab('environment')}
              style={{
                flex: 1,
                minWidth: '100px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                color: activeTab === 'environment' ? '#ffffff' : '#94a3b8',
                backgroundColor: activeTab === 'environment' ? '#a855f7' : 'transparent',
                transition: 'all 0.15s ease',
              }}
            >
              Surroundings
            </button>

            <button
              onClick={() => setActiveTab('customizer')}
              style={{
                flex: 1,
                minWidth: '100px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                color: activeTab === 'customizer' ? '#ffffff' : '#94a3b8',
                backgroundColor: activeTab === 'customizer' ? '#0891b2' : 'transparent',
                transition: 'all 0.15s ease',
              }}
            >
              Avatar Styles
            </button>

            <button
              onClick={() => setActiveTab('editor')}
              style={{
                flex: 1,
                minWidth: '100px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                color: activeTab === 'editor' ? '#ffffff' : '#94a3b8',
                backgroundColor: activeTab === 'editor' ? '#8b5cf6' : 'transparent',
                transition: 'all 0.15s ease',
              }}
            >
              Pose Editor
            </button>

            <button
              onClick={() => setActiveTab('feedback')}
              style={{
                flex: 1,
                minWidth: '100px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                color: activeTab === 'feedback' ? '#ffffff' : '#94a3b8',
                backgroundColor: activeTab === 'feedback' ? '#10b981' : 'transparent',
                transition: 'all 0.15s ease',
              }}
            >
              Pose Matcher
            </button>
          </div>

          {/* Tab 1: 10 Photography Poses */}
          {activeTab === 'poses' && (
            <PoseController
              currentPose={selected3DPose}
              onSelectPose={handleSelect3DPose}
            />
          )}

          {/* Tab 2: Environment-Aware Suggestions */}
          {activeTab === 'environment' && (
            <EnvironmentPoseSuggestions
              selectedPose={selected3DPose}
              onSelectPose={handleSelect3DPose}
            />
          )}

          {/* Tab 3: Avatar Styles & Mirroring */}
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

          {/* Tab 4: 3D Pose Editor */}
          {activeTab === 'editor' && (
            <Pose3DEditor
              currentPose={selected3DPose}
              onUpdatePoseRotations={(rot) =>
                setSelected3DPose((prev) => ({ ...prev, rotations: rot }))
              }
              onSaveCustomPose={(newPose) => setSelected3DPose(newPose)}
            />
          )}

          {/* Tab 5: Real-Time Joint Feedback */}
          {activeTab === 'feedback' && (
            <PoseFeedback
              overallScore={liveMatchResult?.overallScore ?? 84}
              isMatched={liveMatchResult?.isMatched ?? true}
              primaryCorrection={
                liveMatchResult?.primaryCorrection ||
                'Looking stunning! Maintain natural contrapposto weight distribution.'
              }
              feedbackMap={liveFeedbackMap}
            />
          )}
        </div>
      </div>
    </div>
  );
};
