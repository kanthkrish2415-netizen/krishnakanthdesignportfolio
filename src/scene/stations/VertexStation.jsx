import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import StationIsland, { CLAY, ClayTree, ClayBush } from '../StationIsland.jsx';
import station3VertexImg from '../../../images/station3_vertex.png';

function OfficeDesk({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.08, 0.52]} />
        <meshStandardMaterial color="#C88B5D" {...CLAY} />
      </mesh>
      <mesh position={[-0.38, 0.17, 0]} castShadow>
        <boxGeometry args={[0.08, 0.34, 0.44]} />
        <meshStandardMaterial color="#8C6249" {...CLAY} />
      </mesh>
      <mesh position={[0.38, 0.17, 0]} castShadow>
        <boxGeometry args={[0.08, 0.34, 0.44]} />
        <meshStandardMaterial color="#8C6249" {...CLAY} />
      </mesh>
      {/* Tiny Glowing Monitor */}
      <mesh position={[0, 0.58, -0.08]} castShadow>
        <boxGeometry args={[0.48, 0.32, 0.05]} />
        <meshStandardMaterial color="#3B3835" {...CLAY} />
      </mesh>
      <mesh position={[0, 0.58, -0.05]}>
        <boxGeometry args={[0.42, 0.26, 0.01]} />
        <meshStandardMaterial color="#9BD7FF" emissive="#82CCFF" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

export default function VertexStation() {
  const pinsRef = useRef();

  useFrame((state) => {
    if (!pinsRef.current) return;
    const t = state.clock.elapsedTime;
    pinsRef.current.children.forEach((child, i) => {
      child.position.y = child.userData.baseY + Math.sin(t * 2 + i * 1.3) * 0.07;
    });
  });

  const appPins = [
    { label: 'Microsoft\nTeams', color: '#5B5FC7', pos: [-2.15, 1.35, 0.4] },
    { label: 'Microsoft\nOutlook', color: '#0078D4', pos: [-1.45, 2.05, -0.55] },
    { label: 'Smartsheet', color: '#1B6EC2', pos: [-1.35, 1.35, -0.3] },
  ];

  return (
    <StationIsland
      position={[0.2, 1.4, -36.2]}
      radiusX={4.2}
      radiusZ={3.6}
      imagePath={station3VertexImg}
      imageWidth={11.0}
      imageOffsetY={2.3}
      modelPath="/models/station-vertex.glb"
    >
      {/* Gigantic "VERTEX UNIFYING WORKFLOWS" Billboard */}
      <group position={[1.35, 0, -1.25]} rotation={[0, -0.42, 0]}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 1.9, 10]} />
          <meshStandardMaterial color="#595450" {...CLAY} />
        </mesh>
        <mesh position={[0, 2.25, 0]} castShadow>
          <boxGeometry args={[2.9, 1.55, 0.2]} />
          <meshStandardMaterial color="#595450" {...CLAY} />
        </mesh>
        <mesh position={[0, 2.25, 0.11]}>
          <boxGeometry args={[2.72, 1.38, 0.03]} />
          <meshStandardMaterial color="#FFF9EF" {...CLAY} />
        </mesh>
        <Text
          position={[0, 2.42, 0.14]}
          fontSize={0.5}
          fontWeight={800}
          color="#2B2927"
          anchorX="center"
          anchorY="middle"
        >
          VERTEX
        </Text>
        <Text
          position={[0, 1.92, 0.14]}
          fontSize={0.18}
          fontWeight={700}
          color="#6E655D"
          anchorX="center"
          anchorY="middle"
        >
          UNIFYING WORKFLOWS
        </Text>
      </group>

      {/* Miniature Enterprise Office Tower */}
      <group position={[-0.35, 0, -1.55]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.88, 1.8, 0.88]} />
          <meshStandardMaterial color="#D6C6B2" {...CLAY} />
        </mesh>
        {[0.4, 0.8, 1.2, 1.55].map((y, row) =>
          [-0.22, 0.22].map((x, col) => (
            <mesh key={`${row}-${col}`} position={[x, y, 0.45]}>
              <boxGeometry args={[0.24, 0.18, 0.02]} />
              <meshStandardMaterial color="#6B7280" {...CLAY} />
            </mesh>
          ))
        )}
      </group>

      {/* 3 Clay Work Desks with Glowing Screens */}
      <OfficeDesk position={[-0.85, 0, 0.2]} rotation={[0, 0.4, 0]} />
      <OfficeDesk position={[0.75, 0, -0.05]} rotation={[0, -0.35, 0]} />
      <OfficeDesk position={[0.0, 0, 1.05]} rotation={[0, 0.2, 0]} />

      {/* Miniature "Problem" & "Handoff" Ground Boxes */}
      <group position={[-1.55, 0.16, 1.15]} rotation={[0, 0.4, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.32, 0.38]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>
        <Text position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.13} color="#FFF9EF">
          PROBLEM
        </Text>
      </group>
      <group position={[1.55, 0.16, 0.95]} rotation={[0, -0.4, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.32, 0.38]} />
          <meshStandardMaterial color="#3B82F6" {...CLAY} />
        </mesh>
        <Text position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.13} color="#FFF9EF">
          HANDOFF
        </Text>
      </group>

      {/* Bobbing Wire-Pin App Icons (Teams, Outlook, Smartsheet) */}
      <group ref={pinsRef}>
        {appPins.map((pin, idx) => (
          <group
            key={idx}
            position={pin.pos}
            userData={{ baseY: pin.pos[1] }}
            rotation={[0, 0.45, 0]}
          >
            {/* Wire pin stem */}
            <mesh position={[0, -0.65, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
              <meshStandardMaterial color="#8C8279" {...CLAY} />
            </mesh>
            {/* Floating badge card */}
            <mesh castShadow>
              <boxGeometry args={[1.15, 0.46, 0.09]} />
              <meshStandardMaterial color="#FFFFFF" {...CLAY} />
            </mesh>
            {/* App icon square */}
            <mesh position={[-0.38, 0, 0.06]}>
              <boxGeometry args={[0.26, 0.26, 0.04]} />
              <meshStandardMaterial color={pin.color} {...CLAY} />
            </mesh>
            <Text
              position={[0.12, 0, 0.06]}
              fontSize={0.11}
              fontWeight={700}
              color="#2B2927"
              anchorX="center"
              anchorY="middle"
            >
              {pin.label}
            </Text>
          </group>
        ))}
      </group>

      {/* Clay Trees & Bushes */}
      <ClayTree position={[-2.6, 0, -0.4]} scale={0.85} />
      <ClayTree position={[2.45, 0, 0.45]} scale={0.8} />
      <ClayBush position={[0.7, 0, -1.55]} scale={0.8} />
    </StationIsland>
  );
}
