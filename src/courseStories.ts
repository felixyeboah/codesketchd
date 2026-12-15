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
}
