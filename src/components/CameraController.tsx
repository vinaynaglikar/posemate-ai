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
    { id: 'threeQuarterLeft', label: '3/4 left', iconDesc: 'Three-quarter portrait perspective' },
    { id: 'threeQuarterRight', label: '3/4 right', iconDesc: 'Opposite three-quarter view' },
    { id: 'sideLeft', label: 'Profile', iconDesc: '90-degree side silhouette' },
    { id: 'back', label: 'Rear', iconDesc: 'Back composition' },
    { id: 'topDown', label: 'High angle', iconDesc: 'Elevated top-down view' },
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
        padding: '12px 16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--hairline)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Compass size={16} strokeWidth={1.5} color="var(--text-muted)" />
        <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)' }}>
          Camera angle
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
        {presets.map((p) => {
          const isActive = activePreset === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPreset(p.id)}
              style={{
                height: '32px',
                padding: '0 10px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 500,
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-raised)' : 'transparent',
                border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
              }}
              title={p.iconDesc}
            >
              {p.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onReset}
          style={{
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '0 10px',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--bg-raised)',
            border: '1px solid var(--hairline)',
            marginLeft: '4px',
          }}
          title="Reset to default 3/4 view"
        >
          <RotateCw size={14} strokeWidth={1.5} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
