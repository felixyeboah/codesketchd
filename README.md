# GoSketch

A visual introduction to Go with 100 lessons in 16 chapters. Start with the intro or follow the course from the first program. Each lesson has a three-step sketch, editable program, experiment and self-check.

## Run locally

Use Node 22.13 or newer and npm. A Go installation is only needed for local verification of the included examples.

```sh
npm ci
npm run dev
```

For a production preview, run `npm run build` and `npm run preview`. The build in `dist/` can be hosted at the root of a static site. Links use hash routes.

## Try a lesson

Open **Your first program** and expand **Explain this code**. Choose **Println** to highlight both calls. Choose it again or use the arrows to visit each call. You can also tap a highlighted word or another glossary term in the editor to see its definition. The highlights follow your edits.

Tap a drawing to replay that step and pause on its explanation. Press **Play** to continue. With reduced motion enabled, selecting a step shows the finished drawing immediately.

## What happens to learner data

Bookmarks, completion records, the last visited lesson and display preferences stay in local storage for this browser and origin. The editor keeps changes in memory until the learner leaves the page or resets the example.

Pressing **Run** submits the displayed source to the [Go Playground](https://go.dev/play/) over HTTPS. Use public example code. Execution requires internet access and follows the Playground’s limits. Each lesson has a known example output that can be displayed when that service is unreachable. The app labels this fallback and never substitutes it for edited code.

The illustrations explain the original lesson. They do not attempt to trace arbitrary changes to the program. The glossary uses the Go parser in the editor to find terms in the current text.

## Check and extend the course

- `npm run test:terms` checks highlight positions and punctuation pairs across the course without running Go.
- `npm test` runs the highlight checks, then runs the repository’s example programs with the local Go toolchain and checks exact output, IDs and quiz structure. Use a recent Go release. Review changes to examples before running this command.
- `npm run sketches` checks every storyboard at all three stages and writes [a contact sheet](media/storyboards.png).
- `npm run film` uses ffmpeg to export [the 30-second introduction](media/how-go-works.mp4). Run the build again to include a new export.
- `npm run build` type-checks the app and bundles it with Vite.

Course content lives in `src/basics.ts`, `src/core.ts`, `src/advanced.ts` and `src/applied.ts`. Chapter and lesson positions determine the IDs used by bookmarks, links and `src/boards.ts`. Keep existing IDs stable when adding material. The Canvas 2D implementation is in `src/drawing.ts`. Labels and captions come from each lesson.

The curriculum uses the [Go specification](https://go.dev/ref/spec), [Go tutorials](https://go.dev/doc/tutorial/) and [A Tour of Go](https://go.dev/tour/list) as references. The UI uses locally bundled DM Sans, Caveat and JetBrains Mono from Fontsource, Lucide icons, and CodeMirror with the Go language extension.
