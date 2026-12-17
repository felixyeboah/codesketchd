# CodeSketch promo

A **71.7-second, 1080p Remotion video** (`CodeSketchPromo` / `src/Promo.tsx`, `2152` frames @ `30fps`) in CodeSketch’s classic multiplayer-cursor format: kinetic headline cards between smooth camera pans over real 2× screenshots, updated with all **9 languages** (including C++ & Zig), the **on-demand 3-step Learning Journey modal**, **engineering pillars**, and the **Practice Arena**.

*(An alternate 34.5-second floating-stage cut is also available as `CodeSketchPromoV2`.)*

## Refresh after UI changes

1. Build and serve the site from the repo root:
   `npm run build && npx vite preview` (http://localhost:4173)
2. Capture fresh 2× screenshots and exact click targets (from `promo/`):
   `node scripts/capture.mjs [base-url]`
   Writes `public/shots/*.png` (2880 px wide at 2×) and `src/shots.json`.
3. Preview in Remotion Studio or render the MP4:
   `npm run dev`
   `npx remotion render CodeSketchPromo out/codesketch-promo.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p`
