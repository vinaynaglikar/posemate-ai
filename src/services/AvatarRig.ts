import * as THREE from 'three';
import { AvatarTheme, BodySilhouette, FeedbackStatus, JointFeedbackMap, JointRotationAngles, JointZone } from '../types/avatar3D';

export interface RigNode {
  group: THREE.Group;
  currentRot: THREE.Euler;
  targetRot: THREE.Euler;
  currentPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  defaultPos: THREE.Vector3;
}

export class AvatarRig {
  public rootGroup: THREE.Group;
  public nodes: Map<string, RigNode> = new Map();
  public zoneMaterials: Map<JointZone, THREE.MeshStandardMaterial> = new Map();
  public currentTheme: AvatarTheme = 'cyber-neon';
  public currentSilhouette: BodySilhouette = 'neutral';
  public currentFeedback: JointFeedbackMap = {
    head: 'idle',
    torso: 'idle',
    leftShoulder: 'idle',
    rightShoulder: 'idle',
    leftArm: 'idle',
    rightArm: 'idle',
    leftLeg: 'idle',
    rightLeg: 'idle',
  };

  private themeConfigs: Record<
    AvatarTheme,
    {
      color: THREE.Color;
      roughness: number;
      metalness: number;
      emissive: THREE.Color;
      emissiveIntensity: number;
      jointCapsColor: number;
      jointCapsEmissive: number;
      visorColor: number;
      wireframe: boolean;
      transparent: boolean;
      opacity: number;
    }
  > = {
    'cyber-neon': {
      color: new THREE.Color(0x1e293b),
      roughness: 0.32,
      metalness: 0.18,
      emissive: new THREE.Color(0x0284c7),
      emissiveIntensity: 0.22,
      jointCapsColor: 0x0f172a,
      jointCapsEmissive: 0x38bdf8,
      visorColor: 0x00f0ff,
      wireframe: false,
      transparent: false,
      opacity: 1.0,
    },
    'studio-porcelain': {
      color: new THREE.Color(0xf1f5f9),
      roughness: 0.22,
      metalness: 0.05,
      emissive: new THREE.Color(0xfef08a),
      emissiveIntensity: 0.12,
      jointCapsColor: 0xe2e8f0,
      jointCapsEmissive: 0xf59e0b,
      visorColor: 0xfbbf24,
      wireframe: false,
      transparent: false,
      opacity: 1.0,
    },
    hologram: {
      color: new THREE.Color(0x0891b2),
      roughness: 0.1,
      metalness: 0.4,
      emissive: new THREE.Color(0x06b6d4),
      emissiveIntensity: 0.75,
      jointCapsColor: 0x0e7490,
      jointCapsEmissive: 0x22d3ee,
      visorColor: 0x67e8f9,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    },
    'noir-silhouette': {
      color: new THREE.Color(0x020617),
      roughness: 0.85,
      metalness: 0.0,
      emissive: new THREE.Color(0x64748b),
      emissiveIntensity: 0.08,
      jointCapsColor: 0x020617,
      jointCapsEmissive: 0x94a3b8,
      visorColor: 0x38bdf8,
      wireframe: false,
      transparent: false,
      opacity: 1.0,
    },
  };

  private jointCapsMaterial: THREE.MeshStandardMaterial;
  private visorMaterial: THREE.MeshStandardMaterial;

  constructor(theme: AvatarTheme = 'cyber-neon', silhouette: BodySilhouette = 'neutral') {
    this.currentTheme = theme;
    this.currentSilhouette = silhouette;
    this.rootGroup = new THREE.Group();
    this.rootGroup.name = 'HumanAvatarRoot';

    const cfg = this.themeConfigs[this.currentTheme];

    // Shared accent joint ring material
    this.jointCapsMaterial = new THREE.MeshStandardMaterial({
      color: cfg.jointCapsColor,
      roughness: 0.2,
      metalness: 0.8,
      emissive: cfg.jointCapsEmissive,
      emissiveIntensity: 0.35,
    });

    // Visor material
    this.visorMaterial = new THREE.MeshStandardMaterial({
      color: cfg.visorColor,
      emissive: cfg.visorColor,
      emissiveIntensity: 0.85,
      roughness: 0.1,
    });

    this.initMaterials();
    this.buildSkeletalHierarchy();
    this.applySilhouette(this.currentSilhouette);
  }

  private initMaterials() {
    const zones: JointZone[] = [
      'head',
      'torso',
      'leftShoulder',
      'rightShoulder',
      'leftArm',
      'rightArm',
      'leftLeg',
      'rightLeg',
    ];

    const cfg = this.themeConfigs[this.currentTheme];

    zones.forEach((zone) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color.clone(),
        roughness: cfg.roughness,
        metalness: cfg.metalness,
        emissive: cfg.emissive.clone(),
        emissiveIntensity: cfg.emissiveIntensity,
        wireframe: cfg.wireframe,
        transparent: cfg.transparent,
        opacity: cfg.opacity,
      });
      this.zoneMaterials.set(zone, mat);
    });
  }

  private createNode(name: string, defaultPos: [number, number, number], parent?: THREE.Group): THREE.Group {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(...defaultPos);

    if (parent) {
      parent.add(group);
    } else {
      this.rootGroup.add(group);
    }

    const node: RigNode = {
      group,
      currentRot: new THREE.Euler(0, 0, 0, 'XYZ'),
      targetRot: new THREE.Euler(0, 0, 0, 'XYZ'),
      currentPos: new THREE.Vector3(...defaultPos),
      targetPos: new THREE.Vector3(...defaultPos),
      defaultPos: new THREE.Vector3(...defaultPos),
    };

    this.nodes.set(name, node);
    return group;
  }

  /**
   * Constructs an organic, stylized human mannequin with realistic proportions
   * and smooth spherical/cylindrical transitions between all connected limbs.
   */
  private buildSkeletalHierarchy() {
    // 1. Pelvis / Hips (Root pivot at height ~ 0.95m)
    const pelvisGrp = this.createNode('pelvis', [0, 0.95, 0]);
    this.attachPelvisMesh(pelvisGrp);

    // 2. Spine Lower (Waist)
    const spineLowerGrp = this.createNode('spineLower', [0, 0.12, 0], pelvisGrp);
    this.attachSpineLowerMesh(spineLowerGrp);

    // 3. Spine Upper (Chest / Ribcage)
    const spineUpperGrp = this.createNode('spineUpper', [0, 0.18, 0], spineLowerGrp);
    this.attachChestMesh(spineUpperGrp);

    // 4. Neck
    const neckGrp = this.createNode('neck', [0, 0.26, 0.02], spineUpperGrp);
    this.attachNeckMesh(neckGrp);

    // 5. Head
    const headGrp = this.createNode('head', [0, 0.1, 0.02], neckGrp);
    this.attachHeadMesh(headGrp);

    // 6. Left Arm Chain
    const leftClavicleGrp = this.createNode('leftClavicle', [0.08, 0.22, 0], spineUpperGrp);
    this.attachClavicleMesh(leftClavicleGrp, 'left');

    const leftUpperArmGrp = this.createNode('leftUpperArm', [0.12, -0.02, 0], leftClavicleGrp);
    this.attachUpperArmMesh(leftUpperArmGrp, 'left');

    const leftForearmGrp = this.createNode('leftForearm', [0, -0.27, 0], leftUpperArmGrp);
    this.attachForearmMesh(leftForearmGrp, 'left');

    const leftHandGrp = this.createNode('leftHand', [0, -0.24, 0], leftForearmGrp);
    this.attachHandMesh(leftHandGrp, 'left');

    // 7. Right Arm Chain
    const rightClavicleGrp = this.createNode('rightClavicle', [-0.08, 0.22, 0], spineUpperGrp);
    this.attachClavicleMesh(rightClavicleGrp, 'right');

    const rightUpperArmGrp = this.createNode('rightUpperArm', [-0.12, -0.02, 0], rightClavicleGrp);
    this.attachUpperArmMesh(rightUpperArmGrp, 'right');

    const rightForearmGrp = this.createNode('rightForearm', [0, -0.27, 0], rightUpperArmGrp);
    this.attachForearmMesh(rightForearmGrp, 'right');

    const rightHandGrp = this.createNode('rightHand', [0, -0.24, 0], rightForearmGrp);
    this.attachHandMesh(rightHandGrp, 'right');

    // 8. Left Leg Chain
    const leftThighGrp = this.createNode('leftThigh', [0.1, -0.05, 0], pelvisGrp);
    this.attachThighMesh(leftThighGrp, 'left');

    const leftCalfGrp = this.createNode('leftCalf', [0, -0.42, 0], leftThighGrp);
    this.attachCalfMesh(leftCalfGrp, 'left');

    const leftFootGrp = this.createNode('leftFoot', [0, -0.4, 0.04], leftCalfGrp);
    this.attachFootMesh(leftFootGrp, 'left');

    // 9. Right Leg Chain
    const rightThighGrp = this.createNode('rightThigh', [-0.1, -0.05, 0], pelvisGrp);
    this.attachThighMesh(rightThighGrp, 'right');

    const rightCalfGrp = this.createNode('rightCalf', [0, -0.42, 0], rightThighGrp);
    this.attachCalfMesh(rightCalfGrp, 'right');

    const rightFootGrp = this.createNode('rightFoot', [0, -0.4, 0.04], rightCalfGrp);
    this.attachFootMesh(rightFootGrp, 'right');
  }

  // --- Anatomical Mesh Builders ---

  private attachPelvisMesh(parent: THREE.Group) {
    const mat = this.zoneMaterials.get('torso')!;
    // Pelvis base body
    const geo = new THREE.CylinderGeometry(0.14, 0.11, 0.16, 20);
    geo.scale(1.1, 1, 0.82);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0.02, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);

    // Hip joint accent caps
    const capGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const lCap = new THREE.Mesh(capGeo, this.jointCapsMaterial);
    lCap.position.set(0.1, -0.05, 0);
    parent.add(lCap);

    const rCap = new THREE.Mesh(capGeo, this.jointCapsMaterial);
    rCap.position.set(-0.1, -0.05, 0);
    parent.add(rCap);
  }

  private attachSpineLowerMesh(parent: THREE.Group) {
    const mat = this.zoneMaterials.get('torso')!;
    // Natural waist curve
    const geo = new THREE.CylinderGeometry(0.13, 0.125, 0.15, 20);
    geo.scale(1.05, 1, 0.78);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0.07, 0.01);
    mesh.castShadow = true;
    parent.add(mesh);
  }

  private attachChestMesh(parent: THREE.Group) {
    const mat = this.zoneMaterials.get('torso')!;
    // Broad, athletic tapered ribcage
    const geo = new THREE.CylinderGeometry(0.175, 0.13, 0.22, 24);
    geo.scale(1.16, 1, 0.85);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0.11, 0.01);
    mesh.castShadow = true;
    parent.add(mesh);

    // Subtle pectoral definition
    const pecGeo = new THREE.SphereGeometry(0.07, 16, 16);
    pecGeo.scale(1.1, 0.7, 0.65);
    const lPec = new THREE.Mesh(pecGeo, mat);
    lPec.position.set(0.075, 0.13, 0.09);
    parent.add(lPec);

    const rPec = new THREE.Mesh(pecGeo, mat);
    rPec.position.set(-0.075, 0.13, 0.09);
    parent.add(rPec);
  }

  private attachNeckMesh(parent: THREE.Group) {
    const mat = this.zoneMaterials.get('head')!;
    const geo = new THREE.CylinderGeometry(0.055, 0.065, 0.11, 16);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0.05, 0);
    mesh.castShadow = true;
    parent.add(mesh);
  }

  private attachHeadMesh(parent: THREE.Group) {
    const mat = this.zoneMaterials.get('head')!;
    // Cranial oval
    const craniumGeo = new THREE.SphereGeometry(0.095, 24, 24);
    craniumGeo.scale(0.92, 1.15, 1.05);
    const craniumMesh = new THREE.Mesh(craniumGeo, mat);
    craniumMesh.position.set(0, 0.1, 0);
    craniumMesh.castShadow = true;
    parent.add(craniumMesh);

    // Sculpted jawline and chin contour
    const jawGeo = new THREE.ConeGeometry(0.065, 0.09, 16);
    jawGeo.scale(0.9, 1, 0.8);
    jawGeo.rotateX(Math.PI);
    const jawMesh = new THREE.Mesh(jawGeo, mat);
    jawMesh.position.set(0, 0.03, 0.03);
    parent.add(jawMesh);

    // Sleek cyber-photographic visor / gaze indicator
    const visorGeo = new THREE.BoxGeometry(0.12, 0.025, 0.06);
    const visor = new THREE.Mesh(visorGeo, this.visorMaterial);
    visor.position.set(0, 0.1, 0.08);
    parent.add(visor);
  }

  private attachClavicleMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftShoulder' : 'rightShoulder';
    const mat = this.zoneMaterials.get(zone)!;

    // Shoulder cap / Deltoid
    const deltoidGeo = new THREE.SphereGeometry(0.065, 16, 16);
    deltoidGeo.scale(1.1, 0.9, 0.9);
    const deltoidMesh = new THREE.Mesh(deltoidGeo, mat);
    deltoidMesh.position.set(side === 'left' ? 0.06 : -0.06, 0, 0);
    deltoidMesh.castShadow = true;
    parent.add(deltoidMesh);
  }

  private attachUpperArmMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftArm' : 'rightArm';
    const mat = this.zoneMaterials.get(zone)!;

    // Biceps / Triceps tapered capsule
    const geo = new THREE.CylinderGeometry(0.052, 0.044, 0.25, 18);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -0.13, 0);
    mesh.castShadow = true;
    parent.add(mesh);

    // Elbow sphere blend
    const elbowGeo = new THREE.SphereGeometry(0.046, 16, 16);
    const elbowMesh = new THREE.Mesh(elbowGeo, this.jointCapsMaterial);
    elbowMesh.position.set(0, -0.26, 0);
    parent.add(elbowMesh);
  }

  private attachForearmMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftArm' : 'rightArm';
    const mat = this.zoneMaterials.get(zone)!;

    // Anatomical forearm contour
    const geo = new THREE.CylinderGeometry(0.045, 0.035, 0.22, 18);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -0.12, 0);
    mesh.castShadow = true;
    parent.add(mesh);

    // Wrist ring
    const wristGeo = new THREE.SphereGeometry(0.036, 14, 14);
    const wristMesh = new THREE.Mesh(wristGeo, this.jointCapsMaterial);
    wristMesh.position.set(0, -0.23, 0);
    parent.add(wristMesh);
  }

  private attachHandMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftArm' : 'rightArm';
    const mat = this.zoneMaterials.get(zone)!;

    // Sculpted relaxed fashion hand
    const palmGeo = new THREE.BoxGeometry(0.05, 0.08, 0.024);
    const palmMesh = new THREE.Mesh(palmGeo, mat);
    palmMesh.position.set(0, -0.04, 0);
    palmMesh.castShadow = true;
    parent.add(palmMesh);

    // Soft curled finger block
    const fingersGeo = new THREE.BoxGeometry(0.046, 0.06, 0.022);
    const fingersMesh = new THREE.Mesh(fingersGeo, mat);
    fingersMesh.position.set(0, -0.09, 0.005);
    parent.add(fingersMesh);

    // Thumb angled naturally
    const thumbGeo = new THREE.CylinderGeometry(0.012, 0.01, 0.04, 8);
    const thumbMesh = new THREE.Mesh(thumbGeo, mat);
    const sign = side === 'left' ? -1 : 1;
    thumbMesh.position.set(sign * 0.028, -0.04, 0.01);
    thumbMesh.rotation.z = sign * 0.45;
    parent.add(thumbMesh);
  }

  private attachThighMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftLeg' : 'rightLeg';
    const mat = this.zoneMaterials.get(zone)!;

    // Thigh with muscular quadricep contour
    const geo = new THREE.CylinderGeometry(0.082, 0.062, 0.38, 20);
    geo.scale(1.05, 1, 1.08);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -0.2, 0.01);
    mesh.castShadow = true;
    parent.add(mesh);

    // Knee cap / Patella joint sphere
    const kneeGeo = new THREE.SphereGeometry(0.062, 16, 16);
    const kneeMesh = new THREE.Mesh(kneeGeo, this.jointCapsMaterial);
    kneeMesh.position.set(0, -0.4, 0.01);
    parent.add(kneeMesh);
  }

  private attachCalfMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftLeg' : 'rightLeg';
    const mat = this.zoneMaterials.get(zone)!;

    // Gastrocnemius contour tapering into ankle
    const geo = new THREE.CylinderGeometry(0.062, 0.042, 0.38, 20);
    geo.scale(1, 1, 1.1);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -0.19, -0.005);
    mesh.castShadow = true;
    parent.add(mesh);

    // Ankle joint cap
    const ankleGeo = new THREE.SphereGeometry(0.044, 14, 14);
    const ankleMesh = new THREE.Mesh(ankleGeo, this.jointCapsMaterial);
    ankleMesh.position.set(0, -0.39, 0);
    parent.add(ankleMesh);
  }

  private attachFootMesh(parent: THREE.Group, side: 'left' | 'right') {
    const zone = side === 'left' ? 'leftLeg' : 'rightLeg';
    const mat = this.zoneMaterials.get(zone)!;

    // Realistic shoe / arched foot form
    const footGeo = new THREE.BoxGeometry(0.075, 0.05, 0.22);
    const footMesh = new THREE.Mesh(footGeo, mat);
    footMesh.position.set(0, -0.02, 0.06);
    footMesh.castShadow = true;
    parent.add(footMesh);

    // Toe wedge
    const toeGeo = new THREE.ConeGeometry(0.04, 0.06, 12);
    toeGeo.rotateX(-Math.PI / 2);
    toeGeo.scale(0.9, 0.6, 1);
    const toeMesh = new THREE.Mesh(toeGeo, mat);
    toeMesh.position.set(0, -0.025, 0.17);
    parent.add(toeMesh);
  }

  /**
   * Switch the 3D Avatar visual rendering theme
   */
  public setTheme(theme: AvatarTheme) {
    this.currentTheme = theme;
    const cfg = this.themeConfigs[theme] || this.themeConfigs['cyber-neon'];

    // Update joint caps & visor materials
    this.jointCapsMaterial.color.setHex(cfg.jointCapsColor);
    this.jointCapsMaterial.emissive.setHex(cfg.jointCapsEmissive);

    this.visorMaterial.color.setHex(cfg.visorColor);
    this.visorMaterial.emissive.setHex(cfg.visorColor);

    // Update zone materials
    this.zoneMaterials.forEach((mat) => {
      mat.color.copy(cfg.color);
      mat.roughness = cfg.roughness;
      mat.metalness = cfg.metalness;
      mat.emissive.copy(cfg.emissive);
      mat.emissiveIntensity = cfg.emissiveIntensity;
      mat.wireframe = cfg.wireframe;
      mat.transparent = cfg.transparent;
      mat.opacity = cfg.opacity;
      mat.needsUpdate = true;
    });

    // Re-apply any active feedback colors on top of the theme
    this.setFeedback(this.currentFeedback);
  }

  /**
   * Set body proportion silhouette (neutral, feminine, masculine)
   */
  public setSilhouette(silhouette: BodySilhouette) {
    this.currentSilhouette = silhouette;
    this.applySilhouette(silhouette);
  }

  public applySilhouette(silhouette: BodySilhouette) {
    const leftClavicle = this.nodes.get('leftClavicle')?.group;
    const rightClavicle = this.nodes.get('rightClavicle')?.group;
    const chest = this.nodes.get('spineUpper')?.group;
    const waist = this.nodes.get('spineLower')?.group;
    const pelvis = this.nodes.get('pelvis')?.group;

    switch (silhouette) {
      case 'feminine':
        leftClavicle?.scale.set(0.92, 1, 0.95);
        rightClavicle?.scale.set(0.92, 1, 0.95);
        chest?.scale.set(0.94, 1, 0.95);
        waist?.scale.set(0.86, 1, 0.88);
        pelvis?.scale.set(1.15, 1, 1.1); // subtle hourglass hip curvature
        break;
      case 'masculine':
        leftClavicle?.scale.set(1.15, 1, 1.08); // broader shoulder span
        rightClavicle?.scale.set(1.15, 1, 1.08);
        chest?.scale.set(1.14, 1, 1.06);
        waist?.scale.set(1.02, 1, 0.98);
        pelvis?.scale.set(0.92, 1, 0.92);
        break;
      case 'neutral':
      default:
        leftClavicle?.scale.set(1, 1, 1);
        rightClavicle?.scale.set(1, 1, 1);
        chest?.scale.set(1, 1, 1);
        waist?.scale.set(1, 1, 1);
        pelvis?.scale.set(1, 1, 1);
        break;
    }
  }

  /**
   * Set target pose angles to animate toward
   */
  public setPose(rotations: JointRotationAngles) {
    for (const [key, val] of Object.entries(rotations)) {
      if (key === 'pelvisPosition') {
        const node = this.nodes.get('pelvis');
        if (node && Array.isArray(val)) {
          node.targetPos.set(node.defaultPos.x + val[0], node.defaultPos.y + val[1], node.defaultPos.z + val[2]);
        }
      } else {
        const node = this.nodes.get(key);
        if (node && Array.isArray(val)) {
          node.targetRot.set(val[0], val[1], val[2], 'XYZ');
        }
      }
    }
  }

  /**
   * Reset all joints to neutral standing position
   */
  public resetToDefault() {
    this.nodes.forEach((node) => {
      node.targetRot.set(0, 0, 0, 'XYZ');
      node.targetPos.copy(node.defaultPos);
    });
  }

  /**
   * Update real-time feedback colors on body segments
   */
  public setFeedback(feedback: Partial<JointFeedbackMap>) {
    this.currentFeedback = {
      ...this.currentFeedback,
      ...feedback,
    };

    const currentThemeCfg = this.themeConfigs[this.currentTheme] || this.themeConfigs['cyber-neon'];

    const colorScheme = {
      matched: { color: 0x064e3b, emissive: 0x10b981, intensity: 0.8 },
      minor: { color: 0x78350f, emissive: 0xf59e0b, intensity: 0.75 },
      mismatched: { color: 0x7f1d1d, emissive: 0xef4444, intensity: 0.85 },
      idle: {
        color: currentThemeCfg.color.getHex(),
        emissive: currentThemeCfg.emissive.getHex(),
        intensity: currentThemeCfg.emissiveIntensity,
      },
    };

    for (const [zone, status] of Object.entries(this.currentFeedback) as [JointZone, FeedbackStatus][]) {
      const mat = this.zoneMaterials.get(zone);
      if (mat) {
        const cfg = colorScheme[status || 'idle'];
        mat.color.setHex(cfg.color);
        mat.emissive.setHex(cfg.emissive);
        mat.emissiveIntensity = cfg.intensity;
      }
    }
  }

  /**
   * Animation tick with smooth damp interpolation and subtle breathing motion
   */
  public update(deltaTime: number, elapsedTime: number) {
    const clampedDt = Math.min(deltaTime, 0.1);
    const dampFactor = 1 - Math.exp(-9 * clampedDt);

    // Subtle natural photography breathing micro-movement
    const breath = Math.sin(elapsedTime * 2.2) * 0.012;
    const chestNode = this.nodes.get('spineUpper');
    if (chestNode) {
      chestNode.group.rotation.x = THREE.MathUtils.lerp(chestNode.currentRot.x, chestNode.targetRot.x + breath, dampFactor);
      chestNode.currentRot.x = chestNode.group.rotation.x;
    }

    this.nodes.forEach((node, name) => {
      // Rotation lerping
      if (name !== 'spineUpper') {
        node.currentRot.x = THREE.MathUtils.lerp(node.currentRot.x, node.targetRot.x, dampFactor);
        node.group.rotation.x = node.currentRot.x;
      }
      node.currentRot.y = THREE.MathUtils.lerp(node.currentRot.y, node.targetRot.y, dampFactor);
      node.currentRot.z = THREE.MathUtils.lerp(node.currentRot.z, node.targetRot.z, dampFactor);
      node.group.rotation.y = node.currentRot.y;
      node.group.rotation.z = node.currentRot.z;

      // Position lerping
      node.currentPos.lerp(node.targetPos, dampFactor);
      node.group.position.copy(node.currentPos);
    });
  }

  public dispose() {
    this.zoneMaterials.forEach((mat) => mat.dispose());
    this.jointCapsMaterial.dispose();
    this.visorMaterial.dispose();
  }
}

