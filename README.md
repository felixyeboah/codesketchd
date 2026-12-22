# CodeSketch

Learn nine languages and the engineering around them with animated sketches, runnable code and quick challenges. Free, no sign-up: **[codesketchd.vercel.app](https://codesketchd.vercel.app)**

**Nine language courses** run from Beginner to Advanced, with **448 lessons across 124 chapters**:

| Course | Lessons | Course | Lessons | Course | Lessons |
|---|---|---|---|---|---|
| [HTML & CSS](https://codesketchd.vercel.app/html-css) | 36 | [TypeScript](https://codesketchd.vercel.app/typescript) | 36 | [Rust](https://codesketchd.vercel.app/rust) | 75 |
| [JavaScript](https://codesketchd.vercel.app/javascript) | 36 | [C#](https://codesketchd.vercel.app/csharp) | 36 | [C++](https://codesketchd.vercel.app/cpp) | 36 |
| [Python](https://codesketchd.vercel.app/python) | 45 | [Go](https://codesketchd.vercel.app/go) | 112 | [Zig](https://codesketchd.vercel.app/zig) | 36 |

**Engineering courses** cover the work around the code:

- [Git & GitHub](https://codesketchd.vercel.app/git): 20 lessons with interactive labs
- [Databases](https://codesketchd.vercel.app/databases): 24 lessons on SQL, PostgreSQL, SQLite and MongoDB
- [Systems Architecture](https://codesketchd.vercel.app/architecture): 16 modules
- [Software Factories](https://codesketchd.vercel.app/factories), [AI Engineering](https://codesketchd.vercel.app/ai-engineering), [Data Structures & Algorithms](https://codesketchd.vercel.app/dsa), [Security](https://codesketchd.vercel.app/security) and [Cloud](https://codesketchd.vercel.app/cloud): 9 modules each
- [Practice Arena](https://codesketchd.vercel.app/practice): 195 interview questions drawn from these courses

Use the **Learning Steps Planner** on `/` to pick a guided order, or [**My progress**](https://codesketchd.vercel.app/progress) to resume, back up or restore your work. Each language opens with its history and what you can build, and ends with a downloadable **Sketch Café** workshop.

Sound effects are on by default. Use the speaker beside the theme button to mute them across every course. The browser remembers this setting. Code taps, buttons and quiz answers play short sounds generated locally. Typing and automatic playback stay silent.

## Run locally

Use Node 22.13 or newer and npm. Local verification of the included examples uses Go, Rust or Python 3. The site itself runs without local language installations.

```sh
npm ci
npm run dev
```

For a production preview, run `npm run build` and `npm run preview`. The build in `dist/` can be hosted at the root of a static site. Every page has its own URL: `/` for the language picker, `/go`, `/rust`, `/python` and `/html-css` for each course, and `/go/lesson/1.2` or `/html-css/lesson/7.1` for a lesson. Old links such as `/#lesson/1.2` and `/#rust/lesson/1.2` redirect to their new addresses.

## Try a lesson

In Go, open **Your first program** and expand **Explain this code**. Choose **Println** to highlight both calls. Choose it again or use the arrows to visit each call. You can also tap a highlighted word or another glossary term in the editor to see its definition. The highlights follow your edits.

In Rust, open **Print a ticket** and try **println!**. Use the double arrows beside the course name to switch languages.

Tap a drawing to replay that step and pause on its explanation. Press **Play** to continue. With reduced motion enabled, selecting a step shows the finished drawing immediately.

Choose **How it works** for a closer look at the program and a common mistake. In **Experiment**, predict whether one change will affect the output. Check the explanation, then run the variation or edit it yourself. The prediction and explanation refer to the supplied variation.

Scroll to **Line by line** or use the shortcut below the editor. Playback starts when most of the panel is visible. Leaving the section or hiding the tab pauses playback. With reduced motion enabled, press Play to start. Choose any line to stop on it, use the arrow buttons or scrub the timeline. **Unpack line** highlights each term you pick and explains its role.

Open **Line notes** for a self-paced reading of the original program. The player also links straight to the note for the current line. Try `/go/lesson/2.1/notes` and select `score` to read the four places it appears. In `/rust/lesson/9.1/notes`, follow `songs` as the playlist grows and shrinks. The filter groups occurrences of a name, including Rust format placeholders. A name can refer to different values in different scopes.

Each note explains the line and explores a change. **Try this change** opens a separate copy of the program at that line. Edit the copy and press **Run** to compare the result with the prediction. **Rebuild the line** hides the original instruction and shuffles its pieces. Pick them in order, undo a choice or ask for a hint. Short lines and comments may have too few pieces for a puzzle.

Every lesson has a guided reading of its original source. Go lessons 3.4 and 9.1, Rust lessons 3.3 and 8.5, and Python lessons 4.2 and 8.3 also offer **Follow the run**. Try `/rust/lesson/8.5/lines` to see a successful conversion and an early return, then switch to **Read in order** to inspect each definition.

In any playground, open the example picker to search by lesson number, title or chapter. Use the arrow keys and Enter to select an example or Escape to close the menu.

Each chapter also includes a pair of worked programs. Open **Try both versions** in a lesson, switch between examples and expand **Explain the expected output** to see how the edit affects the result. The pair opens automatically in the final lesson of the chapter. Edits to each version stay separate while you remain on the lesson.

The first variables lesson in each course has an extra walkthrough. Try `/rust/lesson/2.1/variables` to step through an assignment, fix an immutable binding and compare two ways to use the same name.

Every chapter links to a lab. In a **Bug hunt**, try the broken program, read the compiler's clue and compare your solution with **Show the fix**. Try the first Go bug hunt at `/go/lesson/1.1/repair`.

The Python **Memory lab** at `/python/lesson/5.3/memory` lets you share and copy a shopping list. The Go and Rust labs have six-step demos. Press **Play demo** or take control at any step.

- In Rust vectors (`/rust/lesson/9.1/memory`), choose **Borrow first** and try **Push**. Choose **Read first**, then try **Push** again.
- In Go slices (`/go/lesson/5.5/memory`), choose **Keep old**, remove the first item and append twice. Watch when the two slices stop sharing storage.

The diagram doubles capacity up to eight slots to keep the rows readable. Run the accompanying code to see the actual growth pattern for the example.

## What happens to learner data

Bookmarks, completion records, the last visited lesson and display preferences stay in local storage for this browser and origin. Each language has its own bookmarks, completion records and resume position. The editor keeps changes in memory until the learner leaves the page or resets the example.

HTML & CSS renders locally inside a sandboxed `<iframe>` (`sandbox=""`) with scripts disabled, so edits preview immediately without sending markup anywhere.

JavaScript and TypeScript run locally in an isolated Blob Web Worker with network APIs (`fetch`, `WebSocket`, `XMLHttpRequest`, `importScripts`) removed, a 5-second timeout and a 30,000-character output cap. TypeScript runs static syntax and primitive type checks before stripping types with Sucrase inside the browser.

Python runs locally in a fresh [Pyodide worker](https://pyodide.org/en/stable/usage/webworker.html) inside an isolated frame. The first run fetches the interpreter and standard library from the site. Subsequent runs reuse the assets. The editor stops after 20 seconds and limits output to 30,000 characters. Use fixed inputs in the editor. Run the downloadable HTTP services on your computer.

For C#, C++ and Zig, pressing **Run** sends the displayed source to [Compiler Explorer](https://godbolt.org/). For Go and Rust, pressing **Run** submits the displayed source to the [Go Playground](https://go.dev/play/) or [Rust Playground](https://play.rust-lang.org/) over HTTPS according to the selected course. Use public example code. Execution requires internet access and follows the Playground’s limits. Each lesson has a known example output that can be displayed when that service is unreachable. The app labels this fallback and never substitutes it for edited code.

The illustrations explain the original lesson. They do not attempt to trace arbitrary changes to the program. The glossary uses the selected language’s parser in the editor to find terms in the current text.

## How the site loads

Every page is prerendered, then picks up only the code it needs:

- `src/outline/source.ts` builds titles, summaries and counts from the full courses at build time. Search, the homepage, progress and page metadata read it through `virtual:outline`.
- `src/courseLoader.ts` loads one language's lessons and glossary when its pages open. `src/depth/pack.ts` adds that language's study notes on lesson pages.
- `src/languages.ts` and `src/depth/catalog.ts` import everything. They are for the build and `scripts/`; importing them from the app would put every lesson in the main bundle. The build fails if that happens, or if the main bundle passes its size budget.
- `src/loadFailure.tsx` reloads once when a deploy has replaced a file an open tab needs, then offers a retry.

To add a language or section, list it in `src/route.ts`. Links and analytics labels follow from there.

## Check and extend the course

- `npm run check` runs the fast tests and renders every language lesson. Vercel runs it before each build, so a failure stops the deploy.
- `npm run test:browser` opens the production build in Chromium. It checks loading, saved progress, navigation and recovery from missing files. Run `npm run build` first, and `npx playwright-core install chromium` once.
- `npm run test:csharp`, `npm run test:cpp` and `npm run test:zig` check those courses through Compiler Explorer, so they need internet access. Set `LOCAL_COMPILERS=1` to use installed compilers instead, as GitHub Actions does: the .NET 10 SDK, GCC 15 (`CXX` picks another) and Zig 0.14.1.
- `npm run test:js` checks all 36 JavaScript lessons, experiments, readings, chapter pairs and bug hunts using Node.js. `npm run sketches:js` writes [the JavaScript contact sheet](media/js-storyboards.png).
- `npm run test:ts` checks all 36 TypeScript lessons, experiments, readings, chapter pairs and bug hunts using strict `tsc --noEmit` and Node's native TypeScript runner. `npm run sketches:ts` writes [the TypeScript contact sheet](media/ts-storyboards.png).
- `npm run test:web` checks the 36 HTML & CSS lessons, experiments, readings, chapter pairs and bug hunts. `npm run sketches:web` writes [the HTML & CSS contact sheet](media/web-storyboards.png).
- `npm run test:python` checks the 45 Python lessons, experiments, explanations and bug hunts using Python 3. `npm run sketches:python` writes [the Python contact sheet](media/python-storyboards.png).
- `npm run test:terms` checks highlight positions and punctuation pairs across every language and verifies routing without running example programs.
- `npm run test:lines` checks the explanations, values and proposed changes on each nonblank source line. It checks name highlights, reconstructs puzzle lines from their pieces and compares walkthrough endings with the expected output.
- `npm test` runs `npm run check`, then runs the Go examples with the local Go toolchain and checks exact output, IDs and quiz structure. Use a recent Go release. Review changes to examples before running this command.
- `npm run test:rust` compiles and runs the reviewed Rust examples, experiments and bug hunts locally with `rustc` on your PATH and the 2024 edition. It checks output, compiler errors, IDs and quiz structure.
- `node --experimental-strip-types --test scripts/sounds.test.mjs` checks the sound samples, playback limits, muting and fallback behavior.
- `node scripts/check-pages.mjs` renders every lesson and checks reading order, line notes, chapter examples and quiz coverage.
- `npm run test:depth` checks reading and chapter coverage, then verifies lab output, both versions of each chapter example and expected errors. Use `npm run test:depth -- --cases` to check just the chapter examples and reading coverage.
- `npm run test:experiments` runs the variations and compares their output with `src/depth/results.json`. After reviewing intentional changes, use `npm run test:experiments -- --write` to update the saved output and inspect the diff.
- `npm run sketches:rust` checks the Rust storyboards and writes [the Rust contact sheet](media/rust-storyboards.png).
- `npm run sketches` checks every Go storyboard at all three stages and writes [a contact sheet](media/storyboards.png).
- `npm run film` uses ffmpeg to export [the 30-second Go introduction](media/how-go-works.mp4). Run the build again to include a new export.
- `npm run build` type-checks the app and bundles it with Vite.

Both `test:depth` and `test:experiments` need `python3`, `go` and `rustc` with Rust 2024 support on your PATH. Review changes to repository examples before running them locally. These checks use only the included programs. Browser edits stay separate.

Python lessons, experiments and notes live in `src/python/basics.ts` and `src/python/applied.ts`. Their drawing instructions are in `src/python/boards.ts`.

Rust lessons and their drawing instructions live in `src/rust/basics.ts`, `src/rust/core.ts` and `src/rust/applied.ts`. Go content lives in `src/basics.ts`, `src/core.ts`, `src/advanced.ts` and `src/applied.ts`. Chapter and lesson positions determine the IDs used by bookmarks, links and `src/boards.ts`. Keep existing IDs stable when adding material. The Canvas 2D implementation is in `src/drawing.ts`. Labels and captions come from each lesson.

The readings, experiments and workshops in `src/depth/` use the same lesson IDs within each language. Each file in `src/depth/packs/` gathers one language's readings, labs, examples and notes.

Inside that directory, `linesGoFirst.ts`, `linesGoLast.ts` and `linesRust.ts` pair trimmed source lines with an explanation, a label and a value. For repeated statements, prefix the key with `lessonId:` or `lessonId:lineNumber:` using the one-based line in the original file. Shared syntax lives in `lineGuide.ts`. Check the step order in `traces.ts` after changing lessons with execution paths.

The additional explanations and suggested edits use `lessonId:lineNumber` keys in `whyGoFirst.ts`, `whyGoLast.ts` and the three Rust files combined by `whyRust.ts`. Update these keys when moving a source line. Shared notes for repeated syntax live in `sharedReasons.ts`.

The curriculum uses the [Go specification](https://go.dev/ref/spec), [Go tutorials](https://go.dev/doc/tutorial/) [A Tour of Go](https://go.dev/tour/list), [The Rust Programming Language](https://doc.rust-lang.org/book/) and [the Rust Reference](https://doc.rust-lang.org/reference/) as references. The UI uses locally bundled DM Sans, Caveat and JetBrains Mono from Fontsource, Lucide icons, and CodeMirror with Go, Rust and Python language extensions.

## Sketch Café

Every language has a three-stage workshop at `/<language>/projects`, such as `/go/projects` or `/zig/projects`. The project stages are independent of chapter IDs. Completion is saved locally for each language. The interactive sketches simulate the programs in the browser.

The source browser and ZIP downloads use the same files in `examples/`, one folder per language. Run `npm run test:projects` with Go 1.22+, stable Cargo, Python 3 and free loopback ports 8080 and 8081. It unpacks the archives in a temporary directory. For JavaScript, TypeScript, Python, Go and Rust it runs their tests, checks the receipt, and verifies successful orders before and after a Menu outage. For C#, C++ and Zig it checks the packaged files. Cargo needs network access on its first build.

## Contributing

Ideas, fixes and new lessons are welcome.

- Want another language or a feature? [Open an issue](https://github.com/felixyeboah/codesketchd/issues/new) and describe what you would like to learn or see.
- Found a mistake in a lesson? Open an issue with the lesson URL, or send a pull request.
- Before a pull request, run `npm run build` and the checks for the language you changed (see [Check and extend the course](#check-and-extend-the-course)).

Every push to `main` deploys to the live site once `npm run check` and the build pass on Vercel. [GitHub Actions](.github/workflows/checks.yml) also runs the browser checks and the lesson programs in all nine languages on each push and pull request.

Lesson pages open without the code editor. `src/editor/load.ts` fetches CodeMirror when an editor is about to scroll into view, and `src/parserLoader.ts` fetches one language's parser for colouring and explanations. Import `@codemirror/*` only from files reached through `load.ts`; the build fails if a lesson downloads the editor up front.

## Credits

The Go gopher was designed by [Renée French](https://reneefrench.blogspot.com/) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The CodeSketch gopher is an original drawing inspired by it. Ferris the crab is the unofficial Rust mascot and is in the public domain.

## License

[MIT](LICENSE)
