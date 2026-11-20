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
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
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
        aria-label="Settings and Preferences"
        style={{
          backgroundColor: '#0f1423',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '580px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={18} color="#38bdf8" />
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
              Settings & Preferences
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable list */}
        <div style={{ padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          {/* Match Sensitivity */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
              Pose Match Sensitivity
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Controls how strictly the AI matches your body angles before signaling a lock.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              {(['Easy', 'Balanced', 'Strict'] as const).map((sens) => {
                const isSelected = preferences.matchSensitivity === sens;
                return (
                  <button
                    key={sens}
                    onClick={() => update('matchSensitivity', sens)}
                    style={{
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                      backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                      border: isSelected ? '1px solid #3b82f6' : '1px solid var(--border-subtle)',
                      color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                    }}
                  >
                    {sens}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Coach & Audio */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                Voice Coaching Announcements
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Speaks out loud instructions so you can pose away from your phone.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.speechEnabled}
              onChange={(e) => update('speechEnabled', e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: '#3b82f6', cursor: 'pointer' }}
            />
          </div>

          {/* Auto-Capture on Match */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                Pose-Locked Auto Capture
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Takes photo automatically once you sustain the pose for 2 seconds.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.autoCaptureOnMatch}
              onChange={(e) => update('autoCaptureOnMatch', e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: '#3b82f6', cursor: 'pointer' }}
            />
          </div>

          {/* Save Front-Camera Selfies Mirrored */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                Save Front-Camera Selfies Mirrored
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Saves the captured selfie photo as seen in the mirrored preview (default on).
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.saveMirroredSelfie !== false}
              onChange={(e) => update('saveMirroredSelfie', e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: '#3b82f6', cursor: 'pointer' }}
            />
          </div>

          {/* High Contrast Mode */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '2px' }}>
                High-Contrast Visual Overlays
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Amplifies skeleton brightness and line thickness for outdoor sunlight.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.highContrast}
              onChange={(e) => update('highContrast', e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: '#3b82f6', cursor: 'pointer' }}
            />
          </div>

          {/* Accessibility & Mobility Preference */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
              Mobility & Pose Filter
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Focus recommendations on seated or low-movement poses if preferred.
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {(['All', 'Seated Only', 'Gentle / Low Movement'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => update('preferredMobility', m)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11px',
                    fontWeight: 600,
                    backgroundColor: preferences.preferredMobility === m ? '#3b82f6' : 'rgba(255, 255, 255, 0.05)',
                    color: preferences.preferredMobility === m ? '#ffffff' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* AI Environment & Vision Service Configuration */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
          }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
              Optional Google Gemini Vision API Key
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              The application runs 100% on-device with zero required keys. Optionally enter a Gemini API key to enable cloud multimodal scene understanding.
            </p>
            <input
              type="password"
              placeholder="AIzaSy... (leave blank for local on-device AI)"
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
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 12px',
                color: '#ffffff',
                fontSize: '13px',
              }}
            />
          </div>

          {/* Custom OpenAI-compatible / Ollama / Gemini Chat Provider Configuration */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            padding: '14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Bot size={16} color="#38bdf8" />
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
                Optional Custom AI Assistant Endpoint
              </div>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Connect a custom OpenAI-compatible endpoint (e.g. local Ollama at http://localhost:11434/v1, OpenRouter, or OpenAI). Leave blank to use PoseMate's offline recommender.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                placeholder="Endpoint URL (e.g. http://localhost:11434/v1)"
                defaultValue={customChatProvider.getConfig().endpoint || ''}
                onChange={(e) => {
                  const cfg = customChatProvider.getConfig();
                  customChatProvider.saveConfig({ ...cfg, endpoint: e.target.value.trim() });
                }}
                style={{
                  width: '100%',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 12px',
                  color: '#ffffff',
                  fontSize: '13px',
                }}
              />
              <input
                type="password"
                placeholder="API Key (stored locally in browser only)"
                defaultValue={customChatProvider.getConfig().apiKey || ''}
                onChange={(e) => {
                  const cfg = customChatProvider.getConfig();
                  customChatProvider.saveConfig({ ...cfg, apiKey: e.target.value.trim() });
                }}
                style={{
                  width: '100%',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 12px',
                  color: '#ffffff',
                  fontSize: '13px',
                }}
              />
            </div>
          </div>

          {/* Privacy & Security Card */}
          <div style={{
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
            display: 'flex',
            gap: '12px',
          }}>
            <ShieldCheck size={22} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#34d399', marginBottom: '2px' }}>
                100% On-Device Privacy Guaranteed
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Your camera video stream and photos are processed strictly inside your device browser via local WebAssembly. No video footage is ever uploaded to external cloud servers.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} className="btn-primary" style={{ padding: '8px 24px', fontSize: '13px' }}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
