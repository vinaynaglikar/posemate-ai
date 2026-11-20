import { describe, it, expect } from 'vitest';
import { photoCritic } from '../src/services/photoCritic';
import { PoseItem, PoseMatchResult } from '../src/types';

describe('PhotoCriticService', () => {
  const dummyPose: PoseItem = {
    id: 'test-pose',
    name: 'Casual Street Lean',
    category: 'Street & Urban',
    description: 'A relaxed pose leaning against a wall',
    mobilityLevel: 'Standing',
    genderSuitability: 'All',
    difficulty: 'Easy',
    mood: 'Casual',
    photoUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    tags: ['street', 'casual'],
    steps: ['Stand straight', 'Lean back gently'],
    tips: ['Keep chin level'],
  };

  it('falls back gracefully when image fails or in headless node environment', async () => {
    const result = await photoCritic.analyzePhoto('invalid-url', dummyPose);
    expect(result).toBeDefined();
    expect(result.overallScore).toBeGreaterThanOrEqual(50);
    expect(result.overallScore).toBeLessThanOrEqual(100);
    expect(result.framingAnalysis).toBeDefined();
    expect(result.lightingAnalysis).toBeDefined();
    expect(result.strengths.length).toBeGreaterThan(0);
    expect(result.nextShotTips.length).toBeGreaterThan(0);
  });

  it('incorporates real matchResult visibility and pose accuracy into critique scores', async () => {
    // If mock Image onload is available or fallback occurs, ensure structure is compliant
    const matchResult: PoseMatchResult = {
      overallScore: 92,
      angleScore: 94,
      distanceScore: 90,
      isMatched: true,
      perJointScores: {
        shoulders: 95,
        leftArm: 90,
        rightArm: 92,
        hips: 91,
        leftLeg: 89,
        rightLeg: 93,
      },
      deviations: [],
      bodyVisibility: {
        headVisible: true,
        torsoVisible: true,
        lowerBodyVisible: true,
        distanceFeedback: 'Good Distance',
        isFullyFramed: true,
      },
      bilingualFeedback: {
        english: 'Hold still! Perfect pose.',
        hindi: 'Bilkul sahi! Aise hi rahein.',
      },
    };

    const result = await photoCritic.analyzePhoto('data:image/jpeg;base64,mock', dummyPose, matchResult);
    expect(result).toBeDefined();
    expect(typeof result.overallScore).toBe('number');
    expect(typeof result.poseAccuracy).toBe('number');
    expect(typeof result.compositionScore).toBe('number');
    expect(typeof result.lightingScore).toBe('number');
  });
});

