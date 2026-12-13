import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { IsometricSprite } from './StationIsland.jsx';
import signal1Img from '../../images/1.png';

function FloatingProp({ children, phase = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.4 + phase) * 0.1;
    }
  });
  return <group ref={ref}>{children}</group>;
}

/**
 * Shared asymmetric zig-zag CatmullRomCurve3 winding naturally through all 6 stations.
 */
export function createChennaiTrackCurve() {
  const points = [
    // Sweep gracefully out from behind the KRISHNAKANTH headline (left third) across the front of MAS
    new THREE.Vector3(-15.5, 0.38, -0.8),
    new THREE.Vector3(-9.5, 0.38, 2.2),
    new THREE.Vector3(-3.6, 0.38, 4.0),
    new THREE.Vector3(2.2, 0.38, 3.8),
    new THREE.Vector3(7.2, 0.52, 0.8),

    // Wide, sweeping curve right toward Station 01: Pilot's Depot
    new THREE.Vector3(9.8, 0.8, -5.8),
    new THREE.Vector3(12.2, 0.98, -10.8),
    new THREE.Vector3(16.4, 0.98, -11.8),
    new THREE.Vector3(19.2, 1.08, -16.5),

    // Wide, sweeping curve left toward Station 02: Vertex
    new THREE.Vector3(14.0, 1.38, -24.5),
    new THREE.Vector3(4.5, 1.55, -28.8),
    new THREE.Vector3(-3.0, 1.58, -30.2),
    new THREE.Vector3(-7.6, 1.56, -34.8),

    // Wide, sweeping curve right toward Station 03: Smart Chef
    new THREE.Vector3(-3.2, 1.4, -43.8),
    new THREE.Vector3(7.0, 1.28, -47.6),
    new THREE.Vector3(15.6, 1.28, -49.2),
    new THREE.Vector3(20.4, 1.34, -53.8),

    // Wide, sweeping curve left toward Station 04: Showreel
    new THREE.Vector3(15.0, 1.65, -62.8),
    new THREE.Vector3(5.0, 1.88, -67.0),
    new THREE.Vector3(-2.0, 1.88, -68.2),
    new THREE.Vector3(-6.8, 1.82, -73.2),

    // Smooth final sweep into Station 05: Terminus
    new THREE.Vector3(-0.2, 1.55, -81.8),
    new THREE.Vector3(8.2, 1.38, -85.8),
    new THREE.Vector3(13.2, 1.38, -86.6),
    new THREE.Vector3(17.2, 1.38, -88.2),
  ];

  return new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
}

/**
 * Extrudes any 2D cross-section profile [(side, y), ...] cleanly along the curve
 * while keeping the cross-section strictly level with world-up.
 */
function createExtrudedRibbon(curve, profile, segments = 320) {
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
      positions.push(pt.x + side.x * sx, pt.y + sy, pt.z + side.z * sx);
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

const CLAY_PROPS = { roughness: 0.78, metalness: 0.04 };
const SLEEPER_COUNT = 320;

export default function TrackSpline({ curve }) {
  const sleeperMeshRef = useRef();

  const {
    creamDeckGeo,
    brownBaseGeo,
    ballastGeo,
    leftCurbGeo,
    rightCurbGeo,
    leftRailGeo,
    rightRailGeo,
    sleeperTransforms,
    pillars,
    bufferStops,
    propsAlongTrack,
  } = useMemo(() => {
    const segs = 320;
    const railOffset = 0.25;
    const up = new THREE.Vector3(0, 1, 0);

    // 1. Sleeker creamy off-white top viaduct deck so the train looks bolder than the track
    const deckProfile = [
      [-0.66, 0.0],
      [0.66, 0.0],
      [0.7, -0.05],
      [0.66, -0.16],
      [-0.66, -0.16],
      [-0.7, -0.05],
    ];
    const cDeckGeo = createExtrudedRibbon(curve, deckProfile, segs);

    // 2. Earth-brown lower viaduct base (matches island lower base #8C6249)
    const baseProfile = [
      [-0.64, -0.15],
      [0.64, -0.15],
      [0.56, -0.36],
      [-0.56, -0.36],
    ];
    const bBaseGeo = createExtrudedRibbon(curve, baseProfile, segs);

    // 3. Warm recessed gravel/ballast bed down the center
    const ballastProfile = [
      [-0.45, 0.025],
      [0.45, 0.025],
      [0.49, 0.0],
      [-0.49, 0.0],
    ];
    const balGeo = createExtrudedRibbon(curve, ballastProfile, segs);

    // 4. Raised sculpted stone side curbs (left & right parapets)
    const leftCurbProfile = [
      [-0.65, 0.09],
      [-0.54, 0.09],
      [-0.52, 0.0],
      [-0.67, 0.0],
    ];
    const rightCurbProfile = [
      [0.54, 0.09],
      [0.65, 0.09],
      [0.67, 0.0],
      [0.52, 0.0],
    ];
    const lCurbGeo = createExtrudedRibbon(curve, leftCurbProfile, segs);
    const rCurbGeo = createExtrudedRibbon(curve, rightCurbProfile, segs);

    // 5. Two crisp polished metallic-gray rails sitting flush on the sleepers
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i <= 180; i++) {
      const t = i / 180;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const side = new THREE.Vector3().crossVectors(tan, up).normalize();

      leftPts.push(
        pt.clone().addScaledVector(side, -railOffset).add(new THREE.Vector3(0, 0.095, 0))
      );
      rightPts.push(
        pt.clone().addScaledVector(side, railOffset).add(new THREE.Vector3(0, 0.095, 0))
      );
    }

    const lRailGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(leftPts),
      segs,
      0.028,
      8,
      false
    );
    const rRailGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(rightPts),
      segs,
      0.028,
      8,
      false
    );

    // 6. Instanced wooden railway sleepers (ties)
    const sList = [];
    for (let i = 0; i < SLEEPER_COUNT; i++) {
      const t = i / (SLEEPER_COUNT - 1);
      const pos = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const rotY = Math.atan2(tan.x, tan.z);
      sList.push({ pos, rotY });
    }

    // 7. Evenly spaced two-tone beveled stone bridge pillars along the entire viaduct
    const pillarList = [];
    const pillarStep = 0.04;
    for (let t = 0.02; t <= 0.98; t += pillarStep) {
      const pos = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      pillarList.push({
        pos: [pos.x, pos.y - 1.62, pos.z],
        rotY: Math.atan2(tan.x, tan.z),
      });
    }

    // Dead-end buffer stoppers at the starting tail (t = 0.004) and final terminus end (t = 0.996)
    const startPt = curve.getPointAt(0.004);
    const startTan = curve.getTangentAt(0.004).normalize();
    const endPt = curve.getPointAt(0.996);
    const endTan = curve.getTangentAt(0.996).normalize();
    const bufferStops = [
      { pos: [startPt.x, startPt.y + 0.06, startPt.z], rotY: Math.atan2(startTan.x, startTan.z) },
      { pos: [endPt.x, endPt.y + 0.06, endPt.z], rotY: Math.atan2(endTan.x, endTan.z) + Math.PI },
    ];

    // 8. Trackside signal boxes & crossing signs
    const envTs = [0.14, 0.33, 0.53, 0.73, 0.9];
    const envProps = envTs.map((t, idx) => {
      const pos = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const side = new THREE.Vector3().crossVectors(tan, up).normalize();
      // Place the 2nd signal (idx === 2, after Vertex) on the opposite side of the track
      const dir = idx === 2 ? -1 : idx % 2 === 0 ? 1 : -1;
      const propPos = pos.clone().addScaledVector(side, dir * 1.55);
      return {
        pos: [propPos.x, propPos.y - 0.15, propPos.z],
        type: idx % 2 === 0 ? 'signal' : 'crossing',
        signalImage: idx === 0 ? signal1Img : './stations/signal.png',
        rotY: Math.atan2(tan.x, tan.z),
      };
    });

    return {
      creamDeckGeo: cDeckGeo,
      brownBaseGeo: bBaseGeo,
      ballastGeo: balGeo,
      leftCurbGeo: lCurbGeo,
      rightCurbGeo: rCurbGeo,
      leftRailGeo: lRailGeo,
      rightRailGeo: rRailGeo,
      sleeperTransforms: sList,
      pillars: pillarList,
      bufferStops,
      propsAlongTrack: envProps,
    };
  }, [curve]);

  // Populate InstancedMesh matrices for wooden railway sleepers
  useLayoutEffect(() => {
    if (!sleeperMeshRef.current) return;
    const dummy = new THREE.Object3D();
    sleeperTransforms.forEach((item, idx) => {
      dummy.position.set(item.pos.x, item.pos.y + 0.048, item.pos.z);
      dummy.rotation.set(0, item.rotY, 0);
      dummy.updateMatrix();
      sleeperMeshRef.current.setMatrixAt(idx, dummy.matrix);
    });
    sleeperMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [sleeperTransforms]);

  return (
    <group name="chennai-railroad-spline">
      {/* Two-Tone Handcrafted Clay Viaduct (Cream Top + Earth-Brown Lower Base) */}
      <mesh geometry={creamDeckGeo} receiveShadow castShadow>
        <meshStandardMaterial color="#F4E9D8" {...CLAY_PROPS} />
      </mesh>
      <mesh geometry={brownBaseGeo} receiveShadow castShadow>
        <meshStandardMaterial color="#8C6249" {...CLAY_PROPS} />
      </mesh>

      {/* Warm Gravel Ballast Strip */}
      <mesh geometry={ballastGeo} receiveShadow>
        <meshStandardMaterial color="#D8C2A6" roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Raised Sculpted Side Curbs / Parapets */}
      <mesh geometry={leftCurbGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#EADBC6" {...CLAY_PROPS} />
      </mesh>
      <mesh geometry={rightCurbGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#EADBC6" {...CLAY_PROPS} />
      </mesh>

      {/* Instanced Walnut Wooden Railway Sleepers (Ties) */}
      <instancedMesh
        ref={sleeperMeshRef}
        args={[null, null, SLEEPER_COUNT]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.78, 0.055, 0.13]} />
        <meshStandardMaterial color="#85583D" {...CLAY_PROPS} />
      </instancedMesh>

      {/* Two Sleek Metallic-Gray Steel Rails */}
      <mesh geometry={leftRailGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#7A828A" roughness={0.32} metalness={0.65} />
      </mesh>
      <mesh geometry={rightRailGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#7A828A" roughness={0.32} metalness={0.65} />
      </mesh>

      {/* Heavy Realistic Clay Dead-End Railway Buffer Stoppers at Tail & Terminus */}
      {bufferStops.map((stop, idx) => (
        <group key={idx} position={stop.pos} rotation={[0, stop.rotY, 0]} scale={1.32}>
          {/* Heavy Concrete Anchor Block Capping the End of the Viaduct */}
          <RoundedBox
            args={[1.02, 0.34, 0.52]}
            radius={0.04}
            smoothness={3}
            position={[0, 0.14, -0.18]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#D5C3AC" {...CLAY_PROPS} />
          </RoundedBox>
          <RoundedBox
            args={[0.96, 0.16, 0.42]}
            radius={0.03}
            smoothness={3}
            position={[0, 0.36, -0.2]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#C3AF96" {...CLAY_PROPS} />
          </RoundedBox>

          {/* Heavy Angled Steel A-Frame Rail Trusses */}
          {[-0.26, 0.26].map((x, i) => (
            <group key={i} position={[x, 0, 0]}>
              <mesh position={[0, 0.32, -0.1]} rotation={[0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.09, 0.72, 0.1]} />
                <meshStandardMaterial color="#3E3A37" {...CLAY_PROPS} />
              </mesh>
              <mesh position={[0, 0.32, 0.22]} rotation={[-0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.09, 0.72, 0.1]} />
                <meshStandardMaterial color="#3E3A37" {...CLAY_PROPS} />
              </mesh>
              {/* Rail Clamp Base */}
              <RoundedBox args={[0.16, 0.08, 0.56]} radius={0.02} position={[0, 0.04, 0.08]} castShadow>
                <meshStandardMaterial color="#2B2927" {...CLAY_PROPS} />
              </RoundedBox>
            </group>
          ))}

          {/* Steel Cross-Brace */}
          <mesh position={[0, 0.26, 0.06]} castShadow>
            <boxGeometry args={[0.62, 0.07, 0.07]} />
            <meshStandardMaterial color="#4A4542" {...CLAY_PROPS} />
          </mesh>

          {/* Large Chunky Terracotta-Red Main Bumper Beam */}
          <RoundedBox
            args={[1.04, 0.32, 0.2]}
            radius={0.04}
            smoothness={3}
            position={[0, 0.54, 0.1]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#B84A39" {...CLAY_PROPS} />
          </RoundedBox>

          {/* Cream & Mustard Caution Bands on Bumper Face */}
          <mesh position={[0, 0.54, 0.205]}>
            <boxGeometry args={[0.92, 0.12, 0.02]} />
            <meshStandardMaterial color="#FFF8EE" {...CLAY_PROPS} />
          </mesh>
          {[-0.3, 0, 0.3].map((x, i) => (
            <mesh key={i} position={[x, 0.54, 0.215]}>
              <boxGeometry args={[0.14, 0.12, 0.02]} />
              <meshStandardMaterial color="#F6C343" {...CLAY_PROPS} />
            </mesh>
          ))}

          {/* Twin Heavy Hydraulic Buffer Pistons & Circular Rubber Pads */}
          {[-0.27, 0.27].map((x, i) => (
            <group key={i} position={[x, 0.54, 0.25]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.065, 0.08, 0.14, 12]} />
                <meshStandardMaterial color="#595450" roughness={0.45} metalness={0.4} />
              </mesh>
              <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />
                <meshStandardMaterial color="#2B2927" {...CLAY_PROPS} />
              </mesh>
            </group>
          ))}

          {/* Classic Glowing Red End-of-Line Stop Lantern on Top */}
          <group position={[0, 0.82, 0.08]}>
            <mesh position={[0, -0.08, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.05, 0.14, 10]} />
              <meshStandardMaterial color="#2B2927" {...CLAY_PROPS} />
            </mesh>
            <RoundedBox args={[0.18, 0.22, 0.16]} radius={0.03} castShadow>
              <meshStandardMaterial color="#2B2927" {...CLAY_PROPS} />
            </RoundedBox>
            <mesh position={[0, 0, 0.085]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial
                color="#EF4444"
                emissive="#EF4444"
                emissiveIntensity={1.8}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* Two-Tone Beveled Stone Bridge Pillars */}
      {pillars.map((p, idx) => (
        <group key={idx} position={p.pos} rotation={[0, p.rotY, 0]}>
          {/* Top Capital */}
          <RoundedBox
            args={[1.34, 0.24, 0.88]}
            radius={0.05}
            smoothness={3}
            position={[0, 1.18, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#E6D6BE" {...CLAY_PROPS} />
          </RoundedBox>
          {/* Terracotta Trim Collar */}
          <RoundedBox
            args={[1.08, 0.14, 0.72]}
            radius={0.03}
            smoothness={2}
            position={[0, 0.98, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#B84A39" {...CLAY_PROPS} />
          </RoundedBox>
          {/* Main Stone Column */}
          <RoundedBox
            args={[0.9, 2.25, 0.64]}
            radius={0.06}
            smoothness={3}
            position={[0, -0.12, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#D5C3AC" {...CLAY_PROPS} />
          </RoundedBox>
          {/* Earth-Brown Base Plinth */}
          <RoundedBox
            args={[1.18, 0.3, 0.88]}
            radius={0.05}
            smoothness={3}
            position={[0, -1.28, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#8C6249" {...CLAY_PROPS} />
          </RoundedBox>
        </group>
      ))}

      {/* Trackside Signal Sprites & Crossing Signs */}
      {propsAlongTrack.map((item, idx) => (
        <group key={idx} position={item.pos} rotation={[0, item.rotY, 0]}>
          {item.type === 'signal' ? (
            <FloatingProp phase={idx * 1.4}>
              <IsometricSprite
                imagePath={item.signalImage}
                width={2.1}
                offsetY={0.95}
              />
            </FloatingProp>
          ) : (
            <>
              <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.7, 0.55, 0.45, 14]} />
                <meshStandardMaterial color="#8C6249" {...CLAY_PROPS} />
              </mesh>
              <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.72, 0.72, 0.14, 14]} />
                <meshStandardMaterial color="#F4E9D8" {...CLAY_PROPS} />
              </mesh>
              <group position={[0, 0.1, 0]}>
                <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.04, 0.04, 1.4, 10]} />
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
            </>
          )}
        </group>
      ))}
    </group>
  );
}
