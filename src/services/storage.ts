import { CapturedPhoto, PhotoSession, UserPreferences } from '../types';
import { PhotographyPose3D } from '../types/avatar3D';

const PREFS_KEY = 'posemate_user_prefs';
const FAVORITES_KEY = 'posemate_favorite_poses';
const PHOTOS_LEGACY_KEY = 'posemate_captured_photos';
const SESSIONS_KEY = 'posemate_saved_sessions';
const CUSTOM_POSES_KEY = 'posemate_custom_3d_poses';

const DB_NAME = 'posemate_ai_db';
const DB_VERSION = 1;
const PHOTOS_STORE = 'photos';

export const DEFAULT_PREFERENCES: UserPreferences = {
  speechEnabled: true,
  matchSensitivity: 'Balanced',
  showSkeleton: true,
  showGhostOverlay: true,
  showFramingGrid: true,
  autoCaptureOnMatch: true,
  autoCaptureDelaySeconds: 2,
  preferredMobility: 'All',
  highContrast: false,
  theme: 'midnight',
  saveMirroredSelfie: true,
};

/**
 * Open or upgrade the PoseMate IndexedDB database
 */
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(PHOTOS_STORE)) {
        const store = db.createObjectStore(PHOTOS_STORE, { keyPath: 'id' });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error || new Error('Failed to open PoseMate IndexedDB'));
    };
  });
}

/**
 * One-time migration of existing photos from localStorage to IndexedDB
 */
let migrationExecuted = false;
async function migrateLocalStoragePhotos(db: IDBDatabase): Promise<void> {
  if (migrationExecuted) return;
  migrationExecuted = true;

  try {
    const raw = localStorage.getItem(PHOTOS_LEGACY_KEY);
    if (!raw) return;

    const legacyPhotos = JSON.parse(raw);
    if (Array.isArray(legacyPhotos) && legacyPhotos.length > 0) {
      const tx = db.transaction(PHOTOS_STORE, 'readwrite');
      const store = tx.objectStore(PHOTOS_STORE);

      for (const photo of legacyPhotos) {
        if (photo && photo.id) {
          store.put(photo);
        }
      }

      await new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    // Clean up localStorage to free quota
    localStorage.removeItem(PHOTOS_LEGACY_KEY);
  } catch (err) {
    console.warn('One-time photo migration warning:', err);
  }
}

export const storage = {
  // -------------------------------------------------------------
  // User Preferences (kept in localStorage)
  // -------------------------------------------------------------
  getPreferences(): UserPreferences {
    try {
      const data = localStorage.getItem(PREFS_KEY);
      return data ? { ...DEFAULT_PREFERENCES, ...JSON.parse(data) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  },

  savePreferences(prefs: UserPreferences): void {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.warn('Could not save preferences to localStorage:', e);
    }
  },

  // -------------------------------------------------------------
  // Favorites (kept in localStorage)
  // -------------------------------------------------------------
  getFavorites(): string[] {
    try {
      const data = localStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : ['casual-pocket-stroll', 'cafe-warm-mug'];
    } catch {
      return [];
    }
  },

  toggleFavorite(poseId: string): boolean {
    try {
      const favs = this.getFavorites();
      let updated: string[];
      let isFav = false;
      if (favs.includes(poseId)) {
        updated = favs.filter((id) => id !== poseId);
        isFav = false;
      } else {
        updated = [...favs, poseId];
        isFav = true;
      }
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return isFav;
    } catch {
      return false;
    }
  },

  // -------------------------------------------------------------
  // Photos (stored in IndexedDB with Blobs / Data URLs + Thumbnails)
  // -------------------------------------------------------------
  async getCapturedPhotos(): Promise<CapturedPhoto[]> {
    try {
      const db = await openDatabase();
      await migrateLocalStoragePhotos(db);

      return new Promise<CapturedPhoto[]>((resolve, reject) => {
        const tx = db.transaction(PHOTOS_STORE, 'readonly');
        const store = tx.objectStore(PHOTOS_STORE);
        const index = store.index('timestamp');
        const request = index.getAll();

        request.onsuccess = () => {
          // Return photos sorted newest first
          const list = (request.result as CapturedPhoto[]) || [];
          list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          resolve(list);
        };

        request.onerror = () => {
          reject(request.error || new Error('Failed to retrieve photos from IndexedDB'));
        };
      });
    } catch (e) {
      console.error('Error fetching captured photos:', e);
      return [];
    }
  },

  /**
   * Idempotent photo save by ID
   */
  async saveCapturedPhoto(photo: CapturedPhoto): Promise<boolean> {
    try {
      const db = await openDatabase();
      await migrateLocalStoragePhotos(db);

      return new Promise<boolean>((resolve) => {
        const tx = db.transaction(PHOTOS_STORE, 'readwrite');
        const store = tx.objectStore(PHOTOS_STORE);

        // Put is idempotent by keyPath (id)
        const request = store.put(photo);

        request.onsuccess = () => {
          resolve(true);
        };

        request.onerror = () => {
          console.error('Failed to save photo to IndexedDB:', request.error);
          resolve(false);
        };
      });
    } catch (e) {
      console.error('Error in saveCapturedPhoto:', e);
      return false;
    }
  },

  async deletePhoto(photoId: string): Promise<boolean> {
    try {
      const db = await openDatabase();
      return new Promise<boolean>((resolve) => {
        const tx = db.transaction(PHOTOS_STORE, 'readwrite');
        const store = tx.objectStore(PHOTOS_STORE);
        const request = store.delete(photoId);

        request.onsuccess = () => resolve(true);
        request.onerror = () => {
          console.error('Failed to delete photo from IndexedDB:', request.error);
          resolve(false);
        };
      });
    } catch (e) {
      console.error('Error in deletePhoto:', e);
      return false;
    }
  },

  async clearAllPhotos(): Promise<boolean> {
    try {
      const db = await openDatabase();
      return new Promise<boolean>((resolve) => {
        const tx = db.transaction(PHOTOS_STORE, 'readwrite');
        const store = tx.objectStore(PHOTOS_STORE);
        const request = store.clear();

        request.onsuccess = () => resolve(true);
        request.onerror = () => {
          console.error('Failed to clear photos from IndexedDB:', request.error);
          resolve(false);
        };
      });
    } catch (e) {
      console.error('Error in clearAllPhotos:', e);
      return false;
    }
  },

  // -------------------------------------------------------------
  // Sessions (kept in localStorage)
  // -------------------------------------------------------------
  getSessions(): PhotoSession[] {
    try {
      const data = localStorage.getItem(SESSIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveSession(session: PhotoSession): void {
    try {
      const list = this.getSessions().filter((s) => s.id !== session.id);
      localStorage.setItem(SESSIONS_KEY, JSON.stringify([session, ...list]));
    } catch (e) {
      console.warn('Could not save session:', e);
    }
  },

  // -------------------------------------------------------------
  // Custom 3D Poses (Phase 4)
  // -------------------------------------------------------------
  getCustomPoses(): PhotographyPose3D[] {
    try {
      const data = localStorage.getItem(CUSTOM_POSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveCustomPose(pose: PhotographyPose3D): void {
    try {
      const list = this.getCustomPoses().filter((p) => p.id !== pose.id);
      localStorage.setItem(CUSTOM_POSES_KEY, JSON.stringify([pose, ...list]));
    } catch (e) {
      console.warn('Could not save custom pose:', e);
    }
  },

  deleteCustomPose(poseId: string): void {
    try {
      const list = this.getCustomPoses().filter((p) => p.id !== poseId);
      localStorage.setItem(CUSTOM_POSES_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Could not delete custom pose:', e);
    }
  },
};
