import React, { useState } from 'react';
import { JointRotationAngles, PhotographyPose3D } from '../types/avatar3D';
import { storage } from '../services/storage';
import { Sliders, Save, RotateCcw, Trash2, Check } from 'lucide-react';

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
      description: 'Custom pose with adjusted joint angles.',
      vibe: poseVibe.trim() || 'Custom aesthetic',
      suggestedEnvironments: ['street', 'garden', 'beach', 'building'],
      environmentRationale: 'Custom pose created in the 3D Pose Studio.',
      shotType: 'Full-Body',
      tags: ['custom', 'creative'],
      bodyArrangementText: {
        head: 'Custom head angle and gaze.',
        shoulders: 'Adjusted shoulder lines.',
        armsAndHands: 'Custom arm positioning.',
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

  const sliderConfigs: Array<{
    label: string;
    joint: keyof JointRotationAngles;
    axis: 0 | 1 | 2;
    min: number;
    max: number;
  }> = [
    { label: 'Head turn', joint: 'head', axis: 1, min: -50, max: 50 },
    { label: 'Chin nod', joint: 'head', axis: 0, min: -25, max: 25 },
    { label: 'Torso lean', joint: 'spineUpper', axis: 2, min: -18, max: 18 },
    { label: 'Left arm spread', joint: 'leftUpperArm', axis: 2, min: 0, max: 80 },
    { label: 'Left elbow bend', joint: 'leftForearm', axis: 0, min: 0, max: 120 },
    { label: 'Right arm spread', joint: 'rightUpperArm', axis: 2, min: -80, max: 0 },
    { label: 'Right elbow bend', joint: 'rightForearm', axis: 0, min: 0, max: 120 },
    { label: 'Left knee bend', joint: 'leftCalf', axis: 0, min: 0, max: 80 },
    { label: 'Right knee bend', joint: 'rightCalf', axis: 0, min: 0, max: 80 },
  ];

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--hairline)',
        padding: '16px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={16} strokeWidth={1.5} color="var(--text-muted)" />
          <div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Joint angle editor
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Adjust pose angles and save custom presets
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={handleResetSliders}
            className="btn-secondary"
            style={{ height: '32px', padding: '0 10px', fontSize: '12px' }}
            title="Reset joint angles"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSaving(true)}
            className="btn-primary"
            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
          >
            <Save size={14} strokeWidth={1.5} />
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Save Form */}
      {isSaving && (
        <div
          style={{
            padding: '12px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--accent-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
            Save custom pose
          </div>

          <input
            type="text"
            value={poseName}
            onChange={(e) => setPoseName(e.target.value)}
            placeholder="Pose name"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-primary)',
              fontSize: '13px',
            }}
          />

          <input
            type="text"
            value={poseVibe}
            onChange={(e) => setPoseVibe(e.target.value)}
            placeholder="Style or mood"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-primary)',
              fontSize: '13px',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '4px' }}>
            <button
              type="button"
              onClick={() => setIsSaving(false)}
              className="btn-secondary"
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSavePose}
              disabled={!poseName.trim()}
              className="btn-accent"
              style={{
                height: '32px',
                padding: '0 12px',
                fontSize: '12px',
                opacity: poseName.trim() ? 1 : 0.45,
                cursor: poseName.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              <Check size={14} strokeWidth={1.5} />
              <span>Save pose</span>
            </button>
          </div>
        </div>
      )}

      {/* Joint Sliders */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          maxHeight: '280px',
          overflowY: 'auto',
          paddingRight: '4px',
        }}
      >
        {sliderConfigs.map((cfg) => (
          <div key={`${cfg.joint}-${cfg.axis}`} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <span>{cfg.label}</span>
              <span className="mono-num" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                {getDeg(cfg.joint, cfg.axis)}°
              </span>
            </div>
            <input
              type="range"
              min={cfg.min}
              max={cfg.max}
              value={getDeg(cfg.joint, cfg.axis)}
              onChange={(e) => handleSliderChange(cfg.joint, cfg.axis, Number(e.target.value))}
              style={{ accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
          </div>
        ))}
      </div>

      {/* Saved Custom Poses */}
      {savedPoses.length > 0 && (
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '12px' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Saved custom poses ({savedPoses.length})
          </div>

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {savedPoses.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--hairline)',
                  whiteSpace: 'nowrap',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setRotations(p.rotations);
                    onUpdatePoseRotations(p.rotations);
                  }}
                  style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 500 }}
                  title="Load pose"
                >
                  {p.name}
                </button>

                <button
                  type="button"
                  onClick={() => handleDeletePose(p.id)}
                  style={{ color: 'var(--text-muted)', display: 'flex', padding: '2px' }}
                  title="Delete pose"
                  aria-label={`Delete ${p.name}`}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
