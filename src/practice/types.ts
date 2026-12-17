export type PillarId = 'architecture' | 'databases' | 'factories' | 'ai' | 'dsa' | 'security' | 'cloud'

export type PracticeMode = 'quick10' | 'timed15' | 'scenarios' | 'weakspots'

export interface PracticeQuestion {
  id: string
  pillar: PillarId
  pillarLabel: string
  sourceTitle: string
  sourceHref: string
  kind: 'concept' | 'scenario'
  question: string
  choices: string[]
  answer: number
  why: string
}

export interface PillarMeta {
  id: PillarId
  label: string
  shortLabel: string
  href: string
  paper: string
  accent: string
  description: string
}

export interface PracticeSessionRecord {
  id: string
  date: string
  mode: PracticeMode
  pillars: PillarId[]
  correct: number
  total: number
  durationSec: number
}

export interface PillarStats {
  attempts: number
  correct: number
}

export interface PracticeStore {
  missedIds: string[]
  masteredIds: string[]
  history: PracticeSessionRecord[]
  byPillar: Record<PillarId, PillarStats>
}
