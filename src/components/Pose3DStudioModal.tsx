import React, { useState } from 'react';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette, CameraViewPreset, PhotographyPose3D } from '../types/avatar3D';
import { HumanAvatar3D } from './HumanAvatar3D';
import { CameraController } from './CameraController';
import { PoseController } from './PoseController';
import { PoseFeedback } from './PoseFeedback';
import { EnvironmentPoseSuggestions } from './EnvironmentPoseSuggestions';
import { AvatarCustomizer } from './AvatarCustomizer';
import { Pose3DEditor } from './Pose3DEditor';
import { X, Sparkles, Check } from 'lucide-react';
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

  // Real-time or simulated feedback
  const liveFeedbackMap = mapMatchResultToRigFeedback(liveMatchResult);

  const handleSelect3DPose = (p3d: PhotographyPose3D) => {
    setSelected3DPose(p3d);
  };

  const handleApply = () => {
    if (onApplyPoseToCamera) {
      // Find matching PoseItem or construct one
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

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(5, 8, 15, 0.88)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1100px',
          maxHeight: '94vh',
          backgroundColor: '#0c1220',
          borderRadius: '20px',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.15)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(56, 189, 248, 0.4)',
              }}
            >
              <Sparkles size={18} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: '#ffffff' }}>
                  Dynamic 3D Pose Studio
                </h3>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(56, 189, 248, 0.2)',
                    color: '#38bdf8',
                    border: '1px solid rgba(56, 189, 248, 0.4)',
                  }}
                >
                  360° RIGGED AVATAR
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>
                Rotate, zoom, test camera angles, and inspect photography poses in interactive 3D
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={handleApply}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '10px',
                backgroundColor: '#0284c7',
                border: 'none',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)',
              }}
            >
              <Check size={16} />
              <span>Use in Camera Coach</span>
            </button>

            <button
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Main Body (2 Columns on Desktop) */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'minmax(320px, 1.25fr) minmax(300px, 1fr)',
            overflow: 'hidden',
          }}
        >
          {/* Left Column: 3D Human Avatar Viewport */}
          <div
            style={{
              position: 'relative',
              backgroundColor: '#090d16',
              display: 'flex',
              flexDirection: 'column',
              borderRight: '1px solid rgba(255, 255, 255, 0.08)',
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

            {/* Bottom Camera Toolbar */}
            <div style={{ padding: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <CameraController
                activePreset={cameraPreset}
                onSelectPreset={setCameraPreset}
                onReset={() => setCameraPreset('threeQuarterLeft')}
              />
            </div>
          </div>

          {/* Right Column: Controls, Environment & Pose Feedback */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              maxHeight: 'calc(94vh - 70px)',
              padding: '16px',
              gap: '14px',
            }}
          >
            {/* View Mode Navigation Tabs */}
            <div
              style={{
                display: 'flex',
                gap: '4px',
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
                  minWidth: '85px',
                  padding: '7px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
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
                  minWidth: '85px',
                  padding: '7px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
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
                  minWidth: '85px',
                  padding: '7px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: activeTab === 'customizer' ? '#ffffff' : '#94a3b8',
                  backgroundColor: activeTab === 'customizer' ? '#0891b2' : 'transparent',
                  transition: 'all 0.15s ease',
                }}
              >
                Avatar Style
              </button>

              <button
                onClick={() => setActiveTab('editor')}
                style={{
                  flex: 1,
                  minWidth: '85px',
                  padding: '7px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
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
                  minWidth: '85px',
                  padding: '7px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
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

            {/* Tab 3: Avatar Themes & Proportions */}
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
                overallScore={liveMatchResult?.overallScore ?? 78}
                isMatched={liveMatchResult?.isMatched ?? false}
                primaryCorrection={
                  liveMatchResult?.primaryCorrection ||
                  'Turn shoulders slightly at 45° angle to the lens for ideal depth.'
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
