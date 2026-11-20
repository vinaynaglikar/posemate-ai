import { FilesetResolver, PoseLandmarker, PoseLandmarkerResult } from '@mediapipe/tasks-vision';
import { LandmarkPoint } from '../types';

export type DetectorStatus = 'idle' | 'loading' | 'ready' | 'failed';

export class PoseDetectorService {
  private poseLandmarker: PoseLandmarker | null = null;
  private status: DetectorStatus = 'idle';
  private initError: string | null = null;
  private currentDelegate: 'GPU' | 'CPU' | null = null;
  private isDevSimulatorEnabled: boolean = false;

  /**
   * Initialize MediaPipe PoseLandmarker with GPU delegate first,
   * falling back to CPU delegate if GPU initialization fails.
   */
  public async initialize(): Promise<boolean> {
    if (this.poseLandmarker && this.status === 'ready') return true;
    if (this.status === 'loading') return false;

    this.status = 'loading';
    this.initError = null;

    try {
      const wasmPath =
        (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_MEDIAPIPE_WASM_PATH ||
        '/mediapipe/wasm';

      const modelUrl =
        (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_POSE_MODEL_URL ||
        '/mediapipe/models/pose_landmarker_lite.task';

      const env = (import.meta as unknown as { env?: Record<string, string> }).env;
      const allowCdnFallback = env?.VITE_ALLOW_CDN_FALLBACK === 'true';

      let vision;
      try {
        vision = await FilesetResolver.forVisionTasks(wasmPath);
      } catch (localWasmErr) {
        if (!allowCdnFallback) {
          throw new Error(
            'Could not load the on-device pose engine (MediaPipe WASM). Check that /mediapipe/wasm is being served.',
            { cause: localWasmErr }
          );
        }
        // Opt-in only: makes a network request to a third-party CDN.
        console.warn('Local WASM resolver failed, falling back to CDN (opt-in):', localWasmErr);
        vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.1.1/wasm'
        );
      }

      // 1. Try GPU delegate
      try {
        this.poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: modelUrl,
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numPoses: 2,
          minPoseDetectionConfidence: 0.5,
          minPosePresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
          outputSegmentationMasks: false,
        });
        this.currentDelegate = 'GPU';
      } catch (gpuErr) {
        console.warn('PoseLandmarker GPU delegate failed, falling back to CPU:', gpuErr);
        // 2. Fall back to CPU delegate
        this.poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: modelUrl,
            delegate: 'CPU',
          },
          runningMode: 'VIDEO',
          numPoses: 2,
          minPoseDetectionConfidence: 0.5,
          minPosePresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
          outputSegmentationMasks: false,
        });
        this.currentDelegate = 'CPU';
      }

      this.status = 'ready';
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to initialize MediaPipe Pose Landmarker';
      console.error('PoseLandmarker initialization failed (both GPU and CPU):', err);
      this.initError = msg;
      this.status = 'failed';
      return false;
    }
  }

  /**
   * Detect landmarks for a live video frame.
   * Returns null if no person is detected or if tracker is unavailable.
   */
  public detectForVideo(
    videoElement: HTMLVideoElement,
    timestampMs: number
  ): LandmarkPoint[] | null {
    if (!videoElement || videoElement.readyState < 2) {
      return null;
    }

    if (this.poseLandmarker && this.status === 'ready') {
      try {
        const result: PoseLandmarkerResult = this.poseLandmarker.detectForVideo(
          videoElement,
          timestampMs
        );

        if (result.landmarks && result.landmarks.length > 0) {
          // If multiple people detected, pick the most central / largest subject
          const chosenPose = this.selectPrimaryPose(result.landmarks);
          return chosenPose.map((lm) => ({
            x: lm.x,
            y: lm.y,
            z: lm.z,
            visibility: lm.visibility ?? 1.0,
          }));
        }

        // Real MediaPipe detection found NO person in frame
        return null;
      } catch (err) {
        console.warn('Frame detection error in MediaPipe:', err);
        return null;
      }
    }

    // Only if developer mode simulation is explicitly enabled
    if (this.isDevSimulatorEnabled) {
      return this.generateDevSimulatedLandmarks(timestampMs);
    }

    return null;
  }

  /**
   * When multiple people are detected, select the one that is largest and most centered
   */
  private selectPrimaryPose(
    allPoses: Array<Array<{ x: number; y: number; z?: number; visibility?: number }>>
  ): Array<{ x: number; y: number; z?: number; visibility?: number }> {
    if (allPoses.length === 1) return allPoses[0];

    let bestScore = -Infinity;
    let bestIndex = 0;

    allPoses.forEach((pose, idx) => {
      let minX = 1;
      let maxX = 0;
      let minY = 1;
      let maxY = 0;

      pose.forEach((lm) => {
        if (lm.x < minX) minX = lm.x;
        if (lm.x > maxX) maxX = lm.x;
        if (lm.y < minY) minY = lm.y;
        if (lm.y > maxY) maxY = lm.y;
      });

      const width = Math.max(0, maxX - minX);
      const height = Math.max(0, maxY - minY);
      const area = width * height;
      const centerX = (minX + maxX) / 2;
      const distFromCenter = Math.abs(centerX - 0.5);

      // Score prioritizes larger size and proximity to frame center
      const score = area - distFromCenter * 0.25;
      if (score > bestScore) {
        bestScore = score;
        bestIndex = idx;
      }
    });

    return allPoses[bestIndex];
  }

  /**
   * Explicit dev-only simulator, disabled by default in production.
   */
  public setDevSimulator(enabled: boolean): void {
    this.isDevSimulatorEnabled = enabled;
  }

  public getDevSimulator(): boolean {
    return this.isDevSimulatorEnabled;
  }

  private generateDevSimulatedLandmarks(timestampMs: number): LandmarkPoint[] {
    const t = timestampMs / 1000;
    const swayX = Math.sin(t * 1.2) * 0.015;
    const swayY = Math.cos(t * 0.8) * 0.008;

    const base: { [key: number]: [number, number] } = {
      0: [0.50 + swayX, 0.20 + swayY],
      11: [0.58 + swayX, 0.32 + swayY], // Left shoulder on image right
      12: [0.42 + swayX, 0.32 + swayY], // Right shoulder on image left
      13: [0.63 + swayX, 0.44 + swayY],
      14: [0.38 + swayX, 0.46 + swayY],
      15: [0.58 + swayX, 0.52 + swayY],
      16: [0.36 + swayX, 0.58 + swayY],
      23: [0.55 + swayX, 0.55 + swayY],
      24: [0.45 + swayX, 0.55 + swayY],
      25: [0.57 + swayX, 0.71 + swayY],
      26: [0.44 + swayX, 0.72 + swayY],
      27: [0.58 + swayX, 0.89 + swayY],
      28: [0.43 + swayX, 0.90 + swayY],
    };

    const landmarks: LandmarkPoint[] = [];
    for (let i = 0; i < 33; i++) {
      if (base[i]) {
        landmarks.push({
          x: Math.max(0.05, Math.min(0.95, base[i][0])),
          y: Math.max(0.05, Math.min(0.95, base[i][1])),
          z: 0,
          visibility: 0.95,
        });
      } else {
        landmarks.push({
          x: 0.5,
          y: 0.5,
          z: 0,
          visibility: 0.2,
        });
      }
    }
    return landmarks;
  }

  public getStatus(): {
    status: DetectorStatus;
    delegate: 'GPU' | 'CPU' | null;
    error: string | null;
  } {
    return {
      status: this.status,
      delegate: this.currentDelegate,
      error: this.initError,
    };
  }

  public destroy(): void {
    if (this.poseLandmarker) {
      try {
        this.poseLandmarker.close();
      } catch (e) {
        console.warn('Error closing PoseLandmarker:', e);
      }
      this.poseLandmarker = null;
    }
    this.status = 'idle';
    this.currentDelegate = null;
  }
}

export const poseDetector = new PoseDetectorService();
