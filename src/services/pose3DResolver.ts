import { PoseItem } from '../types';
import { PhotographyPose3D } from '../types/avatar3D';
import { PHOTOGRAPHY_3D_POSES } from '../data/photographyPoses3D';

export function resolve3DPose(pose?: PoseItem | null): PhotographyPose3D {
  if (!pose) {
    return PHOTOGRAPHY_3D_POSES[0];
  }

  // 1. Direct ID match
  const exactMatch = PHOTOGRAPHY_3D_POSES.find((p) => p.id === pose.id);
  if (exactMatch) return exactMatch;

  const nameLower = (pose.name || '').toLowerCase();
  const descLower = (pose.description || '').toLowerCase();
  const catLower = (pose.category || '').toLowerCase();

  // 2. Keyword matching for the 10 requested poses
  if (nameLower.includes('walk') || descLower.includes('walking') || descLower.includes('stride')) {
    return PHOTOGRAPHY_3D_POSES[1]; // Casual Walking
  }
  if (nameLower.includes('hip') || descLower.includes('hand on hip') || descLower.includes('waist')) {
    return PHOTOGRAPHY_3D_POSES[2]; // One-Hand-on-Hip
  }
  if (nameLower.includes('pocket') || descLower.includes('pockets')) {
    return PHOTOGRAPHY_3D_POSES[3]; // Hands-in-Pockets
  }
  if (nameLower.includes('shoulder') || descLower.includes('over the shoulder') || descLower.includes('looking back')) {
    return PHOTOGRAPHY_3D_POSES[4]; // Looking Over Shoulder
  }
  if (nameLower.includes('lean') || nameLower.includes('wall') || descLower.includes('leaning')) {
    return PHOTOGRAPHY_3D_POSES[5]; // Leaning Against Wall
  }
  if (nameLower.includes('sit') || pose.mobilityLevel === 'Seated' || pose.shotType === 'Seated' || descLower.includes('seated') || descLower.includes('chair')) {
    return PHOTOGRAPHY_3D_POSES[6]; // Sitting Casually
  }
  if (nameLower.includes('cross') || descLower.includes('arms crossed') || descLower.includes('folded arms')) {
    return PHOTOGRAPHY_3D_POSES[7]; // Arms-Crossed
  }
  if (nameLower.includes('away') || descLower.includes('looking away') || descLower.includes('profile glance')) {
    return PHOTOGRAPHY_3D_POSES[8]; // Looking Away
  }
  if (nameLower.includes('outdoor') || nameLower.includes('sun') || nameLower.includes('breeze') || catLower.includes('beach')) {
    return PHOTOGRAPHY_3D_POSES[9]; // Relaxed Outdoor
  }

  // 3. Fallback based on category
  if (catLower.includes('sitting')) return PHOTOGRAPHY_3D_POSES[6];
  if (catLower.includes('street')) return PHOTOGRAPHY_3D_POSES[1];
  if (catLower.includes('travel')) return PHOTOGRAPHY_3D_POSES[4];
  if (catLower.includes('professional')) return PHOTOGRAPHY_3D_POSES[7];
  if (catLower.includes('cinematic')) return PHOTOGRAPHY_3D_POSES[8];
  if (catLower.includes('beach')) return PHOTOGRAPHY_3D_POSES[9];

  // Default natural standing
  return PHOTOGRAPHY_3D_POSES[0];
}

