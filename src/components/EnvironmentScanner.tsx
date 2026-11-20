import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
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
  // Input modes: 'select' | 'camera' | 'preview' | 'analyzing' | 'results'
  const [step, setStep] = useState<'select' | 'camera' | 'preview' | 'analyzing' | 'results'>('select');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<EnvironmentAnalysisResult | null>(null);
  const [analyzingStepText, setAnalyzingStepText] = useState('Analyzing spatial layout & surfaces...');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Live surroundings camera
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [facingMode, _setFacingMode] = useState<'environment' | 'user'>('environment');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Preset demo scenes for quick testing
  const sampleEnvironments = [
    {
      title: 'Motorcycle & Brick Wall',
      subtitle: 'Urban street with parked two-wheeler',
      icon: '🏍️',
      imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Architectural Stone Steps',
      subtitle: 'Tiered granite stairs & handrail',
      icon: '🪜',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Botanical Garden & Bench',
      subtitle: 'Lush greenery, flowers & park seating',
      icon: '🌸',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Coastal Beach & Water',
      subtitle: 'Seaside shoreline with open horizon',
      icon: '🏖️',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Aesthetic Cafe Patio',
      subtitle: 'Bistro tables, coffee & ambient light',
      icon: '☕',
      imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  // Start live camera for capturing surroundings
  const startSurroundingsCamera = async () => {
    setErrorMessage(null);
    try {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorMessage('Camera access is not supported by this browser or requires localhost/HTTPS.');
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
      let msg = 'Unable to access camera. Please check browser permissions or upload an image file instead.';
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        msg = 'Camera permission was denied in your browser. Click the lock icon 🔒 next to the URL and set Camera to "Allow".';
      }
      setErrorMessage(msg);
    }
  };

  // Ensure video stream connects reliably whenever camera step opens
  React.useEffect(() => {
    if (step === 'camera' && cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.muted = true;
      videoRef.current.playsInline = true;
      videoRef.current.play().catch((e) => console.warn('Video play warning:', e));
    }
  }, [step, cameraStream]);

  // Stop camera helper
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
  };

  // Snap photo from live surroundings camera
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

  // Handle file upload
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

  // Select sample environment preset
  const handleSelectSample = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setStep('preview');
  };

  // Run AI analysis
  const handleRunAnalysis = async () => {
    if (!selectedImage) return;
    setStep('analyzing');
    setErrorMessage(null);

    // Multi-stage progress indicators
    const steps = [
      'Scanning environment geometry & surfaces...',
      'Detecting objects (furniture, vehicles, stairs, walls)...',
      'Evaluating lighting angle, shadows & exposure...',
      'Locating optimal spots to stand, sit, or lean...',
      'Synthesizing environment-matched realistic human poses...',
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
          : 'Could not complete AI environment analysis. Please try another image.'
      );
      setStep('preview');
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Page Title & Vision Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <div
            style={{
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))',
              border: '1px solid rgba(168, 85, 247, 0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 700,
              color: '#c084fc',
            }}
          >
            <Sparkles size={14} />
            <span>AI Environment Vision</span>
          </div>
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
          Environment-Aware Pose Recommendation
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '720px', lineHeight: '1.5' }}>
          Show your actual surroundings. Our AI analyzes nearby objects, furniture, stairs, walls, vehicles, and
          lighting to recommend realistic photography poses tailored specifically to your setting.
        </p>
      </div>

      {errorMessage && (
        <div
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: '#f87171',
            marginBottom: '20px',
            fontSize: '14px',
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1: SELECT INPUT MODE (Camera, Upload, or Presets) */}
      {step === 'select' && (
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              marginBottom: '36px',
            }}
          >
            {/* Live Camera Option */}
            <div
              onClick={startSurroundingsCamera}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6';
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.08)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-medium)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.35)',
                }}
              >
                <Camera size={28} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Capture Surroundings
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Open your device camera and snap a photo of where you want to take your pictures.
              </p>
              <button className="btn-primary" style={{ marginTop: '16px', width: '100%' }}>
                <span>Launch Camera</span>
              </button>
            </div>

            {/* Upload Image Option */}
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#a855f7';
                e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.08)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-medium)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.transform = 'translateY(0)';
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
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #a855f7, #c084fc)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  boxShadow: '0 8px 24px rgba(168, 85, 247, 0.35)',
                }}
              >
                <Upload size={28} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Upload Environment Photo
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Upload any photograph from your phone or camera to detect background elements.
              </p>
              <button className="btn-secondary" style={{ marginTop: '16px', width: '100%' }}>
                <span>Select from Device</span>
              </button>
            </div>
          </div>

          {/* Quick Demo Environments */}
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
              Or Try a Sample Environment:
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '14px',
              }}
            >
              {sampleEnvironments.map((env, i) => (
                <div
                  key={i}
                  onClick={() => handleSelectSample(env.imageUrl)}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-medium)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ height: '110px', overflow: 'hidden' }}>
                    <img
                      src={env.imageUrl}
                      alt={env.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <span>{env.icon}</span>
                      <strong style={{ fontSize: '13px', color: '#ffffff' }}>{env.title}</strong>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{env.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: LIVE CAMERA VIEWFINDER */}
      {step === 'camera' && (
        <div
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            backgroundColor: '#000000',
            maxWidth: '800px',
            margin: '0 auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ width: '100%', maxHeight: '600px', objectFit: 'cover', display: 'block' }}
          />

          {/* Grid lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gridTemplateRows: '1fr 1fr 1fr',
              pointerEvents: 'none',
              opacity: 0.25,
            }}
          >
            <div style={{ borderRight: '1px dashed #ffffff', borderBottom: '1px dashed #ffffff' }} />
            <div style={{ borderRight: '1px dashed #ffffff', borderBottom: '1px dashed #ffffff' }} />
            <div style={{ borderBottom: '1px dashed #ffffff' }} />
            <div style={{ borderRight: '1px dashed #ffffff', borderBottom: '1px dashed #ffffff' }} />
            <div style={{ borderRight: '1px dashed #ffffff', borderBottom: '1px dashed #ffffff' }} />
            <div style={{ borderBottom: '1px dashed #ffffff' }} />
          </div>

          {/* Camera controls */}
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '0',
              right: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <button
              onClick={() => {
                stopCamera();
                setStep('select');
              }}
              style={{
                padding: '10px 18px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(0, 0, 0, 0.65)',
                backdropFilter: 'blur(10px)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              Cancel
            </button>

            {/* Shutter Button */}
            <button
              onClick={captureFromCamera}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                border: '4px solid rgba(59, 130, 246, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(59, 130, 246, 0.6)',
              }}
              title="Snap environment photo"
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PREVIEW & CONFIRM IMAGE */}
      {step === 'preview' && selectedImage && (
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            padding: '24px',
          }}
        >
          <div
            style={{
              height: '380px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: '20px',
              position: 'relative',
              backgroundColor: '#090d16',
            }}
          >
            <img
              src={selectedImage}
              alt="Environment Preview"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                backgroundColor: 'rgba(0, 0, 0, 0.65)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '4px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#ffffff',
              }}
            >
              Surroundings Ready for AI Analysis
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              onClick={() => {
                setSelectedImage(null);
                setStep('select');
              }}
              className="btn-secondary"
            >
              <RefreshCw size={15} />
              <span>Choose Different Photo</span>
            </button>

            <button
              onClick={handleRunAnalysis}
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
                padding: '12px 24px',
                fontSize: '15px',
                boxShadow: '0 0 24px rgba(139, 92, 246, 0.5)',
              }}
            >
              <Sparkles size={18} />
              <span>Analyze Environment with AI</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: AI ANALYSIS PROGRESS SCREEN */}
      {step === 'analyzing' && selectedImage && (
        <div
          style={{
            maxWidth: '640px',
            margin: '40px auto',
            textAlign: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-lg)',
            padding: '36px 24px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
          }}
        >
          {/* Scanning frame with laser animation */}
          <div
            style={{
              width: '180px',
              height: '180px',
              borderRadius: 'var(--radius-md)',
              margin: '0 auto 24px auto',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)',
              border: '2px solid #3b82f6',
            }}
          >
            <img
              src={selectedImage}
              alt="Scanning"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent)',
                boxShadow: '0 0 16px #38bdf8',
                animation: 'scanLaser 1.5s infinite ease-in-out',
                top: '50%',
              }}
            />
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
            Analyzing Surroundings
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            {analyzingStepText}
          </p>

          <div
            style={{
              width: '100%',
              height: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: '75%',
                background: 'linear-gradient(90deg, #3b82f6, #ec4899)',
                borderRadius: 'var(--radius-full)',
                animation: 'indeterminateProgress 1.6s infinite ease-in-out',
              }}
            />
          </div>
        </div>
      )}

      {/* STEP 5: COMPREHENSIVE RESULTS DASHBOARD & RECOMMENDED POSES */}
      {step === 'results' && analysisResult && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Top Environment Breakdown Header */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(240px, 320px) 1fr',
                gap: '20px',
                padding: '20px',
              }}
            >
              {/* Analyzed Image Thumbnail */}
              <div
                style={{
                  height: '240px',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={analysisResult.imageUrl}
                  alt={analysisResult.environmentType}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#34d399',
                  }}
                >
                  ✓ Analyzed Scene
                </div>
              </div>

              {/* Detected Environment Metadata */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(16, 185, 129, 0.2)',
                      color: '#34d399',
                    }}
                  >
                    Match Confidence: {Math.round(analysisResult.confidence * 100)}%
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {analysisResult.recommendedPoses.length} Tailored Poses Generated
                  </span>
                </div>

                <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                  {analysisResult.environmentType}
                </h2>

                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                    marginBottom: '16px',
                  }}
                >
                  {analysisResult.summary}
                </p>

                {/* Detected Objects Badges */}
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#93c5fd',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '6px',
                    }}
                  >
                    Detected Objects & Props:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {analysisResult.detectedObjects.map((obj, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid var(--border-subtle)',
                          color: '#e2e8f0',
                        }}
                      >
                        {obj.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-Panel: Lighting & Suitable Spots */}
            <div
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                borderTop: '1px solid var(--border-subtle)',
                padding: '16px 20px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '16px',
              }}
            >
              {/* Lighting Analysis */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Sun size={20} color="#fbbf24" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '13px', color: '#ffffff' }}>
                    Lighting: {analysisResult.lighting.type} ({analysisResult.lighting.direction})
                  </strong>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', margin: 0 }}>
                    {analysisResult.lighting.tip}
                  </p>
                </div>
              </div>

              {/* Suitable Posing Spots */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Compass size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '13px', color: '#ffffff' }}>
                    Optimal Posing Zones:
                  </strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                    {analysisResult.suitablePosingSpots.map((spot, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '11px',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(56, 189, 248, 0.15)',
                          color: '#7dd3fc',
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

          {/* Recommended Realistic Poses Section */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>
                  Recommended Realistic Poses ({analysisResult.recommendedPoses.length})
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Each pose is demonstrated by a realistic human model and matched to your surroundings.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={handleRunAnalysis}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '12px' }}
                >
                  <RefreshCw size={14} />
                  <span>Regenerate Poses</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedImage(null);
                    setAnalysisResult(null);
                    setStep('select');
                  }}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '12px' }}
                >
                  <span>Scan Another Scene</span>
                </button>
              </div>
            </div>

            {/* Pose Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '20px',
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
