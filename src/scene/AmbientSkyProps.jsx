import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard } from '@react-three/drei';
import * as THREE from 'three';
import bgSheetImg from '../../images/BG.png';
import customHill1Img from '../../images/Gemini_Generated_Image_6y0sd16y0sd16y0s.png';
import customHill2Img from '../../images/Gemini_Generated_Image_tn1d58tn1d58tn1d.png';
import { IsometricSprite } from './StationIsland.jsx';

/**
 * Normalized [x, y, w, h] crop regions from `images/BG.png`
 */
const SPRITE_REGIONS = {
  cloudBig1: [0.145, 0.13, 0.175, 0.21],
  cloudBig2: [0.525, 0.08, 0.135, 0.16],
  cloudSmall: [0.445, 0.30, 0.07, 0.10],
  balloon1: [0.285, 0.365, 0.035, 0.085],
  birds1: [0.335, 0.18, 0.08, 0.08],
  paperPlane: [0.56, 0.27, 0.13, 0.095],
  waterfallIsland: [0.405, 0.59, 0.095, 0.17],
  greenIslandBalloon: [0.636, 0.38, 0.044, 0.12],
};

/**
 * Curated placements along the outer margins of the 6-station journey
 * (keeps the center viewport & all stations clean and unobstructed)
 */
const PLACEMENTS = [
  // Around Station 00 (Chennai Central)
  { sprite: 'cloudBig1', pos: [-14.5, 6.2, -10.5], width: 5.4, driftX: 0.6, speed: 0.25 },
  { sprite: 'birds1', pos: [5.5, 6.8, -9.0], width: 3.0, driftX: 0.9, speed: 0.45 },
  { sprite: 'balloon1', pos: [11.5, 5.4, -3.5], width: 2.65, driftY: 0.35, speed: 0.55 },

  // Around Station 01 (Pilot Depot)
  { sprite: 'paperPlane', pos: [4.5, 6.2, -19.5], width: 4.2, driftX: 0.8, speed: 0.38 },
  { sprite: 'cloudBig2', pos: [25.5, 6.0, -21.5], width: 5.0, driftX: -0.5, speed: 0.22 },

  // Around Station 02 (Vertex)
  { sprite: 'cloudSmall', pos: [-14.2, 6.5, -39.5], width: 3.2, driftX: 0.5, speed: 0.28 },
  { sprite: 'birds1', pos: [-11.5, 7.2, -26.5], width: 2.8, driftX: 0.85, speed: 0.42 },

  // Around Station 03 (Smart Chef)
  { sprite: 'cloudBig1', pos: [26.8, 6.6, -61.5], width: 5.2, driftX: -0.55, speed: 0.24 },
  { sprite: 'balloon1', pos: [2.5, 6.2, -58.5], width: 2.7, driftY: 0.32, speed: 0.52 },

  // Around Station 04 (Showreel) — paper plane replaced by custom treehouse hill below
  { sprite: 'cloudBig2', pos: [11.5, 6.8, -81.5], width: 5.0, driftX: -0.5, speed: 0.23 },
  { sprite: 'birds1', pos: [-12.5, 7.4, -89.5], width: 3.0, driftX: -0.8, speed: 0.44, flipX: true },

  // Around Station 05 (Terminus)
  { sprite: 'cloudBig1', pos: [-37.5, 6.5, -116.5], width: 5.4, driftX: 0.5, speed: 0.22 },
  { sprite: 'balloon1', pos: [-32.5, 5.8, -99.5], width: 2.75, driftY: 0.35, speed: 0.5 },
];

function DriftingProp({ texData, placement, idx }) {
  const ref = useRef();
  const height = placement.width / texData.aspect;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const dx = placement.driftX ? Math.sin(t * placement.speed + idx * 1.3) * placement.driftX : 0;
    const dy = placement.driftY
      ? Math.sin(t * placement.speed + idx * 1.7) * placement.driftY
      : Math.cos(t * 0.45 + idx) * 0.12;
    ref.current.position.set(
      placement.pos[0] + dx,
      placement.pos[1] + dy,
      placement.pos[2]
    );
  });

  return (
    <group ref={ref} position={placement.pos}>
      <Billboard follow>
        <mesh scale={[placement.flipX ? -1 : 1, 1, 1]}>
          <planeGeometry args={[placement.width, height]} />
          <meshBasicMaterial
            map={texData.tex}
            transparent
            alphaTest={0.04}
            toneMapped={false}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

export default function AmbientSkyProps() {
  const [slicedTextures, setSlicedTextures] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const created = [];

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const result = {};

      Object.entries(SPRITE_REGIONS).forEach(([key, [rx, ry, rw, rh]]) => {
        const sx = Math.round(rx * img.width);
        const sy = Math.round(ry * img.height);
        const sw = Math.max(1, Math.round(rw * img.width));
        const sh = Math.max(1, Math.round(rh * img.height));

        // Cap each individual sliced prop to max 384px for ultra-fast loading & tiny VRAM
        const MAX_DIM = 384;
        const scale = Math.min(1, MAX_DIM / Math.max(sw, sh));
        const cw = Math.max(1, Math.round(sw * scale));
        const ch = Math.max(1, Math.round(sh * scale));

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);

        const imgData = ctx.getImageData(0, 0, cw, ch);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          const sat = maxC - minC;

          if (minC > 246 && sat < 14) {
            data[i + 3] = 0;
          } else if (minC > 234 && sat < 20) {
            data[i + 3] = Math.max(0, Math.min(255, Math.round(((246 - minC) / 12) * 255)));
          }
        }
        ctx.putImageData(imgData, 0, 0);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        created.push(tex);

        result[key] = { tex, aspect: cw / ch };
      });

      setSlicedTextures(result);
    };
    img.src = bgSheetImg;

    return () => {
      cancelled = true;
      created.forEach((t) => t.dispose());
    };
  }, []);

  if (!slicedTextures) return null;

  return (
    <group name="ambient-sky-props">
      {PLACEMENTS.map((p, idx) => {
        const texData = slicedTextures[p.sprite];
        if (!texData) return null;
        return <DriftingProp key={idx} texData={texData} placement={p} idx={idx} />;
      })}

      {/* Custom High-Craft Floating Hills — Each Used Once */}
      <group position={[-15.2, 5.2, -74.5]}>
        <IsometricSprite imagePath={customHill2Img} width={6.8} offsetY={0} />
      </group>
      <group position={[-8.5, 2.2, -104.5]}>
        <IsometricSprite imagePath={customHill1Img} width={7.4} offsetY={0} />
      </group>
    </group>
  );
}
