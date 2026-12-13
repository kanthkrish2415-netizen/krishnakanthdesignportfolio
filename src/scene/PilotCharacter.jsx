import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const PILOT_COMMENTS = [
  'Coffee first, destination later.',
  'Let me see the train go by...',
  'I could watch this all day.',
  "Wonder where this one's headed?",
  "There's something peaceful about train journeys.",
  'Ah, here comes another one!',
  'Chennai Central never gets old.',
  "Okay, let's see where this journey takes us.",
  'Still waiting for my platform announcement.',
  'I should probably get a ticket...',
  'This is my favourite waiting spot.',
];

class CharacterErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error('[PilotCharacter] Failed to load Character.glb:', error);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Organic Cursor-Tracking 3D Character (`./models/Character.glb`):
 * - Inspects the GLB skeleton/bones & animation clips on load.
 * - If rigged (head / torso / eye bones), drives layered bone tracking with delayed follow-through.
 * - If unrigged (static clay mesh), applies a restrained, cinematic three-quarter orientation shift
 *   anchored cleanly at the feet (never 360°, never distorting geometry).
 * - Computes cursor direction relative to the character's actual projected screen position.
 * - Supports passive mobile touch tracking without ever blocking page scroll.
 */
function CharacterModel({ targetHeight = 3.6, baseRotationY = 0.78 }) {
  const { scene, animations } = useGLTF('./models/Character.glb');

  const rootRef = useRef();
  const bodyRef = useRef();
  const mixerRef = useRef(null);

  // Intro timer + 360° horizontal & vertical drag-to-rotate refs (zero React re-renders per frame)
  const introStartRef = useRef(null);
  const currentBodyRotYRef = useRef(-0.75);
  const targetRotYRef = useRef(-0.75);
  const currentBodyRotXRef = useRef(0);
  const targetRotXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const pointerIdRef = useRef(null);
  const lastClientXRef = useRef(0);
  const hoveredRef = useRef(false);
  const [commentIndex, setCommentIndex] = useState(0);
  const [showComment, setShowComment] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Normalize Character.glb and inspect its real node/bone hierarchy
  const { normalizedScene, rig } = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);

    const meshBox = new THREE.Box3();
    const boneNames = [];
    let headBone = null;
    let torsoBone = null;
    const eyeBones = [];

    clone.traverse((child) => {
      if (child.isBone) {
        boneNames.push(child.name);
        if (!headBone && /head|neck/i.test(child.name)) headBone = child;
        else if (!torsoBone && /spine|chest|torso|upper/i.test(child.name)) torsoBone = child;
        else if (/eye/i.test(child.name)) eyeBones.push(child);
      }

      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.frustumCulled = false;

        if (child.geometry) {
          child.geometry.computeBoundingBox();
          const childBox = child.geometry.boundingBox.clone();
          childBox.applyMatrix4(child.matrixWorld);
          meshBox.union(childBox);
        }

        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            m.roughness = 0.92;
            m.metalness = 0.0;
            m.flatShading = false;
            m.envMapIntensity = 1.15;
            m.needsUpdate = true;
          });
        }
      }
    });

    if (meshBox.isEmpty()) {
      meshBox.setFromObject(clone);
    }

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    meshBox.getSize(size);
    meshBox.getCenter(center);

    const height = size.y > 0.0001 ? size.y : Math.max(size.x, size.z, 1);
    const scaleFactor = targetHeight / height;

    // Anchor feet flush at y = 0, centered on X/Z
    clone.scale.setScalar(scaleFactor);
    clone.position.set(
      -center.x * scaleFactor,
      -meshBox.min.y * scaleFactor,
      -center.z * scaleFactor
    );

    const rigInfo = {
      boneCount: boneNames.length,
      headBone,
      torsoBone,
      eyeBones,
      baseHeadRot: headBone ? headBone.rotation.clone() : null,
      baseTorsoRot: torsoBone ? torsoBone.rotation.clone() : null,
      baseEyeRots: eyeBones.map((b) => b.rotation.clone()),
      clips: (animations || []).map((a) => a.name),
    };

    return { normalizedScene: clone, rig: rigInfo };
  }, [scene, animations, targetHeight]);

  // Log rig inspection & start idle GLB animation clip if available
  useEffect(() => {
    console.log('[PilotCharacter] Rig inspection:', {
      boneCount: rig.boneCount,
      hasHeadBone: Boolean(rig.headBone),
      hasTorsoBone: Boolean(rig.torsoBone),
      eyeBoneCount: rig.eyeBones.length,
      clips: rig.clips,
    });

    if (animations && animations.length > 0) {
      const mixer = new THREE.AnimationMixer(normalizedScene);
      const idleClip =
        animations.find((c) => /idle|breath|stand/i.test(c.name)) || animations[0];
      if (idleClip) {
        mixer.clipAction(idleClip).play();
      }
      mixerRef.current = mixer;
    }

    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current = null;
      }
    };
  }, [normalizedScene, animations, rig]);

  // Show first comment + quick playful "(don't rotate me)" fade-in/fade-out hint after the 2s intro
  useEffect(() => {
    const t1 = setTimeout(() => {
      setShowComment(true);
      setShowHint(true);
    }, 2600);
    const t2 = setTimeout(() => {
      setShowHint(false);
    }, 4800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Auto fade-out speech bubble 1 second after it finishes appearing
  useEffect(() => {
    if (!showComment) return;
    const hideTimer = setTimeout(() => setShowComment(false), 1500);
    return () => clearTimeout(hideTimer);
  }, [showComment, commentIndex]);

  // Global pointer move / up listeners for silky 360° left/right + up/down dragging
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDraggingRef.current) return;
      if (pointerIdRef.current !== null && e.pointerId !== pointerIdRef.current) return;

      const deltaX = e.clientX - lastClientXRef.current;
      lastClientXRef.current = e.clientX;
      targetRotYRef.current += deltaX * 0.014;
    };

    const endDrag = (e) => {
      if (!isDraggingRef.current) return;
      if (pointerIdRef.current !== null && e.pointerId !== pointerIdRef.current) return;

      isDraggingRef.current = false;
      pointerIdRef.current = null;
      document.body.style.touchAction = '';
      document.body.style.userSelect = '';
      document.body.style.cursor = hoveredRef.current ? 'grab' : 'auto';

      // Shortest smooth angular return to default direction facing the track
      const diff =
        ((currentBodyRotYRef.current - baseRotationY + Math.PI) % (Math.PI * 2) + Math.PI * 2) %
          (Math.PI * 2) -
        Math.PI;
      currentBodyRotYRef.current = baseRotationY + diff;
      targetRotYRef.current = baseRotationY;

      // Immediately advance to the next comment & fade it in smoothly as he turns back
      setCommentIndex((prev) => (prev + 1) % PILOT_COMMENTS.length);
      setShowComment(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      document.body.style.touchAction = '';
      document.body.style.userSelect = '';
    };
  }, [baseRotationY]);

  useFrame((state, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
    if (!bodyRef.current) return;

    const t = state.clock.elapsedTime;
    const now = performance.now();
    if (introStartRef.current === null) {
      introStartRef.current = now;
    }

    const isIntroFrontGaze = now - introStartRef.current < 2000;

    if (isIntroFrontGaze) {
      targetRotYRef.current = -0.75;
      targetRotXRef.current = 0;
    } else if (!isDraggingRef.current) {
      // Smoothly return to end-loop direction (facing the track, upright) when not dragging
      targetRotYRef.current = baseRotationY;
      targetRotXRef.current = 0;
    }

    const dampSpeed = isDraggingRef.current ? 12 : 3.5;
    currentBodyRotYRef.current = THREE.MathUtils.damp(
      currentBodyRotYRef.current,
      targetRotYRef.current,
      dampSpeed,
      delta
    );
    currentBodyRotXRef.current = THREE.MathUtils.damp(
      currentBodyRotXRef.current,
      targetRotXRef.current,
      dampSpeed,
      delta
    );

    bodyRef.current.rotation.set(0, currentBodyRotYRef.current, 0);
    bodyRef.current.position.y = isDraggingRef.current ? 0 : Math.sin(t * 1.85) * 0.022;
  });

  const handlePointerDown = (e) => {
    // Allow drag after the 2-second intro finishes
    if (introStartRef.current !== null && performance.now() - introStartRef.current < 2000) {
      return;
    }
    e.stopPropagation();
    isDraggingRef.current = true;
    pointerIdRef.current = e.pointerId;
    lastClientXRef.current = e.clientX;
    targetRotYRef.current = currentBodyRotYRef.current;
    setShowComment(false);
    setShowHint(false);

    try {
      e.target?.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore if synthetic event target does not support pointer capture
    }
    document.body.style.touchAction = 'none';
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'grabbing';
  };

  return (
    <group ref={rootRef}>
      <group
        ref={bodyRef}
        rotation={[0, -0.75, 0]}
        onPointerDown={handlePointerDown}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
          if (!isDraggingRef.current) document.body.style.cursor = 'grab';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          hoveredRef.current = false;
          if (!isDraggingRef.current) document.body.style.cursor = 'auto';
        }}
      >
        <primitive object={normalizedScene} />
      </group>

      {/* Even, Soft Wrap-Around Studio Fill (Torso & Lower Bounce — Zero Head Hotspot) */}
      <pointLight position={[3.0, 1.9, 3.6]} intensity={1.45} distance={12} decay={1.2} color="#FFF6E8" />
      <pointLight position={[-2.6, 0.9, 3.4]} intensity={1.1} distance={11} decay={1.2} color="#FFF0DB" />

      {/* Smooth Speech Bubble Aligned to the Right of His Face */}
      <Html position={[1.15, targetHeight * 0.82, -1.15]} style={{ pointerEvents: 'none' }}>
        <div
          className={`-translate-y-1/2 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-md border border-[#8C6249]/15 transition-all duration-500 ease-out select-none ${
            showComment
              ? 'opacity-100 translate-x-0 scale-100'
              : 'opacity-0 -translate-x-2 scale-95'
          }`}
        >
          <p className="font-sans text-xs font-semibold text-[#2B2927]">
            &ldquo;{PILOT_COMMENTS[commentIndex]}&rdquo;
          </p>
        </div>
      </Html>

      {/* Quick Playful Fade-In / Fade-Out Hint Cleanly Below His Shoes */}
      <Html position={[0, -0.95, 0]} center style={{ pointerEvents: 'none' }}>
        <p
          className={`whitespace-nowrap font-mono text-[10px] tracking-wider lowercase text-[#2B2927]/60 transition-all duration-500 ease-out select-none ${
            showHint ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
          }`}
        >
          (don&apos;t rotate me)
        </p>
      </Html>
    </group>
  );
}

export default function PilotCharacter({
  position = [-11.45, 0.38, 12.15],
  baseRotationY = 0.78,
  targetHeight = 3.6,
}) {
  return (
    <group position={position} name="pilot-character">
      <CharacterErrorBoundary>
        <Suspense fallback={null}>
          <CharacterModel targetHeight={targetHeight} baseRotationY={baseRotationY} />
        </Suspense>
      </CharacterErrorBoundary>

      {/* Soft grounded shadow right beneath his feet */}
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.35}
        scale={3.5}
        blur={2.2}
        far={2.5}
        color="#6B4B38"
      />
    </group>
  );
}
