import { PoseMatchResult } from '../types';
import { FeedbackStatus, JointFeedbackMap } from '../types/avatar3D';

export function mapMatchResultToRigFeedback(
  result: PoseMatchResult | null | undefined
): JointFeedbackMap {
  if (!result || !result.jointScores || result.overallScore === 0) {
    return {
      head: 'idle',
      torso: 'idle',
      leftShoulder: 'idle',
      rightShoulder: 'idle',
      leftArm: 'idle',
      rightArm: 'idle',
      leftLeg: 'idle',
      rightLeg: 'idle',
    };
  }

  const scoreToStatus = (score: number = 0): FeedbackStatus => {
    if (score >= 80) return 'matched';
    if (score >= 55) return 'minor';
    return 'mismatched';
  };

  const headStatus = scoreToStatus(result.jointScores.head);
  const shouldersStatus = scoreToStatus(result.jointScores.shoulders);
  const armsStatus = scoreToStatus(result.jointScores.arms);
  const torsoStatus = scoreToStatus(result.jointScores.torso);
  const legsStatus = scoreToStatus(result.jointScores.legs);

  return {
    head: headStatus,
    torso: torsoStatus,
    leftShoulder: shouldersStatus,
    rightShoulder: shouldersStatus,
    leftArm: armsStatus,
    rightArm: armsStatus,
    leftLeg: legsStatus,
    rightLeg: legsStatus,
  };
}

