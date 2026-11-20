import { LandmarkPoint } from '../types';

/**
 * Low-pass filter for a single scalar value (One-Euro filter building block)
 */
class LowPassFilter {
  private y: number | null = null;
  private s: number | null = null;

  public get lastValue(): number | null {
    return this.y;
  }

  public filter(val: number, alpha: number): number {
    if (this.y === null) {
      this.s = val;
      this.y = val;
      return val;
    }
    this.s = alpha * val + (1 - alpha) * (this.s ?? val);
    this.y = this.s;
    return this.y;
  }

  public reset(): void {
    this.y = null;
    this.s = null;
  }
}

/**
 * 1-Euro Filter for 1D signal with speed-adaptive cutoff frequency
 */
class OneEuroFilter1D {
  private minCutoff: number;
  private beta: number;
  private dCutoff: number;
  private xFilter = new LowPassFilter();
  private dxFilter = new LowPassFilter();
  private lastTime: number | null = null;

  constructor(minCutoff: number = 1.0, beta: number = 0.007, dCutoff: number = 1.0) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.dCutoff = dCutoff;
  }

  private alpha(rate: number, cutoff: number): number {
    const tau = 1.0 / (2 * Math.PI * cutoff);
    const te = 1.0 / rate;
    return 1.0 / (1.0 + tau / te);
  }

  public filter(val: number, timestampMs: number): number {
    if (this.lastTime === null) {
      this.lastTime = timestampMs;
      return this.xFilter.filter(val, 1.0);
    }

    const dt = Math.max(1, timestampMs - this.lastTime) / 1000;
    this.lastTime = timestampMs;
    const rate = 1.0 / dt;

    // Estimate derivative
    const prevX = this.xFilter.lastValue ?? val;
    const dx = (val - prevX) * rate;
    const edx = this.dxFilter.filter(dx, this.alpha(rate, this.dCutoff));

    // Adaptive cutoff
    const cutoff = this.minCutoff + this.beta * Math.abs(edx);
    return this.xFilter.filter(val, this.alpha(rate, cutoff));
  }

  public reset(): void {
    this.xFilter.reset();
    this.dxFilter.reset();
    this.lastTime = null;
  }
}

/**
 * LandmarkSmoother applies adaptive filtering to all 33 pose landmarks
 */
export class LandmarkSmoother {
  private filtersX: Map<number, OneEuroFilter1D> = new Map();
  private filtersY: Map<number, OneEuroFilter1D> = new Map();

  public smooth(landmarks: LandmarkPoint[] | null, timestampMs: number): LandmarkPoint[] | null {
    if (!landmarks || landmarks.length === 0) {
      this.reset();
      return null;
    }

    return landmarks.map((lm, idx) => {
      let fx = this.filtersX.get(idx);
      let fy = this.filtersY.get(idx);

      if (!fx) {
        fx = new OneEuroFilter1D(1.2, 0.005, 1.0);
        this.filtersX.set(idx, fx);
      }
      if (!fy) {
        fy = new OneEuroFilter1D(1.2, 0.005, 1.0);
        this.filtersY.set(idx, fy);
      }

      const smoothedX = fx.filter(lm.x, timestampMs);
      const smoothedY = fy.filter(lm.y, timestampMs);

      return {
        ...lm,
        x: Number(smoothedX.toFixed(4)),
        y: Number(smoothedY.toFixed(4)),
      };
    });
  }

  public reset(): void {
    this.filtersX.forEach((f) => f.reset());
    this.filtersY.forEach((f) => f.reset());
  }
}

export const landmarkSmoother = new LandmarkSmoother();
