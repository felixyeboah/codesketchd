import {FieldNotes} from '../architecture/FieldNotes'
import {Tradeoffs} from '../architecture/Tradeoffs'
import {Playbook} from '../architecture/Playbook'
import {ConceptNotes} from '../architecture/ConceptNotes'
import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, Bug, Check, CheckCircle2, Clock, Cloud as CloudIcon, Code2, Eye, Layers, Lightbulb, Moon, Sparkles, Sun, Globe, Box, Rocket, Activity} from 'lucide-react'
import {cloudModules, cloudTracks, findCloudModule} from './catalog'
import type {CloudModule, CloudTrackId} from './types'
import {CloudHeroArt, CloudModuleArt} from './CloudArt'
import {CloudLab, CloudSummaryBanner} from './CloudLabs'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-cloud-done'

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function FlawChallenge({flaw}: {flaw: CloudModule['flawChallenge']}) {
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setHint(false); setRevealed(false) }, [flaw.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the Production Infra Bug</span>
        <h3>{flaw.title}</h3>
      </div>
    </div>
    <p><RichText text={flaw.brokenScenario}/></p>
    <pre className="study-code study-broken"><code>{flaw.brokenSnippet}</code></pre>
    <div className="study-bug-actions">
      <button className="study-btn" onClick={() => setHint(h => !h)}><Lightbulb size={15}/>{hint ? 'Hide hint' : 'Need a hint?'}</button>
      <button className="study-btn primary" onClick={() => setRevealed(r => !r)}><Eye size={15}/>{revealed ? 'Hide production fix' : 'Reveal outage & fix'}</button>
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

function ModuleQuizzes({mod, completed, onComplete}: {mod: CloudModule, completed: boolean, onComplete: () => void}) {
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

const trackSlugs = new Set<CloudTrackId>(['networking', 'containers-k8s', 'cloud-ops'])

export default function Cloud({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const initialFilter: 'all' | CloudTrackId = topicId && trackSlugs.has(topicId as CloudTrackId)
    ? (topicId as CloudTrackId)
    : 'all'
  const [trackFilter, setTrackFilter] = useState<'all' | CloudTrackId>(initialFilter)
  const mod = topicId && !trackSlugs.has(topicId as CloudTrackId) ? findCloudModule(topicId) : undefined

  useEffect(() => {
    if (topicId && trackSlugs.has(topicId as CloudTrackId)) setTrackFilter(topicId as CloudTrackId)
    else if (!topicId) setTrackFilter('all')
  }, [topicId])

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'cloud', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = mod ? cloudModules.findIndex(m => m.id === mod.id) : -1
  const prev = idx > 0 ? cloudModules[idx - 1] : undefined
  const next = idx >= 0 && idx < cloudModules.length - 1 ? cloudModules[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/cloud">Cloud &amp; K8s</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {cloudModules.length}<span className="arch-chip-label"> done</span></a>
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
              <span className="arch-eyebrow"><CloudIcon size={15}/>{cloudModules.length} deep modules · 9 interactive infra labs</span>
              <h1>Learn <span>Cloud &amp; K8s</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Own the infrastructure underneath your code: trace TCP, DNS &amp; HTTP/3, build tiny multi-stage Docker images, ship zero-downtime Kubernetes deploys, manage Terraform state, and debug with OpenTelemetry + SLOs.</p>
              <div className="actions">
                <a className="button primary" href={`/cloud/${cloudModules.find(m => !done.includes(m.id))?.id ?? cloudModules[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/security">Security &amp; Crypto</a>
              </div>
            </div>
            <CloudHeroArt/>
          </div>
        </section>

        <FieldNotes title="Four questions about running a service" notes={[
          {
            icon: Globe, label: "Connections",
            question: "What if your phone switches networks?",
            answer: "HTTP/3 uses QUIC. Its connection IDs can help a session survive a change of network address.",
            example: "A phone leaves Wi-Fi for mobile data. The server can recognize the connection on the new path.",
            href: "/cloud/http2-http3-quic",
          },
          {
            icon: Box, label: "Containers",
            question: "Why ship a smaller image?",
            answer: "A build can require tools that the running app never uses. A multi-stage build lets you leave them behind.",
            example: "Build the binary with the compiler in one stage. Copy just the binary and its runtime dependencies into the next.",
            href: "/cloud/linux-containers-docker",
          },
          {
            icon: Rocket, label: "Deployments",
            question: "Where do requests go during a rollout?",
            answer: "Give new replicas time to become ready and old replicas time to finish their work.",
            example: "A checkout that started before a deployment should still have time to return its receipt.",
            href: "/cloud/deploys-probes-autoscaling",
          },
          {
            icon: Activity, label: "Uptime",
            question: "How much downtime fits into 99.9% uptime?",
            answer: "A time-based availability target of 99.9% leaves 0.1% of the month for downtime.",
            example: "30 days × 24 hours × 60 minutes × 0.001 = 43.2 minutes.",
            href: "/cloud/observability-otel-slos",
          },
        ]}>
          <CloudSummaryBanner/>
        </FieldNotes>

        <section className="wrap arch-curriculum">
          <div className="arch-track-tabs" role="group" aria-label="Filter Cloud & Networking tracks">
            {([
              {id: 'all', label: `All ${cloudModules.length} modules`},
              {id: 'networking', label: 'Networking & HTTP (3)'},
              {id: 'containers-k8s', label: 'Docker & K8s (3)'},
              {id: 'cloud-ops', label: 'Cloud, IaC & OTel (3)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {cloudTracks.filter(t => trackFilter === 'all' || t.id === trackFilter).map(group => {
            const list = cloudModules.filter(m => m.track === group.id)
            return <div key={group.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{group.pill}</span>
                <p>{group.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  return <a key={item.id} href={`/cloud/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><Clock size={14}/>{item.readTime}</span>
                    </div>
                    <div className="arch-topic-main">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <CloudModuleArt id={item.id}/>
                    </div>
                    <div className="arch-topic-foot">
                      <span>Interactive lab · Real configs · Incident study · Bug hunt</span>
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
          <a className="back" href="/cloud"><ArrowLeft size={17}/>All {cloudModules.length} Cloud &amp; Networking modules</a>
          <span className="arch-read-time"><Clock size={14}/>{mod.readTime} study · Module {mod.step} of {String(cloudModules.length).padStart(2, '0')}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': mod.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{mod.trackLabel} · Module {mod.step}</span>
            <h1>{mod.title}</h1>
            <p className="arch-lead"><RichText text={mod.subtitle}/></p>
          </div>
          <CloudModuleArt id={mod.id}/>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{mod.analogyTitle}</strong></div>
          <p><RichText text={mod.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive infrastructure lab</h2>
          <CloudLab id={mod.id}/>
        </section>

        <ConceptNotes key={mod.id} items={mod.concepts} summary={mod.summary}/>

        <section className="arch-section">
          <h2><Code2 size={21}/>Real production configs &amp; commands ({mod.examples.length})</h2>
          <div className="study-examples-stack">
            {mod.examples.map((ex, ei) => (
              <article key={ex.title} className="study-example-card">
                <div className="study-ex-head">
                  <span className="study-ex-num">Example {ei + 1} · {ex.language}</span>
                  <h3>{ex.title}</h3>
                </div>
                <p className="study-ex-goal"><RichText text={ex.why}/></p>
                <pre className="study-code"><code>{ex.code}</code></pre>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <h2>Real production incident case study</h2>
          <article className="study-case-card">
            <div className="study-case-kicker"><Sparkles size={16}/>Outage Diagnosis &amp; Architecture Fix</div>
            <h3>{mod.caseStudy.title}</h3>
            <p className="study-case-scenario"><RichText text={mod.caseStudy.context}/></p>
            <div className="study-numbers-row">
              {mod.caseStudy.numbers.map(n => <span key={n}>{n}</span>)}
            </div>
            <p className="study-root-cause"><strong>Root Cause:</strong> <RichText text={mod.caseStudy.bottleneck}/></p>
            <ol className="study-fix-steps">
              {mod.caseStudy.architectureFix.map((s, si) => <li key={si}><RichText text={s}/></li>)}
            </ol>
            <div className="study-metric good"><span>Result</span><strong>{mod.caseStudy.outcome}</strong></div>
          </article>
        </section>

        <section className="arch-section">
          <h2>Spot the infrastructure bug</h2>
          <FlawChallenge flaw={mod.flawChallenge}/>
        </section>

        <Playbook key={mod.id} title="Production runbook checklist" steps={mod.steps}/>

        <Tradeoffs options={mod.tradeoffs}/>

        <section className="arch-section arch-pitfalls">
          <h2><AlertTriangle size={20}/>Common production traps</h2>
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
            {prev && <a className="button outline" href={`/cloud/${prev.id}`}><ArrowLeft size={17}/>{prev.shortTitle}</a>}
            {next
              ? <a className="button primary" href={`/cloud/${next.id}`}>Next: {next.shortTitle} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/cloud">Back to overview <ArrowRight size={17}/></a>}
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
