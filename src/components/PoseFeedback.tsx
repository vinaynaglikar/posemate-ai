import React from 'react';
import { FeedbackStatus, JointFeedbackMap, JointZone } from '../types/avatar3D';
import { CheckCircle2, AlertCircle, AlertTriangle, Sparkles } from 'lucide-react';

export interface PoseFeedbackProps {
  overallScore?: number;
  isMatched?: boolean;
  primaryCorrection?: string;
  feedbackMap?: Partial<JointFeedbackMap>;
  className?: string;
}

export const PoseFeedback: React.FC<PoseFeedbackProps> = ({
  overallScore = 0,
  isMatched = false,
  primaryCorrection = 'Position yourself in front of the camera to begin pose coaching...',
  feedbackMap = {
    head: 'idle',
    torso: 'idle',
    leftShoulder: 'idle',
    rightShoulder: 'idle',
    leftArm: 'idle',
    rightArm: 'idle',
    leftLeg: 'idle',
    rightLeg: 'idle',
  },
  className = '',
}) => {
  // Score badge color calculation
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 55) return '#f59e0b'; // Amber
    return '#ef4444'; // Red
  };

  const getStatusBadge = (status: FeedbackStatus = 'idle') => {
    switch (status) {
      case 'matched':
        return {
          icon: <CheckCircle2 size={13} color="#10b981" />,
          label: 'Matched',
          color: '#10b981',
          bg: 'rgba(16, 185, 129, 0.15)',
        };
      case 'minor':
        return {
          icon: <AlertTriangle size={13} color="#f59e0b" />,
          label: 'Adjust Slightly',
          color: '#f59e0b',
          bg: 'rgba(245, 158, 11, 0.15)',
        };
      case 'mismatched':
        return {
          icon: <AlertCircle size={13} color="#ef4444" />,
          label: 'Needs Align',
          color: '#ef4444',
          bg: 'rgba(239, 68, 68, 0.15)',
        };
      default:
        return {
          icon: <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#64748b' }} />,
          label: 'Ready',
          color: '#94a3b8',
          bg: 'rgba(255, 255, 255, 0.05)',
        };
    }
  };

  const bodyParts: { id: string; label: string; zone: JointZone }[] = [
    { id: 'head', label: 'Head & Neck', zone: 'head' },
    { id: 'shoulders', label: 'Shoulders', zone: 'leftShoulder' },
    { id: 'arms', label: 'Arms & Hands', zone: 'leftArm' },
    { id: 'torso', label: 'Torso & Waist', zone: 'torso' },
    { id: 'legs', label: 'Legs & Stance', zone: 'leftLeg' },
  ];

  const scoreColor = getScoreColor(overallScore);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '16px',
      }}
    >
      {/* Real-time Match Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: scoreColor,
              boxShadow: `0 0 10px ${scoreColor}`,
            }}
          />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>
            Pose Matching Visualizer
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '20px',
            backgroundColor: `${scoreColor}22`,
            border: `1px solid ${scoreColor}44`,
            color: scoreColor,
            fontSize: '12px',
            fontWeight: 800,
          }}
        >
          <span>{overallScore}% MATCH</span>
        </div>
      </div>

      {/* Primary Photography Cue */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: '10px',
          backgroundColor: isMatched ? 'rgba(16, 185, 129, 0.12)' : 'rgba(2, 132, 199, 0.12)',
          border: isMatched ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(56, 189, 248, 0.25)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <Sparkles size={16} color={isMatched ? '#34d399' : '#38bdf8'} style={{ flexShrink: 0 }} />
        <span style={{ fontSize: '13px', color: '#ffffff', fontWeight: 600, lineHeight: 1.4 }}>
          {primaryCorrection}
        </span>
      </div>

      {/* Individual Body Part Guidance Chips */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
          Anatomical Pose Feedback:
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))', gap: '6px' }}>
          {bodyParts.map((part) => {
            const badge = getStatusBadge(feedbackMap[part.zone]);
            return (
              <div
                key={part.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  backgroundColor: badge.bg,
                  border: `1px solid ${badge.color}33`,
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#e2e8f0' }}>
                  {part.label}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {badge.icon}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Photography Guidance Disclaimer */}
      <div style={{ fontSize: '10px', color: '#64748b', fontStyle: 'italic', textAlign: 'center' }}>
        Designed for natural photography aesthetics & candid angles, not fitness or posture analysis.
      </div>
    </div>
  );
};
