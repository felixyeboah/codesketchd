export type CloudTrackId = 'networking' | 'containers-k8s' | 'cloud-ops'

export interface CloudConcept {
  name: string
  plain: string
  detail: string
  badge?: string
}

export interface CloudExample {
  title: string
  language: string
  why: string
  code: string
}

export interface CloudCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface CloudFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface CloudQuiz {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface CloudModule {
  id: string
  step: string
  track: CloudTrackId
  trackLabel: string
  title: string
  shortTitle: string
  subtitle: string
  readTime: string
  paper: string
  analogyTitle: string
  analogy: string
  summary: string
  concepts: CloudConcept[]
  examples: CloudExample[]
  caseStudy: CloudCaseStudy
  flawChallenge: CloudFlawChallenge
  steps: {title: string, body: string}[]
  tradeoffs: {option: string, bestFor: string, watchOut: string}[]
  pitfalls: string[]
  quizzes: CloudQuiz[]
}
