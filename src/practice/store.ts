import outline from 'virtual:outline'
import {PILLARS} from './pillars'
import type {PracticeSessionRecord, PracticeStore} from './types'

// Saved practice results. Kept apart from the question bank so My progress can read them
// without downloading every question.
const knownIds = new Set(outline.practiceIds)

export const PRACTICE_STORE_KEY = 'gosketch-practice-v1'

export function emptyPracticeStore(): PracticeStore {
  return {
    missedIds: [],
    masteredIds: [],
    history: [],
    byPillar: {
      architecture: {attempts: 0, correct: 0},
      databases: {attempts: 0, correct: 0},
      factories: {attempts: 0, correct: 0},
      ai: {attempts: 0, correct: 0},
      dsa: {attempts: 0, correct: 0},
      security: {attempts: 0, correct: 0},
      cloud: {attempts: 0, correct: 0},
    },
  }
}

export function loadPracticeStore(): PracticeStore {
  const base = emptyPracticeStore()
  try {
    const raw = JSON.parse(localStorage.getItem(PRACTICE_STORE_KEY) || 'null')
    if (!raw || typeof raw !== 'object') return base
    const missedIds = Array.isArray(raw.missedIds)
      ? raw.missedIds.filter((x: unknown) => typeof x === 'string' && knownIds.has(x))
      : []
    const masteredIds = Array.isArray(raw.masteredIds)
      ? raw.masteredIds.filter((x: unknown) => typeof x === 'string' && knownIds.has(x))
      : []
    const history: PracticeSessionRecord[] = Array.isArray(raw.history)
      ? raw.history.filter((h: unknown) => h && typeof h === 'object' && typeof (h as PracticeSessionRecord).total === 'number').slice(0, 20)
      : []
    const byPillar = {...base.byPillar}
    if (raw.byPillar && typeof raw.byPillar === 'object') {
      for (const p of PILLARS) {
        const entry = raw.byPillar[p.id]
        if (entry && typeof entry.attempts === 'number' && typeof entry.correct === 'number') {
          byPillar[p.id] = {attempts: entry.attempts, correct: entry.correct}
        }
      }
    }
    return {missedIds, masteredIds, history, byPillar}
  } catch {
    return base
  }
}

export function savePracticeStore(store: PracticeStore) {
  try {
    localStorage.setItem(PRACTICE_STORE_KEY, JSON.stringify(store))
  } catch {
    /* Private browser storage fallback */
  }
}

export function overallPracticeAccuracy(store: PracticeStore): {attempts: number, correct: number, pct: number} {
  let attempts = 0
  let correct = 0
  for (const p of PILLARS) {
    attempts += store.byPillar[p.id]?.attempts ?? 0
    correct += store.byPillar[p.id]?.correct ?? 0
  }
  const pct = attempts > 0 ? Math.round((correct / attempts) * 100) : 0
  return {attempts, correct, pct}
}
