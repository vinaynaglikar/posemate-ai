export type PoseCategory =
  | 'Casual & Everyday'
  | 'Travel & Landmark'
  | 'Cafe & Dining'
  | 'Beach & Outdoor'
  | 'Street & Urban'
  | 'Sitting & Low-Movement'
  | 'Full-Body Portraits'
  | 'Mirror Selfies'
  | 'Professional & Corporate'
  | 'Cinematic & Editorial'
  | 'Couples & Duo'
  | 'Fitness & Sports';

export type SceneType =
  | 'cafe'
  | 'beach'
  | 'park'
  | 'street'
  | 'landmark'
  | 'staircase'
  | 'indoor'
  | 'wall'
  | 'garden'
  | 'restaurant'
  | 'studio'
  | 'outdoor';

export type EnvironmentElement =
  | 'bench'
  | 'wall'
  | 'stairs'
  | 'railing'
  | 'open_space'
  | 'chair'
  | 'table'
  | 'pillar';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type MobilityLevel = 'Standing' | 'Seated' | 'Gentle / Low Movement';

export interface BodyArrangement {
  head: string;
  shoulders: string;
  armsAndHands: string;
  legsAndFeet: string;
  weightDistribution: string;
}

export interface CameraAdvice {
  angle: string;
  distance: string;
  height: string;
  tripodSetup: string;
  framing: string;
}

export interface TargetJointAngles {
  leftElbow?: number;      // degrees
  rightElbow?: number;
  leftShoulderTilt?: number;
  rightShoulderTilt?: number;
  leftHipAngle?: number;
  rightHipAngle?: number;
  leftKneeAngle?: number;
  rightKneeAngle?: number;
  torsoLean?: number;      // -20 to +20
  facingAngle?: 'front' | 'angled_left' | 'angled_right' | 'profile' | 'back';
}

export interface GhostLandmark {
  id: number;
  name: string;
  x: number; // 0.0 to 1.0 (relative to canvas width)
  y: number; // 0.0 to 1.0 (relative to canvas height)
}

export interface PoseItem {
  id: string;
  name: string;
  category: PoseCategory;
  sceneCompat: SceneType[];
  suitableElements?: EnvironmentElement[];
  difficulty: DifficultyLevel;
  mobilityLevel: MobilityLevel;
  styles: string[];
  description: string;
  vibe: string;
  tags: string[];
  bodyArrangement: BodyArrangement;
  cameraAdvice: CameraAdvice;
  commonMistakes: string[];
  alternatives: string[];
  targetAngles: TargetJointAngles;
  ghostLandmarks: GhostLandmark[];
  accentColor?: string;
  // Realistic Human Pose Reference Attributes
  referenceImage: string;
  shotType?: 'Full-Body' | 'Half-Body' | 'Portrait' | 'Seated' | 'Action';
  headDirection?: string;
  facialExpression?: string;
  handPosition?: string;
  legPosition?: string;
  cameraAngle?: string;
  cameraDistance?: string;
  photographyTips?: string[];
  environmentMatchReason?: string;
  generatedReference?: boolean;
}

export interface LandmarkPoint {
  x: number;
  y: number;
  z?: number;
  visibility?: number;
}

export interface PoseMatchResult {
  overallScore: number; // 0-100
  isMatched: boolean;   // e.g. >= 80
  primaryCorrection: string;
  secondaryCorrection?: string;
  confidence: number;   // 0-1
  bodyVisibility: {
    headVisible: boolean;
    upperBodyVisible: boolean;
    lowerBodyVisible: boolean;
    isFullyFramed: boolean;
    distanceFeedback: 'Optimal' | 'Too Close' | 'Too Far' | 'Stand in Frame';
  };
  jointScores: {
    head: number;
    shoulders: number;
    arms: number;
    torso: number;
    legs: number;
  };
}

export interface PhotoCriticResult {
  overallScore: number;
  poseAccuracy: number;
  compositionScore: number;
  lightingScore: number;
  summary: string;
  strengths: string[];
  nextShotTips: string[];
  framingAnalysis: {
    ruleOfThirds: 'Excellent' | 'Good' | 'Needs Adjustment';
    headroom: 'Great' | 'Too Tight' | 'Too Much Headroom';
    symmetry: string;
  };
  lightingAnalysis: {
    condition: 'Even & Natural' | 'Slightly Dark' | 'Overexposed' | 'High Contrast';
    tip: string;
  };
}

export interface CapturedPhoto {
  id: string;
  dataUrl: string;
  thumbnailUrl?: string;
  timestamp: number;
  poseId?: string;
  poseName?: string;
  matchResult?: PoseMatchResult;
  criticResult?: PhotoCriticResult;
  favorite?: boolean;
}

export interface UserPreferences {
  speechEnabled: boolean;
  matchSensitivity: 'Easy' | 'Balanced' | 'Strict';
  showSkeleton: boolean;
  showGhostOverlay: boolean;
  showFramingGrid: boolean;
  autoCaptureOnMatch: boolean;
  autoCaptureDelaySeconds: number;
  preferredMobility: 'All' | 'Seated Only' | 'Gentle / Low Movement';
  highContrast: boolean;
  theme: 'dark' | 'midnight';
  saveMirroredSelfie?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: number;
  suggestedPoseId?: string;
  suggestedPoseName?: string;
  quickActions?: string[];
}

export interface PhotoSession {
  id: string;
  title: string;
  scene: SceneType;
  poseIds: string[];
  currentIndex: number;
  completedPhotos: CapturedPhoto[];
}

export interface DetectedObject {
  name: string;
  category: 'furniture' | 'structure' | 'vehicle' | 'nature' | 'prop' | 'architectural';
  confidence: number;
  suitableAction: 'sit' | 'lean' | 'stand_beside' | 'walk_toward' | 'interact' | 'frame';
  description: string;
}

export interface PosingSpot {
  title: string;
  interaction: 'Stand' | 'Sit' | 'Lean' | 'Walk';
  locationDesc: string;
  whyItWorks: string;
}

export interface EnvironmentLighting {
  type: 'Golden Hour' | 'Direct Sunlight' | 'Overcast / Soft Diffused' | 'Indoor Ambient' | 'Night / Dramatic';
  direction: 'Frontal' | 'Side Light' | 'Backlit' | 'Overhead' | 'Diffused';
  shadows: 'Soft & Flattering' | 'Hard Directional' | 'Minimal / Even';
  tip: string;
}

export interface EnvironmentAnalysisResult {
  id: string;
  timestamp: number;
  imageUrl: string;
  environmentType: string;
  summary: string;
  confidence: number;
  detectedObjects: DetectedObject[];
  structures: string[];
  furniture: string[];
  naturalElements: string[];
  vehicles: string[];
  availableSpaces: string[];
  lighting: EnvironmentLighting;
  suitablePosingSpots: PosingSpot[];
  recommendedPoses: PoseItem[];
}
