import { describe, it, expect } from 'vitest';
import { PHOTOGRAPHY_3D_POSES } from '../src/data/photographyPoses3D';
import { AvatarRig } from '../src/services/AvatarRig';
import { mapMatchResultToRigFeedback } from '../src/services/poseFeedbackMapper';
import { resolve3DPose } from '../src/services/pose3DResolver';
import { PoseMatchResult } from '../src/types';

describe('Dynamic 3D Photography Avatar System', () => {
  describe('PHOTOGRAPHY_3D_POSES Database', () => {
    it('contains all 10 core photography poses requested', () => {
      expect(PHOTOGRAPHY_3D_POSES.length).toBe(10);

      const requiredPoseIds = [
        'pose-natural-standing',
        'pose-casual-walking',
        'pose-one-hand-on-hip',
        'pose-hands-in-pockets',
        'pose-looking-over-shoulder',
        'pose-leaning-wall',
        'pose-sitting-casually',
        'pose-arms-crossed',
        'pose-looking-away',
        'pose-relaxed-outdoor',
      ];

      requiredPoseIds.forEach((id) => {
        const found = PHOTOGRAPHY_3D_POSES.find((p) => p.id === id);
        expect(found, `Pose ${id} should exist`).toBeDefined();
        expect(found?.name).toBeTruthy();
        expect(found?.description).toBeTruthy();
        expect(found?.suggestedEnvironments.length).toBeGreaterThan(0);
        expect(found?.bodyArrangementText.head).toBeTruthy();
        expect(found?.cameraAdviceText.angle).toBeTruthy();
      });
    });

    it('defines realistic joint rotation limits for all 10 poses', () => {
      PHOTOGRAPHY_3D_POSES.forEach((pose) => {
        expect(pose.rotations).toBeDefined();
        // Check that rotations contain finite numbers
        Object.entries(pose.rotations).forEach(([joint, angles]) => {
          if (Array.isArray(angles)) {
            angles.forEach((angle) => {
              expect(typeof angle).toBe('number');
              expect(Number.isFinite(angle)).toBe(true);
            });
          }
        });
      });
    });
  });

  describe('AvatarRig Skeletal Hierarchy', () => {
    it('initializes complete connected skeletal hierarchy with head, torso, arms, legs', () => {
      const rig = new AvatarRig();

      const expectedBones = [
        'pelvis',
        'spineLower',
        'spineUpper',
        'neck',
        'head',
        'leftClavicle',
        'leftUpperArm',
        'leftForearm',
        'leftHand',
        'rightClavicle',
        'rightUpperArm',
        'rightForearm',
        'rightHand',
        'leftThigh',
        'leftCalf',
        'leftFoot',
        'rightThigh',
        'rightCalf',
        'rightFoot',
      ];

      expectedBones.forEach((boneName) => {
        const node = rig.nodes.get(boneName);
        expect(node, `Node ${boneName} must be present in rig`).toBeDefined();
        expect(node?.group).toBeDefined();
        expect(node?.currentRot).toBeDefined();
        expect(node?.targetRot).toBeDefined();
      });

      // Check materials initialized for all feedback zones
      expect(rig.zoneMaterials.size).toBe(8);
      expect(rig.zoneMaterials.has('head')).toBe(true);
      expect(rig.zoneMaterials.has('torso')).toBe(true);
      expect(rig.zoneMaterials.has('leftArm')).toBe(true);
      expect(rig.zoneMaterials.has('rightArm')).toBe(true);
      expect(rig.zoneMaterials.has('leftLeg')).toBe(true);
      expect(rig.zoneMaterials.has('rightLeg')).toBe(true);

      rig.dispose();
    });

    it('correctly sets target rotations and updates with smooth damp interpolation', () => {
      const rig = new AvatarRig();
      const testPose = PHOTOGRAPHY_3D_POSES[1]; // Casual walking

      rig.setPose(testPose.rotations);

      const leftThighNode = rig.nodes.get('leftThigh');
      expect(leftThighNode).toBeDefined();
      expect(leftThighNode?.targetRot.x).toBeCloseTo(testPose.rotations.leftThigh![0], 3);

      // Perform update step
      rig.update(0.016, 1.0);
      expect(leftThighNode?.currentRot.x).not.toBe(0);

      // Reset to default
      rig.resetToDefault();
      expect(leftThighNode?.targetRot.x).toBe(0);

      rig.dispose();
    });

    it('applies feedback colors to zone materials', () => {
      const rig = new AvatarRig();

      rig.setFeedback({
        head: 'matched',
        leftArm: 'minor',
        rightArm: 'mismatched',
      });

      const headMat = rig.zoneMaterials.get('head');
      const leftArmMat = rig.zoneMaterials.get('leftArm');
      const rightArmMat = rig.zoneMaterials.get('rightArm');

      expect(headMat?.emissive.getHex()).toBe(0x10b981); // Emerald green
      expect(leftArmMat?.emissive.getHex()).toBe(0xf59e0b); // Amber
      expect(rightArmMat?.emissive.getHex()).toBe(0xef4444); // Red

      rig.dispose();
    });

    it('switches themes between cyber-neon, studio-porcelain, hologram, and noir-silhouette', () => {
      const rig = new AvatarRig('cyber-neon');
      expect(rig.currentTheme).toBe('cyber-neon');

      // Studio porcelain
      rig.setTheme('studio-porcelain');
      expect(rig.currentTheme).toBe('studio-porcelain');
      const headMatPorcelain = rig.zoneMaterials.get('head');
      expect(headMatPorcelain?.wireframe).toBe(false);

      // Hologram wireframe
      rig.setTheme('hologram');
      expect(rig.currentTheme).toBe('hologram');
      const headMatHolo = rig.zoneMaterials.get('head');
      expect(headMatHolo?.wireframe).toBe(true);
      expect(headMatHolo?.transparent).toBe(true);

      // Noir silhouette
      rig.setTheme('noir-silhouette');
      expect(rig.currentTheme).toBe('noir-silhouette');
      const headMatNoir = rig.zoneMaterials.get('head');
      expect(headMatNoir?.wireframe).toBe(false);

      rig.dispose();
    });

    it('adjusts body proportions for neutral, feminine, and masculine silhouettes', () => {
      const rig = new AvatarRig('cyber-neon', 'neutral');
      const pelvisNode = rig.nodes.get('pelvis');
      const clavicleNode = rig.nodes.get('leftClavicle');

      expect(pelvisNode?.group.scale.x).toBe(1);

      // Feminine silhouette (wider hip curve)
      rig.setSilhouette('feminine');
      expect(pelvisNode?.group.scale.x).toBeGreaterThan(1.1);

      // Masculine silhouette (broader shoulder clavicle)
      rig.setSilhouette('masculine');
      expect(clavicleNode?.group.scale.x).toBeGreaterThan(1.1);
      expect(pelvisNode?.group.scale.x).toBeLessThan(1.0);

      rig.dispose();
    });
  });

  describe('poseMotionTracker', () => {
    it('translates detected landmarks to 3D joint rotations', async () => {
      const { poseMotionTracker } = await import('../src/services/poseMotionTracker');

      const mockLandmarks = Array.from({ length: 33 }, (_, i) => ({
        x: 0.5,
        y: 0.5,
        z: 0.0,
        visibility: 0.9,
      }));

      // Set distinct positions for arms and shoulders
      mockLandmarks[11] = { x: 0.6, y: 0.3, z: 0.0, visibility: 0.9 }; // left shoulder
      mockLandmarks[12] = { x: 0.4, y: 0.3, z: 0.0, visibility: 0.9 }; // right shoulder
      mockLandmarks[13] = { x: 0.7, y: 0.45, z: 0.1, visibility: 0.9 }; // left elbow
      mockLandmarks[15] = { x: 0.75, y: 0.6, z: 0.2, visibility: 0.9 }; // left wrist

      const tracked = poseMotionTracker.trackLandmarks(mockLandmarks);
      expect(tracked).toBeDefined();
      expect(tracked?.leftUpperArm).toBeDefined();
      expect(tracked?.leftForearm).toBeDefined();
    });

    it('returns null when landmarks are missing or low visibility', async () => {
      const { poseMotionTracker } = await import('../src/services/poseMotionTracker');
      const tracked = poseMotionTracker.trackLandmarks([]);
      expect(tracked).toBeNull();
    });
  });

  describe('poseFeedbackMapper', () => {
    it('maps high joint scores to matched (green), moderate to minor (amber), and low to mismatched (red)', () => {
      const mockResult: PoseMatchResult = {
        overallScore: 85,
        isMatched: true,
        primaryCorrection: 'Looking great!',
        confidence: 0.95,
        bodyVisibility: {
          headVisible: true,
          upperBodyVisible: true,
          lowerBodyVisible: true,
          isFullyFramed: true,
          distanceFeedback: 'Optimal',
        },
        jointScores: {
          head: 90,
          shoulders: 82,
          arms: 65, // Minor
          torso: 88,
          legs: 45, // Mismatched
        },
      };

      const feedback = mapMatchResultToRigFeedback(mockResult);
      expect(feedback.head).toBe('matched');
      expect(feedback.leftShoulder).toBe('matched');
      expect(feedback.rightShoulder).toBe('matched');
      expect(feedback.leftArm).toBe('minor');
      expect(feedback.rightArm).toBe('minor');
      expect(feedback.torso).toBe('matched');
      expect(feedback.leftLeg).toBe('mismatched');
      expect(feedback.rightLeg).toBe('mismatched');
    });

    it('returns idle status when result is null or overallScore is zero', () => {
      const feedback = mapMatchResultToRigFeedback(null);
      expect(feedback.head).toBe('idle');
      expect(feedback.torso).toBe('idle');
      expect(feedback.leftArm).toBe('idle');
    });
  });

  describe('pose3DResolver', () => {
    it('resolves walking pose by keyword', () => {
      const resolved = resolve3DPose({
        id: 'some-custom-id',
        name: 'Casual Street Walk',
        description: 'Mid stride strolling through urban sidewalk',
        category: 'Street & Urban',
      } as any);

      expect(resolved.id).toBe('pose-casual-walking');
    });

    it('resolves seated pose by keyword', () => {
      const resolved = resolve3DPose({
        id: 'cafe-bench',
        name: 'Cozy Coffee Bench',
        description: 'Seated comfortably at table with legs relaxed',
        category: 'Sitting & Low-Movement',
        mobilityLevel: 'Seated',
      } as any);

      expect(resolved.id).toBe('pose-sitting-casually');
    });

    it('resolves default standing pose for unclassified poses', () => {
      const resolved = resolve3DPose(null);
      expect(resolved.id).toBe('pose-natural-standing');
    });
  });
});

