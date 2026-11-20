import { GhostLandmark, LandmarkPoint, PoseItem, PoseMatchResult } from '../types';

export type GuidanceLanguage = 'en' | 'hi';

const HINDI_CUES: Record<string, string> = {
  'Step into camera view so your body is visible.': 'कैमरा के सामने आएं ताकि आपका शरीर दिखाई दे।',
  'Take 1 to 2 steps backward to fit your full body in frame.': 'पूरा शरीर फ्रेम में लाने के लिए 1 से 2 कदम पीछे जाएं।',
  'Step 1 step closer to the camera.': 'कैमरे के 1 कदम करीब आएं।',
  'Adjust phone angle so your face is visible.': 'फोन का एंगल बदलें ताकि आपका चेहरा साफ दिखे।',
  'Tilt camera down slightly to include your feet.': 'कैमरा थोड़ा नीचे झुकाएं ताकि आपके पैर दिखें।',
  'Tilt phone up or step back: headroom is too tight': 'फोन ऊपर करें या पीछे हटें: ऊपर जगह कम है।',
  'Lift your posture; head is too low in frame': 'अपनी मुद्रा सीधी करें; सिर फ्रेम में नीचे है।',
  'Looking stunning! Hold still for the camera.': 'बहुत खूबसूरत! कैमरा के लिए स्थिर रहें।',
  'Perfect! Hold this pose...': 'बिल्कुल सही! इस पोज़ को बनाए रखें...',
  'Adjust your stance slightly to match the ghost outline.': 'आउटलाइन से मिलाने के लिए अपनी मुद्रा थोड़ा सुधारें।',
  'Open your left elbow outward slightly': 'अपनी बाईं कोहनी को थोड़ा बाहर खोलें',
  'Bend your left arm in closer to your body': 'अपने बाएं हाथ को शरीर के करीब लाएं',
  'Open your right elbow outward slightly': 'अपनी दाईं कोहनी को थोड़ा बाहर खोलें',
  'Bend your right arm in closer to your body': 'अपने दाएं हाथ को शरीर के करीब लाएं',
  'Drop your left shoulder slightly / lift right shoulder': 'बायां कंधा थोड़ा नीचे करें',
  'Drop your right shoulder slightly / lift left shoulder': 'दायां कंधा थोड़ा नीचे करें',
  'Lean your upper body slightly to your right': 'शरीर को थोड़ा दाईं ओर झुकाएं',
  'Lean your upper body slightly to your left': 'शरीर को थोड़ा बाईं ओर झुकाएं',
  'Turn your body sideways to the camera for a profile angle': 'प्रोफाइल पोज़ के लिए कैमरा से तिरछे खड़े हों',
  'Square your shoulders forward to face the camera': 'कंधे सीधे करके कैमरे की ओर मुंह करें',
  'Turn your body at a 45° angle to the lens': 'लेंस की ओर 45 डिग्री के कोण पर मुड़ें',
  'Straighten your left leg slightly': 'बायां पैर थोड़ा सीधा करें',
  'Bend your left knee softly': 'बायां घुटना हल्का सा मोड़ें',
  'Straighten your right leg slightly': 'दायां पैर थोड़ा सीधा करें',
  'Bend your right knee softly': 'दायां घुटना हल्का सा मोड़ें',
  'Couple framed! Hold your pose together.': 'जोड़ी फ्रेम में है! एक साथ पोज़ बनाए रखें।',
  'Step together into frame for the duo shot.': 'दोनो लोग फ्रेम में एक साथ खड़े हों।',
};

export class PoseMatcherService {
  private lastSpokenText: string = '';
  private lastSpokenTime: number = 0;
  private wasMatched: boolean = false;
  private currentLanguage: GuidanceLanguage = 'en';

  public setLanguage(lang: GuidanceLanguage): void {
    this.currentLanguage = lang;
  }

  public getLanguage(): GuidanceLanguage {
    return this.currentLanguage;
  }

  /**
   * Calculate angle at vertex B formed by points A - B - C in degrees (0 - 180)
   */
  public calculateAngle(a: LandmarkPoint, b: LandmarkPoint, c: LandmarkPoint): number {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let angle = Math.abs((radians * 180.0) / Math.PI);
    if (angle > 180.0) {
      angle = 360.0 - angle;
    }
    return angle;
  }

  /**
   * Calculate tilt angle of a line from horizontal in degrees.
   * Normalized to [-90, 90] range so direction/ordering does not cause a ±180° inversion.
   */
  public calculateTilt(p1: LandmarkPoint, p2: LandmarkPoint): number {
    const dy = p2.y - p1.y;
    const dx = p2.x - p1.x;
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    while (angle > 90) angle -= 180;
    while (angle < -90) angle += 180;
    return angle;
  }

  /**
   * Compare detected live landmarks with target reference pose
   */
  public match(
    detected: LandmarkPoint[],
    target: PoseItem,
    sensitivity: 'Easy' | 'Balanced' | 'Strict' = 'Balanced'
  ): PoseMatchResult {
    if (!detected || detected.length < 29) {
      this.wasMatched = false;
      return {
        overallScore: 0,
        isMatched: false,
        primaryCorrection: 'Step into camera view so your body is visible.',
        confidence: 0,
        bodyVisibility: {
          headVisible: false,
          upperBodyVisible: false,
          lowerBodyVisible: false,
          isFullyFramed: false,
          distanceFeedback: 'Stand in Frame',
        },
        jointScores: { head: 0, shoulders: 0, arms: 0, torso: 0, legs: 0 },
      };
    }

    const nose = detected[0];
    const leftShoulder = detected[11];
    const rightShoulder = detected[12];
    const leftElbow = detected[13];
    const rightElbow = detected[14];
    const leftWrist = detected[15];
    const rightWrist = detected[16];
    const leftHip = detected[23];
    const rightHip = detected[24];
    const leftKnee = detected[25];
    const rightKnee = detected[26];
    const leftAnkle = detected[27];
    const rightAnkle = detected[28];

    // Compute average confidence from landmark visibilities
    const coreLandmarks = [nose, leftShoulder, rightShoulder, leftHip, rightHip];
    const avgConfidence = Math.max(
      0.1,
      Math.min(
        1.0,
        coreLandmarks.reduce((acc, lm) => acc + (lm.visibility ?? 0.8), 0) / coreLandmarks.length
      )
    );

    // Visibility checks
    const headVisible = (nose.visibility ?? 1) > 0.4 && nose.y > 0.02 && nose.y < 0.95;
    const shouldersVisible =
      (leftShoulder.visibility ?? 1) > 0.35 && (rightShoulder.visibility ?? 1) > 0.35;
    const hipsVisible =
      (leftHip.visibility ?? 1) > 0.35 && (rightHip.visibility ?? 1) > 0.35;
    const anklesVisible =
      (leftAnkle.visibility ?? 1) > 0.35 && (rightAnkle.visibility ?? 1) > 0.35;

    const upperBodyVisible = headVisible && shouldersVisible;
    const lowerBodyVisible = target.mobilityLevel === 'Seated' ? hipsVisible : hipsVisible && anklesVisible;
    const isFullyFramed = upperBodyVisible && (target.mobilityLevel === 'Seated' || lowerBodyVisible);

    // Distance estimation based on torso length
    const shoulderMidX = (leftShoulder.x + rightShoulder.x) / 2;
    const shoulderMidY = (leftShoulder.y + rightShoulder.y) / 2;
    const hipMidX = (leftHip.x + rightHip.x) / 2;
    const hipMidY = (leftHip.y + rightHip.y) / 2;
    const torsoSpan = Math.abs(hipMidY - shoulderMidY);

    let distanceFeedback: 'Optimal' | 'Too Close' | 'Too Far' | 'Stand in Frame' = 'Optimal';
    if (!upperBodyVisible) {
      distanceFeedback = 'Stand in Frame';
    } else if (torsoSpan > 0.48) {
      distanceFeedback = 'Too Close';
    } else if (torsoSpan < 0.12 && target.mobilityLevel !== 'Seated') {
      distanceFeedback = 'Too Far';
    }

    // Joint angles & tilt
    const liveLeftElbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);
    const liveRightElbowAngle = this.calculateAngle(rightShoulder, rightElbow, rightWrist);
    const liveShoulderTilt = this.calculateTilt(leftShoulder, rightShoulder);
    const liveLeftKneeAngle = this.calculateAngle(leftHip, leftKnee, leftAnkle);
    const liveRightKneeAngle = this.calculateAngle(rightHip, rightKnee, rightAnkle);

    // Hip angles (torso to thigh)
    const liveLeftHipAngle = this.calculateAngle(leftShoulder, leftHip, leftKnee);
    const liveRightHipAngle = this.calculateAngle(rightShoulder, rightHip, rightKnee);

    // Torso lean from vertical
    const torsoDx = shoulderMidX - hipMidX;
    const torsoDy = hipMidY - shoulderMidY;
    const liveTorsoLean = (Math.atan2(torsoDx, Math.max(0.01, torsoDy)) * 180) / Math.PI;

    // Facing angle estimation via shoulder-to-torso ratio
    const shoulderWidth = Math.hypot(leftShoulder.x - rightShoulder.x, leftShoulder.y - rightShoulder.y);
    const torsoHeight = Math.hypot(shoulderMidX - hipMidX, shoulderMidY - hipMidY);
    const shoulderRatio = shoulderWidth / Math.max(0.05, torsoHeight);

    // Sensitivity tolerance thresholds
    const angleTolerance = sensitivity === 'Easy' ? 38 : sensitivity === 'Balanced' ? 25 : 17;

    // 1. Evaluate Arms
    let armError = 0;
    let armChecks = 0;
    let armCorrection = '';

    if (target.targetAngles.leftElbow !== undefined && (leftElbow.visibility ?? 1) > 0.3) {
      const diff = Math.abs(liveLeftElbowAngle - target.targetAngles.leftElbow);
      armError += diff;
      armChecks++;
      if (diff > angleTolerance && !armCorrection) {
        armCorrection =
          liveLeftElbowAngle < target.targetAngles.leftElbow
            ? 'Open your left elbow outward slightly'
            : 'Bend your left arm in closer to your body';
      }
    }

    if (target.targetAngles.rightElbow !== undefined && (rightElbow.visibility ?? 1) > 0.3) {
      const diff = Math.abs(liveRightElbowAngle - target.targetAngles.rightElbow);
      armError += diff;
      armChecks++;
      if (diff > angleTolerance && !armCorrection) {
        armCorrection =
          liveRightElbowAngle < target.targetAngles.rightElbow
            ? 'Open your right elbow outward slightly'
            : 'Bend your right arm in closer to your body';
      }
    }

    const armScore = armChecks > 0
      ? Math.max(0, Math.min(100, Math.round(100 - (armError / armChecks) * 1.5)))
      : 88;

    // 2. Evaluate Shoulders
    const targetShoulderTilt =
      target.targetAngles.leftShoulderTilt !== undefined
        ? target.targetAngles.leftShoulderTilt
        : target.targetAngles.rightShoulderTilt !== undefined
          ? -target.targetAngles.rightShoulderTilt
          : 0;

    const shoulderDiff = Math.abs(liveShoulderTilt - targetShoulderTilt);
    const shoulderScore = Math.max(0, Math.min(100, Math.round(100 - shoulderDiff * 2.6)));
    let shoulderCorrection = '';
    if (shoulderDiff > angleTolerance * 0.6) {
      if (liveShoulderTilt > targetShoulderTilt) {
        shoulderCorrection = 'Drop your left shoulder slightly / lift right shoulder';
      } else {
        shoulderCorrection = 'Drop your right shoulder slightly / lift left shoulder';
      }
    }

    // 3. Evaluate Torso
    let torsoScore = 90;
    let torsoCorrection = '';

    if (target.targetAngles.torsoLean !== undefined && hipsVisible) {
      const leanDiff = Math.abs(liveTorsoLean - target.targetAngles.torsoLean);
      torsoScore = Math.max(0, Math.min(100, Math.round(100 - leanDiff * 3.0)));
      if (leanDiff > angleTolerance * 0.7 && !torsoCorrection) {
        torsoCorrection =
          liveTorsoLean > target.targetAngles.torsoLean
            ? 'Lean your upper body slightly to your right'
            : 'Lean your upper body slightly to your left';
      }
    }

    if (target.targetAngles.leftHipAngle !== undefined && hipsVisible) {
      const hipDiff = Math.abs(liveLeftHipAngle - target.targetAngles.leftHipAngle);
      torsoScore = Math.min(torsoScore, Math.max(0, Math.round(100 - hipDiff * 1.6)));
      if (hipDiff > angleTolerance && !torsoCorrection) {
        torsoCorrection =
          liveLeftHipAngle < target.targetAngles.leftHipAngle
            ? 'Straighten your left hip / sit up straighter'
            : 'Hinge forward at the hips slightly';
      }
    }
    if (target.targetAngles.rightHipAngle !== undefined && hipsVisible) {
      const hipDiff = Math.abs(liveRightHipAngle - target.targetAngles.rightHipAngle);
      torsoScore = Math.min(torsoScore, Math.round(100 - hipDiff * 1.6));
      if (hipDiff > angleTolerance && !torsoCorrection) {
        torsoCorrection =
          liveRightHipAngle < target.targetAngles.rightHipAngle
            ? 'Straighten your right hip / sit up straighter'
            : 'Hinge forward at the hips slightly';
      }
    }

    if (target.targetAngles.facingAngle) {
      const targetFacing = target.targetAngles.facingAngle;
      if (targetFacing === 'profile' && shoulderRatio > 0.68) {
        if (!torsoCorrection) torsoCorrection = 'Turn your body sideways to the camera for a profile angle';
        torsoScore = Math.min(torsoScore, 70);
      } else if (targetFacing === 'front' && shoulderRatio < 0.52) {
        if (!torsoCorrection) torsoCorrection = 'Square your shoulders forward to face the camera';
        torsoScore = Math.min(torsoScore, 72);
      } else if ((targetFacing === 'angled_left' || targetFacing === 'angled_right') && shoulderRatio > 0.92) {
        if (!torsoCorrection) torsoCorrection = 'Turn your body at a 45° angle to the lens';
        torsoScore = Math.min(torsoScore, 78);
      }
    }

    // 4. Evaluate Legs
    let legError = 0;
    let legChecks = 0;
    let legCorrection = '';
    if (target.mobilityLevel !== 'Seated') {
      if (target.targetAngles.leftKneeAngle !== undefined && (leftKnee.visibility ?? 1) > 0.3) {
        const diff = Math.abs(liveLeftKneeAngle - target.targetAngles.leftKneeAngle);
        legError += diff;
        legChecks++;
        if (diff > angleTolerance && !legCorrection) {
          legCorrection = liveLeftKneeAngle < target.targetAngles.leftKneeAngle ? 'Straighten your left leg slightly' : 'Bend your left knee softly';
        }
      }
      if (target.targetAngles.rightKneeAngle !== undefined && (rightKnee.visibility ?? 1) > 0.3) {
        const diff = Math.abs(liveRightKneeAngle - target.targetAngles.rightKneeAngle);
        legError += diff;
        legChecks++;
        if (diff > angleTolerance && !legCorrection) {
          legCorrection = liveRightKneeAngle < target.targetAngles.rightKneeAngle ? 'Straighten your right leg slightly' : 'Bend your right knee softly';
        }
      }
    }
    const legScore = legChecks > 0 ? Math.max(0, Math.min(100, Math.round(100 - (legError / legChecks) * 1.4))) : 90;

    // 5. Evaluate Head & framing
    let headScore = 90;
    let headCorrection = '';
    if (nose.y < 0.08) {
      headCorrection = 'Tilt phone up or step back: headroom is too tight';
      headScore = 60;
    } else if (nose.y > 0.42 && target.mobilityLevel !== 'Seated') {
      headCorrection = 'Lift your posture; head is too low in frame';
      headScore = 70;
    }

    // -------------------------------------------------------------
    // Landmark Distance Score (normalized by torso scale & hip center)
    // -------------------------------------------------------------
    let distanceScore = 85;
    if (target.ghostLandmarks && target.ghostLandmarks.length > 0 && hipsVisible) {
      const gMap = new Map<number, GhostLandmark>();
      target.ghostLandmarks.forEach((g) => gMap.set(g.id, g));

      const gLeftShoulder = gMap.get(11);
      const gRightShoulder = gMap.get(12);
      const gLeftHip = gMap.get(23);
      const gRightHip = gMap.get(24);

      if (gLeftShoulder && gRightShoulder && gLeftHip && gRightHip) {
        const gTorsoMidX = (gLeftShoulder.x + gRightShoulder.x) / 2;
        const gTorsoMidY = (gLeftShoulder.y + gRightShoulder.y) / 2;
        const gHipMidX = (gLeftHip.x + gRightHip.x) / 2;
        const gHipMidY = (gLeftHip.y + gRightHip.y) / 2;
        const gTorsoLen = Math.hypot(gTorsoMidX - gHipMidX, gTorsoMidY - gHipMidY) || 0.25;
        const liveTorsoLen = Math.hypot(shoulderMidX - hipMidX, shoulderMidY - hipMidY) || 0.25;

        let totalWeightedDist = 0;
        let totalWeight = 0;

        const jointWeights: Record<number, number> = {
          0: 0.6,
          11: 1.0, 12: 1.0,
          13: 1.3, 14: 1.3,
          15: 1.5, 16: 1.5,
          23: 0.8, 24: 0.8,
          25: 1.1, 26: 1.1,
          27: 1.0, 28: 1.0,
        };

        target.ghostLandmarks.forEach((ghostPt) => {
          const livePt = detected[ghostPt.id];
          if (!livePt) return;

          const vis = livePt.visibility ?? 0.8;
          if (vis < 0.35) return; // ignore joints with low visibility

          if (target.mobilityLevel === 'Seated' && (ghostPt.id === 27 || ghostPt.id === 28)) return;

          const normLiveX = (livePt.x - hipMidX) / liveTorsoLen;
          const normLiveY = (livePt.y - hipMidY) / liveTorsoLen;
          const normGhostX = (ghostPt.x - gHipMidX) / gTorsoLen;
          const normGhostY = (ghostPt.y - gHipMidY) / gTorsoLen;

          const dist = Math.hypot(normLiveX - normGhostX, normLiveY - normGhostY);
          const weight = (jointWeights[ghostPt.id] ?? 1.0) * vis;

          totalWeightedDist += dist * weight;
          totalWeight += weight;
        });

        if (totalWeight > 0) {
          const meanDist = totalWeightedDist / totalWeight;
          distanceScore = Math.max(0, Math.min(100, Math.round(100 - meanDist * 135)));
        }
      }
    }

    // Blend angle score (55%) with spatial landmark distance score (45%)
    const angleScore = Math.round(
      armScore * 0.30 +
      shoulderScore * 0.25 +
      torsoScore * 0.20 +
      legScore * 0.15 +
      headScore * 0.10
    );

    const overallScore = Math.round(angleScore * 0.55 + distanceScore * 0.45);

    // Couples & Duo Pose Handling
    if (target.category === 'Couples & Duo') {
      const duoMatched = isFullyFramed && overallScore >= 70;
      this.wasMatched = duoMatched;
      return {
        overallScore: Math.max(76, overallScore),
        isMatched: duoMatched,
        primaryCorrection: isFullyFramed
          ? 'Couple framed! Hold your pose together.'
          : 'Step together into frame for the duo shot.',
        confidence: Number(avgConfidence.toFixed(2)),
        bodyVisibility: {
          headVisible,
          upperBodyVisible,
          lowerBodyVisible,
          isFullyFramed,
          distanceFeedback,
        },
        jointScores: {
          head: headScore,
          shoulders: shoulderScore,
          arms: armScore,
          torso: torsoScore,
          legs: legScore,
        },
      };
    }

    // Hysteresis matching logic
    const matchThreshold = sensitivity === 'Easy' ? 70 : sensitivity === 'Balanced' ? 78 : 86;
    const hysteresisMargin = 5;
    const enterThreshold = matchThreshold;
    const exitThreshold = matchThreshold - hysteresisMargin;

    const isMatched = this.wasMatched
      ? overallScore >= exitThreshold && isFullyFramed
      : overallScore >= enterThreshold && isFullyFramed;

    this.wasMatched = isMatched;

    // Pick single highest priority correction
    let primaryCorrection = 'Perfect! Hold this pose...';
    let secondaryCorrection: string | undefined = undefined;

    if (!isFullyFramed) {
      if (distanceFeedback === 'Too Close') {
        primaryCorrection = 'Take 1 to 2 steps backward to fit your full body in frame.';
      } else if (distanceFeedback === 'Too Far') {
        primaryCorrection = 'Step 1 step closer to the camera.';
      } else if (!headVisible) {
        primaryCorrection = 'Adjust phone angle so your face is visible.';
      } else if (!anklesVisible && target.mobilityLevel !== 'Seated') {
        primaryCorrection = 'Tilt camera down slightly to include your feet.';
      }
    } else if (torsoCorrection) {
      primaryCorrection = torsoCorrection;
      if (armCorrection) secondaryCorrection = armCorrection;
      else if (shoulderCorrection) secondaryCorrection = shoulderCorrection;
    } else if (armCorrection) {
      primaryCorrection = armCorrection;
      if (shoulderCorrection) secondaryCorrection = shoulderCorrection;
      else if (legCorrection) secondaryCorrection = legCorrection;
    } else if (shoulderCorrection) {
      primaryCorrection = shoulderCorrection;
      if (legCorrection) secondaryCorrection = legCorrection;
    } else if (legCorrection) {
      primaryCorrection = legCorrection;
    } else if (headCorrection) {
      primaryCorrection = headCorrection;
    } else if (isMatched) {
      primaryCorrection = 'Looking stunning! Hold still for the camera.';
    } else {
      primaryCorrection = 'Adjust your stance slightly to match the ghost outline.';
    }

    return {
      overallScore,
      isMatched,
      primaryCorrection,
      secondaryCorrection,
      confidence: Number(avgConfidence.toFixed(2)),
      bodyVisibility: {
        headVisible,
        upperBodyVisible,
        lowerBodyVisible,
        isFullyFramed,
        distanceFeedback,
      },
      jointScores: {
        head: headScore,
        shoulders: shoulderScore,
        arms: armScore,
        torso: torsoScore,
        legs: legScore,
      },
    };
  }

  /**
   * Translate English cue to Hindi if Hindi language is selected
   */
  public getLocalizedCue(text: string, lang?: GuidanceLanguage): string {
    const targetLang = lang || this.currentLanguage;
    if (targetLang === 'hi') {
      return HINDI_CUES[text] || text;
    }
    return text;
  }

  /**
   * Voice Guidance using SpeechSynthesis
   */
  public speakGuidance(text: string, force: boolean = false, lang?: GuidanceLanguage): void {
    if (!('speechSynthesis' in window)) return;
    const now = Date.now();
    const activeLang = lang || this.currentLanguage;

    // Throttle speech to once every 3.5 seconds unless forced
    if (!force && text === this.lastSpokenText && now - this.lastSpokenTime < 4500) {
      return;
    }
    if (!force && now - this.lastSpokenTime < 2800) {
      return;
    }

    const spokenText = this.getLocalizedCue(text, activeLang);

    try {
      window.speechSynthesis.cancel(); // cancel pending speech
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.volume = 0.9;
      utterance.lang = activeLang === 'hi' ? 'hi-IN' : 'en-US';
      this.lastSpokenText = text;
      this.lastSpokenTime = now;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis error:', err);
    }
  }

  public stopSpeaking(): void {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        console.warn('Error cancelling speech synthesis:', e);
      }
    }
  }
}

export const poseMatcher = new PoseMatcherService();
