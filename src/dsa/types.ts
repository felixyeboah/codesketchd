export type DsaTrackId = 'linear' | 'trees-heaps' | 'graphs-dp'
export type DsaCodeLang = 'python' | 'typescript' | 'go' | 'rust' | 'cpp'

export interface DsaConcept {
  name: string
  plain: string
  detail: string
  complexity?: string
}

export interface DsaCodeExample {
  title: string
  goal: string
  time: string
  space: string
  code: Record<DsaCodeLang, string>
  walkthrough: string[]
}

export interface DsaCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface DsaFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface DsaQuiz {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface DsaModule {
  id: string
  step: string
  track: DsaTrackId
  trackLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: DsaConcept[]
  examples: DsaCodeExample[]
  caseStudy: DsaCaseStudy
  flawChallenge: DsaFlawChallenge
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quizzes: DsaQuiz[]
}
