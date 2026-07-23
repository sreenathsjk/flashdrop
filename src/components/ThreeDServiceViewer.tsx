import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { 
  RotateCw, ZoomIn, ZoomOut, Eye, Sun, Sparkles, RefreshCw, Layers
} from 'lucide-react';

interface ThreeDServiceViewerProps {
  selectedType: 'drone' | 'reels' | 'camera' | 'printer' | 'ai-lens' | 'corporate-light' | 'wedding-ring' | 'events-stage';
  title?: string;
  subtitle?: string;
  className?: string;
  autoRotateDefault?: boolean;
}

export const ThreeDServiceViewer: React.FC<ThreeDServiceViewerProps> = ({
  selectedType,
  title = 'Interactive 3D Asset Studio',
  subtitle = 'Drag to rotate • Scroll to zoom • Toggle view modes',
  className = '',
  autoRotateDefault = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(autoRotateDefault);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // References to keep ThreeJS instances across renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const animFrameId = useRef<number | null>(null);

  // Animated sub-parts refs
  const animatedPartsRef = useRef<{
    propellers?: THREE.Mesh[];
    filmReel?: THREE.Group;
    aiCore?: THREE.Group;
    aiRings?: THREE.Mesh[];
    particles?: THREE.Points;
    stageBeams?: THREE.Group;
    printerPhoto?: THREE.Mesh;
    lightBeams?: THREE.Mesh[];
  }>({});

  // Pointer drag state
  const isDragging = useRef<boolean>(false);
  const previousMousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const rotationVelocity = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Initial setup of Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 450;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x08090d, 0.08);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 6.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const mainSpot = new THREE.SpotLight(0xfacc15, 8);
    mainSpot.position.set(5, 8, 5);
    mainSpot.angle = Math.PI / 4;
    mainSpot.penumbra = 0.8;
    mainSpot.castShadow = true;
    scene.add(mainSpot);

    const rimLight = new THREE.DirectionalLight(0xf97316, 4);
    rimLight.position.set(-5, -2, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xec4899, 3, 10);
    fillLight.position.set(0, 4, -2);
    scene.add(fillLight);

    // Grid Floor / Base Pedestal
    const gridHelper = new THREE.GridHelper(10, 20, 0xfacc15, 0x1f2937);
    gridHelper.position.y = -1.5;
    if (gridHelper.material instanceof THREE.Material) {
      gridHelper.material.opacity = 0.25;
      gridHelper.material.transparent = true;
    }
    scene.add(gridHelper);

    // Pedestal Ring
    const ringGeo = new THREE.RingGeometry(1.8, 2.0, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -1.49;
    scene.add(ringMesh);

    // Root Group for 3D Asset
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animFrameId.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Inertia & Auto Rotation
      if (modelGroupRef.current) {
        if (!isDragging.current && autoRotate) {
          modelGroupRef.current.rotation.y += 0.008;
        } else if (!isDragging.current) {
          modelGroupRef.current.rotation.y += rotationVelocity.current.y;
          modelGroupRef.current.rotation.x += rotationVelocity.current.x;
          rotationVelocity.current.x *= 0.92;
          rotationVelocity.current.y *= 0.92;
        }

        // Slight levitation floating motion
        modelGroupRef.current.position.y = Math.sin(elapsedTime * 2) * 0.08;
      }

      // Animate Model Specific Parts
      const parts = animatedPartsRef.current;
      if (parts.propellers) {
        parts.propellers.forEach(p => (p.rotation.y += 0.4));
      }
      if (parts.filmReel) {
        parts.filmReel.rotation.z += 0.02;
      }
      if (parts.aiCore) {
        parts.aiCore.rotation.x += 0.015;
        parts.aiCore.rotation.y += 0.02;
      }
      if (parts.aiRings) {
        parts.aiRings[0].rotation.z += 0.03;
        parts.aiRings[1].rotation.x += 0.02;
      }
      if (parts.particles) {
        parts.particles.rotation.y += 0.003;
      }
      if (parts.stageBeams) {
        parts.stageBeams.rotation.y += 0.01;
      }
      if (parts.printerPhoto) {
        parts.printerPhoto.position.z = 0.5 + Math.sin(elapsedTime * 1.5) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update 3D Model Asset when selectedType changes
  useEffect(() => {
    const modelGroup = modelGroupRef.current;
    if (!modelGroup) return;

    // Clear previous objects cleanly
    while (modelGroup.children.length > 0) {
      const obj = modelGroup.children[0];
      modelGroup.remove(obj);
    }
    animatedPartsRef.current = {};

    // Build Model based on selectedType
    buildProceduralModel(selectedType, modelGroup, animatedPartsRef.current, wireframe);

    // GSAP Entrance Transition
    modelGroup.scale.set(0.01, 0.01, 0.01);
    modelGroup.rotation.set(0, -Math.PI / 2, 0);

    gsap.to(modelGroup.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 1.2,
      ease: 'back.out(1.7)',
    });

    gsap.to(modelGroup.rotation, {
      y: 0,
      duration: 1.4,
      ease: 'power3.out',
    });

    // Camera GSAP position sweep
    if (cameraRef.current) {
      gsap.to(cameraRef.current.position, {
        x: 0,
        y: selectedType === 'drone' ? 3.0 : 2.2,
        z: selectedType === 'drone' ? 7.0 : 6.0,
        duration: 1.2,
        ease: 'power2.inOut',
        onUpdate: () => cameraRef.current?.lookAt(0, 0, 0),
      });
    }
  }, [selectedType]);

  // Update Wireframe state across materials
  useEffect(() => {
    const modelGroup = modelGroupRef.current;
    if (!modelGroup) return;

    modelGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => (m.wireframe = wireframe));
        } else if (child.material) {
          child.material.wireframe = wireframe;
        }
      }
    });
  }, [wireframe]);

  // Handle Pointer Rotation Drag
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current || !modelGroupRef.current) return;

    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    rotationVelocity.current = {
      x: deltaY * 0.005,
      y: deltaX * 0.005,
    };

    modelGroupRef.current.rotation.y += rotationVelocity.current.y;
    modelGroupRef.current.rotation.x += rotationVelocity.current.x;

    // Clamp X rotation to prevent flipping upside down
    modelGroupRef.current.rotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, modelGroupRef.current.rotation.x));

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  // Zoom Controls
  const handleZoom = (delta: number) => {
    if (!cameraRef.current) return;
    const newZ = cameraRef.current.position.z + delta;
    if (newZ >= 3.0 && newZ <= 10.0) {
      gsap.to(cameraRef.current.position, {
        z: newZ,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => cameraRef.current?.lookAt(0, 0, 0),
      });
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    handleZoom(e.deltaY * 0.005);
  };

  // Reset View
  const handleReset = () => {
    if (modelGroupRef.current) {
      gsap.to(modelGroupRef.current.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }
    if (cameraRef.current) {
      gsap.to(cameraRef.current.position, {
        x: 0,
        y: 2.5,
        z: 6.5,
        duration: 1,
        ease: 'power3.out',
        onUpdate: () => cameraRef.current?.lookAt(0, 0, 0),
      });
    }
  };

  return (
    <div 
      className={`relative w-full rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl bg-[#08090d]/90 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Header Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-5 z-20 flex items-center justify-between bg-gradient-to-b from-[#08090d]/90 via-[#08090d]/40 to-transparent pointer-events-none">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-500/20 border border-yellow-400/40 text-yellow-400 text-[10px] font-mono-tech uppercase tracking-wider font-extrabold">
            <Sparkles className="w-3 h-3 text-yellow-400" />
            <span>WebGL 3D Studio</span>
          </div>
          <h3 className="text-white font-extrabold text-base sm:text-lg mt-1 tracking-tight drop-shadow-md">
            {title}
          </h3>
          <p className="text-neutral-400 text-xs hidden sm:block">
            {subtitle}
          </p>
        </div>

        {/* Status Pills */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono-tech font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              autoRotate 
                ? 'bg-yellow-400 text-black border-yellow-300 shadow-lg shadow-yellow-500/20' 
                : 'bg-white/5 text-neutral-400 border-white/10'
            }`}
            title="Toggle Auto Rotation"
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">{autoRotate ? 'Auto Orbit ON' : 'Paused'}</span>
          </button>

          <button
            onClick={() => setWireframe(!wireframe)}
            className={`p-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              wireframe 
                ? 'bg-pink-500 text-white border-pink-400 shadow-lg shadow-pink-500/20' 
                : 'bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10'
            }`}
            title="Toggle Wireframe/X-Ray Mode"
          >
            <Layers className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 transition-colors cursor-pointer"
            title="Reset Camera View"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div 
        ref={mountRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
        className="w-full h-[380px] sm:h-[460px] cursor-grab active:cursor-grabbing relative z-10 touch-none"
      />

      {/* Floating Control Overlay Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between bg-[#12141d]/85 backdrop-blur-xl p-2.5 sm:p-3 rounded-2xl border border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono-tech text-yellow-400 font-bold uppercase tracking-widest pl-2">
            Model: <span className="text-white">{selectedType.toUpperCase()}</span>
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleZoom(-0.8)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleZoom(0.8)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-white/10 mx-1"></div>
          <span className="text-[10px] text-neutral-400 font-mono-tech px-2 hidden sm:inline">
            Drag to Rotate 360°
          </span>
        </div>
      </div>
    </div>
  );
};

// Procedural Three.js 3D Model Generator
function buildProceduralModel(
  type: string,
  group: THREE.Group,
  animatedParts: any,
  wireframe: boolean
) {
  // Shared Materials
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.3,
    metalness: 0.8,
    wireframe,
  });

  const yellowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xfacc15,
    emissiveIntensity: 2.0,
    roughness: 0.1,
    wireframe,
  });

  const pinkGlowMat = new THREE.MeshStandardMaterial({
    color: 0xec4899,
    emissive: 0xec4899,
    emissiveIntensity: 2.5,
    roughness: 0.1,
    wireframe,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.95,
    roughness: 0.15,
    wireframe,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.4,
    roughness: 0.05,
    transmission: 0.9,
    thickness: 0.5,
    wireframe,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.9,
    roughness: 0.1,
    wireframe,
  });

  switch (type) {
    case 'drone': {
      // Quadcopter Body
      const bodyGeo = new THREE.BoxGeometry(0.8, 0.25, 1.2);
      const bodyMesh = new THREE.Mesh(bodyGeo, carbonMat);
      group.add(bodyMesh);

      // Top Deck Accent
      const deckGeo = new THREE.BoxGeometry(0.6, 0.08, 0.9);
      const deckMesh = new THREE.Mesh(deckGeo, yellowGlowMat);
      deckMesh.position.y = 0.15;
      group.add(deckMesh);

      // 4 Arms
      const armGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.6);
      const armMat = carbonMat;

      const arm1 = new THREE.Mesh(armGeo, armMat);
      arm1.rotation.z = Math.PI / 4;
      arm1.rotation.x = Math.PI / 4;
      group.add(arm1);

      const arm2 = new THREE.Mesh(armGeo, armMat);
      arm2.rotation.z = -Math.PI / 4;
      arm2.rotation.x = Math.PI / 4;
      group.add(arm2);

      // 4 Motors & Propellers
      const propList: THREE.Mesh[] = [];
      const propGeo = new THREE.BoxGeometry(1.0, 0.02, 0.1);
      const motorGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 16);

      const positions = [
        [-0.8, 0.1, -0.8],
        [0.8, 0.1, -0.8],
        [-0.8, 0.1, 0.8],
        [0.8, 0.1, 0.8],
      ];

      positions.forEach(([x, y, z]) => {
        const motor = new THREE.Mesh(motorGeo, chromeMat);
        motor.position.set(x, y, z);
        group.add(motor);

        const prop = new THREE.Mesh(propGeo, yellowGlowMat);
        prop.position.set(x, y + 0.1, z);
        group.add(prop);
        propList.push(prop);

        // LED light under motor
        const ledGeo = new THREE.SphereGeometry(0.05, 8, 8);
        const led = new THREE.Mesh(ledGeo, pinkGlowMat);
        led.position.set(x, y - 0.1, z);
        group.add(led);
      });

      animatedParts.propellers = propList;

      // Gimbal Camera Lens
      const gimbalGeo = new THREE.SphereGeometry(0.2, 16, 16);
      const gimbal = new THREE.Mesh(gimbalGeo, chromeMat);
      gimbal.position.set(0, -0.25, 0.6);

      const lensGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.15, 16);
      lensGeo.rotateX(Math.PI / 2);
      const lens = new THREE.Mesh(lensGeo, yellowGlowMat);
      lens.position.set(0, 0, 0.12);
      gimbal.add(lens);

      group.add(gimbal);
      break;
    }

    case 'reels': {
      // 3D Film Reel & Smartphone Rig
      const reelGroup = new THREE.Group();
      animatedParts.filmReel = reelGroup;

      // Film Reel Outer Ring
      const reelGeo = new THREE.TorusGeometry(1.2, 0.08, 16, 32);
      const reelMesh = new THREE.Mesh(reelGeo, chromeMat);
      reelGroup.add(reelMesh);

      // Reel Spokes
      for (let i = 0; i < 6; i++) {
        const spokeGeo = new THREE.CylinderGeometry(0.03, 0.03, 2.4);
        const spoke = new THREE.Mesh(spokeGeo, pinkGlowMat);
        spoke.rotation.z = (Math.PI / 3) * i;
        reelGroup.add(spoke);
      }
      reelGroup.rotation.x = Math.PI / 3;
      group.add(reelGroup);

      // Center Vertical Smartphone
      const phoneGeo = new THREE.BoxGeometry(0.8, 1.6, 0.08);
      const phoneMesh = new THREE.Mesh(phoneGeo, carbonMat);
      
      // Screen Display
      const screenGeo = new THREE.PlaneGeometry(0.72, 1.48);
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xfacc15,
        emissiveIntensity: 1.5,
      });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.045;
      phoneMesh.add(screen);

      group.add(phoneMesh);

      // Floating particles around phone
      const particleGeo = new THREE.BufferGeometry();
      const count = 100;
      const posArray = new Float32Array(count * 3);

      for (let i = 0; i < count * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 3;
        posArray[i + 1] = (Math.random() - 0.5) * 3;
        posArray[i + 2] = (Math.random() - 0.5) * 3;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particleMat = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xfacc15,
        transparent: true,
        opacity: 0.8,
      });
      const particlePoints = new THREE.Points(particleGeo, particleMat);
      animatedParts.particles = particlePoints;
      group.add(particlePoints);

      break;
    }

    case 'camera': {
      // Professional Mirrorless Camera Body
      const bodyGeo = new THREE.BoxGeometry(1.6, 1.0, 0.6);
      const bodyMesh = new THREE.Mesh(bodyGeo, carbonMat);
      group.add(bodyMesh);

      // Top Viewfinder & Flash Hotshoe
      const gripGeo = new THREE.BoxGeometry(0.3, 0.9, 0.4);
      const gripMesh = new THREE.Mesh(gripGeo, carbonMat);
      gripMesh.position.set(0.65, 0, 0.15);
      group.add(gripMesh);

      const vfGeo = new THREE.BoxGeometry(0.5, 0.3, 0.5);
      const vfMesh = new THREE.Mesh(vfGeo, chromeMat);
      vfMesh.position.set(0, 0.6, 0);
      group.add(vfMesh);

      // 85mm f/1.2 Lens Barrel
      const lensGroup = new THREE.Group();
      const barrel1 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.8, 32), carbonMat);
      barrel1.rotation.x = Math.PI / 2;
      barrel1.position.z = 0.5;
      lensGroup.add(barrel1);

      // Yellow Ring Accent
      const yellowRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 16, 32), yellowGlowMat);
      yellowRing.position.z = 0.85;
      lensGroup.add(yellowRing);

      // Front Glass Element
      const glassElem = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 3), glassMat);
      glassElem.rotation.x = Math.PI / 2;
      glassElem.position.z = 0.9;
      lensGroup.add(glassElem);

      // Inner Lens Coating Glow
      const innerGlow = new THREE.Mesh(new THREE.CircleGeometry(0.45, 32), yellowGlowMat);
      innerGlow.position.z = 0.75;
      lensGroup.add(innerGlow);

      group.add(lensGroup);
      break;
    }

    case 'printer': {
      // Instant Photo Printer
      const caseGeo = new THREE.BoxGeometry(1.6, 0.8, 1.2);
      const caseMesh = new THREE.Mesh(caseGeo, carbonMat);
      group.add(caseMesh);

      // Top Trim
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.05, 1.22), yellowGlowMat);
      topTrim.position.y = 0.4;
      group.add(topTrim);

      // Photo Sliding Out of Print Slot
      const photoGeo = new THREE.PlaneGeometry(0.8, 1.2);
      const photoMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.1,
        metalness: 0.1,
        side: THREE.DoubleSide,
      });
      const photoMesh = new THREE.Mesh(photoGeo, photoMat);
      photoMesh.rotation.x = Math.PI / 2;
      photoMesh.position.set(0, -0.1, 0.6);
      group.add(photoMesh);

      animatedParts.printerPhoto = photoMesh;

      // Status LED Bar
      const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.04), yellowGlowMat);
      ledBar.position.set(0, 0.2, 0.61);
      group.add(ledBar);

      break;
    }

    case 'ai-lens': {
      // Quantum AI Neural Core
      const coreGroup = new THREE.Group();
      animatedParts.aiCore = coreGroup;

      // Outer Glass Sphere
      const sphereGeo = new THREE.SphereGeometry(1.4, 32, 32);
      const outerSphere = new THREE.Mesh(sphereGeo, glassMat);
      group.add(outerSphere);

      // Floating Inner Polyhedron Core
      const coreGeo = new THREE.IcosahedronGeometry(0.6, 1);
      const coreMesh = new THREE.Mesh(coreGeo, pinkGlowMat);
      coreGroup.add(coreMesh);

      group.add(coreGroup);

      // Revolving Orbital Rings
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 16, 64), yellowGlowMat);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.03, 16, 64), goldMat);
      ring1.rotation.x = Math.PI / 4;
      ring2.rotation.y = Math.PI / 3;

      group.add(ring1);
      group.add(ring2);

      animatedParts.aiRings = [ring1, ring2];

      break;
    }

    case 'corporate-light': {
      // Studio Softbox Light Stand
      const standGroup = new THREE.Group();

      // Tripod Legs & Shaft
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.8, 16), chromeMat);
      pole.position.y = -0.2;
      standGroup.add(pole);

      // Softbox Hood
      const boxGeo = new THREE.BoxGeometry(1.2, 1.6, 0.6);
      const boxMesh = new THREE.Mesh(boxGeo, carbonMat);
      boxMesh.position.set(0, 0.8, 0.4);
      boxMesh.rotation.x = Math.PI / 12;

      // Diffuser Panel
      const diffGeo = new THREE.PlaneGeometry(1.15, 1.55);
      const diffMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
      const diffPanel = new THREE.Mesh(diffGeo, diffMat);
      diffPanel.position.z = 0.31;
      boxMesh.add(diffPanel);

      standGroup.add(boxMesh);
      group.add(standGroup);

      break;
    }

    case 'wedding-ring': {
      // Dual Entwined Luxury Rings & Aperture
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.08, 16, 32), goldMat);
      ring1.position.set(-0.3, 0.2, 0);
      ring1.rotation.y = Math.PI / 6;

      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 16, 32), chromeMat);
      ring2.position.set(0.3, -0.2, 0.2);
      ring2.rotation.x = Math.PI / 4;

      group.add(ring1);
      group.add(ring2);

      // Floating Diamond Gem
      const gemGeo = new THREE.OctahedronGeometry(0.2, 2);
      const gem = new THREE.Mesh(gemGeo, glassMat);
      gem.position.set(-0.3, 1.0, 0);
      group.add(gem);

      break;
    }

    case 'events-stage': {
      // Stage Arena & Beams
      const stageGeo = new THREE.CylinderGeometry(1.8, 2.0, 0.2, 32);
      const stageMesh = new THREE.Mesh(stageGeo, carbonMat);
      stageMesh.position.y = -1.0;
      group.add(stageMesh);

      // Truss Arch
      const archGeo = new THREE.TorusGeometry(1.5, 0.06, 16, 32, Math.PI);
      const archMesh = new THREE.Mesh(archGeo, chromeMat);
      archMesh.position.y = -0.9;
      group.add(archMesh);

      // Rotating Spotlight Beams
      const beamsGroup = new THREE.Group();
      animatedParts.stageBeams = beamsGroup;

      for (let i = 0; i < 4; i++) {
        const beamGeo = new THREE.ConeGeometry(0.3, 2.5, 16, 1, true);
        const beamMat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xfacc15 : 0xec4899,
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
        });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.set(Math.cos((Math.PI / 2) * i) * 1.2, 0, Math.sin((Math.PI / 2) * i) * 1.2);
        beam.rotation.z = Math.PI / 6;
        beamsGroup.add(beam);
      }

      group.add(beamsGroup);
      break;
    }

    default:
      break;
  }
}

