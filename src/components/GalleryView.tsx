import React, { useState } from 'react';
import { Image, Bookmark, Trash2, Download, Eye, Camera } from 'lucide-react';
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
    <div style={{ padding: '24px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
      {/* Sub-Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        borderBottom: '1px solid var(--hairline)',
        paddingBottom: '16px',
        marginBottom: '24px',
      }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setActiveSubTab('photos')}
            className={`pm-chip ${activeSubTab === 'photos' ? 'active' : ''}`}
            style={{ height: '36px', padding: '0 14px' }}
          >
            <Image size={16} strokeWidth={1.5} color={activeSubTab === 'photos' ? 'var(--accent)' : 'var(--text-muted)'} />
            <span>Captured photos</span>
            <span className="mono-num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {photos.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('favorites')}
            className={`pm-chip ${activeSubTab === 'favorites' ? 'active' : ''}`}
            style={{ height: '36px', padding: '0 14px' }}
          >
            <Bookmark size={16} strokeWidth={1.5} color={activeSubTab === 'favorites' ? 'var(--accent)' : 'var(--text-muted)'} />
            <span>Saved poses</span>
            <span className="mono-num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {favoritePoses.length}
            </span>
          </button>
        </div>

        {activeSubTab === 'photos' && photos.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (confirm('Clear all captured photos from this browser?')) {
                onClearAllPhotos();
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              height: '32px',
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--negative)',
              padding: '0 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--negative-subtle)',
              border: '1px solid var(--negative-border)',
            }}
          >
            <Trash2 size={14} strokeWidth={1.5} />
            <span>Clear gallery</span>
          </button>
        )}
      </div>

      {/* Captured Photos */}
      {activeSubTab === 'photos' && (
        <>
          {photos.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '56px 24px',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '12px',
              border: '1px solid var(--hairline)',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-raised)',
                border: '1px solid var(--hairline)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <Camera size={20} strokeWidth={1.5} color="var(--text-muted)" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
                No captured photos yet
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '380px', margin: '0 auto' }}>
                Open Live coach, align with a target pose, and capture a shot to review it here.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
            }}>
              {photos.map((item) => (
                <article
                  key={item.id}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: '16px',
                    padding: '8px',
                    border: '1px solid var(--hairline)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    onClick={() => onViewPhotoCritic(item)}
                    style={{
                      height: '232px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--bg-deep)',
                      position: 'relative',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={item.thumbnailUrl || item.dataUrl}
                      alt={item.poseName || 'Captured pose'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />

                    {item.criticResult && (
                      <div
                        className="mono-num"
                        style={{
                          position: 'absolute',
                          top: '8px',
                          left: '8px',
                          backgroundColor: 'var(--bg-hud)',
                          borderRadius: '6px',
                          padding: '2px 8px',
                          fontSize: '12px',
                          fontWeight: 500,
                          color: 'var(--positive)',
                          border: '1px solid var(--positive-border)',
                        }}
                      >
                        {item.criticResult.overallScore}/100
                      </div>
                    )}
                  </div>

                  <div style={{ padding: '12px 8px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.poseName || 'Custom shot'}
                      </div>
                      <div className="mono-num" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {new Date(item.timestamp).toLocaleDateString()}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={() => onViewPhotoCritic(item)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-raised)',
                          border: '1px solid var(--hairline)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-primary)',
                        }}
                        title="Open Photo Critic"
                        aria-label="Open Photo Critic"
                      >
                        <Eye size={15} strokeWidth={1.5} />
                      </button>

                      <button
                        type="button"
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
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--hairline)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-secondary)',
                        }}
                        title="Download"
                        aria-label="Download photo"
                      >
                        <Download size={15} strokeWidth={1.5} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeletePhoto(item.id)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--hairline)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--negative)',
                        }}
                        title="Delete"
                        aria-label="Delete photo"
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {/* Saved Poses */}
      {activeSubTab === 'favorites' && (
        <>
          {favoritePoses.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '56px 24px',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '12px',
              border: '1px solid var(--hairline)',
            }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                No saved poses yet. Bookmark any pose in the library to keep it here.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(276px, 1fr))',
              gap: '16px',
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
