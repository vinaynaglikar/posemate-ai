import { PoseItem, SceneType } from '../types';

export interface SceneCategory {
  id: SceneType;
  name: string;
  label: string;
  icon: string;
  description: string;
}

export const SCENE_CATEGORIES: SceneCategory[] = [
  { id: 'cafe', name: 'Cafe & Coffee', label: 'Cafe & Coffee', icon: '☕', description: 'Cozy tables, warm lighting, and coffee props' },
  { id: 'street', name: 'City Street', label: 'City Street', icon: '🏙️', description: 'Urban crosswalks, alleyways, and sidewalk perspective' },
  { id: 'beach', name: 'Beach & Coastal', label: 'Beach & Coastal', icon: '🏖️', description: 'Golden hour sand, ocean waves, and breeze' },
  { id: 'park', name: 'Park & Nature', label: 'Park & Nature', icon: '🌳', description: 'Green lawns, trees, walking paths, and sunshine' },
  { id: 'landmark', name: 'Landmark & Travel', label: 'Landmark & Travel', icon: '🏛️', description: 'Monuments, grand architecture, and tourist vistas' },
  { id: 'staircase', name: 'Stairs & Steps', label: 'Stairs & Steps', icon: '🪜', description: 'Stone steps, museum stairs, and architectural levels' },
  { id: 'wall', name: 'Textured Wall', label: 'Textured Wall', icon: '🧱', description: 'Brick walls, clean concrete, murals, and doorways' },
  { id: 'indoor', name: 'Indoor Living', label: 'Indoor Living', icon: '🛋️', description: 'Armchairs, mirrors, window light, and rooms' },
  { id: 'studio', name: 'Studio Minimal', label: 'Studio Minimal', icon: '🎨', description: 'Clean backdrops, high fashion, and sharp shadows' },
  { id: 'restaurant', name: 'Dining & Evening', label: 'Dining & Evening', icon: '🍽️', description: 'Bistro tables, evening dinners, and culinary flair' },
  { id: 'garden', name: 'Garden & Botanicals', label: 'Garden & Botanicals', icon: '🌸', description: 'Floral greenery, garden benches, and outdoor arches' },
  { id: 'outdoor', name: 'Outdoor Scenic', label: 'Outdoor Scenic', icon: '🌄', description: 'Open scenic nature, viewpoints, and horizons' },
];

/**
 * POSE_DATABASE
 * Expanded comprehensive database with >= 4 poses for each of the 12 photography categories (48 total).
 * All poses feature:
 *  - Realistic human model references (high-res photography)
 *  - Step-by-step photography advice, body arrangement, and camera geometry
 *  - MediaPipe-aligned 13-landmark ghost skeletons (landmark 11 = subject left on image right)
 *  - Calibrated physical joint angles for precision scoring and real-time guidance
 */
export const POSE_DATABASE: PoseItem[] = [
  {
    "id": "casual-pocket-stroll",
    "name": "The Pocket Stroll",
    "category": "Casual & Everyday",
    "sceneCompat": [
      "street",
      "park",
      "wall",
      "indoor"
    ],
    "suitableElements": [
      "open_space",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Candid",
      "Casual",
      "Effortless"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Tilted 10° right, eyes looking 3 steps ahead off-camera.",
    "facialExpression": "Soft relaxed half-smile, serene and unhurried.",
    "handPosition": "Right thumb hooked lightly in pocket; left arm hanging naturally with soft fingers.",
    "legPosition": "Front leg stepping forward with heel touching, rear foot angled 30° out.",
    "cameraAngle": "Slight low angle (waist height, tilted 5° up) to elongate vertical lines.",
    "cameraDistance": "Full body framing (approx 2.8 - 3.5 meters).",
    "photographyTips": [
      "Take a real slow step while the camera shoots continuously or on 3s timer.",
      "Hook only the thumb in the front pocket or belt loop to avoid pocket bulge.",
      "Leave ample negative space in the direction of the stride."
    ],
    "description": "A relaxed mid-stride pose where one hand rests in a pocket while your body angles gently toward the camera.",
    "vibe": "Natural, spontaneous, and unposed.",
    "tags": [
      "everyday",
      "beginner",
      "walking",
      "natural"
    ],
    "bodyArrangement": {
      "head": "Tilted slightly 10° right, eyes looking 3 steps ahead on the ground or off-camera.",
      "shoulders": "One shoulder dropped slightly lower than the other, relaxed and drawn back.",
      "armsAndHands": "Right hand thumb hooked inside front pocket; left arm hanging naturally with relaxed fingers.",
      "legsAndFeet": "Front leg stepping forward with heel touching down, rear foot angled 30° out.",
      "weightDistribution": "65% weight on back foot to maintain clean balance without stiff posture."
    },
    "cameraAdvice": {
      "angle": "Slight low angle (waist height, tilted 5° up) to elongate vertical lines.",
      "distance": "Full body (approx 2.8 - 3.5 meters).",
      "height": "Between hip and navel height.",
      "tripodSetup": "Place phone on stable surface or tripod at 1.0m height. Stand 3m back.",
      "framing": "Position subject on the left or right third line with negative space in direction of movement."
    },
    "commonMistakes": [
      "Staring directly into lens with stiff open eyes.",
      "Shoving hands deep into pockets until fists bulge.",
      "Standing flat-footed with both knees locked straight."
    ],
    "alternatives": [
      "Both thumbs hooked in belt loops or pockets.",
      "Holding a tote bag or jacket over one forearm."
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 110,
      "leftShoulderTilt": -5,
      "rightShoulderTilt": 8,
      "leftKneeAngle": 175,
      "rightKneeAngle": 150,
      "torsoLean": -4,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.52,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.45,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.61,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.42,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.63,
        "y": 0.56
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.5
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.47,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.68
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.42,
        "y": 0.85
      }
    ],
    "accentColor": "#3b82f6"
  },
  {
    "id": "casual-jacket-sling",
    "name": "Jacket Sling Shoulder Stride",
    "category": "Casual & Everyday",
    "sceneCompat": [
      "street",
      "park",
      "wall"
    ],
    "suitableElements": [
      "open_space",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Effortless",
      "Cool",
      "Modern"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Facing slightly left with a subtle chin nod toward the ground.",
    "facialExpression": "Confident, calm expression with soft lips.",
    "handPosition": "One hand hooked over jacket collar resting across shoulder, other arm loose.",
    "legPosition": "Legs shoulder-width apart, one knee slightly bent.",
    "cameraAngle": "Eye-level or waist-level straight on.",
    "cameraDistance": "Medium-full shot (2.5 meters).",
    "photographyTips": [
      "Hold jacket lightly by index and middle finger behind your collarbone.",
      "Drop your front shoulder slightly to avoid looking tense."
    ],
    "description": "An easygoing lifestyle pose holding a lightweight jacket or shirt slung casually over one shoulder.",
    "vibe": "Modern weekend cool.",
    "tags": [
      "jacket",
      "casual",
      "streetstyle"
    ],
    "bodyArrangement": {
      "head": "Turned slightly off-center with relaxed jaw.",
      "shoulders": "Left shoulder lifted subtly to cradle jacket fold.",
      "armsAndHands": "Left elbow bent up holding jacket strap; right arm resting along hip.",
      "legsAndFeet": "Soft bend in front knee, weight resting on back leg.",
      "weightDistribution": "70% rear foot, 30% front foot."
    },
    "cameraAdvice": {
      "angle": "Straight-on eye-level.",
      "distance": "Medium full (2.5m).",
      "height": "Chest height.",
      "tripodSetup": "Mount at 1.2m, step 2.5m back.",
      "framing": "Centered or subtle right-offset."
    },
    "commonMistakes": [
      "Clutching jacket too tightly in a fist",
      "Hunching the carrying shoulder"
    ],
    "alternatives": [
      "Hold tote bag instead of jacket",
      "Tuck thumbs in waistband"
    ],
    "targetAngles": {
      "leftElbow": 75,
      "rightElbow": 170,
      "leftShoulderTilt": 6,
      "rightShoulderTilt": -4,
      "leftKneeAngle": 170,
      "rightKneeAngle": 160,
      "torsoLean": 2,
      "facingAngle": "angled_right"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.49,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.27
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.35
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.55,
        "y": 0.26
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.39,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.52
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.46,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.87
      }
    ],
    "accentColor": "#38bdf8"
  },
  {
    "id": "casual-coffee-walk",
    "name": "Morning Coffee Commute",
    "category": "Casual & Everyday",
    "sceneCompat": [
      "street",
      "cafe",
      "park"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Candid",
      "Urban",
      "Morning"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking across street as if noticing a friend.",
    "facialExpression": "Bright, warm, gentle smile.",
    "handPosition": "One hand holds paper or glass cup at chest height; other hand swings naturally.",
    "legPosition": "Mid-stride walking forward.",
    "cameraAngle": "Eye level.",
    "cameraDistance": "Medium portrait (1.8m).",
    "photographyTips": [
      "Take a genuine gentle breath in to lift posture naturally.",
      "Hold the coffee cup by its upper sleeve, not squeezing the rim."
    ],
    "description": "Fresh candid morning energy carrying a takeaway drink while walking down a pedestrian street.",
    "vibe": "Sunny morning optimism.",
    "tags": [
      "coffee",
      "candid",
      "morning",
      "lifestyle"
    ],
    "bodyArrangement": {
      "head": "Tilted 15 degrees right with open gaze.",
      "shoulders": "Level and squared comfortably.",
      "armsAndHands": "Right elbow at 90 degrees holding cup; left arm relaxed.",
      "legsAndFeet": "Stepping forward in slow motion.",
      "weightDistribution": "Evenly balanced across step."
    },
    "cameraAdvice": {
      "angle": "Straight eye-level.",
      "distance": "Medium shot (1.8 - 2.2m).",
      "height": "Chest height.",
      "tripodSetup": "Place phone on 1.2m tripod with wide aperture portrait mode.",
      "framing": "Upper body centered with street perspective behind."
    },
    "commonMistakes": [
      "Holding cup too close to face blocking the jawline",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Holding sunglasses instead of coffee"
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 175,
      "rightKneeAngle": 165,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.19
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.29
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.44
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.43
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.63,
        "y": 0.58
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.41
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.55
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.55
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.7
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.89
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.88
      }
    ],
    "accentColor": "#f59e0b"
  },
  {
    "id": "casual-doorframe-lean",
    "name": "Relaxed Doorframe Lean",
    "category": "Casual & Everyday",
    "sceneCompat": [
      "indoor",
      "wall",
      "cafe"
    ],
    "suitableElements": [
      "wall",
      "pillar"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Relaxed",
      "Intimate",
      "Comfortable"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Leaning slightly against frame, direct soft eye contact with camera.",
    "facialExpression": "Warm genuine smile with smiling eyes.",
    "handPosition": "One arm folded across stomach, other hand resting on doorway frame.",
    "legPosition": "Legs crossed at ankles with rear shoulder against the frame.",
    "cameraAngle": "Slightly low eye-level.",
    "cameraDistance": "2.5 meters.",
    "photographyTips": [
      "Cross the outer leg in front of the inner leg for a flattering vertical line.",
      "Rest only your upper shoulder lightly on the wall rather than slumping."
    ],
    "description": "A charming, grounded indoor or architectural portrait leaning gently on a doorway, column or arch.",
    "vibe": "Homey, warm, approachable.",
    "tags": [
      "indoor",
      "casual",
      "approachable",
      "doorway"
    ],
    "bodyArrangement": {
      "head": "Tilted toward wall contact point.",
      "shoulders": "Relaxed against vertical edge.",
      "armsAndHands": "Casual one-arm fold or hand resting on wooden frame.",
      "legsAndFeet": "Ankles crossed naturally, weight leaning toward edge.",
      "weightDistribution": "Wall supports 30%, floor supports 70%."
    },
    "cameraAdvice": {
      "angle": "Level eye angle.",
      "distance": "Full frame (2.5m).",
      "height": "Chest height.",
      "tripodSetup": "Mount tripod at 1.1m opposite doorway.",
      "framing": "Use doorframe as natural geometric leading line."
    },
    "commonMistakes": [
      "Pushing hips into the wall creating an awkward curve",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Both hands in front pockets",
      "Holding coffee cup against frame"
    ],
    "targetAngles": {
      "leftElbow": 95,
      "rightElbow": 155,
      "leftShoulderTilt": -8,
      "rightShoulderTilt": 6,
      "leftKneeAngle": 175,
      "rightKneeAngle": 165,
      "torsoLean": -6,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.52,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.41,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.57,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.4,
        "y": 0.56
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.52,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.48,
        "y": 0.71
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.49,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.51,
        "y": 0.89
      }
    ],
    "accentColor": "#10b981"
  },
  {
    "id": "travel-landmark-gaze",
    "name": "The Monument Gaze",
    "category": "Travel & Landmark",
    "sceneCompat": [
      "landmark",
      "park",
      "outdoor"
    ],
    "suitableElements": [
      "open_space",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Epic",
      "Wanderlust",
      "Scenic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Tilted up 25° toward landmark spire or dome.",
    "facialExpression": "Awe-inspired, thoughtful, open expression.",
    "handPosition": "Hands lightly resting on backpack straps or at sides.",
    "legPosition": "Legs shoulder-width apart, grounded and confident.",
    "cameraAngle": "Low angle (knee height, tilted up 15°) to capture scale.",
    "cameraDistance": "Wide shot (3.5 - 5 meters).",
    "photographyTips": [
      "Crouch low so your head does not block the architectural peak behind you.",
      "Position subject on lower third line to let the monumental architecture breathe."
    ],
    "description": "Stand in awe before iconic architecture or dramatic landscapes with grandeur and scale.",
    "vibe": "Wanderlust and exploration.",
    "tags": [
      "travel",
      "monument",
      "epic",
      "vacation"
    ],
    "bodyArrangement": {
      "head": "Lifted 20° gazing at architecture apex.",
      "shoulders": "Back and squared, chest open.",
      "armsAndHands": "Hands gripping backpack straps lightly at chest level.",
      "legsAndFeet": "Feet planted shoulder width.",
      "weightDistribution": "50/50 balance."
    },
    "cameraAdvice": {
      "angle": "Low angle looking upward.",
      "distance": "Wide 4m.",
      "height": "Knee height.",
      "tripodSetup": "Place tripod low on ground tilted up toward monument.",
      "framing": "Subject in lower-third, monument towering above."
    },
    "commonMistakes": [
      "Looking directly into the sun",
      "Standing dead center covering monument base"
    ],
    "alternatives": [
      "Hand shading brow looking into distance"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 2,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.38
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.38
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.9
      }
    ],
    "accentColor": "#f97316"
  },
  {
    "id": "travel-horizon-back",
    "name": "The Horizon Explorer",
    "category": "Travel & Landmark",
    "sceneCompat": [
      "landmark",
      "beach",
      "park"
    ],
    "suitableElements": [
      "railing",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Mysterious",
      "Cinematic",
      "Storytelling"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Back to camera, head turned 45° to profile viewing distant horizon.",
    "facialExpression": "Contemplative, serene silhouette profile.",
    "handPosition": "Hands in back pockets or holding travel bag strap.",
    "legPosition": "Legs shoulder-width apart, looking out over overlook or vista.",
    "cameraAngle": "Chest height straight toward horizon.",
    "cameraDistance": "3.0 - 4.0 meters.",
    "photographyTips": [
      "Turns the viewer into your travel partner looking at the vista together.",
      "Turn your head just enough so your eyelashes and jawline catch the side rim light."
    ],
    "description": "Poetic back-turned travel pose looking into the majestic mountain range or ancient city panorama.",
    "vibe": "Poetic and contemplative.",
    "tags": [
      "backpose",
      "horizon",
      "scenic",
      "story"
    ],
    "bodyArrangement": {
      "head": "Turned 45 degrees left to catch jaw profile.",
      "shoulders": "Back and relaxed, showing backpack or jacket back.",
      "armsAndHands": "Hands hanging loosely or thumbs tucked in belt.",
      "legsAndFeet": "Even stance facing the landscape.",
      "weightDistribution": "Even 50/50."
    },
    "cameraAdvice": {
      "angle": "Straight-on vista framing.",
      "distance": "3.5m.",
      "height": "Chest level.",
      "tripodSetup": "Keep camera level with the distant horizon line.",
      "framing": "Rule of thirds: subject on left third looking toward right expanse."
    },
    "commonMistakes": [
      "Hunching back forward",
      "Completely hiding face in total darkness without rim light"
    ],
    "alternatives": [
      "Arms raised in celebratory victory pose"
    ],
    "targetAngles": {
      "leftElbow": 160,
      "rightElbow": 160,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "back"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.44,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.43,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.57,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.39,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.61,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.41,
        "y": 0.55
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.59,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.54,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.45,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.55,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.44,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.56,
        "y": 0.9
      }
    ],
    "accentColor": "#eab308"
  },
  {
    "id": "travel-scenic-railing",
    "name": "Balcony Overlook Rest",
    "category": "Travel & Landmark",
    "sceneCompat": [
      "landmark",
      "street",
      "outdoor"
    ],
    "suitableElements": [
      "railing",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Relaxed",
      "Cinematic",
      "Luxury"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Turned slightly toward camera, smiling as if enjoying breeze.",
    "facialExpression": "Joyful, content, relaxed vacation smile.",
    "handPosition": "Forearms resting comfortably along balcony railing.",
    "legPosition": "Standing tall, ankles crossed behind.",
    "cameraAngle": "45-degree angle capturing both subject and vista background.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Rest only weight of wrists on railing to keep collarbones proud and relaxed.",
      "Shoot during golden hour to catch warm glow on the stone balustrade."
    ],
    "description": "Resting on a scenic balcony, bridge or promenade railing overlooking historic old-town rooftops.",
    "vibe": "Scenic vacation bliss.",
    "tags": [
      "balcony",
      "viewpoint",
      "vacation",
      "architecture"
    ],
    "bodyArrangement": {
      "head": "Tilted toward camera with light wind in hair.",
      "shoulders": "Dropped away from ears.",
      "armsAndHands": "Forearms rested on top rail, hands loosely open.",
      "legsAndFeet": "Standing close to rail.",
      "weightDistribution": "80% legs, 20% forearms on railing."
    },
    "cameraAdvice": {
      "angle": "Semi-profile 45 degrees.",
      "distance": "Medium (2.0m).",
      "height": "Chest level.",
      "tripodSetup": "Mount at 1.2m on balcony floor.",
      "framing": "Subject in foreground frame right, city vista sweeping off to left."
    },
    "commonMistakes": [
      "Slumping chest down onto railing looking exhausted",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Looking away from camera down at the square below"
    ],
    "targetAngles": {
      "leftElbow": 105,
      "rightElbow": 115,
      "leftShoulderTilt": -3,
      "rightShoulderTilt": 3,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 5,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.41,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.59,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.46
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.56,
        "y": 0.56
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.56
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.74
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.46,
        "y": 0.74
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.9
      }
    ],
    "accentColor": "#0ea5e9"
  },
  {
    "id": "travel-holding-map",
    "name": "Old Town Map Navigator",
    "category": "Travel & Landmark",
    "sceneCompat": [
      "landmark",
      "street"
    ],
    "suitableElements": [
      "stairs",
      "bench"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Gentle / Low Movement",
    "styles": [
      "Vintage",
      "Storyteller",
      "Candid"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking down at paper map or guidebook, smiling with discovery.",
    "facialExpression": "Engaged, curious, delightful smirk.",
    "handPosition": "Two hands unfolding map or holding vintage camera.",
    "legPosition": "Sitting on stone fountain steps.",
    "cameraAngle": "Slight high angle looking down at map and subject.",
    "cameraDistance": "1.5 - 2.0 meters.",
    "photographyTips": [
      "Angle map slightly toward camera so paper texture catches soft sunlight.",
      "Hold the map lower than chin level so your facial expressions remain unblocked."
    ],
    "description": "An authentic story-driven pose examining a local city map or vintage transit guide in a picturesque plaza.",
    "vibe": "Classic wanderer charm.",
    "tags": [
      "map",
      "candid",
      "storytelling",
      "discovery"
    ],
    "bodyArrangement": {
      "head": "Tilted forward 15 degrees smiling at route.",
      "shoulders": "Slightly rounded forward naturally over map.",
      "armsAndHands": "Hands holding map edges at mid-torso.",
      "legsAndFeet": "Crossed comfortably at ankles.",
      "weightDistribution": "Fully supported on stone step."
    },
    "cameraAdvice": {
      "angle": "Slight high angle 10 degrees.",
      "distance": "1.8m.",
      "height": "1.3m looking downward.",
      "tripodSetup": "Mount tripod at eye level pointing down.",
      "framing": "Tightly framed to highlight expression and map texture."
    },
    "commonMistakes": [
      "Lifting map too high hiding mouth and chin",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Holding coffee cup and phone showing navigation"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 90,
      "rightKneeAngle": 90,
      "torsoLean": 6,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.2
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.3
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.3
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.44
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.37,
        "y": 0.44
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.48
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.48
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.56,
        "y": 0.62
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.44,
        "y": 0.62
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.58,
        "y": 0.76
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.76
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#14b8a6"
  },
  {
    "id": "cafe-warm-mug",
    "name": "Warm Mug Contemplation",
    "category": "Cafe & Dining",
    "sceneCompat": [
      "cafe",
      "restaurant",
      "indoor"
    ],
    "suitableElements": [
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Cozy",
      "Lifestyle",
      "Intimate"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Turned 35° toward natural window light, chin slightly dipped.",
    "facialExpression": "Calm, thoughtful, subtle warmth around eyes.",
    "handPosition": "Both hands gently cupping warm mug at chest height.",
    "legPosition": "Seated comfortably, legs crossed at ankles under table.",
    "cameraAngle": "45-degree angle across table corner with shallow depth of field.",
    "cameraDistance": "Medium portrait distance (approx 1.2 - 1.5 meters).",
    "photographyTips": [
      "Sit near the brightest cafe window so soft directional light wraps around your face.",
      "Cup the mug with relaxed fingers rather than gripping tightly."
    ],
    "description": "An intimate coffeehouse portrait holding a warm ceramic mug near window light.",
    "vibe": "Warm, cozy, and reflective.",
    "tags": [
      "cafe",
      "coffee",
      "cozy",
      "seated"
    ],
    "bodyArrangement": {
      "head": "Tilted 10° right toward window, chin lowered slightly.",
      "shoulders": "Softly lowered and pushed back.",
      "armsAndHands": "Elbows rested lightly on table edge; hands cupping mug.",
      "legsAndFeet": "Crossed at ankles under table.",
      "weightDistribution": "Seated centered on chair with slight forward lean."
    },
    "cameraAdvice": {
      "angle": "45-degree angle across cafe table corner.",
      "distance": "Medium portrait (1.2 - 1.5m).",
      "height": "Sitting eye level (approx 1.1m).",
      "tripodSetup": "Place phone on tabletop mini-tripod or chair across table.",
      "framing": "Subject on right two-thirds with cafe ambience softly blurred."
    },
    "commonMistakes": [
      "Slumping over table causing double chin",
      "Gripping mug like a steering wheel"
    ],
    "alternatives": [
      "Taking a real sip with steam rising",
      "Looking down at a pastry or open book"
    ],
    "targetAngles": {
      "leftElbow": 75,
      "rightElbow": 75,
      "leftShoulderTilt": -4,
      "rightShoulderTilt": 4,
      "leftKneeAngle": 90,
      "rightKneeAngle": 90,
      "torsoLean": 6,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.2
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.31
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.46
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.47
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.54,
        "y": 0.43
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.47,
        "y": 0.43
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.56,
        "y": 0.64
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.64
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.57,
        "y": 0.78
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.78
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.92
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.92
      }
    ],
    "accentColor": "#d97706"
  },
  {
    "id": "cafe-chin-rest",
    "name": "Tabletop Chin Rest",
    "category": "Cafe & Dining",
    "sceneCompat": [
      "cafe",
      "restaurant"
    ],
    "suitableElements": [
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Flirty",
      "Intimate",
      "Charming"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    "shotType": "Portrait",
    "headDirection": "Resting chin on knuckles or palm, direct playful eye contact.",
    "facialExpression": "Engaging, sparkling eyes with gentle smile.",
    "handPosition": "One elbow on table, chin resting lightly on fingers; other hand near coffee cup.",
    "legPosition": "Seated at bistro table.",
    "cameraAngle": "Eye-level across table.",
    "cameraDistance": "1.2 meters.",
    "photographyTips": [
      "Do not press heavy weight into your face to avoid distorting your cheek line.",
      "Keep fingers delicate and loose near the jaw."
    ],
    "description": "A classic dining portrait radiating warmth across the table like you are sharing a secret.",
    "vibe": "Charming, sweet, and intimate.",
    "tags": [
      "chinrest",
      "portrait",
      "cafe",
      "dating"
    ],
    "bodyArrangement": {
      "head": "Tilted 10 degrees resting on fingers.",
      "shoulders": "One shoulder raised to support resting elbow.",
      "armsAndHands": "Left elbow planted on wood; fingertips touching jaw.",
      "legsAndFeet": "Comfortable under table.",
      "weightDistribution": "Centered on chair."
    },
    "cameraAdvice": {
      "angle": "Eye-level straight across.",
      "distance": "1.2m close portrait.",
      "height": "Sitting eye level.",
      "tripodSetup": "Tabletop mount 1m away.",
      "framing": "Tight portrait with cup or vase in foreground blur."
    },
    "commonMistakes": [
      "Squishing cheek skin with tight fist",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Both elbows on table resting chin between both hands"
    ],
    "targetAngles": {
      "leftElbow": 60,
      "rightElbow": 140,
      "leftShoulderTilt": 8,
      "rightShoulderTilt": -5,
      "leftKneeAngle": 90,
      "rightKneeAngle": 90,
      "torsoLean": 5,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.19
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.3
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.44
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.46
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.53,
        "y": 0.24
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.42,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.78
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.78
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.92
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.92
      }
    ],
    "accentColor": "#f43f5e"
  },
  {
    "id": "cafe-menu-browse",
    "name": "The Artisan Menu Browse",
    "category": "Cafe & Dining",
    "sceneCompat": [
      "cafe",
      "restaurant"
    ],
    "suitableElements": [
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Candid",
      "Editorial",
      "Foodie"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking down with inquisitive curiosity at menu or journal.",
    "facialExpression": "Delighted anticipation.",
    "handPosition": "Two hands holding leather or wooden menu board.",
    "legPosition": "Seated upright.",
    "cameraAngle": "Slight high angle over table.",
    "cameraDistance": "1.4 meters.",
    "photographyTips": [
      "Angle the menu board downward slightly so it catches indoor ambient lighting.",
      "Keep your shoulders down and back to keep your neckline clean."
    ],
    "description": "Looking over a culinary menu with candid excitement before ordering your favorite treat.",
    "vibe": "Sophisticated foodie lifestyle.",
    "tags": [
      "menu",
      "foodie",
      "restaurant",
      "candid"
    ],
    "bodyArrangement": {
      "head": "Tilted down 20 degrees toward menu.",
      "shoulders": "Slight forward lean with relaxed posture.",
      "armsAndHands": "Hands holding menu sides at chest height.",
      "legsAndFeet": "Crossed at knees under dining table.",
      "weightDistribution": "Evenly seated."
    },
    "cameraAdvice": {
      "angle": "Slight high angle 15 degrees.",
      "distance": "1.4m.",
      "height": "1.3m looking downward.",
      "tripodSetup": "Stable table clamp or mini tripod.",
      "framing": "Medium close-up showing cutlery and fresh table flowers."
    },
    "commonMistakes": [
      "Dropping chin so far down your neck creases",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Holding phone showing food photo",
      "Writing in travel journal"
    ],
    "targetAngles": {
      "leftElbow": 85,
      "rightElbow": 85,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 90,
      "rightKneeAngle": 90,
      "torsoLean": 8,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.22
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.32
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.45
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.45
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.42
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.42
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.78
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.78
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.92
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.92
      }
    ],
    "accentColor": "#84cc16"
  },
  {
    "id": "cafe-patio-breeze",
    "name": "Sidewalk Patio Espresso",
    "category": "Cafe & Dining",
    "sceneCompat": [
      "cafe",
      "street"
    ],
    "suitableElements": [
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "European",
      "Sunny",
      "Chic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking across cobblestone street, sunglasses resting on hair or bridge.",
    "facialExpression": "Relaxed, radiant, sun-kissed grin.",
    "handPosition": "One hand resting cup on saucer, other hand playing with sunglasses.",
    "legPosition": "Legs crossed gracefully.",
    "cameraAngle": "Side profile across small round patio table.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Shoot through foliage or outdoor umbrella frame for romantic Parisian depth.",
      "Let sunlight catch the rim of the glass cup for sparkling highlights."
    ],
    "description": "European bistro style on an outdoor sidewalk cafe enjoying morning sun and fresh air.",
    "vibe": "Parisian chic and effortless charm.",
    "tags": [
      "patio",
      "bistro",
      "espresso",
      "chic"
    ],
    "bodyArrangement": {
      "head": "Turned 30 degrees toward street life.",
      "shoulders": "Elegantly squared.",
      "armsAndHands": "Right hand holding espresso cup handle delicately.",
      "legsAndFeet": "Knees crossed angled 45 degrees away from camera.",
      "weightDistribution": "Sitting on front half of chair."
    },
    "cameraAdvice": {
      "angle": "Eye-level 3/4 angle.",
      "distance": "2.0m.",
      "height": "1.1m.",
      "tripodSetup": "Mount tripod next to adjacent street planter.",
      "framing": "Capture vintage cafe chair back and street cobblestones."
    },
    "commonMistakes": [
      "Looking directly into bright sun squinting eyes",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Looking right into camera with espresso in toast gesture"
    ],
    "targetAngles": {
      "leftElbow": 110,
      "rightElbow": 80,
      "leftShoulderTilt": -2,
      "rightShoulderTilt": 2,
      "leftKneeAngle": 85,
      "rightKneeAngle": 85,
      "torsoLean": -2,
      "facingAngle": "angled_right"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.49,
        "y": 0.19
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.3
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.31
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.6,
        "y": 0.45
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.43
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.58,
        "y": 0.52
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.46,
        "y": 0.38
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.64
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.64
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.77
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.77
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.54,
        "y": 0.91
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.91
      }
    ],
    "accentColor": "#fbbf24"
  },
  {
    "id": "beach-sunset-shore",
    "name": "Golden Hour Wave Walk",
    "category": "Beach & Outdoor",
    "sceneCompat": [
      "beach",
      "park",
      "outdoor"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Airy",
      "Golden Hour",
      "Dreamy"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Looking down toward foam edge with windblown hair.",
    "facialExpression": "Peaceful, serene, gentle smile.",
    "handPosition": "One arm extended sideways touching breeze, other holding sun hat.",
    "legPosition": "Barefoot walk along foam line, one foot kicking shallow spray.",
    "cameraAngle": "Low angle level with wet reflective sand.",
    "cameraDistance": "Wide full body (3.0 - 4.5 meters).",
    "photographyTips": [
      "Shoot right at shoreline edge to capture mirror reflections on wet sand.",
      "Time your pose when gentle foam recedes to create clean white texture."
    ],
    "description": "Barefoot walk along tidal shoreline at sunset with windblown hair and water reflections.",
    "vibe": "Dreamy, free-spirited, and serene.",
    "tags": [
      "beach",
      "ocean",
      "sunset",
      "barefoot"
    ],
    "bodyArrangement": {
      "head": "Tilted slightly down enjoying ocean spray.",
      "shoulders": "Completely dropped and open to breeze.",
      "armsAndHands": "Left arm floating out softly at 45°; right hand near hat.",
      "legsAndFeet": "Barefoot mid-stride through water.",
      "weightDistribution": "Shifting smoothly from back heel to front toe."
    },
    "cameraAdvice": {
      "angle": "Very low angle near sand surface.",
      "distance": "Full length (3.5m).",
      "height": "Knee height (0.5m).",
      "tripodSetup": "Place tripod firmly on wet packed sand.",
      "framing": "Golden sunset sky top third, water reflection bottom third."
    },
    "commonMistakes": [
      "Stiff arms pressed against sides",
      "Looking straight into harsh sun"
    ],
    "alternatives": [
      "Running lightly away from camera looking back"
    ],
    "targetAngles": {
      "leftElbow": 155,
      "rightElbow": 95,
      "leftShoulderTilt": -5,
      "rightShoulderTilt": 8,
      "leftKneeAngle": 175,
      "rightKneeAngle": 155,
      "torsoLean": -4,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.52,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.65,
        "y": 0.38
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.38
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.72,
        "y": 0.45
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.25
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.86
      }
    ],
    "accentColor": "#06b6d4"
  },
  {
    "id": "beach-dune-sit",
    "name": "Coastal Dune Recline",
    "category": "Beach & Outdoor",
    "sceneCompat": [
      "beach",
      "park"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Boho",
      "Summer",
      "Natural"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Seated",
    "headDirection": "Tilted toward shoulder, gazing out toward waves.",
    "facialExpression": "Dreamy, quiet contentment.",
    "handPosition": "One arm braced in sand behind, other resting over bent knee.",
    "legPosition": "One knee bent upward, other leg resting flat on warm sand.",
    "cameraAngle": "Sand level looking slightly up.",
    "cameraDistance": "2.5 meters.",
    "photographyTips": [
      "Position yourself on the crest of the sand dune for clean sky backdrop.",
      "Sift a pinch of dry sand through your fingers for natural dynamic motion."
    ],
    "description": "Relaxed seated silhouette on a coastal sand dune overlooking the ocean expanse.",
    "vibe": "Peaceful, bohemian summer nostalgia.",
    "tags": [
      "dune",
      "beach",
      "seated",
      "summer"
    ],
    "bodyArrangement": {
      "head": "Tilted 15 degrees right.",
      "shoulders": "Back and relaxed.",
      "armsAndHands": "Left hand planted in sand behind hip; right hand draped on knee.",
      "legsAndFeet": "Left leg bent vertical, right leg relaxed on sand.",
      "weightDistribution": "60% hips on sand, 40% rear supporting arm."
    },
    "cameraAdvice": {
      "angle": "Level with sand dune crest.",
      "distance": "2.5m.",
      "height": "0.6m.",
      "tripodSetup": "Low ground tripod or beanbag on dune.",
      "framing": "Subject sitting on lower left third, sea horizon filling the frame."
    },
    "commonMistakes": [
      "Slumping abdomen into lap",
      "Placing camera too high looking steeply down"
    ],
    "alternatives": [
      "Sitting cross legged holding straw hat"
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 85,
      "leftShoulderTilt": -8,
      "rightShoulderTilt": 8,
      "leftKneeAngle": 70,
      "rightKneeAngle": 140,
      "torsoLean": -12,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.25
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.35
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.36
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.48
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.41,
        "y": 0.47
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.66,
        "y": 0.62
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.66
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.66
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.58
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.78
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.38,
        "y": 0.82
      }
    ],
    "accentColor": "#38bdf8"
  },
  {
    "id": "beach-hat-hold",
    "name": "Breeze Hat Hold",
    "category": "Beach & Outdoor",
    "sceneCompat": [
      "beach",
      "park",
      "outdoor"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Fashion",
      "Summer",
      "Vibrant"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking over shoulder towards camera with bright laugh.",
    "facialExpression": "Playful, candid, joyful open smile.",
    "handPosition": "Both hands holding brim of wide straw hat against ocean breeze.",
    "legPosition": "Standing with playful weight shift.",
    "cameraAngle": "Eye-level catching golden backlight through hat weave.",
    "cameraDistance": "1.8 meters.",
    "photographyTips": [
      "Let the sun backlight your straw hat to create a warm translucent halo.",
      "Laugh naturally on count 3 to get spontaneous micro-expressions."
    ],
    "description": "Charming seaside portrait catching your sunhat against a playful summer gust.",
    "vibe": "Sun-drenched vacation joy.",
    "tags": [
      "sunhat",
      "beach",
      "summer",
      "playful"
    ],
    "bodyArrangement": {
      "head": "Turned 30 degrees toward camera, chin elevated.",
      "shoulders": "Slightly raised with arms up.",
      "armsAndHands": "Both elbows bent outward, hands lightly grasping hat brim.",
      "legsAndFeet": "Soft stance.",
      "weightDistribution": "Evenly balanced."
    },
    "cameraAdvice": {
      "angle": "Straight-on eye level.",
      "distance": "Medium (1.8m).",
      "height": "1.4m.",
      "tripodSetup": "Mount at eye level with sun behind subject.",
      "framing": "Frame waist-up with sparkling sea ripples behind."
    },
    "commonMistakes": [
      "Pulling hat so low it casts deep shadow over eyes",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Holding hat at hip level"
    ],
    "targetAngles": {
      "leftElbow": 65,
      "rightElbow": 65,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 175,
      "rightKneeAngle": 175,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.22
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.32
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.41,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.65,
        "y": 0.28
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.35,
        "y": 0.28
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.57,
        "y": 0.16
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.43,
        "y": 0.16
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.56
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.56
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.74
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.74
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#f59e0b"
  },
  {
    "id": "beach-waterline-turn",
    "name": "Water's Edge Turnaround",
    "category": "Beach & Outdoor",
    "sceneCompat": [
      "beach"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Dynamic",
      "Romantic",
      "Cinematic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Looking back over left shoulder with bright spontaneous smile.",
    "facialExpression": "Pure uninhibited laughter and movement.",
    "handPosition": "One hand trailing in sea spray, other gathering skirt or hem.",
    "legPosition": "Walking away from camera and turning upper torso back.",
    "cameraAngle": "Low angle.",
    "cameraDistance": "3.0 meters.",
    "photographyTips": [
      "Take 3 gentle strides away from the phone, then swivel your shoulders back toward the lens on the fourth count.",
      "Use burst capture to freeze glistening water drops."
    ],
    "description": "Dynamic turnaround walking along the surf, capturing genuine motion and ocean reflection.",
    "vibe": "Spontaneous cinematic romance.",
    "tags": [
      "turnaround",
      "motion",
      "beach",
      "candid"
    ],
    "bodyArrangement": {
      "head": "Turned 70 degrees looking back over left shoulder.",
      "shoulders": "Twisted in athletic 3/4 turn.",
      "armsAndHands": "Arms lifted slightly away from torso to accentuate waist curve.",
      "legsAndFeet": "Rear foot stepping forward into water.",
      "weightDistribution": "Moving weight smoothly forward."
    },
    "cameraAdvice": {
      "angle": "Low angle (0.8m).",
      "distance": "3.0m.",
      "height": "Knee height.",
      "tripodSetup": "Position tripod securely on dry sand at edge of wet tide.",
      "framing": "Leave open space in direction of the turn."
    },
    "commonMistakes": [
      "Twisting neck without turning shoulders causing neck strain",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Looking down at water ripples instead of back at camera"
    ],
    "targetAngles": {
      "leftElbow": 150,
      "rightElbow": 140,
      "leftShoulderTilt": 6,
      "rightShoulderTilt": -6,
      "leftKneeAngle": 165,
      "rightKneeAngle": 145,
      "torsoLean": 4,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.54,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.65,
        "y": 0.55
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.38,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.55
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.42,
        "y": 0.85
      }
    ],
    "accentColor": "#0284c7"
  },
  {
    "id": "urban-crosswalk-stride",
    "name": "The Crosswalk Stride",
    "category": "Street & Urban",
    "sceneCompat": [
      "street"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Fast-Paced",
      "Fashion",
      "Architectural"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Straight forward with intense runway gaze or slight turn toward traffic.",
    "facialExpression": "Fierce, confident, neutral high-fashion expression.",
    "handPosition": "Hands swinging in natural walking rhythm with long fingers.",
    "legPosition": "Exaggerated mid-stride with wide stance across zebra crossing lines.",
    "cameraAngle": "Low angle (knee height) looking up along street canyon.",
    "cameraDistance": "3.5 - 5.0 meters.",
    "photographyTips": [
      "Only shoot on designated pedestrian crossings when traffic signals are completely clear and safe.",
      "Use zebra stripes as leading lines pointing directly to your stride."
    ],
    "description": "High-fashion metropolitan stride across urban crosswalk stripes with dramatic skyline perspective.",
    "vibe": "Runway energy, chic, and powerful.",
    "tags": [
      "street",
      "crosswalk",
      "runway",
      "fashion"
    ],
    "bodyArrangement": {
      "head": "Held high, chin parallel to ground.",
      "shoulders": "Pulled back, collarbones pronounced.",
      "armsAndHands": "Left arm forward at 30°; right arm trailing in counter-motion.",
      "legsAndFeet": "Front leg fully extended, back heel lifting off asphalt.",
      "weightDistribution": "Dynamic weight transfer through midfoot."
    },
    "cameraAdvice": {
      "angle": "Low angle near pavement.",
      "distance": "Full length wide (4m).",
      "height": "Knee level.",
      "tripodSetup": "Place tripod safely on sidewalk curb facing zebra lines.",
      "framing": "Vertical composition emphasizing tall skyscrapers above."
    },
    "commonMistakes": [
      "Looking down at your shoes",
      "Safety hazards: always prioritize pedestrian traffic rules"
    ],
    "alternatives": [
      "Paused mid-stride looking back toward camera"
    ],
    "targetAngles": {
      "leftElbow": 150,
      "rightElbow": 140,
      "leftShoulderTilt": -4,
      "rightShoulderTilt": 4,
      "leftKneeAngle": 175,
      "rightKneeAngle": 145,
      "torsoLean": 2,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.16
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.27
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.27
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.65,
        "y": 0.54
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.35,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.52
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.52
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.58,
        "y": 0.68
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.66
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.62,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.38,
        "y": 0.84
      }
    ],
    "accentColor": "#ec4899"
  },
  {
    "id": "urban-brick-lean",
    "name": "Downtown Alleyway Wall Lean",
    "category": "Street & Urban",
    "sceneCompat": [
      "street",
      "wall"
    ],
    "suitableElements": [
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Edgy",
      "Cool",
      "Editorial"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Tilted slightly away from wall, eyes locking into camera lens.",
    "facialExpression": "Subtle smolder, mysterious and composed.",
    "handPosition": "One hand hooked in pocket, other hand resting on brick wall.",
    "legPosition": "One foot resting flat back against brick, supporting leg straight.",
    "cameraAngle": "Waist-height parallel to wall.",
    "cameraDistance": "2.5 meters.",
    "photographyTips": [
      "Position yourself so the brick wall extends into the background for great vanishing point perspective.",
      "Rest your sole flat against the wall 30cm off the ground for effortless urban attitude."
    ],
    "description": "An iconic street-style pose with one sole resting back against textured brick or concrete.",
    "vibe": "Grungy, authentic downtown cool.",
    "tags": [
      "brickwall",
      "streetwear",
      "sneakers",
      "edgy"
    ],
    "bodyArrangement": {
      "head": "Direct confident gaze.",
      "shoulders": "Relaxed against wall plane.",
      "armsAndHands": "Left hand flat against brick; right hand in jacket pocket.",
      "legsAndFeet": "Left foot sole planted on brick at knee height; right leg standing firm.",
      "weightDistribution": "80% ground leg, 20% wall foot."
    },
    "cameraAdvice": {
      "angle": "Slight low angle.",
      "distance": "2.5m.",
      "height": "1.0m.",
      "tripodSetup": "Mount tripod parallel to alleyway wall.",
      "framing": "Subject on one side with wall texture extending into blur."
    },
    "commonMistakes": [
      "Dirtying clean sneakers on wall",
      "Leaning too hard making shoulders look hunchback"
    ],
    "alternatives": [
      "Both hands in pockets leaning back with both heels on ground"
    ],
    "targetAngles": {
      "leftElbow": 135,
      "rightElbow": 100,
      "leftShoulderTilt": -6,
      "rightShoulderTilt": 6,
      "leftKneeAngle": 120,
      "rightKneeAngle": 175,
      "torsoLean": -5,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.38
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.41,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.66,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.43,
        "y": 0.5
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.58,
        "y": 0.65
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.46,
        "y": 0.7
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.62,
        "y": 0.76
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.88
      }
    ],
    "accentColor": "#f43f5e"
  },
  {
    "id": "urban-curb-sit",
    "name": "Street Corner Curb Sit",
    "category": "Street & Urban",
    "sceneCompat": [
      "street"
    ],
    "suitableElements": [
      "stairs",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Candid",
      "Sneakerhead",
      "Chill"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
    "shotType": "Seated",
    "headDirection": "Looking down toward sneakers or looking off-camera with earphones in.",
    "facialExpression": "Relaxed, contemplative, unfazed.",
    "handPosition": "Hands clasped between knees or resting loosely on knees.",
    "legPosition": "Seated on concrete curb or low stoop, sneakers front and center.",
    "cameraAngle": "Low angle street level.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Emphasize your favorite footwear by keeping your front sneaker closest to lens.",
      "Check that street is clean and clear of road debris before sitting."
    ],
    "description": "Casual street-culture stoop sit showcasing sneakers and modern urban streetwear silhouettes.",
    "vibe": "Laid-back city youth culture.",
    "tags": [
      "sneakers",
      "curb",
      "streetwear",
      "seated"
    ],
    "bodyArrangement": {
      "head": "Tilted forward 15 degrees.",
      "shoulders": "Slightly rounded forward naturally.",
      "armsAndHands": "Forearms resting on thighs, hands loose.",
      "legsAndFeet": "One leg extended forward, one foot tucked under curb edge.",
      "weightDistribution": "Centered on curb ledge."
    },
    "cameraAdvice": {
      "angle": "Low angle near asphalt.",
      "distance": "2.0m.",
      "height": "0.4m.",
      "tripodSetup": "Low mini tripod on pavement.",
      "framing": "Diagonal framing showing street curb line vanishing behind."
    },
    "commonMistakes": [
      "Sitting so low that knees obscure your entire torso",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Leaning back on elbows against the curb"
    ],
    "targetAngles": {
      "leftElbow": 100,
      "rightElbow": 100,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 80,
      "rightKneeAngle": 110,
      "torsoLean": 10,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.24
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.35
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.35
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.61,
        "y": 0.48
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.48
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.55,
        "y": 0.56
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.56
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.62
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.64
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.82
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.38,
        "y": 0.86
      }
    ],
    "accentColor": "#a855f7"
  },
  {
    "id": "urban-metro-waiting",
    "name": "Subway Station Metro Wait",
    "category": "Street & Urban",
    "sceneCompat": [
      "indoor",
      "street",
      "wall"
    ],
    "suitableElements": [
      "pillar",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Cinematic",
      "Moody",
      "Commuter"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Looking along the track line into distance.",
    "facialExpression": "Focused, calm commuter expression.",
    "handPosition": "Hands holding tote or straps; earphones in ears.",
    "legPosition": "Feet together, weight casually shifted onto one hip.",
    "cameraAngle": "Eye-level catching platform pillars.",
    "cameraDistance": "3.0 meters.",
    "photographyTips": [
      "Line up station pillars in repetition behind you for cinematic depth.",
      "Shoot with cool fluorescent or neon lighting for contemporary sci-fi mood."
    ],
    "description": "Moody transit platform portrait waiting for the downtown express train with headphones on.",
    "vibe": "Modern metropolitan moodiness.",
    "tags": [
      "subway",
      "transit",
      "moody",
      "headphones"
    ],
    "bodyArrangement": {
      "head": "Turned 40 degrees looking down tracks.",
      "shoulders": "Slightly rounded in modern casual stance.",
      "armsAndHands": "Hands tucked into trench coat or hoodie pockets.",
      "legsAndFeet": "Soft stance near platform safety line.",
      "weightDistribution": "Weight settled on right hip."
    },
    "cameraAdvice": {
      "angle": "Straight eye level.",
      "distance": "3.0m.",
      "height": "1.4m.",
      "tripodSetup": "Mount tripod out of commuter walkways.",
      "framing": "Perspective shot along repeating platform light fixtures."
    },
    "commonMistakes": [
      "Standing dangerously close to platform edge",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Checking wristwatch or phone"
    ],
    "targetAngles": {
      "leftElbow": 120,
      "rightElbow": 120,
      "leftShoulderTilt": 4,
      "rightShoulderTilt": -4,
      "leftKneeAngle": 175,
      "rightKneeAngle": 165,
      "torsoLean": 3,
      "facingAngle": "angled_right"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.48,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.56,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.6,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.54,
        "y": 0.5
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.5
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.71
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.7
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.88
      }
    ],
    "accentColor": "#6366f1"
  },
  {
    "id": "seated-step-lean",
    "name": "Marble Staircase Recline",
    "category": "Sitting & Low-Movement",
    "sceneCompat": [
      "staircase",
      "landmark",
      "outdoor"
    ],
    "suitableElements": [
      "stairs",
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Editorial",
      "Architectural",
      "Relaxed"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Seated",
    "headDirection": "Tilted back 15° with chin slightly up, gazing down at camera.",
    "facialExpression": "High-fashion calm, effortless elegance.",
    "handPosition": "One arm resting along upper step tread, other hand draped over elevated knee.",
    "legPosition": "One leg stretched 2 steps down, other knee bent on current tier.",
    "cameraAngle": "Low angle (from bottom step looking up 25°).",
    "cameraDistance": "2.5 - 3.5 meters.",
    "photographyTips": [
      "Extend the lower leg directly toward camera to create endless vertical leg lines.",
      "Keep your torso elongated; lean back from hips rather than curving upper spine."
    ],
    "description": "A sculptural, architectural pose sitting across grand stone or museum stairs with graceful staggered limbs.",
    "vibe": "Museum elegance, relaxed poise.",
    "tags": [
      "stairs",
      "seated",
      "editorial",
      "steps"
    ],
    "bodyArrangement": {
      "head": "Lifted with subtle side tilt.",
      "shoulders": "Angled diagonally; one shoulder supported by upper step.",
      "armsAndHands": "Left arm braced on upper step; right wrist limp over knee.",
      "legsAndFeet": "Asymmetric levels: left knee bent high, right foot on bottom tread.",
      "weightDistribution": "Hips firmly planted with upper body leaning back."
    },
    "cameraAdvice": {
      "angle": "Low angle from base of stairs looking upward.",
      "distance": "Medium (3.0m).",
      "height": "Knee height.",
      "tripodSetup": "Place tripod 3 steps below subject on flat landing.",
      "framing": "Use descending stair lines as diagonal leading vectors."
    },
    "commonMistakes": [
      "Collapsing your stomach into your lap",
      "Clenching resting fingers into fists"
    ],
    "alternatives": [
      "Both elbows on upper step leaning back with straight legs"
    ],
    "targetAngles": {
      "leftElbow": 155,
      "rightElbow": 85,
      "leftShoulderTilt": -12,
      "rightShoulderTilt": 12,
      "leftKneeAngle": 65,
      "rightKneeAngle": 150,
      "torsoLean": -10,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.22
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.32
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.34
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.65,
        "y": 0.44
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.45
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.68,
        "y": 0.58
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.44,
        "y": 0.5
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.62
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.63
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.57,
        "y": 0.56
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.76
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.39,
        "y": 0.88
      }
    ],
    "accentColor": "#8b5cf6"
  },
  {
    "id": "seated-park-bench",
    "name": "Park Bench Diagonal Sit",
    "category": "Sitting & Low-Movement",
    "sceneCompat": [
      "park",
      "garden",
      "outdoor"
    ],
    "suitableElements": [
      "bench",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Seated",
    "styles": [
      "Candid",
      "Relaxed",
      "Nature"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking across green lawn, smiling gently at sunlight.",
    "facialExpression": "Sweet, content, serene.",
    "handPosition": "One arm stretched along wooden bench backrest, other resting in lap.",
    "legPosition": "Legs angled sideways with ankles crossed.",
    "cameraAngle": "45-degree angle from end of bench.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Angle your body 45 degrees to the camera rather than sitting square on to slim your silhouette.",
      "Drape your arm naturally along the wooden backrest with soft fingers."
    ],
    "description": "Graceful diagonal sit on a public wooden bench surrounded by garden greenery.",
    "vibe": "Peaceful afternoon in the botanical gardens.",
    "tags": [
      "bench",
      "park",
      "nature",
      "sitting"
    ],
    "bodyArrangement": {
      "head": "Tilted 10 degrees toward backrest.",
      "shoulders": "Turned at 45 degree angle.",
      "armsAndHands": "Left arm resting on top rail of bench; right hand on thigh.",
      "legsAndFeet": "Crossed at calves or ankles.",
      "weightDistribution": "Comfortable sit against back slats."
    },
    "cameraAdvice": {
      "angle": "Semi-profile 45 degrees.",
      "distance": "2.0m.",
      "height": "1.1m (eye level).",
      "tripodSetup": "Place tripod near grass border 2m from bench.",
      "framing": "Include wooden slats leading toward subject."
    },
    "commonMistakes": [
      "Slouching back until spine curves into a C shape",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Sitting with legs pulled up onto bench holding book"
    ],
    "targetAngles": {
      "leftElbow": 120,
      "rightElbow": 100,
      "leftShoulderTilt": 6,
      "rightShoulderTilt": -6,
      "leftKneeAngle": 90,
      "rightKneeAngle": 90,
      "torsoLean": -4,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.2
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.31
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.65,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.45
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.7,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.63
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.63
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.77
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.77
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.54,
        "y": 0.92
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.92
      }
    ],
    "accentColor": "#10b981"
  },
  {
    "id": "seated-armchair-lounge",
    "name": "Cozy Armchair Reading",
    "category": "Sitting & Low-Movement",
    "sceneCompat": [
      "indoor",
      "cafe"
    ],
    "suitableElements": [
      "chair",
      "table"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Gentle / Low Movement",
    "styles": [
      "Hyggelig",
      "Warm",
      "Intellectual"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking down at open book or journal with gentle smile.",
    "facialExpression": "Absorbed, peaceful, serene.",
    "handPosition": "Two hands holding book spine or resting on linen armrest.",
    "legPosition": "Curled up into velvet or leather armchair.",
    "cameraAngle": "Eye-level 3/4 angle.",
    "cameraDistance": "1.8 meters.",
    "photographyTips": [
      "Turn on warm floor lamp behind chair to create soft golden rim light on your hair.",
      "Tuck wool blanket around knees for cozy winter lifestyle aesthetic."
    ],
    "description": "Immersed in reading inside a vintage upholstered armchair next to a glowing fireplace or bookshelf.",
    "vibe": "Quiet literary luxury.",
    "tags": [
      "reading",
      "armchair",
      "cozy",
      "indoor"
    ],
    "bodyArrangement": {
      "head": "Tilted 15 degrees down over pages.",
      "shoulders": "Soft and nestled into cushions.",
      "armsAndHands": "Hands cradling paperback at lap height.",
      "legsAndFeet": "Tucked sideways on seat cushion.",
      "weightDistribution": "Cushioned and fully relaxed."
    },
    "cameraAdvice": {
      "angle": "Eye-level from slight side.",
      "distance": "1.8m.",
      "height": "1.1m.",
      "tripodSetup": "Mount at seated height opposite chair.",
      "framing": "Include warm lampshade and textured rug in composition."
    },
    "commonMistakes": [
      "Tucking chin too far into chest blocking neck",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Looking up from book directly at camera with half-smile"
    ],
    "targetAngles": {
      "leftElbow": 80,
      "rightElbow": 80,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 60,
      "rightKneeAngle": 60,
      "torsoLean": 5,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.22
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.32
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.45
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.45
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.55,
        "y": 0.44
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.44
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.68
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.68
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.52,
        "y": 0.78
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.48,
        "y": 0.78
      }
    ],
    "accentColor": "#d97706"
  },
  {
    "id": "seated-floor-crosslegged",
    "name": "Minimalist Floor Cross-Legged",
    "category": "Sitting & Low-Movement",
    "sceneCompat": [
      "indoor",
      "studio"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Gentle / Low Movement",
    "styles": [
      "Zen",
      "Minimalist",
      "Editorial"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Straight on with quiet poise and serene eye contact.",
    "facialExpression": "Grounded, peaceful, centered.",
    "handPosition": "Hands resting palms-up or palms-down on knees.",
    "legPosition": "Simple cross-legged (Sukhasana) on floor rug.",
    "cameraAngle": "Floor level looking straight on.",
    "cameraDistance": "2.2 meters.",
    "photographyTips": [
      "Lengthen your spine as if pulled upward by an invisible crown thread.",
      "Shoot in a room with clean neutral walls and minimal clutter."
    ],
    "description": "Clean, grounded floor portrait with upright posture and serene visual balance.",
    "vibe": "Zen, modern stillness, and mindful clarity.",
    "tags": [
      "floor",
      "crosslegged",
      "zen",
      "minimalist"
    ],
    "bodyArrangement": {
      "head": "Centered, crown high.",
      "shoulders": "Rolled down and back away from neck.",
      "armsAndHands": "Hands resting on respective knees.",
      "legsAndFeet": "Crossed comfortably at shins.",
      "weightDistribution": "Sit bones grounded evenly."
    },
    "cameraAdvice": {
      "angle": "Floor level straight.",
      "distance": "2.2m.",
      "height": "0.6m.",
      "tripodSetup": "Low mini tripod on floor.",
      "framing": "Symmetric center framing with plenty of negative space."
    },
    "commonMistakes": [
      "Slouching lower back causing rounded spine",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Leaning forward with chin resting on both fists"
    ],
    "targetAngles": {
      "leftElbow": 150,
      "rightElbow": 150,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 45,
      "rightKneeAngle": 45,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.22
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.32
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.32
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.47
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.37,
        "y": 0.47
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.61,
        "y": 0.62
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.39,
        "y": 0.62
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.66,
        "y": 0.74
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.34,
        "y": 0.74
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.54,
        "y": 0.82
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.82
      }
    ],
    "accentColor": "#14b8a6"
  },
  {
    "id": "fullbody-confident-stride",
    "name": "The Editorial Power Stride",
    "category": "Full-Body Portraits",
    "sceneCompat": [
      "studio",
      "street",
      "wall",
      "landmark"
    ],
    "suitableElements": [
      "open_space",
      "wall"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Vogue",
      "Sharp",
      "Editorial"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Straight forward with fierce, composed confidence.",
    "facialExpression": "Neutral high-fashion calm with relaxed parted lips.",
    "handPosition": "One arm extended with relaxed hand touching hip, other arm swinging loosely.",
    "legPosition": "Sharp forward stride, front toe pointing directly at camera.",
    "cameraAngle": "Low angle (navel to hip level, tilted up 8°).",
    "cameraDistance": "3.0 - 4.0 meters.",
    "photographyTips": [
      "Point your front toe toward the lens to make legs look elongated and slim.",
      "Drop your back shoulder to accentuate vertical lines."
    ],
    "description": "A sharp, commanding full-body editorial pose with runway presence and elongated lines.",
    "vibe": "Authoritative, fashionable, and sleek.",
    "tags": [
      "fullbody",
      "runway",
      "power",
      "vogue"
    ],
    "bodyArrangement": {
      "head": "Lifted, chin parallel to floor, eyes locking lens.",
      "shoulders": "Slightly asymmetric: one shoulder dropped 5° for dynamic tension.",
      "armsAndHands": "Left hand placed lightly on high waist; right arm swinging naturally.",
      "legsAndFeet": "Front leg stepping forward along a straight line, back heel lifting.",
      "weightDistribution": "60% front foot, 40% back toe push."
    },
    "cameraAdvice": {
      "angle": "Waist-height tilted up 8 degrees.",
      "distance": "Full length (3.5m).",
      "height": "Navel level (approx 1.0m).",
      "tripodSetup": "Mount tripod at 1m with wide aspect portrait framing.",
      "framing": "Subject centered with generous vertical headroom."
    },
    "commonMistakes": [
      "Locking knees stiffly",
      "Placing hand too low on hip bone instead of high waist"
    ],
    "alternatives": [
      "Both hands resting lightly on waist",
      "Hands hanging in relaxed runway drop"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 165,
      "leftShoulderTilt": -6,
      "rightShoulderTilt": 6,
      "leftKneeAngle": 175,
      "rightKneeAngle": 150,
      "torsoLean": -2,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.16
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.27
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.64,
        "y": 0.38
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.36,
        "y": 0.54
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.52
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.69
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.67
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.85
      }
    ],
    "accentColor": "#6366f1"
  },
  {
    "id": "fullbody-s-curve",
    "name": "Classic S-Curve Silhouette",
    "category": "Full-Body Portraits",
    "sceneCompat": [
      "studio",
      "wall",
      "outdoor"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Classic",
      "Flattering",
      "Timeless"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Tilted gently towards higher shoulder.",
    "facialExpression": "Graceful, soft smile.",
    "handPosition": "Hands resting naturally along thighs or thumbs in front pockets.",
    "legPosition": "One knee bent slightly inward, weight on back hip creating gentle S curve.",
    "cameraAngle": "Straight on eye-to-chest level.",
    "cameraDistance": "3.0 meters.",
    "photographyTips": [
      "Shift your entire weight onto the back leg and let your front hip relax down.",
      "Keep space between your upper arms and your torso to reveal waist contours."
    ],
    "description": "The universally flattering classic portrait stance creating a natural hourglass line.",
    "vibe": "Timeless grace and flattering proportions.",
    "tags": [
      "scurve",
      "fullbody",
      "flattering",
      "classic"
    ],
    "bodyArrangement": {
      "head": "Subtle 5 degree tilt toward dropped shoulder.",
      "shoulders": "Angled slightly opposite to hip line.",
      "armsAndHands": "Arms loose, knuckles lightly grazing outer thighs.",
      "legsAndFeet": "Front knee soft and bent across centerline.",
      "weightDistribution": "80% back leg, 20% front toe."
    },
    "cameraAdvice": {
      "angle": "Chest height straight.",
      "distance": "3.0m.",
      "height": "1.2m.",
      "tripodSetup": "Level tripod 3m away.",
      "framing": "Full height with 15% headroom and clean floor line."
    },
    "commonMistakes": [
      "Standing flat on both heels like a soldier at attention",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "One hand touching collarbone"
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 165,
      "leftShoulderTilt": 5,
      "rightShoulderTilt": -5,
      "leftKneeAngle": 180,
      "rightKneeAngle": 155,
      "torsoLean": 3,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.27
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.61,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.62,
        "y": 0.56
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.38,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.56,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.46,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.89
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.88
      }
    ],
    "accentColor": "#ec4899"
  },
  {
    "id": "fullbody-arms-folded",
    "name": "Open Folded Arms Stance",
    "category": "Full-Body Portraits",
    "sceneCompat": [
      "studio",
      "wall",
      "street"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Confident",
      "Direct",
      "Contemporary"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Straight on with bold direct eye contact.",
    "facialExpression": "Warm self-assurance with confident smile.",
    "handPosition": "Arms crossed loosely across upper ribs with hands visible over biceps.",
    "legPosition": "Feet shoulder width apart, rooted and steady.",
    "cameraAngle": "Chest level.",
    "cameraDistance": "2.8 meters.",
    "photographyTips": [
      "Keep your hands visible on top of your biceps rather than hiding them under your armpits.",
      "Breathe out and relax your neck so your shoulders do not bunch up around your ears."
    ],
    "description": "An approachable, strong full-body portrait conveying readiness, competence, and clarity.",
    "vibe": "Grounded, capable, and confident.",
    "tags": [
      "foldedarms",
      "fullbody",
      "confident",
      "direct"
    ],
    "bodyArrangement": {
      "head": "Held high, direct gaze.",
      "shoulders": "Square, blades flat on back.",
      "armsAndHands": "Loosely folded across mid-chest, fingertips relaxed on arms.",
      "legsAndFeet": "Shoulder-width stance, toes angled 15 degrees out.",
      "weightDistribution": "50/50 balance."
    },
    "cameraAdvice": {
      "angle": "Straight eye to chest level.",
      "distance": "2.8m.",
      "height": "1.2m.",
      "tripodSetup": "Mount tripod at 1.2m height centered.",
      "framing": "Strong center framing."
    },
    "commonMistakes": [
      "Tucking hands completely out of sight making arms look amputated",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "One arm folded across stomach, other hand touching chin"
    ],
    "targetAngles": {
      "leftElbow": 70,
      "rightElbow": 70,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.46,
        "y": 0.39
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.54,
        "y": 0.39
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.9
      }
    ],
    "accentColor": "#3b82f6"
  },
  {
    "id": "fullbody-34-turn",
    "name": "Three-Quarter Architectural Stance",
    "category": "Full-Body Portraits",
    "sceneCompat": [
      "studio",
      "wall",
      "street"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Sculptural",
      "Modern",
      "Clean"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Turned back toward camera over front shoulder.",
    "facialExpression": "Enigmatic, calm, composed.",
    "handPosition": "One hand hooked in front trouser pocket, other hand relaxed at side.",
    "legPosition": "Legs standing in narrow 3/4 angle, front foot pointed forward.",
    "cameraAngle": "Low angle (waist level, tilted 5° up).",
    "cameraDistance": "3.2 meters.",
    "photographyTips": [
      "Turn hips 45 degrees away from camera while turning only head back to lens.",
      "Elongates torso and creates dynamic diagonal lines across the frame."
    ],
    "description": "A clean 45-degree silhouette turn creating depth and slimming body contours.",
    "vibe": "Modern minimalist elegance.",
    "tags": [
      "threequarter",
      "fullbody",
      "silhouette",
      "chic"
    ],
    "bodyArrangement": {
      "head": "Turned 35 degrees toward lens.",
      "shoulders": "Angled at 45 degree diagonal to camera plane.",
      "armsAndHands": "Front arm resting at seam; back hand in pocket.",
      "legsAndFeet": "Front toe forward, rear foot angled 45 degrees out.",
      "weightDistribution": "70% rear leg, 30% front."
    },
    "cameraAdvice": {
      "angle": "Waist-height slight tilt up.",
      "distance": "3.2m.",
      "height": "1.0m.",
      "tripodSetup": "Mount at 1.0m with portrait aspect ratio.",
      "framing": "Subject on right third, negative architectural space on left."
    },
    "commonMistakes": [
      "Turning body so far away that back looks completely flat",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Both hands in back pockets looking over shoulder"
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 120,
      "leftShoulderTilt": -4,
      "rightShoulderTilt": 4,
      "leftKneeAngle": 175,
      "rightKneeAngle": 160,
      "torsoLean": -2,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.52,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.56,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.45,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.6,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.42,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.62,
        "y": 0.56
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.47,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.46,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.86
      }
    ],
    "accentColor": "#8b5cf6"
  },
  {
    "id": "mirror-selfie-phone-check",
    "name": "The Effortless Mirror Check",
    "category": "Mirror Selfies",
    "sceneCompat": [
      "indoor",
      "studio"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "OOTD",
      "Casual",
      "Aesthetic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Tilted 15° toward phone, eyes glancing at screen or mirror reflection.",
    "facialExpression": "Relaxed pout or soft smirk, cool and nonchalant.",
    "handPosition": "Right hand holding phone at chest height tilted 10°; left hand in pocket.",
    "legPosition": "Legs slightly crossed at shins with weight on rear hip.",
    "cameraAngle": "Chest height reflected in full-length mirror.",
    "cameraDistance": "Arm-length plus reflection (approx 1.0 - 1.8 meters).",
    "photographyTips": [
      "Clean your mirror glass thoroughly before shooting to eliminate flash specks and dust.",
      "Hold the phone at collarbone height to preserve your jawline in the reflection."
    ],
    "description": "The definitive outfit-of-the-day (OOTD) mirror selfie showing fit and silhouette with effortless cool.",
    "vibe": "Modern aesthetic, relatable, chic.",
    "tags": [
      "mirror",
      "ootd",
      "selfie",
      "lifestyle"
    ],
    "bodyArrangement": {
      "head": "Tilted slightly toward camera phone.",
      "shoulders": "One shoulder dropped casually.",
      "armsAndHands": "Right elbow bent at 90° holding device; left arm loose or in pocket.",
      "legsAndFeet": "Front leg crossed over, toe lightly touching floor.",
      "weightDistribution": "80% back leg, hip popped out slightly."
    },
    "cameraAdvice": {
      "angle": "Phone held at upper chest level, tilted 10° forward.",
      "distance": "Reflection distance 1.5m.",
      "height": "Chest height.",
      "tripodSetup": "Handheld mirror shot: keep elbow pinned against ribs for stability.",
      "framing": "Include aesthetic room corner or plants in background reflection."
    },
    "commonMistakes": [
      "Holding phone directly over your face blocking features",
      "Dirty mirror smudges"
    ],
    "alternatives": [
      "Sitting on bedroom floor in front of floor mirror"
    ],
    "targetAngles": {
      "leftElbow": 165,
      "rightElbow": 90,
      "leftShoulderTilt": -5,
      "rightShoulderTilt": 8,
      "leftKneeAngle": 175,
      "rightKneeAngle": 160,
      "torsoLean": -4,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.64,
        "y": 0.55
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.46,
        "y": 0.38
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.87
      }
    ],
    "accentColor": "#a855f7"
  },
  {
    "id": "mirror-selfie-squat",
    "name": "Aesthetic Low Mirror Squat",
    "category": "Mirror Selfies",
    "sceneCompat": [
      "indoor",
      "studio"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Gentle / Low Movement",
    "styles": [
      "Streetwear",
      "Sneaker",
      "Edgy"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
    "shotType": "Seated",
    "headDirection": "Tilted looking right at phone screen reflection.",
    "facialExpression": "Confident, playful smirk.",
    "handPosition": "Phone held low between knees, other forearm rested on thigh.",
    "legPosition": "Crouched in low athletic squat on heels/toes.",
    "cameraAngle": "Low angle reflection.",
    "cameraDistance": "1.2 meters.",
    "photographyTips": [
      "Squat with one knee pointing toward camera and one knee pointed out to frame the shot.",
      "Showcases oversized streetwear pants and sneakers with maximum proportion."
    ],
    "description": "The trending low-squat mirror selfie showing off full streetwear fit and sneaker profile.",
    "vibe": "Gen-Z streetwear swagger.",
    "tags": [
      "squat",
      "mirror",
      "streetwear",
      "sneakers"
    ],
    "bodyArrangement": {
      "head": "Tilted 15 degrees toward screen.",
      "shoulders": "Lowered in athletic crouch.",
      "armsAndHands": "Right hand holding device at knee level; left hand on sneaker or knee.",
      "legsAndFeet": "Low squat, balanced on balls of feet.",
      "weightDistribution": "Centered over feet."
    },
    "cameraAdvice": {
      "angle": "Phone pointing slightly upward into floor mirror.",
      "distance": "1.2m.",
      "height": "Knee level.",
      "tripodSetup": "Handheld in mirror.",
      "framing": "Full frame including sneakers and ceiling lines."
    },
    "commonMistakes": [
      "Rounding back so much your chest disappears",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Sitting flat on floor with legs crossed"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 50,
      "rightKneeAngle": 50,
      "torsoLean": 15,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.28
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.38
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.38
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.5
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.5
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.55,
        "y": 0.58
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.58
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.65
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.65
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.62,
        "y": 0.6
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.38,
        "y": 0.6
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.82
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.82
      }
    ],
    "accentColor": "#ec4899"
  },
  {
    "id": "mirror-selfie-half-turn",
    "name": "Fitting Room Profile Turn",
    "category": "Mirror Selfies",
    "sceneCompat": [
      "indoor"
    ],
    "suitableElements": [
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Minimalist",
      "FitCheck",
      "Chic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking into mirror reflection over high shoulder.",
    "facialExpression": "Clean, understated, sophisticated smile.",
    "handPosition": "Phone held with two hands or one hand elevated near ear.",
    "legPosition": "Turned 45 degrees to show side profile of trousers or dress.",
    "cameraAngle": "Reflected eye level.",
    "cameraDistance": "1.5 meters.",
    "photographyTips": [
      "Angle your hips 45 degrees while keeping phone facing mirror straight for slim silhouette.",
      "Hold phone with fingers along bottom rim to avoid blocking lens with knuckles."
    ],
    "description": "Flattering side-profile mirror check capturing outfit drape and tailored fit lines.",
    "vibe": "Sophisticated fitting room style.",
    "tags": [
      "fitcheck",
      "mirror",
      "profile",
      "fashion"
    ],
    "bodyArrangement": {
      "head": "Turned 30 degrees toward mirror reflection.",
      "shoulders": "Angled diagonally.",
      "armsAndHands": "Phone held securely at collarbone height.",
      "legsAndFeet": "Legs standing in narrow 3/4 alignment.",
      "weightDistribution": "Centered on back hip."
    },
    "cameraAdvice": {
      "angle": "Eye-level reflection.",
      "distance": "1.5m.",
      "height": "1.3m.",
      "tripodSetup": "Handheld mirror.",
      "framing": "Torso to knees framing."
    },
    "commonMistakes": [
      "Holding phone so close to face that screen covers your nose",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Resting free hand on back of hip"
    ],
    "targetAngles": {
      "leftElbow": 100,
      "rightElbow": 90,
      "leftShoulderTilt": 4,
      "rightShoulderTilt": -4,
      "leftKneeAngle": 175,
      "rightKneeAngle": 165,
      "torsoLean": 2,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.57,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.61,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.41,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.54,
        "y": 0.38
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.47,
        "y": 0.38
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.55,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.87
      }
    ],
    "accentColor": "#38bdf8"
  },
  {
    "id": "mirror-selfie-elevator",
    "name": "Elevator Chrome Reflection",
    "category": "Mirror Selfies",
    "sceneCompat": [
      "indoor"
    ],
    "suitableElements": [
      "wall"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Urban",
      "Spontaneous",
      "City"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking down into phone screen with slight head tilt.",
    "facialExpression": "Casual, cool, everyday urban expression.",
    "handPosition": "Holding phone at chest level; other hand holding coffee cup or bag strap.",
    "legPosition": "Standing casually against metal elevator handrail.",
    "cameraAngle": "Eye-level reflection.",
    "cameraDistance": "1.2 meters.",
    "photographyTips": [
      "Use the brushed stainless steel or mirror walls of elevators for industrial cool lighting.",
      "Take advantage of overhead recessed spot lights to highlight collarbones."
    ],
    "description": "Quick spontaneous elevator selfie reflecting city life between appointments.",
    "vibe": "Modern urban hustle.",
    "tags": [
      "elevator",
      "mirror",
      "commute",
      "city"
    ],
    "bodyArrangement": {
      "head": "Tilted 10 degrees down.",
      "shoulders": "Relaxed against elevator handrail.",
      "armsAndHands": "Right hand holding device; left arm loose.",
      "legsAndFeet": "Feet apart.",
      "weightDistribution": "Evenly balanced."
    },
    "cameraAdvice": {
      "angle": "Chest level reflection.",
      "distance": "1.2m.",
      "height": "1.2m.",
      "tripodSetup": "Handheld in mirror.",
      "framing": "Tight upper body framing."
    },
    "commonMistakes": [
      "Shaky hands in moving elevator: wait until doors close and car is steady",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Both hands holding phone together"
    ],
    "targetAngles": {
      "leftElbow": 150,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.64,
        "y": 0.56
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.46,
        "y": 0.4
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#64748b"
  },
  {
    "id": "business-power-lean",
    "name": "The Modern Leader Lean",
    "category": "Professional & Corporate",
    "sceneCompat": [
      "indoor",
      "studio",
      "wall"
    ],
    "suitableElements": [
      "wall",
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Executive",
      "Modern",
      "Credible"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Straight forward with direct, warm, confident eye contact.",
    "facialExpression": "Approachable, warm smile, confident and decisive.",
    "handPosition": "One hand resting casually in suit pocket, other arm gesturing slightly or relaxed.",
    "legPosition": "Standing tall, weight supported by wall or boardroom credenza.",
    "cameraAngle": "Eye-level to chest-level with clean horizontal lines.",
    "cameraDistance": "Medium portrait framing (2.0 - 2.5 meters).",
    "photographyTips": [
      "Button only the top button of your suit jacket when standing for clean lines.",
      "Tilt head 5° toward camera to project warmth and active listening."
    ],
    "description": "An approachable, executive-grade corporate headshot that projects authority without stiffness.",
    "vibe": "Authoritative, visionary, trustworthy.",
    "tags": [
      "business",
      "linkedin",
      "corporate",
      "executive"
    ],
    "bodyArrangement": {
      "head": "Upright with steady, direct eye gaze.",
      "shoulders": "Drawn back, collar straight, lapels sitting flat.",
      "armsAndHands": "Left hand in trouser pocket (thumb out); right arm at side.",
      "legsAndFeet": "Feet shoulder-width apart, solid base.",
      "weightDistribution": "Grounded 50/50 balance."
    },
    "cameraAdvice": {
      "angle": "Straight eye-level.",
      "distance": "Medium portrait (2.2m).",
      "height": "Chest level (approx 1.3m).",
      "tripodSetup": "Mount at chest height with 85mm equivalent lens compression.",
      "framing": "Waist-up with modern architectural office background softly blurred."
    },
    "commonMistakes": [
      "Slumping shoulders forward",
      "Forced unnatural grin instead of authentic smile"
    ],
    "alternatives": [
      "Both hands in pockets with suit jacket unbuttoned",
      "Holding tablet under arm"
    ],
    "targetAngles": {
      "leftElbow": 110,
      "rightElbow": 165,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.52
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.36,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#1e40af"
  },
  {
    "id": "business-desk-forward",
    "name": "Executive Boardroom Knuckle Rest",
    "category": "Professional & Corporate",
    "sceneCompat": [
      "indoor",
      "studio"
    ],
    "suitableElements": [
      "table",
      "chair"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Leadership",
      "Dynamic",
      "Modern"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Straight forward, engaged and attentive.",
    "facialExpression": "Focused, determined, welcoming.",
    "handPosition": "Knuckles resting lightly on polished conference table edge.",
    "legPosition": "Standing behind desk leaning 10 degrees forward.",
    "cameraAngle": "Slight low angle across table.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Lean forward from hips rather than arching your back to show genuine engagement.",
      "Keep table surface tidy with only a sleek notebook or laptop."
    ],
    "description": "Dynamic leadership stance leaning slightly over a conference table projecting vision and command.",
    "vibe": "Strategic visionary presence.",
    "tags": [
      "boardroom",
      "executive",
      "leadership",
      "desk"
    ],
    "bodyArrangement": {
      "head": "Chin slightly raised, forward energy.",
      "shoulders": "Broad and open across table.",
      "armsAndHands": "Fingertips or knuckles resting lightly on wood grain.",
      "legsAndFeet": "Stood 20cm behind desk edge.",
      "weightDistribution": "80% legs, 20% hands on table."
    },
    "cameraAdvice": {
      "angle": "Across boardroom table.",
      "distance": "2.0m.",
      "height": "1.2m.",
      "tripodSetup": "Mount on opposite side of table.",
      "framing": "Leading lines of conference table converging on subject."
    },
    "commonMistakes": [
      "Putting full body weight on hands making knuckles white",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "One hand on table, one hand holding pen"
    ],
    "targetAngles": {
      "leftElbow": 155,
      "rightElbow": 155,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 10,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.59,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.41,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.37,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.6,
        "y": 0.55
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.4,
        "y": 0.55
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.56
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.56
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.74
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.74
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#2563eb"
  },
  {
    "id": "business-arms-folded",
    "name": "Confident Thought Leader",
    "category": "Professional & Corporate",
    "sceneCompat": [
      "indoor",
      "studio",
      "wall"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Classic",
      "Professional",
      "Clean"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Straight on with warm inviting smile.",
    "facialExpression": "Warm, highly capable, friendly executive.",
    "handPosition": "Arms loosely crossed, hands resting flat on biceps.",
    "legPosition": "Standing centered and tall.",
    "cameraAngle": "Eye-level straight on.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Roll your shoulders back and down so your posture feels open rather than guarded.",
      "Show hands and fingers clearly on outer biceps for friendliness."
    ],
    "description": "The definitive executive bio and keynote speaker headshot radiating poise and trust.",
    "vibe": "Warm corporate excellence.",
    "tags": [
      "speaker",
      "thoughtleader",
      "corporate",
      "linkedin"
    ],
    "bodyArrangement": {
      "head": "Level and upright, chin slightly raised.",
      "shoulders": "Relaxed and level.",
      "armsAndHands": "Crossed comfortably at ribs.",
      "legsAndFeet": "Stable stance.",
      "weightDistribution": "Even balance."
    },
    "cameraAdvice": {
      "angle": "Straight eye level.",
      "distance": "2.0m.",
      "height": "1.3m.",
      "tripodSetup": "Mount at 1.3m eye height.",
      "framing": "Waist-up with soft gradient corporate studio backdrop."
    },
    "commonMistakes": [
      "Clenching teeth into an artificial smile",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Hands clasped in front of waist"
    ],
    "targetAngles": {
      "leftElbow": 75,
      "rightElbow": 75,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.46,
        "y": 0.4
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.54,
        "y": 0.4
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#1d4ed8"
  },
  {
    "id": "business-walking-tablet",
    "name": "Active Corporate Walk",
    "category": "Professional & Corporate",
    "sceneCompat": [
      "indoor",
      "street"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Modern",
      "Dynamic",
      "Tech"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Looking slightly off-camera as if entering presentation hall.",
    "facialExpression": "Focused, optimistic, energetic.",
    "handPosition": "One arm carrying tablet or leather portfolio; other swinging naturally.",
    "legPosition": "Mid-stride walking forward through modern glass atrium.",
    "cameraAngle": "Eye-level 3/4 angle.",
    "cameraDistance": "3.0 meters.",
    "photographyTips": [
      "Tuck the tablet comfortably against your forearm so screen faces your body.",
      "Walk at half-speed while continuous capture runs."
    ],
    "description": "Dynamic in-motion corporate portrait of a modern professional on the move between meetings.",
    "vibe": "Modern tech executive agility.",
    "tags": [
      "tablet",
      "motion",
      "corporate",
      "atrium"
    ],
    "bodyArrangement": {
      "head": "Forward focused, energetic gaze.",
      "shoulders": "Square and strong.",
      "armsAndHands": "Left elbow bent carrying device; right arm loose in stride.",
      "legsAndFeet": "Controlled stride, front foot stepping forward.",
      "weightDistribution": "Transferring weight forward."
    },
    "cameraAdvice": {
      "angle": "Straight eye level.",
      "distance": "3.0m.",
      "height": "1.3m.",
      "tripodSetup": "Mount at 1.3m on lobby floor.",
      "framing": "Modern glass atrium architecture vanishing into background."
    },
    "commonMistakes": [
      "Squeezing tablet with white knuckles",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Carrying leather briefcase or travel backpack"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 160,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 175,
      "rightKneeAngle": 155,
      "torsoLean": 2,
      "facingAngle": "angled_left"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.46
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.37,
        "y": 0.54
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.68
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.86
      }
    ],
    "accentColor": "#0284c7"
  },
  {
    "id": "editorial-dramatic-profile",
    "name": "High-Fashion Dramatic Profile",
    "category": "Cinematic & Editorial",
    "sceneCompat": [
      "studio",
      "wall",
      "indoor"
    ],
    "suitableElements": [
      "wall"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Avant-Garde",
      "Sculptural",
      "Moody"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "shotType": "Portrait",
    "headDirection": "Full 90° profile to the left with sharp jawline definition.",
    "facialExpression": "Solemn, cinematic, distant gaze.",
    "handPosition": "One hand touching neck or collarbone with curved, delicate fingers.",
    "legPosition": "Standing tall, weight rooted on rear heel.",
    "cameraAngle": "Level profile shot with deep contrast side lighting (Rembrandt or Split).",
    "cameraDistance": "Tight to medium portrait (1.5 - 2.0 meters).",
    "photographyTips": [
      "Turn off overhead flat lights and use single window light for dramatic sculptural shadows.",
      "Extend neck subtly upward to accentuate jawline and throat silhouette."
    ],
    "description": "A striking profile portrait emphasizing jawline geometry and chiaroscuro shadows.",
    "vibe": "Moody, high-art editorial.",
    "tags": [
      "editorial",
      "profile",
      "jawline",
      "cinematic"
    ],
    "bodyArrangement": {
      "head": "Full 90° profile, chin parallel to floor.",
      "shoulders": "Angled 45° to camera so shoulders do not appear blocky.",
      "armsAndHands": "Left hand raised with delicate fingertips resting along collarbone.",
      "legsAndFeet": "Standing upright with slight weight shift to back leg.",
      "weightDistribution": "Grounded rear balance."
    },
    "cameraAdvice": {
      "angle": "Level eye profile.",
      "distance": "Tight portrait (1.6m).",
      "height": "Exact eye height (approx 1.5m).",
      "tripodSetup": "Mount tripod at exact standing eye height with directional side light.",
      "framing": "Subject on right third looking across empty negative dark space."
    },
    "commonMistakes": [
      "Slumping chest rounding the neck",
      "Stiff claw fingers on collarbone"
    ],
    "alternatives": [
      "Both hands resting lightly behind head with elbows framed wide"
    ],
    "targetAngles": {
      "leftElbow": 65,
      "rightElbow": 170,
      "leftShoulderTilt": 8,
      "rightShoulderTilt": -8,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "profile"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.44,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.52,
        "y": 0.29
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.46,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.58,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.44,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.5,
        "y": 0.28
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.56
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.52,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.48,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.53,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.47,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.53,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.47,
        "y": 0.9
      }
    ],
    "accentColor": "#f43f5e"
  },
  {
    "id": "editorial-shadow-play",
    "name": "Chiaroscuro Window Shadow",
    "category": "Cinematic & Editorial",
    "sceneCompat": [
      "indoor",
      "studio",
      "wall"
    ],
    "suitableElements": [
      "wall"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Moody",
      "FilmNoir",
      "Intense"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "shotType": "Portrait",
    "headDirection": "Tilted slightly, letting venetian blind shadows paint across eyes.",
    "facialExpression": "Enigmatic, piercing direct gaze.",
    "handPosition": "One hand near cheek with fingers softly curled.",
    "legPosition": "Standing close to bright window.",
    "cameraAngle": "Eye-level close up.",
    "cameraDistance": "1.2 meters.",
    "photographyTips": [
      "Position yourself where harsh sunbeams cast linear geometric blind patterns on your face.",
      "Underexpose by 1 full stop to keep shadows deep velvet black."
    ],
    "description": "Moody film noir portrait where high-contrast shadows form geometric art across your features.",
    "vibe": "Mysterious, cinematic film noir.",
    "tags": [
      "chiaroscuro",
      "shadow",
      "noir",
      "editorial"
    ],
    "bodyArrangement": {
      "head": "Turned to catch geometric shadow line.",
      "shoulders": "Slightly angled to window pane.",
      "armsAndHands": "Left hand touching temple or jaw.",
      "legsAndFeet": "Rooted near window sill.",
      "weightDistribution": "Even balance."
    },
    "cameraAdvice": {
      "angle": "Straight eye level.",
      "distance": "1.2m close crop.",
      "height": "Eye level.",
      "tripodSetup": "Mount tripod next to window sill.",
      "framing": "Tight crop focusing on eyes and dramatic shadow transitions."
    },
    "commonMistakes": [
      "Allowing direct sun to blow out highlights on forehead",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Both hands covering lower face with eyes peering through fingers"
    ],
    "targetAngles": {
      "leftElbow": 60,
      "rightElbow": 160,
      "leftShoulderTilt": 4,
      "rightShoulderTilt": -4,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 2,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.3
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.3
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.63,
        "y": 0.43
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.39,
        "y": 0.43
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.54,
        "y": 0.22
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.4,
        "y": 0.56
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.56
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.56
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.74
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.74
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#9333ea"
  },
  {
    "id": "editorial-over-shoulder",
    "name": "Cinematic Trench Coat Turn",
    "category": "Cinematic & Editorial",
    "sceneCompat": [
      "street",
      "studio",
      "wall"
    ],
    "suitableElements": [
      "wall",
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Cinematic",
      "Fashion",
      "Mystery"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking back sharply over turned-up trench coat collar.",
    "facialExpression": "Intense, watchful, cinematic espionage energy.",
    "handPosition": "One hand adjusting popped collar, other hand deep in trench pocket.",
    "legPosition": "Standing with back 3/4 to camera.",
    "cameraAngle": "Eye-level.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Turn up your coat collar to frame your jaw and chin with sharp diagonal lines.",
      "Use street bokeh lights in the evening for romantic mystery."
    ],
    "description": "An evocative detective/cinema over-the-shoulder gaze wrapped in an oversized trench coat.",
    "vibe": "Classic 1960s French New Wave cinema.",
    "tags": [
      "trenchcoat",
      "cinematic",
      "overshoulder",
      "mystery"
    ],
    "bodyArrangement": {
      "head": "Turned 80 degrees back toward lens.",
      "shoulders": "Back to camera, raised coat collar.",
      "armsAndHands": "Left hand touching collar edge; right arm at side.",
      "legsAndFeet": "Turned away from camera.",
      "weightDistribution": "Even balance."
    },
    "cameraAdvice": {
      "angle": "Eye-level.",
      "distance": "2.0m.",
      "height": "1.4m.",
      "tripodSetup": "Mount at 1.4m on pedestrian path.",
      "framing": "Shoulder in foreground corner, intense gaze in focus."
    },
    "commonMistakes": [
      "Hunching shoulders so high that neck completely disappears",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Looking away from camera into foggy distance"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 160,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "back"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.44,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.46,
        "y": 0.26
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.6,
        "y": 0.56
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.44,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.56,
        "y": 0.9
      }
    ],
    "accentColor": "#c026d3"
  },
  {
    "id": "editorial-motion-turn",
    "name": "Slow Shutter Motion Sweep",
    "category": "Cinematic & Editorial",
    "sceneCompat": [
      "studio",
      "street"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Advanced",
    "mobilityLevel": "Standing",
    "styles": [
      "Dynamic",
      "Experimental",
      "HighFashion"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Mid-turn with hair whipping softly across cheek.",
    "facialExpression": "Fierce, uninhibited editorial energy.",
    "handPosition": "Arms floating wide in graceful balletic momentum.",
    "legPosition": "Pirouette turn on balls of feet.",
    "cameraAngle": "Low angle waist level.",
    "cameraDistance": "3.0 meters.",
    "photographyTips": [
      "Spin slowly on a 3-second self timer so camera captures crisp facial focus with fluttering fabric.",
      "Wear flowing silk, linen, or pleats for maximum aerodynamic motion."
    ],
    "description": "Elegantly spinning in motion with fabric and hair billowing in editorial fluidity.",
    "vibe": "Haute couture kinetic poetry.",
    "tags": [
      "motion",
      "spin",
      "editorial",
      "haute"
    ],
    "bodyArrangement": {
      "head": "Turned dynamic with hair movement.",
      "shoulders": "Open and elevated.",
      "armsAndHands": "Arms floating outward like bird wings.",
      "legsAndFeet": "Pivoting on toes.",
      "weightDistribution": "Dynamic rotational balance."
    },
    "cameraAdvice": {
      "angle": "Waist height low angle.",
      "distance": "3.0m.",
      "height": "1.0m.",
      "tripodSetup": "Stable tripod with wide lens.",
      "framing": "Generous negative room on all sides for billowing fabric."
    },
    "commonMistakes": [
      "Spinning too rapidly causing camera to blur your face entirely",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Simple hair flip with hands touching nape of neck"
    ],
    "targetAngles": {
      "leftElbow": 140,
      "rightElbow": 140,
      "leftShoulderTilt": 10,
      "rightShoulderTilt": -10,
      "leftKneeAngle": 175,
      "rightKneeAngle": 160,
      "torsoLean": 5,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.51,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.27
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.43,
        "y": 0.29
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.67,
        "y": 0.36
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.34,
        "y": 0.38
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.74,
        "y": 0.44
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.28,
        "y": 0.46
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.55,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.69
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.54,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.46,
        "y": 0.88
      }
    ],
    "accentColor": "#db2777"
  },
  {
    "id": "couples-whisper-embrace",
    "name": "Sunset Whisper Embrace",
    "category": "Couples & Duo",
    "sceneCompat": [
      "beach",
      "park",
      "landmark",
      "outdoor"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Romantic",
      "Intimate",
      "Warm"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "One partner gently whispering near ear, other laughing with eyes closed.",
    "facialExpression": "Authentic joy, gentle laughter, genuine warmth.",
    "handPosition": "Arms wrapped around partner waist and shoulders with interlaced fingers.",
    "legPosition": "Standing close together, bodies nestled at a 30° angle.",
    "cameraAngle": "Eye-level 3/4 angle with warm golden backlight.",
    "cameraDistance": "Medium couple framing (approx 2.0 - 2.8 meters).",
    "photographyTips": [
      "Whisper an absurd, funny joke into your partner’s ear to trigger real, unforced laughter.",
      "Shoot during golden hour so backlighting wraps warmly around both silhouettes."
    ],
    "description": "An intimate, authentic romantic embrace filled with genuine laughter and warmth.",
    "vibe": "Tender, romantic, and deeply affectionate.",
    "tags": [
      "couples",
      "romantic",
      "embrace",
      "sunset"
    ],
    "bodyArrangement": {
      "head": "Heads close together, forehead or temple touch.",
      "shoulders": "Soft and relaxed into partner hug.",
      "armsAndHands": "Hands resting on partner back, waist, or collar.",
      "legsAndFeet": "Standing close, feet intertwined or side-by-side.",
      "weightDistribution": "Mutual gentle lean."
    },
    "cameraAdvice": {
      "angle": "Semi-profile eye level.",
      "distance": "Medium (2.2m).",
      "height": "Eye level.",
      "tripodSetup": "Mount tripod at eye level with sun behind couple.",
      "framing": "Golden backlight halo with couple centered."
    },
    "commonMistakes": [
      "Stiff posed hugging without genuine emotional connection",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Foreheads touching with closed eyes",
      "Walking hand in hand away"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 4,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.42
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.54,
        "y": 0.48
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.46,
        "y": 0.48
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#f43f5e"
  },
  {
    "id": "couples-forehead-touch",
    "name": "Intimate Forehead Rest",
    "category": "Couples & Duo",
    "sceneCompat": [
      "beach",
      "park",
      "indoor"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Emotional",
      "Intimate",
      "Quiet"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    "shotType": "Portrait",
    "headDirection": "Foreheads gently resting together with eyes closed.",
    "facialExpression": "Soft peaceful smiles, deep emotional intimacy.",
    "handPosition": "Hands cupping partner jaw or resting gently on chest.",
    "legPosition": "Standing chest to chest.",
    "cameraAngle": "Eye-level close up.",
    "cameraDistance": "1.5 meters.",
    "photographyTips": [
      "Close eyes gently rather than squeezing tight to avoid wrinkling brows.",
      "Take a deep synchronized breath together right as camera timer fires."
    ],
    "description": "A timeless romantic moment of stillness with foreheads touching and hearts connected.",
    "vibe": "Deep emotional closeness.",
    "tags": [
      "couples",
      "forehead",
      "intimate",
      "love"
    ],
    "bodyArrangement": {
      "head": "Foreheads resting softly together, chin slightly dipped.",
      "shoulders": "Soft and close.",
      "armsAndHands": "Hands resting on cheeks and neck.",
      "legsAndFeet": "Close together.",
      "weightDistribution": "Shared gentle balance."
    },
    "cameraAdvice": {
      "angle": "Straight profile / semi-profile.",
      "distance": "Tight 1.5m.",
      "height": "Eye level.",
      "tripodSetup": "Mount at 1.4m.",
      "framing": "Tight crop capturing the peaceful space between both faces."
    },
    "commonMistakes": [
      "Bumping noses awkwardly: tilt heads slightly to opposite sides",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Noses touching (Eskimo kiss)"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 6,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.53,
        "y": 0.26
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.47,
        "y": 0.26
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#e11d48"
  },
  {
    "id": "couples-hand-in-hand-walk",
    "name": "Hand-in-Hand Scenic Stroll",
    "category": "Couples & Duo",
    "sceneCompat": [
      "beach",
      "park",
      "street"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Candid",
      "Wanderlust",
      "Joyful"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Looking across at each other laughing mid-walk.",
    "facialExpression": "Spontaneous happiness, wide smiles.",
    "handPosition": "Inner hands linked tightly; outer hands swinging naturally.",
    "legPosition": "Walking together down beach path or park trail.",
    "cameraAngle": "Waist-height.",
    "cameraDistance": "3.5 meters.",
    "photographyTips": [
      "Walk toward the camera while talking about your favorite shared memory.",
      "Keep inner hands linked with interlocked fingers for authentic intimacy."
    ],
    "description": "Candid full-body walk strolling hand-in-hand toward the camera with carefree laughter.",
    "vibe": "Joyful, vibrant couple adventure.",
    "tags": [
      "handinhand",
      "walk",
      "couples",
      "candid"
    ],
    "bodyArrangement": {
      "head": "Turned toward each other smiling.",
      "shoulders": "Relaxed side-by-side.",
      "armsAndHands": "Hands clasped at center.",
      "legsAndFeet": "Synchronized slow stride.",
      "weightDistribution": "Dynamic walking balance."
    },
    "cameraAdvice": {
      "angle": "Waist-height eye level.",
      "distance": "Full length (3.5m).",
      "height": "1.1m.",
      "tripodSetup": "Mount tripod at path center.",
      "framing": "Couple framed in center with wide park path leading forward."
    },
    "commonMistakes": [
      "Looking down at your shoes instead of at each other",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Walking away from camera looking back together"
    ],
    "targetAngles": {
      "leftElbow": 155,
      "rightElbow": 155,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 170,
      "rightKneeAngle": 155,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.41
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.41
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.65,
        "y": 0.55
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.48,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.68
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.57,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.43,
        "y": 0.86
      }
    ],
    "accentColor": "#fb7185"
  },
  {
    "id": "couples-piggyback-fun",
    "name": "Playful Piggyback Lift",
    "category": "Couples & Duo",
    "sceneCompat": [
      "beach",
      "park"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Playful",
      "Energetic",
      "Fun"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Cheek against cheek, grinning widely directly at camera.",
    "facialExpression": "Huge genuine smiles, laughing out loud.",
    "handPosition": "Partner on back wrapping arms loosely around neck; base partner supporting legs.",
    "legPosition": "Base standing strong with slight knee bend for balance.",
    "cameraAngle": "Straight eye level.",
    "cameraDistance": "2.8 meters.",
    "photographyTips": [
      "Safety first: only attempt on soft grass or sand and ensure both partners are comfortable.",
      "Hop up on count 2 so the camera captures peak laugh and smile."
    ],
    "description": "High-energy, playful piggyback portrait showcasing spontaneous romance and fun.",
    "vibe": "Youthful exuberance and pure joy.",
    "tags": [
      "piggyback",
      "couples",
      "playful",
      "laugh"
    ],
    "bodyArrangement": {
      "head": "Cheek-to-cheek with joyful expressions.",
      "shoulders": "Coupled together in fun lift.",
      "armsAndHands": "Supporting thighs and embracing neck.",
      "legsAndFeet": "Strong grounded stance.",
      "weightDistribution": "Shared dynamic lift."
    },
    "cameraAdvice": {
      "angle": "Straight eye level.",
      "distance": "2.8m.",
      "height": "1.3m.",
      "tripodSetup": "Mount at 1.3m on grassy lawn.",
      "framing": "Full body framed with bright outdoor background."
    },
    "commonMistakes": [
      "Grimacing under weight: keep lift light and comfortable",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Spinning embrace with feet lifting off ground"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 90,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 165,
      "rightKneeAngle": 165,
      "torsoLean": 4,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.16
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.26
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.26
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.38
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.38
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.55,
        "y": 0.44
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.44
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#f43f5e"
  },
  {
    "id": "fitness-runner-stretch",
    "name": "Runner's Quad Stretch",
    "category": "Fitness & Sports",
    "sceneCompat": [
      "park",
      "outdoor",
      "street"
    ],
    "suitableElements": [
      "railing",
      "bench",
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Athletic",
      "Clean",
      "Energizing"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Straight forward with focused determination or slight smile.",
    "facialExpression": "Energized, focused, healthy determination.",
    "handPosition": "One hand pulling bent foot gently toward glute; other arm balancing or resting on hip.",
    "legPosition": "Standing tall on one straight leg, opposite knee pointing straight down at ground.",
    "cameraAngle": "Low angle (knee height) looking up to celebrate athleticism.",
    "cameraDistance": "Full length (approx 2.5 - 3.5 meters).",
    "photographyTips": [
      "Keep your standing knee slightly soft rather than hyperextending.",
      "Squeeze knees close together rather than letting the bent knee flare out sideways."
    ],
    "description": "A dynamic athletic quad stretch showcasing balance, fitness, and clean muscle definition.",
    "vibe": "Healthy, disciplined, and vibrant.",
    "tags": [
      "fitness",
      "stretch",
      "running",
      "workout"
    ],
    "bodyArrangement": {
      "head": "Upright, crown toward sky.",
      "shoulders": "Level, blades contracted.",
      "armsAndHands": "Left hand clasping left ankle; right hand on hip or wall.",
      "legsAndFeet": "Right leg grounded; left knee bent 135° pointing straight to ground.",
      "weightDistribution": "Centered on standing foot ball and heel."
    },
    "cameraAdvice": {
      "angle": "Low angle (knee height).",
      "distance": "Full length (3.0m).",
      "height": "Knee level.",
      "tripodSetup": "Mount at 0.6m height on park running trail.",
      "framing": "Dynamic vertical composition with open sky."
    },
    "commonMistakes": [
      "Arching lower back and leaning forward",
      "Flaring knee out to the side"
    ],
    "alternatives": [
      "Calf stretch against tree or park bench",
      "Runner lunging low on track"
    ],
    "targetAngles": {
      "leftElbow": 90,
      "rightElbow": 165,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 45,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.17
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.4
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.57,
        "y": 0.6
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.4,
        "y": 0.52
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.53
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.53
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.54,
        "y": 0.7
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.45,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.6
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.45,
        "y": 0.9
      }
    ],
    "accentColor": "#10b981"
  },
  {
    "id": "fitness-warrior-pose",
    "name": "Grounded Warrior Stance",
    "category": "Fitness & Sports",
    "sceneCompat": [
      "outdoor",
      "park",
      "studio"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Intermediate",
    "mobilityLevel": "Standing",
    "styles": [
      "Yoga",
      "Powerful",
      "Mindful"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    "shotType": "Full-Body",
    "headDirection": "Gazing calmly over front fingertips into the distance.",
    "facialExpression": "Deeply focused, serene warrior concentration.",
    "handPosition": "Arms extended parallel to ground in opposite directions, fingers long.",
    "legPosition": "Wide lunge stance with front knee bent at 90°, back leg straight.",
    "cameraAngle": "Low angle level with front knee.",
    "cameraDistance": "3.5 meters.",
    "photographyTips": [
      "Ensure front knee stacks directly over front ankle without collapsing inward.",
      "Drop your shoulders away from ears to keep upper chest expansive and serene."
    ],
    "description": "The iconic Warrior II yoga posture projecting grounding strength, focus, and poise.",
    "vibe": "Grounded power, mindfulness, and strength.",
    "tags": [
      "yoga",
      "warrior",
      "mindfulness",
      "strength"
    ],
    "bodyArrangement": {
      "head": "Turned over front hand, eyes fixed on horizon.",
      "shoulders": "Directly stacked over hips, arms horizontal.",
      "armsAndHands": "Extended in long straight line from tip to tip.",
      "legsAndFeet": "Front knee 90 degrees; back foot angled 45 degrees.",
      "weightDistribution": "Evenly distributed between both feet."
    },
    "cameraAdvice": {
      "angle": "Low angle horizontal profile.",
      "distance": "Full wide (3.5m).",
      "height": "0.9m.",
      "tripodSetup": "Mount tripod parallel to mat length.",
      "framing": "Wide horizontal landscape orientation capturing entire wingspan."
    },
    "commonMistakes": [
      "Leaning torso forward over front knee instead of centering over pelvis",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Reverse Warrior with back hand on calf and front arm overhead"
    ],
    "targetAngles": {
      "leftElbow": 180,
      "rightElbow": 180,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 90,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.2
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.56,
        "y": 0.3
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.44,
        "y": 0.3
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.68,
        "y": 0.3
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.32,
        "y": 0.3
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.8,
        "y": 0.3
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.2,
        "y": 0.3
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.64,
        "y": 0.68
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.36,
        "y": 0.7
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.64,
        "y": 0.88
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.28,
        "y": 0.88
      }
    ],
    "accentColor": "#10b981"
  },
  {
    "id": "fitness-towel-water",
    "name": "Post-Workout Water Break",
    "category": "Fitness & Sports",
    "sceneCompat": [
      "studio",
      "park",
      "outdoor"
    ],
    "suitableElements": [
      "bench",
      "open_space"
    ],
    "difficulty": "Beginner",
    "mobilityLevel": "Standing",
    "styles": [
      "Candid",
      "Fresh",
      "Sweat"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    "shotType": "Half-Body",
    "headDirection": "Looking across with glowing refreshed grin.",
    "facialExpression": "Satisfied, healthy post-exercise glow.",
    "handPosition": "One hand drinking from sports bottle or holding shaker, towel draped around neck.",
    "legPosition": "Feet shoulder-width, relaxed recovery stance.",
    "cameraAngle": "Chest-level.",
    "cameraDistance": "2.0 meters.",
    "photographyTips": [
      "Natural post-workout glow reflects light beautifully on cheekbones.",
      "Drape a clean athletic towel around the back of your neck for effortless sports authenticity."
    ],
    "description": "Refreshing candid recovery moment enjoying cold water with gym towel draped over shoulders.",
    "vibe": "Accomplished, healthy, revitalized.",
    "tags": [
      "workout",
      "water",
      "recovery",
      "gym"
    ],
    "bodyArrangement": {
      "head": "Lifted, taking a breath.",
      "shoulders": "Towel draped over collarbones.",
      "armsAndHands": "Right hand holding water bottle; left hand resting on towel.",
      "legsAndFeet": "Casual recovery stance.",
      "weightDistribution": "Even balance."
    },
    "cameraAdvice": {
      "angle": "Straight chest level.",
      "distance": "2.0m.",
      "height": "1.2m.",
      "tripodSetup": "Mount tripod at chest height.",
      "framing": "Medium upper body portrait."
    },
    "commonMistakes": [
      "Looking totally exhausted: catch the shot right after catching your breath",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Wiping forehead with towel"
    ],
    "targetAngles": {
      "leftElbow": 110,
      "rightElbow": 65,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 180,
      "rightKneeAngle": 180,
      "torsoLean": 0,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.18
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.28
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.28
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.62,
        "y": 0.42
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.38,
        "y": 0.4
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.56,
        "y": 0.52
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.45,
        "y": 0.28
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.55,
        "y": 0.54
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.45,
        "y": 0.54
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.72
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.44,
        "y": 0.72
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.9
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.44,
        "y": 0.9
      }
    ],
    "accentColor": "#0ea5e9"
  },
  {
    "id": "fitness-track-prep",
    "name": "Sprinter's Track Start",
    "category": "Fitness & Sports",
    "sceneCompat": [
      "outdoor",
      "park",
      "street"
    ],
    "suitableElements": [
      "open_space"
    ],
    "difficulty": "Advanced",
    "mobilityLevel": "Gentle / Low Movement",
    "styles": [
      "Fast",
      "Intense",
      "Athletic"
    ],
    "referenceImage": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    "shotType": "Action",
    "headDirection": "Eyes focused intensely down the running lane.",
    "facialExpression": "High adrenaline, sharp determination.",
    "handPosition": "Fingertips resting in bridge on running track line.",
    "legPosition": "One knee down, rear leg bent in crouched starting block stance.",
    "cameraAngle": "Ground level looking straight into lane.",
    "cameraDistance": "2.5 meters.",
    "photographyTips": [
      "Position camera directly in front of the running lane pointing toward you for high-impact sports magazine perspective.",
      "Keep fingers tented on the asphalt line with flat wrists."
    ],
    "description": "Explosive sprinters starting position poised on the running lane line ready to launch.",
    "vibe": "High-intensity athletic anticipation.",
    "tags": [
      "sprint",
      "track",
      "running",
      "speed"
    ],
    "bodyArrangement": {
      "head": "Chin tucked, eyes tracking forward.",
      "shoulders": "Forward over start line.",
      "armsAndHands": "Fingertips bridged on ground shoulder-width apart.",
      "legsAndFeet": "Front knee bent deep under chest; back knee poised off ground.",
      "weightDistribution": "Loaded on fingertips and balls of feet."
    },
    "cameraAdvice": {
      "angle": "Ground level 0.2m.",
      "distance": "2.5m.",
      "height": "0.3m.",
      "tripodSetup": "Mini tripod or phone propped on running track.",
      "framing": "Direct head-on low angle."
    },
    "commonMistakes": [
      "Collapsing head completely down so face is invisible",
      "Holding tension in jaw or neck instead of naturally breathing out."
    ],
    "alternatives": [
      "Standing start with one foot forward and arms poised"
    ],
    "targetAngles": {
      "leftElbow": 170,
      "rightElbow": 170,
      "leftShoulderTilt": 0,
      "rightShoulderTilt": 0,
      "leftKneeAngle": 65,
      "rightKneeAngle": 110,
      "torsoLean": 25,
      "facingAngle": "front"
    },
    "ghostLandmarks": [
      {
        "id": 0,
        "name": "nose",
        "x": 0.5,
        "y": 0.32
      },
      {
        "id": 11,
        "name": "left_shoulder",
        "x": 0.58,
        "y": 0.4
      },
      {
        "id": 12,
        "name": "right_shoulder",
        "x": 0.42,
        "y": 0.4
      },
      {
        "id": 13,
        "name": "left_elbow",
        "x": 0.6,
        "y": 0.54
      },
      {
        "id": 14,
        "name": "right_elbow",
        "x": 0.4,
        "y": 0.54
      },
      {
        "id": 15,
        "name": "left_wrist",
        "x": 0.62,
        "y": 0.68
      },
      {
        "id": 16,
        "name": "right_wrist",
        "x": 0.38,
        "y": 0.68
      },
      {
        "id": 23,
        "name": "left_hip",
        "x": 0.54,
        "y": 0.48
      },
      {
        "id": 24,
        "name": "right_hip",
        "x": 0.46,
        "y": 0.48
      },
      {
        "id": 25,
        "name": "left_knee",
        "x": 0.56,
        "y": 0.62
      },
      {
        "id": 26,
        "name": "right_knee",
        "x": 0.42,
        "y": 0.7
      },
      {
        "id": 27,
        "name": "left_ankle",
        "x": 0.56,
        "y": 0.82
      },
      {
        "id": 28,
        "name": "right_ankle",
        "x": 0.38,
        "y": 0.88
      }
    ],
    "accentColor": "#e11d48"
  }
];
