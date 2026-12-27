import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { POSE_DATABASE } from '../data/poses';
import { PoseItem } from '../types';
import { PoseCard } from './PoseCard';

interface PoseLibraryProps {
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
  favorites: string[];
  onToggleFavorite: (poseId: string) => void;
}

export const PoseLibrary: React.FC<PoseLibraryProps> = ({
  onSelectPose,
  onOpenDetails,
  favorites,
  onToggleFavorite,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedMobility, setSelectedMobility] = useState<string>('All');

  const categories = [
    'All',
    'Casual & Everyday',
    'Travel & Landmark',
    'Cafe & Dining',
    'Beach & Outdoor',
    'Street & Urban',
    'Sitting & Low-Movement',
    'Full-Body Portraits',
    'Mirror Selfies',
    'Professional & Corporate',
    'Cinematic & Editorial',
    'Couples & Duo',
    'Fitness & Sports',
  ];

  const filteredPoses = useMemo(() => {
    return POSE_DATABASE.filter((pose) => {
      if (selectedCategory !== 'All' && pose.category !== selectedCategory) {
        return false;
      }
      if (selectedDifficulty !== 'All' && pose.difficulty !== selectedDifficulty) {
        return false;
      }
      if (selectedMobility !== 'All' && pose.mobilityLevel !== selectedMobility) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inName = pose.name.toLowerCase().includes(q);
        const inDesc = pose.description.toLowerCase().includes(q);
        const inVibe = pose.vibe.toLowerCase().includes(q);
        const inTags = pose.tags.some((t) => t.toLowerCase().includes(q));
        const inStyles = pose.styles.some((s) => s.toLowerCase().includes(q));
        if (!inName && !inDesc && !inVibe && !inTags && !inStyles) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedMobility]);

  return (
    <div style={{ padding: '24px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Pose library
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '580px' }}>
          Browse poses by setting, mobility, and difficulty. Open any pose to inspect posture details or start live camera coaching.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '16px',
      }}>
        <div style={{
          flex: '1 1 280px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}>
          <Search
            size={16}
            strokeWidth={1.5}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: '12px', pointerEvents: 'none' }}
          />
          <input
            type="text"
            placeholder="Search poses, settings, or tags"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              height: '40px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              borderRadius: '8px',
              padding: '0 12px 0 36px',
              color: 'var(--text-primary)',
              fontSize: '14px',
            }}
          />
        </div>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          style={{
            height: '40px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--hairline)',
            borderRadius: '8px',
            padding: '0 12px',
            color: 'var(--text-primary)',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          <option value="All">All difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <select
          value={selectedMobility}
          onChange={(e) => setSelectedMobility(e.target.value)}
          aria-label="Filter by mobility"
          style={{
            height: '40px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--hairline)',
            borderRadius: '8px',
            padding: '0 12px',
            color: 'var(--text-primary)',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          <option value="All">All mobility levels</option>
          <option value="Standing">Standing</option>
          <option value="Seated">Seated</option>
          <option value="Gentle / Low Movement">Low movement</option>
        </select>
      </div>

      {/* Category Filter Strip */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '20px',
      }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`pm-chip ${isSelected ? 'active' : ''}`}
              style={{ flexShrink: 0, height: '32px', padding: '0 12px' }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Count */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <span className="mono-num" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
            {filteredPoses.length}
          </span>{' '}
          {filteredPoses.length === 1 ? 'pose' : 'poses'}
        </div>
      </div>

      {/* Poses Grid */}
      {filteredPoses.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '48px 24px',
          backgroundColor: 'var(--bg-card)',
          borderRadius: '12px',
          border: '1px solid var(--hairline)',
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
            No poses match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedDifficulty('All');
              setSelectedMobility('All');
            }}
            className="btn-secondary"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(276px, 1fr))',
          gap: '16px',
        }}>
          {filteredPoses.map((pose) => (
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
  );
};
