import {FieldNotes} from '../architecture/FieldNotes'
import {Tradeoffs} from '../architecture/Tradeoffs'
import {Playbook} from '../architecture/Playbook'
import {ConceptNotes} from '../architecture/ConceptNotes'
import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, Brain, Bug, Check, CheckCircle2, Clock, Code2, Eye, Layers, Lightbulb, Moon, Sparkles, Sun, Type, Search, Braces} from 'lucide-react'
import {aiModules, aiTracks, findAiModule} from './catalog'
import type {AiModule, AiTrackId} from './types'
import {AiHeroArt, AiModuleArt} from './AiArt'
import {AiSimulator, AiSummaryBanner} from './AiSimulators'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-ai-done'

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function FlawChallenge({flaw}: {flaw: AiModule['flawChallenge']}) {
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setHint(false); setRevealed(false) }, [flaw.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the AI Engineering Bug</span>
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

function ModuleQuizzes({mod, completed, onComplete}: {mod: AiModule, completed: boolean, onComplete: () => void}) {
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

const trackSlugs = new Set<AiTrackId>(['foundations', 'rag-tools', 'agents-evals'])

export default function AiEngineering({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const initialFilter: 'all' | AiTrackId = topicId && trackSlugs.has(topicId as AiTrackId)
    ? (topicId as AiTrackId)
    : 'all'
  const [trackFilter, setTrackFilter] = useState<'all' | AiTrackId>(initialFilter)
  const mod = topicId && !trackSlugs.has(topicId as AiTrackId) ? findAiModule(topicId) : undefined

  useEffect(() => {
    if (topicId && trackSlugs.has(topicId as AiTrackId)) setTrackFilter(topicId as AiTrackId)
    else if (!topicId) setTrackFilter('all')
  }, [topicId])

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'ai-engineering', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = mod ? aiModules.findIndex(m => m.id === mod.id) : -1
  const prev = idx > 0 ? aiModules[idx - 1] : undefined
  const next = idx >= 0 && idx < aiModules.length - 1 ? aiModules[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/ai-engineering">AI Engineering</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {aiModules.length}<span className="arch-chip-label"> done</span></a>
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
              <span className="arch-eyebrow"><Brain size={15}/>{aiModules.length} deep modules · Context, RAG, MCP &amp; Evals</span>
              <h1>Learn <span>AI Systems</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Go from fragile weekend prompts to production AI systems: master tokens &amp; KV caches, structured JSON schemas, hybrid RAG + reranking, MCP tool servers, bounded agents, and CI evals.</p>
              <div className="actions">
                <a className="button primary" href={`/ai-engineering/${aiModules.find(m => !done.includes(m.id))?.id ?? aiModules[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/factories">Software Factories</a>
              </div>
            </div>
            <AiHeroArt/>
          </div>
        </section>

        <FieldNotes title="Four decisions behind an AI answer" notes={[
          {
            icon: Type, label: "Tokens",
            question: "How much text fits in a prompt?",
            answer: "Models process chunks of text called tokens. Their size depends on the tokenizer, language and formatting.",
            example: "At roughly four English characters per token, a 400-character note might use about 100 tokens.",
            href: "/ai-engineering/tokens-context-kv",
          },
          {
            icon: Layers, label: "Prompt caching",
            question: "Why put shared instructions first?",
            answer: "A model service that caches matching prompt prefixes can reuse work from earlier requests.",
            example: "Keep the same instructions at the start. Put each new customer question at the end.",
            href: "/ai-engineering/tokens-context-kv",
          },
          {
            icon: Search, label: "Retrieval",
            question: "Which passages should the model read?",
            answer: "Search widely, then rank the results again to select a small set of useful passages.",
            example: "Find 50 possible matches for a refund question. Pass the five most relevant passages to the model.",
            href: "/ai-engineering/hybrid-rag-reranking",
          },
          {
            icon: Braces, label: "Output format",
            question: "Can your app use the answer?",
            answer: "A schema defines the shape of a response. Your application still needs to check the values.",
            example: "A ticket can contain a correctly formatted order ID that does not exist in your records.",
            href: "/ai-engineering/structured-outputs",
          },
        ]}>
          <AiSummaryBanner/>
        </FieldNotes>

        <section className="wrap arch-curriculum">
          <div className="arch-track-tabs" role="group" aria-label="Filter AI Engineering tracks">
            {([
              {id: 'all', label: `All ${aiModules.length} modules`},
              {id: 'foundations', label: 'LLM & Context (3)'},
              {id: 'rag-tools', label: 'RAG & MCP Tools (3)'},
              {id: 'agents-evals', label: 'Agents & Evals (3)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {aiTracks.filter(t => trackFilter === 'all' || t.id === trackFilter).map(group => {
            const list = aiModules.filter(m => m.track === group.id)
            return <div key={group.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{group.pill}</span>
                <p>{group.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  return <a key={item.id} href={`/ai-engineering/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><Clock size={14}/>{item.readTime}</span>
                    </div>
                    <div className="arch-topic-main">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <AiModuleArt id={item.id}/>
                    </div>
                    <div className="arch-topic-foot">
                      <span>Lab · Case study · Real code · Bug hunt</span>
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
          <a className="back" href="/ai-engineering"><ArrowLeft size={17}/>All {aiModules.length} AI Engineering modules</a>
          <span className="arch-read-time"><Clock size={14}/>{mod.readTime} study · Module {mod.step} of {String(aiModules.length).padStart(2, '0')}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': mod.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{mod.trackLabel} · Module {mod.step}</span>
            <h1>{mod.title}</h1>
            <p className="arch-lead"><RichText text={mod.subtitle}/></p>
          </div>
          <AiModuleArt id={mod.id}/>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{mod.analogyTitle}</strong></div>
          <p><RichText text={mod.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive lab</h2>
          <AiSimulator id={mod.id}/>
        </section>

        <ConceptNotes key={mod.id} items={mod.concepts} summary={mod.summary}/>

        <section className="arch-section">
          <h2><Code2 size={21}/>Real production code ({mod.examples.length})</h2>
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
          <h2>Worked real-world case study</h2>
          <article className="study-case-card">
            <div className="study-case-kicker"><Sparkles size={16}/>Latency, Cost &amp; Quality Walkthrough</div>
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
          <h2>Spot the production bug</h2>
          <FlawChallenge flaw={mod.flawChallenge}/>
        </section>

        <Playbook key={mod.id} title="Step-by-step playbook" steps={mod.steps}/>

        <Tradeoffs options={mod.tradeoffs}/>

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
            {prev && <a className="button outline" href={`/ai-engineering/${prev.id}`}><ArrowLeft size={17}/>{prev.shortTitle}</a>}
            {next
              ? <a className="button primary" href={`/ai-engineering/${next.id}`}>Next: {next.shortTitle} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/ai-engineering">Back to overview <ArrowRight size={17}/></a>}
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
