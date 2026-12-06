import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Shared asymmetric zig-zag CatmullRomCurve3 winding naturally through all 6 stations.
 */
export function createChennaiTrackCurve() {
  const points = [
    // Approach into Station 00: Chennai Central (MAS)
    new THREE.Vector3(-8.5, 0.38, 4.8),
    new THREE.Vector3(-3.8, 0.38, 3.6),
    new THREE.Vector3(1.2, 0.38, 3.4),
    new THREE.Vector3(5.6, 0.38, 0.8),

    // Sweep right toward Station 01: Pilot's Depot
    new THREE.Vector3(8.5, 0.65, -5.5),
    new THREE.Vector3(11.8, 0.98, -11.8),
    new THREE.Vector3(15.2, 0.98, -11.4),
    new THREE.Vector3(18.6, 0.98, -15.5),

    // Loop left toward Station 02: Vertex
    new THREE.Vector3(13.0, 1.35, -24.0),
    new THREE.Vector3(3.5, 1.55, -28.5),
    new THREE.Vector3(-3.0, 1.58, -30.2),
    new THREE.Vector3(-7.0, 1.58, -34.2),

    // Snake right toward Station 03: Smart Chef
    new THREE.Vector3(-2.5, 1.4, -43.5),
    new THREE.Vector3(7.5, 1.28, -47.5),
    new THREE.Vector3(15.8, 1.28, -49.2),
    new THREE.Vector3(20.0, 1.28, -53.2),

    // Sweep left toward Station 04: Showreel
    new THREE.Vector3(14.5, 1.65, -62.5),
    new THREE.Vector3(4.5, 1.88, -66.8),
    new THREE.Vector3(-2.0, 1.88, -68.2),
    new THREE.Vector3(-6.2, 1.88, -72.8),

    // Final approach into Station 05: Terminus
    new THREE.Vector3(0.5, 1.55, -81.5),
    new THREE.Vector3(8.5, 1.38, -85.8),
    new THREE.Vector3(13.0, 1.38, -86.6),
    new THREE.Vector3(16.6, 1.38, -88.2),
  ];

  return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.45);
}

/**
 * Builds a flat, beveled stone/cream viaduct roadbed extruded cleanly along the curve
 * while keeping the top surface strictly horizontal (world-up aligned).
 */
function createFlatViaductGeometry(curve, segments = 260) {
  // Cross-section profile in (side, y) — flat top, subtle chamfered edges, tapered bottom
  const profile = [
    [-0.56, 0.0],   // top-left
    [0.56, 0.0],    // top-right
    [0.62, -0.06],  // upper bevel right
    [0.54, -0.28],  // bottom-right
    [-0.54, -0.28], // bottom-left
    [-0.62, -0.06], // upper bevel left
  ];

  const ringCount = profile.length;
  const positions = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3().crossVectors(tan, up).normalize();

    for (let j = 0; j < ringCount; j++) {
      const [sx, sy] = profile[j];
      const vx = pt.x + side.x * sx;
      const vy = pt.y + sy;
      const vz = pt.z + side.z * sx;
      positions.push(vx, vy, vz);
    }
  }

  for (let i = 0; i < segments; i++) {
    const rowA = i * ringCount;
    const rowB = (i + 1) * ringCount;
    for (let j = 0; j < ringCount; j++) {
      const nextJ = (j + 1) % ringCount;
      const a = rowA + j;
      const b = rowA + nextJ;
      const c = rowB + nextJ;
      const d = rowB + j;
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const CLAY_PROPS = { roughness: 0.82, metalness: 0.05 };
const SLEEPER_COUNT = 260;

export default function TrackSpline({ curve }) {
  const sleeperMeshRef = useRef();

  const { viaductGeo, leftRailGeo, rightRailGeo, sleeperTransforms, pillars, propsAlongTrack } =
    useMemo(() => {
      const tubularSegments = 280;
      const railOffset = 0.25;
      const up = new THREE.Vector3(0, 1, 0);

      // Flat stone/cream viaduct roadbed
      const vGeo = createFlatViaductGeometry(curve, tubularSegments);

      // Two thin, distinct metallic-gray rails sitting cleanly on top of the sleepers
      const leftPts = [];
      const rightPts = [];
      for (let i = 0; i <= 160; i++) {
        const t = i / 160;
        const pt = curve.getPointAt(t);
        const tan = curve.getTangentAt(t).normalize();
        const side = new THREE.Vector3().crossVectors(tan, up).normalize();

        leftPts.push(
          pt.clone().addScaledVector(side, -railOffset).add(new THREE.Vector3(0, 0.085, 0))
        );
        rightPts.push(
          pt.clone().addScaledVector(side, railOffset).add(new THREE.Vector3(0, 0.085, 0))
        );
      }

      const lGeo = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(leftPts),
        tubularSegments,
        0.026,
        6,
        false
      );
      const rGeo = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(rightPts),
        tubularSegments,
        0.026,
        6,
        false
      );

      // Precompute matrices for InstancedMesh wooden sleepers
      const sList = [];
      for (let i = 0; i < SLEEPER_COUNT; i++) {
        const t = i / (SLEEPER_COUNT - 1);
        const pos = curve.getPointAt(t);
        const tan = curve.getTangentAt(t).normalize();
        const rotY = Math.atan2(tan.x, tan.z);
        sList.push({ pos, rotY });
      }

      // Clean, slightly beveled bridge pillars underneath viaduct spans
      const pillarTs = [0.13, 0.16, 0.31, 0.35, 0.51, 0.55, 0.71, 0.75, 0.89, 0.91];
      const pillarList = pillarTs.map((t) => {
        const pos = curve.getPointAt(t);
        const tan = curve.getTangentAt(t).normalize();
        return {
          pos: [pos.x, pos.y - 1.58, pos.z],
          rotY: Math.atan2(tan.x, tan.z),
        };
      });

      // Trackside signal boxes & crossing signs
      const envTs = [0.14, 0.33, 0.53, 0.73, 0.9];
      const envProps = envTs.map((t, idx) => {
        const pos = curve.getPointAt(t);
        const tan = curve.getTangentAt(t).normalize();
        const side = new THREE.Vector3().crossVectors(tan, up).normalize();
        const dir = idx % 2 === 0 ? 1 : -1;
        const propPos = pos.clone().addScaledVector(side, dir * 1.45);
        return {
          pos: [propPos.x, propPos.y - 0.15, propPos.z],
          type: idx % 2 === 0 ? 'signal' : 'crossing',
          rotY: Math.atan2(tan.x, tan.z),
        };
      });

      return {
        viaductGeo: vGeo,
        leftRailGeo: lGeo,
        rightRailGeo: rGeo,
        sleeperTransforms: sList,
        pillars: pillarList,
        propsAlongTrack: envProps,
      };
    }, [curve]);

  // Populate InstancedMesh matrices for wooden railway sleepers
  useLayoutEffect(() => {
    if (!sleeperMeshRef.current) return;
    const dummy = new THREE.Object3D();
    sleeperTransforms.forEach((item, idx) => {
      dummy.position.set(item.pos.x, item.pos.y + 0.03, item.pos.z);
      dummy.rotation.set(0, item.rotY, 0);
      dummy.updateMatrix();
      sleeperMeshRef.current.setMatrixAt(idx, dummy.matrix);
    });
    sleeperMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [sleeperTransforms]);

  return (
    <group name="chennai-railroad-spline">
      {/* Flat Beveled Stone/Cream Viaduct Roadbed */}
      <mesh geometry={viaductGeo} receiveShadow castShadow>
        <meshStandardMaterial color="#E6D8C3" {...CLAY_PROPS} />
      </mesh>

      {/* Instanced Wooden Railway Sleepers (Ties) */}
      <instancedMesh
        ref={sleeperMeshRef}
        args={[null, null, SLEEPER_COUNT]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.78, 0.06, 0.14]} />
        <meshStandardMaterial color="#7E563E" {...CLAY_PROPS} />
      </instancedMesh>

      {/* Two Thin Distinct Metallic-Gray Rails */}
      <mesh geometry={leftRailGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#6D7278" roughness={0.4} metalness={0.55} />
      </mesh>
      <mesh geometry={rightRailGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#6D7278" roughness={0.4} metalness={0.55} />
      </mesh>

      {/* Clean Slightly Beveled Bridge Pillars Underneath */}
      {pillars.map((p, idx) => (
        <group key={idx} position={p.pos} rotation={[0, p.rotY, 0]}>
          {/* Top Capital */}
          <RoundedBox
            args={[1.18, 0.24, 0.82]}
            radius={0.05}
            smoothness={3}
            position={[0, 1.2, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#D8C6AE" {...CLAY_PROPS} />
          </RoundedBox>
          {/* Beveled Stone Column */}
          <RoundedBox
            args={[0.82, 2.35, 0.62]}
            radius={0.06}
            smoothness={3}
            position={[0, -0.05, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#C8B299" {...CLAY_PROPS} />
          </RoundedBox>
          {/* Base Plinth */}
          <RoundedBox
            args={[1.05, 0.28, 0.84]}
            radius={0.05}
            smoothness={3}
            position={[0, -1.25, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#A8896E" {...CLAY_PROPS} />
          </RoundedBox>
        </group>
      ))}

      {/* Trackside Signal Boxes & Crossing Signs */}
      {propsAlongTrack.map((item, idx) => (
        <group key={idx} position={item.pos} rotation={[0, item.rotY, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.7, 0.55, 0.45, 12]} />
            <meshStandardMaterial color="#8C6249" {...CLAY_PROPS} />
          </mesh>
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.72, 0.72, 0.14, 12]} />
            <meshStandardMaterial color="#F4E9D8" {...CLAY_PROPS} />
          </mesh>

          {item.type === 'signal' ? (
            <group position={[0, 0.1, 0]}>
              <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.045, 0.055, 1.7, 8]} />
                <meshStandardMaterial color="#4A4643" {...CLAY_PROPS} />
              </mesh>
              <RoundedBox
                args={[0.24, 0.5, 0.18]}
                radius={0.03}
                position={[0, 1.55, 0.08]}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial color="#2B2927" {...CLAY_PROPS} />
              </RoundedBox>
              <mesh position={[0, 1.66, 0.18]}>
                <sphereGeometry args={[0.055, 10, 10]} />
                <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1.2} />
              </mesh>
              <mesh position={[0, 1.46, 0.18]}>
                <sphereGeometry args={[0.055, 10, 10]} />
                <meshStandardMaterial color="#B84A39" {...CLAY_PROPS} />
              </mesh>
            </group>
          ) : (
            <group position={[0, 0.1, 0]}>
              <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.04, 0.04, 1.4, 8]} />
                <meshStandardMaterial color="#F4E9D8" {...CLAY_PROPS} />
              </mesh>
              <mesh position={[0, 1.22, 0.06]} rotation={[0, 0, Math.PI / 4]} castShadow receiveShadow>
                <boxGeometry args={[0.56, 0.1, 0.05]} />
                <meshStandardMaterial color="#B84A39" {...CLAY_PROPS} />
              </mesh>
              <mesh position={[0, 1.22, 0.06]} rotation={[0, 0, -Math.PI / 4]} castShadow receiveShadow>
                <boxGeometry args={[0.56, 0.1, 0.05]} />
                <meshStandardMaterial color="#F6C343" {...CLAY_PROPS} />
              </mesh>
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
