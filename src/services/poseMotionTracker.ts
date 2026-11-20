import * as THREE from 'three';
import { LandmarkPoint } from '../types';
import { JointRotationAngles } from '../types/avatar3D';

export class PoseMotionTracker {
  private lastAngles: JointRotationAngles = {};

  /**
   * Translates 2D/3D MediaPipe detected landmarks into 3D bone rotations
   * for the interactive Human Avatar in real-time.
   */
  public trackLandmarks(landmarks: LandmarkPoint[] | null | undefined): JointRotationAngles | null {
    if (!landmarks || landmarks.length < 25) {
      return null;
    }

    const nose = landmarks[0];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const leftElbow = landmarks[13];
    const rightElbow = landmarks[14];
    const leftWrist = landmarks[15];
    const rightWrist = landmarks[16];
    const leftHip = landmarks[23];
    const rightHip = landmarks[24];
    const leftKnee = landmarks[25];
    const rightKnee = landmarks[26];
    const leftAnkle = landmarks[27];
    const rightAnkle = landmarks[28];

    // Visibility threshold
    const minVis = 0.35;
    if (
      (leftShoulder.visibility ?? 1) < minVis ||
      (rightShoulder.visibility ?? 1) < minVis
    ) {
      return null;
    }

    const rotations: JointRotationAngles = {};

    // 1. Torso tilt and yaw
    const shoulderDx = rightShoulder.x - leftShoulder.x;
    const shoulderDy = rightShoulder.y - leftShoulder.y;
    const torsoTiltZ = Math.atan2(shoulderDy, Math.max(0.1, Math.abs(shoulderDx))) * 0.75;
    const torsoYawY = ((leftShoulder.z ?? 0) - (rightShoulder.z ?? 0)) * 1.5;

    rotations.spineLower = [0, torsoYawY * 0.5, torsoTiltZ * 0.5];
    rotations.spineUpper = [0, torsoYawY * 0.5, torsoTiltZ * 0.5];

    // 2. Head & Neck
    if (nose && (nose.visibility ?? 1) > minVis) {
      const shoulderMidX = (leftShoulder.x + rightShoulder.x) / 2;
      const shoulderMidY = (leftShoulder.y + rightShoulder.y) / 2;
      const headDx = nose.x - shoulderMidX;
      const headDy = nose.y - shoulderMidY;

      const headYaw = headDx * 1.8;
      const headPitch = Math.max(-0.4, Math.min(0.4, (headDy + 0.18) * 1.5));
      rotations.neck = [headPitch * 0.4, headYaw * 0.5, 0];
      rotations.head = [headPitch * 0.6, headYaw * 0.5, 0];
    }

    // 3. Left Arm (Mirror coordinates: user's left arm is on subject's left)
    if (
      leftElbow &&
      (leftElbow.visibility ?? 1) > minVis &&
      leftWrist &&
      (leftWrist.visibility ?? 1) > minVis
    ) {
      // Upper arm direction
      const uArmDx = leftElbow.x - leftShoulder.x;
      const uArmDy = leftElbow.y - leftShoulder.y;
      const uArmDz = (leftElbow.z ?? 0) - (leftShoulder.z ?? 0);

      // Arm abduction (roll outward)
      const armRollZ = Math.atan2(uArmDx, Math.max(0.01, uArmDy));
      const armPitchX = -uArmDz * 2.2;

      rotations.leftUpperArm = [
        Math.max(-1.4, Math.min(1.4, armPitchX)),
        0,
        Math.max(0.05, Math.min(2.1, armRollZ)),
      ];

      // Elbow flexion
      const elbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);
      const flexionRad = THREE.MathUtils.degToRad(Math.max(0, 180 - elbowAngle));

      rotations.leftForearm = [
        Math.min(2.2, flexionRad),
        0.1,
        0.1,
      ];
      rotations.leftHand = [0.1, 0, 0];
    }

    // 4. Right Arm
    if (
      rightElbow &&
      (rightElbow.visibility ?? 1) > minVis &&
      rightWrist &&
      (rightWrist.visibility ?? 1) > minVis
    ) {
      const uArmDx = rightElbow.x - rightShoulder.x;
      const uArmDy = rightElbow.y - rightShoulder.y;
      const uArmDz = (rightElbow.z ?? 0) - (rightShoulder.z ?? 0);

      const armRollZ = Math.atan2(uArmDx, Math.max(0.01, uArmDy));
      const armPitchX = -uArmDz * 2.2;

      rotations.rightUpperArm = [
        Math.max(-1.4, Math.min(1.4, armPitchX)),
        0,
        Math.max(-2.1, Math.min(-0.05, armRollZ)),
      ];

      const elbowAngle = this.calculateAngle(rightShoulder, rightElbow, rightWrist);
      const flexionRad = THREE.MathUtils.degToRad(Math.max(0, 180 - elbowAngle));

      rotations.rightForearm = [
        Math.min(2.2, flexionRad),
        -0.1,
        -0.1,
      ];
      rotations.rightHand = [0.1, 0, 0];
    }

    // 5. Left Leg
    if (
      leftHip &&
      leftKnee &&
      (leftKnee.visibility ?? 1) > minVis &&
      leftAnkle &&
      (leftAnkle.visibility ?? 1) > minVis
    ) {
      const thighDx = leftKnee.x - leftHip.x;
      const thighDy = leftKnee.y - leftHip.y;
      const thighAngleZ = Math.atan2(thighDx, Math.max(0.05, thighDy));
      const kneeAngle = this.calculateAngle(leftHip, leftKnee, leftAnkle);
      const kneeBendRad = THREE.MathUtils.degToRad(Math.max(0, 180 - kneeAngle));

      rotations.leftThigh = [
        -kneeBendRad * 0.4,
        0,
        Math.max(-0.4, Math.min(0.6, thighAngleZ)),
      ];
      rotations.leftCalf = [Math.min(2.2, kneeBendRad), 0, 0];
    }

    // 6. Right Leg
    if (
      rightHip &&
      rightKnee &&
      (rightKnee.visibility ?? 1) > minVis &&
      rightAnkle &&
      (rightAnkle.visibility ?? 1) > minVis
    ) {
      const thighDx = rightKnee.x - rightHip.x;
      const thighDy = rightKnee.y - rightHip.y;
      const thighAngleZ = Math.atan2(thighDx, Math.max(0.05, thighDy));
      const kneeAngle = this.calculateAngle(rightHip, rightKnee, rightAnkle);
      const kneeBendRad = THREE.MathUtils.degToRad(Math.max(0, 180 - kneeAngle));

      rotations.rightThigh = [
        -kneeBendRad * 0.4,
        0,
        Math.max(-0.6, Math.min(0.4, thighAngleZ)),
      ];
      rotations.rightCalf = [Math.min(2.2, kneeBendRad), 0, 0];
    }

    this.lastAngles = rotations;
    return rotations;
  }

  private calculateAngle(a: LandmarkPoint, b: LandmarkPoint, c: LandmarkPoint): number {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let angle = Math.abs((radians * 180.0) / Math.PI);
    if (angle > 180.0) {
      angle = 360.0 - angle;
    }
    return angle;
  }
}

export const poseMotionTracker = new PoseMotionTracker();

