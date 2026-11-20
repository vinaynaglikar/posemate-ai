import React from 'react';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette } from '../types/avatar3D';
import { Palette, User, Sparkles, Activity, Layers } from 'lucide-react';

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
    badgeColor: string;
    previewBg: string;
    accent: string;
  }[] = [
    {
      id: 'cyber-neon',
      name: 'Cyber Neon',
      description: 'Matte slate mannequin with glowing cyan rim light & visor',
      badgeColor: '#38bdf8',
      previewBg: 'linear-gradient(135deg, #0f172a, #0284c7)',
      accent: '#00f0ff',
    },
    {
      id: 'studio-porcelain',
      name: 'Studio Porcelain',
      description: 'Ivory fashion studio mannequin with warm golden rim light',
      badgeColor: '#f59e0b',
      previewBg: 'linear-gradient(135deg, #f8fafc, #fef08a)',
      accent: '#fbbf24',
    },
    {
      id: 'hologram',
      name: 'Hologram Wireframe',
      description: 'Semi-transparent futuristic cyan blueprint & matrix mesh',
      badgeColor: '#06b6d4',
      previewBg: 'linear-gradient(135deg, #083344, #06b6d4)',
      accent: '#22d3ee',
    },
    {
      id: 'noir-silhouette',
      name: 'Noir Silhouette',
      description: 'Deep high-contrast photography silhouette with silver rim',
      badgeColor: '#94a3b8',
      previewBg: 'linear-gradient(135deg, #020617, #334155)',
      accent: '#e2e8f0',
    },
  ];

  const silhouettes: { id: BodySilhouette; name: string; subtitle: string }[] = [
    { id: 'neutral', name: 'Neutral', subtitle: 'Universal balanced proportions' },
    { id: 'feminine', name: 'Feminine', subtitle: 'Tapered waist & subtle hip curve' },
    { id: 'masculine', name: 'Masculine', subtitle: 'Broad athletic shoulder line' },
  ];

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
          <Palette size={16} />
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
            Avatar Style & Mirror Modes
          </div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>
            Customize avatar aesthetics, body silhouette & live motion tracking
          </div>
        </div>
      </div>

      {/* Mode Switcher: Target Pose vs Live Motion Mirror */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
          Visualizer Mode:
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
          }}
        >
          <button
            onClick={() => onDisplayModeChange('target-pose')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '10px',
              border: displayMode === 'target-pose' ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
              backgroundColor: displayMode === 'target-pose' ? 'rgba(2, 132, 199, 0.25)' : 'rgba(255, 255, 255, 0.03)',
              color: displayMode === 'target-pose' ? '#ffffff' : '#94a3b8',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <Sparkles size={16} color={displayMode === 'target-pose' ? '#38bdf8' : '#64748b'} />
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700 }}>Target Pose</div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Avatar demonstrates photography pose</div>
            </div>
          </button>

          <button
            onClick={() => onDisplayModeChange('mirror-live')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '10px',
              border: displayMode === 'mirror-live' ? '1px solid #10b981' : '1px solid rgba(255, 255, 255, 0.08)',
              backgroundColor: displayMode === 'mirror-live' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.03)',
              color: displayMode === 'mirror-live' ? '#ffffff' : '#94a3b8',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <Activity size={16} color={displayMode === 'mirror-live' ? '#34d399' : '#64748b'} />
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700 }}>Live Motion Mirror</div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Avatar copies your camera movements</div>
            </div>
          </button>
        </div>
      </div>

      {/* Visual Rendering Themes */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
          Studio Avatar Theme:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
          {themes.map((t) => {
            const isSelected = currentTheme === t.id;
            return (
              <div
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  borderRadius: '10px',
                  border: isSelected ? `1px solid ${t.badgeColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.02)',
                  boxShadow: isSelected ? `0 0 12px ${t.badgeColor}33` : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    background: t.previewBg,
                    border: `1px solid ${t.accent}`,
                    flexShrink: 0,
                  }}
                />
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: isSelected ? '#ffffff' : '#cbd5e1' }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Body Silhouette Proportions */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
          Body Silhouette Proportions:
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {silhouettes.map((s) => {
            const isSelected = currentSilhouette === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSilhouetteChange(s.id)}
                style={{
                  flex: 1,
                  minWidth: '120px',
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: isSelected ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: isSelected ? 'rgba(2, 132, 199, 0.25)' : 'rgba(255, 255, 255, 0.03)',
                  color: isSelected ? '#ffffff' : '#cbd5e1',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700 }}>{s.name}</div>
                <div style={{ fontSize: '10px', color: '#64748b' }}>{s.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

