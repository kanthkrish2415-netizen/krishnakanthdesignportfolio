# Project: Krishnakanth 3D Clay Train Portfolio

## Core Rules
- **Visual Style:** Clean, airy, sunlit clay isometric aesthetic (matte materials: roughness ~0.82, metalness ~0.05). Never make the scene cluttered, dark, or cramped.
- **Environment:** Soft cream-to-sky-blue gradient sky with sparse, gentle floating clay clouds.
- **Tech Stack:** React + Vite + Tailwind CSS + Three.js (`@react-three/fiber`, `@react-three/drei`) + Lenis smooth scroll.
- **Camera & Train:** True isometric `OrthographicCamera` following one consistent vintage red-and-cream Chennai EMU train along a single `CatmullRomCurve3` track.
- **Performance:** Keep 3D geometry lightweight and 60 FPS on standard laptops. Always maintain the `SKIP JOURNEY` 2D classic view toggle for recruiters.
- **Asset Slots:** Keep all 3D models modular with `.glb` drop-in support in `/public/models/` and clean procedural fallbacks.
- **Content:** Keep all portfolio copy, links, and media URLs centralized in `src/data/portfolioData.js`.
