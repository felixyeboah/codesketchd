export type DbId = 'sql' | 'postgresql' | 'sqlite' | 'mongodb'

export interface TablePreview {
  title: string
  columns: string[]
  rows: string[][]
}

export interface DbWorkedExample {
  title: string
  goal: string
  code: string
  inputTable?: TablePreview
  outputTable?: TablePreview
  outputJson?: string
  walkthrough: string[]
}

export interface DbCaseStudy {
  title: string
  scenario: string
  metricsBefore: string
  metricsAfter: string
  rootCause: string
  solutionSteps: string[]
  solutionCode: string
}

export interface DbBugHunt {
  title: string
  prompt: string
  brokenCode: string
  hint: string
  whyBroken: string
  fixedCode: string
  takeaway: string
}

export interface DbPractice {
  prompt: string
  starterCode: string
  expectedKeywords: string[]
  sampleOutput: string
  hint: string
  solutionCode: string
  explanation: string
}

export interface DbQuizItem {
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface DbLesson {
  id: string       // e.g. '1.1', '1.2' ... '1.6'
  slug: string     // e.g. 'tables-and-constraints'
  title: string
  subtitle: string
  readTime: string
  analogyTitle: string
  analogy: string
  concepts: {name: string, plain: string, detail: string, badge?: string}[]
  examples: DbWorkedExample[]
  caseStudy: DbCaseStudy
  bugHunt: DbBugHunt
  practice: DbPractice
  quizzes: DbQuizItem[]
}
