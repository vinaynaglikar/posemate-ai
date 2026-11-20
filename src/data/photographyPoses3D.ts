import { PhotographyPose3D } from '../types/avatar3D';

export const PHOTOGRAPHY_3D_POSES: PhotographyPose3D[] = [
  {
    id: 'pose-natural-standing',
    name: 'Natural Standing Pose',
    category: 'Casual & Everyday',
    description: 'An effortless, natural standing posture with relaxed contrapposto weight shift, soft arms, and gentle shoulder drop.',
    vibe: 'Candid, elegant, and effortlessly confident',
    suggestedEnvironments: ['garden', 'street', 'balcony', 'building'],
    environmentRationale: 'Perfect for outdoor gardens, city streets, and scenic balconies where you want to appear comfortable and grounded.',
    shotType: 'Full-Body',
    tags: ['candid', 'standing', 'natural', 'beginner'],
    bodyArrangementText: {
      head: 'Subtly tilted 5° to the right, chin soft, looking toward the 45° off-camera horizon.',
      shoulders: 'Right shoulder slightly lowered, shoulders relaxed back without tension.',
      armsAndHands: 'Left arm relaxed straight at side, right hand lightly grazing thigh or pocket seam.',
      legsAndFeet: 'Weight shifted 70% onto the rear left leg; right leg bent softly at the knee with heel slightly released.',
      weightDistribution: 'Contrapposto S-curve posture, natural and unposed.',
    },
    cameraAdviceText: {
      angle: 'Waist-level camera height tilted 3° upward to naturally lengthen body lines.',
      height: 'Waist / hip height (approx 1.0m from ground).',
      framing: 'Full-body with 15% headroom and feet anchored in lower third.',
      distance: '2.8m - 3.2m with a 50mm or 85mm portrait lens.',
    },
    rotations: {
      pelvis: [0.03, 0.08, -0.06],
      pelvisPosition: [0, 0, 0],
      spineLower: [-0.02, 0.04, 0.03],
      spineUpper: [0.02, -0.06, 0.04],
      neck: [-0.02, 0.1, -0.03],
      head: [0.05, 0.12, 0.06],

      // Left arm (relaxed by side)
      leftClavicle: [0, 0, -0.04],
      leftUpperArm: [0.05, 0, 0.14],
      leftForearm: [0.12, 0, 0.08],
      leftHand: [0.08, 0, 0.05],

      // Right arm (soft grazing hip)
      rightClavicle: [0, 0, 0.05],
      rightUpperArm: [0.08, -0.05, -0.16],
      rightForearm: [0.22, 0.1, -0.1],
      rightHand: [0.15, 0, -0.08],

      // Left leg (weight bearing leg)
      leftThigh: [-0.02, 0.05, 0.06],
      leftCalf: [0.02, 0, 0],
      leftFoot: [0.04, -0.05, -0.03],

      // Right leg (relaxed kick/bend)
      rightThigh: [-0.14, -0.08, -0.12],
      rightCalf: [0.22, 0.04, 0],
      rightFoot: [0.08, 0.12, 0.04],
    },
  },
  {
    id: 'pose-casual-walking',
    name: 'Casual Walking Pose',
    category: 'Street & Urban',
    description: 'Dynamic mid-stride photography pose capturing candid urban motion with swinging arms and natural forward momentum.',
    vibe: 'Spontaneous, active, and lifestyle editorial',
    suggestedEnvironments: ['street', 'beach', 'garden'],
    environmentRationale: 'Ideal for city sidewalks, beach shores, and tree-lined walkways with perspective depth.',
    shotType: 'Full-Body',
    tags: ['walking', 'street', 'action', 'motion', 'editorial'],
    bodyArrangementText: {
      head: 'Facing forward along direction of stride, glancing casually off-center.',
      shoulders: 'Slightly angled with stride rhythm; chest open and proud.',
      armsAndHands: 'Left arm swung gently forward with relaxed fingers, right arm trailing slightly behind.',
      legsAndFeet: 'Left leg taking a confident step forward; right foot trailing with heel lifted.',
      weightDistribution: 'Dynamic 60/40 forward weight transfer mid-step.',
    },
    cameraAdviceText: {
      angle: 'Slight low-angle shot from knee or hip height to accentuate movement.',
      height: 'Knee to hip height (approx 0.7m - 0.9m).',
      framing: 'Rule-of-thirds, leaving negative space in the direction you are walking.',
      distance: '3.0m - 4.0m with burst shutter or 3-second interval.',
    },
    rotations: {
      pelvis: [0.08, -0.18, 0.02],
      pelvisPosition: [0, 0.04, 0.05],
      spineLower: [0.04, 0.1, -0.02],
      spineUpper: [-0.05, 0.12, 0.03],
      neck: [0.02, -0.08, 0.02],
      head: [-0.04, -0.12, 0],

      // Left arm (swinging forward)
      leftClavicle: [0.05, 0, -0.06],
      leftUpperArm: [-0.38, 0.08, 0.18],
      leftForearm: [0.42, 0.04, 0.1],
      leftHand: [0.1, 0, 0],

      // Right arm (trailing back)
      rightClavicle: [-0.04, 0, 0.04],
      rightUpperArm: [0.32, -0.06, -0.16],
      rightForearm: [0.24, -0.05, -0.08],
      rightHand: [0.12, 0, 0],

      // Left leg (stepping forward)
      leftThigh: [-0.52, 0.04, 0.08],
      leftCalf: [0.22, 0, 0],
      leftFoot: [-0.14, 0, 0],

      // Right leg (trailing back)
      rightThigh: [0.42, -0.06, -0.06],
      rightCalf: [0.46, 0, 0],
      rightFoot: [0.28, 0, 0],
    },
  },
  {
    id: 'pose-one-hand-on-hip',
    name: 'One-Hand-on-Hip Pose',
    category: 'Fashion & Editorial',
    description: 'Iconic photography silhouette creating angular negative space, hourglass waist definition, and strong presence.',
    vibe: 'Polished, confident, and high-fashion',
    suggestedEnvironments: ['building', 'balcony', 'street'],
    environmentRationale: 'Complements bold architecture, minimal walls, and urban vistas where structured angles shine.',
    shotType: 'Full-Body',
    tags: ['fashion', 'hip', 'editorial', 'angular'],
    bodyArrangementText: {
      head: 'High chin, tilted 8° toward the raised shoulder, piercing gaze.',
      shoulders: 'Angled at 30° to camera; one shoulder subtly raised.',
      armsAndHands: 'Left hand placed firmly on waist with thumb pointing backward; right arm relaxed downward.',
      legsAndFeet: 'Hips popped to the left; right foot crossed softly in front of left ankle.',
      weightDistribution: '85% weight concentrated on the left hip, accentuating the waist curve.',
    },
    cameraAdviceText: {
      angle: 'Straight-on or slight low angle centered on the waistline.',
      height: 'Chest to waist height (approx 1.1m).',
      framing: 'Medium-full or full body, keeping elbow triangle visible against background.',
      distance: '2.5m - 3.2m.',
    },
    rotations: {
      pelvis: [0.02, 0.22, -0.14],
      pelvisPosition: [-0.05, -0.02, 0],
      spineLower: [-0.02, -0.12, 0.08],
      spineUpper: [0.03, -0.08, 0.05],
      neck: [-0.04, 0.16, -0.06],
      head: [0.06, 0.18, 0.1],

      // Left arm (hand on hip)
      leftClavicle: [-0.04, 0.05, -0.08],
      leftUpperArm: [0.18, 0.28, 0.62],
      leftForearm: [1.35, 0.12, 0.35],
      leftHand: [0.35, -0.22, -0.45],

      // Right arm (relaxed alongside body)
      rightClavicle: [0.02, 0, 0.04],
      rightUpperArm: [0.04, -0.08, -0.14],
      rightForearm: [0.16, 0, -0.06],
      rightHand: [0.12, 0, 0],

      // Left leg (standing support leg)
      leftThigh: [-0.04, 0.12, 0.14],
      leftCalf: [0.02, 0, 0],
      leftFoot: [0.02, -0.04, 0],

      // Right leg (crossed / soft bend)
      rightThigh: [-0.18, -0.15, 0.18],
      rightCalf: [0.32, 0.06, -0.04],
      rightFoot: [0.12, 0.08, 0.02],
    },
  },
  {
    id: 'pose-hands-in-pockets',
    name: 'Hands-in-Pockets Pose',
    category: 'Casual & Everyday',
    description: 'Laid-back, universally flattering stance with thumbs hooked in pockets, creating clean arm framing and grounded posture.',
    vibe: 'Relaxed, approachable, and effortless',
    suggestedEnvironments: ['street', 'building', 'garden', 'balcony'],
    environmentRationale: 'Ideal across casual outdoor and architectural settings without requiring props.',
    shotType: 'Full-Body',
    tags: ['casual', 'pockets', 'effortless', 'approachable'],
    bodyArrangementText: {
      head: 'Level chin, eyes warmly engaging the lens or looking softly downward.',
      shoulders: 'Rolled back and lowered, creating broad upper torso lines.',
      armsAndHands: 'Both thumbs hooked inside front pockets, four fingers visible resting against thighs.',
      legsAndFeet: 'Feet positioned shoulder-width apart, toes pointing 15° outward.',
      weightDistribution: 'Evenly balanced 50/50 on both soles with slight lean back into heels.',
    },
    cameraAdviceText: {
      angle: 'Eye-level or slight chest-level for an authentic, relatable portrait feeling.',
      height: 'Chest height (approx 1.25m).',
      framing: 'Full-body or knee-up cowboy framing.',
      distance: '2.5m - 3.0m.',
    },
    rotations: {
      pelvis: [0.02, 0, 0],
      pelvisPosition: [0, 0, 0],
      spineLower: [-0.02, 0, 0],
      spineUpper: [0.04, 0, 0],
      neck: [-0.03, 0, 0],
      head: [0.08, -0.06, 0.02],

      // Left arm (hand in pocket)
      leftClavicle: [0.02, 0, -0.04],
      leftUpperArm: [0.24, 0.12, 0.32],
      leftForearm: [0.95, 0.1, 0.22],
      leftHand: [0.2, 0, -0.18],

      // Right arm (hand in pocket)
      rightClavicle: [0.02, 0, 0.04],
      rightUpperArm: [0.24, -0.12, -0.32],
      rightForearm: [0.95, -0.1, -0.22],
      rightHand: [0.2, 0, 0.18],

      // Left leg
      leftThigh: [-0.04, 0.08, 0.12],
      leftCalf: [0.05, 0, 0],
      leftFoot: [0.02, 0.08, 0],

      // Right leg
      rightThigh: [-0.04, -0.08, -0.12],
      rightCalf: [0.05, 0, 0],
      rightFoot: [0.02, -0.08, 0],
    },
  },
  {
    id: 'pose-looking-over-shoulder',
    name: 'Looking-Over-the-Shoulder Pose',
    category: 'Travel & Landmark',
    description: 'Dramatic rear-facing pose turning back toward the camera to showcase both the scenic background and an intriguing glance.',
    vibe: 'Cinematic, mysterious, and wanderlust',
    suggestedEnvironments: ['mountain', 'beach', 'landmark', 'balcony'],
    environmentRationale: 'Spectacular for travel viewpoints, ocean horizons, and grand monumental architecture.',
    shotType: 'Full-Body',
    tags: ['over-shoulder', 'travel', 'cinematic', 'back-turned'],
    bodyArrangementText: {
      head: 'Turned 75° back over the left shoulder, eyes locking with the lens.',
      shoulders: 'Body angled 120° away from camera, left shoulder dropped to frame the jawline.',
      armsAndHands: 'Left hand casually touching collar or hanging loose, right hand relaxed.',
      legsAndFeet: 'Feet angled away into the scene, creating depth leading into the landscape.',
      weightDistribution: 'Weight on front foot ready to walk forward into the scenic panorama.',
    },
    cameraAdviceText: {
      angle: 'Wide composition placing the subject in the golden ratio section of the frame.',
      height: 'Chest height (approx 1.2m).',
      framing: 'Include 60% scenic panorama (sea, mountain range, monument) with subject in lower-left third.',
      distance: '3.5m - 4.5m.',
    },
    rotations: {
      pelvis: [0.05, -2.15, 0.02],
      pelvisPosition: [0, 0, 0],
      spineLower: [0.04, 0.28, -0.04],
      spineUpper: [0.02, 0.38, -0.06],
      neck: [-0.08, 0.72, 0.08],
      head: [0.1, 0.85, 0.12],

      // Left arm (near shoulder turning)
      leftClavicle: [0.06, 0.08, -0.08],
      leftUpperArm: [0.18, 0.2, 0.22],
      leftForearm: [0.42, 0.1, 0.15],
      leftHand: [0.12, 0, 0],

      // Right arm
      rightClavicle: [-0.04, 0, 0.04],
      rightUpperArm: [0.08, -0.05, -0.16],
      rightForearm: [0.22, 0, -0.08],
      rightHand: [0.1, 0, 0],

      // Legs angled into scene
      leftThigh: [-0.12, 0.06, 0.08],
      leftCalf: [0.08, 0, 0],
      leftFoot: [0.04, 0, 0],

      rightThigh: [0.16, -0.06, -0.06],
      rightCalf: [0.22, 0, 0],
      rightFoot: [0.12, 0, 0],
    },
  },
  {
    id: 'pose-leaning-wall',
    name: 'Leaning Against a Wall Pose',
    category: 'Street & Urban',
    description: 'Casual architectural pose with upper back or shoulder resting against a textured wall and one foot propped up.',
    vibe: 'Moody, cool, and nonchalant',
    suggestedEnvironments: ['building', 'street', 'balcony'],
    environmentRationale: 'Designed specifically for brick surfaces, modern concrete facades, doorways, and urban pillars.',
    shotType: 'Full-Body',
    tags: ['wall', 'lean', 'urban', 'architectural'],
    bodyArrangementText: {
      head: 'Resting back near the surface, chin slightly up, relaxed side gaze.',
      shoulders: 'Upper shoulder blades lightly contacting the wall surface.',
      armsAndHands: 'Arms crossed or thumbs hooked in belt; relaxed elbows.',
      legsAndFeet: 'Rear foot flat against wall ground joint; front foot planted forward 40cm, knee bent.',
      weightDistribution: 'Body angled back 12° resting securely against the vertical plane.',
    },
    cameraAdviceText: {
      angle: 'Shoot diagonally along the wall surface to create leading converging lines.',
      height: 'Waist height (approx 1.0m).',
      framing: 'Use wall texture for linear perspective leading straight to the model.',
      distance: '2.8m - 3.5m.',
    },
    rotations: {
      pelvis: [-0.18, 0.12, -0.04],
      pelvisPosition: [0, -0.04, -0.22],
      spineLower: [0.14, -0.04, 0.02],
      spineUpper: [0.12, -0.05, 0.02],
      neck: [-0.06, 0.12, -0.04],
      head: [-0.05, 0.18, 0.06],

      // Left arm (relaxed fold)
      leftClavicle: [0.02, 0, -0.04],
      leftUpperArm: [0.22, 0.18, 0.28],
      leftForearm: [0.82, 0.2, 0.32],
      leftHand: [0.18, 0, 0],

      // Right arm (thumb in pocket)
      rightClavicle: [0.02, 0, 0.04],
      rightUpperArm: [0.18, -0.12, -0.25],
      rightForearm: [0.75, -0.15, -0.28],
      rightHand: [0.15, 0, 0],

      // Left leg (propped bent foot)
      leftThigh: [-0.62, 0.08, 0.16],
      leftCalf: [0.88, 0, 0],
      leftFoot: [0.24, 0, 0],

      // Right leg (grounded front leg)
      rightThigh: [0.18, -0.06, -0.08],
      rightCalf: [0.12, 0, 0],
      rightFoot: [-0.05, 0, 0],
    },
  },
  {
    id: 'pose-sitting-casually',
    name: 'Sitting Casually Pose',
    category: 'Sitting & Low-Movement',
    description: 'Relaxed seated pose on a chair, cafe stool, or steps, with open body language and casual knee placement.',
    vibe: 'Intimate, warm, and lifestyle candid',
    suggestedEnvironments: ['balcony', 'garden', 'building', 'beach'],
    environmentRationale: 'Ideal for cafe chairs, patio seating, steps, benches, and outdoor seating spots.',
    shotType: 'Seated',
    tags: ['seated', 'casual', 'chair', 'cafe', 'steps'],
    bodyArrangementText: {
      head: 'Head tilted slightly forward with an engaging, friendly expression.',
      shoulders: 'Shoulders dropped, gentle forward lean from the hips.',
      armsAndHands: 'Forearms resting on knees or holding a cup; open palms.',
      legsAndFeet: 'Legs bent 90° at knees, one foot stepped forward, one tucked slightly back.',
      weightDistribution: 'Fully seated on stool with upper torso leaning forward 15°.',
    },
    cameraAdviceText: {
      angle: 'Slightly elevated or level with eye line (never shooting up nostrils).',
      height: 'Seated eye level (approx 1.15m from floor).',
      framing: 'Medium shot (waist up) or full seated shot including feet.',
      distance: '2.0m - 2.8m.',
    },
    rotations: {
      pelvis: [0.12, 0.05, 0],
      pelvisPosition: [0, -0.42, 0],
      spineLower: [0.18, -0.02, 0.02],
      spineUpper: [0.14, 0.04, -0.02],
      neck: [-0.15, 0.04, 0],
      head: [-0.12, 0.06, 0.04],

      // Left arm (resting on left knee)
      leftClavicle: [0.04, 0.02, -0.06],
      leftUpperArm: [0.42, 0.14, 0.28],
      leftForearm: [1.12, 0.18, 0.12],
      leftHand: [0.24, 0, -0.1],

      // Right arm (resting on right knee)
      rightClavicle: [0.04, -0.02, 0.06],
      rightUpperArm: [0.46, -0.16, -0.32],
      rightForearm: [1.16, -0.22, -0.15],
      rightHand: [0.28, 0, 0.12],

      // Left leg (seated 90 deg)
      leftThigh: [-1.45, 0.12, 0.22],
      leftCalf: [1.42, 0, 0],
      leftFoot: [-0.08, 0.05, 0],

      // Right leg (seated slightly forward)
      rightThigh: [-1.32, -0.14, -0.25],
      rightCalf: [1.25, 0, 0],
      rightFoot: [-0.12, -0.05, 0],
    },
  },
  {
    id: 'pose-arms-crossed',
    name: 'Arms-Crossed Pose',
    category: 'Professional & Corporate',
    description: 'Modern, soft arms-folded pose projecting confidence and composure without stiffness or defensive tension.',
    vibe: 'Authoritative, charismatic, and contemporary',
    suggestedEnvironments: ['building', 'street', 'balcony'],
    environmentRationale: 'Ideal for modern architectural backdrops, corporate terraces, and chic street fashion.',
    shotType: 'Half-Body',
    tags: ['arms-crossed', 'corporate', 'confident', 'fashion'],
    bodyArrangementText: {
      head: 'Direct eye contact with camera, chin up 5°, self-assured gaze.',
      shoulders: 'Broad and pulled gently down; ribcage lifted.',
      armsAndHands: 'Arms crossed loosely across upper abdomen; hands tucked under biceps with thumbs peeking.',
      legsAndFeet: 'Feet planted firmly at hip-width, one toe angled outward.',
      weightDistribution: 'Centered 55/45 with quiet confidence.',
    },
    cameraAdviceText: {
      angle: 'Crisp eye-level shot to project authority and approachability.',
      height: 'Eye level (approx 1.55m).',
      framing: 'Medium portrait framing from mid-thigh or waist upward.',
      distance: '2.2m - 2.8m with 85mm lens for creamy background bokeh.',
    },
    rotations: {
      pelvis: [0.02, 0.08, -0.02],
      pelvisPosition: [0, 0, 0],
      spineLower: [-0.02, 0.02, 0],
      spineUpper: [0.03, 0.04, 0.02],
      neck: [-0.02, -0.04, 0],
      head: [0.04, -0.06, 0.02],

      // Left arm (folded over right)
      leftClavicle: [0.08, 0.12, -0.06],
      leftUpperArm: [0.62, 0.48, 0.35],
      leftForearm: [1.82, -0.35, 0.48],
      leftHand: [0.22, 0, 0],

      // Right arm (folded under left)
      rightClavicle: [0.08, -0.12, 0.06],
      rightUpperArm: [0.58, -0.42, -0.32],
      rightForearm: [1.78, 0.32, -0.45],
      rightHand: [0.24, 0, 0],

      // Left leg
      leftThigh: [-0.05, 0.06, 0.08],
      leftCalf: [0.04, 0, 0],
      leftFoot: [0.02, 0.04, 0],

      // Right leg
      rightThigh: [-0.05, -0.06, -0.08],
      rightCalf: [0.04, 0, 0],
      rightFoot: [0.02, -0.04, 0],
    },
  },
  {
    id: 'pose-looking-away',
    name: 'Looking-Away Pose',
    category: 'Cinematic & Editorial',
    description: 'Poetic, introspective profile pose where the subject gazes thoughtfully into the distance, telling an untold story.',
    vibe: 'Dreamy, cinematic, and contemplative',
    suggestedEnvironments: ['beach', 'mountain', 'garden', 'balcony'],
    environmentRationale: 'Pairs magically with golden-hour sunlight, open water horizons, and lush greenery.',
    shotType: 'Half-Body',
    tags: ['looking-away', 'cinematic', 'moody', 'portrait'],
    bodyArrangementText: {
      head: 'Profile turned 65° to the left, gazing at a distant focal point above the horizon line.',
      shoulders: 'Shoulders angled 45° to the camera, creating a sculpted diagonal jawline.',
      armsAndHands: 'Left hand gently touching neck or jawline; right arm relaxed.',
      legsAndFeet: 'Soft contrapposto stance, one hip angled away.',
      weightDistribution: 'Weight on rear foot, body leaning back 5° in contemplative rest.',
    },
    cameraAdviceText: {
      angle: 'Capture backlit or side-lit with natural rim lighting accentuating hair and profile.',
      height: 'Eye level (approx 1.5m).',
      framing: 'Compose using rule-of-thirds, leaving wide empty space where the subject is looking.',
      distance: '2.0m - 2.8m with shallow depth of field (f/1.8).',
    },
    rotations: {
      pelvis: [0.02, 0.45, -0.04],
      pelvisPosition: [0, 0, 0],
      spineLower: [-0.04, 0.12, 0.02],
      spineUpper: [0.02, 0.18, 0.04],
      neck: [-0.02, 0.65, -0.05],
      head: [-0.08, 0.72, 0.08],

      // Left arm (hand gracefully near collarbone/neck)
      leftClavicle: [0.04, 0.08, -0.08],
      leftUpperArm: [0.42, 0.32, 0.38],
      leftForearm: [1.45, 0.15, 0.25],
      leftHand: [0.42, -0.15, -0.2],

      // Right arm (relaxed downward)
      rightClavicle: [0.02, 0, 0.04],
      rightUpperArm: [0.06, -0.08, -0.15],
      rightForearm: [0.18, 0, -0.05],
      rightHand: [0.12, 0, 0],

      // Legs
      leftThigh: [-0.08, 0.15, 0.08],
      leftCalf: [0.05, 0, 0],
      leftFoot: [0.04, 0, 0],

      rightThigh: [-0.02, -0.08, -0.06],
      rightCalf: [0.06, 0, 0],
      rightFoot: [0.04, 0, 0],
    },
  },
  {
    id: 'pose-relaxed-outdoor',
    name: 'Relaxed Outdoor Photography Pose',
    category: 'Beach & Outdoor',
    description: 'Breezy, open-hearted outdoor pose embracing the sun and wind, creating organic lines and spontaneous joy.',
    vibe: 'Sun-drenched, joyful, and free-spirited',
    suggestedEnvironments: ['beach', 'garden', 'mountain'],
    environmentRationale: 'Unbeatable on sunny beaches, flower gardens, and open mountain viewpoints with natural breezes.',
    shotType: 'Full-Body',
    tags: ['outdoor', 'beach', 'sun', 'happy', 'nature'],
    bodyArrangementText: {
      head: 'Tilted up 15° toward the sunlight, gentle authentic smile, eyes bright.',
      shoulders: 'Open chest, shoulders pushed back to welcome the breeze.',
      armsAndHands: 'Right hand shielding eyes or lightly brushing hair back; left arm floating softly out.',
      legsAndFeet: 'Stance wide, knees soft, barefoot on sand or grass.',
      weightDistribution: 'Slightly dynamic weight shifting with the wind.',
    },
    cameraAdviceText: {
      angle: 'Shoot with warm backlighting or golden hour 45° sun angle.',
      height: 'Chest height (approx 1.25m).',
      framing: 'Wide environmental portrait capturing sky, foliage, or shoreline.',
      distance: '3.0m - 4.2m.',
    },
    rotations: {
      pelvis: [0.04, -0.12, 0.04],
      pelvisPosition: [0, 0, 0],
      spineLower: [-0.06, 0.04, -0.02],
      spineUpper: [-0.12, 0.08, -0.04],
      neck: [-0.18, -0.15, 0.05],
      head: [-0.22, -0.22, 0.08],

      // Left arm (floating softly out in breeze)
      leftClavicle: [0.04, 0, -0.08],
      leftUpperArm: [0.15, 0.22, 0.52],
      leftForearm: [0.38, 0.12, 0.22],
      leftHand: [0.14, 0, 0.12],

      // Right arm (raising hand to hair/eyes)
      rightClavicle: [0.06, -0.05, 0.12],
      rightUpperArm: [-0.85, -0.32, -0.45],
      rightForearm: [1.72, -0.25, -0.38],
      rightHand: [0.35, 0.18, 0.25],

      // Left leg
      leftThigh: [-0.08, 0.12, 0.18],
      leftCalf: [0.12, 0, 0],
      leftFoot: [0.04, 0.08, 0],

      // Right leg
      rightThigh: [-0.06, -0.12, -0.18],
      rightCalf: [0.14, 0, 0],
      rightFoot: [0.04, -0.08, 0],
    },
  },
];

