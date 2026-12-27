import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { AvatarRig } from '../services/AvatarRig';
import { AvatarTheme, BodySilhouette, JointFeedbackMap, PhotographyPose3D } from '../types/avatar3D';
import { LandmarkPoint } from '../types';
import { poseMotionTracker } from '../services/poseMotionTracker';
import { X, Lock, Unlock, Move, ZoomIn, RotateCcw } from 'lucide-react';

export interface ARViewfinderOverlayProps {
  pose?: PhotographyPose3D | null;
  feedback?: Partial<JointFeedbackMap>;
  theme?: AvatarTheme;
  silhouette?: BodySilhouette;
  liveLandmarks?: LandmarkPoint[] | null;
  isMirrorMode?: boolean;
  onClose: () => void;
}

export const ARViewfinderOverlay: React.FC<ARViewfinderOverlayProps> = ({
  pose,
  feedback,
  theme = 'cyber-neon',
  silhouette = 'neutral',
  liveLandmarks,
  isMirrorMode = false,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rigRef = useRef<AvatarRig | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Spatial positioning state
  const [posX, setPosX] = useState<number>(0);
  const [posZ, setPosZ] = useState<number>(0);
  const [scale, setScale] = useState<number>(1.0);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const lastTouchRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update rig position and scale
  useEffect(() => {
    if (rigRef.current) {
      rigRef.current.rootGroup.position.set(posX, 0, posZ);
      rigRef.current.rootGroup.scale.set(scale, scale, scale);
    }
  }, [posX, posZ, scale]);

  // Update theme and silhouette
  useEffect(() => {
    if (rigRef.current) {
      rigRef.current.setTheme(theme);
      rigRef.current.setSilhouette(silhouette);
    }
  }, [theme, silhouette]);

  // Update pose or live motion mirror
  useEffect(() => {
    if (!rigRef.current) return;

    if (isMirrorMode && liveLandmarks && liveLandmarks.length > 0) {
      const mirrored = poseMotionTracker.trackLandmarks(liveLandmarks);
      if (mirrored) {
        rigRef.current.setPose(mirrored);
      }
    } else if (pose?.rotations) {
      rigRef.current.setPose(pose.rotations);
    } else {
      rigRef.current.resetToDefault();
    }
  }, [pose, isMirrorMode, liveLandmarks]);

  // Update feedback colors
  useEffect(() => {
    if (rigRef.current && feedback) {
      rigRef.current.setFeedback(feedback);
    }
  }, [feedback]);

  // Initialize transparent Three.js Scene
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Transparent Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera aligned with perspective
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 50);
    camera.position.set(0, 1.25, 3.2);
    camera.lookAt(0, 0.9, 0);
    cameraRef.current = camera;

    // 3. Renderer with alpha enabled for AR camera passthrough
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // 100% transparent background
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight.position.set(2, 4, 3);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x00f0ff, 3.0);
    rimLight.position.set(0, 2, -3);
    scene.add(rimLight);

    // 5. Subtle Ground Contact Shadow & Placement Disc
    const groundGeo = new THREE.RingGeometry(0.35, 0.75, 32);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const groundRing = new THREE.Mesh(groundGeo, groundMat);
    groundRing.position.y = 0.005;
    scene.add(groundRing);

    // 6. Avatar Rig
    const rig = new AvatarRig(theme, silhouette);
    rigRef.current = rig;
    scene.add(rig.rootGroup);

    if (pose?.rotations) {
      rig.setPose(pose.rotations);
    }
    if (feedback) {
      rig.setFeedback(feedback);
    }

    // 7. Render Loop
    let lastTime = performance.now();
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const elapsed = clock.getElapsedTime();

      // Keep ground ring directly under the avatar root
      groundRing.position.x = rig.rootGroup.position.x;
      groundRing.position.z = rig.rootGroup.position.z;
      groundRing.scale.set(scale, scale, scale);

      rig.update(dt, elapsed);

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // 8. Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0 && cameraRef.current && rendererRef.current) {
          cameraRef.current.aspect = w / h;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      resizeObserver.disconnect();
      rig.dispose();
      renderer.dispose();
    };
  }, []);

  // Spatial Drag Handlers
  const handlePointerDown = (clientX: number, clientY: number) => {
    if (isLocked) return;
    isDraggingRef.current = true;
    lastTouchRef.current = { x: clientX, y: clientY };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isDraggingRef.current || isLocked) return;
    const dx = clientX - lastTouchRef.current.x;
    const dy = clientY - lastTouchRef.current.y;
    lastTouchRef.current = { x: clientX, y: clientY };

    // Move in world coordinates
    setPosX((prev) => Math.max(-2.5, Math.min(2.5, prev + dx * 0.005)));
    setPosZ((prev) => Math.max(-2.0, Math.min(1.5, prev + dy * 0.005)));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        pointerEvents: 'auto',
        userSelect: 'none',
      }}
      onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
      onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onMouseUp={handlePointerUp}
      onTouchStart={(e) => {
        if (e.touches.length === 1) {
          handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches.length === 1) {
          handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={handlePointerUp}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          cursor: isLocked ? 'default' : 'move',
        }}
      />

      {/* Top Bar Badges */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-hud)',
            border: '1px solid var(--accent-border)',
            color: 'var(--accent)',
            fontSize: '12px',
            fontWeight: 500,
          }}
        >
          <Move size={14} strokeWidth={1.5} />
          <span>AR floor placement</span>
        </div>

        {pose && (
          <div
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-hud)',
              border: '1px solid var(--hairline)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            {pose.name}
          </div>
        )}
      </div>

      {/* Close AR Button */}
      <button
        type="button"
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-hud)',
          border: '1px solid var(--hairline-strong)',
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
        }}
        title="Exit AR mode"
        aria-label="Exit AR mode"
      >
        <X size={16} strokeWidth={1.5} />
      </button>

      {/* Floating Spatial Placement Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: '88px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 12px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-hud)',
          border: '1px solid var(--hairline-strong)',
          zIndex: 30,
        }}
      >
        <button
          type="button"
          onClick={() => setIsLocked(!isLocked)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '6px',
            backgroundColor: isLocked ? 'var(--negative-subtle)' : 'var(--positive-subtle)',
            border: isLocked ? '1px solid var(--negative-border)' : '1px solid var(--positive-border)',
            color: 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 500,
          }}
          title={isLocked ? 'Unlock floor dragging' : 'Lock figure position'}
        >
          {isLocked ? <Lock size={14} strokeWidth={1.5} /> : <Unlock size={14} strokeWidth={1.5} />}
          <span>{isLocked ? 'Locked' : 'Unlocked'}</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ZoomIn size={16} strokeWidth={1.5} color="var(--text-muted)" />
          <input
            type="range"
            min="0.55"
            max="1.55"
            step="0.05"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            style={{ width: '80px', accentColor: 'var(--accent)', cursor: 'pointer' }}
            title="Adjust figure distance scale"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setPosX(0);
            setPosZ(0);
            setScale(1.0);
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 10px',
            borderRadius: '6px',
            backgroundColor: 'var(--bg-raised)',
            border: '1px solid var(--hairline)',
            color: 'var(--text-secondary)',
            fontSize: '12px',
            fontWeight: 500,
          }}
          title="Re-center figure"
        >
          <RotateCcw size={14} strokeWidth={1.5} />
          <span>Center</span>
        </button>
      </div>

      {!isLocked && (
        <div
          style={{
            position: 'absolute',
            bottom: '56px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            pointerEvents: 'none',
          }}
        >
          Drag across the frame to position the 3D figure on the floor
        </div>
      )}
    </div>
  );
};

