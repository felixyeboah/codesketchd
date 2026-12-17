# CodeSketch promo

A **34.5-second, 1080p Remotion launch film** (`CodeSketchPromo` / `src/PromoV2.tsx`, `1035` frames @ `30fps`) showcasing the full 11-section platform: all 9 languages, the on-demand 3-step Learning Journey modal, interactive visual lessons, all 7 engineering pillars in a rapid montage, a dark-mode `⌘K` + Practice Arena beat, tailored capstones, and the unified Progress Hub.

*(The original 57-second v1 film remains available as `CodeSketchPromoV1`.)*

## Refresh after UI changes

1. Build the site from the repo root:
   `npm run build`
2. Capture fresh 2× screenshots and regenerate the ambient audio bed (from `promo/`):
   `node scripts/capture-v2.mjs`
   `node scripts/gen-bed.mjs`
3. Preview in Remotion Studio or render the MP4:
   `npm run dev`
   `npx remotion render CodeSketchPromo out/codesketch-promo.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p`
