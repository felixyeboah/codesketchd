import {useEffect, useMemo, useRef, useState, type CSSProperties} from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Binary,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Database,
  Factory,
  Flame,
  Layers,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react'
import {BANK_BY_ID, PRACTICE_BANK, buildDrillDeck} from './bank'
import {PILLARS, PILLAR_MAP} from './pillars'
import {emptyPracticeStore, loadPracticeStore, overallPracticeAccuracy, savePracticeStore} from './store'
import {SCENARIO_QUESTIONS} from './scenarios'
import type {PillarId, PracticeMode, PracticeQuestion, PracticeSessionRecord, PracticeStore} from './types'
import {PracticeHeroArt} from './PracticeArt'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'
import './practice.css'

const TIMED_LIMIT_SEC = 15 * 60

interface ActiveSession {
  mode: PracticeMode
  pillars: PillarId[]
  deck: PracticeQuestion[]
  index: number
  answers: Record<string, number>
  startedAt: number
  remainingSec: number | null
  paused: boolean
  timedOut: boolean
}

interface CompletedSummary {
  mode: PracticeMode
  pillars: PillarId[]
  deck: PracticeQuestion[]
  answers: Record<string, number>
  correct: number
  total: number
  durationSec: number
  timedOut: boolean
  newlyMastered: number
  clearedWeakSpots: number
  addedWeakSpots: number
}

function PillarIcon({id, size = 16}: {id: PillarId, size?: number}) {
  if (id === 'architecture') return <Layers size={size}/>
  if (id === 'databases') return <Database size={size}/>
  if (id === 'factories') return <Factory size={size}/>
  if (id === 'ai') return <Brain size={size}/>
  if (id === 'dsa') return <Binary size={size}/>
  if (id === 'security') return <ShieldCheck size={size}/>
  return <Cloud size={size}/>
}

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

function modeLabel(mode: PracticeMode) {
  if (mode === 'timed15') return 'Timed Interview (15m)'
  if (mode === 'scenarios') return 'Production Scenarios'
  if (mode === 'weakspots') return 'Weak-Spot Review'
  return 'Quick 10 Sprint'
}

export default function Practice() {
  const {dark, setDark} = useProgress()
  const [store, setStore] = useBrowserValue<PracticeStore>(loadPracticeStore, emptyPracticeStore())
  const [selectedPillars, setSelectedPillars] = useState<PillarId[]>([])
  const [session, setSession] = useState<ActiveSession | null>(null)
  const [summary, setSummary] = useState<CompletedSummary | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const nextBtnRef = useRef<HTMLButtonElement>(null)

  const activePillarSet = useMemo(
    () => new Set<PillarId>(selectedPillars.length ? selectedPillars : PILLARS.map(p => p.id)),
    [selectedPillars]
  )

  const poolStats = useMemo(() => {
    const eligible = PRACTICE_BANK.filter(q => activePillarSet.has(q.pillar))
    const scenarios = SCENARIO_QUESTIONS.filter(q => activePillarSet.has(q.pillar))
    const weak = store.missedIds.filter(id => {
      const q = BANK_BY_ID.get(id)
      return q && activePillarSet.has(q.pillar)
    })
    return {
      total: eligible.length,
      scenarios: scenarios.length,
      weak: weak.length,
    }
  }, [activePillarSet, store.missedIds])

  const overall = useMemo(() => overallPracticeAccuracy(store), [store])

  // Countdown timer for Timed 15-min Mock Interview
  useEffect(() => {
    if (!session || session.remainingSec === null || session.paused) return
    if (session.remainingSec <= 0) {
      finishSession(session, true)
      return
    }
    const id = window.setInterval(() => {
      setSession(prev => {
        if (!prev || prev.remainingSec === null || prev.paused) return prev
        if (prev.remainingSec <= 1) return {...prev, remainingSec: 0}
        return {...prev, remainingSec: prev.remainingSec - 1}
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [session?.mode, session?.paused, session?.remainingSec === 0])

  // Keyboard shortcuts during an active drill (1-4 / A-D to pick, Enter / ArrowRight for Next)
  useEffect(() => {
    if (!session || session.paused) return
    const current = session.deck[session.index]
    if (!current) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (document.querySelector('.cmd-backdrop')) return

      const answered = session.answers[current.id] !== undefined
      if (!answered) {
        const key = e.key.toLowerCase()
        const idx = key === '1' || key === 'a' ? 0
          : key === '2' || key === 'b' ? 1
          : key === '3' || key === 'c' ? 2
          : key === '4' || key === 'd' ? 3
          : -1
        if (idx >= 0 && idx < current.choices.length) {
          e.preventDefault()
          selectAnswer(current, idx)
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault()
        advanceOrFinish()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [session])

  function togglePillar(id: PillarId) {
    setSelectedPillars(prev => {
      if (prev.includes(id)) return prev.filter(p => p !== id)
      const next = [...prev, id]
      return next.length === PILLARS.length ? [] : next
    })
  }

  function startDrill(mode: PracticeMode, overridePillars?: PillarId[], explicitDeck?: PracticeQuestion[]) {
    const pillars = overridePillars ?? selectedPillars
    const deck = explicitDeck ?? buildDrillDeck(mode, pillars, store)
    if (!deck.length) return
    track('practice_started', {mode, count: deck.length, pillars: pillars.length || PILLARS.length})
    setSummary(null)
    setSession({
      mode,
      pillars,
      deck,
      index: 0,
      answers: {},
      startedAt: Date.now(),
      remainingSec: mode === 'timed15' ? TIMED_LIMIT_SEC : null,
      paused: false,
      timedOut: false,
    })
    window.scrollTo(0, 0)
  }

  function selectAnswer(question: PracticeQuestion, choiceIndex: number, e?: React.MouseEvent<HTMLButtonElement>) {
    if (!session || session.answers[question.id] !== undefined) return
    if (choiceIndex === question.answer && e) celebrate(e)
    setSession(prev => prev ? {...prev, answers: {...prev.answers, [question.id]: choiceIndex}} : prev)
    window.setTimeout(() => nextBtnRef.current?.focus({preventScroll: true}), 40)
  }

  function finishSession(active: ActiveSession, timedOut = false) {
    const durationSec = Math.max(1, Math.round((Date.now() - active.startedAt) / 1000))
    const nextStore: PracticeStore = {
      missedIds: [...store.missedIds],
      masteredIds: [...store.masteredIds],
      history: [...store.history],
      byPillar: Object.fromEntries(
        PILLARS.map(p => [p.id, {...store.byPillar[p.id]}])
      ) as PracticeStore['byPillar'],
    }
    const missedSet = new Set(nextStore.missedIds)
    const masteredSet = new Set(nextStore.masteredIds)

    let correct = 0
    let newlyMastered = 0
    let clearedWeakSpots = 0
    let addedWeakSpots = 0

    for (const q of active.deck) {
      const picked = active.answers[q.id]
      if (picked === undefined) {
        // Unanswered on timeout counts as missed in session score, but only adds to weak spots if timed out
        if (timedOut && !missedSet.has(q.id)) {
          missedSet.add(q.id)
          addedWeakSpots++
        }
        continue
      }
      nextStore.byPillar[q.pillar].attempts += 1
      if (picked === q.answer) {
        correct += 1
        nextStore.byPillar[q.pillar].correct += 1
        if (!masteredSet.has(q.id)) {
          masteredSet.add(q.id)
          newlyMastered += 1
        }
        if (missedSet.has(q.id)) {
          missedSet.delete(q.id)
          clearedWeakSpots += 1
        }
      } else {
        if (!missedSet.has(q.id)) {
          missedSet.add(q.id)
          addedWeakSpots += 1
        }
      }
    }

    nextStore.missedIds = [...missedSet]
    nextStore.masteredIds = [...masteredSet]

    const record: PracticeSessionRecord = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      mode: active.mode,
      pillars: active.pillars.length ? active.pillars : PILLARS.map(p => p.id),
      correct,
      total: active.deck.length,
      durationSec,
    }
    nextStore.history = [record, ...nextStore.history].slice(0, 20)
    savePracticeStore(nextStore)
    setStore(nextStore)
    track('practice_completed', {mode: active.mode, correct, total: active.deck.length})

    setSession(null)
    setSummary({
      mode: active.mode,
      pillars: active.pillars,
      deck: active.deck,
      answers: active.answers,
      correct,
      total: active.deck.length,
      durationSec,
      timedOut,
      newlyMastered,
      clearedWeakSpots,
      addedWeakSpots,
    })
    window.scrollTo(0, 0)
  }

  function advanceOrFinish() {
    if (!session) return
    if (session.index + 1 >= session.deck.length) {
      finishSession(session, false)
    } else {
      setSession({...session, index: session.index + 1})
    }
  }

  function resetStats() {
    const clean = emptyPracticeStore()
    savePracticeStore(clean)
    setStore(clean)
    setConfirmReset(false)
  }

  // Active drill state helpers
  const activeQ = session ? session.deck[session.index] : null
  const activePicked = session && activeQ ? session.answers[activeQ.id] : undefined
  const activeRightSoFar = session
    ? session.deck.reduce((n, q) => n + (session.answers[q.id] === q.answer ? 1 : 0), 0)
    : 0
  const activeAnsweredSoFar = session ? Object.keys(session.answers).length : 0

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/practice" onClick={e => {
          if (session || summary) {
            e.preventDefault()
            setSession(null)
            setSummary(null)
          }
        }}>Practice Arena</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">
          {store.masteredIds.length} / {PRACTICE_BANK.length}<span className="arch-chip-label"> mastered</span>
        </a>
        <SoundButton/>
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          {dark ? <Sun/> : <Moon/>}
        </button>
      </div>
    </div></header>

    {/* VIEW 1: ACTIVE DRILL */}
    {session && activeQ ? (
      <main className="wrap subpage practice-drill-page">
        <div className="practice-rail">
          <button type="button" className="practice-exit" onClick={() => setSession(null)}>
            <ArrowLeft size={16}/> Exit drill
          </button>

          <div className="practice-rail-meta">
            <span className="practice-mode-badge">{modeLabel(session.mode)}</span>
            <span className="practice-score-pill">
              <Check size={14}/> {activeRightSoFar} / {activeAnsweredSoFar} right
            </span>
            {session.remainingSec !== null && (
              <span className={`practice-timer ${session.remainingSec <= 120 ? 'low' : ''}`} role="timer" aria-live="off">
                <Clock size={14}/> {formatTime(session.remainingSec)}
                <button
                  type="button"
                  className="practice-pause-btn"
                  aria-label={session.paused ? 'Resume timer' : 'Pause timer'}
                  onClick={() => setSession(s => s ? {...s, paused: !s.paused} : s)}
                >
                  {session.paused ? <Play size={13}/> : <Pause size={13}/>}
                </button>
              </span>
            )}
          </div>
        </div>

        <div className="practice-progress-wrap" aria-label={`Question ${session.index + 1} of ${session.deck.length}`}>
          <div className="practice-progress-top">
            <span>Question <strong>{session.index + 1}</strong> of {session.deck.length}</span>
            <span className="practice-kbd-hint">Keys <kbd>A</kbd>–<kbd>D</kbd> to pick · <kbd>↵</kbd> next</span>
          </div>
          <div className="practice-progress-bar">
            <i style={{width: `${Math.round(((session.index + (activePicked !== undefined ? 1 : 0)) / session.deck.length) * 100)}%`}}/>
          </div>
        </div>

        {session.paused ? (
          <section className="practice-card practice-paused">
            <Clock size={34}/>
            <h2>Interview timer paused</h2>
            <p>Take a breath — your answers and remaining time ({formatTime(session.remainingSec ?? 0)}) are held right where you left them.</p>
            <button type="button" className="button primary" onClick={() => setSession(s => s ? {...s, paused: false} : s)}>
              <Play size={17}/> Resume drill
            </button>
          </section>
        ) : (
          <article className="practice-card">
            <div className="practice-card-tags">
              <span
                className="practice-pillar-tag"
                style={{'--tag-bg': PILLAR_MAP[activeQ.pillar].paper} as CSSProperties}
              >
                <PillarIcon id={activeQ.pillar} size={14}/>
                {activeQ.pillarLabel}
              </span>
              <span className={`practice-kind-tag ${activeQ.kind}`}>
                {activeQ.kind === 'scenario' ? <><Flame size={13}/>Production Scenario</> : <><BookOpen size={13}/>Concept Check</>}
              </span>
              <span className="practice-source-tag">From: {activeQ.sourceTitle}</span>
            </div>

            <h1 className="practice-question"><RichText text={activeQ.question}/></h1>

            <div className="arch-quiz-choices" role="group" aria-label="Answer choices">
              {activeQ.choices.map((choice, ci) => {
                const chosen = activePicked === ci
                const state = activePicked === undefined
                  ? ''
                  : ci === activeQ.answer
                    ? 'right'
                    : chosen
                      ? 'wrong'
                      : ''
                return <button
                  key={`${activeQ.id}-${ci}`}
                  type="button"
                  disabled={activePicked !== undefined}
                  className={`arch-choice ${state}`}
                  aria-pressed={chosen}
                  onClick={e => selectAnswer(activeQ, ci, e)}
                >
                  <span>{String.fromCharCode(65 + ci)}</span>
                  <p><RichText text={choice}/></p>
                </button>
              })}
            </div>

            {activePicked !== undefined && (
              <div className={`practice-explain ${activePicked === activeQ.answer ? 'right' : 'wrong'}`} role="status">
                <div className="practice-explain-head">
                  {activePicked === activeQ.answer
                    ? <><CheckCircle2 size={19}/><strong>Spot on!</strong></>
                    : <><XCircle size={19}/><strong>Not quite — queued in your Weak Spots</strong></>}
                  <a
                    href={activeQ.sourceHref}
                    target="_blank"
                    rel="noreferrer"
                    className="practice-source-link"
                  >
                    Study {activeQ.sourceTitle} <ArrowUpRight size={14}/>
                  </a>
                </div>
                <p><RichText text={activeQ.why}/></p>
              </div>
            )}

            <div className="practice-card-foot">
              <button
                type="button"
                className="practice-finish-early"
                onClick={() => finishSession(session, false)}
              >
                Finish &amp; grade now
              </button>
              {activePicked !== undefined && (
                <button
                  ref={nextBtnRef}
                  type="button"
                  className="button primary"
                  onClick={advanceOrFinish}
                >
                  {session.index + 1 >= session.deck.length ? 'View debrief & score' : 'Next question'} <ArrowRight size={18}/>
                </button>
              )}
            </div>
          </article>
        )}
      </main>
    ) : summary ? (
      /* VIEW 2: SESSION DEBRIEF */
      <main className="wrap subpage practice-summary-page">
        <section className="practice-summary-hero dotted">
          <div className="practice-summary-copy">
            <span className="arch-eyebrow">
              <Trophy size={15}/>
              {modeLabel(summary.mode)} · {summary.timedOut ? 'Time expired' : 'Completed'}
            </span>
            <h1>
              {summary.correct === summary.total
                ? 'Flawless run!'
                : summary.correct / summary.total >= 0.8
                  ? 'Interview-ready score'
                  : summary.correct / summary.total >= 0.6
                    ? 'Solid progress — review weak spots below'
                    : 'Great diagnostic run — every miss is linked to its guide'}
            </h1>
            <p>
              You answered <strong>{summary.correct} of {summary.total}</strong> questions right in <strong>{formatTime(summary.durationSec)}</strong>.
              {summary.newlyMastered > 0 && ` +${summary.newlyMastered} newly mastered.`}
              {summary.clearedWeakSpots > 0 && ` Cleared ${summary.clearedWeakSpots} weak spot${summary.clearedWeakSpots === 1 ? '' : 's'}.`}
            </p>
            <div className="practice-summary-actions">
              {summary.deck.some(q => summary.answers[q.id] !== q.answer) && (
                <button
                  type="button"
                  className="button primary"
                  onClick={() => {
                    const missed = summary.deck.filter(q => summary.answers[q.id] !== q.answer)
                    startDrill('weakspots', summary.pillars, missed)
                  }}
                >
                  <Target size={17}/> Retry {summary.deck.filter(q => summary.answers[q.id] !== q.answer).length} missed questions
                </button>
              )}
              <button type="button" className="button" onClick={() => startDrill(summary.mode, summary.pillars)}>
                <RotateCcw size={16}/> Run another drill
              </button>
              <button type="button" className="button" onClick={() => setSummary(null)}>
                Back to Arena
              </button>
              <a className="button" href="/progress">View in My Progress <ArrowRight size={16}/></a>
            </div>
          </div>

          <div className="practice-score-box">
            <strong>{Math.round((summary.correct / Math.max(1, summary.total)) * 100)}%</strong>
            <span>{summary.correct} / {summary.total} correct</span>
            <small>{formatTime(summary.durationSec)} elapsed</small>
          </div>
        </section>

        {/* Per-pillar breakdown of this run */}
        <section className="practice-section">
          <div className="practice-sec-head">
            <h2>Pillar breakdown for this session</h2>
            <p>Spot which engineering tracks held strong and which modules deserve a 5-minute refresher.</p>
          </div>
          <div className="practice-breakdown-grid">
            {PILLARS.map(p => {
              const qs = summary.deck.filter(q => q.pillar === p.id)
              if (!qs.length) return null
              const right = qs.filter(q => summary.answers[q.id] === q.answer).length
              const pct = Math.round((right / qs.length) * 100)
              return <div key={p.id} className="practice-breakdown-card" style={{'--wash': p.paper} as CSSProperties}>
                <div className="practice-breakdown-top">
                  <span><PillarIcon id={p.id} size={15}/> {p.label}</span>
                  <strong>{right}/{qs.length} ({pct}%)</strong>
                </div>
                <div className="practice-mini-bar"><i style={{width: `${pct}%`}}/></div>
              </div>
            })}
          </div>
        </section>

        {/* Question-by-question debrief */}
        <section className="practice-section">
          <div className="practice-sec-head">
            <h2>Full question debrief</h2>
            <p>Every question links directly back to the visual CodeSketch module that teaches the underlying mental model.</p>
          </div>
          <div className="practice-review-list">
            {summary.deck.map((q, i) => {
              const picked = summary.answers[q.id]
              const ok = picked === q.answer
              return <article key={q.id} className={`practice-review-item ${ok ? 'right' : 'wrong'}`}>
                <div className="practice-review-top">
                  <span className={`practice-review-badge ${ok ? 'right' : 'wrong'}`}>
                    {ok ? <><Check size={14}/>Correct</> : <><XCircle size={14}/>{picked === undefined ? 'Unanswered' : 'Missed'}</>}
                  </span>
                  <span className="practice-pillar-tag" style={{'--tag-bg': PILLAR_MAP[q.pillar].paper} as CSSProperties}>
                    <PillarIcon id={q.pillar} size={13}/> {q.pillarLabel}
                  </span>
                  <a href={q.sourceHref} className="practice-source-link">
                    Open {q.sourceTitle} <ArrowRight size={14}/>
                  </a>
                </div>
                <h3>{i + 1}. <RichText text={q.question}/></h3>
                {!ok && picked !== undefined && (
                  <p className="practice-review-picked">
                    <strong>Your answer:</strong> <RichText text={q.choices[picked]}/>
                  </p>
                )}
                <p className="practice-review-answer">
                  <strong>Correct answer:</strong> <RichText text={q.choices[q.answer]}/>
                </p>
                <p className="practice-review-why"><RichText text={q.why}/></p>
              </article>
            })}
          </div>
        </section>
      </main>
    ) : (
      /* VIEW 3: ARENA LOBBY */
      <main className="arch-home practice-home">
        <section className="hero dotted">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="arch-eyebrow">
                <Target size={15}/> {PRACTICE_BANK.length} questions · 7 engineering pillars · Instant module links
              </span>
              <h1>Mock Interview &amp; <span>Drill Arena</span></h1>
              <p>
                Pressure-test your engineering instincts across Systems Architecture, Databases, Software Factories, AI Systems, Visual DSA, Web Security, and Cloud &amp; Kubernetes — with timed mock rounds, production incident scenarios, and automatic weak-spot tracking.
              </p>
              <div className="actions">
                <button type="button" className="button primary" onClick={() => startDrill('quick10')}>
                  <Zap size={18}/> Quick 10 Sprint <ArrowRight size={18}/>
                </button>
                <button type="button" className="button" onClick={() => startDrill('timed15')}>
                  <Clock size={17}/> Timed 15m Mock
                </button>
              </div>
              <div className="practice-hero-stats">
                <span><strong>{store.masteredIds.length}/{PRACTICE_BANK.length}</strong> mastered</span>
                <span><strong>{overall.attempts > 0 ? `${overall.pct}%` : '—'}</strong> accuracy</span>
                <span><strong>{store.missedIds.length}</strong> weak spots queued</span>
                <span><strong>{store.history.length}</strong> drills logged</span>
              </div>
            </div>
            <PracticeHeroArt/>
          </div>
        </section>

        <div className="wrap practice-body">
          {/* Pillar Focus Filter */}
          <section className="practice-section" aria-labelledby="focus-heading">
            <div className="practice-sec-head">
              <h2 id="focus-heading">1. Focus your pillars</h2>
              <p>
                Practice all 7 engineering tracks together for a realistic staff-level mix, or toggle specific pillars to target an upcoming interview round.
                {' '}<strong>{poolStats.total}</strong> questions ready ({poolStats.scenarios} production scenarios).
              </p>
            </div>
            <div className="practice-pillar-chips" role="group" aria-label="Filter drill pillars">
              <button
                type="button"
                className="practice-chip all"
                aria-pressed={selectedPillars.length === 0}
                onClick={() => setSelectedPillars([])}
              >
                <Sparkles size={15}/> All 7 Pillars ({PRACTICE_BANK.length})
              </button>
              {PILLARS.map(p => {
                const count = PRACTICE_BANK.filter(q => q.pillar === p.id).length
                const active = selectedPillars.includes(p.id)
                return <button
                  key={p.id}
                  type="button"
                  className="practice-chip"
                  style={{'--chip-wash': p.paper} as CSSProperties}
                  aria-pressed={active}
                  onClick={() => togglePillar(p.id)}
                >
                  <PillarIcon id={p.id} size={15}/>
                  <span>{p.shortLabel}</span>
                  <small>{count}</small>
                </button>
              })}
            </div>
          </section>

          {/* 4 Drill Mode Cards */}
          <section className="practice-section" aria-labelledby="modes-heading">
            <div className="practice-sec-head">
              <h2 id="modes-heading">2. Pick a drill mode</h2>
              <p>Every question grades immediately with a plain-English rationale and a direct link back to the visual CodeSketch lesson.</p>
            </div>
            <div className="practice-modes-grid">
              <article className="practice-mode-card" style={{'--wash': '#fff1c2'} as CSSProperties}>
                <div className="practice-mode-top">
                  <span className="practice-mode-icon"><Zap size={20}/></span>
                  <span className="practice-mode-pill">Untimed · 10 Qs</span>
                </div>
                <h3>Quick 10 Sprint</h3>
                <p>Balanced 10-question warmup across your selected pillars. Prioritizes unmastered concepts and past misses first.</p>
                <button type="button" className="button primary" onClick={() => startDrill('quick10')}>
                  Launch Quick 10 <ArrowRight size={16}/>
                </button>
              </article>

              <article className="practice-mode-card" style={{'--wash': '#e2f4ff'} as CSSProperties}>
                <div className="practice-mode-top">
                  <span className="practice-mode-icon"><Clock size={20}/></span>
                  <span className="practice-mode-pill">15 min · 15 Qs</span>
                </div>
                <h3>Timed Mock Interview</h3>
                <p>Simulated 15-minute technical screen with a live countdown clock, balanced cross-pillar deck, and full debrief scorecard.</p>
                <button type="button" className="button primary" onClick={() => startDrill('timed15')}>
                  Start 15-min Mock <ArrowRight size={16}/>
                </button>
              </article>

              <article className="practice-mode-card" style={{'--wash': '#ece4ff'} as CSSProperties}>
                <div className="practice-mode-top">
                  <span className="practice-mode-icon"><Flame size={20}/></span>
                  <span className="practice-mode-pill">{poolStats.scenarios} Scenarios</span>
                </div>
                <h3>Production Scenarios</h3>
                <p>Real-world outage triage &amp; architecture trade-offs: cache stampedes, MVCC bloat, K8s 502 drains, SSRF, KV-cache misses, and holdout evals.</p>
                <button
                  type="button"
                  className="button primary"
                  disabled={poolStats.scenarios === 0}
                  onClick={() => startDrill('scenarios')}
                >
                  Drill Scenarios <ArrowRight size={16}/>
                </button>
              </article>

              <article className="practice-mode-card" style={{'--wash': '#ffe7db'} as CSSProperties}>
                <div className="practice-mode-top">
                  <span className="practice-mode-icon"><Target size={20}/></span>
                  <span className="practice-mode-pill">{poolStats.weak} queued</span>
                </div>
                <h3>Weak-Spot Review</h3>
                <p>
                  {poolStats.weak > 0
                    ? `Target the ${poolStats.weak} question${poolStats.weak === 1 ? '' : 's'} you previously missed. Answering right automatically clears them from your queue.`
                    : 'Zero weak spots queued right now! Missed questions from any drill automatically land here for spaced review.'}
                </p>
                <button
                  type="button"
                  className="button primary"
                  disabled={poolStats.weak === 0}
                  onClick={() => startDrill('weakspots')}
                >
                  {poolStats.weak > 0 ? `Clear ${poolStats.weak} Weak Spot${poolStats.weak === 1 ? '' : 's'}` : 'All clear!'} {poolStats.weak > 0 && <ArrowRight size={16}/>}
                </button>
              </article>
            </div>
          </section>

          {/* Per-Pillar Readiness Grid */}
          <section className="practice-section" aria-labelledby="readiness-heading">
            <div className="practice-sec-head">
              <h2 id="readiness-heading">Pillar readiness &amp; accuracy</h2>
              <p>Track mastery and accuracy across all 7 engineering pillars, or jump straight into a single-pillar sprint.</p>
            </div>
            <div className="practice-readiness-grid">
              {PILLARS.map(p => {
                const totalInPillar = PRACTICE_BANK.filter(q => q.pillar === p.id).length
                const masteredInPillar = store.masteredIds.filter(id => BANK_BY_ID.get(id)?.pillar === p.id).length
                const weakInPillar = store.missedIds.filter(id => BANK_BY_ID.get(id)?.pillar === p.id).length
                const stat = store.byPillar[p.id]
                const acc = stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : null
                const masterPct = Math.round((masteredInPillar / Math.max(1, totalInPillar)) * 100)
                return <article key={p.id} className="practice-pillar-card" style={{'--wash': p.paper} as CSSProperties}>
                  <div className="practice-pillar-head">
                    <span className="practice-pillar-icon"><PillarIcon id={p.id} size={18}/></span>
                    <div>
                      <h3>{p.label}</h3>
                      <small>{totalInPillar} questions · {masteredInPillar} mastered</small>
                    </div>
                    <span className="practice-acc-badge">
                      {acc !== null ? `${acc}%` : 'New'}
                    </span>
                  </div>
                  <p>{p.description}</p>
                  <div className="practice-mini-bar" aria-label={`${p.label} mastery ${masterPct}%`}>
                    <i style={{width: `${masterPct}%`}}/>
                  </div>
                  <div className="practice-pillar-foot">
                    <button type="button" className="practice-inline-btn" onClick={() => startDrill('quick10', [p.id])}>
                      Drill {p.shortLabel} <ArrowRight size={14}/>
                    </button>
                    {weakInPillar > 0 ? (
                      <span className="practice-weak-pill"><AlertCircle size={13}/>{weakInPillar} weak</span>
                    ) : (
                      <a href={p.href} className="practice-guide-link">Study guide</a>
                    )}
                  </div>
                </article>
              })}
            </div>
          </section>

          {/* Recent Drill History */}
          {store.history.length > 0 && (
            <section className="practice-section" aria-labelledby="history-heading">
              <div className="practice-sec-head practice-history-head">
                <div>
                  <h2 id="history-heading"><Award size={21}/> Recent drill sessions</h2>
                  <p>Saved locally in your browser and included in your <a className="tier-inline-link" href="/progress">My Progress JSON backup</a>.</p>
                </div>
                {!confirmReset ? (
                  <button type="button" className="practice-reset-link" onClick={() => setConfirmReset(true)}>
                    Reset practice stats
                  </button>
                ) : (
                  <div className="practice-reset-confirm">
                    <span>Clear all drill stats?</span>
                    <button type="button" className="practice-reset-yes" onClick={resetStats}>Yes, clear</button>
                    <button type="button" className="practice-reset-no" onClick={() => setConfirmReset(false)}>Cancel</button>
                  </div>
                )}
              </div>
              <div className="practice-history-list">
                {store.history.slice(0, 8).map(h => {
                  const pct = Math.round((h.correct / Math.max(1, h.total)) * 100)
                  const scope = h.pillars.length >= PILLARS.length
                    ? 'All 7 Pillars'
                    : h.pillars.map(id => PILLAR_MAP[id]?.shortLabel ?? id).join(', ')
                  return <div key={h.id} className="practice-history-row">
                    <div>
                      <strong>{modeLabel(h.mode)}</strong>
                      <small>{scope} · {formatTime(h.durationSec)}</small>
                    </div>
                    <span className={`practice-history-score ${pct >= 80 ? 'high' : pct >= 60 ? 'mid' : 'low'}`}>
                      {h.correct}/{h.total} ({pct}%)
                    </span>
                  </div>
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    )}

    <footer className="wrap">
      <a href="/">All coding languages</a>
      <a href="/progress">My Progress Hub</a>
      <a href="/architecture">Systems Architecture</a>
      <a href="/databases">Databases</a>
      <a href="/factories">Software Factories</a>
      <a href="/ai-engineering">AI Engineering</a>
      <a href="/dsa">Visual DSA</a>
      <a href="/security">Security &amp; Crypto</a>
      <a href="/cloud">Cloud &amp; K8s</a>
    </footer>
  </>
}
