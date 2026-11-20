# PoseMate AI 📸✨

> **AI-Powered 3D Photography Pose Coach & Interactive Camera Assistant**  
> *Transform your photos with real-time 3D pose guidance, live camera coaching, and context-aware photography recommendations.*

[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20Avatar-black?logo=three.js&logoColor=white)](https://threejs.org/)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-Pose%20Landmarker-0097A7?logo=google&logoColor=white)](https://ai.google.dev/edge/mediapipe)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline%20Ready-5A0FC8?logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![Vitest](https://img.shields.io/badge/Tests-32%20Passed-4E9A06?logo=vitest&logoColor=white)](https://vitest.dev/)

---

## 🌟 Overview

**PoseMate AI** is a mobile-first photography assistant designed to help everyday people, content creators, and photographers effortlessly achieve natural, confident, and aesthetically pleasing poses in any environment.

> ⚠️ **Photography-First Focus:**  
> PoseMate AI is strictly designed for **photography pose aesthetics, natural composition, and creative direction**. It is **NOT** a medical diagnostic or fitness posture-correction tool. Its goal is to make people look relaxed, expressive, and authentic in their photos.

---

## 🚀 Key Features

### 🕺 1. Dynamic 3D Human Avatar & Rigging
- **Procedural 19-Joint Skeletal Rig:** Built directly with Three.js (no bulky GLTF/GLB downloads required; instant load time). Includes head, neck, torso, shoulders, elbows, wrists, hips, knees, and ankles with smooth organic joint blend sleeves.
- **Realistic Human Proportions:** Neutral human anatomical proportions with 3 distinct silhouette profiles:
  - *Neutral Figure*
  - *Feminine Silhouette*
  - *Masculine Silhouette*
- **4 Visual Stylistic Themes:**
  - ⚡ **Cyber Neon** (Dark matte body with luminous cyan-blue joints)
  - 🏛️ **Studio Porcelain** (Refined architectural ivory with champagne brass accents)
  - 🌐 **Hologram Wireframe** (Futuristic holographic wireframe with translucent core)
  - 🕶️ **Noir Silhouette** (High-contrast obsidian silhouette for clean angle reading)
- **Fluid Pose Interpolation:** Quaternionic Slerp smoothing ensures seamless, organic transitions between poses without snapping.

### 📚 2. Calibrated Photography Pose Library
Curated library of 10 classic photography poses complete with exact 3D joint rotations, photography tips, framing advice, and ideal environments:
1. **Natural Standing Pose** – Relaxed weight shift with soft hands.
2. **Casual Walking Pose** – Dynamic in-motion snapshot with natural stride.
3. **One Hand on Hip Pose** – Sharp silhouette definition and elbow angling.
4. **Hands in Pockets Pose** – Casual, effortlessly cool posture.
5. **Looking Over Shoulder Pose** – Dramatic, captivating editorial angle.
6. **Leaning Against Wall Pose** – Relaxed urban casual pose.
7. **Sitting Casually Pose** – Relaxed cafe/bench composition with crossed ankles.
8. **Arms Crossed Pose** – Confident, friendly lifestyle posture.
9. **Looking Away Pose** – Candid, reflective outdoor perspective.
10. **Relaxed Outdoor Pose** – Open torso with expansive landscape framing.

### 🎯 3. Real-Time MediaPipe Pose Matching & Feedback
- **On-Device Computer Vision:** MediaPipe Pose Landmarker (WASM) detects 33 body landmarks via your device's camera at 60 FPS.
- **Smart Joint Feedback:** Compares user body angles with the target pose and dynamically colors the 3D avatar's joints:
  - 🟢 **Green:** Excellent alignment (< 15° variance).
  - 🟡 **Amber:** Minor adjustment needed (15° - 35° variance).
  - 🔴 **Red:** Major adjustment required (> 35° variance).
- **Hysteresis Smoothing:** Eliminates jitter and flickering so visual feedback is steady and intuitive.

### 🪞 4. Live Motion Mirroring
- Switch to **"Mirror My Motion"** mode in the camera viewfinder: the 3D avatar follows your real-time movements through inverse kinematics (IK), turning the avatar into your digital twin to test angles before shooting.

### 📐 5. AR Ground Viewfinder Overlay
- Projects the 3D avatar directly onto your camera's live video stream.
- **Touch-and-Drag Placement:** Position the pose guide anywhere on the floor.
- **Distance & Scale Slider:** Adjust virtual distance (1.2m – 4.5m) to frame headshots, 3/4 portraits, or full-body shots.
- **Lock Button:** Lock placement to prevent accidental touches while shooting.

### 🎨 6. Custom 3D Pose Editor
- Interactive studio to fine-tune 10 individual body joints (arms, elbows, hips, knees, head tilt).
- Live 3D avatar preview updates in real time.
- Save custom poses directly to persistent local storage and use them in the live camera coach.

### 🌍 7. Surroundings-Aware Recommendations
Matches poses to 6 distinct environments with single-tap 3D demonstration:
- 🏖️ **Beach:** Relaxed walking, looking out to sea, barefoot candid.
- 🌳 **Garden / Park:** Natural standing, side profile, soft floral interaction.
- 🏢 **Building / Architecture:** Leaning against walls, structural geometry angles.
- ⛰️ **Mountain / Scenic:** Looking toward the horizon, panoramic silhouette.
- 🏙️ **Street / Urban:** Mid-stride sidewalk walking, casual storefront lean.
- 🌅 **Balcony / Rooftop:** Leaning on railing, scenic over-the-shoulder view.

### 📸 8. Smart Auto-Capture & Photo Gallery
- **Hands-Free Auto-Capture:** Triggers camera countdown when pose match threshold is held for 2 seconds.
- **Encrypted Local Vault:** Captured photos stored safely on-device in IndexedDB.
- **Composition Analysis:** Evaluates exposure, contrast, and framing balance client-side.

---

## 🔒 Privacy & On-Device Security

- 🛡️ **100% On-Device by Default:** MediaPipe pose tracking runs locally via WebAssembly. Camera video streams are processed in memory and **never uploaded to external servers**.
- 📴 **Offline First:** Bundled with self-hosted MediaPipe WASM models and PWA caching.
- 💾 **Local Data Storage:** All photos, user preferences, and custom poses stay within `IndexedDB` and `localStorage`.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | React 19 + TypeScript | High-performance reactive UI with strict type safety |
| **3D Engine** | Three.js | Procedural geometry, skeletal hierarchy, lighting & OrbitControls |
| **Vision & AI** | MediaPipe Tasks Vision | On-device 33-point body landmark detection via WASM |
| **Build & Tooling** | Vite 8 + basic-ssl | Lightning-fast HMR and local HTTPS development |
| **Persistence** | IndexedDB + LocalStorage | Offline photo storage and custom pose presets |
| **Testing** | Vitest | Rigorous unit testing for kinematics, math, and storage |
| **PWA** | vite-plugin-pwa | Progressive Web App installable on iOS and Android |

### Project Directory Structure

```
posemate-ai/
├── public/
│   ├── mediapipe/models/        # Self-hosted Pose Landmarker Lite task
│   └── mediapipe/wasm/          # WebAssembly vision runtime
├── src/
│   ├── components/
│   │   ├── HumanAvatar3D.tsx    # Interactive Three.js 3D avatar canvas
│   │   ├── CameraController.tsx # Camera angle presets (Front, 3/4, Profile, High)
│   │   ├── PoseController.tsx   # Photography pose selector and carousel
│   │   ├── PoseFeedback.tsx     # Real-time joint match cards & advice
│   │   ├── Pose3DStudioView.tsx # Fullscreen 3D Pose Studio & customization
│   │   ├── Pose3DEditor.tsx     # Custom joint adjustment sliders & preset creator
│   │   ├── ARViewfinderOverlay.tsx # Ground AR projection overlay
│   │   ├── LiveCameraCoach.tsx  # Live camera viewfinder with 3D PiP & auto-capture
│   │   ├── EnvironmentPoseSuggestions.tsx # Contextual surroundings matcher
│   │   └── ...
│   ├── data/
│   │   ├── photographyPoses3D.ts # 10 calibrated 3D photography poses
│   │   └── poses.ts             # 48 categorized photography poses
│   ├── services/
│   │   ├── AvatarRig.ts         # Three.js 19-joint skeletal rig & theme engine
│   │   ├── poseMotionTracker.ts # Real-time MediaPipe-to-3D IK translator
│   │   ├── poseFeedbackMapper.ts # Landmark distance to joint match color mapper
│   │   ├── pose3DResolver.ts    # Pose catalog to 3D model resolver
│   │   ├── poseMatcher.ts       # Angle geometry & scoring engine
│   │   └── storage.ts           # IndexedDB photo vault & local pose storage
│   ├── types/
│   │   ├── avatar3D.ts          # 3D avatar, rig, themes & joints definitions
│   │   └── index.ts             # Application-wide types
│   ├── App.tsx                  # Root application with responsive tabs
│   └── main.tsx                 # Entry point
└── tests/                       # 32 Vitest suites (math, rig, feedback, storage)
```

---

## ⚡ Getting Started

### Prerequisites
- [Node.js 18+](https://nodejs.org/)
- Modern web browser (Chrome, Safari, Edge, or Firefox) with webcam access

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/posemate-ai.git
   cd posemate-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The application runs over **HTTPS** (using `@vitejs/plugin-basic-ssl`) so mobile devices on the same local network can access the camera.

---

## 📱 Testing on Mobile Phones (Android & iOS)

Modern mobile browsers strictly require HTTPS to allow camera access (`navigator.mediaDevices.getUserMedia`). PoseMate AI comes pre-configured with local HTTPS.

1. Ensure your computer and phone are connected to the **same Wi-Fi network**.
2. Run `npm run dev`. Note the **Network URL** displayed in the terminal:
   ```text
   ➜  Local:   https://localhost:5173/
   ➜  Network: https://192.168.1.100:5173/
   ```
3. Open the **Network URL** on your mobile browser (e.g., Chrome on Android or Safari on iOS).
4. Tap **Advanced** ➔ **Proceed to site (unsafe)** to bypass the local self-signed SSL warning.
5. Grant camera permission when prompted.
6. Explore the **3D Avatar Studio**, test the **AR Viewfinder**, and align yourself with the live camera coach!

---

## 🧪 Testing & Verification

Run the comprehensive automated test suite (32 tests across 5 test suites):

```bash
# Run unit & integration tests
npm test

# Build production bundle & check types
npm run build

# Preview production build locally
npm run preview
```

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).

---

<p align="center">
  Crafted with ❤️ for photographers, creators, and visual storytellers everywhere.
</p>
