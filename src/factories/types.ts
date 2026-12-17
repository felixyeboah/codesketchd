export type FactoryTrackId = 'platform' | 'agentic' | 'verification'

export interface FactoryConcept {
  name: string
  plain: string
  detail: string
  number?: string
}

export interface FactoryCodeExample {
  title: string
  language: string
  why: string
  code: string
}

export interface FactoryCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface FactoryFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface FactoryQuiz {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface FactoryModule {
  id: string
  step: string
  track: FactoryTrackId
  trackLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: FactoryConcept[]
  examples: FactoryCodeExample[]
  caseStudy: FactoryCaseStudy
  flawChallenge: FactoryFlawChallenge
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quizzes: FactoryQuiz[]
}
