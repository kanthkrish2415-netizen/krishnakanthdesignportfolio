import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import StationIsland, { CLAY, ClayTree, ClayBush } from '../StationIsland.jsx';
import station2SummaryImg from '../../../images/station2_summary.png?v=2';

export default function AboutDepot() {
  const figmaPinRef = useRef();
  const blenderPinRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (figmaPinRef.current) figmaPinRef.current.position.y = 2.0 + Math.sin(t * 2.1) * 0.08;
    if (blenderPinRef.current) blenderPinRef.current.position.y = 2.15 + Math.cos(t * 1.9) * 0.08;
  });

  return (
    <StationIsland
      position={[12.6, 0.9, -17.6]}
      radiusX={3.9}
      radiusZ={3.3}
      imagePath={station2SummaryImg}
      imageWidth={11.2}
      imageOffsetY={2.25}
      modelPath="/models/station-depot.glb"
    >
      {/* Designer Studio Floor Rug */}
      <mesh position={[0, 0.02, -0.2]} receiveShadow>
        <boxGeometry args={[3.4, 0.04, 2.4]} />
        <meshStandardMaterial color="#E6D5C0" {...CLAY} />
      </mesh>

      {/* Clay Designer Desk */}
      <group position={[0, 0, -0.4]}>
        {/* Tabletop */}
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.1, 1.05]} />
          <meshStandardMaterial color="#C88B5D" {...CLAY} />
        </mesh>
        {/* Desk Legs */}
        {[-0.92, 0.92].map((x, i) => (
          <mesh key={i} position={[x, 0.36, 0]} castShadow>
            <boxGeometry args={[0.12, 0.72, 0.92]} />
            <meshStandardMaterial color="#8C6249" {...CLAY} />
          </mesh>
        ))}

        {/* Glowing Desktop Monitor */}
        <group position={[0, 1.18, -0.15]}>
          <mesh castShadow>
            <boxGeometry args={[1.15, 0.68, 0.08]} />
            <meshStandardMaterial color="#3B3835" {...CLAY} />
          </mesh>
          <mesh position={[0, 0, 0.045]}>
            <boxGeometry args={[1.04, 0.56, 0.01]} />
            <meshStandardMaterial
              color="#7CC4FA"
              emissive="#8BD0FF"
              emissiveIntensity={0.85}
              roughness={0.3}
            />
          </mesh>
          {/* Stand */}
          <mesh position={[0, -0.38, -0.02]}>
            <boxGeometry args={[0.16, 0.22, 0.12]} />
            <meshStandardMaterial color="#595450" {...CLAY} />
          </mesh>
        </group>

        {/* Keyboard & Coffee Mug */}
        <mesh position={[-0.08, 0.79, 0.22]} castShadow>
          <boxGeometry args={[0.68, 0.04, 0.24]} />
          <meshStandardMaterial color="#F7F1E7" {...CLAY} />
        </mesh>
        <group position={[0.72, 0.85, 0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.18, 12]} />
            <meshStandardMaterial color="#B84A39" {...CLAY} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.02, 12]} />
            <meshStandardMaterial color="#4A2E1E" {...CLAY} />
          </mesh>
        </group>
      </group>

      {/* Miniature Drawer Unit */}
      <group position={[-1.7, 0, -0.6]}>
        <mesh position={[0, 0.48, 0]} castShadow>
          <boxGeometry args={[0.75, 0.96, 0.75]} />
          <meshStandardMaterial color="#E5D5C1" {...CLAY} />
        </mesh>
        {[0.24, 0.5, 0.76].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0.39]}>
            <boxGeometry args={[0.24, 0.04, 0.04]} />
            <meshStandardMaterial color="#8C6249" {...CLAY} />
          </mesh>
        ))}
      </group>

      {/* Floating Clay Figma & Blender Tool Props */}
      <group ref={figmaPinRef} position={[-1.15, 2.0, -0.4]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.55, 0.14]} />
          <meshStandardMaterial color="#2B2927" {...CLAY} />
        </mesh>
        <mesh position={[-0.08, 0.1, 0.08]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#F24E1E" {...CLAY} />
        </mesh>
        <mesh position={[0.08, 0.1, 0.08]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#FF7262" {...CLAY} />
        </mesh>
        <mesh position={[-0.08, -0.08, 0.08]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#A259FF" {...CLAY} />
        </mesh>
        <mesh position={[0.08, -0.08, 0.08]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#1ABCFE" {...CLAY} />
        </mesh>
      </group>

      <group ref={blenderPinRef} position={[1.25, 2.15, -0.45]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.55, 0.14]} />
          <meshStandardMaterial color="#FFF8EE" {...CLAY} />
        </mesh>
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[0.14, 0.055, 10, 20]} />
          <meshStandardMaterial color="#EA7600" {...CLAY} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#265787" {...CLAY} />
        </mesh>
      </group>

      {/* Studio Foliage */}
      <ClayTree position={[2.2, 0, -1.2]} scale={0.9} />
      <ClayTree position={[-2.35, 0, 0.65]} scale={0.75} />
      <ClayBush position={[1.8, 0, 1.1]} scale={0.85} />
    </StationIsland>
  );
}
