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
    note: 'Begin with HTML & CSS to see visual results on your very first line, then learn core programming logic with Python.',
    languages: ['html-css', 'python'],
  },
  {
    id: 'intermediate',
    step: '02',
    label: 'Intermediate',
    headline: 'Build real servers, APIs and tools',
    note: 'Take your fundamentals further with types, clean project structure, HTTP APIs and concurrency in Go.',
    languages: ['go'],
  },
  {
    id: 'advanced',
    step: '03',
    label: 'Advanced',
    headline: 'Master memory, ownership and speed',
    note: 'See how a computer manages memory up close and build fast, reliable systems software with Rust.',
    languages: ['rust'],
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
  python: {
    level: 'beginner',
    levelLabel: 'Beginner',
    badge: 'First code',
    highlights: ['Plain-English syntax', 'Runs in browser', 'Data & scripts'],
    description: 'Write your first scripts and turn everyday tasks into clean, readable programs.',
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
}

export interface ChapterTier {
  id: LevelId
  label: string
  note: string
  start: number
  end: number
}

// Slices of chapterOrder (reading order) for each course's Learning Path.
export const chapterTiers: Record<Language, ChapterTier[]> = {
  'html-css': [
    {id: 'beginner', label: 'Beginner', note: 'Structure real webpages with semantic HTML, links, lists, tables and forms.', start: 0, end: 4},
    {id: 'intermediate', label: 'Intermediate', note: 'Style pages with CSS rules, typography, colors, the box model and Flexbox.', start: 4, end: 8},
    {id: 'advanced', label: 'Advanced', note: 'Build responsive CSS Grids, layered layouts, animations and accessible interfaces.', start: 8, end: 12},
  ],
  python: [
    {id: 'beginner', label: 'Beginner', note: 'Write your first scripts with variables, decisions, loops and lists.', start: 0, end: 5},
    {id: 'intermediate', label: 'Intermediate', note: 'Organize code using dictionaries, functions, error handling, classes and text tools.', start: 5, end: 10},
    {id: 'advanced', label: 'Advanced', note: 'Work with decorators, generators, files, structured objects and automated tests.', start: 10, end: 15},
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
}

export const experienceOptions: {id: Experience, label: string, hint: string}[] = [
  {id: 'new', label: 'Brand new to coding', hint: 'Never written code before'},
  {id: 'some', label: 'Tried a little before', hint: 'Know basic concepts or HTML'},
  {id: 'coder', label: 'I already code', hint: 'Looking for a new language'},
]

export const goalOptions: {id: Goal, label: string, hint: string}[] = [
  {id: 'unsure', label: 'Not sure — guide me!', hint: 'Give me the smoothest order'},
  {id: 'websites', label: 'Websites & visual UI', hint: 'Pages, layouts and styling'},
  {id: 'apps', label: 'Scripts & everyday apps', hint: 'Logic, automation and tools'},
  {id: 'backend', label: 'Web servers & APIs', hint: 'Backends and microservices'},
  {id: 'systems', label: 'Systems & memory', hint: 'Performance and safety'},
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
  python: {
    why: 'Clean, readable syntax lets you focus on logic, loops, functions and problem solving.',
    milestone: 'Build scripts, parse data and run a working café receipt app.',
  },
  go: {
    why: 'Adds static types, fast tooling, HTTP servers and straightforward concurrency.',
    milestone: 'Ship tested web services and split an app into two microservices.',
  },
  rust: {
    why: 'Teaches ownership, borrowing and zero-cost reliability at the systems level.',
    milestone: 'Write memory-safe concurrent programs with compiler-checked guarantees.',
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
        title: 'Frontend & Full-Stack Web Path',
        summary: 'Sharpen modern semantic HTML, Flexbox, Grid and CSS architecture, then pair your pages with a fast Go API.',
        steps: [
          makeStep('html-css', 'Master semantic markup, the box model, Flexbox, CSS Grid and accessible design tokens.'),
          makeStep('go', 'Pair your frontend skills with clean HTTP APIs and backend services.'),
        ],
      }
    }
    return {
      title: 'Web Designer to Developer Path',
      summary: 'Start visually with HTML & CSS right in your browser, then add Python for programming logic and Go for web backends.',
      steps: [
        makeStep('html-css'),
        makeStep('python', 'Add programming fundamentals—variables, logic, functions and data—once pages feel natural.'),
        makeStep('go', 'Step up to building the web servers that power real websites.'),
      ],
    }
  }

  if (goal === 'apps') {
    if (experience === 'new') {
      return {
        title: 'Friendly First-Coder Path',
        summary: 'Get a quick visual win with HTML & CSS, then dive into Python to turn everyday tasks into real programs.',
        steps: [
          makeStep('html-css', 'Learn how tags, structure and files work visually before tackling programming logic.'),
          makeStep('python'),
          makeStep('go', 'Level up to compiled tools and web APIs once Python clicks.'),
        ],
      }
    }
    return {
      title: 'Scripts & Practical Tools Path',
      summary: 'Jump straight into Python to build scripts and small apps, then expand to compiled Go tools and Rust reliability.',
      steps: [
        makeStep('python'),
        makeStep('go'),
        makeStep('rust'),
      ],
    }
  }

  if (goal === 'backend') {
    if (experience === 'coder') {
      return {
        title: 'Backend & Microservices Path',
        summary: 'Start with Go for HTTP APIs and concurrency, then add Rust for high-throughput, memory-safe services.',
        steps: [
          makeStep('go'),
          makeStep('rust'),
        ],
      }
    }
    return {
      title: 'From Basics to Backend Services',
      summary: 'Build rock-solid programming habits in Python first, then step up to Go servers and microservices.',
      steps: [
        ...(experience === 'new' ? [makeStep('html-css', 'Understand how browsers and webpages work before building servers for them.')] : []),
        makeStep('python', 'Learn variables, loops, functions and HTTP fundamentals in an approachable language.'),
        makeStep('go'),
      ],
    }
  }

  if (goal === 'systems') {
    if (experience === 'coder') {
      return {
        title: 'Systems & Memory Mastery Path',
        summary: 'Jump right into Rust to master ownership, borrowing, traits and fearless concurrency.',
        steps: [
          makeStep('rust'),
          makeStep('go', 'Optionally compare Rust’s ownership model with Go’s garbage-collected concurrency.'),
        ],
      }
    }
    return {
      title: 'Stepped Path to Systems Programming',
      summary: 'Build programming fluency with Python and typed Go first so Rust’s ownership rules click immediately.',
      steps: [
        ...(experience === 'new' ? [makeStep('html-css', 'Start with zero-setup visual wins to get comfortable reading and editing code.')] : []),
        makeStep('python', 'Build comfort with loops, functions and data structures before adding types.'),
        makeStep('go', 'Bridge into static types, pointers and compiled binaries.'),
        makeStep('rust'),
      ],
    }
  }

  // Default: 'unsure' — complete beginner-to-advanced guided roadmap!
  if (experience === 'coder') {
    return {
      title: 'Full-Stack to Systems Roadmap',
      summary: 'Refresh modern CSS layouts if needed, then level up through Go web services and Rust systems programming.',
      steps: [
        makeStep('go'),
        makeStep('rust'),
        makeStep('html-css', 'Round out your toolkit with modern Flexbox, CSS Grid and accessible UI polish.'),
      ],
    }
  }
  return {
    title: 'Complete Beginner → Advanced Roadmap',
    summary: 'The smoothest four-step progression across CodeSketch: start visually with HTML & CSS, learn logic in Python, build servers in Go, and master memory in Rust.',
    steps: [
      makeStep('html-css'),
      makeStep('python'),
      makeStep('go'),
      makeStep('rust'),
    ],
  }
}
