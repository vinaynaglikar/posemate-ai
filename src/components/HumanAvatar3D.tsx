import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AvatarRig } from '../services/AvatarRig';
import { AvatarDisplayMode, AvatarTheme, BodySilhouette, CameraViewPreset, JointFeedbackMap, PhotographyPose3D } from '../types/avatar3D';
import { LandmarkPoint } from '../types';
import { poseMotionTracker } from '../services/poseMotionTracker';
import { RotateCw, Eye, Sparkles, User, Palette, Layers } from 'lucide-react';

export interface HumanAvatar3DProps {
  pose?: PhotographyPose3D | null;
  feedback?: Partial<JointFeedbackMap>;
  cameraPreset?: CameraViewPreset;
  interactive?: boolean;
  showFloorGrid?: boolean;
  showControlsOverlay?: boolean;
  width?: string | number;
  height?: string | number;
  className?: string;
  theme?: AvatarTheme;
  silhouette?: BodySilhouette;
  displayMode?: AvatarDisplayMode;
  liveLandmarks?: LandmarkPoint[] | null;
  onResetView?: () => void;
  onThemeChange?: (theme: AvatarTheme) => void;
  onSilhouetteChange?: (silhouette: BodySilhouette) => void;
  onDisplayModeChange?: (mode: AvatarDisplayMode) => void;
}

export const HumanAvatar3D: React.FC<HumanAvatar3DProps> = ({
  pose,
  feedback,
  cameraPreset = 'threeQuarterLeft',
  interactive = true,
  showFloorGrid = true,
  showControlsOverlay = true,
  width = '100%',
  height = '100%',
  className = '',
  theme = 'cyber-neon',
  silhouette = 'neutral',
  displayMode = 'target-pose',
  liveLandmarks,
  onThemeChange,
  onSilhouetteChange,
  onDisplayModeChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rigRef = useRef<AvatarRig | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const [activePreset, setActivePreset] = useState<CameraViewPreset>(cameraPreset);
  const [isOrbiting, setIsOrbiting] = useState(false);

  // Target camera state for smooth transition
  const targetCamPos = useRef(new THREE.Vector3(1.6, 1.15, 2.2));
  const targetCamLook = useRef(new THREE.Vector3(0, 0.9, 0));

  // Camera presets coordinates
  const getPresetCoords = useCallback((preset: CameraViewPreset): { pos: [number, number, number]; look: [number, number, number] } => {
    switch (preset) {
      case 'front':
        return { pos: [0, 1.05, 2.7], look: [0, 0.9, 0] };
      case 'threeQuarterLeft':
        return { pos: [1.7, 1.15, 2.1], look: [0, 0.9, 0] };
      case 'threeQuarterRight':
        return { pos: [-1.7, 1.15, 2.1], look: [0, 0.9, 0] };
      case 'sideLeft':
        return { pos: [2.7, 1.0, 0], look: [0, 0.9, 0] };
      case 'sideRight':
        return { pos: [-2.7, 1.0, 0], look: [0, 0.9, 0] };
      case 'back':
        return { pos: [0, 1.05, -2.7], look: [0, 0.9, 0] };
      case 'topDown':
        return { pos: [0, 2.8, 1.6], look: [0, 0.8, 0] };
      default:
        return { pos: [1.7, 1.15, 2.1], look: [0, 0.9, 0] };
    }
  }, []);

  const setCameraView = (preset: CameraViewPreset) => {
    setActivePreset(preset);
    const coords = getPresetCoords(preset);
    targetCamPos.current.set(...coords.pos);
    targetCamLook.current.set(...coords.look);
  };

  const handleResetCamera = () => {
    setCameraView('threeQuarterLeft');
  };

  // Synchronize incoming cameraPreset prop
  useEffect(() => {
    if (cameraPreset) {
      setCameraView(cameraPreset);
    }
  }, [cameraPreset, getPresetCoords]);

  // Synchronize avatar theme
  useEffect(() => {
    if (rigRef.current && theme) {
      rigRef.current.setTheme(theme);
    }
  }, [theme]);

  // Synchronize avatar body silhouette
  useEffect(() => {
    if (rigRef.current && silhouette) {
      rigRef.current.setSilhouette(silhouette);
    }
  }, [silhouette]);

  // Synchronize pose rotations with rig or live mirrored motion
  useEffect(() => {
    if (!rigRef.current) return;

    if (displayMode === 'mirror-live' && liveLandmarks && liveLandmarks.length > 0) {
      const mirroredAngles = poseMotionTracker.trackLandmarks(liveLandmarks);
      if (mirroredAngles) {
        rigRef.current.setPose(mirroredAngles);
      }
    } else {
      if (pose?.rotations) {
        rigRef.current.setPose(pose.rotations);
      } else {
        rigRef.current.resetToDefault();
      }
    }
  }, [pose, displayMode, liveLandmarks]);

  // Synchronize joint feedback with rig
  useEffect(() => {
    if (rigRef.current && feedback) {
      rigRef.current.setFeedback(feedback);
    }
  }, [feedback]);

  // Initialize Three.js scene
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d16);
    scene.fog = new THREE.FogExp2(0x090d16, 0.18);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    const initialCoords = getPresetCoords(activePreset);
    camera.position.set(...initialCoords.pos);
    camera.lookAt(...initialCoords.look);
    cameraRef.current = camera;

    // 3. Renderer with power optimization
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enabled = interactive;
    controls.minDistance = 1.2;
    controls.maxDistance = 4.8;
    controls.maxPolarAngle = Math.PI / 2 + 0.05; // Don't flip under floor
    controls.target.set(0, 0.9, 0);
    controlsRef.current = controls;

    controls.addEventListener('start', () => setIsOrbiting(true));
    controls.addEventListener('end', () => setIsOrbiting(false));

    // 5. Studio Lighting
    // Ambient fill
    const ambientLight = new THREE.AmbientLight(0x1e1b4b, 1.2);
    scene.add(ambientLight);

    // Key Light (Soft studio front 45°)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(2.2, 3.5, 2.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 10;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    // Fill Light (Cool indigo side-light)
    const fillLight = new THREE.DirectionalLight(0x818cf8, 1.4);
    fillLight.position.set(-2.5, 2.0, 1.8);
    scene.add(fillLight);

    // Neon-Blue Rim Light (Cyber edge glow from behind)
    const rimLight = new THREE.DirectionalLight(0x00f0ff, 3.4);
    rimLight.position.set(0, 2.4, -2.8);
    scene.add(rimLight);

    // 6. Turntable Photography Floor Grid
    if (showFloorGrid) {
      // Pedestal base
      const discGeo = new THREE.CylinderGeometry(1.2, 1.25, 0.04, 48);
      const discMat = new THREE.MeshStandardMaterial({
        color: 0x0c1322,
        roughness: 0.6,
        metalness: 0.2,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.y = -0.02;
      disc.receiveShadow = true;
      scene.add(disc);

      // Glowing concentric rings
      const ringGeo = new THREE.RingGeometry(1.16, 1.19, 48);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.001;
      scene.add(ring);

      const innerRingGeo = new THREE.RingGeometry(0.75, 0.765, 36);
      innerRingGeo.rotateX(-Math.PI / 2);
      const innerRingMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      });
      const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
      innerRing.position.y = 0.001;
      scene.add(innerRing);

      // Subtle photography rule-of-thirds grid plane
      const grid = new THREE.GridHelper(2.4, 12, 0x38bdf8, 0x1e293b);
      grid.position.y = 0.002;
      scene.add(grid);

      // Camera direction pointer (Photographer's View Indicator)
      const arrowGeo = new THREE.ConeGeometry(0.06, 0.16, 16);
      arrowGeo.rotateX(Math.PI / 2);
      const arrowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const arrow = new THREE.Mesh(arrowGeo, arrowMat);
      arrow.position.set(0, 0.005, 1.05);
      scene.add(arrow);
    }

    // 7. Human Avatar Rig
    const rig = new AvatarRig(theme, silhouette);
    rigRef.current = rig;
    scene.add(rig.rootGroup);

    if (pose?.rotations) {
      rig.setPose(pose.rotations);
    }
    if (feedback) {
      rig.setFeedback(feedback);
    }

    // 8. Render & Animation Loop
    let lastTime = performance.now();
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);

      const now = performance.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera position interpolation towards active target if not dragging
      if (!isOrbiting && controlsRef.current && cameraRef.current) {
        cameraRef.current.position.lerp(targetCamPos.current, 0.08);
        controlsRef.current.target.lerp(targetCamLook.current, 0.08);
      }

      // Update avatar rig transitions and breathing
      if (rigRef.current) {
        rigRef.current.update(deltaTime, elapsedTime);
      }

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // 9. Resize Observer for dynamic responsiveness
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0 && cameraRef.current && rendererRef.current) {
          cameraRef.current.aspect = newW / newH;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      resizeObserver.disconnect();
      controls.dispose();
      rig.dispose();
      renderer.dispose();
    };
  }, [showFloorGrid, interactive, getPresetCoords, activePreset, pose?.rotations, feedback, isOrbiting]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#090d16',
        borderRadius: 'inherit',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          outline: 'none',
          cursor: interactive ? 'grab' : 'default',
        }}
      />

      {/* 3D Visualizer Header Badges */}
      <div
        style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '6px',
            backgroundColor: displayMode === 'mirror-live' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            border: displayMode === 'mirror-live' ? '1px solid rgba(16, 185, 129, 0.5)' : '1px solid rgba(56, 189, 248, 0.3)',
            color: displayMode === 'mirror-live' ? '#34d399' : '#38bdf8',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {displayMode === 'mirror-live' ? <User size={13} /> : <Sparkles size={13} />}
          <span>{displayMode === 'mirror-live' ? 'Live Motion Mirror' : '3D Human Avatar'}</span>
        </div>

        {displayMode === 'target-pose' && pose && (
          <div
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            {pose.name}
          </div>
        )}

        {/* Quick Mode Toggle if enabled */}
        {onDisplayModeChange && (
          <button
            onClick={() => onDisplayModeChange(displayMode === 'target-pose' ? 'mirror-live' : 'target-pose')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '6px',
              backgroundColor: displayMode === 'mirror-live' ? '#065f46' : 'rgba(2, 132, 199, 0.3)',
              border: displayMode === 'mirror-live' ? '1px solid #10b981' : '1px solid #0284c7',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            title={displayMode === 'target-pose' ? 'Switch to Mirror My Motion' : 'Switch back to Target Pose'}
          >
            <User size={12} />
            <span>{displayMode === 'target-pose' ? 'Mirror Me' : 'Target Pose'}</span>
          </button>
        )}
      </div>

      {/* Interactive Camera Angle Controls Overlay */}
      {showControlsOverlay && interactive && (
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 10px',
            borderRadius: '24px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            zIndex: 10,
            maxWidth: 'calc(100% - 24px)',
            overflowX: 'auto',
          }}
        >
          <button
            onClick={() => setCameraView('front')}
            style={{
              padding: '4px 9px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: activePreset === 'front' ? '#ffffff' : '#94a3b8',
              backgroundColor: activePreset === 'front' ? '#0284c7' : 'transparent',
              transition: 'all 0.2s',
            }}
            title="Front Angle"
          >
            Front
          </button>

          <button
            onClick={() => setCameraView('threeQuarterLeft')}
            style={{
              padding: '4px 9px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: activePreset === 'threeQuarterLeft' ? '#ffffff' : '#94a3b8',
              backgroundColor: activePreset === 'threeQuarterLeft' ? '#0284c7' : 'transparent',
              transition: 'all 0.2s',
            }}
            title="3/4 Angle (Default)"
          >
            3/4 View
          </button>

          <button
            onClick={() => setCameraView('sideLeft')}
            style={{
              padding: '4px 9px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: activePreset === 'sideLeft' ? '#ffffff' : '#94a3b8',
              backgroundColor: activePreset === 'sideLeft' ? '#0284c7' : 'transparent',
              transition: 'all 0.2s',
            }}
            title="Side Profile"
          >
            Profile
          </button>

          <button
            onClick={() => setCameraView('back')}
            style={{
              padding: '4px 9px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: activePreset === 'back' ? '#ffffff' : '#94a3b8',
              backgroundColor: activePreset === 'back' ? '#0284c7' : 'transparent',
              transition: 'all 0.2s',
            }}
            title="Back Angle"
          >
            Back
          </button>

          <button
            onClick={() => setCameraView('topDown')}
            style={{
              padding: '4px 9px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: activePreset === 'topDown' ? '#ffffff' : '#94a3b8',
              backgroundColor: activePreset === 'topDown' ? '#0284c7' : 'transparent',
              transition: 'all 0.2s',
            }}
            title="High Angle Shot"
          >
            High
          </button>

          <div style={{ width: '1px', height: '14px', backgroundColor: 'rgba(255, 255, 255, 0.2)', margin: '0 2px' }} />

          <button
            onClick={handleResetCamera}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '16px',
              fontSize: '11px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              color: '#38bdf8',
              backgroundColor: 'rgba(56, 189, 248, 0.15)',
              transition: 'all 0.2s',
            }}
            title="Reset Camera Angle"
          >
            <RotateCw size={11} />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Orbit Tip helper badge */}
      {interactive && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '3px 8px',
            borderRadius: '4px',
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#94a3b8',
            fontSize: '10px',
            fontWeight: 500,
            pointerEvents: 'none',
          }}
        >
          <Eye size={12} color="#38bdf8" />
          <span>Drag 360° • Pinch to Zoom</span>
        </div>
      )}
    </div>
  );
};

