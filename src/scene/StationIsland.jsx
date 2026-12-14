import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, ContactShadows, RoundedBox, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export const CLAY = {
  roughness: 0.78,
  metalness: 0.04,
};

/**
 * Auto-Normalizing GLB Loader:
 * Automatically centers any dropped .glb on X/Z, aligns its bottom flush to y = 0,
 * scales it uniformly to fit `targetSize`, and enables castShadow + receiveShadow on all meshes.
 */
function LoadedGLB({ url, targetSize = 5.5 }) {
  const { scene } = useGLTF(url);

  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            m.roughness = Math.max(m.roughness ?? 0.82, 0.78);
            m.metalness = Math.min(m.metalness ?? 0.05, 0.06);
            m.envMapIntensity = 0.9;
            m.needsUpdate = true;
          });
        }
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scaleFactor = targetSize / maxDim;

    clone.scale.setScalar(scaleFactor);
    clone.position.set(
      -center.x * scaleFactor,
      -box.min.y * scaleFactor,
      -center.z * scaleFactor
    );
    return clone;
  }, [scene, targetSize]);

  return <primitive object={normalized} />;
}

export function HybridModel({ modelPath, targetSize = 5.5, fallback }) {
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    if (!modelPath) return;
    let active = true;
    fetch(modelPath, { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (!ct.includes('text/html')) {
            setHasModel(true);
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [modelPath]);

  if (hasModel) {
    return <LoadedGLB url={modelPath} targetSize={targetSize} />;
  }
  return fallback;
}

/**
 * Creates a chunky, softly beveled rounded-rectangle (squircle) clay slab
 * matching the handcrafted miniature island bases in the mockups.
 */
function createRoundedSlabGeometry(width, depth, radius, thickness, bevel = 0.14) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -depth / 2;
  const r = Math.min(radius, width / 2 - 0.05, depth / 2 - 0.05);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + depth - r);
  shape.quadraticCurveTo(x + width, y + depth, x + width - r, y + depth);
  shape.lineTo(x + r, y + depth);
  shape.quadraticCurveTo(x, y + depth, x, y + depth - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

/**
 * Premium Two-Tone Beveled Clay Island Platform:
 * Creamy off-white rounded top slab (#F4E9D8), warm caramel mid-band (#C69774),
 * and rich earth-brown lower base (#8C6249), with soft ContactShadows underneath.
 */
/**
 * 2.5D Isometric Sprite Renderer:
 * Loads a crisp isometric render on a white background, smoothly keys out the white
 * background with anti-aliased edge feathering, and displays it on a camera-facing
 * Billboard inside the 3D scene so the 3D train & track glide right in front of it!
 */
export function IsometricSprite({ imagePath, width = 8.2, offsetY = 1.65 }) {
  const [textureData, setTextureData] = useState(null);

  useEffect(() => {
    if (!imagePath) return;
    let cancelled = false;
    let createdTex = null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;

      // Downscale oversized PNGs to max 1024px so CPU white-keying is 8x faster
      // and WebGL GPU VRAM stays tiny (prevents WebGL context loss / blank screen!)
      const MAX_DIM = 1024;
      const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Smoothly remove pure white background with soft edge feathering
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const sat = maxC - minC;

        if (minC > 246 && sat < 14) {
          data[i + 3] = 0;
        } else if (minC > 232 && sat < 20) {
          const alpha = Math.max(0, Math.min(255, Math.round(((246 - minC) / 14) * 255)));
          data[i + 3] = alpha;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      createdTex = tex;

      setTextureData({ tex, aspect: w / h });
    };
    img.src = imagePath;

    return () => {
      cancelled = true;
      if (createdTex) createdTex.dispose();
    };
  }, [imagePath]);

  if (!textureData) return null;

  const height = width / textureData.aspect;

  return (
    <Billboard position={[0, offsetY, 0]} follow lockX={false} lockY={false} lockZ={false}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          map={textureData.tex}
          transparent
          alphaTest={0.05}
          toneMapped={false}
          depthWrite
        />
      </mesh>
    </Billboard>
  );
}

export default function StationIsland({
  position = [0, 0, 0],
  radiusX = 3.8,
  radiusZ = 3.4,
  modelPath,
  imagePath,
  imageWidth = 8.4,
  imageOffsetY = 1.65,
  disableHover = false,
  disableFloat = false,
  children,
}) {
  const islandGroupRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Deterministic phase offset per island so stations float asynchronously
  const floatPhase = useMemo(
    () => (position[0] * 0.37 + position[2] * 0.23) % (Math.PI * 2),
    [position]
  );

  useFrame((state, delta) => {
    if (!islandGroupRef.current) return;
    const t = state.clock.elapsedTime;
    const baseFloatY = disableFloat ? 0 : Math.sin(t * 1.15 + floatPhase) * 0.08;
    const targetY = baseFloatY + (!disableHover && hovered ? 0.14 : 0);
    const targetScale = !disableHover && hovered ? 1.035 : 1.0;

    islandGroupRef.current.position.y = THREE.MathUtils.damp(
      islandGroupRef.current.position.y,
      targetY,
      5,
      delta
    );
    islandGroupRef.current.rotation.z = disableFloat
      ? 0
      : Math.sin(t * 0.7 + floatPhase) * 0.012;
    const s = THREE.MathUtils.damp(islandGroupRef.current.scale.x, targetScale, 6, delta);
    islandGroupRef.current.scale.setScalar(s);
  });

  const { topGeo, midGeo, baseGeo } = useMemo(() => {
    const w = radiusX * 1.85;
    const d = radiusZ * 1.85;
    const r = Math.min(w, d) * 0.28;
    return {
      topGeo: createRoundedSlabGeometry(w, d, r, 0.24, 0.14),
      midGeo: createRoundedSlabGeometry(w * 0.985, d * 0.985, r * 0.96, 0.22, 0.12),
      baseGeo: createRoundedSlabGeometry(w * 0.95, d * 0.95, r * 0.92, 0.52, 0.16),
    };
  }, [radiusX, radiusZ]);

  return (
    <group position={position}>
      <group
        ref={islandGroupRef}
        onPointerOver={(e) => {
          if (disableHover) return;
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          if (disableHover) return;
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {imagePath ? (
          <IsometricSprite
            imagePath={imagePath}
            width={imageWidth}
            offsetY={imageOffsetY}
          />
        ) : (
          <HybridModel
            modelPath={modelPath}
            targetSize={Math.max(radiusX, radiusZ) * 1.65}
            fallback={
              <group>
                {/* Rich Earth-Brown Lower Base */}
                <mesh geometry={baseGeo} position={[0, -0.52, 0]} receiveShadow castShadow>
                  <meshStandardMaterial color="#8C6249" {...CLAY} />
                </mesh>

                {/* Warm Caramel Mid-Layer */}
                <mesh geometry={midGeo} position={[0, -0.18, 0]} receiveShadow castShadow>
                  <meshStandardMaterial color="#C69774" {...CLAY} />
                </mesh>

                {/* Creamy Off-White Beveled Top Slab */}
                <mesh geometry={topGeo} position={[0, 0.06, 0]} receiveShadow castShadow>
                  <meshStandardMaterial color="#F4E9D8" {...CLAY} />
                </mesh>

                {/* Diorama Content resting flush on top slab */}
                <group position={[0, 0.3, 0]}>{children}</group>
              </group>
            }
          />
        )}
      </group>

      {/* Soft Grounded ContactShadows (hidden for 2.5D sprites that already have baked shadows) */}
      {!imagePath && (
        <ContactShadows
          position={[0, -0.96, 0]}
          opacity={0.35}
          scale={Math.max(radiusX, radiusZ) * 3.2}
          blur={2.4}
          far={3.8}
          color="#6B4B38"
        />
      )}
    </group>
  );
}

/**
 * Sculpted Multi-Cluster Clay Tree
 */
export function ClayTree({ position = [0, 0, 0], scale = 1, color = '#6F9948' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.11, 0.68, 10]} />
        <meshStandardMaterial color="#7C523B" {...CLAY} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <sphereGeometry args={[0.36, 14, 14]} />
        <meshStandardMaterial color={color} {...CLAY} />
      </mesh>
      <mesh position={[0.18, 0.72, 0.12]} castShadow>
        <sphereGeometry args={[0.24, 12, 12]} />
        <meshStandardMaterial color="#82AB54" {...CLAY} />
      </mesh>
      <mesh position={[-0.16, 0.74, -0.1]} castShadow>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#5E873C" {...CLAY} />
      </mesh>
    </group>
  );
}

export function ClayBush({ position = [0, 0, 0], scale = 1, color = '#7BA34F' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.16, 0]} castShadow>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color={color} {...CLAY} />
      </mesh>
      <mesh position={[0.17, 0.12, 0.08]} castShadow>
        <sphereGeometry args={[0.15, 10, 10]} />
        <meshStandardMaterial color="#91B860" {...CLAY} />
      </mesh>
      <mesh position={[-0.14, 0.11, -0.06]} castShadow>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#658E3F" {...CLAY} />
      </mesh>
    </group>
  );
}

/**
 * Curved Tropical Chennai Palm Tree with Layered Fronds & Coconuts
 */
export function ClayPalm({ position = [0, 0, 0], scale = 1 }) {
  const fronds = [0, 1, 2, 3, 4, 5, 6];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.28, 0]} rotation={[0.06, 0, 0.04]} castShadow>
        <cylinderGeometry args={[0.09, 0.12, 0.56, 10]} />
        <meshStandardMaterial color="#8C6249" {...CLAY} />
      </mesh>
      <mesh position={[0.04, 0.76, 0.03]} rotation={[0.1, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.07, 0.095, 0.52, 10]} />
        <meshStandardMaterial color="#996D52" {...CLAY} />
      </mesh>
      <mesh position={[0.09, 1.18, 0.07]} rotation={[0.12, 0, 0.1]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.42, 10]} />
        <meshStandardMaterial color="#8C6249" {...CLAY} />
      </mesh>

      <group position={[0.12, 1.32, 0.1]}>
        <mesh position={[0.07, -0.05, 0.04]} castShadow>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#6B442A" {...CLAY} />
        </mesh>
        <mesh position={[-0.06, -0.06, 0.05]} castShadow>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#6B442A" {...CLAY} />
        </mesh>
        {fronds.map((i) => {
          const a = (i / fronds.length) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, a, 0]}>
              <RoundedBox
                args={[0.68, 0.055, 0.2]}
                radius={0.025}
                smoothness={3}
                position={[0.34, 0.02, 0]}
                rotation={[0, 0, -0.32]}
                castShadow
              >
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#5E8C42' : '#6E9F4D'}
                  {...CLAY}
                />
              </RoundedBox>
            </group>
          );
        })}
      </group>
    </group>
  );
}
