export type AiTrackId = 'foundations' | 'rag-tools' | 'agents-evals'

export interface AiConcept {
  name: string
  plain: string
  detail: string
  number?: string
}

export interface AiCodeExample {
  title: string
  language: string
  why: string
  code: string
}

export interface AiCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface AiFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface AiQuiz {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface AiModule {
  id: string
  step: string
  track: AiTrackId
  trackLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: AiConcept[]
  examples: AiCodeExample[]
  caseStudy: AiCaseStudy
  flawChallenge: AiFlawChallenge
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quizzes: AiQuiz[]
}
