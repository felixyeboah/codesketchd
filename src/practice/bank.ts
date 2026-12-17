import {allArchTopics} from '../architecture/catalog'
import {dbLessons, dbTopics} from '../databases/topics'
import {factoryModules} from '../factories/catalog'
import {aiModules} from '../ai/catalog'
import {dsaModules} from '../dsa/catalog'
import {securityModules} from '../security/catalog'
import {cloudModules} from '../cloud/catalog'
import {SCENARIO_QUESTIONS} from './scenarios'
import type {PillarId, PillarMeta, PracticeMode, PracticeQuestion, PracticeSessionRecord, PracticeStore} from './types'

export const PRACTICE_STORE_KEY = 'gosketch-practice-v1'

export const PILLARS: PillarMeta[] = [
  {
    id: 'architecture',
    label: 'Systems Architecture',
    shortLabel: 'Arch',
    href: '/architecture',
    paper: '#e2f4ff',
    accent: '#007d99',
    description: 'DNS, CDNs, caching, queues, backend & frontend system design',
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    href: '/databases',
    paper: '#dff7eb',
    accent: '#007658',
    description: 'SQL, PostgreSQL MVCC & indexes, SQLite WAL, MongoDB sharding',
  },
  {
    id: 'factories',
    label: 'Software Factories',
    shortLabel: 'Factories',
    href: '/factories',
    paper: '#ffe7db',
    accent: '#b6431b',
    description: 'CI/CD golden paths, digital twins, agentic orchestration & holdouts',
  },
  {
    id: 'ai',
    label: 'AI Engineering',
    shortLabel: 'AI Systems',
    href: '/ai-engineering',
    paper: '#ece4ff',
    accent: '#5b3cd6',
    description: 'Tokens & KV cache, structured outputs, hybrid RAG, MCP & evals',
  },
  {
    id: 'dsa',
    label: 'Visual DSA',
    shortLabel: 'Visual DSA',
    href: '/dsa',
    paper: '#ffe4d3',
    accent: '#b6431b',
    description: 'Big-O, sliding window, LRU, BSTs, heaps, graphs & dynamic programming',
  },
  {
    id: 'security',
    label: 'Web Security',
    shortLabel: 'Security',
    href: '/security',
    paper: '#d7f6e6',
    accent: '#007658',
    description: 'Argon2id, AES-GCM, TLS 1.3, OAuth2/PKCE, CSP, SQLi, SSRF & IDOR',
  },
  {
    id: 'cloud',
    label: 'Cloud & K8s',
    shortLabel: 'Cloud & K8s',
    href: '/cloud',
    paper: '#d4f4ff',
    accent: '#007d99',
    description: 'TCP, DNS, HTTP/3, Docker layers, Kubernetes probes, Terraform & OTel',
  },
]

export const PILLAR_MAP: Record<PillarId, PillarMeta> = Object.fromEntries(
  PILLARS.map(p => [p.id, p])
) as Record<PillarId, PillarMeta>

export function buildQuestionBank(): PracticeQuestion[] {
  const list: PracticeQuestion[] = [...SCENARIO_QUESTIONS]

  for (const t of allArchTopics) {
    if (!t.quiz) continue
    list.push({
      id: `arch:${t.id}:0`,
      pillar: 'architecture',
      pillarLabel: 'Systems Architecture',
      sourceTitle: t.shortTitle || t.title,
      sourceHref: `/architecture/${t.id}`,
      kind: 'concept',
      question: t.quiz.question,
      choices: t.quiz.choices,
      answer: t.quiz.answer,
      why: t.quiz.why,
    })
  }

  for (const db of dbTopics) {
    for (const l of dbLessons[db.id]) {
      l.quizzes.forEach((q, qi) => {
        list.push({
          id: `db:${db.id}:${l.id}:${qi}`,
          pillar: 'databases',
          pillarLabel: 'Databases',
          sourceTitle: `${db.name} · ${l.title}`,
          sourceHref: `/databases/${db.id}/${l.id}`,
          kind: 'concept',
          question: q.question,
          choices: q.choices,
          answer: q.answer,
          why: q.why,
        })
      })
    }
  }

  for (const m of factoryModules) {
    m.quizzes.forEach((q, qi) => {
      list.push({
        id: `factories:${m.id}:${qi}`,
        pillar: 'factories',
        pillarLabel: 'Software Factories',
        sourceTitle: m.shortTitle || m.title,
        sourceHref: `/factories/${m.id}`,
        kind: 'concept',
        question: q.question,
        choices: q.choices,
        answer: q.answer,
        why: q.why,
      })
    })
  }

  for (const m of aiModules) {
    m.quizzes.forEach((q, qi) => {
      list.push({
        id: `ai:${m.id}:${qi}`,
        pillar: 'ai',
        pillarLabel: 'AI Engineering',
        sourceTitle: m.shortTitle || m.title,
        sourceHref: `/ai-engineering/${m.id}`,
        kind: 'concept',
        question: q.question,
        choices: q.choices,
        answer: q.answer,
        why: q.why,
      })
    })
  }

  for (const m of dsaModules) {
    m.quizzes.forEach((q, qi) => {
      list.push({
        id: `dsa:${m.id}:${qi}`,
        pillar: 'dsa',
        pillarLabel: 'Visual DSA',
        sourceTitle: m.shortTitle || m.title,
        sourceHref: `/dsa/${m.id}`,
        kind: 'concept',
        question: q.question,
        choices: q.choices,
        answer: q.answer,
        why: q.why,
      })
    })
  }

  for (const m of securityModules) {
    m.quizzes.forEach((q, qi) => {
      list.push({
        id: `security:${m.id}:${qi}`,
        pillar: 'security',
        pillarLabel: 'Web Security',
        sourceTitle: m.shortTitle || m.title,
        sourceHref: `/security/${m.id}`,
        kind: 'concept',
        question: q.question,
        choices: q.choices,
        answer: q.answer,
        why: q.why,
      })
    })
  }

  for (const m of cloudModules) {
    m.quizzes.forEach((q, qi) => {
      list.push({
        id: `cloud:${m.id}:${qi}`,
        pillar: 'cloud',
        pillarLabel: 'Cloud & K8s',
        sourceTitle: m.shortTitle || m.title,
        sourceHref: `/cloud/${m.id}`,
        kind: 'concept',
        question: q.question,
        choices: q.choices,
        answer: q.answer,
        why: q.why,
      })
    })
  }

  return list
}

export const PRACTICE_BANK: PracticeQuestion[] = buildQuestionBank()

export const BANK_BY_ID: Map<string, PracticeQuestion> = new Map(
  PRACTICE_BANK.map(q => [q.id, q])
)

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
      ? raw.missedIds.filter((x: unknown) => typeof x === 'string' && BANK_BY_ID.has(x))
      : []
    const masteredIds = Array.isArray(raw.masteredIds)
      ? raw.masteredIds.filter((x: unknown) => typeof x === 'string' && BANK_BY_ID.has(x))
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

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Builds a balanced drill deck across selected pillars.
 * Prioritizes missed & unmastered questions first while ensuring even representation
 * across pillars so larger banks (e.g. Databases) do not crowd out smaller banks.
 */
export function buildDrillDeck(
  mode: PracticeMode,
  selectedPillars: PillarId[],
  store: PracticeStore
): PracticeQuestion[] {
  const allowed = new Set<PillarId>(selectedPillars.length ? selectedPillars : PILLARS.map(p => p.id))

  if (mode === 'weakspots') {
    const missed = store.missedIds
      .map(id => BANK_BY_ID.get(id))
      .filter((q): q is PracticeQuestion => Boolean(q && allowed.has(q.pillar)))
    return shuffle(missed).slice(0, 15)
  }

  if (mode === 'scenarios') {
    const scenarios = SCENARIO_QUESTIONS.filter(q => allowed.has(q.pillar))
    return shuffle(scenarios)
  }

  const targetCount = mode === 'timed15' ? 15 : 10
  const missedSet = new Set(store.missedIds)
  const masteredSet = new Set(store.masteredIds)

  // Group eligible questions by pillar, ordering missed -> fresh -> mastered within each shuffled tier
  const buckets = new Map<PillarId, PracticeQuestion[]>()
  for (const pid of allowed) {
    const all = PRACTICE_BANK.filter(q => q.pillar === pid)
    const missed = shuffle(all.filter(q => missedSet.has(q.id)))
    const scenarios = shuffle(all.filter(q => !missedSet.has(q.id) && q.kind === 'scenario' && !masteredSet.has(q.id)))
    const fresh = shuffle(all.filter(q => !missedSet.has(q.id) && q.kind !== 'scenario' && !masteredSet.has(q.id)))
    const mastered = shuffle(all.filter(q => !missedSet.has(q.id) && masteredSet.has(q.id)))
    buckets.set(pid, [...missed, ...scenarios, ...fresh, ...mastered])
  }

  const pillarOrder = shuffle([...allowed])
  const picked: PracticeQuestion[] = []
  let guard = 0
  while (picked.length < targetCount && guard < 300) {
    guard++
    let addedInPass = false
    for (const pid of pillarOrder) {
      if (picked.length >= targetCount) break
      const bucket = buckets.get(pid)
      if (bucket && bucket.length > 0) {
        picked.push(bucket.shift()!)
        addedInPass = true
      }
    }
    if (!addedInPass) break
  }

  return shuffle(picked)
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
