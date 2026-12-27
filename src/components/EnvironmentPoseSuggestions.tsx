import React, { useState } from 'react';
import { EnvironmentSetting, PhotographyPose3D } from '../types/avatar3D';
import { PHOTOGRAPHY_3D_POSES } from '../data/photographyPoses3D';
import { MapPin, ArrowRight, Waves, Trees, Building2, Mountain, Compass, Sun } from 'lucide-react';

export interface EnvironmentPoseSuggestionsProps {
  currentEnvironment?: EnvironmentSetting;
  selectedPose: PhotographyPose3D;
  onSelectPose: (pose: PhotographyPose3D) => void;
  className?: string;
}

export const EnvironmentPoseSuggestions: React.FC<EnvironmentPoseSuggestionsProps> = ({
  currentEnvironment = 'beach',
  selectedPose,
  onSelectPose,
  className = '',
}) => {
  const [activeEnv, setActiveEnv] = useState<EnvironmentSetting>(currentEnvironment);

  const environments: { id: EnvironmentSetting; label: string; icon: React.ReactNode; description: string }[] = [
    {
      id: 'beach',
      label: 'Beach & shore',
      icon: <Waves size={16} strokeWidth={1.5} />,
      description: 'Open horizon, coastline, and golden-hour light.',
    },
    {
      id: 'garden',
      label: 'Garden & park',
      icon: <Trees size={16} strokeWidth={1.5} />,
      description: 'Greenery, shaded paths, and park seating.',
    },
    {
      id: 'building',
      label: 'Architecture',
      icon: <Building2 size={16} strokeWidth={1.5} />,
      description: 'Facades, brick textures, doorways, and leading lines.',
    },
    {
      id: 'mountain',
      label: 'Overlook',
      icon: <Mountain size={16} strokeWidth={1.5} />,
      description: 'Wide panoramic viewpoints and elevated terrain.',
    },
    {
      id: 'street',
      label: 'City street',
      icon: <Compass size={16} strokeWidth={1.5} />,
      description: 'Crosswalks, storefronts, and cafe sidewalks.',
    },
    {
      id: 'balcony',
      label: 'Terrace',
      icon: <Sun size={16} strokeWidth={1.5} />,
      description: 'Railings, skyline views, and afternoon light.',
    },
  ];

  const matchingPoses = PHOTOGRAPHY_3D_POSES.filter((p) =>
    p.suggestedEnvironments.includes(activeEnv)
  );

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
        <MapPin size={16} strokeWidth={1.5} color="var(--text-muted)" />
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
            Surroundings suggestions
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Poses suited to your current setting
          </div>
        </div>
      </div>

      {/* Environment Selector */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {environments.map((env) => {
          const isActive = activeEnv === env.id;
          return (
            <button
              key={env.id}
              type="button"
              onClick={() => setActiveEnv(env.id)}
              style={{
                height: '32px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 500,
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-raised)' : 'var(--bg-primary)',
                border: isActive ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)', display: 'inline-flex' }}>
                {env.icon}
              </span>
              <span>{env.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Environment Description */}
      <div
        style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          padding: '10px 12px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-primary)',
          borderLeft: '2px solid var(--accent)',
        }}
      >
        {environments.find((e) => e.id === activeEnv)?.description}
      </div>

      {/* Suggested Poses */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
        {matchingPoses.map((pose) => {
          const isSelected = pose.id === selectedPose.id;
          return (
            <button
              key={pose.id}
              type="button"
              onClick={() => onSelectPose(pose)}
              style={{
                padding: '12px',
                borderRadius: '8px',
                border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                backgroundColor: isSelected ? 'var(--bg-raised)' : 'var(--bg-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 500, color: isSelected ? 'var(--accent)' : 'var(--text-primary)' }}>
                  {pose.name}
                </span>
                <span className="mono-num" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {pose.shotType}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {pose.environmentRationale}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                  marginTop: '4px',
                }}
              >
                <span>{isSelected ? 'Active on 3D figure' : 'Preview in 3D'}</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
