import type {Language} from './course'

export type LevelId = 'beginner' | 'intermediate' | 'advanced'
export type Experience = 'new' | 'some' | 'coder'
export type Goal = 'unsure' | 'websites' | 'apps' | 'backend' | 'systems'

export interface CourseTier {
  id: LevelId
  step: string
  label: string
  headline: string
  note: string
  languages: Language[]
}

export const courseTiers: CourseTier[] = [
  {
    id: 'beginner',
    step: '01',
    label: 'Beginner',
    headline: 'Start here — no coding background needed',
    note: 'Begin visually with HTML & CSS, make pages interactive with JavaScript, or learn clean programming logic with Python.',
    languages: ['html-css', 'javascript', 'python'],
  },
  {
    id: 'intermediate',
    step: '02',
    label: 'Intermediate',
    headline: 'Add static types, servers and real APIs',
    note: 'Upgrade JavaScript with TypeScript, build web apps, APIs and games with C#, or ship concurrent backend services in Go.',
    languages: ['typescript', 'csharp', 'go'],
  },
  {
    id: 'advanced',
    step: '03',
    label: 'Advanced',
    headline: 'Master memory, ownership and speed',
    note: 'See how a computer manages memory up close and build fast, reliable systems software with Rust, C++ or Zig.',
    languages: ['rust', 'cpp', 'zig'],
  },
]

export const courseMeta: Record<Language, {
  level: LevelId
  levelLabel: string
  badge: string
  highlights: string[]
  description: string
}> = {
  'html-css': {
    level: 'beginner',
    levelLabel: 'Beginner',
    badge: 'Start here',
    highlights: ['Live browser preview', 'Box model & Grid', 'Zero setup'],
    description: 'Design real webpages, responsive layouts and polished styles live in your browser.',
  },
  javascript: {
    level: 'beginner',
    levelLabel: 'Beginner',
    badge: 'Web logic',
    highlights: ['Runs in browser', 'Arrays & closures', 'Async & Promises'],
    description: 'Make webpages interactive and build full-stack apps with the language of the web.',
  },
  python: {
    level: 'beginner',
    levelLabel: 'Beginner',
    badge: 'First code',
    highlights: ['Plain-English syntax', 'Runs in browser', 'Data & scripts'],
    description: 'Write your first scripts and turn everyday tasks into clean, readable programs.',
  },
  typescript: {
    level: 'intermediate',
    levelLabel: 'Intermediate',
    badge: 'Typed JS',
    highlights: ['Interfaces & unions', 'Generics & narrowing', 'Strict safety'],
    description: 'Add static types to JavaScript so your editor catches bugs before your code ever runs.',
  },
  csharp: {
    level: 'intermediate',
    levelLabel: 'Intermediate',
    badge: '.NET & games',
    highlights: ['Records & LINQ', 'Pattern matching', 'Async & .NET'],
    description: 'Build web APIs, desktop apps and Unity games with modern strongly typed C# and .NET.',
  },
  go: {
    level: 'intermediate',
    levelLabel: 'Intermediate',
    badge: 'Servers & APIs',
    highlights: ['Typed & fast', 'HTTP & microservices', 'Concurrency'],
    description: 'Build web servers, APIs and dependable command-line tools with simple, readable code.',
  },
  rust: {
    level: 'advanced',
    levelLabel: 'Advanced',
    badge: 'Systems & memory',
    highlights: ['Ownership & borrowing', 'Zero-cost safety', 'Threads & async'],
    description: 'Build fast, rock-solid programs and understand how memory works up close.',
  },
  cpp: {
    level: 'advanced',
    levelLabel: 'Advanced',
    badge: 'Engines & RAII',
    highlights: ['Modern C++23', 'RAII & smart pointers', 'Templates & ranges'],
    description: 'Write high-performance game engines, compilers and native apps with modern C++23.',
  },
  zig: {
    level: 'advanced',
    levelLabel: 'Advanced',
    badge: 'Explicit control',
    highlights: ['Explicit allocators', 'Comptime generics', 'Error unions & defer'],
    description: 'Control every byte and allocation with zero hidden control flow and compile-time power.',
  },
}

export interface ChapterTier {
  id: LevelId
  label: string
  note: string
  start: number
  end: number
}

export const chapterTiers: Record<Language, ChapterTier[]> = {
  'html-css': [
    {id: 'beginner', label: 'Beginner', note: 'Structure real webpages with semantic HTML, links, lists, tables and forms.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Style pages with CSS rules, typography, colors, the box model and Flexbox.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Build responsive CSS Grids, layered layouts, animations and accessible interfaces.', start: 8, end: 12},
  ],
  javascript: [
    {id: 'beginner', label: 'Beginner', note: 'Learn console output, let/const, strict equality, loops and arrow functions.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Master arrays, map/filter/reduce, objects, spread copies, Maps, Sets and JSON.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Dive into closures, classes, error handling, async/await Promises and clean architecture.', start: 8, end: 12},
  ],
  python: [
    {id: 'beginner', label: 'Beginner', note: 'Write your first scripts with variables, decisions, loops and lists.', start: 0, end: 5},
    {id: 'intermediate', label: 'Intermediate', note: 'Organize code using dictionaries, functions, error handling, classes and text tools.', start: 5, end: 10},
    {id: 'advanced', label: 'Advanced', note: 'Work with decorators, generators, files, structured objects and automated tests.', start: 10, end: 15},
  ],
  typescript: [
    {id: 'beginner', label: 'Beginner', note: 'Add type annotations, inference, typed arrays, tuples, interfaces and typed functions.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Master union narrowing, discriminated unions, generics and utility types.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Enforce class contracts, validate unknown inputs, type async Promises and const patterns.', start: 8, end: 12},
  ],
  csharp: [
    {id: 'beginner', label: 'Beginner', note: 'Write modern top-level C# with strong types, decimal money, switch expressions and methods.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Master List, Dictionary, value vs reference types, records, interfaces, generics and null safety.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Query data with LINQ, serialize JSON, await async Tasks and compose modern C# patterns.', start: 8, end: 12},
  ],
  go: [
    {id: 'beginner', label: 'Beginner', note: 'Learn Go syntax, types, control flow, functions, slices, maps and structs.', start: 0, end: 6},
    {id: 'intermediate', label: 'Intermediate', note: 'Master pointers, interfaces, error handling, generics, goroutines and testing.', start: 6, end: 14},
    {id: 'advanced', label: 'Advanced', note: 'Build HTTP APIs, streaming readers, iterators, reflection and complete mini projects.', start: 14, end: 20},
  ],
  rust: [
    {id: 'beginner', label: 'Beginner', note: 'Start with Rust syntax, mutability, control flow, ownership and borrowing.', start: 0, end: 6},
    {id: 'intermediate', label: 'Intermediate', note: 'Model data with structs, enums, Option/Result, iterators, generics and traits.', start: 6, end: 11},
    {id: 'advanced', label: 'Advanced', note: 'Deep dive into pattern matching, trait objects, smart pointers, streams and concurrency.', start: 11, end: 17},
  ],
  cpp: [
    {id: 'beginner', label: 'Beginner', note: 'Write modern C++23 with std::cout, constexpr, structs, control flow and references.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Master std::vector, string_view, maps, optionals, RAII classes and std::unique_ptr.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Build generic templates, concepts, ranges, virtual interfaces, std::expected and threads.', start: 8, end: 12},
  ],
  zig: [
    {id: 'beginner', label: 'Beginner', note: 'Start with Zig syntax, sized integers, switch expressions, loops, functions and defer.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Model data with slices, structs, tagged unions, optionals (?T) and error unions (!T).', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Master pointers, explicit allocators, ArrayList, comptime generics and packed structs.', start: 8, end: 12},
  ],
}

export const experienceOptions: {id: Experience, label: string, hint: string}[] = [
  {id: 'new', label: 'Brand new to coding', hint: 'Never written code before'},
  {id: 'some', label: 'Tried a little before', hint: 'Know basic concepts or HTML'},
  {id: 'coder', label: 'I already code', hint: 'Looking for a new language'},
]

export const goalOptions: {id: Goal, label: string, hint: string}[] = [
  {id: 'unsure', label: 'Not sure — guide me!', hint: 'Give me the smoothest order'},
  {id: 'websites', label: 'Websites & visual UI', hint: 'Pages, interactivity & React'},
  {id: 'apps', label: 'Scripts & everyday apps', hint: 'Logic, automation & tools'},
  {id: 'backend', label: 'Web servers & APIs', hint: 'Backends & microservices'},
  {id: 'systems', label: 'Systems & memory', hint: 'Performance & safety'},
]

export interface RoadmapStep {
  language: Language
  why: string
  milestone: string
}

export interface LearningPlan {
  title: string
  summary: string
  steps: RoadmapStep[]
}

const stepReasons: Record<Language, {why: string, milestone: string}> = {
  'html-css': {
    why: 'Instant visual feedback in your browser with zero setup—ideal for building confidence fast.',
    milestone: 'Finish with a responsive, dark-mode-ready Sketch Café website.',
  },
  javascript: {
    why: 'Turns static webpages into interactive apps and teaches functions, arrays, objects and async code.',
    milestone: 'Build an interactive browser order board backed by ES modules and localStorage.',
  },
  python: {
    why: 'Clean, readable syntax lets you focus on logic, loops, functions and problem solving.',
    milestone: 'Write a tested CLI and automated CSV/JSON daily sales report pipeline.',
  },
  typescript: {
    why: 'Adds static types, interfaces and union narrowing onto JavaScript so large apps stay bug-free.',
    milestone: 'Ship a strictly typed Sketch Café contract with compiler-checked validation.',
  },
  csharp: {
    why: 'Combines crisp strong typing, LINQ queries, records and async/await for APIs, apps and Unity games.',
    milestone: 'Build a tested .NET Sketch Café domain with records, IRepository and LINQ.',
  },
  go: {
    why: 'Adds static types, fast tooling, HTTP servers and straightforward concurrency.',
    milestone: 'Ship tested web services and split Sketch Café into two Go microservices.',
  },
  rust: {
    why: 'Teaches ownership, borrowing and zero-cost reliability at the systems level.',
    milestone: 'Build a fearless concurrent Rust engine with traits, Option and release builds.',
  },
  cpp: {
    why: 'Teaches value semantics, RAII resource management, templates and modern C++23.',
    milestone: 'Compile a multi-threaded C++23 native engine with RAII and -O3 benchmarks.',
  },
  zig: {
    why: 'Removes hidden allocations and macros with explicit allocators, defer and comptime.',
    milestone: 'Ship a leak-checked, cross-compiled Zig binary using ArenaAllocator and comptime.',
  },
}

const makeStep = (language: Language, customWhy?: string): RoadmapStep => ({
  language,
  why: customWhy ?? stepReasons[language].why,
  milestone: stepReasons[language].milestone,
})

export function recommendPlan(experience: Experience, goal: Goal): LearningPlan {
  if (goal === 'websites') {
    if (experience === 'coder') {
      return {
        title: 'Modern Frontend & TypeScript Path',
        summary: 'Sharpen semantic HTML & CSS layouts, then master strict TypeScript for scalable web apps.',
        steps: [
          makeStep('html-css', 'Master semantic markup, Flexbox, CSS Grid and accessible design tokens.'),
          makeStep('typescript', 'Write rock-solid typed UI logic, discriminated unions and generic helpers.'),
          makeStep('go', 'Optional: pair your frontend with a fast compiled Go API.'),
        ],
      }
    }
    return {
      title: 'Complete Web Developer Path',
      summary: 'The classic web trio from scratch: structure & style with HTML & CSS, add interactivity in JavaScript, then scale safely with TypeScript.',
      steps: [
        makeStep('html-css'),
        makeStep('javascript'),
        makeStep('typescript'),
      ],
    }
  }

  if (goal === 'apps') {
    if (experience === 'new') {
      return {
        title: 'Friendly First-Coder Path',
        summary: 'Start visually with HTML & CSS, build programming habits in Python and JavaScript, then add TypeScript safety.',
        steps: [
          makeStep('html-css', 'Get quick visual wins while learning how files and code structure work.'),
          makeStep('python'),
          makeStep('javascript'),
          makeStep('typescript'),
        ],
      }
    }
    return {
      title: 'Full-Stack Scripts & Apps Path',
      summary: 'Combine Python for fast automation with JavaScript and TypeScript for interactive apps.',
      steps: [
        makeStep('python'),
        makeStep('javascript'),
        makeStep('typescript'),
      ],
    }
  }

  if (goal === 'backend') {
    if (experience === 'coder') {
      return {
        title: 'Backend & Microservices Path',
        summary: 'Compare typed Node APIs in TypeScript with C#/.NET’s rich ecosystem, Go’s concurrency and Rust’s performance.',
        steps: [
          makeStep('typescript'),
          makeStep('csharp'),
          makeStep('go'),
          makeStep('rust'),
        ],
      }
    }
    return {
      title: 'From Basics to Backend APIs',
      summary: 'Learn programming fundamentals in JavaScript, add TypeScript contracts, then scale up with C# and Go servers.',
      steps: [
        ...(experience === 'new' ? [makeStep('html-css', 'Understand how browsers talk to servers before building APIs.')] : []),
        makeStep('javascript', 'Learn async/await, JSON and HTTP request handling.'),
        makeStep('typescript', 'Add strict contracts and validation to your APIs.'),
        makeStep('csharp', 'Build strongly typed .NET services with LINQ, records and async Tasks.'),
        makeStep('go'),
      ],
    }
  }

  if (goal === 'systems') {
    if (experience === 'coder') {
      return {
        title: 'Systems & Memory Mastery Path',
        summary: 'Compare three modern systems philosophies: Rust’s borrow checker, modern C++23 RAII, and Zig’s explicit allocators.',
        steps: [
          makeStep('rust'),
          makeStep('cpp', 'Master RAII, smart pointers, templates and modern C++23 used in engines and infrastructure.'),
          makeStep('zig', 'See how explicit allocators, defer and comptime simplify low-level systems code.'),
        ],
      }
    }
    return {
      title: 'Stepped Path to Systems Programming',
      summary: 'Build fluency with Python and statically typed Go first so Rust’s ownership rules click immediately.',
      steps: [
        ...(experience === 'new' ? [makeStep('html-css', 'Build initial confidence with zero-setup visual lessons.')] : []),
        makeStep('python', 'Get comfortable with loops, functions and data structures.'),
        makeStep('go', 'Bridge into static types, pointers and compiled binaries.'),
        makeStep('rust'),
      ],
    }
  }

  if (experience === 'coder') {
    return {
      title: 'TypeScript → Go → Rust Upgrade Path',
      summary: 'Level up through strict TypeScript, cloud-native Go services and systems-level Rust.',
      steps: [
        makeStep('typescript'),
        makeStep('go'),
        makeStep('rust'),
      ],
    }
  }
  return {
    title: 'Complete Beginner → Advanced Roadmap',
    summary: 'The smoothest progression across CodeSketch: start visually with HTML & CSS, add JavaScript logic, upgrade to TypeScript, build servers in Go, and master Rust.',
    steps: [
      makeStep('html-css'),
      makeStep('javascript'),
      makeStep('typescript'),
      makeStep('go'),
      makeStep('rust'),
    ],
  }
}
