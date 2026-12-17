import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, Binary, BookOpen, Bug, Check, CheckCircle2, Clock, Code2, Eye, Layers, Lightbulb, Moon, Scale, Sparkles, Sun} from 'lucide-react'
import {dsaModules, dsaTracks, findDsaModule} from './catalog'
import type {DsaCodeLang, DsaModule, DsaTrackId} from './types'
import {DsaHeroArt, DsaModuleArt} from './DsaArt'
import {DsaSummaryBanner, DsaVisualizer} from './DsaVisualizers'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-dsa-done'
const LANG_KEY = 'gosketch-dsa-lang'

const CODE_LANGS: {id: DsaCodeLang, label: string}[] = [
  {id: 'python', label: 'Python'},
  {id: 'typescript', label: 'TypeScript'},
  {id: 'go', label: 'Go'},
  {id: 'rust', label: 'Rust'},
  {id: 'cpp', label: 'C++'},
]

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function loadCodeLang(): DsaCodeLang {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v === 'python' || v === 'typescript' || v === 'go' || v === 'rust' || v === 'cpp') return v
  } catch { /* ignore */ }
  return 'python'
}

function FlawChallenge({flaw}: {flaw: DsaModule['flawChallenge']}) {
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setHint(false); setRevealed(false) }, [flaw.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the Algorithm Bug</span>
        <h3>{flaw.title}</h3>
      </div>
    </div>
    <p><RichText text={flaw.brokenScenario}/></p>
    <pre className="study-code study-broken"><code>{flaw.brokenSnippet}</code></pre>
    <div className="study-bug-actions">
      <button className="study-btn" onClick={() => setHint(h => !h)}><Lightbulb size={15}/>{hint ? 'Hide hint' : 'Need a hint?'}</button>
      <button className="study-btn primary" onClick={() => setRevealed(r => !r)}><Eye size={15}/>{revealed ? 'Hide production fix' : 'Reveal what breaks & fix'}</button>
    </div>
    {hint && <div className="study-hint-box"><strong>Hint:</strong> <RichText text={flaw.hint}/></div>}
    {revealed && (
      <div className="study-fix-reveal">
        <p><strong>What breaks in production:</strong> <RichText text={flaw.whatBreaks}/></p>
        <pre className="study-code study-fixed"><code>{flaw.productionFix}</code></pre>
        <p className="study-takeaway"><strong>Takeaway:</strong> <RichText text={flaw.takeaway}/></p>
      </div>
    )}
  </article>
}

function ModuleQuizzes({mod, completed, onComplete}: {mod: DsaModule, completed: boolean, onComplete: () => void}) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  useEffect(() => { setAnswers({}) }, [mod.id])

  return <section className="arch-section arch-quiz">
    <h2><CheckCircle2 size={22}/>Mastery checks ({mod.quizzes.length} questions)</h2>
    <div style={{display: 'grid', gap: 24}}>
      {mod.quizzes.map((q, qi) => {
        const picked = answers[qi]
        const correct = picked === q.answer
        return <div key={q.question}>
          <p className="arch-quiz-q">{qi + 1}. <RichText text={q.question}/></p>
          <div className="arch-quiz-choices" role="group" aria-label={`Question ${qi + 1} choices`}>
            {q.choices.map((choice, i) => {
              const chosen = picked === i
              const state = picked === undefined ? '' : i === q.answer ? 'right' : chosen ? 'wrong' : ''
              return <button
                key={choice}
                className={`arch-choice ${state}`}
                aria-pressed={chosen}
                onClick={e => {
                  const next = {...answers, [qi]: i}
                  setAnswers(next)
                  if (i === q.answer) {
                    celebrate(e)
                    const allRight = mod.quizzes.every((item, idx) => next[idx] === item.answer)
                    if (allRight && !completed) onComplete()
                  }
                }}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                <p><RichText text={choice}/></p>
              </button>
            })}
          </div>
          {picked !== undefined && (
            <div className={`arch-quiz-feedback ${correct ? 'right' : 'wrong'}`} role="status">
              <strong>{correct ? 'Spot on!' : 'Not quite — read why:'}</strong> <RichText text={q.why}/>
            </div>
          )}
        </div>
      })}
    </div>
  </section>
}

const trackSlugs = new Set<DsaTrackId>(['linear', 'trees-heaps', 'graphs-dp'])

export default function Dsa({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const [codeLang, setCodeLang] = useBrowserValue<DsaCodeLang>(loadCodeLang, 'python')
  const initialFilter: 'all' | DsaTrackId = topicId && trackSlugs.has(topicId as DsaTrackId)
    ? (topicId as DsaTrackId)
    : 'all'
  const [trackFilter, setTrackFilter] = useState<'all' | DsaTrackId>(initialFilter)
  const mod = topicId && !trackSlugs.has(topicId as DsaTrackId) ? findDsaModule(topicId) : undefined

  useEffect(() => {
    if (topicId && trackSlugs.has(topicId as DsaTrackId)) setTrackFilter(topicId as DsaTrackId)
    else if (!topicId) setTrackFilter('all')
  }, [topicId])

  function chooseCodeLang(lang: DsaCodeLang) {
    setCodeLang(lang)
    try { localStorage.setItem(LANG_KEY, lang) } catch { /* ignore */ }
  }

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'dsa', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = mod ? dsaModules.findIndex(m => m.id === mod.id) : -1
  const prev = idx > 0 ? dsaModules[idx - 1] : undefined
  const next = idx >= 0 && idx < dsaModules.length - 1 ? dsaModules[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/dsa">Visual DSA</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {dsaModules.length}<span className="arch-chip-label"> done</span></a>
        <SoundButton/>
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          {dark ? <Sun/> : <Moon/>}
        </button>
      </div>
    </div></header>

    {!mod ? (
      <main className="arch-home">
        <section className="hero dotted">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="arch-eyebrow"><Binary size={15}/>{dsaModules.length} visual modules · 9 interactive steppers · 5 languages</span>
              <h1>Learn <span>Algorithms</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Stop memorizing tricks blindly. Step through sliding windows, LRU caches, binary search trees, min-heaps, Dijkstra’s graph, and DP tables live—then flip every solution across Python, TypeScript, Go, Rust, and C++.</p>
              <div className="actions">
                <a className="button primary" href={`/dsa/${dsaModules.find(m => !done.includes(m.id))?.id ?? dsaModules[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/architecture">Systems Architecture</a>
              </div>
            </div>
            <DsaHeroArt/>
          </div>
        </section>

        <section className="wrap arch-cheatsheet">
          <div className="arch-cheat-head">
            <h2>The 4 complexity numbers every engineer feels</h2>
            <p>Pick the right structure up front and your code handles 100× growth without breaking a sweat.</p>
          </div>
          <div className="arch-numbers-grid">
            <div><strong>O(1)</strong><span>Hash &amp; array index</span><small>1 jump whether you hold 100 or 100,000,000 items.</small></div>
            <div><strong>~20 hops</strong><span>O(log n) at 1M</span><small>Binary search, balanced BSTs, and heap sifts scale effortlessly.</small></div>
            <div><strong>O(n)</strong><span>Windows &amp; stacks</span><small>Every item enters once and leaves once—no quadratic surprises.</small></div>
            <div><strong>O(n²) cliff</strong><span>100K → 10B ops</span><small>Nested scans and hidden array shifts turn 2ms routes into timeouts.</small></div>
          </div>
          <div style={{marginTop: 22}}><DsaSummaryBanner/></div>
        </section>

        <section className="wrap arch-curriculum">
          <div className="arch-track-tabs" role="group" aria-label="Filter Visual DSA tracks">
            {([
              {id: 'all', label: `All ${dsaModules.length} modules`},
              {id: 'linear', label: 'Linear & Hashing (3)'},
              {id: 'trees-heaps', label: 'Lists, Trees & Heaps (3)'},
              {id: 'graphs-dp', label: 'Graphs & DP (3)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {dsaTracks.filter(t => trackFilter === 'all' || t.id === trackFilter).map(group => {
            const list = dsaModules.filter(m => m.track === group.id)
            return <div key={group.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{group.pill}</span>
                <p>{group.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  return <a key={item.id} href={`/dsa/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><Clock size={14}/>{item.readTime}</span>
                    </div>
                    <div className="arch-topic-main">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <DsaModuleArt id={item.id}/>
                    </div>
                    <div className="arch-topic-foot">
                      <span>Stepper · 5 languages · Case study · Bug hunt</span>
                      <ArrowRight size={17}/>
                    </div>
                  </a>
                })}
              </div>
            </div>
          })}
        </section>
      </main>
    ) : (
      <main className="wrap narrow subpage arch-lesson">
        <div className="arch-lesson-nav">
          <a className="back" href="/dsa"><ArrowLeft size={17}/>All {dsaModules.length} Visual DSA modules</a>
          <span className="arch-read-time"><Clock size={14}/>{mod.readTime} study · Module {mod.step} of {String(dsaModules.length).padStart(2, '0')}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': mod.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{mod.trackLabel} · Module {mod.step}</span>
            <h1>{mod.title}</h1>
            <p className="arch-lead"><RichText text={mod.subtitle}/></p>
          </div>
          <DsaModuleArt id={mod.id}/>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{mod.analogyTitle}</strong></div>
          <p><RichText text={mod.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive visual stepper</h2>
          <DsaVisualizer id={mod.id}/>
        </section>

        <section className="arch-section">
          <h2><BookOpen size={21}/>Core mental models</h2>
          <p><RichText text={mod.summary}/></p>
          <div className="arch-concept-grid">
            {mod.concepts.map(c => (
              <article key={c.name} className="arch-concept-card">
                <div className="arch-concept-top">
                  <h3>{c.name}</h3>
                  {c.complexity && <span className="arch-num-badge">{c.complexity}</span>}
                </div>
                <p className="arch-plain"><RichText text={c.plain}/></p>
                <p className="arch-detail"><RichText text={c.detail}/></p>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <div className="dsa-code-section-head">
            <h2><Code2 size={21}/>Worked algorithms ({mod.examples.length})</h2>
            <div className="dsa-lang-tabs" role="tablist" aria-label="Choose code language">
              {CODE_LANGS.map(l => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={codeLang === l.id}
                  className={codeLang === l.id ? 'active' : ''}
                  onClick={() => chooseCodeLang(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <div className="study-examples-stack">
            {mod.examples.map((ex, ei) => (
              <article key={ex.title} className="study-example-card">
                <div className="study-ex-head">
                  <div className="dsa-ex-badges">
                    <span className="study-ex-num">Example {ei + 1}</span>
                    <span className="dsa-cx-pill">Time: {ex.time}</span>
                    <span className="dsa-cx-pill">Space: {ex.space}</span>
                  </div>
                  <h3>{ex.title}</h3>
                </div>
                <p className="study-ex-goal"><RichText text={ex.goal}/></p>
                <pre className="study-code"><code>{ex.code[codeLang]}</code></pre>
                <div className="study-walkthrough">
                  <strong>Why this works step by step</strong>
                  <ol>
                    {ex.walkthrough.map((w, wi) => <li key={wi}><RichText text={w}/></li>)}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <h2>Real systems case study</h2>
          <article className="study-case-card">
            <div className="study-case-kicker"><Sparkles size={16}/>Production Scale Walkthrough</div>
            <h3>{mod.caseStudy.title}</h3>
            <p className="study-case-scenario"><RichText text={mod.caseStudy.context}/></p>
            <div className="study-numbers-row">
              {mod.caseStudy.numbers.map(n => <span key={n}>{n}</span>)}
            </div>
            <p className="study-root-cause"><strong>Bottleneck:</strong> <RichText text={mod.caseStudy.bottleneck}/></p>
            <ol className="study-fix-steps">
              {mod.caseStudy.architectureFix.map((s, si) => <li key={si}><RichText text={s}/></li>)}
            </ol>
            <div className="study-metric good"><span>Result</span><strong>{mod.caseStudy.outcome}</strong></div>
          </article>
        </section>

        <section className="arch-section">
          <h2>Spot the algorithm bug</h2>
          <FlawChallenge flaw={mod.flawChallenge}/>
        </section>

        <section className="arch-section">
          <h2>Pattern recognition playbook</h2>
          <ol className="arch-steps-list">
            {mod.steps.map(s => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p><RichText text={s.body}/></p>
              </li>
            ))}
          </ol>
        </section>

        <section className="arch-section">
          <h2><Scale size={21}/>Trade-offs: when to use what</h2>
          <div className="arch-table-wrap">
            <table className="arch-table">
              <thead>
                <tr><th>Structure / Pattern</th><th>Best for</th><th>Watch out for</th></tr>
              </thead>
              <tbody>
                {mod.tradeoffs.map(t => (
                  <tr key={t.option}>
                    <td><strong>{t.option}</strong></td>
                    <td><RichText text={t.bestFor}/></td>
                    <td><RichText text={t.watchOut}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="arch-section arch-pitfalls">
          <h2><AlertTriangle size={20}/>Common pitfalls to avoid</h2>
          <ul>
            {mod.pitfalls.map(p => <li key={p}><RichText text={p}/></li>)}
          </ul>
        </section>

        <ModuleQuizzes mod={mod} completed={done.includes(mod.id)} onComplete={() => toggleDone(mod.id, true)}/>

        <div className="arch-footer-actions">
          <button
            data-sound={done.includes(mod.id) ? 'back' : 'finish'}
            className="button"
            aria-pressed={done.includes(mod.id)}
            onClick={e => {if (!done.includes(mod.id)) celebrate(e); toggleDone(mod.id)}}
          >
            <Sparks>{done.includes(mod.id) ? <Check size={18}/> : <CheckCircle2 size={18}/>}</Sparks>
            {done.includes(mod.id) ? 'Module completed' : 'Mark module complete'}
          </button>
          <div className="arch-pager">
            {prev && <a className="button outline" href={`/dsa/${prev.id}`}><ArrowLeft size={17}/>{prev.shortTitle}</a>}
            {next
              ? <a className="button primary" href={`/dsa/${next.id}`}>Next: {next.shortTitle} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/dsa">Back to overview <ArrowRight size={17}/></a>}
          </div>
        </div>
      </main>
    )}

    <footer className="wrap">
      <a href="/">All coding languages</a>
      <a href="/architecture">Systems Architecture</a>
      <a href="/databases">Databases</a>
      <a href="/factories">Software Factories</a>
      <a href="/ai-engineering">AI Engineering</a>
      <a href="/dsa">Visual DSA</a>
      <a href="/security">Security &amp; Crypto</a>
      <a href="/cloud">Cloud &amp; K8s</a>
      <a href="/practice">Practice Arena</a>
    </footer>
  </>
}
