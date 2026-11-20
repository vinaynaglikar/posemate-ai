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
      // Category filter
      if (selectedCategory !== 'All' && pose.category !== selectedCategory) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== 'All' && pose.difficulty !== selectedDifficulty) {
        return false;
      }
      // Mobility filter
      if (selectedMobility !== 'All' && pose.mobilityLevel !== selectedMobility) {
        return false;
      }
      // Search query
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
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Hero Title */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
          Explore Poses & Instructions
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '600px' }}>
          Discover natural, camera-ready poses for every occasion. Select any pose to launch live body tracking and camera angle coaching.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '20px',
      }}>
        {/* Search input */}
        <div style={{
          flex: '1 1 300px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}>
          <Search
            size={18}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: '14px', pointerEvents: 'none' }}
          />
          <input
            type="text"
            placeholder="Search poses, vibes, settings (e.g., 'coffee', 'walking', 'seated')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 14px 12px 42px',
              color: '#ffffff',
              fontSize: '14px',
            }}
          />
        </div>

        {/* Difficulty Filter */}
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: '#ffffff',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          <option value="All">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        {/* Mobility Filter */}
        <select
          value={selectedMobility}
          onChange={(e) => setSelectedMobility(e.target.value)}
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: '#ffffff',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          <option value="All">All Mobility Levels</option>
          <option value="Standing">Standing Poses</option>
          <option value="Seated">Seated Poses</option>
          <option value="Gentle / Low Movement">Low Movement Poses</option>
        </select>
      </div>

      {/* Category Pills Carousel */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '14px',
        marginBottom: '24px',
      }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`glass-pill ${isSelected ? 'active' : ''}`}
              style={{
                flexShrink: 0,
                fontSize: '13px',
                padding: '8px 16px',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
          Showing <strong>{filteredPoses.length}</strong> poses
        </div>
      </div>

      {/* Poses Grid */}
      {filteredPoses.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed var(--border-subtle)',
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '12px' }}>
            No poses match your current search or filter combination.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedDifficulty('All');
              setSelectedMobility('All');
            }}
            className="btn-secondary"
            style={{ fontSize: '13px' }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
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
