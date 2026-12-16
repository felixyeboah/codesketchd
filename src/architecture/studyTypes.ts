export interface ArchCodeExample {
  title: string
  language: string
  why: string
  code: string
}

export interface ArchCaseStudy {
  title: string
  context: string
  numbers: string[]
  bottleneck: string
  architectureFix: string[]
  outcome: string
}

export interface ArchFlawChallenge {
  title: string
  brokenScenario: string
  brokenSnippet: string
  hint: string
  whatBreaks: string
  productionFix: string
  takeaway: string
}

export interface ArchDeepStudy {
  examples: ArchCodeExample[]
  caseStudy: ArchCaseStudy
  flawChallenge: ArchFlawChallenge
  extraQuiz: {
    question: string
    choices: string[]
    answer: number
    why: string
  }
}
