import React from 'react';
import StationIsland, { CLAY, ClayPalm, ClayBush } from '../StationIsland.jsx';
import station1MasImg from '../../../images/stattion1_train_station.png?v=2';

export default function MasStation() {
  return (
    <StationIsland
      position={[-0.6, 0.35, -1.5]}
      radiusX={4.4}
      radiusZ={3.6}
      imagePath={station1MasImg}
      imageWidth={13.4}
      imageOffsetY={2.65}
      modelPath="./models/station-mas.glb"
    >
      {/* Main Chennai Central Heritage Red-Brick Clock Tower */}
      <group position={[1.15, 0, -0.55]}>
        {/* Tower Base */}
        <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 2.7, 1.35]} />
          <meshStandardMaterial color="#B84A39" {...CLAY} />
        </mesh>

        {/* Cream Architectural Cornices */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[1.45, 0.12, 1.45]} />
          <meshStandardMaterial color="#F4E9D8" {...CLAY} />
        </mesh>
        <mesh position={[0, 2.68, 0]} castShadow>
          <boxGeometry args={[1.48, 0.14, 1.48]} />
          <meshStandardMaterial color="#F4E9D8" {...CLAY} />
        </mesh>

        {/* Upper Clock Chamber */}
        <mesh position={[0, 3.15, 0]} castShadow>
          <boxGeometry args={[1.22, 0.82, 1.22]} />
          <meshStandardMaterial color="#C65543" {...CLAY} />
        </mesh>

        {/* Clock Faces (Front & Side) */}
        {[
          { pos: [0, 3.18, 0.62], rot: [0, 0, 0] },
          { pos: [0.62, 3.18, 0], rot: [0, Math.PI / 2, 0] },
        ].map((face, i) => (
          <group key={i} position={face.pos} rotation={face.rot}>
            <mesh>
              <cylinderGeometry args={[0.28, 0.28, 0.04, 18]} rotation={[Math.PI / 2, 0, 0]} />
              <meshStandardMaterial color="#FFF9EE" emissive="#FFF1D0" emissiveIntensity={0.35} {...CLAY} />
            </mesh>
            <mesh position={[0, 0.06, 0.03]}>
              <boxGeometry args={[0.03, 0.15, 0.02]} />
              <meshStandardMaterial color="#2B2927" {...CLAY} />
            </mesh>
            <mesh position={[0.06, 0, 0.03]}>
              <boxGeometry args={[0.12, 0.03, 0.02]} />
              <meshStandardMaterial color="#2B2927" {...CLAY} />
            </mesh>
          </group>
        ))}

        {/* Cream Pyramidal Spire Dome & Finial */}
        <mesh position={[0, 4.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.92, 1.05, 4]} />
          <meshStandardMaterial color="#EFE2CE" {...CLAY} />
        </mesh>
        <mesh position={[0, 4.78, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.05, 0.55, 8]} />
          <meshStandardMaterial color="#D6A960" {...CLAY} />
        </mesh>

        {/* Cream-Domed Arched Windows */}
        {[-0.3, 0.3].map((x, idx) => (
          <group key={idx} position={[x, 1.85, 0.68]}>
            <mesh>
              <boxGeometry args={[0.3, 0.52, 0.05]} />
              <meshStandardMaterial color="#4A2E28" {...CLAY} />
            </mesh>
            <mesh position={[0, 0.28, 0.01]}>
              <boxGeometry args={[0.36, 0.08, 0.07]} />
              <meshStandardMaterial color="#F4E9D8" {...CLAY} />
            </mesh>
          </group>
        ))}

        {/* Side Heritage Wing */}
        <group position={[-1.35, 0, -0.1]}>
          <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.45, 1.44, 1.1]} />
            <meshStandardMaterial color="#B84A39" {...CLAY} />
          </mesh>
          <mesh position={[0, 1.56, 0]} castShadow>
            <boxGeometry args={[1.52, 0.26, 1.18]} />
            <meshStandardMaterial color="#EFE2CE" {...CLAY} />
          </mesh>
          {/* Arched colonnade */}
          {[-0.4, 0, 0.4].map((ax, i) => (
            <mesh key={i} position={[ax, 0.52, 0.56]}>
              <boxGeometry args={[0.24, 0.56, 0.04]} />
              <meshStandardMaterial color="#4A2E28" {...CLAY} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Vintage Platform Boarding Bench */}
      <group position={[-1.4, 0, 1.0]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.9, 0.07, 0.34]} />
          <meshStandardMaterial color="#8C6249" {...CLAY} />
        </mesh>
        <mesh position={[0, 0.36, -0.14]} castShadow>
          <boxGeometry args={[0.9, 0.24, 0.06]} />
          <meshStandardMaterial color="#8C6249" {...CLAY} />
        </mesh>
      </group>

      {/* Platform Signal Pole */}
      <group position={[-2.6, 0, 0.5]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.055, 1.8, 8]} />
          <meshStandardMaterial color="#4A4542" {...CLAY} />
        </mesh>
        <mesh position={[0, 1.65, 0.06]}>
          <boxGeometry args={[0.22, 0.42, 0.14]} />
          <meshStandardMaterial color="#2B2927" {...CLAY} />
        </mesh>
        <mesh position={[0, 1.74, 0.14]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Tropical Chennai Palm Trees & Bushes */}
      <ClayPalm position={[-3.0, 0, -0.6]} scale={0.95} />
      <ClayPalm position={[2.85, 0, 0.55]} scale={0.9} />
      <ClayPalm position={[0.1, 0, -2.0]} scale={0.8} />
      <ClayBush position={[-2.1, 0, 1.4]} scale={0.85} />
      <ClayBush position={[2.25, 0, 1.35]} scale={0.8} />
    </StationIsland>
  );
}
