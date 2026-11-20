import React, { useState } from 'react';
import { EnvironmentSetting, PhotographyPose3D } from '../types/avatar3D';
import { PHOTOGRAPHY_3D_POSES } from '../data/photographyPoses3D';
import { MapPin, ArrowRight } from 'lucide-react';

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

  const environments: { id: EnvironmentSetting; label: string; icon: string; description: string }[] = [
    {
      id: 'beach',
      label: 'Beach & Shore',
      icon: '🏖️',
      description: 'Golden hour sand, ocean horizon, soft breeze, and open skies.',
    },
    {
      id: 'garden',
      label: 'Garden & Park',
      icon: '🌳',
      description: 'Lush greenery, floral paths, dappled shade, and park benches.',
    },
    {
      id: 'building',
      label: 'Building & Architecture',
      icon: '🏛️',
      description: 'Modern facades, textured brick, urban doorways, and leading lines.',
    },
    {
      id: 'mountain',
      label: 'Mountain & Viewpoint',
      icon: '🌄',
      description: 'Grand scenic vistas, cliff edges, wind, and wide panoramic backdrops.',
    },
    {
      id: 'street',
      label: 'Street & Urban',
      icon: '🏙️',
      description: 'Crosswalks, dynamic city motion, shopfronts, and cafe curbs.',
    },
    {
      id: 'balcony',
      label: 'Balcony & Terrace',
      icon: '🌇',
      description: 'Elevated golden hour skyline, railings, and intimate lifestyle scenes.',
    },
  ];

  // Filter 3D poses that match the chosen environment
  const matchingPoses = PHOTOGRAPHY_3D_POSES.filter((p) =>
    p.suggestedEnvironments.includes(activeEnv)
  );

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
              backgroundColor: 'rgba(168, 85, 247, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#c084fc',
            }}
          >
            <MapPin size={16} />
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
              Environment-Aware Pose Suggestions
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
              Curated for natural photography in your surroundings
            </div>
          </div>
        </div>
      </div>

      {/* Environment Selector Pills */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'thin',
        }}
      >
        {environments.map((env) => {
          const isActive = activeEnv === env.id;
          return (
            <button
              key={env.id}
              onClick={() => setActiveEnv(env.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#ffffff' : '#cbd5e1',
                backgroundColor: isActive ? 'rgba(168, 85, 247, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                border: isActive ? '1px solid #c084fc' : '1px solid rgba(255, 255, 255, 0.08)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
              }}
            >
              <span>{env.icon}</span>
              <span>{env.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Environment Description */}
      <div
        style={{
          fontSize: '12px',
          color: '#cbd5e1',
          padding: '8px 12px',
          borderRadius: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          borderLeft: '3px solid #c084fc',
        }}
      >
        {environments.find((e) => e.id === activeEnv)?.description}
      </div>

      {/* Suggested Poses for Active Environment */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
        {matchingPoses.map((pose) => {
          const isSelected = pose.id === selectedPose.id;
          return (
            <div
              key={pose.id}
              onClick={() => onSelectPose(pose)}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: isSelected ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                backgroundColor: isSelected ? 'rgba(2, 132, 199, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                boxShadow: isSelected ? '0 0 16px rgba(56, 189, 248, 0.2)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: isSelected ? '#38bdf8' : '#ffffff' }}>
                  {pose.name}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#94a3b8',
                  }}
                >
                  {pose.shotType}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '11px', color: '#94a3b8', lineHeight: 1.4 }}>
                {pose.environmentRationale}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: isSelected ? '#38bdf8' : '#64748b',
                  marginTop: '4px',
                }}
              >
                <span>{isSelected ? '✓ 3D Avatar Demonstrating' : 'Click to Demonstrate in 3D'}</span>
                <ArrowRight size={12} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
