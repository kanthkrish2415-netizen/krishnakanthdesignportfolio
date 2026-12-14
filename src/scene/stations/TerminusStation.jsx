import React from 'react';
import { Text } from '@react-three/drei';
import StationIsland, { CLAY, ClayTree, ClayBush, ClayPalm } from '../StationIsland.jsx';
import redStopImg from '../../../images/last signal.png';
import terminusImg from '../../../images/terminus.png?v=2';

export default function TerminusStation() {
  return (
    <group name="terminus-zone">
      {/* Last Signal Snugly Beside the Final Buffer Stop (stationary, no hover/float) */}
      <StationIsland
        position={[-19.6, 1.15, -116.8]}
        radiusX={2.0}
        radiusZ={2.0}
        imagePath={redStopImg}
        imageWidth={2.2}
        imageOffsetY={0.95}
        disableHover
        disableFloat
      />

      {/* Station 05: The Terminus — Placed on the Other (Upper-Left) Side of the Track */}
      <StationIsland
        position={[-28.8, 0.85, -112.6]}
        radiusX={4.1}
        radiusZ={3.5}
        imagePath={terminusImg}
        imageWidth={11.2}
        imageOffsetY={2.05}
        modelPath="/models/station-terminus.glb"
      >
      {/* End-of-Line Train Buffer Stop */}
      <group position={[2.2, 0, 1.2]} rotation={[0, -0.4, 0]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[1.05, 0.35, 0.24]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        <mesh position={[-0.36, 0.2, 0.22]} rotation={[0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <meshStandardMaterial color="#4A4542" {...CLAY} />
        </mesh>
        <mesh position={[0.36, 0.2, 0.22]} rotation={[0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <meshStandardMaterial color="#4A4542" {...CLAY} />
        </mesh>
        {/* Yellow warning stripe */}
        <mesh position={[0, 0.35, 0.13]}>
          <boxGeometry args={[0.92, 0.1, 0.02]} />
          <meshStandardMaterial color="#F6C343" {...CLAY} />
        </mesh>
      </group>

      {/* Vintage Train Stop Signal House */}
      <group position={[-0.4, 0, -0.65]}>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 1.8, 1.4]} />
          <meshStandardMaterial color="#EFE2CE" {...CLAY} />
        </mesh>
        {/* Terracotta Pitched Roof */}
        <mesh position={[0, 2.08, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.65, 0.72, 4]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        {/* Glowing Warm Windows */}
        {[-0.45, 0.45].map((x, idx) => (
          <mesh key={idx} position={[x, 1.15, 0.72]}>
            <boxGeometry args={[0.48, 0.44, 0.04]} />
            <meshStandardMaterial
              color="#FFE7A0"
              emissive="#FFD166"
              emissiveIntensity={1.2}
            />
          </mesh>
        ))}
        {/* Terminus Signboard */}
        <mesh position={[0, 1.62, 0.73]}>
          <boxGeometry args={[1.45, 0.28, 0.05]} />
          <meshStandardMaterial color="#2B2927" {...CLAY} />
        </mesh>
        <Text
          position={[0, 1.62, 0.77]}
          fontSize={0.14}
          fontWeight={800}
          color="#F6C343"
          anchorX="center"
          anchorY="middle"
        >
          TERMINUS
        </Text>
      </group>

      {/* Warm Glowing Destination Light Pole */}
      <group position={[1.45, 0, -0.35]}>
        <mesh position={[0, 1.25, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.07, 2.5, 10]} />
          <meshStandardMaterial color="#3A3633" {...CLAY} />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <sphereGeometry args={[0.24, 14, 14]} />
          <meshStandardMaterial
            color="#FFF7D6"
            emissive="#F6C343"
            emissiveIntensity={2.2}
          />
        </mesh>
        <pointLight position={[0, 2.55, 0]} intensity={1.6} distance={7} color="#FFD97D" />
      </group>

      {/* Crossing Gate */}
      <group position={[-2.1, 0, 0.85]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.24, 0.84, 0.24]} />
          <meshStandardMaterial color="#F6C343" {...CLAY} />
        </mesh>
        <mesh position={[0.68, 0.72, 0]} rotation={[0, 0, 0.28]} castShadow>
          <boxGeometry args={[1.45, 0.09, 0.08]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
      </group>

      {/* Foliage */}
      <ClayPalm position={[-2.4, 0, -0.9]} scale={0.9} />
      <ClayTree position={[2.4, 0, -1.1]} scale={0.9} />
      <ClayBush position={[0.9, 0, 1.25]} scale={0.85} />
      </StationIsland>
    </group>
  );
}
