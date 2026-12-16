import type {Language} from './course'

export interface HistoryBeat {
  year: string
  title: string
  story: string
  fact: string
}

export interface GainItem {
  title: string
  summary: string
  example: string
}

export interface UseCase {
  title: string
  summary: string
  realWorld: string
  chapters: number[] // 1-based chapter indexes (matching /chapter/:n)
}

export interface CourseStoryData {
  tagline: string
  whyHeadline: string
  whyBody: string
  history: HistoryBeat[]
  gains: GainItem[]
  uses: UseCase[]
}

export const courseStories: Record<Language, CourseStoryData> = {
  'html-css': {
    tagline: 'The building blocks behind every webpage on Earth.',
    whyHeadline: 'Why learn HTML & CSS first?',
    whyBody: 'Every website, web app, and browser UI starts with HTML for structure and CSS for design. You see your work come alive immediately in the browser—no compiler or complicated setup required.',
    history: [
      {
        year: '1991',
        title: 'Tim Berners-Lee invents HTML',
        story: 'Working at CERN, Tim Berners-Lee published the first 18 HTML tags so scientists could link documents together across the internet.',
        fact: 'That very first webpage from 1991 is still online today—pure text, headings, and links!',
      },
      {
        year: '1996',
        title: 'CSS separates design from content',
        story: 'Håkon Wium Lie and Bert Bos introduced CSS1 so authors could control colors, fonts and spacing in one stylesheet instead of cluttering HTML.',
        fact: 'Before CSS, designers had to misuse invisible HTML tables just to line columns up.',
      },
      {
        year: 'Today',
        title: 'Modern responsive web design',
        story: 'With HTML5 semantics, Flexbox, CSS Grid and custom properties, you can craft accessible, dark-mode-ready interfaces that fit watches to widescreens.',
        fact: 'Every frontend framework—React, Vue, Svelte, Next.js—still renders plain HTML & CSS in the browser.',
      },
    ],
    gains: [
      {
        title: 'Read & structure any webpage',
        summary: 'Turn blank files into clean, semantic documents that browsers and screen readers understand.',
        example: 'You’ll know when to pick <header>, <nav>, <main>, <article>, <form> and <button> instead of nested <div> soup.',
      },
      {
        title: 'Master layout without guessing',
        summary: 'Control spacing, alignment and responsive grids with confidence instead of trial-and-error.',
        example: 'You’ll predict exact element sizes using border-box and arrange multi-column cards cleanly with Flexbox and CSS Grid.',
      },
      {
        title: 'Build reusable design systems',
        summary: 'Theme whole multi-page sites from a single set of CSS variables and accessible states.',
        example: 'Change one --accent token or toggle dark mode and watch buttons, links and focus rings update everywhere at once.',
      },
      {
        title: 'Ship a real multi-page site',
        summary: 'Finish with a responsive Sketch Café website you can host free on GitHub Pages, Cloudflare or Vercel.',
        example: 'Your project includes semantic pages, mobile breakpoints, accessible forms and keyboard focus polish.',
      },
    ],
    uses: [
      {
        title: 'Portfolios & landing pages',
        summary: 'Design crisp personal sites, product launches and marketing pages that load in milliseconds.',
        realWorld: 'Used by indie makers, studios and startups for fast static sites.',
        chapters: [1, 5, 6],
      },
      {
        title: 'Responsive web apps & dashboards',
        summary: 'Lay out sidebars, card grids, sticky navbars and mobile menus that adapt to any screen.',
        realWorld: 'Powers every modern SaaS UI, from Linear and Stripe to CodeSketch itself.',
        chapters: [7, 8, 9, 11],
      },
      {
        title: 'Interactive forms & checkouts',
        summary: 'Build clear, validated signup flows, pickup forms and pricing tables that work by keyboard.',
        realWorld: 'Essential for e-commerce stores, booking apps and SaaS onboarding.',
        chapters: [4, 11, 12],
      },
      {
        title: 'Design systems & UI polish',
        summary: 'Craft reusable cards, badges, dark themes and subtle hardware-accelerated hover motion.',
        realWorld: 'Foundation behind Tailwind CSS, shadcn/ui and agency design kits.',
        chapters: [10, 11, 12],
      },
    ],
  },

  javascript: {
    tagline: 'The language that makes the web come alive—and runs everywhere.',
    whyHeadline: 'Why learn JavaScript?',
    whyBody: 'JavaScript is built into every web browser on Earth and powers Node.js servers too. Learning it lets you turn static HTML & CSS into interactive apps, APIs and full-stack products with one language.',
    history: [
      {
        year: '1995',
        title: 'Created in 10 days for the web browser',
        story: 'Brendan Eich built JavaScript at Netscape so webpages could react to clicks, validate forms and update live without reloading.',
        fact: 'Despite the name, JavaScript isn’t related to Java—it was renamed from LiveScript during the 1995 web boom!',
      },
      {
        year: '2009–2015',
        title: 'Node.js & ES6 modernize everything',
        story: 'Node.js brought JavaScript to servers, and ES6 (2015) added `const`/`let`, arrow functions, classes, Promises and modules.',
        fact: 'JavaScript’s npm registry grew into the largest collection of open-source packages in the world.',
      },
      {
        year: 'Today',
        title: 'From browsers to servers & mobile apps',
        story: 'Modern JavaScript runs web UIs, edge functions, REST APIs, CLI tools and cross-platform mobile and desktop apps.',
        fact: 'Every time you click Run in CodeSketch, JavaScript powers the editor, sound effects and live UI!',
      },
    ],
    gains: [
      {
        title: 'Bring webpages to life',
        summary: 'Respond to data, transform lists with `.map`/`.filter`/`.reduce`, and manage state cleanly.',
        example: 'You’ll turn raw JSON responses into formatted café menus, filtered searches and live totals.',
      },
      {
        title: 'Understand references & closures',
        summary: 'Know why copying arrays with `[...arr]` matters and how closures keep private state safely.',
        example: 'Avoid accidental shared-array bugs and build clean factory functions and callbacks.',
      },
      {
        title: 'Write calm async code',
        summary: 'Use `Promise`, `async`/`await` and `Promise.all` to fetch data and handle failures gracefully.',
        example: 'Fetch a price from another service with timeouts and recover cleanly with `try`/`catch`.',
      },
      {
        title: 'Ship real Node.js services',
        summary: 'Build zero-dependency Node scripts, `node:test` suites and HTTP microservices.',
        example: 'Finish with the two-service Sketch Café backend running locally on Node.js.',
      },
    ],
    uses: [
      {
        title: 'Interactive websites & React apps',
        summary: 'Build dynamic interfaces, animations, forms and single-page web applications.',
        realWorld: 'Powers React, Vue, Svelte, Next.js and almost every site you visit daily.',
        chapters: [1, 4, 6, 7],
      },
      {
        title: 'Node.js APIs & edge workers',
        summary: 'Run fast HTTP servers, webhooks and serverless functions using the exact same language.',
        realWorld: 'Used by Netflix, PayPal, Vercel, Cloudflare Workers and LinkedIn.',
        chapters: [8, 10, 11, 12],
      },
      {
        title: 'Mobile & desktop apps',
        summary: 'Share JavaScript logic across iOS, Android, macOS and Windows apps.',
        realWorld: 'Powers React Native, Expo, VS Code, Discord and Notion.',
        chapters: [5, 7, 9, 11],
      },
      {
        title: 'Browser extensions & automation',
        summary: 'Customize browsers, automate repetitive tasks and script developer workflows.',
        realWorld: 'Drives Chrome extensions, Playwright tests and CLI tooling.',
        chapters: [2, 3, 8, 10],
      },
    ],
  },

  typescript: {
    tagline: 'JavaScript with superpowers—catch bugs before your code ever runs.',
    whyHeadline: 'Why learn TypeScript?',
    whyBody: 'TypeScript adds a clean, optional-to-learn static type system right on top of JavaScript. Your editor autocompletes every field, flags typos immediately, and makes refactoring large codebases fearless.',
    history: [
      {
        year: '2012',
        title: 'Microsoft launches TypeScript',
        story: 'Anders Hejlsberg’s team built TypeScript as a strict superset of JavaScript so large web teams could scale safely without leaving the JS ecosystem.',
        fact: 'Every valid JavaScript program is already valid TypeScript—you can adopt types one file at a time.',
      },
      {
        year: '2016–2020',
        title: 'Strict null checks & union narrowing',
        story: 'TypeScript 2.0 introduced `strictNullChecks` and discriminated unions, wiping out huge categories of “cannot read property of undefined” bugs.',
        fact: 'CodeSketch itself is written in strict TypeScript—every lesson, route and glossary is type-checked at build time!',
      },
      {
        year: 'Today',
        title: 'The default language of modern web teams',
        story: 'From frontend frameworks to Node.js, Deno and Bun backends, TypeScript is now the industry standard for reliable full-stack JavaScript.',
        fact: 'Node 22+ can even run clean erasable TypeScript files directly out of the box!',
      },
    ],
    gains: [
      {
        title: 'Catch typos & null bugs instantly',
        summary: 'Let the compiler verify shapes, optional properties and missing switch cases before shipping.',
        example: 'If you misspell `order.price` or forget `"closed"` in a union, TypeScript points straight to the line.',
      },
      {
        title: 'Design expressive interfaces & unions',
        summary: 'Model real domain states with `interface`, `readonly`, literal unions and discriminated `Result` types.',
        example: 'Represent success and error outcomes cleanly without fragile runtime guesswork.',
      },
      {
        title: 'Master generics & utility types',
        summary: 'Write reusable typed helpers with `<T>`, `keyof`, `Record`, `Partial`, `Pick` and `Omit`.',
        example: 'Build one type-safe `first<T>()` or `Repository` interface that works across your whole app.',
      },
      {
        title: 'Architect typed full-stack apps',
        summary: 'Share contracts across classes, `unknown` validators, async APIs and Node microservices.',
        example: 'Finish with a strict, zero-dependency TypeScript Sketch Café backend and `node:test` suite.',
      },
    ],
    uses: [
      {
        title: 'Production React & Next.js apps',
        summary: 'Type component props, hooks, API payloads and state machines with full editor autocomplete.',
        realWorld: 'Standard across Vercel, Stripe, Linear, Shopify and Airbnb web apps.',
        chapters: [1, 3, 5, 8],
      },
      {
        title: 'Type-safe APIs & Node backends',
        summary: 'Enforce repository contracts, validate `unknown` requests and share types end to end.',
        realWorld: 'Powers tRPC, Hono, Prisma, Fastify and Cloudflare Workers.',
        chapters: [6, 9, 10, 11],
      },
      {
        title: 'Design systems & open-source libraries',
        summary: 'Give library users rock-solid autocomplete, generic helpers and safe refactors.',
        realWorld: 'Used by Vite, CodeMirror, Tailwind tooling and Radix/Base UI.',
        chapters: [4, 7, 8, 12],
      },
      {
        title: 'Full-stack monorepos',
        summary: 'Keep database models, backend routes and frontend UI locked in sync from one source of truth.',
        realWorld: 'Adopted by startups and enterprise teams shipping web + mobile together.',
        chapters: [3, 9, 11, 12],
      },
    ],
  },

  python: {
    tagline: 'Readable, versatile, and built so humans can think clearly.',
    whyHeadline: 'Why learn Python?',
    whyBody: 'Python strips away noisy punctuation so your code reads almost like plain English. That makes it both the friendliest first programming language and one of the most in-demand tools in tech.',
    history: [
      {
        year: '1991',
        title: 'Guido van Rossum’s holiday project',
        story: 'Dutch programmer Guido van Rossum created Python over Christmas 1989 and released 0.9.0 in 1991, aiming for a language that was fun to read and write.',
        fact: 'Python isn’t named after the snake—it’s named after the British comedy troupe Monty Python!',
      },
      {
        year: '2008',
        title: 'Python 3 cleans up the core',
        story: 'Python 3 unified text handling with full Unicode support and streamlined built-in tools as the web and data ecosystems exploded.',
        fact: '“Batteries included” means Python ships with tools for JSON, CSV, math, HTTP and testing out of the box.',
      },
      {
        year: 'Today',
        title: 'The universal Swiss Army knife',
        story: 'From school classrooms to AI research labs and backend startups, Python is the go-to language for turning an idea into working software fast.',
        fact: 'Most modern AI frameworks (PyTorch, TensorFlow, FastAPI) are driven directly from Python.',
      },
    ],
    gains: [
      {
        title: 'Think like a programmer',
        summary: 'Master variables, conditions, loops, functions and data structures without fighting syntax.',
        example: 'You’ll break messy problems into clean, testable steps that transfer directly to every other language.',
      },
      {
        title: 'Automate repetitive work',
        summary: 'Clean text, parse CSV and JSON files, and turn tedious manual tasks into one-second scripts.',
        example: 'Sort hundreds of records, filter reports or format invoices automatically in a few lines.',
      },
      {
        title: 'Structure real projects & tests',
        summary: 'Organize code into packages and classes, catch bugs early with exceptions and unit tests.',
        example: 'Separate business logic from storage with the repository pattern and verify it with unittest.',
      },
      {
        title: 'Build your first HTTP services',
        summary: 'Go from a one-line print statement to running two communicating café microservices locally.',
        example: 'Handle requests, timeouts and service outages cleanly using only Python’s standard library.',
      },
    ],
    uses: [
      {
        title: 'Automation & everyday scripts',
        summary: 'Rename files, scrape/parse data, clean spreadsheets and schedule daily workflows.',
        realWorld: 'Used by engineers, analysts and founders to save hours every week.',
        chapters: [1, 4, 9, 13],
      },
      {
        title: 'Data science & AI',
        summary: 'Explore datasets, transform collections, build pipelines and train machine-learning models.',
        realWorld: 'The primary language behind OpenAI SDKs, PyTorch, pandas and Jupyter.',
        chapters: [5, 6, 10, 12],
      },
      {
        title: 'Web backends & APIs',
        summary: 'Power web apps, bots and microservices with clean routing, JSON handling and tests.',
        realWorld: 'Used at Instagram, Spotify, Dropbox and thousands of FastAPI/Django backends.',
        chapters: [7, 8, 14, 15],
      },
      {
        title: 'Fast prototyping',
        summary: 'Test product ideas in an afternoon before investing weeks in heavy infrastructure.',
        realWorld: 'A favorite for hackathons, startups and internal company tools.',
        chapters: [3, 7, 11],
      },
    ],
  },

  go: {
    tagline: 'Simple, strongly typed, and built for the modern cloud.',
    whyHeadline: 'Why learn Go?',
    whyBody: 'Go gives you the speed and safety of a compiled language with a tiny keyword set you can hold in your head. It compiles in a blink and makes concurrent web servers feel effortless.',
    history: [
      {
        year: '2009',
        title: 'Designed at Google for calm scale',
        story: 'Robert Griesemer, Rob Pike and Ken Thompson designed Go because large teams were waiting minutes for C++ builds and fighting overly complex syntax.',
        fact: 'Go has only 25 keywords—fewer than almost any other mainstream backend language.',
      },
      {
        year: '2012',
        title: 'Go 1 & compatibility promise',
        story: 'Go 1.0 introduced a strict compatibility guarantee: code written over a decade ago still compiles and runs cleanly on modern Go toolchains.',
        fact: 'Go’s built-in `gofmt` tool ended team arguments over code formatting forever.',
      },
      {
        year: 'Today',
        title: 'The backbone of cloud infrastructure',
        story: 'Single-binary deployment, tiny memory footprints and goroutines made Go the default language for cloud platforms, CLIs and high-traffic APIs.',
        fact: 'Docker, Kubernetes, Terraform, Prometheus and Hugo are all written in Go.',
      },
    ],
    gains: [
      {
        title: 'Write fast, strongly typed code',
        summary: 'Catch whole classes of bugs at compile time while keeping code crisp and readable.',
        example: 'Use slices, maps, structs, pointers and interfaces to design clear, explicit APIs.',
      },
      {
        title: 'Handle concurrency calmly',
        summary: 'Run thousands of lightweight tasks side by side using goroutines and channels.',
        example: 'Fan out work across workers, coordinate timeouts and communicate safely without callback tangles.',
      },
      {
        title: 'Ship production HTTP APIs',
        summary: 'Build JSON web servers, streaming readers and table-driven tests with the standard library.',
        example: 'Compile a self-contained executable with zero external runtime dependencies.',
      },
      {
        title: 'Architect clean repositories',
        summary: 'Organize `cmd/` and `internal/` packages, inject dependencies via interfaces and split services.',
        example: 'Build and outage-test the two-service Sketch Café backend in Go.',
      },
    ],
    uses: [
      {
        title: 'Cloud APIs & microservices',
        summary: 'Serve tens of thousands of concurrent HTTP requests with low latency and simple deployments.',
        realWorld: 'Powers backend services at Cloudflare, Uber, Stripe, Monzo and Twitch.',
        chapters: [8, 11, 15],
      },
      {
        title: 'Fast CLI & developer tools',
        summary: 'Distribute one tiny native binary for macOS, Linux and Windows with instant startup.',
        realWorld: 'Powers GitHub CLI (`gh`), Docker CLI, Terraform and Tailscale.',
        chapters: [1, 12, 13, 14],
      },
      {
        title: 'Networking & streaming pipelines',
        summary: 'Process logs, files and network streams efficiently with `io.Reader` and `io.Writer`.',
        realWorld: 'Used in proxies, load balancers, message queues and observability agents.',
        chapters: [7, 9, 17, 19],
      },
      {
        title: 'DevOps & infrastructure',
        summary: 'Automate clusters, containers and cloud platforms with dependable, readable code.',
        realWorld: 'The language of Kubernetes, Prometheus, Caddy and CockroachDB.',
        chapters: [10, 11, 14, 15],
      },
    ],
  },

  rust: {
    tagline: 'Blazingly fast, memory-safe, and fiercely reliable.',
    whyHeadline: 'Why learn Rust?',
    whyBody: 'Rust lets you write software as fast as C and C++ while its compiler prevents crashes, null-pointer bugs and data races before your program ever runs. Learning Rust permanently upgrades how you think about memory.',
    history: [
      {
        year: '2010',
        title: 'Born at Mozilla to stop memory bugs',
        story: 'Graydon Hoare began Rust to build safer browser engines after seeing how ~70% of severe security bugs came from memory mistakes.',
        fact: 'Rust’s mascot Ferris the crab comes from “ferrous” (iron)—a playful nod to rust!',
      },
      {
        year: '2015',
        title: 'Rust 1.0 brings ownership mainstream',
        story: 'Rust 1.0 proved you don’t need a garbage collector to get memory safety: ownership and borrowing verify lifetimes at compile time.',
        fact: 'Developers have voted Rust the “most admired programming language” in Stack Overflow’s survey for nearly a decade.',
      },
      {
        year: 'Today',
        title: 'Powering browsers, clouds & kernels',
        story: 'Major tech companies use Rust for performance-critical services, developer tools, WebAssembly apps and operating-system components.',
        fact: 'Rust runs inside Cloudflare, AWS Firecracker, Discord, Figma, Deno and the Linux kernel.',
      },
    ],
    gains: [
      {
        title: 'Understand memory up close',
        summary: 'See exactly who owns a value, when it moves, and how borrowing prevents dangling data.',
        example: 'Turn confusing runtime crashes into clear, helpful compiler hints you fix in seconds.',
      },
      {
        title: 'Model impossible states away',
        summary: 'Replace fragile null checks with `Option`, `Result`, enums and exhaustive `match` patterns.',
        example: 'Every missing value or error path is handled explicitly so surprises don’t hit users.',
      },
      {
        title: 'Compose clean, zero-cost abstractions',
        summary: 'Use traits, generics and iterators to write expressive code that compiles to tight machine instructions.',
        example: 'Chain iterator pipelines and generic traits without paying a hidden runtime penalty.',
      },
      {
        title: 'Build fearless concurrent systems',
        summary: 'Share data safely across threads and build tested Cargo workspaces and HTTP services.',
        example: 'Ship the multi-binary Sketch Café backend in Rust with `cargo test`.',
      },
    ],
    uses: [
      {
        title: 'High-speed backends & proxies',
        summary: 'Run ultra-low-latency APIs and edge proxies with predictable memory and zero GC pauses.',
        realWorld: 'Powers Cloudflare Pingora, Discord’s read-states service and AWS Lambda’s runtime.',
        chapters: [7, 8, 11, 17],
      },
      {
        title: 'Next-gen dev tools & compilers',
        summary: 'Build lightning-fast linters, bundlers, search tools and terminal apps.',
        realWorld: 'Powers ripgrep, uv, Ruff, Turbopack, SWC and Rolldown (which bundles CodeSketch!).',
        chapters: [5, 6, 9, 16],
      },
      {
        title: 'WebAssembly & browser engines',
        summary: 'Compile Rust to WebAssembly for desktop-speed graphics, audio and editors right in the browser.',
        realWorld: 'Used by Figma, Firefox’s Stylo engine and browser video editors.',
        chapters: [10, 13, 14, 15],
      },
      {
        title: 'Systems, databases & embedded',
        summary: 'Write reliable OS components, storage engines and robotics firmware without memory leaks.',
        realWorld: 'Adopted in the Linux kernel, Android, Windows and SurrealDB.',
        chapters: [5, 15, 16, 17],
      },
    ],
  },

  csharp: {
    tagline: 'Expressive, strongly typed, and built for web APIs, apps and games.',
    whyHeadline: 'Why learn C#?',
    whyBody: 'C# blends the safety and speed of a compiled, strongly typed language with modern ergonomics like LINQ queries, pattern matching, immutable records and first-class async/await.',
    history: [
      {
        year: '2000',
        title: 'Anders Hejlsberg designs C# at Microsoft',
        story: 'Created by Anders Hejlsberg (the mind behind Turbo Pascal, Delphi and later TypeScript) to combine C-family speed with clean, safe object-oriented productivity.',
        fact: 'The # symbol echoes musical sharp notation—a half-step above C, and visually four plus signs stacked in a 2×2 grid.',
      },
      {
        year: '2016',
        title: '.NET Core goes open source & cross-platform',
        story: 'Microsoft rewrote the runtime as open-source .NET Core, bringing blazing-fast C# servers to Linux, macOS, Docker containers and cloud workloads.',
        fact: 'ASP.NET Core regularly ranks among the fastest web frameworks in independent TechEmpower benchmarks.',
      },
      {
        year: 'Today',
        title: 'One modern language for APIs, cloud & games',
        story: 'Modern C# ships with top-level statements, pattern matching, records, nullable reference types and NativeAOT—powering everything from enterprise backends to indie games.',
        fact: 'Unity—the world’s most popular game engine for indie and mobile games—uses C# as its primary scripting language.',
      },
    ],
    gains: [
      {
        title: 'Write crisp, strongly typed code',
        summary: 'Catch mismatched types, missing switch arms and null bugs at compile time with Roslyn.',
        example: 'Use `var`, `decimal`, `record` and pattern matching so business rules read cleanly and stay safe.',
      },
      {
        title: 'Query any data fluently with LINQ',
        summary: 'Filter, transform, sort and group lists or database records with one unified pipeline syntax.',
        example: 'Replace tangled nested loops with readable `.Where()`, `.OrderBy()` and `.Sum()` chains.',
      },
      {
        title: 'Handle async I/O cleanly',
        summary: 'Use C#’s pioneering `async`/`await` model and `Task.WhenAll` to keep apps and APIs responsive.',
        example: 'Run concurrent requests with built-in timeouts via `CancellationTokenSource`.',
      },
      {
        title: 'Ship real .NET projects & services',
        summary: 'Structure code with interfaces, immutable records, JSON serialization and clean dependency injection.',
        example: 'Build and run the two-service Sketch Café backend in C# with zero external packages.',
      },
    ],
    uses: [
      {
        title: 'Web APIs & cloud backends',
        summary: 'Build high-throughput REST, GraphQL and gRPC services with ASP.NET Core and Entity Framework.',
        realWorld: 'Powers Stack Overflow, Microsoft Azure services, Bing and fintech platforms worldwide.',
        chapters: [6, 7, 10, 11],
      },
      {
        title: '2D & 3D game development',
        summary: 'Script player movement, physics, inventory systems and AI behaviors with predictable performance.',
        realWorld: 'Used in Unity and Godot games including Hollow Knight, Cuphead, Ori and Beat Saber.',
        chapters: [3, 5, 6, 12],
      },
      {
        title: 'Cross-platform desktop & mobile apps',
        summary: 'Share one C# codebase across Windows, macOS, iOS and Android using .NET MAUI or Avalonia.',
        realWorld: 'Ideal for developer tools, audio/creative apps and internal enterprise dashboards.',
        chapters: [7, 8, 9, 11],
      },
      {
        title: 'Data pipelines & developer tooling',
        summary: 'Parse JSON, process streams and query in-memory collections at near-native compiled speed.',
        realWorld: 'Drives Roslyn analyzers, MSBuild, NuGet and high-volume financial clearing engines.',
        chapters: [2, 9, 10, 12],
      },
    ],
  },

  cpp: {
    tagline: 'Zero-overhead abstractions, RAII, and the engine behind high-performance software.',
    whyHeadline: 'Why learn C++?',
    whyBody: 'Modern C++23 combines direct hardware control with clean, expressive abstractions like RAII, smart pointers, ranges and concepts. It powers game engines, browsers, databases and AI runtimes.',
    history: [
      {
        year: '1979',
        title: 'C with Classes at Bell Labs',
        story: 'Bjarne Stroustrup added classes and strong type checking to C so engineers could write high-level simulations without paying a runtime speed penalty.',
        fact: 'The name C++ is a play on C’s increment operator `++`, meaning “one step beyond C”.',
      },
      {
        year: '2011',
        title: 'Modern C++11 changes everything',
        story: 'Move semantics, `auto`, lambdas and `std::unique_ptr` replaced manual `new`/`delete` with automatic RAII ownership.',
        fact: 'Modern C++ code rarely writes raw `delete`—smart pointers and containers clean up deterministically.',
      },
      {
        year: 'Today',
        title: 'C++20/23 with concepts, ranges & expected',
        story: 'C++20 and C++23 brought readable template constraints (`concept`), lazy `std::views` pipelines and `std::expected` for typed error handling.',
        fact: 'Unreal Engine, Chromium, LLVM, SQLite/ClickHouse and PyTorch’s C++ core are built in C++.',
      },
    ],
    gains: [
      {
        title: 'Think clearly about stack vs heap',
        summary: 'Control value copies, `const&` borrows, move semantics and deterministic RAII lifetimes.',
        example: 'Write classes and `std::unique_ptr` handles that release resources automatically on scope exit.',
      },
      {
        title: 'Write modern, expressive C++23',
        summary: 'Use `std::vector`, `std::string_view`, `std::optional`, `std::expected` and `std::views` ranges.',
        example: 'Filter and transform collections cleanly without raw pointer arithmetic or manual loops.',
      },
      {
        title: 'Build zero-overhead generic code',
        summary: 'Write templates constrained by C++20 `concept`s so the compiler produces fast specialized code.',
        example: 'Combine compile-time templates with `std::variant` and `virtual` interfaces when needed.',
      },
      {
        title: 'Ship native C++ binaries',
        summary: 'Structure header/source modules with CMake, protect shared state with `std::mutex` and build TCP services.',
        example: 'Compile and test the zero-dependency C++23 Sketch Café backend locally.',
      },
    ],
    uses: [
      {
        title: 'Game engines & real-time 3D',
        summary: 'Drive 60–240 FPS physics, shaders and audio with deterministic memory and zero garbage-collection pauses.',
        realWorld: 'Powers Unreal Engine, Godot, Frostbite and nearly every AAA game studio.',
        chapters: [2, 5, 7, 8],
      },
      {
        title: 'AI runtimes & high-frequency compute',
        summary: 'Execute tensor kernels, CUDA bridges and low-latency trading engines at peak CPU/GPU throughput.',
        realWorld: 'Underlies PyTorch (libtorch), TensorFlow, llama.cpp and ONNX Runtime.',
        chapters: [4, 9, 10, 12],
      },
      {
        title: 'Browsers, compilers & databases',
        summary: 'Parse, optimize and index gigabytes of data with fine-grained cache locality.',
        realWorld: 'Powers Chromium/V8, LLVM/Clang, ClickHouse, DuckDB and RocksDB.',
        chapters: [5, 6, 8, 11],
      },
      {
        title: 'Embedded & robotics systems',
        summary: 'Run deterministic firmware on drones, audio DSPs and industrial controllers.',
        realWorld: 'Used in SpaceX flight software, autonomous vehicles and embedded audio synths.',
        chapters: [2, 7, 11, 12],
      },
    ],
  },

  zig: {
    tagline: 'No hidden control flow, no hidden allocations—just clear, fast systems code.',
    whyHeadline: 'Why learn Zig?',
    whyBody: 'Zig strips away preprocessor macros, hidden memory allocations and mysterious runtime behavior. Every allocator is passed explicitly, `defer` keeps cleanup next to setup, and `comptime` replaces complex template languages.',
    history: [
      {
        year: '2016',
        title: 'Created by Andrew Kelley',
        story: 'Andrew Kelley started Zig to build a systems language as simple and transparent as C, but with safety checks, error unions and a built-in build system.',
        fact: 'Zig ships with a full C/C++ cross-compiler (`zig cc`) out of the box.',
      },
      {
        year: '2020',
        title: 'Comptime & explicit allocators shine',
        story: 'Instead of adding a separate macro or generics language, Zig let regular Zig code run at compile time with `comptime`.',
        fact: 'Zig’s `std.testing.allocator` automatically fails any unit test that leaks even a single byte.',
      },
      {
        year: 'Today',
        title: 'Powering next-gen developer tools',
        story: 'Teams choose Zig for blazing-fast runtimes, terminals, databases and drop-in C library replacements.',
        fact: 'Bun (JavaScript runtime), Ghostty (terminal), TigerBeetle (financial DB) and Mach are built in Zig.',
      },
    ],
    gains: [
      {
        title: 'Control memory explicitly',
        summary: 'Pass `std.mem.Allocator` into data structures, pair resources with `defer`, and catch leaks automatically.',
        example: 'Swap `FixedBufferAllocator`, `ArenaAllocator` and `GeneralPurposeAllocator` with one line.',
      },
      {
        title: 'Handle null and errors cleanly',
        summary: 'Replace null-pointer crashes and error codes with optionals (`?T`) and error unions (`!T`).',
        example: 'Use `orelse`, `try`, `catch` and `errdefer` so failure paths are always explicit and readable.',
      },
      {
        title: 'Write generics with comptime',
        summary: 'Use the exact same Zig syntax at compile time to build generic functions, data structures and reflection.',
        example: 'Implement a reusable `Stack(T)` and inspect struct fields with `@typeInfo` and `inline for`.',
      },
      {
        title: 'Build & test with one toolchain',
        summary: 'Use `zig build`, built-in `test` blocks and `packed struct` bitfields with zero external dependencies.',
        example: 'Compile, leak-test and run the Sketch Café Zig backend and TCP services locally.',
      },
    ],
    uses: [
      {
        title: 'Ultra-fast developer tools & runtimes',
        summary: 'Start in milliseconds with tiny native binaries and direct OS system calls.',
        realWorld: 'Powers Bun, Ghostty, ZLS and high-speed build/bundling tools.',
        chapters: [1, 5, 10, 11],
      },
      {
        title: 'Databases & mission-critical servers',
        summary: 'Pre-allocate fixed memory pools with deterministic latency and zero GC pauses.',
        realWorld: 'Powers TigerBeetle’s distributed financial accounting database.',
        chapters: [6, 8, 9, 12],
      },
      {
        title: 'Game engines & graphics',
        summary: 'Interoperate directly with C libraries like SDL, Vulkan and WebGPU without wrapper boilerplate.',
        realWorld: 'Used in the Mach engine, indie games and custom WebAssembly graphics tools.',
        chapters: [2, 6, 9, 12],
      },
      {
        title: 'Embedded & OS kernels',
        summary: 'Use `packed struct` hardware registers and freestanding builds with zero hidden runtime.',
        realWorld: 'Ideal for microcontrollers, bootloaders, audio DSP and WebAssembly modules.',
        chapters: [2, 9, 11, 12],
      },
    ],
  },
}
