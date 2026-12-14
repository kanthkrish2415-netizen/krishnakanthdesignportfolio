import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { IsometricSprite } from './StationIsland.jsx';
import character1Img from '../../images/character1.png';
import character2Img from '../../images/character2.png';
import character3Img from '../../images/charcter3.png';

function FloatingCharacterSprite({ position, imagePath, imageWidth = 1.95, offsetY = 0.85, phase = 0 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 1.25 + phase) * 0.08;
    groupRef.current.rotation.z = Math.sin(t * 0.75 + phase) * 0.012;
  });

  return (
    <group position={position}>
      <group ref={groupRef}>
        <IsometricSprite imagePath={imagePath} width={imageWidth} offsetY={offsetY} />
      </group>
    </group>
  );
}

export default function TracksideBenches() {
  return (
    <group name="station-character-cameos">
      {/* character1.png — Larger & higher in the open right sky beside Smart Chef Station */}
      <FloatingCharacterSprite
        position={[24.2, 3.85, -56.5]}
        imagePath={character1Img}
        imageWidth={2.65}
        offsetY={0.95}
        phase={0.5}
      />

      {/* character2.png — Balanced in the left space pointing toward Vertex */}
      <FloatingCharacterSprite
        position={[-11.8, 1.45, -31.8]}
        imagePath={character2Img}
        imageWidth={2.35}
        offsetY={0.85}
        phase={2.1}
      />

      {/* charcter3.png — Clearly visible waving to the left of Showreel */}
      <FloatingCharacterSprite
        position={[-10.8, 2.2, -85.2]}
        imagePath={character3Img}
        imageWidth={2.45}
        offsetY={0.95}
        phase={3.7}
      />
    </group>
  );
}
