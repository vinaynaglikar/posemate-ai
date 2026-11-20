import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Camera,
  RefreshCw,
  Volume2,
  VolumeX,
  Grid,
  Sparkles,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Compass,
  Zap,
  Image as ImageIcon,
  Upload,
  Play,
  Smartphone,
  X,
  Box,
  Activity,
} from 'lucide-react';
import { GhostLandmark, LandmarkPoint, PoseItem, PoseMatchResult, UserPreferences } from '../types';
import { AvatarDisplayMode } from '../types/avatar3D';
import { poseDetector } from '../services/poseDetector';
import { poseMatcher, GuidanceLanguage } from '../services/poseMatcher';
import { landmarkSmoother } from '../services/landmarkSmoother';
import { POSE_DATABASE } from '../data/poses';
import { PoseVisualizer } from './PoseVisualizer';
import { Pose3DStudioModal } from './Pose3DStudioModal';
import { ARViewfinderOverlay } from './ARViewfinderOverlay';
import { mapMatchResultToRigFeedback } from '../services/poseFeedbackMapper';
import { resolve3DPose } from '../services/pose3DResolver';

interface LiveCameraCoachProps {
  currentPose: PoseItem;
  onPoseChange: (pose: PoseItem) => void;
  onPhotoCaptured: (imageDataUrl: string, matchResult: PoseMatchResult, thumbnailUrl?: string) => void;
  preferences: UserPreferences;
  onOpenTripodGuide: () => void;
  isReviewOpen?: boolean;
}

export const LiveCameraCoach: React.FC<LiveCameraCoachProps> = ({
  currentPose,
  onPoseChange,
  onPhotoCaptured,
  preferences,
  onOpenTripodGuide,
  isReviewOpen = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const virtualAnimIdRef = useRef<number | null>(null);
  const testPhotoInputRef = useRef<HTMLInputElement | null>(null);

  // Camera state
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [detectorStatus, setDetectorStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    poseDetector.getStatus().status
  );
  const [hasPersonDetected, setHasPersonDetected] = useState<boolean>(false);
  const [isVirtualCamera, setIsVirtualCamera] = useState<boolean>(false);

  // Live match state
  const [matchResult, setMatchResult] = useState<PoseMatchResult | null>(null);
  const [_matchHoldTime, setMatchHoldTime] = useState<number>(0);
  const [screenFlash, setScreenFlash] = useState(false);

  // Overlays and controls
  const [showGrid, setShowGrid] = useState(preferences.showFramingGrid);
  const [showGhost, setShowGhost] = useState(false); // subtle alignment guide, default off
  const [voiceEnabled, setVoiceEnabled] = useState(preferences.speechEnabled);
  const [guidanceLang, setGuidanceLang] = useState<GuidanceLanguage>('en');
  const [timerSeconds, setTimerSeconds] = useState<number>(3); // 0, 3, 5, 10
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isPoseDrawerOpen, setIsPoseDrawerOpen] = useState(false);
  const [showPip, setShowPip] = useState<boolean>(true);
  const [isPipExpanded, setIsPipExpanded] = useState<boolean>(false);
  const [isStudio3DOpen, setIsStudio3DOpen] = useState<boolean>(false);
  const [isARModeOpen, setIsARModeOpen] = useState<boolean>(false);
  const [pipDisplayMode, setPipDisplayMode] = useState<AvatarDisplayMode>('target-pose');
  const latestLandmarksRef = useRef<LandmarkPoint[] | null>(null);

  // Bonus Phase 7: Orientation guide and 3x burst capture
  const [isLandscape, setIsLandscape] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth > window.innerHeight : false
  );
  const [dismissedOrientationAdvice, setDismissedOrientationAdvice] = useState<string | null>(null);
  const [isBurstMode, setIsBurstMode] = useState<boolean>(false);
  const [burstFrames, setBurstFrames] = useState<
    Array<{ dataUrl: string; thumbnailUrl: string; matchResult: PoseMatchResult }>
  >([]);
  const [isBurstSelecting, setIsBurstSelecting] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Throttling refs to limit React state updates to 12-14Hz while drawing 60fps
  const lastStateUpdateRef = useRef<number>(0);
  const lastResultRef = useRef<PoseMatchResult | null>(null);

  // Sound generator helper for countdown beeps
  const playBeep = (freq: number = 880, duration: number = 0.1) => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // AudioContext restricted before gesture
    }
  };

  // Initialize MediaPipe Pose detector
  const initDetector = useCallback(async () => {
    setDetectorStatus('loading');
    const ready = await poseDetector.initialize();
    setDetectorStatus(ready ? 'ready' : 'failed');
  }, []);

  useEffect(() => {
    initDetector();
  }, [initDetector]);

  // Camera Stream Lifecycle with Multi-Tier Fallback
  const startCamera = useCallback(async () => {
    setErrorMessage(null);
    setIsVirtualCamera(false);

    if (virtualAnimIdRef.current) {
      cancelAnimationFrame(virtualAnimIdRef.current);
      virtualAnimIdRef.current = null;
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      setHasPermission(false);
      setErrorMessage(
        isLocal
          ? 'Camera access is not supported by your current browser.'
          : 'Camera access requires localhost or HTTPS. Please open http://localhost:5173 to access the camera.'
      );
      return;
    }

    let stream: MediaStream | null = null;
    let lastError: unknown = null;

    // Tier 1: Try requested resolution & facing mode
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
    } catch (err1) {
      lastError = err1;
      console.warn('Tier 1 camera constraints failed, attempting Tier 2:', err1);
    }

    // Tier 2: Try facing mode only
    if (!stream) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facingMode } },
          audio: false,
        });
      } catch (err2) {
        lastError = err2;
        console.warn('Tier 2 camera constraints failed, attempting Tier 3:', err2);
      }
    }

    // Tier 3: Try simple generic video
    if (!stream) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      } catch (err3) {
        lastError = err3;
        console.warn('Tier 3 basic camera constraint failed:', err3);
      }
    }

    if (stream) {
      setHasPermission(true);
      if (videoRef.current) {
        const video = videoRef.current;
        video.srcObject = stream;
        video.muted = true;
        video.playsInline = true;
        video.play().catch((e) => console.warn('Immediate video play warning:', e));
      }
    } else {
      setHasPermission(false);
      let desc = 'Camera permission denied or camera device is not accessible.';
      if (lastError instanceof DOMException) {
        if (lastError.name === 'NotAllowedError' || lastError.name === 'PermissionDeniedError') {
          desc = 'Camera permission was blocked. Please click the lock icon 🔒 or camera icon in the browser address bar and choose "Allow".';
        } else if (lastError.name === 'NotFoundError' || lastError.name === 'DevicesNotFoundError') {
          desc = 'No physical webcam found on this device. You can click "Studio Simulation Mode" below to test live posing without a webcam!';
        } else if (lastError.name === 'NotReadableError' || lastError.name === 'TrackStartError') {
          desc = 'Your camera is currently in use by another program (e.g. Zoom, Teams, Discord). Please close other camera apps or switch to Studio Simulation Mode.';
        } else if (lastError.name === 'OverconstrainedError') {
          desc = 'The requested video settings are not supported by your camera hardware.';
        }
      } else if (lastError instanceof Error) {
        desc = lastError.message;
      }
      setErrorMessage(desc);
    }
  }, [facingMode]);

  // Virtual Studio Camera Simulator for testing without physical camera
  const startVirtualStudioCamera = useCallback(() => {
    setErrorMessage(null);
    setIsVirtualCamera(true);
    setHasPermission(true);

    if (virtualAnimIdRef.current) {
      cancelAnimationFrame(virtualAnimIdRef.current);
      virtualAnimIdRef.current = null;
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = currentPose.referenceImage;

    let t = 0;
    const renderVirtual = () => {
      t += 0.035;
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (img.complete && img.naturalWidth > 0) {
        const aspect = img.naturalWidth / img.naturalHeight;
        const targetH = canvas.height * 0.92;
        const targetW = targetH * aspect;
        const sway = Math.sin(t) * 5;
        const dx = (canvas.width - targetW) / 2 + sway;
        const dy = (canvas.height - targetH) / 2;
        ctx.drawImage(img, dx, dy, targetW, targetH);
      } else {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      virtualAnimIdRef.current = requestAnimationFrame(renderVirtual);
    };

    renderVirtual();

    try {
      const vStream = canvas.captureStream ? canvas.captureStream(30) : null;
      if (vStream && videoRef.current) {
        videoRef.current.srcObject = vStream;
        videoRef.current.muted = true;
        videoRef.current.playsInline = true;
        videoRef.current.play().catch((e) => console.warn('Virtual video play error:', e));
      }
    } catch (e) {
      console.warn('Canvas captureStream error:', e);
    }
  }, [currentPose.referenceImage]);

  // Handle uploaded photo to pose-match directly
  const handleTestPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setIsVirtualCamera(true);
      setHasPermission(true);

      if (virtualAnimIdRef.current) {
        cancelAnimationFrame(virtualAnimIdRef.current);
        virtualAnimIdRef.current = null;
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        const renderSingle = () => {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          const aspect = img.width / img.height;
          const targetH = canvas.height;
          const targetW = targetH * aspect;
          const dx = (canvas.width - targetW) / 2;
          ctx.drawImage(img, dx, 0, targetW, targetH);
          virtualAnimIdRef.current = requestAnimationFrame(renderSingle);
        };
        renderSingle();

        const vStream = canvas.captureStream ? canvas.captureStream(30) : null;
        if (vStream && videoRef.current) {
          videoRef.current.srcObject = vStream;
          videoRef.current.muted = true;
          videoRef.current.playsInline = true;
          videoRef.current.play().catch((err) => console.warn(err));
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    startCamera();
    const video = videoRef.current;
    return () => {
      if (video && video.srcObject) {
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [startCamera]);

  // Power saving lifecycle: pause camera tracks and rAF when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      const isHidden = document.visibilityState === 'hidden';
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((t) => {
          t.enabled = !isHidden;
        });
      }
      if (isHidden && animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Stable refs for auto-capture and timer loops without tearing down on 60Hz renders
  const matchResultRef = useRef<PoseMatchResult | null>(matchResult);
  matchResultRef.current = matchResult;

  const preferencesRef = useRef<UserPreferences>(preferences);
  preferencesRef.current = preferences;

  const countdownRef = useRef<number | null>(countdown);
  countdownRef.current = countdown;

  const isReviewOpenRef = useRef<boolean>(isReviewOpen);
  isReviewOpenRef.current = isReviewOpen;

  const matchedSinceRef = useRef<number | null>(null);
  const unmatchGraceStartRef = useRef<number | null>(null);

  // Helper to grab a single high-quality frame
  const captureSingleFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video) return null;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (facingMode === 'user' && preferences.saveMirroredSelfie !== false) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

    const thumbCanvas = document.createElement('canvas');
    const thumbWidth = 240;
    const thumbHeight = Math.round((canvas.height / canvas.width) * thumbWidth);
    thumbCanvas.width = thumbWidth;
    thumbCanvas.height = thumbHeight;
    const thumbCtx = thumbCanvas.getContext('2d');
    if (thumbCtx) {
      thumbCtx.drawImage(canvas, 0, 0, thumbWidth, thumbHeight);
    }
    const thumbnailUrl = thumbCanvas.toDataURL('image/jpeg', 0.75);

    const latestMatch =
      matchResultRef.current || poseMatcher.match([], currentPose, preferences.matchSensitivity);

    return { dataUrl, thumbnailUrl, matchResult: latestMatch };
  }, [currentPose, facingMode, preferences.matchSensitivity, preferences.saveMirroredSelfie]);

  // Capture frame function (supports single shot and 3-frame burst)
  const executeCapture = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isBurstMode) {
      // Standard Single Capture
      setScreenFlash(true);
      setTimeout(() => setScreenFlash(false), 350);
      playBeep(1200, 0.25);

      const frame = captureSingleFrame();
      if (frame) {
        onPhotoCaptured(frame.dataUrl, frame.matchResult, frame.thumbnailUrl);
      }
    } else {
      // 3-Shot Burst Capture with 250ms spacing
      const frames: Array<{ dataUrl: string; thumbnailUrl: string; matchResult: PoseMatchResult }> = [];

      // Shot 1
      setScreenFlash(true);
      setTimeout(() => setScreenFlash(false), 150);
      playBeep(1100, 0.12);
      const f1 = captureSingleFrame();
      if (f1) frames.push(f1);

      // Shot 2 at 250ms
      setTimeout(() => {
        setScreenFlash(true);
        setTimeout(() => setScreenFlash(false), 150);
        playBeep(1100, 0.12);
        const f2 = captureSingleFrame();
        if (f2) frames.push(f2);

        // Shot 3 at 500ms
        setTimeout(() => {
          setScreenFlash(true);
          setTimeout(() => setScreenFlash(false), 200);
          playBeep(1350, 0.2);
          const f3 = captureSingleFrame();
          if (f3) frames.push(f3);

          if (frames.length > 0) {
            setBurstFrames(frames);
            setIsBurstSelecting(true);
          }
        }, 250);
      }, 250);
    }
  }, [captureSingleFrame, isBurstMode, onPhotoCaptured]);

  const executeCaptureRef = useRef<() => void>(executeCapture);
  executeCaptureRef.current = executeCapture;

  // Handle shutter click with timer
  const handleShutterClick = () => {
    if (countdown !== null) {
      // Cancel countdown
      setCountdown(null);
      return;
    }

    if (timerSeconds === 0) {
      executeCapture();
      return;
    }

    setCountdown(timerSeconds);
    playBeep(880, 0.1);
  };

  // Timer countdown loop
  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      executeCaptureRef.current();
      setCountdown(null);
      return;
    }

    const timer = setTimeout(() => {
      playBeep(880, 0.1);
      if (voiceEnabled && countdown <= 3) {
        poseMatcher.speakGuidance(`${countdown}`, true);
      }
      setCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, voiceEnabled]);

  // Robust Auto-capture loop with performance.now() and 300ms hysteresis
  useEffect(() => {
    if (!preferences.autoCaptureOnMatch) {
      matchedSinceRef.current = null;
      unmatchGraceStartRef.current = null;
      setMatchHoldTime(0);
      return;
    }

    const interval = setInterval(() => {
      // Do not auto-capture while countdown is counting or photo review modal is open
      if (countdownRef.current !== null || isReviewOpenRef.current) {
        matchedSinceRef.current = null;
        unmatchGraceStartRef.current = null;
        setMatchHoldTime(0);
        return;
      }

      const res = matchResultRef.current;
      const now = performance.now();

      if (res?.isMatched) {
        unmatchGraceStartRef.current = null;
        if (matchedSinceRef.current === null) {
          matchedSinceRef.current = now;
        }

        const elapsedSec = (now - matchedSinceRef.current) / 1000;
        const targetSec = preferencesRef.current.autoCaptureDelaySeconds || 2;
        setMatchHoldTime(Math.min(elapsedSec, targetSec));

        if (elapsedSec >= targetSec) {
          // Reset timer and execute capture
          matchedSinceRef.current = null;
          unmatchGraceStartRef.current = null;
          setMatchHoldTime(0);
          executeCaptureRef.current();
        }
      } else {
        // Hysteresis: only reset if match has been lost continuously for >300ms
        if (matchedSinceRef.current !== null) {
          if (unmatchGraceStartRef.current === null) {
            unmatchGraceStartRef.current = now;
          } else if (now - unmatchGraceStartRef.current > 300) {
            matchedSinceRef.current = null;
            unmatchGraceStartRef.current = null;
            setMatchHoldTime(0);
          }
        } else {
          setMatchHoldTime(0);
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [preferences.autoCaptureOnMatch]);

  // Main Detection & Canvas Overlay Loop
  useEffect(() => {
    let active = true;

    const renderLoop = (time: number) => {
      if (!active) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState >= 2) {
        // Match canvas dimensions to video
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const w = canvas.width;
          const h = canvas.height;

          // 1. Draw Rule of Thirds Grid if enabled
          if (showGrid) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 6]);

            // Vertical thirds
            ctx.beginPath();
            ctx.moveTo(w / 3, 0);
            ctx.lineTo(w / 3, h);
            ctx.moveTo((w * 2) / 3, 0);
            ctx.lineTo((w * 2) / 3, h);
            // Horizontal thirds
            ctx.moveTo(0, h / 3);
            ctx.lineTo(w, h / 3);
            ctx.moveTo(0, (h * 2) / 3);
            ctx.lineTo(w, (h * 2) / 3);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // 2. Detect & Smooth Real Live Landmarks
          const detected = poseDetector.detectForVideo(video, time);
          const rawLandmarks = landmarkSmoother.smooth(detected, time);
          latestLandmarksRef.current = rawLandmarks;

          // 3. Draw Ghost Reference Skeleton anchored to user if enabled
          if (showGhost && currentPose.ghostLandmarks) {
            ctx.save();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)'; // Semi-transparent cyan
            ctx.lineWidth = 3.5;
            ctx.lineCap = 'round';
            ctx.setLineDash([6, 6]);

            const lmMap = new Map<number, { x: number; y: number }>();

            // Calculate anchor transform from user torso to scale/translate ghost
            let scale = 1;
            let offsetX = 0;
            let offsetY = 0;
            let isAnchored = false;

            if (rawLandmarks && rawLandmarks.length >= 25) {
              const uLS = rawLandmarks[11];
              const uRS = rawLandmarks[12];
              const uLH = rawLandmarks[23];
              const uRH = rawLandmarks[24];

              if (
                (uLS.visibility ?? 1) > 0.35 &&
                (uRS.visibility ?? 1) > 0.35 &&
                (uLH.visibility ?? 1) > 0.35 &&
                (uRH.visibility ?? 1) > 0.35
              ) {
                const uTorsoMidX = (uLS.x + uRS.x + uLH.x + uRH.x) / 4;
                const uTorsoMidY = (uLS.y + uRS.y + uLH.y + uRH.y) / 4;
                const uTorsoH = Math.abs((uLH.y + uRH.y) / 2 - (uLS.y + uRS.y) / 2) || 0.25;

                const gMap = new Map<number, GhostLandmark>();
                currentPose.ghostLandmarks.forEach((g) => gMap.set(g.id, g));
                const gLS = gMap.get(11);
                const gRS = gMap.get(12);
                const gLH = gMap.get(23);
                const gRH = gMap.get(24);

                if (gLS && gRS && gLH && gRH) {
                  const gTorsoMidX = (gLS.x + gRS.x + gLH.x + gRH.x) / 4;
                  const gTorsoMidY = (gLS.y + gRS.y + gLH.y + gRH.y) / 4;
                  const gTorsoH = Math.abs((gLH.y + gRH.y) / 2 - (gLS.y + gRS.y) / 2) || 0.25;

                  scale = Math.max(0.4, Math.min(2.2, uTorsoH / gTorsoH));
                  offsetX = uTorsoMidX - gTorsoMidX * scale;
                  offsetY = uTorsoMidY - gTorsoMidY * scale;
                  isAnchored = true;
                }
              }
            }

            currentPose.ghostLandmarks.forEach((lm) => {
              let normX = lm.x;
              let normY = lm.y;
              if (isAnchored) {
                normX = lm.x * scale + offsetX;
                normY = lm.y * scale + offsetY;
              }
              const gx = facingMode === 'user' ? (1 - normX) * w : normX * w;
              const gy = normY * h;
              lmMap.set(lm.id, { x: gx, y: gy });
            });

            // Ghost Bones
            const bones = [
              [11, 12], [11, 23], [12, 24], [23, 24],
              [11, 13], [13, 15], [12, 14], [14, 16],
              [23, 25], [25, 27], [24, 26], [26, 28]
            ];

            bones.forEach(([p1Id, p2Id]) => {
              const p1 = lmMap.get(p1Id);
              const p2 = lmMap.get(p2Id);
              if (p1 && p2) {
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }
            });

            // Ghost Head
            const ghostNose = lmMap.get(0);
            if (ghostNose) {
              ctx.beginPath();
              ctx.arc(ghostNose.x, ghostNose.y, 22 * scale, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.restore();
          }

          if (rawLandmarks && rawLandmarks.length > 0) {
            setHasPersonDetected(true);
            // Run matching algorithm against currentPose
            const result = poseMatcher.match(rawLandmarks, currentPose, preferences.matchSensitivity);

            // Announce voice corrections if voice guidance enabled
            if (voiceEnabled && countdown === null) {
              poseMatcher.speakGuidance(result.primaryCorrection, false, guidanceLang);
            }

            // Throttle React state update to ~12-14 Hz (every 75ms)
            const now = performance.now();
            const timeSinceLastUpdate = now - lastStateUpdateRef.current;
            if (timeSinceLastUpdate >= 75) {
              const prev = lastResultRef.current;
              const scoreDiff = Math.abs((result.overallScore ?? 0) - (prev?.overallScore ?? 0));
              const statusChanged =
                result.isMatched !== prev?.isMatched ||
                result.primaryCorrection !== prev?.primaryCorrection;

              if (scoreDiff >= 2 || statusChanged || timeSinceLastUpdate >= 250) {
                setMatchResult(result);
                lastResultRef.current = result;
                lastStateUpdateRef.current = now;
              }
            }

            // Draw Live User Skeleton Overlay if enabled
            if (preferences.showSkeleton) {
              ctx.save();
              const isMatched = result.isMatched;
              const boneColor = isMatched ? '#10b981' : '#f59e0b'; // Emerald if matched, amber if adjusting
              const jointColor = isMatched ? '#34d399' : '#ffffff';

              ctx.strokeStyle = boneColor;
              ctx.lineWidth = 4;
              ctx.lineCap = 'round';
              ctx.shadowColor = boneColor;
              ctx.shadowBlur = isMatched ? 14 : 6;

              // Helper function to map raw landmark to canvas coords
              const getCoord = (lm: LandmarkPoint) => ({
                x: facingMode === 'user' ? (1 - lm.x) * w : lm.x * w,
                y: lm.y * h,
              });

              // Skeleton connections
              const liveBones: [number, number][] = [
                [11, 12], [11, 23], [12, 24], [23, 24],
                [11, 13], [13, 15], [12, 14], [14, 16],
                [23, 25], [25, 27], [24, 26], [26, 28]
              ];

              liveBones.forEach(([i1, i2]) => {
                if (rawLandmarks[i1] && rawLandmarks[i2]) {
                  const p1 = getCoord(rawLandmarks[i1]);
                  const p2 = getCoord(rawLandmarks[i2]);
                  ctx.beginPath();
                  ctx.moveTo(p1.x, p1.y);
                  ctx.lineTo(p2.x, p2.y);
                  ctx.stroke();
                }
              });

              // Joints
              rawLandmarks.forEach((lm, idx) => {
                if ([0, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28].includes(idx)) {
                  const pt = getCoord(lm);
                  ctx.beginPath();
                  ctx.arc(pt.x, pt.y, idx === 0 ? 8 : 5, 0, Math.PI * 2);
                  ctx.fillStyle = jointColor;
                  ctx.fill();
                  ctx.strokeStyle = '#000000';
                  ctx.lineWidth = 1.5;
                  ctx.stroke();
                }
              });

              ctx.restore();
            }
          } else {
            setHasPersonDetected(false);
            const now = performance.now();
            if (now - lastStateUpdateRef.current >= 150) {
              setMatchResult(null);
              lastResultRef.current = null;
              lastStateUpdateRef.current = now;
            }
          }
        }
      }

      animFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [currentPose, facingMode, preferences, showGrid, showGhost, voiceEnabled, countdown, guidanceLang]);

  // Compute orientation advice based on pose requirement vs device orientation
  let orientationAdvice: string | null = null;
  if (currentPose.shotType === 'Full-Body' && isLandscape) {
    orientationAdvice = 'Rotate phone to Portrait (vertical) for complete full-body framing.';
  } else if ((currentPose.category === 'Beach & Outdoor' || currentPose.category === 'Couples & Duo') && !isLandscape) {
    orientationAdvice = 'Rotate phone to Landscape (horizontal) for wider scenic vista framing.';
  }

  return (
    <div style={{
      position: 'relative',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#000000',
      overflow: 'hidden',
    }}>
      {/* Visual Screen Flash on Shutter */}
      {screenFlash && <div className="flash-overlay" />}

      {/* Main Video & Overlay Viewport */}
      <div style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#07090e',
      }}>
        {/* Real-time Video Stream */}
        <video
          ref={videoRef}
          playsInline
          muted
          autoPlay
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: facingMode === 'user' ? 'scaleX(-1)' : 'none',
          }}
        />

        {/* Dynamic Skeleton & HUD Canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
          }}
        />

        {/* Countdown Overlay */}
        {countdown !== null && countdown > 0 && (
          <div
            className="animate-pop"
            style={{
              position: 'absolute',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.75)',
              border: '4px solid #3b82f6',
              boxShadow: '0 0 40px rgba(59, 130, 246, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '56px',
              fontWeight: 800,
              color: '#ffffff',
              zIndex: 30,
            }}
          >
            {countdown}
          </div>
        )}

        {/* Camera Permission Denied or Not Accessible State */}
        {hasPermission === false && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(9, 12, 19, 0.96)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            zIndex: 40,
            overflowY: 'auto',
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '14px',
            }}>
              <AlertTriangle size={32} color="#ef4444" />
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
              Camera Access Needed
            </h3>

            <p style={{ fontSize: '14px', color: '#f87171', maxWidth: '480px', marginBottom: '20px', lineHeight: '1.5' }}>
              {errorMessage || 'Camera is not accessible. Please check browser permissions or choose an alternative below.'}
            </p>

            {/* Main Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '24px' }}>
              <button
                onClick={startCamera}
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: '14px' }}
              >
                <RefreshCw size={16} />
                <span>Retry Camera Permission</span>
              </button>

              <button
                onClick={startVirtualStudioCamera}
                className="btn-secondary"
                style={{
                  padding: '10px 20px',
                  fontSize: '14px',
                  borderColor: '#a855f7',
                  color: '#c084fc',
                  backgroundColor: 'rgba(168, 85, 247, 0.15)',
                }}
              >
                <Play size={16} />
                <span>Try Studio Simulation Camera</span>
              </button>

              <button
                onClick={() => testPhotoInputRef.current?.click()}
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '14px' }}
              >
                <Upload size={16} />
                <span>Upload Test Photo</span>
              </button>
              <input
                ref={testPhotoInputRef}
                type="file"
                accept="image/*"
                onChange={handleTestPhotoUpload}
                style={{ display: 'none' }}
              />
            </div>

            {/* Quick Unblock Instructions */}
            <div style={{
              maxWidth: '460px',
              padding: '14px 18px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--border-subtle)',
              textAlign: 'left',
              fontSize: '12px',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
            }}>
              <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>
                Quick Browser Permission Fix:
              </strong>
              <div>• Look at the address bar next to <code>localhost:5173</code></div>
              <div>• Click the lock icon 🔒 or site settings icon</div>
              <div>• Set <strong>Camera</strong> to <strong>Allow</strong> and refresh page</div>
              <div>• If using Windows, check <strong>Windows Privacy &gt; Camera</strong> is turned On</div>
            </div>
          </div>
        )}

        {/* Detector Status Banner (loading / failed) */}
        {detectorStatus === 'loading' && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              zIndex: 35,
              backdropFilter: 'blur(8px)',
            }}
          >
            <RefreshCw size={14} className="animate-spin" />
            <span>Loading MediaPipe AI Vision...</span>
          </div>
        )}

        {detectorStatus === 'failed' && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              backgroundColor: 'rgba(239, 68, 68, 0.95)',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 35,
              boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)',
            }}
          >
            <AlertTriangle size={14} />
            <span>Tracking unavailable.</span>
            <button
              onClick={initDetector}
              style={{
                backgroundColor: '#ffffff',
                color: '#ef4444',
                border: 'none',
                borderRadius: '6px',
                padding: '2px 8px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Top HUD: Real-time Correction Pill & Match Bar */}
        <div style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          right: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          zIndex: 25,
          pointerEvents: 'none',
        }}>
          {/* Actionable Feedback Pill */}
          <div
            style={{
              pointerEvents: 'auto',
              backgroundColor: matchResult?.isMatched
                ? 'rgba(16, 185, 129, 0.88)'
                : 'rgba(15, 20, 32, 0.85)',
              backdropFilter: 'blur(16px)',
              border: matchResult?.isMatched
                ? '1px solid rgba(52, 211, 153, 0.6)'
                : '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-full)',
              padding: '10px 20px',
              boxShadow: matchResult?.isMatched
                ? '0 0 24px rgba(16, 185, 129, 0.5)'
                : '0 8px 24px rgba(0, 0, 0, 0.6)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              maxWidth: '92%',
              transition: 'all 0.25s ease',
            }}
          >
            {matchResult?.isMatched ? (
              <CheckCircle2 size={20} color="#ffffff" />
            ) : (
              <Sparkles size={18} color="#38bdf8" />
            )}
            <span style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#ffffff',
              textAlign: 'center',
            }}>
              {detectorStatus === 'loading'
                ? (guidanceLang === 'hi' ? 'एआई विजन शुरू हो रहा है...' : 'Initializing AI vision...')
                : !hasPersonDetected
                ? (guidanceLang === 'hi' ? 'कैमरा के सामने आएं...' : 'Step into camera view — looking for person...')
                : poseMatcher.getLocalizedCue(
                    matchResult?.primaryCorrection || 'Position yourself inside the camera frame...',
                    guidanceLang
                  )}
            </span>
          </div>

          {/* Secondary Stats: Match % & Distance advice & Lang Toggle */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            pointerEvents: 'auto',
          }}>
            {/* Match score chip */}
            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(10px)',
              borderRadius: 'var(--radius-full)',
              padding: '4px 12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 700,
              color: matchResult?.isMatched ? '#34d399' : '#60a5fa',
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: matchResult?.isMatched ? '#10b981' : '#3b82f6',
              }} />
              <span>{matchResult?.overallScore ?? 0}% MATCH</span>
            </div>

            {/* Language toggle chip */}
            <button
              onClick={() => {
                const nextLang = guidanceLang === 'en' ? 'hi' : 'en';
                setGuidanceLang(nextLang);
                poseMatcher.setLanguage(nextLang);
              }}
              title="Toggle voice guidance language"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--radius-full)',
                padding: '4px 10px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#38bdf8',
                cursor: 'pointer',
              }}
            >
              <span>{guidanceLang === 'en' ? '🌐 EN' : '🌐 HI'}</span>
            </button>

            {/* Duo mode badge */}
            {currentPose.category === 'Couples & Duo' && (
              <div
                style={{
                  backgroundColor: 'rgba(236, 72, 153, 0.25)',
                  border: '1px solid rgba(244, 114, 182, 0.5)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 'var(--radius-full)',
                  padding: '4px 12px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#f472b6',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>👥 Duo Mode</span>
              </div>
            )}

            {/* Distance feedback chip */}
            {matchResult?.bodyVisibility?.distanceFeedback && (
              <div style={{
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--radius-full)',
                padding: '4px 12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '12px',
                fontWeight: 600,
                color: matchResult.bodyVisibility.distanceFeedback === 'Optimal'
                  ? '#34d399'
                  : '#fbbf24',
              }}>
                {matchResult.bodyVisibility.distanceFeedback}
              </div>
            )}

            {/* Studio Simulation Mode Badge */}
            {isVirtualCamera && (
              <button
                onClick={startCamera}
                style={{
                  backgroundColor: 'rgba(168, 85, 247, 0.3)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 'var(--radius-full)',
                  padding: '4px 12px',
                  border: '1px solid #a855f7',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#e9d5ff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
                title="Click to reconnect physical camera"
              >
                <span>Studio Simulation</span>
                <RefreshCw size={10} />
              </button>
            )}
          </div>
        </div>

        {/* Orientation Guide Pill */}
        {orientationAdvice && dismissedOrientationAdvice !== orientationAdvice && (
          <div
            style={{
              position: 'absolute',
              top: '70px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 35,
              backgroundColor: 'rgba(15, 20, 35, 0.92)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(234, 179, 8, 0.6)',
              borderRadius: '24px',
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
              maxWidth: '92%',
              pointerEvents: 'auto',
            }}
          >
            <Smartphone size={14} color="#eab308" />
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#fef08a', whiteSpace: 'nowrap' }}>
              {orientationAdvice}
            </span>
            <button
              onClick={() => setDismissedOrientationAdvice(orientationAdvice)}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.6)',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
              }}
              aria-label="Dismiss orientation recommendation"
            >
              <X size={13} />
            </button>
          </div>
        )}

        {/* Realistic Human Pose Reference Picture-in-Picture (PiP) */}
        {showPip && (
          <div
            style={{
              position: 'absolute',
              top: '80px',
              left: '16px',
              zIndex: 30,
              backgroundColor: 'rgba(12, 16, 29, 0.92)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.85)',
              width: isPipExpanded ? '280px' : '150px',
              transition: 'all 0.25s ease',
            }}
          >
            {/* PiP Header */}
            <div
              style={{
                padding: '6px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Camera size={12} color="#38bdf8" />
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff' }}>3D Pose Reference</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={() => setPipDisplayMode((m) => (m === 'target-pose' ? 'mirror-live' : 'target-pose'))}
                  style={{
                    background: pipDisplayMode === 'mirror-live' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                    border: pipDisplayMode === 'mirror-live' ? '1px solid #10b981' : '1px solid rgba(255, 255, 255, 0.15)',
                    color: pipDisplayMode === 'mirror-live' ? '#34d399' : '#ffffff',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    padding: '2px 5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '10px',
                    fontWeight: 700,
                  }}
                  title={pipDisplayMode === 'mirror-live' ? 'Switch back to Target Pose' : 'Mirror My Motion in Real-time'}
                >
                  <Activity size={10} />
                  <span>{pipDisplayMode === 'mirror-live' ? 'Mirror' : 'Target'}</span>
                </button>
                <button
                  onClick={() => setIsStudio3DOpen(true)}
                  style={{
                    background: 'rgba(56, 189, 248, 0.2)',
                    border: '1px solid rgba(56, 189, 248, 0.4)',
                    color: '#38bdf8',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    padding: '2px 5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '10px',
                    fontWeight: 700,
                  }}
                  title="Open Full 3D Pose Studio"
                >
                  <Box size={11} />
                  <span>3D</span>
                </button>
                <button
                  onClick={() => setIsPipExpanded(!isPipExpanded)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'flex',
                  }}
                  title={isPipExpanded ? 'Compact reference' : 'Expand full instructions'}
                >
                  {isPipExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                </button>
              </div>
            </div>

            {/* Dynamic 3D Human Avatar & Photography Reference */}
            <div
              style={{
                height: isPipExpanded ? '260px' : '185px',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: '#090d16',
              }}
            >
              <PoseVisualizer
                pose={currentPose}
                imageUrl={currentPose.referenceImage}
                badgeText={currentPose.shotType || 'Target Pose'}
                feedback={mapMatchResultToRigFeedback(matchResult)}
                displayMode={pipDisplayMode}
                liveLandmarks={latestLandmarksRef.current}
                interactive={true}
              />
            </div>

            {/* Expanded Step-by-Step Instructions */}
            {isPipExpanded && (
              <div
                style={{
                  padding: '12px',
                  maxHeight: '220px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '12px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '13px' }}>
                  {currentPose.name}
                </div>
                <div style={{ color: '#93c5fd' }}>
                  <strong style={{ color: '#ffffff' }}>Head & Eyes:</strong>{' '}
                  {currentPose.headDirection || currentPose.bodyArrangement.head}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong style={{ color: '#ffffff' }}>Hands & Arms:</strong>{' '}
                  {currentPose.handPosition || currentPose.bodyArrangement.armsAndHands}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong style={{ color: '#ffffff' }}>Legs & Feet:</strong>{' '}
                  {currentPose.legPosition || currentPose.bodyArrangement.legsAndFeet}
                </div>
                <div style={{ color: '#fbbf24', fontSize: '11px', marginTop: '2px' }}>
                  <strong>Camera:</strong> {currentPose.cameraAngle || currentPose.cameraAdvice.angle}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Floating Quick Action Overlays on Right Side */}
        <div style={{
          position: 'absolute',
          top: '80px',
          right: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 25,
        }}>
          {/* AR Ground Viewfinder Toggle */}
          <button
            onClick={() => setIsARModeOpen(!isARModeOpen)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: isARModeOpen ? 'rgba(168, 85, 247, 0.45)' : 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(10px)',
              border: isARModeOpen ? '1px solid #c084fc' : '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isARModeOpen ? '#c084fc' : '#ffffff',
              boxShadow: isARModeOpen ? '0 0 14px rgba(168, 85, 247, 0.5)' : 'none',
            }}
            title={isARModeOpen ? 'Exit AR Mode' : 'Enter AR Spatial Ground View'}
          >
            <Sparkles size={20} />
          </button>

          {/* 3D Pose Studio Modal Toggle */}
          <button
            onClick={() => setIsStudio3DOpen(true)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: isStudio3DOpen ? 'rgba(56, 189, 248, 0.4)' : 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #38bdf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8',
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.35)',
            }}
            title="Open Interactive 3D Avatar Pose Studio"
          >
            <Box size={20} />
          </button>

          {/* Toggle Realistic Reference PiP */}
          <button
            onClick={() => setShowPip(!showPip)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: showPip ? 'rgba(56, 189, 248, 0.4)' : 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: showPip ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title={showPip ? 'Hide Reference Model' : 'Show Reference Model'}
          >
            <ImageIcon size={18} />
          </button>

          {/* Flip camera */}
          <button
            onClick={() => setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'))}
            aria-label="Switch between front and rear camera"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title="Flip Front/Rear Camera"
          >
            <RefreshCw size={18} />
          </button>

          {/* Toggle voice guidance */}
          <button
            onClick={() => {
              if (voiceEnabled) poseMatcher.stopSpeaking();
              setVoiceEnabled(!voiceEnabled);
            }}
            aria-label={voiceEnabled ? 'Mute voice guidance' : 'Enable voice guidance'}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: voiceEnabled ? 'rgba(59, 130, 246, 0.4)' : 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: voiceEnabled ? '1px solid #3b82f6' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title={voiceEnabled ? 'Mute Voice Coach' : 'Enable Voice Coach'}
          >
            {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Toggle grid */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            aria-label="Toggle rule of thirds grid"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: showGrid ? 'rgba(59, 130, 246, 0.4)' : 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: showGrid ? '1px solid #3b82f6' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title="Toggle Rule-of-Thirds Grid"
          >
            <Grid size={18} />
          </button>

          {/* Toggle Ghost Overlay */}
          <button
            onClick={() => setShowGhost(!showGhost)}
            aria-label="Toggle ghost reference outline"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: showGhost ? 'rgba(56, 189, 248, 0.4)' : 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: showGhost ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title="Toggle Ghost Pose Skeleton"
          >
            <Zap size={18} />
          </button>

          {/* Tripod Assistant popover trigger */}
          <button
            onClick={onOpenTripodGuide}
            aria-label="Open tripod and camera placement guide"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
            title="Tripod Placement Guide"
          >
            <Compass size={18} />
          </button>

          {/* Burst Mode Toggle */}
          <button
            onClick={() => setIsBurstMode(!isBurstMode)}
            aria-label="Toggle 3-shot burst capture"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: isBurstMode ? 'rgba(236, 72, 153, 0.45)' : 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(10px)',
              border: isBurstMode ? '1px solid #ec4899' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 800,
              boxShadow: isBurstMode ? '0 0 12px rgba(236, 72, 153, 0.5)' : 'none',
              transition: 'all 0.15s ease',
            }}
            title={isBurstMode ? 'Burst Mode: 3 Takes Active' : 'Enable 3-Shot Burst Capture'}
          >
            {isBurstMode ? '3x' : '1x'}
          </button>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div style={{
        backgroundColor: '#090c13',
        borderTop: '1px solid var(--border-subtle)',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 30,
      }}>
        {/* Active Pose Header with Switcher Drawer Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div
            onClick={() => setIsPoseDrawerOpen(!isPoseDrawerOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
            }}
          >
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: currentPose.accentColor || '#38bdf8',
            }} />
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Target Pose</span>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {currentPose.name}
                {isPoseDrawerOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </div>
            </div>
          </div>

          {/* Timer Selector */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            padding: '3px',
            borderRadius: 'var(--radius-full)',
          }}>
            {[
              { val: 0, label: 'Off' },
              { val: 3, label: '3s' },
              { val: 5, label: '5s' },
              { val: 10, label: '10s' },
            ].map((t) => (
              <button
                key={t.val}
                onClick={() => setTimerSeconds(t.val)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: timerSeconds === t.val ? '#ffffff' : 'var(--text-secondary)',
                  backgroundColor: timerSeconds === t.val ? '#3b82f6' : 'transparent',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Shutter Capture Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}>
          {/* Auto capture indicator ring */}
          {preferences.autoCaptureOnMatch && matchResult?.isMatched && (
            <div
              style={{
                position: 'absolute',
                width: '90px',
                height: '90px',
                borderRadius: '50%',
                border: '3px solid #10b981',
                boxShadow: '0 0 20px #10b981',
                animation: 'pulseGlow 1.5s infinite',
              }}
            />
          )}

          <button
            onClick={handleShutterClick}
            aria-label="Capture photo"
            className={`shutter-btn ${matchResult?.isMatched ? 'matched' : ''}`}
            title="Take Photo"
          >
            <div className="shutter-btn-inner" />
          </button>
        </div>
      </div>

      {/* In-Camera Quick Pose Drawer Carousel */}
      {isPoseDrawerOpen && (
        <div style={{
          position: 'absolute',
          bottom: '120px',
          left: '12px',
          right: '12px',
          backgroundColor: 'rgba(15, 20, 34, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '14px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
          zIndex: 35,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>Switch Target Pose</span>
            <button
              onClick={() => setIsPoseDrawerOpen(false)}
              style={{ color: 'var(--text-muted)', fontSize: '12px' }}
            >
              Close
            </button>
          </div>
          <div style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '6px',
          }}>
            {POSE_DATABASE.map((pose) => (
              <div
                key={pose.id}
                onClick={() => {
                  onPoseChange(pose);
                  setIsPoseDrawerOpen(false);
                }}
                style={{
                  minWidth: '120px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  backgroundColor: currentPose.id === pose.id ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: currentPose.id === pose.id ? '1px solid #3b82f6' : '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ height: '70px', overflow: 'hidden' }}>
                  <img
                    src={pose.referenceImage}
                    alt={pose.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '6px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {pose.name}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                    {pose.shotType || pose.difficulty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Burst Mode Frame Selection Modal */}
      {isBurstSelecting && burstFrames.length > 0 && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: '#0f1423',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-lg)',
              width: '100%',
              maxWidth: '580px',
              padding: '20px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  📸 3-Shot Burst Captured
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                  Tap your favorite take to review with AI Critic:
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsBurstSelecting(false);
                  setBurstFrames([]);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
                aria-label="Close burst selection"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {burstFrames.map((frame, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setIsBurstSelecting(false);
                    setBurstFrames([]);
                    onPhotoCaptured(frame.dataUrl, frame.matchResult, frame.thumbnailUrl);
                  }}
                  style={{
                    cursor: 'pointer',
                    border: '2px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    backgroundColor: '#05070b',
                    transition: 'all 0.15s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#ec4899';
                    e.currentTarget.style.transform = 'scale(1.03)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '6px',
                      left: '6px',
                      backgroundColor: 'rgba(0, 0, 0, 0.75)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#ffffff',
                      zIndex: 2,
                    }}
                  >
                    Take #{idx + 1}
                  </div>
                  <img
                    src={frame.dataUrl}
                    alt={`Burst Take ${idx + 1}`}
                    style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      padding: '8px 4px',
                      textAlign: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: frame.matchResult.overallScore >= 80 ? '#10b981' : '#38bdf8',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    }}
                  >
                    Score: {frame.matchResult.overallScore}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interactive 3D Avatar Pose Studio Modal */}
      <Pose3DStudioModal
        isOpen={isStudio3DOpen}
        onClose={() => setIsStudio3DOpen(false)}
        currentPose={currentPose}
        onApplyPoseToCamera={(p) => onPoseChange(p)}
        liveMatchResult={matchResult}
        liveLandmarks={latestLandmarksRef.current}
      />

      {/* AR Ground Viewfinder Overlay */}
      {isARModeOpen && (
        <ARViewfinderOverlay
          pose={resolve3DPose(currentPose)}
          feedback={mapMatchResultToRigFeedback(matchResult)}
          liveLandmarks={latestLandmarksRef.current}
          isMirrorMode={pipDisplayMode === 'mirror-live'}
          onClose={() => setIsARModeOpen(false)}
        />
      )}
    </div>
  );
};
