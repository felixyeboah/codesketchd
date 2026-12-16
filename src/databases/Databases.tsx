import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Clock, Code2, Database, Layers, Lightbulb, Moon, Scale, Sun} from 'lucide-react'
import {dbComparison, dbTopics, findDbTopic, type DbTopic} from './topics'
import {DbHeroArt, TrackCardArt} from './DbArt'
import {DbPickerHelper, DbSimulator} from './DbSimulators'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-db-done'

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function DbQuiz({topic, completed, onComplete}: {topic: DbTopic, completed: boolean, onComplete: () => void}) {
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

export default function Databases({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const topic = topicId ? findDbTopic(topicId) : undefined

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'databases', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = topic ? dbTopics.findIndex(t => t.id === topic.id) : -1
  const prev = idx > 0 ? dbTopics[idx - 1] : undefined
  const next = idx >= 0 && idx < dbTopics.length - 1 ? dbTopics[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/databases">Databases</a>
      </div>
      <div className="tools">
        <span className="arch-progress-chip">{done.length} / {dbTopics.length} done</span>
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
              <span className="arch-eyebrow"><Database size={15}/>Relational &amp; Non-Relational</span>
              <h1>Learn <span>Databases</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Master SQL, PostgreSQL, SQLite, and MongoDB in plain English — from tables, joins, MVCC, and WAL mode to flexible BSON documents and aggregation pipelines.</p>
              <div className="actions">
                <a className="button primary" href={`/databases/${dbTopics.find(t => !done.includes(t.id))?.id ?? dbTopics[0].id}`}>
                  {done.length > 0 ? 'Continue Databases' : 'Start with SQL'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/architecture">Systems Architecture</a>
              </div>
            </div>
            <DbHeroArt/>
          </div>
        </section>

        <section className="wrap arch-cheatsheet">
          <div className="arch-cheat-head">
            <h2>Relational vs Non-Relational — in plain English</h2>
            <p>Every database makes a trade-off between strict structure + joins (Relational) and flexible self-contained documents (Non-Relational).</p>
          </div>
          <div className="arch-table-wrap">
            <table className="arch-table">
              <thead>
                <tr><th>Dimension</th><th>Relational (SQL · PostgreSQL · SQLite)</th><th>Non-Relational (MongoDB)</th></tr>
              </thead>
              <tbody>
                {dbComparison.map(row => (
                  <tr key={row.feature}>
                    <td><strong>{row.feature}</strong></td>
                    <td>{row.relational}</td>
                    <td>{row.nonRelational}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{marginTop: 22}}><DbPickerHelper/></div>
        </section>

        <section className="wrap arch-curriculum">
          <div className="arch-tier-block">
            <div className="arch-tier-head">
              <span className="arch-tier-pill">01 · Relational Databases</span>
              <p>Structured tables, strict schemas, foreign keys, joins, and ACID guarantees.</p>
            </div>
            <div className="arch-topic-grid">
              {dbTopics.filter(t => t.category === 'relational').map(item => {
                const finished = done.includes(item.id)
                return <a key={item.id} href={`/databases/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                  <div className="arch-topic-top">
                    <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                    <span className="arch-read-time"><Clock size={14}/>{item.readTime} · {item.categoryLabel}</span>
                  </div>
                  <div className="arch-topic-main db-card-main">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <div className="db-thumb"><TrackCardArt kind={item.id}/></div>
                  </div>
                  <div className="arch-topic-foot">
                    <span>Deep dive + interactive lab + quiz</span>
                    <ArrowRight size={17}/>
                  </div>
                </a>
              })}
            </div>
          </div>

          <div className="arch-tier-block">
            <div className="arch-tier-head">
              <span className="arch-tier-pill">02 · Non-Relational (NoSQL) Databases</span>
              <p>Flexible BSON documents, embedding vs referencing, aggregation pipelines, and built-in horizontal sharding.</p>
            </div>
            <div className="arch-topic-grid">
              {dbTopics.filter(t => t.category === 'non-relational').map(item => {
                const finished = done.includes(item.id)
                return <a key={item.id} href={`/databases/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                  <div className="arch-topic-top">
                    <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                    <span className="arch-read-time"><Clock size={14}/>{item.readTime} · {item.categoryLabel}</span>
                  </div>
                  <div className="arch-topic-main db-card-main">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <div className="db-thumb"><TrackCardArt kind={item.id}/></div>
                  </div>
                  <div className="arch-topic-foot">
                    <span>Deep dive + interactive lab + quiz</span>
                    <ArrowRight size={17}/>
                  </div>
                </a>
              })}
            </div>
          </div>
        </section>
      </main>
    ) : (
      <main className="wrap narrow subpage arch-lesson">
        <div className="arch-lesson-nav">
          <a className="back" href="/databases"><ArrowLeft size={17}/>All 4 database deep dives</a>
          <span className="arch-read-time"><Clock size={14}/>{topic.readTime} read · {topic.categoryLabel}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': topic.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{topic.categoryLabel}</span>
            <h1>{topic.name}</h1>
            <p className="arch-lead">{topic.tagline}</p>
          </div>
          <div className="db-banner-art"><TrackCardArt kind={topic.id}/></div>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{topic.analogyTitle}</strong></div>
          <p>{topic.analogy}</p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive lab</h2>
          <DbSimulator id={topic.id}/>
        </section>

        <section className="arch-section">
          <h2><BookOpen size={21}/>How {topic.name} works under the hood</h2>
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
          <h2><Code2 size={21}/>Real-world {topic.name} patterns</h2>
          <div className="db-examples">
            {topic.examples.map(ex => (
              <article key={ex.title} className="db-example-card">
                <h3>{ex.title}</h3>
                <p>{ex.why}</p>
                <pre><code>{ex.code}</code></pre>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <h2>Practical playbook</h2>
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
          <h2><Scale size={21}/>Trade-offs: when to choose {topic.name}</h2>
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
          <h2><AlertTriangle size={20}/>Common {topic.name} pitfalls</h2>
          <ul>
            {topic.pitfalls.map(p => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <DbQuiz topic={topic} completed={done.includes(topic.id)} onComplete={() => toggleDone(topic.id, true)}/>

        <div className="arch-footer-actions">
          <button
            data-sound={done.includes(topic.id) ? 'back' : 'finish'}
            className="button"
            aria-pressed={done.includes(topic.id)}
            onClick={e => {if (!done.includes(topic.id)) celebrate(e); toggleDone(topic.id)}}
          >
            <Sparks>{done.includes(topic.id) ? <Check size={18}/> : <CheckCircle2 size={18}/>}</Sparks>
            {done.includes(topic.id) ? 'Guide completed' : 'Mark guide complete'}
          </button>
          <div className="arch-pager">
            {prev && <a className="button outline" href={`/databases/${prev.id}`}><ArrowLeft size={17}/>{prev.name}</a>}
            {next
              ? <a className="button primary" href={`/databases/${next.id}`}>Next: {next.name} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/databases">Back to Databases <ArrowRight size={17}/></a>}
          </div>
        </div>
      </main>
    )}

    <footer className="wrap">
      <a href="/">All coding languages</a>
      <a href="/architecture">Systems Architecture</a>
      <a href="/databases">Databases</a>
    </footer>
  </>
}
