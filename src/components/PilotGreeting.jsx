import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

class PilotErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn('PilotGreeting character.glb failed to load:', err);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function WavingCharacter({ onLoaded }) {
  const { scene } = useGLTF('./models/character.glb');
  const groupRef = useRef();

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            m.roughness = Math.max(m.roughness ?? 0.8, 0.75);
            m.metalness = Math.min(m.metalness ?? 0.05, 0.06);
          });
        }
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scaleFactor = 2.7 / maxDim;
    clone.scale.setScalar(scaleFactor);
    clone.position.set(
      -center.x * scaleFactor,
      -center.y * scaleFactor,
      -center.z * scaleFactor
    );
    return clone;
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = Math.sin(t * 7.5) * 0.1;
    groupRef.current.rotation.y = 0.25 + Math.sin(t * 4.0) * 0.22;
    groupRef.current.position.y = Math.abs(Math.sin(t * 5.0)) * 0.14 - 0.1;
  });

  return (
    <group ref={groupRef}>
      <primitive object={normalized} />
    </group>
  );
}

export default function PilotGreeting({ isLoading }) {
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  // Start the 2.5-second wave countdown ONLY after both preloader AND character.glb are ready
  useEffect(() => {
    if (isLoading || !loaded) return;
    setVisible(true);
    const exitTimer = setTimeout(() => setVisible(false), 2600);
    const unmountTimer = setTimeout(() => setDone(true), 3400);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, [isLoading, loaded]);

  if (done) return null;

  return (
    <PilotErrorBoundary>
      <div
        className={`fixed left-6 md:left-12 top-[39%] md:top-[42%] z-20 pointer-events-none select-none transition-all duration-700 ease-out ${
          visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-6 scale-90'
        }`}
      >
        {/* Speech Bubble */}
        <div className="mb-1 ml-28 inline-block rounded-2xl rounded-bl-sm bg-white/95 px-3.5 py-1.5 shadow-md border border-[#8C6249]/15">
          <p className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2B2927]">
            Hey! Welcome aboard 👋
          </p>
        </div>

        {/* Dedicated 3D Canvas for Mini-Krishnakanth */}
        <div className="w-48 h-56 md:w-56 md:h-64">
          <Canvas
            camera={{ position: [0, 0.15, 4.0], fov: 38 }}
            gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <ambientLight intensity={1.1} color="#FFF6E8" />
            <hemisphereLight args={['#FFF6E5', '#C9A88E', 0.8]} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFEAD0" />
            <directionalLight position={[-4, 3, -3]} intensity={0.5} color="#CBE9FA" />
            <Suspense fallback={null}>
              <WavingCharacter onLoaded={() => setLoaded(true)} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </PilotErrorBoundary>
  );
}
