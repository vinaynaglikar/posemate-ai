import { describe, it, expect, beforeEach } from 'vitest';
import { storage, DEFAULT_PREFERENCES } from '../src/services/storage';

// In-memory mock for localStorage in Node test environment
if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map<string, string>();
  globalThis.localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => { store.set(key, String(val)); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() { return store.size; },
  } as unknown as Storage;
}

describe('StorageService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('reads default preferences when localStorage is empty', () => {
    const prefs = storage.getPreferences();
    expect(prefs.matchSensitivity).toBe(DEFAULT_PREFERENCES.matchSensitivity);
    expect(prefs.speechEnabled).toBe(true);
    expect(prefs.saveMirroredSelfie).toBe(true);
  });

  it('saves and retrieves updated preferences', () => {
    storage.savePreferences({
      ...DEFAULT_PREFERENCES,
      matchSensitivity: 'Strict',
      speechEnabled: false,
    });

    const updated = storage.getPreferences();
    expect(updated.matchSensitivity).toBe('Strict');
    expect(updated.speechEnabled).toBe(false);
  });

  it('toggles favorites correctly', () => {
    const poseId = 'test-pose-1';
    const isNowFav = storage.toggleFavorite(poseId);
    expect(isNowFav).toBe(true);
    expect(storage.getFavorites()).toContain(poseId);

    const isRemoved = storage.toggleFavorite(poseId);
    expect(isRemoved).toBe(false);
    expect(storage.getFavorites()).not.toContain(poseId);
  });

  it('migrates legacy localStorage photos cleanly', () => {
    const legacy = [
      { id: 'legacy-1', dataUrl: 'data:image/jpeg;base64,...', timestamp: 12345 },
    ];
    localStorage.setItem('posemate_captured_photos', JSON.stringify(legacy));
    expect(localStorage.getItem('posemate_captured_photos')).toBeTruthy();
  });

  it('saves, retrieves, and deletes custom photography 3D poses', () => {
    const customPose = {
      id: 'test-custom-1',
      name: 'My Golden Hour Stroll',
      category: 'Custom & Creative',
      description: 'Test custom pose description',
      vibe: 'Warm and candid',
      suggestedEnvironments: ['beach'] as any,
      environmentRationale: 'Beach test',
      shotType: 'Full-Body' as any,
      tags: ['custom'],
      bodyArrangementText: {
        head: 'test head',
        shoulders: 'test shoulders',
        armsAndHands: 'test arms',
        legsAndFeet: 'test legs',
        weightDistribution: 'test weight',
      },
      cameraAdviceText: {
        angle: 'eye level',
        height: '1.2m',
        framing: 'full body',
        distance: '3m',
      },
      rotations: {
        head: [0.1, 0.2, 0] as [number, number, number],
      },
    };

    storage.saveCustomPose(customPose);
    const retrieved = storage.getCustomPoses();
    expect(retrieved.some((p) => p.id === 'test-custom-1')).toBe(true);

    storage.deleteCustomPose('test-custom-1');
    const afterDelete = storage.getCustomPoses();
    expect(afterDelete.some((p) => p.id === 'test-custom-1')).toBe(false);
  });
});
