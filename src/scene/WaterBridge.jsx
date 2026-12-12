import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float wave1 = sin(pos.x * 2.2 + uTime * 1.8) * 0.045;
    float wave2 = cos(pos.y * 2.6 - uTime * 1.4) * 0.035;
    float wave3 = sin((pos.x + pos.y) * 1.8 + uTime * 2.3) * 0.025;
    float elevation = wave1 + wave2 + wave3;

    pos.z += elevation;
    vWave = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    // Circular soft island mask so water forms a clean organic coastal pool
    vec2 centered = vUv - 0.5;
    float dist = length(centered);
    if (dist > 0.49) discard;

    // Pastel sunlit turquoise-to-sky-blue clay water palette
    vec3 deepColor = vec3(0.32, 0.72, 0.88);
    vec3 shallowColor = vec3(0.62, 0.89, 0.97);
    vec3 foamColor = vec3(0.98, 0.99, 1.0);

    float mixFactor = smoothstep(-0.06, 0.08, vWave);
    vec3 color = mix(deepColor, shallowColor, mixFactor);

    // Subtle animated shoreline foam ring
    float shoreFoam = smoothstep(0.41, 0.48, dist + sin(atan(centered.y, centered.x) * 8.0 + uTime * 1.5) * 0.015);
    // Shimmering crest highlights on wave peaks
    float crestFoam = smoothstep(0.055, 0.095, vWave) * 0.55;

    color = mix(color, foamColor, clamp(shoreFoam * 0.75 + crestFoam, 0.0, 1.0));

    gl_FragColor = vec4(color, 0.9);
  }
`;

export default function WaterBridge() {
  const materialRef = useRef();
  const foamRingRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
    }
    if (foamRingRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.08;
      foamRingRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[-6.2, -0.58, 4.15]} name="chennai-coastal-water">
      {/* Floating Earth-Brown & Sandy Basin Holding the Water */}
      <mesh position={[0, -0.34, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.55, 3.05, 0.55, 32]} />
        <meshStandardMaterial color="#8C6249" roughness={0.82} metalness={0.04} />
      </mesh>
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <cylinderGeometry args={[3.62, 3.55, 0.14, 32]} />
        <meshStandardMaterial color="#EBD9BF" roughness={0.85} metalness={0.03} />
      </mesh>

      {/* Animated GLSL Water Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[6.9, 6.9, 48, 48]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={WATER_VERTEX_SHADER}
          fragmentShader={WATER_FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      {/* Bridge Support Pier Standing in the Water */}
      <group position={[0.2, 0.35, 0.05]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.38, 0.48, 0.95, 14]} />
          <meshStandardMaterial color="#D5C3AC" roughness={0.8} metalness={0.05} />
        </mesh>
        {/* Pulsing Water Foam Ring Around Pier */}
        <mesh ref={foamRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.26, 0]}>
          <ringGeometry args={[0.45, 0.64, 24]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Soft ContactShadow Underneath the Coastal Basin */}
      <ContactShadows
        position={[0, -0.72, 0]}
        opacity={0.28}
        scale={10}
        blur={2.5}
        far={3}
        color="#6B4B38"
      />
    </group>
  );
}
