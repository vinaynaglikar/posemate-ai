import React, { useRef, useState } from 'react';
import { Camera, Sparkles, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface OnboardingModalProps {
  onDismiss: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onDismiss }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  useFocusTrap(true, modalRef, onDismiss);

  const steps = [
    {
      title: 'Pick a Photogenic Pose',
      description:
        'Browse curated poses for casual street, cafe, full-body, or corporate styles. Or use "Scan Surroundings" to let AI recommend poses tailored to your background.',
      icon: <Sparkles size={36} color="#38bdf8" />,
      tag: 'Step 1 of 3',
    },
    {
      title: 'Align in Camera View',
      description:
        'Step in front of your camera. Adaptive ghost guides scale directly to your torso while voice coach speaks gentle corrections to perfect your posture.',
      icon: <Camera size={36} color="#10b981" />,
      tag: 'Step 2 of 3',
    },
    {
      title: 'Hold for Auto-Capture',
      description:
        'When your pose locks green, hold still for 2 seconds! The shutter fires automatically with screen flash. Instant AI Photo Critic then rates your composition.',
      icon: <CheckCircle2 size={36} color="#fbbf24" />,
      tag: 'Step 3 of 3',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onDismiss();
    }
  };

  const activeStep = steps[currentStep];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to PoseMate AI"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        ref={modalRef}
        style={{
          backgroundColor: '#0c101c',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth: '460px',
          padding: '28px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Skip / Close button */}
        <button
          onClick={onDismiss}
          aria-label="Skip onboarding"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          <X size={20} />
        </button>

        {/* Step Badge */}
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            padding: '4px 12px',
            borderRadius: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '18px',
          }}
        >
          {activeStep.tag}
        </span>

        {/* Big Icon */}
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          {activeStep.icon}
        </div>

        {/* Title */}
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
          {activeStep.title}
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            lineHeight: '1.6',
            marginBottom: '26px',
            maxWidth: '380px',
          }}
        >
          {activeStep.description}
        </p>

        {/* Step Dots */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {steps.map((_, idx) => (
            <div
              key={idx}
              style={{
                width: currentStep === idx ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: currentStep === idx ? '#3b82f6' : 'rgba(255, 255, 255, 0.2)',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className="btn-primary"
          style={{ width: '100%', padding: '12px', fontSize: '15px' }}
        >
          <span>{currentStep === steps.length - 1 ? "Let's Pose!" : 'Next Step'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

