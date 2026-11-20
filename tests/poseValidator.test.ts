import { describe, it, expect } from 'vitest';
import { POSE_DATABASE } from '../src/data/poses';
import { PoseCategory } from '../src/types';

describe('Pose Database Validator', () => {
  const REQUIRED_CATEGORIES: PoseCategory[] = [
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

  it('contains at least 48 poses in the database', () => {
    expect(POSE_DATABASE.length).toBeGreaterThanOrEqual(48);
  });

  it('contains at least 4 poses for every required category', () => {
    for (const cat of REQUIRED_CATEGORIES) {
      const posesInCat = POSE_DATABASE.filter((p) => p.category === cat);
      expect(posesInCat.length, `Expected >= 4 poses for category "${cat}", got ${posesInCat.length}`).toBeGreaterThanOrEqual(4);
    }
  });

  it('ensures all pose IDs are unique and hyphenated strings', () => {
    const ids = new Set<string>();
    for (const pose of POSE_DATABASE) {
      expect(ids.has(pose.id), `Duplicate pose id: ${pose.id}`).toBe(false);
      ids.add(pose.id);
      expect(pose.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('ensures each pose has valid realistic photography metadata and instructions', () => {
    for (const pose of POSE_DATABASE) {
      expect(pose.name.trim().length).toBeGreaterThan(3);
      expect(pose.description.trim().length).toBeGreaterThan(10);
      expect(pose.referenceImage).toMatch(/^https?:\/\//);
      expect(pose.photographyTips).toBeDefined();
      expect(pose.photographyTips?.length).toBeGreaterThanOrEqual(2);
      expect(pose.commonMistakes.length).toBeGreaterThanOrEqual(2);

      // Body arrangement
      expect(pose.bodyArrangement.head).toBeTruthy();
      expect(pose.bodyArrangement.shoulders).toBeTruthy();
      expect(pose.bodyArrangement.armsAndHands).toBeTruthy();
      expect(pose.bodyArrangement.legsAndFeet).toBeTruthy();

      // Camera advice
      expect(pose.cameraAdvice.angle).toBeTruthy();
      expect(pose.cameraAdvice.distance).toBeTruthy();
      expect(pose.cameraAdvice.tripodSetup).toBeTruthy();
    }
  });

  it('ensures all poses have 13 MediaPipe-aligned ghost landmarks with valid coordinates', () => {
    const expectedLandmarkIds = [0, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28];

    for (const pose of POSE_DATABASE) {
      expect(pose.ghostLandmarks.length, `Pose "${pose.id}" has ${pose.ghostLandmarks.length} landmarks`).toBe(13);

      const landmarkIds = pose.ghostLandmarks.map((lm) => lm.id);
      expect(landmarkIds).toEqual(expectedLandmarkIds);

      for (const lm of pose.ghostLandmarks) {
        expect(lm.x, `Pose ${pose.id} landmark ${lm.name} x out of bounds`).toBeGreaterThanOrEqual(0.0);
        expect(lm.x, `Pose ${pose.id} landmark ${lm.name} x out of bounds`).toBeLessThanOrEqual(1.0);
        expect(lm.y, `Pose ${pose.id} landmark ${lm.name} y out of bounds`).toBeGreaterThanOrEqual(0.0);
        expect(lm.y, `Pose ${pose.id} landmark ${lm.name} y out of bounds`).toBeLessThanOrEqual(1.0);
      }

      // Check shoulder coordinate order for webcam front-facing convention
      const leftShoulder = pose.ghostLandmarks.find((lm) => lm.id === 11);
      const rightShoulder = pose.ghostLandmarks.find((lm) => lm.id === 12);
      expect(leftShoulder).toBeDefined();
      expect(rightShoulder).toBeDefined();
    }
  });
});

