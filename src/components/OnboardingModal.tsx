import React, { useRef, useState } from 'react';
import { Camera, Compass, CheckCircle2, ArrowRight, X } from 'lucide-react';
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
      title: 'Pick a pose for your setting',
      description:
        'Browse poses by location and mobility level, or scan your surroundings to match poses to nearby walls, benches, and light.',
      icon: <Compass size={22} strokeWidth={1.5} color="var(--accent)" />,
      tag: '1 / 3',
    },
    {
      title: 'Align inside the live frame',
      description:
        'Step in front of your camera. Ghost guides scale to your proportions while optional voice cues help adjust your shoulders, head, and hands.',
      icon: <Camera size={22} strokeWidth={1.5} color="var(--text-primary)" />,
      tag: '2 / 3',
    },
    {
      title: 'Hold for shutter lock',
      description:
        'When your alignment turns green, hold steady for two seconds for hands-free capture and an instant Photo Critic breakdown.',
      icon: <CheckCircle2 size={22} strokeWidth={1.5} color="var(--positive)" />,
      tag: '3 / 3',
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
      aria-label="PoseMate AI quick start"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        backgroundColor: 'var(--bg-scrim)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        ref={modalRef}
        className="vf-brackets"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline-strong)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '440px',
          padding: '28px 24px 24px',
          boxShadow: 'var(--shadow-float)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close guide"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-raised)',
            border: '1px solid var(--hairline)',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} strokeWidth={1.5} />
        </button>

        <span
          className="mono-num"
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--text-muted)',
            marginBottom: '20px',
          }}
        >
          {activeStep.tag}
        </span>

        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '12px',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          {activeStep.icon}
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
          {activeStep.title}
        </h2>

        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            marginBottom: '24px',
            maxWidth: '360px',
          }}
        >
          {activeStep.description}
        </p>

        {/* Step Indicators */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
          {steps.map((_, idx) => (
            <div
              key={idx}
              style={{
                width: currentStep === idx ? '20px' : '6px',
                height: '6px',
                borderRadius: '4px',
                backgroundColor: currentStep === idx ? 'var(--accent)' : 'var(--hairline-strong)',
                transition: 'background-color var(--dur-fast) var(--ease)',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="btn-primary"
          style={{ width: '100%' }}
        >
          <span>{currentStep === steps.length - 1 ? 'Start coaching' : 'Next'}</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};
