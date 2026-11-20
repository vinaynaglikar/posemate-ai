import React, { useState } from 'react';
import { Image, Bookmark, Trash2, Download, Eye, Sparkles, Camera } from 'lucide-react';
import { CapturedPhoto, PoseItem } from '../types';
import { POSE_DATABASE } from '../data/poses';
import { PoseCard } from './PoseCard';

interface GalleryViewProps {
  photos: CapturedPhoto[];
  favorites: string[];
  onToggleFavorite: (poseId: string) => void;
  onDeletePhoto: (photoId: string) => void;
  onClearAllPhotos: () => void;
  onViewPhotoCritic: (photo: CapturedPhoto) => void;
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  photos,
  favorites,
  onToggleFavorite,
  onDeletePhoto,
  onClearAllPhotos,
  onViewPhotoCritic,
  onSelectPose,
  onOpenDetails,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'photos' | 'favorites'>('photos');

  const favoritePoses = POSE_DATABASE.filter((p) => favorites.includes(p.id));

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Sub-Tabs: Photos vs Favorites */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '16px',
        marginBottom: '24px',
      }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveSubTab('photos')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: '14px',
              fontWeight: 600,
              backgroundColor: activeSubTab === 'photos' ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
              color: activeSubTab === 'photos' ? '#ffffff' : 'var(--text-secondary)',
              border: activeSubTab === 'photos' ? '1px solid #3b82f6' : '1px solid transparent',
            }}
          >
            <Image size={16} />
            <span>Captured Photos ({photos.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('favorites')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: '14px',
              fontWeight: 600,
              backgroundColor: activeSubTab === 'favorites' ? 'rgba(236, 72, 153, 0.2)' : 'transparent',
              color: activeSubTab === 'favorites' ? '#ffffff' : 'var(--text-secondary)',
              border: activeSubTab === 'favorites' ? '1px solid #ec4899' : '1px solid transparent',
            }}
          >
            <Bookmark size={16} />
            <span>Saved Poses ({favoritePoses.length})</span>
          </button>
        </div>

        {activeSubTab === 'photos' && photos.length > 0 && (
          <button
            onClick={() => {
              if (confirm('Clear all captured photos from this browser?')) {
                onClearAllPhotos();
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: '#f87171',
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
            }}
          >
            <Trash2 size={14} />
            <span>Clear Gallery</span>
          </button>
        )}
      </div>

      {/* Captured Photos View */}
      {activeSubTab === 'photos' && (
        <>
          {photos.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--border-subtle)',
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <Camera size={28} color="var(--text-muted)" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                No Captured Photos Yet
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 20px' }}>
                Open the Live Camera Coach, align your body with a target pose, and take your first photograph!
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '18px',
            }}>
              {photos.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    onClick={() => onViewPhotoCritic(item)}
                    style={{
                      height: '240px',
                      backgroundColor: '#05070b',
                      position: 'relative',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={item.thumbnailUrl || item.dataUrl}
                      alt={item.poseName || 'Captured Pose'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />

                    {/* AI Score Badge */}
                    {item.criticResult && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        backdropFilter: 'blur(6px)',
                        borderRadius: 'var(--radius-full)',
                        padding: '3px 10px',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#34d399',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                      }}>
                        <Sparkles size={12} />
                        <span>{item.criticResult.overallScore}/100</span>
                      </div>
                    )}
                  </div>

                  <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>
                        {item.poseName || 'Custom Shot'}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {new Date(item.timestamp).toLocaleDateString()}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        onClick={() => onViewPhotoCritic(item)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(59, 130, 246, 0.15)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#60a5fa',
                        }}
                        title="View AI Critique"
                      >
                        <Eye size={15} />
                      </button>

                      <button
                        onClick={() => {
                          const a = document.createElement('a');
                          a.href = item.dataUrl;
                          a.download = `PoseMate_${item.id}.jpg`;
                          a.click();
                        }}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-secondary)',
                        }}
                        title="Download"
                      >
                        <Download size={15} />
                      </button>

                      <button
                        onClick={() => onDeletePhoto(item.id)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#f87171',
                        }}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Saved Favorite Poses View */}
      {activeSubTab === 'favorites' && (
        <>
          {favoritePoses.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--border-subtle)',
            }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                You haven't bookmarked any favorite poses yet. Click the bookmark icon on any pose in the library!
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '18px',
            }}>
              {favoritePoses.map((pose) => (
                <PoseCard
                  key={pose.id}
                  pose={pose}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  onSelectPose={onSelectPose}
                  onOpenDetails={onOpenDetails}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
