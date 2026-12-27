import React, { useRef } from 'react';
import { X, ShieldCheck, Sliders, Bot } from 'lucide-react';
import { UserPreferences } from '../types';
import { customChatProvider } from '../services/aiConversation';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface SettingsModalProps {
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  preferences,
  onUpdatePreferences,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(true, modalRef, onClose);

  const update = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    onUpdatePreferences({ ...preferences, [key]: value });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'var(--bg-scrim)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Settings and preferences"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--hairline-strong)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '580px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-float)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={16} strokeWidth={1.5} color="var(--accent)" />
            <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-raised)',
              border: '1px solid var(--hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Match Sensitivity */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '12px',
            border: '1px solid var(--hairline)',
            padding: '16px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Pose match sensitivity
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Controls how closely your joint angles must match the target pose to lock.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              {(['Easy', 'Balanced', 'Strict'] as const).map((sens) => {
                const isSelected = preferences.matchSensitivity === sens;
                return (
                  <button
                    key={sens}
                    type="button"
                    onClick={() => update('matchSensitivity', sens)}
                    style={{
                      height: '36px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 500,
                      backgroundColor: isSelected ? 'var(--bg-raised)' : 'var(--bg-card)',
                      border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--hairline)',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {sens}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle Rows */}
          {[
            {
              title: 'Voice coaching cues',
              desc: 'Speaks posture adjustments aloud while you stand away from the camera.',
              checked: preferences.speechEnabled,
              onChange: (v: boolean) => update('speechEnabled', v),
            },
            {
              title: 'Auto-capture on lock',
              desc: 'Fires the shutter automatically after holding a matched pose for 2 seconds.',
              checked: preferences.autoCaptureOnMatch,
              onChange: (v: boolean) => update('autoCaptureOnMatch', v),
            },
            {
              title: 'Save mirrored selfies',
              desc: 'Saves front-camera photos matching the mirrored viewfinder preview.',
              checked: preferences.saveMirroredSelfie !== false,
              onChange: (v: boolean) => update('saveMirroredSelfie', v),
            },
            {
              title: 'High-contrast overlays',
              desc: 'Increases skeleton guide visibility in bright outdoor daylight.',
              checked: preferences.highContrast,
              onChange: (v: boolean) => update('highContrast', v),
            },
          ].map((row) => (
            <label
              key={row.title}
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '12px',
                border: '1px solid var(--hairline)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '2px' }}>
                  {row.title}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  {row.desc}
                </div>
              </div>
              <input
                type="checkbox"
                checked={row.checked}
                onChange={(e) => row.onChange(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent)', cursor: 'pointer', flexShrink: 0 }}
              />
            </label>
          ))}

          {/* Mobility Filter */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '12px',
            border: '1px solid var(--hairline)',
            padding: '16px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Mobility preference
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Prioritize seated or low-movement pose suggestions.
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {(['All', 'Seated Only', 'Gentle / Low Movement'] as const).map((m) => {
                const isSelected = preferences.preferredMobility === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => update('preferredMobility', m)}
                    className={`pm-chip ${isSelected ? 'active' : ''}`}
                    style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Gemini Key */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '12px',
            border: '1px solid var(--hairline)',
            padding: '16px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Optional Google Gemini API key
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              PoseMate runs on-device by default. Add a Gemini key only if you want cloud scene analysis.
            </p>
            <input
              type="password"
              placeholder="Gemini API key"
              defaultValue={localStorage.getItem('posemate_gemini_key') || ''}
              onChange={(e) => {
                const val = e.target.value.trim();
                if (val) {
                  localStorage.setItem('posemate_gemini_key', val);
                } else {
                  localStorage.removeItem('posemate_gemini_key');
                }
              }}
              style={{
                width: '100%',
                height: '36px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--hairline)',
                borderRadius: '8px',
                padding: '0 12px',
                color: 'var(--text-primary)',
                fontSize: '13px',
              }}
            />
          </div>

          {/* Custom Chat Endpoint */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '12px',
            border: '1px solid var(--hairline)',
            padding: '16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Bot size={16} strokeWidth={1.5} color="var(--text-muted)" />
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
                Optional custom chat endpoint
              </div>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Connect an OpenAI-compatible URL such as local Ollama, or leave blank for offline coaching.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                placeholder="Endpoint URL (for example http://localhost:11434/v1)"
                defaultValue={customChatProvider.getConfig().endpoint || ''}
                onChange={(e) => {
                  const cfg = customChatProvider.getConfig();
                  customChatProvider.saveConfig({ ...cfg, endpoint: e.target.value.trim() });
                }}
                style={{
                  width: '100%',
                  height: '36px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  borderRadius: '8px',
                  padding: '0 12px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                }}
              />
              <input
                type="password"
                placeholder="API key (stored locally in browser)"
                defaultValue={customChatProvider.getConfig().apiKey || ''}
                onChange={(e) => {
                  const cfg = customChatProvider.getConfig();
                  customChatProvider.saveConfig({ ...cfg, apiKey: e.target.value.trim() });
                }}
                style={{
                  width: '100%',
                  height: '36px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  borderRadius: '8px',
                  padding: '0 12px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                }}
              />
            </div>
          </div>

          {/* Privacy */}
          <div style={{
            backgroundColor: 'var(--positive-subtle)',
            border: '1px solid var(--positive-border)',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            gap: '12px',
          }}>
            <ShieldCheck size={18} strokeWidth={1.5} color="var(--positive)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--positive)', marginBottom: '2px' }}>
                On-device processing
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Your camera stream and photos are processed locally in your browser via WebAssembly unless you configure an optional external key above.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--hairline)', display: 'flex', justifyContent: 'flex-end', backgroundColor: 'var(--bg-deep)' }}>
          <button type="button" onClick={onClose} className="btn-primary">
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
