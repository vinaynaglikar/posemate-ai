import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { AvatarRig } from '../services/AvatarRig';
import { AvatarTheme, BodySilhouette, JointFeedbackMap, PhotographyPose3D } from '../types/avatar3D';
import { LandmarkPoint } from '../types';
import { poseMotionTracker } from '../services/poseMotionTracker';
import { X, Lock, Unlock, Move, ZoomIn, RotateCcw, Sparkles } from 'lucide-react';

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
          top: '20px',
          left: '20px',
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
            padding: '5px 12px',
            borderRadius: '20px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            color: '#38bdf8',
            fontSize: '12px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          <Sparkles size={14} color="#38bdf8" />
          <span>AR Spatial Viewfinder</span>
        </div>

        {pose && (
          <div
            style={{
              padding: '5px 10px',
              borderRadius: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            {pose.name}
          </div>
        )}
      </div>

      {/* Close AR Button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 30,
        }}
        title="Exit AR Mode"
      >
        <X size={20} />
      </button>

      {/* Floating Spatial Placement Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: '90px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 16px',
          borderRadius: '30px',
          backgroundColor: 'rgba(15, 23, 42, 0.88)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)',
          zIndex: 30,
        }}
      >
        {/* Lock/Unlock Drag */}
        <button
          onClick={() => setIsLocked(!isLocked)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '16px',
            backgroundColor: isLocked ? 'rgba(239, 68, 68, 0.25)' : 'rgba(16, 185, 129, 0.25)',
            border: isLocked ? '1px solid #ef4444' : '1px solid #10b981',
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
          title={isLocked ? 'Unlock floor dragging' : 'Lock avatar position'}
        >
          {isLocked ? <Lock size={12} /> : <Unlock size={12} />}
          <span>{isLocked ? 'Locked' : 'Unlocked'}</span>
        </button>

        {/* Distance / Scale Slider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ZoomIn size={14} color="#94a3b8" />
          <input
            type="range"
            min="0.55"
            max="1.55"
            step="0.05"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            style={{ width: '80px', accentColor: '#38bdf8', cursor: 'pointer' }}
            title="Adjust avatar distance / scale"
          />
        </div>

        {/* Re-center button */}
        <button
          onClick={() => {
            setPosX(0);
            setPosZ(0);
            setScale(1.0);
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#cbd5e1',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
          title="Re-center avatar on floor"
        >
          <RotateCcw size={12} />
          <span>Center</span>
        </button>
      </div>

      {/* Help hint badge */}
      <div
        style={{
          position: 'absolute',
          bottom: '60px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '11px',
          color: '#cbd5e1',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
          pointerEvents: 'none',
        }}
      >
        {!isLocked && '🖐️ Touch & drag across screen to place avatar on room floor'}
      </div>
    </div>
  );
};

