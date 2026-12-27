import React from 'react';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette } from '../types/avatar3D';
import { Palette, Activity, Crosshair } from 'lucide-react';

export interface AvatarCustomizerProps {
  currentTheme: AvatarTheme;
  onThemeChange: (theme: AvatarTheme) => void;
  currentSilhouette: BodySilhouette;
  onSilhouetteChange: (silhouette: BodySilhouette) => void;
  displayMode: AvatarDisplayMode;
  onDisplayModeChange: (mode: AvatarDisplayMode) => void;
  className?: string;
}

export const AvatarCustomizer: React.FC<AvatarCustomizerProps> = ({
  currentTheme,
  onThemeChange,
  currentSilhouette,
  onSilhouetteChange,
  displayMode,
  onDisplayModeChange,
  className = '',
}) => {
  const themes: {
    id: AvatarTheme;
    name: string;
    description: string;
    swatch: string;
  }[] = [
    {
      id: 'cyber-neon',
      name: 'Studio Slate',
      description: 'Matte slate mannequin with cool rim light',
      swatch: '#38bdf8',
    },
    {
      id: 'studio-porcelain',
      name: 'Studio Porcelain',
      description: 'Ivory studio figure with warm rim light',
      swatch: '#e59a3c',
    },
    {
      id: 'hologram',
      name: 'Wireframe',
      description: 'Translucent blueprint mesh for joint study',
      swatch: '#22d3ee',
    },
    {
      id: 'noir-silhouette',
      name: 'Noir Silhouette',
      description: 'High-contrast figure with silver edge light',
      swatch: '#a1a1a6',
    },
  ];

  const silhouettes: { id: BodySilhouette; name: string; subtitle: string }[] = [
    { id: 'neutral', name: 'Neutral', subtitle: 'Balanced proportions' },
    { id: 'feminine', name: 'Feminine', subtitle: 'Tapered waist & hip line' },
    { id: 'masculine', name: 'Masculine', subtitle: 'Broader shoulder frame' },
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
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Palette size={16} strokeWidth={1.5} color="var(--text-muted)" />
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
            Avatar appearance
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Display mode, mannequin finish, and proportions
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Visualizer mode
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <button
            type="button"
            onClick={() => onDisplayModeChange('target-pose')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '8px',
              border: displayMode === 'target-pose' ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
              backgroundColor: displayMode === 'target-pose' ? 'var(--bg-raised)' : 'var(--bg-primary)',
              color: displayMode === 'target-pose' ? 'var(--text-primary)' : 'var(--text-secondary)',
              textAlign: 'left',
            }}
          >
            <Crosshair size={16} strokeWidth={1.5} color={displayMode === 'target-pose' ? 'var(--accent)' : 'var(--text-muted)'} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>Target pose</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Demonstrates reference</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onDisplayModeChange('mirror-live')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '8px',
              border: displayMode === 'mirror-live' ? '1px solid var(--positive-border)' : '1px solid var(--hairline)',
              backgroundColor: displayMode === 'mirror-live' ? 'var(--bg-raised)' : 'var(--bg-primary)',
              color: displayMode === 'mirror-live' ? 'var(--text-primary)' : 'var(--text-secondary)',
              textAlign: 'left',
            }}
          >
            <Activity size={16} strokeWidth={1.5} color={displayMode === 'mirror-live' ? 'var(--positive)' : 'var(--text-muted)'} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>Live mirror</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Tracks camera feed</div>
            </div>
          </button>
        </div>
      </div>

      {/* Mannequin material */}
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Mannequin finish
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
          {themes.map((t) => {
            const isSelected = currentTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                  backgroundColor: isSelected ? 'var(--bg-raised)' : 'var(--bg-primary)',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: t.swatch,
                    flexShrink: 0,
                  }}
                />
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Silhouette */}
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Proportions
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {silhouettes.map((s) => {
            const isSelected = currentSilhouette === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSilhouetteChange(s.id)}
                style={{
                  flex: 1,
                  minWidth: '120px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                  backgroundColor: isSelected ? 'var(--bg-raised)' : 'var(--bg-primary)',
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 500 }}>{s.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
