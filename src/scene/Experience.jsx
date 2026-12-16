import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';

import TrackSpline, { createChennaiTrackCurve } from './TrackSpline.jsx';
import Train from './Train.jsx';
import PilotCharacter from './PilotCharacter.jsx';
import TracksideBenches from './TracksideBenches.jsx';
import AmbientSkyProps from './AmbientSkyProps.jsx';
import MasStation from './stations/MasStation.jsx';
import AboutDepot from './stations/AboutDepot.jsx';
import VertexStation from './stations/VertexStation.jsx';
import SmartChefStation from './stations/SmartChefStation.jsx';
import ShowreelStation from './stations/ShowreelStation.jsx';
import TerminusStation from './stations/TerminusStation.jsx';
import { CLAY } from './StationIsland.jsx';

/**
 * Sparse minimalist clay clouds drifting slowly only at the outer edges/high sky
 */
function EdgeClouds() {
  const groupRef = useRef();
  const clouds = useMemo(
    () => [
      { pos: [-14, 9, -6], scale: 1.15, speed: 0.14 },
      { pos: [26, 10, -24], scale: 1.3, speed: -0.11 },
      { pos: [-16, 10.5, -44], scale: 1.05, speed: 0.13 },
      { pos: [28, 9.5, -62], scale: 1.25, speed: -0.12 },
      { pos: [-15, 11, -82], scale: 1.1, speed: 0.15 },
      { pos: [24, 10, -98], scale: 1.2, speed: -0.1 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((cloud, idx) => {
      const c = clouds[idx];
      cloud.position.x = c.pos[0] + Math.sin(t * c.speed + idx) * 1.4;
      cloud.position.y = c.pos[1] + Math.cos(t * 0.4 + idx) * 0.25;
    });
  });

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <group key={idx} position={c.pos} scale={c.scale}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.75, 12, 12]} />
            <meshStandardMaterial color="#FFFBF4" {...CLAY} />
          </mesh>
          <mesh position={[0.65, -0.12, 0.1]}>
            <sphereGeometry args={[0.55, 12, 12]} />
            <meshStandardMaterial color="#FFFBF4" {...CLAY} />
          </mesh>
          <mesh position={[-0.6, -0.14, -0.05]}>
            <sphereGeometry args={[0.52, 12, 12]} />
            <meshStandardMaterial color="#FFFBF4" {...CLAY} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Isometric OrthographicCamera Rig:
 * ~35.264° elevation, 45° azimuth ([+D, +D, +D] offset from target).
 * Follows the train smoothly via THREE.MathUtils.damp() + subtle mouse parallax.
 */
function IsometricCameraRig({ curve, scrollProgressRef, smoothProgressRef }) {
  const { camera, size } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0.5, 0));
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useFrame((_, delta) => {
    // Smoothly damp scroll progress for 60 FPS cinematic scrubbing
    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      scrollProgressRef.current,
      5.5,
      delta
    );

    const t = THREE.MathUtils.clamp(0.05 + smoothProgressRef.current * 0.91, 0.04, 0.96);
    const trainPos = curve.getPointAt(t);

    // Offset target slightly so island sits nicely centered between left headline & right ticket
    const desiredTargetX = trainPos.x - 0.6 + mouseRef.current.x * 0.45;
    const desiredTargetY = trainPos.y + 0.65 - mouseRef.current.y * 0.25;
    const desiredTargetZ = trainPos.z - 1.2;

    targetRef.current.x = THREE.MathUtils.damp(targetRef.current.x, desiredTargetX, 4.5, delta);
    targetRef.current.y = THREE.MathUtils.damp(targetRef.current.y, desiredTargetY, 4.5, delta);
    targetRef.current.z = THREE.MathUtils.damp(targetRef.current.z, desiredTargetZ, 4.5, delta);

    // True isometric direction: (+1, +1, +1) gives 45° azimuth and 35.264° elevation
    const dist = 24;
    camera.position.set(
      targetRef.current.x + dist,
      targetRef.current.y + dist,
      targetRef.current.z + dist
    );
    camera.lookAt(targetRef.current);

    // Responsive zoom: pull out on screens < 768px so islands fit cleanly
    const targetZoom = size.width < 768 ? 34 : size.width < 1100 ? 48 : 60;
    if (Math.abs(camera.zoom - targetZoom) > 0.1) {
      camera.zoom = THREE.MathUtils.damp(camera.zoom, targetZoom, 6, delta);
      camera.updateProjectionMatrix();
    }
  });

  return (
    <OrthographicCamera
      makeDefault
      position={[24, 24.5, 24]}
      zoom={size.width < 768 ? 34 : 60}
      near={-80}
      far={220}
    />
  );
}

function SceneContent({ scrollProgressRef }) {
  const curve = useMemo(() => createChennaiTrackCurve(), []);
  const smoothProgressRef = useRef(0);

  return (
    <>
      <IsometricCameraRig
        curve={curve}
        scrollProgressRef={scrollProgressRef}
        smoothProgressRef={smoothProgressRef}
      />

      {/* Warm Sunlit HDRI Studio Lighting — Matches Chennai Central Palette */}
      <Environment preset="sunset" environmentIntensity={0.45} />

      <ambientLight intensity={0.42} color="#FFF3E0" />
      <hemisphereLight args={['#FFF2DC', '#B88B68', 0.48]} />
      <directionalLight
        position={[18, 32, 20]}
        intensity={1.38}
        color="#FFEAD0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-110}
        shadow-bias={-0.0005}
        shadow-radius={2}
      />
      <directionalLight position={[-18, 14, -10]} intensity={0.32} color="#CBE9FA" />

      {/* Continuous Elevated Clay & Wood Viaduct */}
      <TrackSpline curve={curve} />

      {/* Floating Station Character Cameos (Vertex, Smart Chef, Showreel) */}
      <TracksideBenches />

      {/* Moving Vintage Chennai EMU Train */}
      <Train curve={curve} smoothProgressRef={smoothProgressRef} />

      {/* Mini-Krishnakanth 3D Clay Character — Bottom-Left Corner Under KRISHNAKANTH */}
      <PilotCharacter position={[-11.45, 0.38, 12.15]} baseRotationY={0.78} targetHeight={5.4} />

      {/* 6 Interconnected Floating Clay Stations */}
      <MasStation />
      <AboutDepot />
      <VertexStation />
      <SmartChefStation />
      <ShowreelStation />
      <TerminusStation />

      {/* Sliced Clay Clouds, Balloons, Birds, Paper Planes & Mini Waterfall Islands from BG.png */}
      <AmbientSkyProps />
    </>
  );
}

const Experience = React.memo(function Experience({ scrollProgressRef }) {
  return (
    <div className="fixed inset-0 z-0 sky-backdrop">
      <Canvas
        shadows
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.98,
        }}
      >
        <SceneContent scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
});

export default Experience;
