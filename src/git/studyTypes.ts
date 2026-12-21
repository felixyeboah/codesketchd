// One café case per lesson. Each decision shows the actual artifact the learner is inspecting.
export interface Study {
  opener: string
  map: [Concept, Concept, Concept]
  results: [string, string, string]
  caseTitle: string
  situation: string
  rounds: [Round, Round, ...Round[]]
  takeaway: string
  checks: [Question, Question]
}
type Concept = [label: string, explanation: string]
type Question = [prompt: string, correct: string, distractor: string, other: string, explanation: string]
interface Round {
  evidence: string
  task: string
  actions: [Action, Action, Action]
}
type Action = [label: string, outcome: string] // first is correct, shuffled for presentation
