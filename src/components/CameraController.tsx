import React from 'react';
import { CameraViewPreset } from '../types/avatar3D';
import { RotateCw, Compass } from 'lucide-react';

export interface CameraControllerProps {
  activePreset: CameraViewPreset;
  onSelectPreset: (preset: CameraViewPreset) => void;
  onReset: () => void;
  className?: string;
}

export const CameraController: React.FC<CameraControllerProps> = ({
  activePreset,
  onSelectPreset,
  onReset,
  className = '',
}) => {
  const presets: { id: CameraViewPreset; label: string; iconDesc: string }[] = [
    { id: 'front', label: 'Front', iconDesc: 'Straight frontal view' },
    { id: 'threeQuarterLeft', label: '3/4 Left', iconDesc: 'Classic three-quarter portrait perspective' },
    { id: 'threeQuarterRight', label: '3/4 Right', iconDesc: 'Opposite three-quarter view' },
    { id: 'sideLeft', label: 'Profile', iconDesc: 'Clean 90-degree side silhouette' },
    { id: 'back', label: 'Rear', iconDesc: 'Back composition' },
    { id: 'topDown', label: 'High Angle', iconDesc: 'Elevated cinematic top-down view' },
  ];

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '10px 14px',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Compass size={15} color="#38bdf8" />
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#e2e8f0' }}>3D Camera Angles:</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
        {presets.map((p) => {
          const isActive = activePreset === p.id;
          return (
            <button
              key={p.id}
              onClick={() => onSelectPreset(p.id)}
              style={{
                padding: '5px 10px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#ffffff' : '#94a3b8',
                backgroundColor: isActive ? 'rgba(2, 132, 199, 0.85)' : 'rgba(255, 255, 255, 0.04)',
                border: isActive ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.06)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              title={p.iconDesc}
            >
              {p.label}
            </button>
          );
        })}

        <button
          onClick={onReset}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '5px 10px',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            cursor: 'pointer',
            marginLeft: '4px',
          }}
          title="Reset to Default 3/4 Perspective"
        >
          <RotateCw size={12} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
