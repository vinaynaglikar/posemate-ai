import React, { useState } from 'react';
import {
  Camera,
  Layers,
  Coffee,
  Building2,
  Waves,
  Trees,
  Landmark,
  Footprints,
  Square,
  Home,
  Aperture,
  Utensils,
  Flower2,
  Mountain,
  ScanLine,
} from 'lucide-react';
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

const SCENE_ICONS: Record<SceneType, React.ReactNode> = {
  cafe: <Coffee size={16} strokeWidth={1.5} />,
  street: <Building2 size={16} strokeWidth={1.5} />,
  beach: <Waves size={16} strokeWidth={1.5} />,
  park: <Trees size={16} strokeWidth={1.5} />,
  landmark: <Landmark size={16} strokeWidth={1.5} />,
  staircase: <Footprints size={16} strokeWidth={1.5} />,
  wall: <Square size={16} strokeWidth={1.5} />,
  indoor: <Home size={16} strokeWidth={1.5} />,
  studio: <Aperture size={16} strokeWidth={1.5} />,
  restaurant: <Utensils size={16} strokeWidth={1.5} />,
  garden: <Flower2 size={16} strokeWidth={1.5} />,
  outdoor: <Mountain size={16} strokeWidth={1.5} />,
};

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
    { id: 'all', label: 'All props' },
    { id: 'bench', label: 'Bench or chair' },
    { id: 'wall', label: 'Wall' },
    { id: 'stairs', label: 'Stairs' },
    { id: 'railing', label: 'Railing' },
    { id: 'open_space', label: 'Open space' },
    { id: 'table', label: 'Table' },
  ];

  const recommendedPoses = POSE_DATABASE.filter((pose) => {
    const matchesScene = pose.sceneCompat.includes(selectedScene);
    if (!matchesScene) return false;
    if (selectedElement !== 'all') {
      return pose.suitableElements?.includes(selectedElement as EnvironmentElement);
    }
    return true;
  });

  const activeSceneName = SCENE_CATEGORIES.find((s) => s.id === selectedScene)?.name;

  return (
    <div style={{ padding: '24px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Scene pose finder
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '600px' }}>
          Pick your setting and available props to filter poses that work naturally with the space around you.
        </p>
      </div>

      {/* Scanner Callout */}
      {onOpenEnvironmentScanner && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline)',
          borderRadius: '12px',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-raised)',
              border: '1px solid var(--hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
              flexShrink: 0,
            }}>
              <Camera size={18} strokeWidth={1.5} />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
                Detect props from a photo of your location
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Point your camera or upload a background shot to identify walls, stairs, benches, and light direction.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenEnvironmentScanner}
            className="btn-secondary"
          >
            <ScanLine size={16} strokeWidth={1.5} />
            <span>Open scene scanner</span>
          </button>
        </div>
      )}

      {/* Scene Categories */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '16px',
      }}>
        {SCENE_CATEGORIES.map((scene) => {
          const isSelected = selectedScene === scene.id;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSelectedScene(scene.id)}
              className={`pm-chip ${isSelected ? 'active' : ''}`}
              style={{ flexShrink: 0, height: '36px', padding: '0 12px' }}
            >
              <span style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)', display: 'inline-flex' }}>
                {SCENE_ICONS[scene.id] || <Layers size={16} strokeWidth={1.5} />}
              </span>
              <span>{scene.name}</span>
            </button>
          );
        })}
      </div>

      {/* Surrounding Props Filter */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--hairline)',
        borderRadius: '12px',
        padding: '12px 16px',
        marginBottom: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>
          <Layers size={16} strokeWidth={1.5} />
          <span>Props</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {availableElements.map((elem) => {
            const isSelected = selectedElement === elem.id;
            return (
              <button
                key={elem.id}
                type="button"
                onClick={() => setSelectedElement(elem.id)}
                className={`pm-chip ${isSelected ? 'active' : ''}`}
                style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
              >
                {elem.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Recommended Poses Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
            {activeSceneName}{' '}
            <span className="mono-num" style={{ fontSize: '13px', color: 'var(--text-muted)', marginLeft: '6px' }}>
              {recommendedPoses.length}
            </span>
          </h2>
        </div>

        {recommendedPoses.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px 24px',
            backgroundColor: 'var(--bg-card)',
            borderRadius: '12px',
            border: '1px solid var(--hairline)',
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              No poses match this prop in {activeSceneName}. Switch props to All props to see every option.
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(276px, 1fr))',
            gap: '16px',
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
