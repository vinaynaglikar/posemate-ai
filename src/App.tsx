import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header, ActiveTab } from './components/Header';
import { LiveCameraCoach } from './components/LiveCameraCoach';
import { ToastContainer, ToastMessage } from './components/Toast';
import { POSE_DATABASE } from './data/poses';
import { CapturedPhoto, PoseItem, PoseMatchResult, UserPreferences } from './types';
import { storage } from './services/storage';
import { photoCritic } from './services/photoCritic';

// Lazy-load heavier secondary tabs and modals for rapid initial camera load
const Pose3DStudioView = lazy(() => import('./components/Pose3DStudioView').then(m => ({ default: m.Pose3DStudioView })));
const EnvironmentScanner = lazy(() => import('./components/EnvironmentScanner').then(m => ({ default: m.EnvironmentScanner })));
const PoseLibrary = lazy(() => import('./components/PoseLibrary').then(m => ({ default: m.PoseLibrary })));
const SceneRecommender = lazy(() => import('./components/SceneRecommender').then(m => ({ default: m.SceneRecommender })));
const AICoachChat = lazy(() => import('./components/AICoachChat').then(m => ({ default: m.AICoachChat })));
const GalleryView = lazy(() => import('./components/GalleryView').then(m => ({ default: m.GalleryView })));
const PoseDetailModal = lazy(() => import('./components/PoseDetailModal').then(m => ({ default: m.PoseDetailModal })));
const PhotoCriticModal = lazy(() => import('./components/PhotoCriticModal').then(m => ({ default: m.PhotoCriticModal })));
const TripodGuideModal = lazy(() => import('./components/TripodGuideModal').then(m => ({ default: m.TripodGuideModal })));
const SettingsModal = lazy(() => import('./components/SettingsModal').then(m => ({ default: m.SettingsModal })));
const OnboardingModal = lazy(() => import('./components/OnboardingModal').then(m => ({ default: m.OnboardingModal })));

export const App: React.FC = () => {
  // Navigation
  const [activeTab, setActiveTab] = useState<ActiveTab>('camera');

  // Core pose state
  const [currentPose, setCurrentPose] = useState<PoseItem>(POSE_DATABASE[0]);
  const [detailModalPose, setDetailModalPose] = useState<PoseItem | null>(null);

  // Storage data
  const [preferences, setPreferences] = useState<UserPreferences>(storage.getPreferences());
  const [favorites, setFavorites] = useState<string[]>(storage.getFavorites());
  const [capturedPhotos, setCapturedPhotos] = useState<CapturedPhoto[]>([]);

  // Capture & Critic Modal
  const [activePhotoReview, setActivePhotoReview] = useState<CapturedPhoto | null>(null);
  const [isTripodGuideOpen, setIsTripodGuideOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('posemate_onboarding_completed');
    } catch {
      return false;
    }
  });

  const handleDismissOnboarding = () => {
    try {
      localStorage.setItem('posemate_onboarding_completed', 'true');
    } catch (e) {
      console.warn(e);
    }
    setShowOnboarding(false);
  };

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initial load of photos from IndexedDB
  useEffect(() => {
    storage.getCapturedPhotos().then((photos) => {
      setCapturedPhotos(photos);
    });
  }, []);

  // Sync preferences with DOM theme & contrast
  useEffect(() => {
    storage.savePreferences(preferences);
    if (preferences.highContrast) {
      document.body.classList.add('high-contrast-mode');
    } else {
      document.body.classList.remove('high-contrast-mode');
    }
  }, [preferences]);

  // Handle pose selection from any view
  const handleSelectPose = (pose: PoseItem) => {
    setCurrentPose(pose);
    setActiveTab('camera');
  };

  // Handle favorite toggle
  const handleToggleFavorite = (poseId: string) => {
    storage.toggleFavorite(poseId);
    setFavorites(storage.getFavorites());
  };

  // Handle photo captured from camera
  const handlePhotoCaptured = async (
    imageDataUrl: string,
    matchResult: PoseMatchResult,
    thumbnailUrl?: string
  ) => {
    // Run AI Photo Critic analysis
    const criticResult = await photoCritic.analyzePhoto(imageDataUrl, currentPose, matchResult);

    const newPhoto: CapturedPhoto = {
      id: `photo-${Date.now()}`,
      dataUrl: imageDataUrl,
      thumbnailUrl: thumbnailUrl || imageDataUrl,
      timestamp: Date.now(),
      poseId: currentPose.id,
      poseName: currentPose.name,
      matchResult,
      criticResult,
    };

    // Save to IndexedDB
    const saved = await storage.saveCapturedPhoto(newPhoto);
    if (saved) {
      const updated = await storage.getCapturedPhotos();
      setCapturedPhotos(updated);
    } else {
      showToast('Could not save photo to storage', 'error');
    }

    // Show Photo Critic Review Modal
    setActivePhotoReview(newPhoto);
  };

  // Delete captured photo
  const handleDeletePhoto = async (photoId: string) => {
    const success = await storage.deletePhoto(photoId);
    if (success) {
      const updated = await storage.getCapturedPhotos();
      setCapturedPhotos(updated);
      showToast('Photo deleted', 'info');
    }
    if (activePhotoReview?.id === photoId) {
      setActivePhotoReview(null);
    }
  };

  // Clear all captured photos
  const handleClearAllPhotos = async () => {
    const success = await storage.clearAllPhotos();
    if (success) {
      setCapturedPhotos([]);
      setActivePhotoReview(null);
      showToast('All photos cleared from gallery', 'info');
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
    }}>
      {/* Top Navigation Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'settings') {
            setIsSettingsOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        isCameraActive={activeTab === 'camera'}
        favoritesCount={favorites.length}
      />

      {/* Main Content Area */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {activeTab === 'camera' && (
          <LiveCameraCoach
            currentPose={currentPose}
            onPoseChange={setCurrentPose}
            onPhotoCaptured={handlePhotoCaptured}
            preferences={preferences}
            onOpenTripodGuide={() => setIsTripodGuideOpen(true)}
            isReviewOpen={!!activePhotoReview}
          />
        )}

        <Suspense
          fallback={
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '360px',
              gap: '12px',
              color: 'var(--text-muted)',
              fontSize: '13px',
            }}>
              <span>Loading view...</span>
            </div>
          }
        >
          {activeTab === 'avatar3d' && (
            <Pose3DStudioView
              currentPose={currentPose}
              onApplyPoseToCamera={handleSelectPose}
            />
          )}

          {activeTab === 'environment' && (
            <EnvironmentScanner
              onSelectPose={handleSelectPose}
              onOpenDetails={setDetailModalPose}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'library' && (
            <PoseLibrary
              onSelectPose={handleSelectPose}
              onOpenDetails={setDetailModalPose}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'scenes' && (
            <SceneRecommender
              onSelectPose={handleSelectPose}
              onOpenDetails={setDetailModalPose}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onOpenEnvironmentScanner={() => setActiveTab('environment')}
            />
          )}

          {activeTab === 'chat' && (
            <AICoachChat
              onSelectPose={handleSelectPose}
              onOpenDetails={setDetailModalPose}
            />
          )}

          {activeTab === 'gallery' && (
            <GalleryView
              photos={capturedPhotos}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onDeletePhoto={handleDeletePhoto}
              onClearAllPhotos={handleClearAllPhotos}
              onViewPhotoCritic={(photo) => setActivePhotoReview(photo)}
              onSelectPose={handleSelectPose}
              onOpenDetails={setDetailModalPose}
            />
          )}
        </Suspense>
      </main>

      {/* Lazy Modals */}
      <Suspense fallback={null}>
        {/* Pose Detail Modal */}
        {detailModalPose && (
          <PoseDetailModal
            pose={detailModalPose}
            onClose={() => setDetailModalPose(null)}
            onSelectPose={handleSelectPose}
            onOpenTripodGuide={() => {
              setDetailModalPose(null);
              setIsTripodGuideOpen(true);
            }}
          />
        )}

        {/* Photo Critic Modal */}
        {activePhotoReview && (
          <PhotoCriticModal
            photo={activePhotoReview}
            pose={currentPose}
            onClose={() => setActivePhotoReview(null)}
            onRetake={() => {
              setActivePhotoReview(null);
              setActiveTab('camera');
            }}
            onSaveToGallery={async (photo) => {
              // Idempotent save in IndexedDB
              const success = await storage.saveCapturedPhoto(photo);
              if (success) {
                const updated = await storage.getCapturedPhotos();
                setCapturedPhotos(updated);
                showToast('Photo saved to your gallery!', 'success');
              } else {
                showToast('Failed to save photo to gallery', 'error');
              }
            }}
          />
        )}

        {/* Tripod & Camera Placement Assistant */}
        {isTripodGuideOpen && (
          <TripodGuideModal onClose={() => setIsTripodGuideOpen(false)} />
        )}

        {/* Settings Modal */}
        {isSettingsOpen && (
          <SettingsModal
            preferences={preferences}
            onUpdatePreferences={setPreferences}
            onClose={() => setIsSettingsOpen(false)}
          />
        )}

        {/* 3-Step First-Time Onboarding Modal */}
        {showOnboarding && (
          <OnboardingModal onDismiss={handleDismissOnboarding} />
        )}
      </Suspense>

      {/* Non-blocking Toast Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
