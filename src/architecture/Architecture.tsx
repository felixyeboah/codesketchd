import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Clock, Compass, Layers, Lightbulb, Moon, Scale, Sun} from 'lucide-react'
import {archTiers, archTopics, findArchTopic, type ArchTopic} from './topics'
import ArchHeroArt from './ArchHeroArt'
import {ModuleArt, archPaper} from './ModuleArt'
import {TopicSimulator} from './Simulators'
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

function TopicQuiz({topic, completed, onComplete}: {topic: ArchTopic, completed: boolean, onComplete: () => void}) {
  const [picked, setPicked] = useState<number | null>(null)
  useEffect(() => { setPicked(null) }, [topic.id])

  const correct = picked === topic.quiz.answer
  return <section className="arch-section arch-quiz">
    <h2><CheckCircle2 size={22}/>Quick check</h2>
    <p className="arch-quiz-q">{topic.quiz.question}</p>
    <div className="arch-quiz-choices" role="group" aria-label="Quiz choices">
      {topic.quiz.choices.map((choice, i) => {
        const chosen = picked === i
        const state = picked === null ? '' : i === topic.quiz.answer ? 'right' : chosen ? 'wrong' : ''
        return <button
          key={choice}
          className={`arch-choice ${state}`}
          aria-pressed={chosen}
          onClick={e => {
            setPicked(i)
            if (i === topic.quiz.answer) {
              celebrate(e)
              if (!completed) onComplete()
            }
          }}
        >
          <span>{String.fromCharCode(65 + i)}</span>
          <p>{choice}</p>
        </button>
      })}
    </div>
    {picked !== null && (
      <div className={`arch-quiz-feedback ${correct ? 'right' : 'wrong'}`} role="status">
        <strong>{correct ? 'Spot on!' : 'Not quite — try again or read why:'}</strong> {topic.quiz.why}
      </div>
    )}
  </section>
}

export default function Architecture({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const [trackFilter, setTrackFilter] = useState<'all' | 'core' | 'backend' | 'frontend'>(
    topicId === 'backend' ? 'backend' : topicId === 'frontend' ? 'frontend' : 'all'
  )
  const topic = topicId && topicId !== 'backend' && topicId !== 'frontend' ? findArchTopic(topicId) : undefined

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

  const idx = topic ? archTopics.findIndex(t => t.id === topic.id) : -1
  const prev = idx > 0 ? archTopics[idx - 1] : undefined
  const next = idx >= 0 && idx < archTopics.length - 1 ? archTopics[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/architecture">Systems Architecture</a>
      </div>
      <div className="tools">
        <span className="arch-progress-chip">{done.length} / {archTopics.length} done</span>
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
              <span className="arch-eyebrow"><Compass size={15}/>14 visual modules · Core, Backend &amp; Frontend</span>
              <h1>Learn <span>Systems</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Master Systems Architecture, Backend System Design, and Frontend System Design with hand-drawn diagrams, everyday analogies, and live simulators.</p>
              <div className="actions">
                <a className="button primary" href={`/architecture/${archTopics.find(t => !done.includes(t.id))?.id ?? archTopics[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/">All courses</a>
              </div>
            </div>
            <ArchHeroArt/>
          </div>
        </section>

        <section className="wrap arch-cheatsheet">
          <div className="arch-cheat-head">
            <h2>The 4 numbers every developer should know</h2>
            <p>Almost every architecture decision comes down to how fast data travels across memory, disk, and the globe.</p>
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
              {id: 'all', label: 'All 14 modules'},
              {id: 'core', label: 'Core Architecture (8)'},
              {id: 'backend', label: 'Backend System Design (3)'},
              {id: 'frontend', label: 'Frontend System Design (3)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {archTiers.filter(t => trackFilter === 'all' || t.group === trackFilter).map(tier => {
            const list = archTopics.filter(t => t.tier === tier.id)
            return <div key={tier.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{tier.label}</span>
                <p>{tier.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  const topicIdx = archTopics.indexOf(item)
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
                      <span>Interactive simulator + quiz</span>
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
          <a className="back" href="/architecture"><ArrowLeft size={17}/>All {archTopics.length} architecture &amp; system design modules</a>
          <span className="arch-read-time"><Clock size={14}/>{topic.readTime} read · Module {topic.step} of {String(archTopics.length).padStart(2, '0')}</span>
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
          <p>{topic.analogy}</p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Try it yourself</h2>
          <TopicSimulator id={topic.id}/>
        </section>

        <section className="arch-section">
          <h2><BookOpen size={21}/>Key building blocks</h2>
          <p>{topic.summary}</p>
          <div className="arch-concept-grid">
            {topic.concepts.map(c => (
              <article key={c.name} className="arch-concept-card">
                <div className="arch-concept-top">
                  <h3>{c.name}</h3>
                  {c.number && <span className="arch-num-badge">{c.number}</span>}
                </div>
                <p className="arch-plain">{c.plain}</p>
                <p className="arch-detail">{c.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <h2>Step-by-step: how it works</h2>
          <ol className="arch-steps-list">
            {topic.steps.map(s => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p>{s.body}</p>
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
                    <td>{t.bestFor}</td>
                    <td>{t.watchOut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="arch-section arch-pitfalls">
          <h2><AlertTriangle size={20}/>Common pitfalls to avoid</h2>
          <ul>
            {topic.pitfalls.map(p => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <TopicQuiz topic={topic} completed={done.includes(topic.id)} onComplete={() => toggleDone(topic.id, true)}/>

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
      <a href="/#planner">Guided learning roadmap</a>
    </footer>
  </>
}
