import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import StationIsland, { CLAY, ClayTree, ClayBush } from '../StationIsland.jsx';
import station5MotionImg from '../../../images/motion (2).png';

export default function ShowreelStation() {
  const reel1Ref = useRef();
  const reel2Ref = useRef();
  const aePinRef = useRef();
  const blPinRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (reel1Ref.current) reel1Ref.current.rotation.z -= delta * 1.6;
    if (reel2Ref.current) reel2Ref.current.rotation.z -= delta * 1.6;
    if (aePinRef.current) aePinRef.current.position.y = 2.45 + Math.sin(t * 2.1) * 0.08;
    if (blPinRef.current) blPinRef.current.position.y = 2.3 + Math.cos(t * 1.8) * 0.08;
  });

  const tiles = ['01\nSHOWREEL', '02\n3D MOTION', '03\nUI MOTION', '04\nDOCUMENTARY'];

  return (
    <StationIsland
      position={[-4.2, 1.5, -80.2]}
      radiusX={4.3}
      radiusZ={3.6}
      imagePath={station5MotionImg}
      imageWidth={12.2}
      imageOffsetY={2.45}
      modelPath="/models/station-showreel.glb"
    >
      {/* Large Cinema / Motion Graphics Screen */}
      <group position={[0.6, 0, -1.25]} rotation={[0, -0.25, 0]}>
        <mesh position={[-1.1, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.4, 8]} />
          <meshStandardMaterial color="#3F3B38" {...CLAY} />
        </mesh>
        <mesh position={[1.1, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.4, 8]} />
          <meshStandardMaterial color="#3F3B38" {...CLAY} />
        </mesh>
        {/* Screen Frame */}
        <mesh position={[0, 1.95, 0]} castShadow>
          <boxGeometry args={[2.9, 1.7, 0.18]} />
          <meshStandardMaterial color="#2B2927" {...CLAY} />
        </mesh>
        {/* Glowing Motion Screen */}
        <mesh position={[0, 1.95, 0.1]}>
          <boxGeometry args={[2.68, 1.48, 0.02]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#60A5FA"
            emissiveIntensity={0.6}
            roughness={0.35}
          />
        </mesh>
        <Text
          position={[0, 2.08, 0.13]}
          fontSize={0.36}
          fontWeight={800}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          SHOWREEL
        </Text>
        <Text
          position={[0, 1.65, 0.13]}
          fontSize={0.14}
          fontWeight={700}
          color="#FEF08A"
          anchorX="center"
          anchorY="middle"
        >
          ▶ 3D • MOTION • FILM
        </Text>
      </group>

      {/* Vintage Clay Cinema Camera with Rotating Film Reels */}
      <group position={[-1.55, 0, -0.2]} rotation={[0, 0.55, 0]}>
        {/* Tripod */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.25, 0.9, 6]} />
          <meshStandardMaterial color="#4A4542" {...CLAY} />
        </mesh>
        {/* Camera Body */}
        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[0.65, 0.48, 0.85]} />
          <meshStandardMaterial color="#3A3633" {...CLAY} />
        </mesh>
        {/* Lens */}
        <mesh position={[0, 1.05, 0.55]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.12, 0.34, 14]} />
          <meshStandardMaterial color="#595450" {...CLAY} />
        </mesh>
        {/* Rotating Film Reels */}
        <mesh ref={reel1Ref} position={[0, 1.48, -0.22]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.1, 14]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        <mesh ref={reel2Ref} position={[0, 1.48, 0.22]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.1, 14]} />
          <meshStandardMaterial color="#F6C343" {...CLAY} />
        </mesh>
      </group>

      {/* Modern Red Director's Chair by the Rails */}
      <group position={[1.95, 0, 0.7]} rotation={[0, -0.7, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow>
          <boxGeometry args={[0.62, 0.08, 0.54]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        <mesh position={[0, 0.68, -0.24]} castShadow>
          <boxGeometry args={[0.62, 0.34, 0.08]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        {[-0.26, 0.26].map((x, idx) => (
          <mesh key={idx} position={[x, 0.36, 0]} castShadow>
            <boxGeometry args={[0.07, 0.72, 0.48]} />
            <meshStandardMaterial color="#8C6249" {...CLAY} />
          </mesh>
        ))}
      </group>

      {/* Film Slate / Clapperboard */}
      <group position={[-0.2, 0.24, 0.35]} rotation={[0, 0.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.42, 0.06]} />
          <meshStandardMaterial color="#2B2927" {...CLAY} />
        </mesh>
        <mesh position={[0, 0.25, 0]} rotation={[0, 0, 0.16]} castShadow>
          <boxGeometry args={[0.56, 0.09, 0.06]} />
          <meshStandardMaterial color="#FFF9EF" {...CLAY} />
        </mesh>
      </group>

      {/* Bobbing 3D App-Icon Pins (After Effects Ae & Blender) */}
      <group ref={aePinRef} position={[-1.4, 2.45, -1.25]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.62, 0.14]} />
          <meshStandardMaterial color="#00005B" {...CLAY} />
        </mesh>
        <Text position={[0, 0, 0.09]} fontSize={0.28} fontWeight={800} color="#9999FF">
          Ae
        </Text>
      </group>

      <group ref={blPinRef} position={[2.25, 2.3, -1.05]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.62, 0.14]} />
          <meshStandardMaterial color="#FFF8EE" {...CLAY} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <torusGeometry args={[0.15, 0.055, 10, 20]} />
          <meshStandardMaterial color="#EA7600" {...CLAY} />
        </mesh>
      </group>

      {/* Mini Workflow Tiles on the Ground */}
      <group position={[-0.4, 0.09, 1.38]} rotation={[0, 0.1, 0]}>
        {tiles.map((label, idx) => (
          <group key={idx} position={[idx * 0.72 - 1.08, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.64, 0.16, 0.56]} />
              <meshStandardMaterial color="#FFF9EF" {...CLAY} />
            </mesh>
            <Text
              position={[0, 0.09, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.08}
              fontWeight={700}
              color="#2B2927"
              anchorX="center"
              anchorY="middle"
            >
              {label}
            </Text>
          </group>
        ))}
      </group>

      <ClayTree position={[-2.7, 0, 0.45]} scale={0.85} />
      <ClayBush position={[2.6, 0, -0.35]} scale={0.8} />
    </StationIsland>
  );
}
