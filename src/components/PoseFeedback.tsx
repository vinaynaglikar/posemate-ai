import React from 'react';
import { FeedbackStatus, JointFeedbackMap, JointZone } from '../types/avatar3D';
import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';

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
  primaryCorrection = 'Step into frame to begin pose alignment',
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
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--positive)';
    if (score >= 55) return 'var(--accent)';
    return 'var(--negative)';
  };

  const getStatusMeta = (status: FeedbackStatus = 'idle') => {
    switch (status) {
      case 'matched':
        return {
          icon: <CheckCircle2 size={14} strokeWidth={1.5} color="var(--positive)" />,
          label: 'Aligned',
          color: 'var(--positive)',
        };
      case 'minor':
        return {
          icon: <AlertTriangle size={14} strokeWidth={1.5} color="var(--accent)" />,
          label: 'Adjust',
          color: 'var(--accent)',
        };
      case 'mismatched':
        return {
          icon: <AlertCircle size={14} strokeWidth={1.5} color="var(--negative)" />,
          label: 'Off axis',
          color: 'var(--negative)',
        };
      default:
        return {
          icon: <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-muted)' }} />,
          label: 'Ready',
          color: 'var(--text-muted)',
        };
    }
  };

  const bodyParts: { id: string; label: string; zone: JointZone }[] = [
    { id: 'head', label: 'Head & neck', zone: 'head' },
    { id: 'shoulders', label: 'Shoulders', zone: 'leftShoulder' },
    { id: 'arms', label: 'Arms & hands', zone: 'leftArm' },
    { id: 'torso', label: 'Torso & waist', zone: 'torso' },
    { id: 'legs', label: 'Legs & stance', zone: 'leftLeg' },
  ];

  const scoreColor = getScoreColor(overallScore);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--hairline)',
        padding: '16px',
      }}
    >
      {/* Match header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
          Joint alignment
        </span>
        <span
          className="mono-num"
          style={{
            fontSize: '13px',
            fontWeight: 500,
            color: scoreColor,
          }}
        >
          {overallScore}% match
        </span>
      </div>

      {/* Primary cue */}
      <div
        style={{
          padding: '12px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-primary)',
          border: `1px solid ${isMatched ? 'var(--positive-border)' : 'var(--hairline)'}`,
          fontSize: '13px',
          color: 'var(--text-primary)',
          lineHeight: 1.45,
        }}
      >
        {primaryCorrection}
      </div>

      {/* Body part breakdown */}
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Body zones
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(144px, 1fr))', gap: '8px' }}>
          {bodyParts.map((part) => {
            const meta = getStatusMeta(feedbackMap[part.zone]);
            return (
              <div
                key={part.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--hairline)',
                }}
              >
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  {part.label}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} title={meta.label}>
                  {meta.icon}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
        Calibrated for camera framing and natural posture.
      </div>
    </div>
  );
};
