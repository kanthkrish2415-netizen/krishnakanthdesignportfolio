import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import StationIsland, { CLAY, ClayTree, ClayBush } from '../StationIsland.jsx';
import station4SmartChefImg from '../../../images/station4_smartchef.png?v=2';

export default function SmartChefStation() {
  const steamRef = useRef();
  const companionRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (steamRef.current) {
      steamRef.current.children.forEach((puff, i) => {
        const cycle = (t * 0.65 + i * 0.33) % 1;
        puff.position.y = 0.65 + cycle * 0.75;
        puff.scale.setScalar(0.6 + cycle * 0.8);
        puff.material.opacity = (1 - cycle) * 0.65;
      });
    }
    if (companionRef.current) {
      companionRef.current.position.y = 1.25 + Math.sin(t * 2.4) * 0.07;
    }
  });

  const roadmapSteps = ['01\nBRIEF', '02\nPROBLEM', '03\nCONCEPT', '04\nPROTOTYPE', '05\nVALUE'];

  return (
    <StationIsland
      position={[11.2, 1.15, -55.8]}
      radiusX={4.1}
      radiusZ={3.7}
      imagePath={station4SmartChefImg}
      imageWidth={12.4}
      imageOffsetY={2.55}
      modelPath="/models/station-smartchef.glb"
    >
      {/* Massive Tilted Clay Mobile Mock-up */}
      <group position={[0.65, 1.48, -0.55]} rotation={[-0.14, -0.32, -0.22]}>
        {/* Phone Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.65, 3.05, 0.22]} />
          <meshStandardMaterial color="#3A3633" {...CLAY} />
        </mesh>
        {/* Screen White Background */}
        <mesh position={[0, 0, 0.115]}>
          <boxGeometry args={[1.48, 2.84, 0.02]} />
          <meshStandardMaterial color="#FFFDF9" {...CLAY} />
        </mesh>
        {/* Orange Cooking App Header */}
        <mesh position={[0, 1.06, 0.13]}>
          <boxGeometry args={[1.46, 0.68, 0.02]} />
          <meshStandardMaterial color="#F97316" {...CLAY} />
        </mesh>
        {/* Cooking Grid Cards */}
        {[
          [-0.35, 0.25, '#FDBA74'],
          [0.35, 0.25, '#A7F3D0'],
          [-0.35, -0.55, '#FDE68A'],
          [0.35, -0.55, '#FECACA'],
        ].map(([x, y, col], idx) => (
          <mesh key={idx} position={[x, y, 0.13]}>
            <boxGeometry args={[0.6, 0.62, 0.02]} />
            <meshStandardMaterial color={col} {...CLAY} />
          </mesh>
        ))}

        {/* Fluffy Clay Chef's Hat on Top-Right Corner */}
        <group position={[0.62, 1.56, 0.06]} rotation={[0, 0, -0.32]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.34, 0.34, 14]} />
            <meshStandardMaterial color="#FFF8EE" {...CLAY} />
          </mesh>
          <mesh position={[0, 0.18, 0]} castShadow>
            <sphereGeometry args={[0.42, 14, 14]} />
            <meshStandardMaterial color="#FFFDF9" {...CLAY} />
          </mesh>
          <mesh position={[-0.28, 0.1, 0.1]} castShadow>
            <sphereGeometry args={[0.28, 12, 12]} />
            <meshStandardMaterial color="#FFFDF9" {...CLAY} />
          </mesh>
          <mesh position={[0.28, 0.12, -0.05]} castShadow>
            <sphereGeometry args={[0.28, 12, 12]} />
            <meshStandardMaterial color="#FFFDF9" {...CLAY} />
          </mesh>
        </group>
      </group>

      {/* Steaming Small Cooking Pot */}
      <group position={[-0.85, 0, 0.15]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.34, 0.48, 16]} />
          <meshStandardMaterial color="#7C7772" {...CLAY} />
        </mesh>
        {/* Warm Curry / Soup Inside */}
        <mesh position={[0, 0.49, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.06, 16]} />
          <meshStandardMaterial color="#F97316" emissive="#FB923C" emissiveIntensity={0.35} {...CLAY} />
        </mesh>
        {/* Rising Steam Particles */}
        <group ref={steamRef}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[(i - 1) * 0.1, 0.7, (i - 1) * 0.05]}>
              <sphereGeometry args={[0.1, 10, 10]} />
              <meshStandardMaterial color="#FFFFFF" transparent opacity={0.55} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Wooden Spoon */}
      <group position={[0.55, 0.06, 1.35]} rotation={[0, -0.5, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.9, 0.06, 0.12]} />
          <meshStandardMaterial color="#B57B4C" {...CLAY} />
        </mesh>
        <mesh position={[0.48, 0, 0]} castShadow>
          <sphereGeometry args={[0.15, 10, 10]} scale={[1.3, 0.45, 1]} />
          <meshStandardMaterial color="#B57B4C" {...CLAY} />
        </mesh>
      </group>

      {/* Mini Roadmap Step Blocks (01 BRIEF to 05 VALUE) */}
      <group position={[-1.45, 0.09, 1.25]} rotation={[0, 0.62, 0]}>
        {roadmapSteps.map((label, idx) => (
          <group key={idx} position={[idx * 0.56 - 1.1, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.48, 0.16, 0.56]} />
              <meshStandardMaterial color="#FFF9EF" {...CLAY} />
            </mesh>
            <Text
              position={[0, 0.09, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.09}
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

      {/* Tiny AI Cook Companion Avatar */}
      <group ref={companionRef} position={[-1.65, 1.25, -0.55]} rotation={[0, 0.4, 0]}>
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.1, 6]} />
          <meshStandardMaterial color="#8C8279" {...CLAY} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[1.25, 0.52, 0.08]} />
          <meshStandardMaterial color="#FFFFFF" {...CLAY} />
        </mesh>
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.11}
          fontWeight={700}
          color="#2B2927"
          anchorX="center"
          anchorY="middle"
        >
          {'AI Cook\nCompanion'}
        </Text>
      </group>

      {/* Foliage */}
      <ClayTree position={[-2.4, 0, -0.3]} scale={0.85} />
      <ClayTree position={[2.45, 0, 0.25]} scale={0.9} />
      <ClayBush position={[1.95, 0, 1.15]} scale={0.8} />
    </StationIsland>
  );
}
