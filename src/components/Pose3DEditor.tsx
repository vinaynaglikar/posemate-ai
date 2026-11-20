import React, { useState } from 'react';
import { JointRotationAngles, PhotographyPose3D } from '../types/avatar3D';
import { storage } from '../services/storage';
import { Sliders, Save, RotateCcw, Trash2, Check, Sparkles, FolderPlus } from 'lucide-react';

export interface Pose3DEditorProps {
  currentPose: PhotographyPose3D;
  onUpdatePoseRotations: (rotations: JointRotationAngles) => void;
  onSaveCustomPose: (newPose: PhotographyPose3D) => void;
  className?: string;
}

export const Pose3DEditor: React.FC<Pose3DEditorProps> = ({
  currentPose,
  onUpdatePoseRotations,
  onSaveCustomPose,
  className = '',
}) => {
  const [rotations, setRotations] = useState<JointRotationAngles>(() => ({
    ...currentPose.rotations,
  }));

  const [savedPoses, setSavedPoses] = useState<PhotographyPose3D[]>(() =>
    storage.getCustomPoses()
  );

  const [isSaving, setIsSaving] = useState(false);
  const [poseName, setPoseName] = useState('');
  const [poseVibe, setPoseVibe] = useState('');

  // Helper to update specific joint rotation in radians
  const handleSliderChange = (
    joint: keyof JointRotationAngles,
    axisIdx: 0 | 1 | 2,
    degValue: number
  ) => {
    const rad = (degValue * Math.PI) / 180;
    setRotations((prev) => {
      const currentJointRot = (prev[joint] as [number, number, number]) || [0, 0, 0];
      const updated: [number, number, number] = [...currentJointRot];
      updated[axisIdx] = rad;

      const next = {
        ...prev,
        [joint]: updated,
      };

      onUpdatePoseRotations(next);
      return next;
    });
  };

  const getDeg = (joint: keyof JointRotationAngles, axisIdx: 0 | 1 | 2): number => {
    const r = (rotations[joint] as [number, number, number]) || [0, 0, 0];
    return Math.round((r[axisIdx] * 180) / Math.PI);
  };

  const handleResetSliders = () => {
    const naturalRotations = currentPose.rotations;
    setRotations(naturalRotations);
    onUpdatePoseRotations(naturalRotations);
  };

  const handleSavePose = () => {
    if (!poseName.trim()) return;

    const newCustomPose: PhotographyPose3D = {
      id: `custom-pose-${Date.now()}`,
      name: poseName.trim(),
      category: 'Custom & Creative',
      description: `User-crafted photography pose with customized joint angles.`,
      vibe: poseVibe.trim() || 'Custom aesthetic',
      suggestedEnvironments: ['street', 'garden', 'beach', 'building'],
      environmentRationale: 'Custom tailored pose created in the 3D Pose Studio.',
      shotType: 'Full-Body',
      tags: ['custom', 'creative', 'user-created'],
      bodyArrangementText: {
        head: 'Custom head angle and gaze.',
        shoulders: 'Adjusted shoulder lines.',
        armsAndHands: 'Custom stylized arm positioning.',
        legsAndFeet: 'Custom leg stance and knee angles.',
        weightDistribution: 'Custom weight balance.',
      },
      cameraAdviceText: {
        angle: 'Waist or eye level framing.',
        height: '1.2m',
        framing: 'Full-body with natural negative space.',
        distance: '2.5m - 3.2m',
      },
      rotations,
    };

    storage.saveCustomPose(newCustomPose);
    setSavedPoses(storage.getCustomPoses());
    onSaveCustomPose(newCustomPose);
    setIsSaving(false);
    setPoseName('');
    setPoseVibe('');
  };

  const handleDeletePose = (id: string) => {
    storage.deleteCustomPose(id);
    setSavedPoses(storage.getCustomPoses());
  };

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '16px',
      }}
    >
      {/* Header */}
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
            <Sliders size={16} />
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
              3D Pose Fine-Tuning Studio
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
              Adjust joints in real-time & save custom photography poses
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={handleResetSliders}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#cbd5e1',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
            title="Reset joint angles to preset"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>

          <button
            onClick={() => setIsSaving(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 12px',
              borderRadius: '8px',
              backgroundColor: '#0284c7',
              border: 'none',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.4)',
            }}
          >
            <Save size={12} />
            <span>Save Pose</span>
          </button>
        </div>
      </div>

      {/* Save Modal Dialog */}
      {isSaving && (
        <div
          style={{
            padding: '14px',
            borderRadius: '12px',
            backgroundColor: 'rgba(2, 132, 199, 0.15)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>
            Save Custom Photography Pose
          </div>

          <input
            type="text"
            value={poseName}
            onChange={(e) => setPoseName(e.target.value)}
            placeholder="Pose Name (e.g. Elegant Golden Hour Stroll)"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: '#0c1220',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              fontSize: '12px',
              outline: 'none',
            }}
          />

          <input
            type="text"
            value={poseVibe}
            onChange={(e) => setPoseVibe(e.target.value)}
            placeholder="Vibe / Aesthetic (e.g. Candid, High-fashion, Carefree)"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: '#0c1220',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              fontSize: '12px',
              outline: 'none',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '4px' }}>
            <button
              onClick={() => setIsSaving(false)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#cbd5e1',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSavePose}
              disabled={!poseName.trim()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '6px',
                backgroundColor: poseName.trim() ? '#10b981' : '#64748b',
                border: 'none',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 700,
                cursor: poseName.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              <Check size={14} />
              <span>Confirm & Save</span>
            </button>
          </div>
        </div>
      )}

      {/* Joint Sliders Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '12px',
          maxHeight: '260px',
          overflowY: 'auto',
          paddingRight: '4px',
        }}
      >
        {/* Head: Yaw */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Head Turn (Yaw)</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('head', 1)}°</span>
          </div>
          <input
            type="range"
            min="-50"
            max="50"
            value={getDeg('head', 1)}
            onChange={(e) => handleSliderChange('head', 1, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Head: Pitch (Chin nod) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Chin Nod (Pitch)</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('head', 0)}°</span>
          </div>
          <input
            type="range"
            min="-25"
            max="25"
            value={getDeg('head', 0)}
            onChange={(e) => handleSliderChange('head', 0, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Torso Lean */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Torso Lean</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('spineUpper', 2)}°</span>
          </div>
          <input
            type="range"
            min="-18"
            max="18"
            value={getDeg('spineUpper', 2)}
            onChange={(e) => handleSliderChange('spineUpper', 2, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Left Arm: Abduction / Spread */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Left Arm Spread</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('leftUpperArm', 2)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={getDeg('leftUpperArm', 2)}
            onChange={(e) => handleSliderChange('leftUpperArm', 2, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Left Elbow: Flexion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Left Elbow Bend</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('leftForearm', 0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="120"
            value={getDeg('leftForearm', 0)}
            onChange={(e) => handleSliderChange('leftForearm', 0, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Right Arm: Abduction / Spread */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Right Arm Spread</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('rightUpperArm', 2)}°</span>
          </div>
          <input
            type="range"
            min="-80"
            max="0"
            value={getDeg('rightUpperArm', 2)}
            onChange={(e) => handleSliderChange('rightUpperArm', 2, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Right Elbow: Flexion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Right Elbow Bend</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('rightForearm', 0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="120"
            value={getDeg('rightForearm', 0)}
            onChange={(e) => handleSliderChange('rightForearm', 0, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Left Knee Bend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Left Knee Bend</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('leftCalf', 0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={getDeg('leftCalf', 0)}
            onChange={(e) => handleSliderChange('leftCalf', 0, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>

        {/* Right Knee Bend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1' }}>
            <span>Right Knee Bend</span>
            <span style={{ color: '#38bdf8', fontWeight: 600 }}>{getDeg('rightCalf', 0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={getDeg('rightCalf', 0)}
            onChange={(e) => handleSliderChange('rightCalf', 0, Number(e.target.value))}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </div>
      </div>

      {/* Saved Custom Poses Section */}
      {savedPoses.length > 0 && (
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '10px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
            My Saved Custom Poses ({savedPoses.length})
          </div>

          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
            {savedPoses.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  onClick={() => {
                    setRotations(p.rotations);
                    onUpdatePoseRotations(p.rotations);
                  }}
                  style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 600, cursor: 'pointer' }}
                  title="Load Pose"
                >
                  {p.name}
                </span>

                <button
                  onClick={() => handleDeletePose(p.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'flex',
                  }}
                  title="Delete Pose"
                >
                  <Trash2 size={12} color="#ef4444" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

