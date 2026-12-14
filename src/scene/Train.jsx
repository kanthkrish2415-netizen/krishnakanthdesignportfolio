import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { CLAY, HybridModel } from './StationIsland.jsx';

function EmuCoach({ isLead = false, wheelRefs, wheelStartIndex = 0 }) {
  const wheelZPositions = [-0.66, -0.3, 0.3, 0.66];

  return (
    <group>
      {/* Undercarriage chassis + bogie skirt */}
      <RoundedBox args={[0.8, 0.15, 1.92]} radius={0.04} smoothness={3} position={[0, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#443F3C" {...CLAY} />
      </RoundedBox>

      {/* Lower Vintage Red Body (Rounded Clay) */}
      <RoundedBox
        args={[0.88, 0.4, 1.98]}
        radius={0.07}
        smoothness={4}
        position={[0, 0.46, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#B84A39" {...CLAY} />
      </RoundedBox>

      {/* Upper Warm Cream Body (Rounded Clay) */}
      <RoundedBox
        args={[0.87, 0.34, 1.97]}
        radius={0.07}
        smoothness={4}
        position={[0, 0.8, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#F7ECD8" {...CLAY} />
      </RoundedBox>

      {/* Mustard / Gold Waist Trim */}
      <RoundedBox args={[0.895, 0.055, 1.99]} radius={0.015} smoothness={2} position={[0, 0.63, 0]}>
        <meshStandardMaterial color="#F6C343" {...CLAY} />
      </RoundedBox>

      {/* Curved Clay Roof */}
      <RoundedBox args={[0.8, 0.13, 1.9]} radius={0.055} smoothness={4} position={[0, 1.01, 0]} castShadow>
        <meshStandardMaterial color="#E6D6BE" {...CLAY} />
      </RoundedBox>

      {/* Roof AC / Vent Units */}
      {[-0.48, 0.48].map((z, i) => (
        <RoundedBox
          key={i}
          args={[0.46, 0.09, 0.38]}
          radius={0.03}
          smoothness={3}
          position={[0, 1.09, z]}
          castShadow
        >
          <meshStandardMaterial color="#D4C2A8" {...CLAY} />
        </RoundedBox>
      ))}

      {/* Recessed Side Windows with Warm Interior Glow */}
      {[-0.64, -0.22, 0.22, 0.64].map((z, i) => (
        <React.Fragment key={i}>
          <RoundedBox args={[0.04, 0.21, 0.28]} radius={0.015} smoothness={2} position={[0.43, 0.8, z]}>
            <meshStandardMaterial
              color="#3A3431"
              emissive="#FFE5A8"
              emissiveIntensity={0.35}
              roughness={0.3}
            />
          </RoundedBox>
          <RoundedBox args={[0.04, 0.21, 0.28]} radius={0.015} smoothness={2} position={[-0.43, 0.8, z]}>
            <meshStandardMaterial
              color="#3A3431"
              emissive="#FFE5A8"
              emissiveIntensity={0.35}
              roughness={0.3}
            />
          </RoundedBox>
        </React.Fragment>
      ))}

      {/* Rear Flexible Coupler Gangway */}
      <RoundedBox args={[0.52, 0.56, 0.14]} radius={0.03} smoothness={2} position={[0, 0.62, -1.02]}>
        <meshStandardMaterial color="#3A3532" {...CLAY} />
      </RoundedBox>

      {/* Lead Coach Front Windshield, Destination Board, Headlights & Pantograph */}
      {isLead && (
        <>
          {/* Front Windshield */}
          <RoundedBox args={[0.66, 0.23, 0.04]} radius={0.02} smoothness={2} position={[0, 0.8, 0.98]}>
            <meshStandardMaterial color="#2D2A28" roughness={0.22} metalness={0.25} />
          </RoundedBox>
          {/* Destination Board */}
          <RoundedBox args={[0.38, 0.075, 0.03]} radius={0.015} smoothness={2} position={[0, 0.96, 0.98]}>
            <meshStandardMaterial color="#2B2927" emissive="#F6C343" emissiveIntensity={0.5} />
          </RoundedBox>
          {/* Twin Glowing Headlights with Brass Bezels */}
          {[-0.25, 0.25].map((x, idx) => (
            <group key={idx} position={[x, 0.46, 0.99]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.075, 0.075, 0.04, 14]} />
                <meshStandardMaterial color="#D6A960" {...CLAY} />
              </mesh>
              <mesh position={[0, 0, 0.02]}>
                <sphereGeometry args={[0.055, 12, 12]} />
                <meshStandardMaterial
                  color="#FFF8DC"
                  emissive="#FFD97D"
                  emissiveIntensity={2.2}
                />
              </mesh>
            </group>
          ))}
          {/* Front Cowcatcher / Bumper */}
          <RoundedBox args={[0.76, 0.13, 0.12]} radius={0.03} smoothness={2} position={[0, 0.2, 1.0]} castShadow>
            <meshStandardMaterial color="#2B2927" {...CLAY} />
          </RoundedBox>
          {/* Roof Pantograph */}
          <group position={[0, 1.12, -0.04]}>
            <mesh position={[0, 0.11, 0]} rotation={[0.45, 0, 0]}>
              <boxGeometry args={[0.04, 0.3, 0.04]} />
              <meshStandardMaterial color="#595450" {...CLAY} />
            </mesh>
            <mesh position={[0, 0.24, 0]}>
              <boxGeometry args={[0.52, 0.035, 0.06]} />
              <meshStandardMaterial color="#595450" {...CLAY} />
            </mesh>
          </group>
        </>
      )}

      {/* Rotating Steel-Clay Wheels */}
      {wheelZPositions.map((z, i) => (
        <group
          key={i}
          position={[0, 0.12, z]}
          ref={(el) => {
            if (wheelRefs.current) wheelRefs.current[wheelStartIndex + i] = el;
          }}
        >
          <mesh position={[0.33, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.115, 0.115, 0.07, 14]} />
            <meshStandardMaterial color="#2B2927" roughness={0.55} metalness={0.35} />
          </mesh>
          <mesh position={[-0.33, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.115, 0.115, 0.07, 14]} />
            <meshStandardMaterial color="#2B2927" roughness={0.55} metalness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const COACH_COUNT = 3;
const CAR_SPACING_T = 0.0108;

export default function Train({ curve, smoothProgressRef }) {
  const leadRef = useRef();
  const coachRefs = useRef([]);
  const wheelRefs = useRef([]);
  const prevTRef = useRef(0.08);
  const lookTarget = new THREE.Vector3();
  const [hasEngineCoach, setHasEngineCoach] = useState(false);

  useEffect(() => {
    let active = true;
    const checkFile = (url) =>
      fetch(url, { method: 'HEAD' })
        .then((res) => res.ok && !(res.headers.get('content-type') || '').includes('text/html'))
        .catch(() => false);

    Promise.all([
      checkFile('./models/Engine.glb'),
      checkFile('./models/Coach.glb'),
    ]).then(([hasEng, hasCch]) => {
      if (active && (hasEng || hasCch)) {
        setHasEngineCoach(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useFrame((state, delta) => {
    const rawT = smoothProgressRef.current;
    // Start lead engine slightly further along spline so all 3 trailing coaches sit cleanly on the track
    const leadT = THREE.MathUtils.clamp(0.08 + rawT * 0.88, 0.08, 0.96);

    const velocity = (leadT - prevTRef.current) / Math.max(delta, 0.001);
    prevTRef.current = leadT;

    const bob =
      Math.sin(state.clock.elapsedTime * 7.5) *
      (0.005 + Math.min(Math.abs(velocity) * 0.06, 0.015));

    // Position Lead Engine
    if (leadRef.current) {
      const pos = curve.getPointAt(leadT);
      const tan = curve.getTangentAt(leadT).normalize();
      leadRef.current.position.set(pos.x, pos.y + 0.11 + bob, pos.z);
      lookTarget.copy(pos).add(tan);
      leadRef.current.lookAt(lookTarget.x, pos.y + 0.11 + bob, lookTarget.z);
    }

    // Position 3 Articulated Trailing Coaches independently along the curve
    for (let i = 0; i < COACH_COUNT; i++) {
      const coachGroup = coachRefs.current[i];
      if (!coachGroup) continue;
      const carT = THREE.MathUtils.clamp(leadT - CAR_SPACING_T * (i + 1), 0.005, 0.95);
      const pos = curve.getPointAt(carT);
      const tan = curve.getTangentAt(carT).normalize();
      const carBob = bob * (i % 2 === 0 ? -0.7 : 0.7);
      coachGroup.position.set(pos.x, pos.y + 0.11 + carBob, pos.z);
      lookTarget.copy(pos).add(tan);
      coachGroup.lookAt(lookTarget.x, pos.y + 0.11 + carBob, lookTarget.z);
    }

    const spinDelta = velocity * delta * 36;
    for (let i = 0; i < wheelRefs.current.length; i++) {
      if (wheelRefs.current[i]) {
        wheelRefs.current[i].rotation.x += spinDelta;
      }
    }
  });

  return (
    <group name="chennai-emu-train">
      {/* Front Articulated Engine */}
      <group ref={leadRef}>
        <group rotation={[0, hasEngineCoach ? Math.PI : 0, 0]}>
          <HybridModel
            modelPath="./models/Engine.glb"
            targetSize={2.45}
            fallback={<EmuCoach isLead wheelRefs={wheelRefs} wheelStartIndex={0} />}
          />
        </group>
      </group>

      {/* 3 Duplicated Articulated Trailing Coaches */}
      {[0, 1, 2].map((idx) => (
        <group
          key={idx}
          ref={(el) => {
            coachRefs.current[idx] = el;
          }}
        >
          <group rotation={[0, hasEngineCoach ? Math.PI : 0, 0]}>
            <HybridModel
              modelPath="./models/Coach.glb"
              targetSize={2.4}
              fallback={<EmuCoach isLead={false} wheelRefs={wheelRefs} wheelStartIndex={(idx + 1) * 4} />}
            />
          </group>
        </group>
      ))}
    </group>
  );
}
