# CodeSketch promo

A 57-second Remotion video: kinetic headlines between camera moves over real
screenshots of the site, with course cursors clicking through each feature.

## Refresh after UI changes

1. Build and serve the site from the repo root:
   `npm run build && npx vite preview` (http://localhost:4173)
2. Capture the screenshots and click targets:
   `node scripts/capture.mjs [base-url]`
   This writes `public/shots/*.png` (1440 px wide at 2×) and `src/shots.json`,
   the centre of every control a cursor clicks. Set `CHROME_PATH` if Playwright
   can't find a Chromium.
3. Preview with `npm run dev`, then render:
   `npx remotion render CodeSketchPromo out/codesketch-promo.mp4`

Scenes read every cursor target from `src/shots.json`, so a layout shift only
needs a recapture. A new scene or a moved section needs its camera keyframes
in `src/scenes.tsx` checked. Scene durations live in `src/Promo.tsx`; start
times and sound cues follow from them.
