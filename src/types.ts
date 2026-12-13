export type Trio = [string, string, string]

export interface Lesson {
  title: string
  idea: string
  steps: Trio
  labels: Trio
  code: string
  output: string
  task: string
  question: string
  choices: Trio
  answer: number
  why: string
}

export interface Chapter {
  title: string
  description: string
  lessons: Lesson[]
}
