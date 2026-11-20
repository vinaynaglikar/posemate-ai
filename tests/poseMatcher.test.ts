import { describe, it, expect } from 'vitest';
import { poseMatcher } from '../src/services/poseMatcher';
import { POSE_DATABASE } from '../src/data/poses';
import { LandmarkPoint } from '../src/types';

describe('PoseMatcherService', () => {
  it('normalizes shoulder tilt to [-90, 90] and prevents ±180° shoulder collapse bug', () => {
    // In real MediaPipe output, subject facing camera:
    // leftShoulder (11) is on image right (larger x: 0.58)
    // rightShoulder (12) is on image left (smaller x: 0.42)
    const leftShoulder: LandmarkPoint = { x: 0.58, y: 0.30 };
    const rightShoulder: LandmarkPoint = { x: 0.42, y: 0.30 };

    // When shoulders are level, tilt must be 0° (NOT 180° or -180°)
    const tilt = poseMatcher.calculateTilt(leftShoulder, rightShoulder);
    expect(tilt).toBeCloseTo(0, 1);
  });

  it('correctly calculates positive and negative shoulder tilt angles within [-90, 90]', () => {
    // Left shoulder slightly lifted (smaller y)
    const leftLifted: LandmarkPoint = { x: 0.58, y: 0.28 };
    const rightShoulder: LandmarkPoint = { x: 0.42, y: 0.30 };
    const tiltLifted = poseMatcher.calculateTilt(leftLifted, rightShoulder);
    expect(tiltLifted).toBeLessThan(0);
    expect(tiltLifted).toBeGreaterThan(-45);

    // Right shoulder slightly lifted (smaller y)
    const leftLowered: LandmarkPoint = { x: 0.58, y: 0.32 };
    const tiltLowered = poseMatcher.calculateTilt(leftLowered, rightShoulder);
    expect(tiltLowered).toBeGreaterThan(0);
    expect(tiltLowered).toBeLessThan(45);
  });

  it('correctly calculates joint angles between three vertices', () => {
    const a: LandmarkPoint = { x: 0.5, y: 0.2 };
    const b: LandmarkPoint = { x: 0.5, y: 0.4 };
    const c: LandmarkPoint = { x: 0.7, y: 0.4 };

    // Right angle (90 degrees)
    const angle = poseMatcher.calculateAngle(a, b, c);
    expect(angle).toBeCloseTo(90, 1);
  });

  it('returns zero score and prompting message when no landmarks detected', () => {
    const targetPose = POSE_DATABASE[0];
    const result = poseMatcher.match([], targetPose, 'Balanced');
    expect(result.overallScore).toBe(0);
    expect(result.isMatched).toBe(false);
    expect(result.primaryCorrection).toContain('Step into camera view');
  });

  it('translates cues into Hindi when Hindi language is requested', () => {
    const englishCue = 'Step into camera view so your body is visible.';
    const hindiCue = poseMatcher.getLocalizedCue(englishCue, 'hi');
    expect(hindiCue).toContain('कैमरा के सामने आएं');

    const perfectEnglish = 'Looking stunning! Hold still for the camera.';
    const perfectHindi = poseMatcher.getLocalizedCue(perfectEnglish, 'hi');
    expect(perfectHindi).toContain('कैमरा के लिए स्थिर रहें');
  });

  it('handles sensitivity thresholds accurately', () => {
    const targetPose = POSE_DATABASE[0];
    // Create synthetic full-body landmarks matching the target ghost outline
    const mockLandmarks: LandmarkPoint[] = new Array(33).fill(null).map((_, i) => {
      const ghost = targetPose.ghostLandmarks.find((g) => g.id === i);
      return {
        x: ghost ? ghost.x : 0.5,
        y: ghost ? ghost.y : 0.5,
        visibility: 0.95,
      };
    });

    const easyResult = poseMatcher.match(mockLandmarks, targetPose, 'Easy');
    expect(easyResult.overallScore).toBeGreaterThanOrEqual(70);

    const balancedResult = poseMatcher.match(mockLandmarks, targetPose, 'Balanced');
    expect(balancedResult.overallScore).toBeGreaterThanOrEqual(75);
  });
});

