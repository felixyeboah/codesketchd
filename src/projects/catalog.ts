import type {Language} from '../course'

export type StageId = 'beginner' | 'intermediate' | 'advanced'

export interface ProjectStageSpec {
  id: StageId
  label: string
  title: string
  lessonTitle: string
  intro: string
  task: string
  result: string
  seo: string
  words: string
}

export interface LanguageProject {
  domain: string
  tagline: string
  hasMicroserviceTabs?: boolean
  stages: [ProjectStageSpec, ProjectStageSpec, ProjectStageSpec]
}

export const projectCatalog: Record<Language, LanguageProject> = {
  'html-css': {
    domain: 'Static Web & Design Systems',
    tagline: 'Start with semantic pages, organize reusable design tokens, and ship a responsive multi-page café website.',
    stages: [
      {
        id: 'beginner',
        label: 'Structure',
        title: 'Set up a site',
        lessonTitle: 'Your first café website',
        intro: 'Start with clean semantic HTML and a tidy folder layout, preview it in your browser, then save your first Git commit.',
        task: 'Add a fourth morning special card to index.html, preview it locally, and save a Git commit.',
        result: '4 cards lined up automatically in the responsive grid, tracked in Git.',
        seo: 'Set up a real HTML & CSS static website from an empty folder. Learn semantic landmarks, folder layout, Git commits and local browser previews.',
        words: 'html semantic header main footer folder layout git commit preview',
      },
      {
        id: 'intermediate',
        label: 'Styling',
        title: 'Tokens & themes',
        lessonTitle: 'Design tokens & stylesheets',
        intro: 'Split one big style block into three purposeful stylesheets: tokens, layout, and components. Change one token to retheme every page at once.',
        task: 'Change --accent in styles/tokens.css and watch both index.html and menu.html update together.',
        result: 'Prices, buttons and focus rings switch theme across both pages from one edit.',
        seo: 'Organize CSS custom properties, dark-mode tokens, layout grids and reusable component stylesheets across multiple HTML pages.',
        words: 'css custom properties variables tokens dark mode theme cascade stylesheet',
      },
      {
        id: 'advanced',
        label: 'Launch',
        title: 'Responsive layout',
        lessonTitle: 'Multi-page responsive café',
        intro: 'Link pages cleanly, test mobile breakpoints and keyboard Tab navigation, and check how your static site is ready to deploy anywhere.',
        task: 'Open menu.html, test the form validation with an empty name, and resize the window below 560px.',
        result: 'The header stacks cleanly on mobile and the form blocks empty submissions.',
        seo: 'Ship a responsive multi-page café website with CSS Grid, accessible forms, keyboard focus states and reduced-motion polish.',
        words: 'responsive grid flexbox mobile accessibility form validation deploy static site',
      },
    ],
  },

  javascript: {
    domain: 'Interactive Web & Browser Apps',
    tagline: 'Build an interactive browser-first café app with ES modules, tested cart state, and live client-side storage.',
    stages: [
      {
        id: 'beginner',
        label: 'Modules',
        title: 'Order logic',
        lessonTitle: 'Your first ES module script',
        intro: 'Organize modern JavaScript with ES modules and zero dependencies. Write pure receipt logic you can run in Node or import in any browser.',
        task: 'Run src/cafe.mjs for three teas and commit your clean ES module starter to Git.',
        result: '3 teas for 750 cents printed cleanly with zero npm dependencies.',
        seo: 'Set up a modern JavaScript ES module project with package.json, pure pricing functions, Git tracking and zero external dependencies.',
        words: 'javascript esm modules package.json import export pure function git',
      },
      {
        id: 'intermediate',
        label: 'State',
        title: 'Cart & unit tests',
        lessonTitle: 'Manage state & prove it works',
        intro: 'Keep order state inside a clean, testable MemoryRepo and verify every edge case with Node’s built-in node:test runner—no extra frameworks needed.',
        task: 'Add a test that saves two orders and confirms missing IDs return null cleanly.',
        result: 'All node:test checks pass; ID #1 keeps 500 cents and ID #99 returns null.',
        seo: 'Build and test stateful JavaScript modules using dependency injection, null-safe lookups and Node’s built-in test runner.',
        words: 'state store array null test node:test assert unit testing dependency injection',
      },
      {
        id: 'advanced',
        label: 'Browser UI',
        title: 'Interactive board',
        lessonTitle: 'Interactive browser order board',
        intro: 'Wire your pure ES modules into a real interactive browser page with click handlers, live filtering, DOM rendering, and localStorage persistence—no backend required.',
        task: 'Open the browser board, place two orders, filter by status, and refresh the page to confirm localStorage restores them.',
        result: 'Orders survive page reload, totals update live, and all interactions work offline.',
        seo: 'Build an interactive JavaScript browser order board using ES modules, DOM events, live state updates and localStorage persistence.',
        words: 'dom events browser ui localstorage interactive state offline fetch app',
      },
    ],
  },

  python: {
    domain: 'Scripting, Data & Automation',
    tagline: 'Automate café operations in Python: start with a CLI receipt tool, validate order data, and generate CSV/JSON daily reports.',
    stages: [
      {
        id: 'beginner',
        label: 'Script',
        title: 'Receipt CLI',
        lessonTitle: 'Your first Python package',
        intro: 'Structure a clean Python package you can run with python3 -m cafe, keep whole-cent math exact, and save your first Git snapshot.',
        task: 'Update cafe/__main__.py to print a receipt for three teas and save your first Git commit.',
        result: '3 teas for 750 cents running via python3 -m cafe.',
        seo: 'Set up a clean Python package from scratch with __main__.py, exact integer math, virtual environment tips and Git version control.',
        words: 'python package module cli venv script git init commit',
      },
      {
        id: 'intermediate',
        label: 'Data',
        title: 'Order store & tests',
        lessonTitle: 'Validate & store order records',
        intro: 'Separate order pricing from storage using duck typing, return None for missing tickets, and prove the rules with Python’s built-in unittest module.',
        task: 'Run python3 -m unittest and add a test storing two separate orders and reading the first back.',
        result: 'Every unittest passes with isolated per-test stores and clean None lookups.',
        seo: 'Model and test Python order records using duck typing, dependency injection, None checks and the built-in unittest framework.',
        words: 'python unittest duck typing list dict none testing validation data',
      },
      {
        id: 'advanced',
        label: 'Automate',
        title: 'Daily sales report',
        lessonTitle: 'Automated CSV & JSON reporting',
        intro: 'Use Python’s standard-library superpowers—csv, json, collections.Counter, and pathlib—to parse daily order logs, spot top-selling drinks, and export a summary report in one command.',
        task: 'Run the report script on the sample CSV log, add a new row, and inspect the updated summary.json totals.',
        result: 'Clean terminal leaderboard plus a fresh summary.json with revenue, average ticket and top drink.',
        seo: 'Build a Python data automation script that reads CSV order logs, aggregates revenue and top items, and exports JSON summary reports.',
        words: 'python csv json pathlib counter analytics automation report pipeline data',
      },
    ],
  },

  typescript: {
    domain: 'Type-Safe Apps & Contracts',
    tagline: 'Use strict TypeScript to turn business rules into compiler-checked contracts—from typed stores to validated client/server APIs.',
    stages: [
      {
        id: 'beginner',
        label: 'Strict TS',
        title: 'Typed project',
        lessonTitle: 'Strict TypeScript starter',
        intro: 'Configure tsconfig.json with strict mode, run TypeScript directly in Node 22+ with zero bundler, and catch invalid inputs at compile time.',
        task: 'Run src/cafe.ts for three teas, verify tsc --noEmit passes, and commit your starter.',
        result: '3 teas for 750 cents with zero compiler errors under strict mode.',
        seo: 'Set up a strict TypeScript project with tsconfig.json, direct Node execution, tsc --noEmit checks and Git version control.',
        words: 'typescript tsconfig strict types node --experimental-strip-types git',
      },
      {
        id: 'intermediate',
        label: 'Contracts',
        title: 'Interfaces & store',
        lessonTitle: 'Compiler-checked interfaces',
        intro: 'Define readonly Order types and a Repository interface so any storage backend must satisfy the exact contract before the code ever runs.',
        task: 'Run the built-in node:test suite and confirm TypeScript forces null handling on Order | null.',
        result: 'Strict narrowing passes; missing IDs return null and are never dereferenced unsafely.',
        seo: 'Design strict TypeScript interfaces, readonly data types, union narrowing and tested repository implementations.',
        words: 'typescript interface readonly union narrowing generic repository contract test',
      },
      {
        id: 'advanced',
        label: 'Full-Stack',
        title: 'Typed API contract',
        lessonTitle: 'End-to-end typed HTTP API',
        intro: 'Share one strict request/response schema across Menu and Orders endpoints, validate untrusted JSON at the boundary, and handle timeouts with typed discriminated results.',
        task: 'Run Menu and Orders, test an invalid cup count (0 or 9), then stop Menu to verify 503 handling.',
        result: '400 for bad input, 503 when Menu is down, and 201 Created for valid typed requests.',
        seo: 'Build an end-to-end typed TypeScript HTTP API with shared contracts, boundary validation, timeouts and strict error handling.',
        words: 'typescript api contract schema validation http fetch timeout discriminated union',
      },
    ],
  },

  csharp: {
    domain: '.NET Backend & Domain Apps',
    tagline: 'Model clean business domains with C# records, IRepository contracts, LINQ queries, and a resilient .NET Web API.',
    stages: [
      {
        id: 'beginner',
        label: 'Setup',
        title: '.NET console app',
        lessonTitle: 'Your first .NET 8 project',
        intro: 'Create an SDK-style C# project with Nullable and ImplicitUsings enabled, run top-level statements, and commit a clean repo layout.',
        task: 'Run dotnet run for three teas and commit Cafe.csproj and src/ without bin/ or obj/.',
        result: '3 teas for 750 cents built cleanly with zero external NuGet packages.',
        seo: 'Set up a modern C# and .NET 8 project with nullable reference types, top-level statements, dotnet CLI and Git tracking.',
        words: 'csharp c# dotnet csproj nullable console top-level statements git',
      },
      {
        id: 'intermediate',
        label: 'Domain',
        title: 'Records & repo',
        lessonTitle: 'Immutable records & IRepository',
        intro: 'Use immutable C# records, nullable Order? returns, and IRepository dependency injection to keep pricing logic crisp and easy to unit test.',
        task: 'Run dotnet run -- test and verify both saved order IDs and null missing-order checks.',
        result: 'All self-contained C# tests pass with clean nullable safety.',
        seo: 'Model C# business domains with immutable records, IRepository interfaces, dependency injection and unit tests.',
        words: 'csharp record interface irepository nullable dependency injection unit test',
      },
      {
        id: 'advanced',
        label: 'Web API',
        title: '.NET API & LINQ',
        lessonTitle: 'Typed .NET service & LINQ',
        intro: 'Expose your café domain over HTTP with switch-expression routing, async HttpClient timeouts, and LINQ aggregations for order totals and summaries.',
        task: 'Start the .NET service, place orders via curl, test invalid input, and inspect the aggregated reply.',
        result: 'Clean 201/200/400/404/503 HTTP responses powered by records, async/await and LINQ.',
        seo: 'Build a clean C# .NET HTTP API using records, switch expressions, LINQ queries, async HttpClient timeouts and proper status codes.',
        words: 'csharp dotnet web api linq async await switch expression httpclient record',
      },
    ],
  },

  go: {
    domain: 'Cloud Backend & Microservices',
    tagline: 'Go’s signature strength: start with a single CLI module, test behind an interface, then split into two resilient HTTP microservices.',
    hasMicroserviceTabs: true,
    stages: [
      {
        id: 'beginner',
        label: 'Module',
        title: 'Set up a repo',
        lessonTitle: 'Your first café receipt',
        intro: 'Two friends order tea. Make a tiny program that prints their bill, then put the Go module under Git version control so you can safely change it.',
        task: 'Print a receipt for three teas, then save your first commit.',
        result: '3 teas for 750 cents',
        seo: 'Set up a real Go module project from an empty folder. Learn Git, cmd/ and internal/ layout, go.mod and how to run your first program.',
        words: 'go mod cmd internal project setup github git init commit staging gitignore cli',
      },
      {
        id: 'intermediate',
        label: 'Store',
        title: 'Interfaces & tests',
        lessonTitle: 'Where do orders go?',
        intro: 'A customer lost their receipt. Give each order a number behind a small Go interface, make it look up totals safely, and prove it with go test.',
        task: 'Add a test that saves two orders and reads the first one back.',
        result: 'The first order still costs 500 cents. The second has its own ID.',
        seo: 'Save and look up café orders in Go using small interfaces, the repository pattern, slices and table-friendly go test suites.',
        words: 'go interface repository pattern model testing tests storage memory order',
      },
      {
        id: 'advanced',
        label: 'Microservices',
        title: 'Two HTTP services',
        lessonTitle: 'Two microservices, one café',
        intro: '',
        task: 'In Build & run, stop Menu, place an order, then bring Menu back and retry.',
        result: '201 → 503 → 201. Only two orders were saved.',
        seo: 'Split Sketch Café into Menu and Orders Go microservices. Learn HTTP APIs, timeouts, retries and when microservices are worth the extra work.',
        words: 'go microservices http api monorepo workspace network timeout status service failure idempotency retry trace endpoint',
      },
    ],
  },

  rust: {
    domain: 'Safe Systems & Fast CLIs',
    tagline: 'Build fearless, zero-cost Rust: organize a Cargo crate, enforce ownership behind traits, and ship a concurrent batch-processing engine.',
    stages: [
      {
        id: 'beginner',
        label: 'Crate',
        title: 'Cargo & CLI',
        lessonTitle: 'Your first Cargo crate',
        intro: 'Create a reproducible Rust package with Cargo.toml and Cargo.lock, print an exact whole-cent receipt, and commit your crate layout to Git.',
        task: 'Run cargo run --bin cafe for three teas and save your first Git commit.',
        result: '3 teas for 750 cents compiled cleanly with Cargo.',
        seo: 'Set up a real Rust Cargo crate from scratch. Learn Cargo.toml, Cargo.lock, src/bin layout, Git commits and running your first binary.',
        words: 'rust cargo crate toml lock cli binary git init commit',
      },
      {
        id: 'intermediate',
        label: 'Ownership',
        title: 'Traits & repo',
        lessonTitle: 'Traits, borrows & Option',
        intro: 'Model storage behind a Repository trait using &mut borrows instead of copies, return Option<Order> for missing IDs, and prove it with cargo test.',
        task: 'Run cargo test and add an integration test saving two orders and borrowing the first back.',
        result: 'Zero clones wasted; ID #1 returns Some(500) and missing IDs return None.',
        seo: 'Build a memory-safe Rust order store using traits, mutable borrows, Option<T> lookups and Cargo integration tests.',
        words: 'rust trait ownership borrowing option vec repository integration test cargo test',
      },
      {
        id: 'advanced',
        label: 'Systems',
        title: 'Safe concurrency',
        lessonTitle: 'Fearless concurrency & Result',
        intro: 'Process concurrent café orders safely without data races using Result/? error propagation, Arc<Mutex<...>>, and release-mode Cargo builds—plus compare against multi-process splits.',
        task: 'Build a --release binary, run the safe batch/concurrency checks, and inspect how ? handles malformed input.',
        result: 'Zero data races at compile time, clean Err messages on invalid input, and a tiny fast release binary.',
        seo: 'Build a fearless concurrent Rust engine using Result, Arc<Mutex>, scoped threads, zero-cost abstractions and Cargo release builds.',
        words: 'rust concurrency arc mutex result error propagation scoped threads release binary cli systems',
      },
    ],
  },

  cpp: {
    domain: 'Native Engines & RAII',
    tagline: 'Write modern, zero-dependency C++23: configure CMake, protect state with RAII and std::optional, and build a fast multi-threaded engine.',
    stages: [
      {
        id: 'beginner',
        label: 'Build',
        title: 'CMake & C++23',
        lessonTitle: 'Your first C++23 executable',
        intro: 'Configure modern CMake 3.20+ targeting C++23 with strict compiler warnings (-Wall -Wextra), compile a native binary, and keep build artifacts out of Git.',
        task: 'Compile with -std=c++23, print a receipt for three teas, and commit CMakeLists.txt and src/.',
        result: '3 teas for 750 cents running as a native binary with zero warnings.',
        seo: 'Set up a modern C++23 project with CMakeLists.txt, strict compiler warnings, native compilation and clean Git tracking.',
        words: 'cpp c++ cmake c++23 compiler g++ clang native binary git',
      },
      {
        id: 'intermediate',
        label: 'RAII',
        title: 'Safe store & tests',
        lessonTitle: 'RAII, mutex & std::optional',
        intro: 'Eliminate raw pointers and manual deletes: store orders in std::vector<Order> guarded by std::lock_guard<std::mutex>, and return std::optional<Order> instead of null pointers.',
        task: 'Run ./cafe test, break an assertion to see it catch the bug, then restore it.',
        result: 'All tests pass with deterministic RAII cleanup and std::nullopt on missing IDs.',
        seo: 'Design a safe C++23 order store using RAII, std::lock_guard, std::vector, std::optional and self-contained unit tests.',
        words: 'cpp raii smart pointer unique_ptr optional nullopt vector mutex lock_guard test',
      },
      {
        id: 'advanced',
        label: 'Engine',
        title: 'Threads & speed',
        lessonTitle: 'Multi-threaded native engine',
        intro: 'Compile an optimized -O3 native build, inspect std::mutex thread safety under parallel worker load, and measure real throughput in microseconds with std::chrono.',
        task: 'Build with -O3, benchmark a batch of orders across worker threads, and confirm total order count matches exactly.',
        result: 'Zero lost updates across concurrent threads and microsecond-level execution with -O3.',
        seo: 'Build and benchmark a multi-threaded C++23 native engine using std::thread, std::mutex, std::chrono and -O3 release optimization.',
        words: 'cpp engine threads std::thread chrono benchmark o3 performance native memory',
      },
    ],
  },

  zig: {
    domain: 'Allocators, Comptime & Tooling',
    tagline: 'Experience explicit control with zero hidden allocations: use zig build, leak-checked allocators, arena memory, and cross-compilation.',
    stages: [
      {
        id: 'beginner',
        label: 'Build',
        title: 'build.zig & CLI',
        lessonTitle: 'Your first Zig executable',
        intro: 'Use Zig’s built-in build system (build.zig)—no Makefile or CMake needed—to compile a crisp native receipt binary and commit a tidy repo.',
        task: 'Run zig build run for three teas and commit build.zig and src/ without .zig-cache/.',
        result: '3 teas for 750 cents built with a single zig build run command.',
        seo: 'Set up a Zig project using build.zig, GeneralPurposeAllocator, defer cleanup and clean Git version control.',
        words: 'zig build.zig cli executable defer allocator git',
      },
      {
        id: 'intermediate',
        label: 'Memory',
        title: 'Leak-checked store',
        lessonTitle: 'Explicit allocators & defer',
        intro: 'Pass std.mem.Allocator explicitly into MemoryRepo, pair every allocation with defer deinit(), and let std.testing.allocator automatically fail tests on any leaked byte.',
        task: 'Run zig build test, temporarily comment out defer repo.deinit() to watch Zig catch the leak, then restore it.',
        result: 'Zero leaked bytes verified automatically by std.testing.allocator.',
        seo: 'Build a leak-checked Zig order store using explicit std.mem.Allocator, ArrayList, optional ?Order and std.testing.allocator.',
        words: 'zig allocator arraylist defer optional testing leak detection memory',
      },
      {
        id: 'advanced',
        label: 'Systems',
        title: 'Arenas & cross-build',
        lessonTitle: 'Arenas, comptime & ReleaseFast',
        intro: 'Leverage Zig’s true superpowers: swap in an ArenaAllocator for instant bulk-free per batch, keep functions generic via comptime, and cross-compile a static ReleaseFast binary in one flag.',
        task: 'Run zig build -Doptimize=ReleaseFast and inspect the single static executable size in zig-out/bin/.',
        result: 'A tiny, dependency-free ReleaseFast binary ready to cross-compile for Linux, macOS, or Windows.',
        seo: 'Master Zig ArenaAllocator, comptime generics, ReleaseFast optimization and one-command static cross-compilation.',
        words: 'zig arena allocator comptime releasefast cross compile static binary systems',
      },
    ],
  },
}

export function getProject(language: Language): LanguageProject {
  return projectCatalog[language]
}

export function getStage(language: Language, id: string): ProjectStageSpec {
  const proj = projectCatalog[language]
  return proj.stages.find(s => s.id === id) ?? proj.stages[0]
}
