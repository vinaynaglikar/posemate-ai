import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  ScanLine,
  RefreshCw,
  AlertCircle,
  Compass,
  Sun,
} from 'lucide-react';
import { EnvironmentAnalysisResult, PoseItem } from '../types';
import { environmentAnalyzer } from '../services/environmentAnalyzer';
import { PoseCard } from './PoseCard';

interface EnvironmentScannerProps {
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
  favorites: string[];
  onToggleFavorite: (poseId: string) => void;
}

export const EnvironmentScanner: React.FC<EnvironmentScannerProps> = ({
  onSelectPose,
  onOpenDetails,
  favorites,
  onToggleFavorite,
}) => {
  const [step, setStep] = useState<'select' | 'camera' | 'preview' | 'analyzing' | 'results'>('select');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<EnvironmentAnalysisResult | null>(null);
  const [analyzingStepText, setAnalyzingStepText] = useState('Analyzing spatial layout and surfaces...');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [facingMode, _setFacingMode] = useState<'environment' | 'user'>('environment');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const sampleEnvironments = [
    {
      title: 'Motorcycle & brick wall',
      subtitle: 'Urban street with parked two-wheeler',
      imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Stone steps',
      subtitle: 'Tiered granite stairs and handrail',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Botanical garden',
      subtitle: 'Greenery, flowers, and park bench',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Coastal shoreline',
      subtitle: 'Beach sand and open horizon',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Cafe patio',
      subtitle: 'Bistro tables and ambient daylight',
      imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  const startSurroundingsCamera = async () => {
    setErrorMessage(null);
    try {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorMessage('Camera access requires localhost or HTTPS.');
        return;
      }

      let stream: MediaStream | null = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facingMode }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      } catch {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: facingMode } },
            audio: false,
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
      }

      setCameraStream(stream);
      setStep('camera');
    } catch (err: unknown) {
      console.warn('Could not start surroundings camera:', err);
      let msg = 'Unable to access camera. Check browser permissions or upload an image instead.';
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        msg = 'Camera permission was denied. Open site permissions in the address bar and allow Camera.';
      }
      setErrorMessage(msg);
    }
  };

  React.useEffect(() => {
    if (step === 'camera' && cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.muted = true;
      videoRef.current.playsInline = true;
      videoRef.current.play().catch((e) => console.warn('Video play warning:', e));
    }
  }, [step, cameraStream]);

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      stopCamera();
      setSelectedImage(dataUrl);
      setStep('preview');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
      setStep('preview');
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setStep('preview');
  };

  const handleRunAnalysis = async () => {
    if (!selectedImage) return;
    setStep('analyzing');
    setErrorMessage(null);

    const steps = [
      'Scanning environment geometry and surfaces...',
      'Detecting props such as benches, stairs, walls, and vehicles...',
      'Evaluating light direction and contrast...',
      'Locating standing, leaning, and seated zones...',
      'Matching poses to your surroundings...',
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setAnalyzingStepText(steps[stepIndex]);
      }
    }, 500);

    try {
      const result = await environmentAnalyzer.analyzeEnvironment(selectedImage);
      clearInterval(interval);
      setAnalysisResult(result);
      setStep('results');
    } catch (err: unknown) {
      clearInterval(interval);
      console.error('Environment analysis error:', err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not complete environment analysis. Try another image.'
      );
      setStep('preview');
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Scan surroundings
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '640px', lineHeight: 1.5 }}>
          Capture or upload your location so PoseMate AI can detect usable surfaces, props, and light direction, then recommend matching poses.
        </p>
      </div>

      {errorMessage && (
        <div
          style={{
            backgroundColor: 'var(--negative-subtle)',
            border: '1px solid var(--negative-border)',
            borderRadius: '8px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-primary)',
            marginBottom: '20px',
            fontSize: '13px',
          }}
        >
          <AlertCircle size={16} strokeWidth={1.5} color="var(--negative)" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1: SELECT INPUT */}
      {step === 'select' && (
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
              marginBottom: '32px',
            }}
          >
            {/* Camera */}
            <div
              onClick={startSurroundingsCamera}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--hairline)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-raised)',
                  border: '1px solid var(--hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                <Camera size={18} strokeWidth={1.5} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Capture surroundings
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                Open your device camera and take a frame of the spot where you plan to shoot.
              </p>
              <button type="button" className="btn-primary" style={{ marginTop: 'auto' }}>
                <span>Launch camera</span>
              </button>
            </div>

            {/* Upload */}
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--hairline)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                cursor: 'pointer',
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-raised)',
                  border: '1px solid var(--hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                <Upload size={18} strokeWidth={1.5} color="var(--text-primary)" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Upload location photo
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                Select an existing background photo from your device to analyze props and lighting.
              </p>
              <button type="button" className="btn-secondary" style={{ marginTop: 'auto' }}>
                <span>Choose file</span>
              </button>
            </div>
          </div>

          {/* Sample Environments */}
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Sample locations
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '12px',
              }}
            >
              {sampleEnvironments.map((env, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectSample(env.imageUrl)}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--hairline)',
                    borderRadius: '12px',
                    padding: '8px',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ height: '112px', borderRadius: '8px', overflow: 'hidden' }}>
                    <img
                      src={env.imageUrl}
                      alt={env.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div style={{ padding: '10px 4px 4px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '2px' }}>
                      {env.title}
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{env.subtitle}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: LIVE CAMERA */}
      {step === 'camera' && (
        <div
          className="vf-brackets is-active"
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            backgroundColor: 'var(--bg-deep)',
            border: '1px solid var(--hairline-strong)',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ width: '100%', maxHeight: '600px', objectFit: 'cover', display: 'block' }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gridTemplateRows: '1fr 1fr 1fr',
              pointerEvents: 'none',
              opacity: 0.2,
            }}
          >
            <div style={{ borderRight: '1px dashed var(--text-primary)', borderBottom: '1px dashed var(--text-primary)' }} />
            <div style={{ borderRight: '1px dashed var(--text-primary)', borderBottom: '1px dashed var(--text-primary)' }} />
            <div style={{ borderBottom: '1px dashed var(--text-primary)' }} />
            <div style={{ borderRight: '1px dashed var(--text-primary)', borderBottom: '1px dashed var(--text-primary)' }} />
            <div style={{ borderRight: '1px dashed var(--text-primary)', borderBottom: '1px dashed var(--text-primary)' }} />
            <div style={{ borderBottom: '1px dashed var(--text-primary)' }} />
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: 0,
              right: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <button
              type="button"
              onClick={() => {
                stopCamera();
                setStep('select');
              }}
              className="btn-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={captureFromCamera}
              className="shutter-btn"
              title="Capture location photo"
              aria-label="Capture location photo"
            >
              <div className="shutter-btn-inner" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PREVIEW */}
      {step === 'preview' && selectedImage && (
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--hairline)',
            borderRadius: '16px',
            padding: '20px',
          }}
        >
          <div
            className="vf-brackets is-active"
            style={{
              height: '380px',
              borderRadius: '8px',
              overflow: 'hidden',
              marginBottom: '16px',
              position: 'relative',
              backgroundColor: 'var(--bg-deep)',
            }}
          >
            <img
              src={selectedImage}
              alt="Environment preview"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setSelectedImage(null);
                setStep('select');
              }}
              className="btn-secondary"
            >
              <RefreshCw size={16} strokeWidth={1.5} />
              <span>Choose another photo</span>
            </button>

            <button type="button" onClick={handleRunAnalysis} className="btn-accent">
              <ScanLine size={16} strokeWidth={1.5} />
              <span>Analyze scene</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: ANALYZING */}
      {step === 'analyzing' && selectedImage && (
        <div
          style={{
            maxWidth: '560px',
            margin: '40px auto',
            textAlign: 'center',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--hairline)',
            borderRadius: '16px',
            padding: '32px 24px',
          }}
        >
          <div
            style={{
              width: '180px',
              height: '180px',
              borderRadius: '8px',
              margin: '0 auto 24px auto',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid var(--accent-border)',
            }}
          >
            <img
              src={selectedImage}
              alt="Scanning"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '12px',
                height: '2px',
                backgroundColor: 'var(--accent)',
                animation: 'scanLaser 1.6s infinite var(--ease)',
              }}
            />
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Analyzing surroundings
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            {analyzingStepText}
          </p>

          <div
            style={{
              width: '100%',
              height: '4px',
              backgroundColor: 'var(--bg-raised)',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: '55%',
                backgroundColor: 'var(--accent)',
                borderRadius: '4px',
                animation: 'indeterminateProgress 1.5s infinite var(--ease)',
              }}
            />
          </div>
        </div>
      )}

      {/* STEP 5: RESULTS */}
      {step === 'results' && analysisResult && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            <div className="pm-detail-hero" style={{ padding: '20px' }}>
              <div
                style={{
                  height: '240px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid var(--hairline)',
                }}
              >
                <img
                  src={analysisResult.imageUrl}
                  alt={analysisResult.environmentType}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-hud)',
                    border: '1px solid var(--positive-border)',
                    fontSize: '11px',
                    fontWeight: 500,
                    color: 'var(--positive)',
                  }}
                >
                  Scene analyzed
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <span className="mono-num" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--positive)' }}>
                    {Math.round(analysisResult.confidence * 100)}% confidence
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {analysisResult.recommendedPoses.length} poses matched
                  </span>
                </div>

                <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  {analysisResult.environmentType}
                </h2>

                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                  {analysisResult.summary}
                </p>

                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Detected elements
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {analysisResult.detectedObjects.map((obj, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '12px',
                          fontWeight: 500,
                          padding: '4px 10px',
                          borderRadius: '6px',
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {obj.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderTop: '1px solid var(--hairline)',
                padding: '16px 20px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Sun size={18} strokeWidth={1.5} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                    Lighting: {analysisResult.lighting.type} ({analysisResult.lighting.direction})
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', margin: 0 }}>
                    {analysisResult.lighting.tip}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Compass size={18} strokeWidth={1.5} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                    Posing zones
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                    {analysisResult.suitablePosingSpots.map((spot, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '12px',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {spot.interaction}: {spot.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Poses */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  Recommended poses ({analysisResult.recommendedPoses.length})
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Matched to the props and lighting detected in your frame.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={handleRunAnalysis} className="btn-secondary" style={{ height: '36px', fontSize: '13px' }}>
                  <RefreshCw size={14} strokeWidth={1.5} />
                  <span>Re-analyze</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null);
                    setAnalysisResult(null);
                    setStep('select');
                  }}
                  className="btn-secondary"
                  style={{ height: '36px', fontSize: '13px' }}
                >
                  <span>Scan another scene</span>
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(276px, 1fr))',
                gap: '16px',
              }}
            >
              {analysisResult.recommendedPoses.map((pose) => (
                <PoseCard
                  key={pose.id}
                  pose={pose}
                  isFavorite={favorites.includes(pose.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectPose={onSelectPose}
                  onOpenDetails={onOpenDetails}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
