import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Bug, Check, CheckCircle2, Clock, Code2, Compass, Eye, Layers, Lightbulb, Moon, Scale, Sparkles, Sun} from 'lucide-react'
import {allArchTopics, archDeepStudies, archTiers, findAnyArchTopic} from './catalog'
import type {ArchTopic} from './topics'
import type {ArchDeepStudy} from './studyTypes'
import ArchHeroArt from './ArchHeroArt'
import {ModuleArt, archPaper} from './ModuleArt'
import {TopicSimulator} from './Simulators'
import {RichText} from './RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import './architecture.css'

const DONE_KEY = 'gosketch-arch-done'

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function FlawChallenge({study}: {study: ArchDeepStudy['flawChallenge']}) {
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setHint(false); setRevealed(false) }, [study.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the Design Flaw</span>
        <h3>{study.title}</h3>
      </div>
    </div>
    <p><RichText text={study.brokenScenario}/></p>
    <pre className="study-code study-broken"><code>{study.brokenSnippet}</code></pre>
    <div className="study-bug-actions">
      <button className="study-btn" onClick={() => setHint(h => !h)}><Lightbulb size={15}/>{hint ? 'Hide hint' : 'Need a hint?'}</button>
      <button className="study-btn primary" onClick={() => setRevealed(r => !r)}><Eye size={15}/>{revealed ? 'Hide production fix' : 'Reveal what breaks & fix'}</button>
    </div>
    {hint && <div className="study-hint-box"><strong>Hint:</strong> <RichText text={study.hint}/></div>}
    {revealed && (
      <div className="study-fix-reveal">
        <p><strong>What breaks under load:</strong> <RichText text={study.whatBreaks}/></p>
        <pre className="study-code study-fixed"><code>{study.productionFix}</code></pre>
        <p className="study-takeaway"><strong>Takeaway:</strong> <RichText text={study.takeaway}/></p>
      </div>
    )}
  </article>
}

function TopicQuizzes({topic, extraQuiz, completed, onComplete}: {topic: ArchTopic, extraQuiz?: ArchDeepStudy['extraQuiz'], completed: boolean, onComplete: () => void}) {
  const list = extraQuiz ? [topic.quiz, extraQuiz] : [topic.quiz]
  const [answers, setAnswers] = useState<Record<number, number>>({})
  useEffect(() => { setAnswers({}) }, [topic.id])

  return <section className="arch-section arch-quiz">
    <h2><CheckCircle2 size={22}/>Mastery checks ({list.length} questions)</h2>
    <div style={{display: 'grid', gap: 24}}>
      {list.map((q, qi) => {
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
                    const allRight = list.every((item, idx) => next[idx] === item.answer)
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

export default function Architecture({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const [trackFilter, setTrackFilter] = useState<'all' | 'core' | 'backend' | 'frontend'>(
    topicId === 'backend' ? 'backend' : topicId === 'frontend' ? 'frontend' : 'all'
  )
  const topic = topicId && topicId !== 'backend' && topicId !== 'frontend' ? findAnyArchTopic(topicId) : undefined
  const deep = topic ? archDeepStudies[topic.id] : undefined

  useEffect(() => {
    if (topicId === 'backend') setTrackFilter('backend')
    else if (topicId === 'frontend') setTrackFilter('frontend')
    else if (!topicId) setTrackFilter('all')
  }, [topicId])

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'architecture', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = topic ? allArchTopics.findIndex(t => t.id === topic.id) : -1
  const prev = idx > 0 ? allArchTopics[idx - 1] : undefined
  const next = idx >= 0 && idx < allArchTopics.length - 1 ? allArchTopics[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/architecture">Systems Architecture</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {allArchTopics.length}<span className="arch-chip-label"> done</span></a>
        <SoundButton/>
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          {dark ? <Sun/> : <Moon/>}
        </button>
      </div>
    </div></header>

    {!topic ? (
      <main className="arch-home">
        <section className="hero dotted">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="arch-eyebrow"><Compass size={15}/>{allArchTopics.length} deep modules · Core, Backend &amp; Frontend</span>
              <h1>Learn <span>Systems</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Master Systems Architecture, Backend System Design, and Frontend System Design through real production code, capacity math case studies, flaw hunts, and live simulators.</p>
              <div className="actions">
                <a className="button primary" href={`/architecture/${allArchTopics.find(t => !done.includes(t.id))?.id ?? allArchTopics[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/databases">Databases guide</a>
              </div>
            </div>
            <ArchHeroArt/>
          </div>
        </section>

        <section className="wrap arch-cheatsheet">
          <div className="arch-cheat-head">
            <h2>The 4 numbers every systems engineer keeps in their head</h2>
            <p>Almost every architecture decision comes down to how fast data moves across RAM, disk, and the network.</p>
          </div>
          <div className="arch-numbers-grid">
            <div><strong>~1 ms</strong><span>Redis / RAM cache</span><small>Like grabbing a pastry from the front counter.</small></div>
            <div><strong>~10–40 ms</strong><span>Indexed SQL query</span><small>Like flipping straight to a page using a book index.</small></div>
            <div><strong>~150 ms</strong><span>Cross-ocean network hop</span><small>Pure speed of light in fiber—why CDNs exist.</small></div>
            <div><strong>~10 req/s</strong><span>1 million requests/day</span><small>1 day ≈ 100K sec. Simple setups scale further than you think!</small></div>
          </div>
        </section>

        <section className="wrap arch-curriculum">
          <div className="arch-track-tabs" role="group" aria-label="Filter system design tracks">
            {([
              {id: 'all', label: `All ${allArchTopics.length} modules`},
              {id: 'core', label: 'Core Architecture (8)'},
              {id: 'backend', label: 'Backend System Design (4)'},
              {id: 'frontend', label: 'Frontend System Design (4)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {archTiers.filter(t => trackFilter === 'all' || t.group === trackFilter).map(tier => {
            const list = allArchTopics.filter(t => t.tier === tier.id)
            return <div key={tier.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{tier.label}</span>
                <p>{tier.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  const topicIdx = allArchTopics.indexOf(item)
                  return <a key={item.id} href={`/architecture/${item.id}`} style={{'--wash': archPaper[topicIdx % archPaper.length]} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><Clock size={14}/>{item.readTime}</span>
                    </div>
                    <div className="arch-topic-main">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <ModuleArt id={item.id}/>
                    </div>
                    <div className="arch-topic-foot">
                      <span>Lab · Case study · Production code · Flaw hunt</span>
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
          <a className="back" href="/architecture"><ArrowLeft size={17}/>All {allArchTopics.length} architecture &amp; system design modules</a>
          <span className="arch-read-time"><Clock size={14}/>{topic.readTime} study · Module {topic.step} of {String(allArchTopics.length).padStart(2, '0')}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': archPaper[Math.max(0, idx) % archPaper.length]} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{topic.tierLabel} · Module {topic.step}</span>
            <h1>{topic.title}</h1>
            <p className="arch-lead">{topic.subtitle}</p>
          </div>
          <ModuleArt id={topic.id}/>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{topic.analogyTitle}</strong></div>
          <p><RichText text={topic.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive lab</h2>
          <TopicSimulator id={topic.id}/>
        </section>

        <section className="arch-section">
          <h2><BookOpen size={21}/>Key building blocks</h2>
          <p><RichText text={topic.summary}/></p>
          <div className="arch-concept-grid">
            {topic.concepts.map(c => (
              <article key={c.name} className="arch-concept-card">
                <div className="arch-concept-top">
                  <h3>{c.name}</h3>
                  {c.number && <span className="arch-num-badge">{c.number}</span>}
                </div>
                <p className="arch-plain"><RichText text={c.plain}/></p>
                <p className="arch-detail"><RichText text={c.detail}/></p>
              </article>
            ))}
          </div>
        </section>

        {deep && (
          <section className="arch-section">
            <h2><Code2 size={21}/>Real production code &amp; config ({deep.examples.length})</h2>
            <div className="study-examples-stack">
              {deep.examples.map((ex, ei) => (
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
        )}

        {deep && (
          <section className="arch-section">
            <h2>Worked real-world case study</h2>
            <article className="study-case-card">
              <div className="study-case-kicker"><Sparkles size={16}/>Capacity Math &amp; Production Walkthrough</div>
              <h3>{deep.caseStudy.title}</h3>
              <p className="study-case-scenario"><RichText text={deep.caseStudy.context}/></p>
              <div className="study-numbers-row">
                {deep.caseStudy.numbers.map(n => <span key={n}>{n}</span>)}
              </div>
              <p className="study-root-cause"><strong>Bottleneck:</strong> <RichText text={deep.caseStudy.bottleneck}/></p>
              <ol className="study-fix-steps">
                {deep.caseStudy.architectureFix.map((s, si) => <li key={si}><RichText text={s}/></li>)}
              </ol>
              <div className="study-metric good"><span>Result</span><strong>{deep.caseStudy.outcome}</strong></div>
            </article>
          </section>
        )}

        {deep && (
          <section className="arch-section">
            <h2>Spot the production flaw</h2>
            <FlawChallenge study={deep.flawChallenge}/>
          </section>
        )}

        <section className="arch-section">
          <h2>Step-by-step playbook</h2>
          <ol className="arch-steps-list">
            {topic.steps.map(s => (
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
                <tr><th>Approach</th><th>Best for</th><th>Watch out for</th></tr>
              </thead>
              <tbody>
                {topic.tradeoffs.map(t => (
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
            {topic.pitfalls.map(p => <li key={p}><RichText text={p}/></li>)}
          </ul>
        </section>

        <TopicQuizzes topic={topic} extraQuiz={deep?.extraQuiz} completed={done.includes(topic.id)} onComplete={() => toggleDone(topic.id, true)}/>

        <div className="arch-footer-actions">
          <button
            data-sound={done.includes(topic.id) ? 'back' : 'finish'}
            className="button"
            aria-pressed={done.includes(topic.id)}
            onClick={e => {if (!done.includes(topic.id)) celebrate(e); toggleDone(topic.id)}}
          >
            <Sparks>{done.includes(topic.id) ? <Check size={18}/> : <CheckCircle2 size={18}/>}</Sparks>
            {done.includes(topic.id) ? 'Module completed' : 'Mark module complete'}
          </button>
          <div className="arch-pager">
            {prev && <a className="button outline" href={`/architecture/${prev.id}`}><ArrowLeft size={17}/>{prev.shortTitle}</a>}
            {next
              ? <a className="button primary" href={`/architecture/${next.id}`}>Next: {next.shortTitle} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/architecture">Back to overview <ArrowRight size={17}/></a>}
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
