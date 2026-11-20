import React, { useState } from 'react';
import { Sparkles, Camera, Layers } from 'lucide-react';
import { SCENE_CATEGORIES, POSE_DATABASE } from '../data/poses';
import { EnvironmentElement, PoseItem, SceneType } from '../types';
import { PoseCard } from './PoseCard';

interface SceneRecommenderProps {
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
  favorites: string[];
  onToggleFavorite: (poseId: string) => void;
  onOpenEnvironmentScanner?: () => void;
}

export const SceneRecommender: React.FC<SceneRecommenderProps> = ({
  onSelectPose,
  onOpenDetails,
  favorites,
  onToggleFavorite,
  onOpenEnvironmentScanner,
}) => {
  const [selectedScene, setSelectedScene] = useState<SceneType>('cafe');
  const [selectedElement, setSelectedElement] = useState<EnvironmentElement | 'all'>('all');

  const availableElements: { id: EnvironmentElement | 'all'; label: string }[] = [
    { id: 'all', label: 'All Elements' },
    { id: 'bench', label: '🪑 Bench / Chair' },
    { id: 'wall', label: '🧱 Wall to Lean On' },
    { id: 'stairs', label: '🪜 Stairs / Steps' },
    { id: 'railing', label: '🛡️ Railing' },
    { id: 'open_space', label: '🚶 Open Space' },
    { id: 'table', label: '☕ Table' },
  ];

  // Filter poses by selected scene and optional element
  const recommendedPoses = POSE_DATABASE.filter((pose) => {
    const matchesScene = pose.sceneCompat.includes(selectedScene);
    if (!matchesScene) return false;
    if (selectedElement !== 'all') {
      return pose.suitableElements?.includes(selectedElement as EnvironmentElement);
    }
    return true;
  });

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Hero Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <div style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 700,
            color: '#60a5fa',
          }}>
            <Sparkles size={14} />
            <span>Scene-Aware Posing</span>
          </div>
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
          Where Are You Taking Photos?
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '650px' }}>
          Select your surroundings and available props. PoseMate AI matches natural poses that interact harmoniously with your background.
        </p>
      </div>

      {/* AI Surroundings Scanner Callout Banner */}
      {onOpenEnvironmentScanner && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(59, 130, 246, 0.15))',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a855f7, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}>
              <Camera size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>
                Want AI to automatically detect your surroundings?
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Point your camera or upload a photo of your environment to detect motorcycles, stairs, walls, benches & lighting.
              </div>
            </div>
          </div>
          <button
            onClick={onOpenEnvironmentScanner}
            className="btn-primary"
            style={{
              background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
              padding: '10px 18px',
              fontSize: '13px',
            }}
          >
            <Sparkles size={16} />
            <span>Launch AI Environment Scanner</span>
          </button>
        </div>
      )}

      {/* Scene Category Pills */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '20px',
      }}>
        {SCENE_CATEGORIES.map((scene) => {
          const isSelected = selectedScene === scene.id;
          return (
            <button
              key={scene.id}
              onClick={() => setSelectedScene(scene.id)}
              style={{
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                border: isSelected ? '1px solid #3b82f6' : '1px solid var(--border-subtle)',
                color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                boxShadow: isSelected ? '0 0 16px rgba(59, 130, 246, 0.3)' : 'none',
              }}
            >
              <span style={{ fontSize: '18px' }}>{scene.icon}</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>{scene.name}</span>
            </button>
          );
        })}
      </div>

      {/* Environmental Elements Filter */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 18px',
        marginBottom: '28px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
          <Layers size={15} />
          <span>Surrounding Props:</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {availableElements.map((elem) => (
            <button
              key={elem.id}
              onClick={() => setSelectedElement(elem.id)}
              style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: selectedElement === elem.id ? '#3b82f6' : 'rgba(255, 255, 255, 0.05)',
                border: selectedElement === elem.id ? '1px solid #60a5fa' : '1px solid var(--border-subtle)',
                color: selectedElement === elem.id ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              {elem.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Poses Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff' }}>
            Recommended Poses for {SCENE_CATEGORIES.find((s) => s.id === selectedScene)?.name}
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', marginLeft: '8px', fontWeight: 500 }}>
              ({recommendedPoses.length} suitable)
            </span>
          </h2>
        </div>

        {recommendedPoses.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--border-subtle)',
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              No poses found matching this specific prop in this scene. Try switching the prop filter to "All Elements".
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '18px',
          }}>
            {recommendedPoses.map((pose) => (
              <PoseCard
                key={pose.id}
                pose={pose}
                isFavorite={favorites.includes(pose.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectPose={onSelectPose}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
