export type SecurityTrackId = 'crypto' | 'auth-browser' | 'backend-defense'

export interface SecurityConcept {
  name: string
  plain: string
  detail: string
  badge?: string
}

export interface SecurityExample {
  title: string
  language: string
  why: string
  code: string
}

export interface SecurityCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface SecurityFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface SecurityQuiz {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface SecurityModule {
  id: string
  step: string
  track: SecurityTrackId
  trackLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: SecurityConcept[]
  examples: SecurityExample[]
  caseStudy: SecurityCaseStudy
  flawChallenge: SecurityFlawChallenge
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quizzes: SecurityQuiz[]
}
