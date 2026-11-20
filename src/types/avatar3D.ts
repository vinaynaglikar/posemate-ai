export type JointZone = 'head' | 'torso' | 'leftShoulder' | 'rightShoulder' | 'leftArm' | 'rightArm' | 'leftLeg' | 'rightLeg';

export type FeedbackStatus = 'matched' | 'minor' | 'mismatched' | 'idle';

export interface JointFeedbackMap {
  head: FeedbackStatus;
  torso: FeedbackStatus;
  leftShoulder: FeedbackStatus;
  rightShoulder: FeedbackStatus;
  leftArm: FeedbackStatus;
  rightArm: FeedbackStatus;
  leftLeg: FeedbackStatus;
  rightLeg: FeedbackStatus;
}

export interface JointRotationAngles {
  // Pelvis / Root
  pelvis?: [number, number, number]; // [pitch, yaw, roll] in radians
  pelvisPosition?: [number, number, number]; // [x, y, z]

  // Torso / Spine
  spineLower?: [number, number, number];
  spineUpper?: [number, number, number];

  // Head & Neck
  neck?: [number, number, number];
  head?: [number, number, number];

  // Left Arm
  leftClavicle?: [number, number, number];
  leftUpperArm?: [number, number, number];
  leftForearm?: [number, number, number];
  leftHand?: [number, number, number];

  // Right Arm
  rightClavicle?: [number, number, number];
  rightUpperArm?: [number, number, number];
  rightForearm?: [number, number, number];
  rightHand?: [number, number, number];

  // Left Leg
  leftThigh?: [number, number, number];
  leftCalf?: [number, number, number];
  leftFoot?: [number, number, number];

  // Right Leg
  rightThigh?: [number, number, number];
  rightCalf?: [number, number, number];
  rightFoot?: [number, number, number];
}

export type CameraViewPreset = 'front' | 'threeQuarterLeft' | 'threeQuarterRight' | 'sideLeft' | 'sideRight' | 'back' | 'topDown';

export type EnvironmentSetting = 'beach' | 'garden' | 'building' | 'mountain' | 'street' | 'balcony' | 'landmark';

export type AvatarTheme = 'cyber-neon' | 'studio-porcelain' | 'hologram' | 'noir-silhouette';

export type BodySilhouette = 'neutral' | 'feminine' | 'masculine';

export type AvatarDisplayMode = 'target-pose' | 'mirror-live' | 'ghost-comparison';

export interface PhotographyPose3D {
  id: string;
  name: string;
  category: string;
  description: string;
  vibe: string;
  suggestedEnvironments: EnvironmentSetting[];
  environmentRationale: string;
  bodyArrangementText: {
    head: string;
    shoulders: string;
    armsAndHands: string;
    legsAndFeet: string;
    weightDistribution: string;
  };
  cameraAdviceText: {
    angle: string;
    height: string;
    framing: string;
    distance: string;
  };
  rotations: JointRotationAngles;
  shotType: 'Full-Body' | 'Half-Body' | 'Portrait' | 'Seated' | 'Action';
  tags: string[];
}
