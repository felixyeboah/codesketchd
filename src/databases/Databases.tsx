import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Clock, Code2, Database, Layers, Lightbulb, Moon, Scale, Sun} from 'lucide-react'
import {dbComparison, dbLessons, dbTopics, findDbLesson, findDbTopic} from './topics'
import type {DbQuizItem} from './types'
import {DbHeroArt, TrackCardArt} from './DbArt'
import {DbPickerHelper, DbSimulator} from './DbSimulators'
import {BugHuntCard, CaseStudyCard, QueryWorkbench, WorkedExamples} from './QueryWorkbench'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-db-lessons-done'
const TOTAL_LESSONS = Object.values(dbLessons).reduce((n, list) => n + list.length, 0)

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function MultiQuiz({quizzes, completed, onComplete, resetKey}: {quizzes: DbQuizItem[], completed: boolean, onComplete: () => void, resetKey: string}) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  useEffect(() => { setAnswers({}) }, [resetKey])

  return <section className="arch-section arch-quiz">
    <h2><CheckCircle2 size={22}/>Mastery checks ({quizzes.length} questions)</h2>
    <div style={{display: 'grid', gap: 24}}>
      {quizzes.map((q, qi) => {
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
                    const allRight = quizzes.every((item, idx) => next[idx] === item.answer)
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

export default function Databases({topicId, lessonParam}: {topicId?: string, lessonParam?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const topic = topicId ? findDbTopic(topicId) : undefined
  const lesson = topic && lessonParam ? findDbLesson(topic.id, lessonParam) : undefined

  function toggleDone(key: string, forceAdd = false) {
    const exists = done.includes(key)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== key) : [...done, key]
    if (!exists) track('lesson_completed', {course: 'databases', lesson: key})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const courseLessons = topic ? dbLessons[topic.id] : []
  const lessonIdx = lesson ? courseLessons.findIndex(l => l.id === lesson.id) : -1
  const prevLesson = lessonIdx > 0 ? courseLessons[lessonIdx - 1] : undefined
  const nextLesson = lessonIdx >= 0 && lessonIdx < courseLessons.length - 1 ? courseLessons[lessonIdx + 1] : undefined
  const lessonKey = topic && lesson ? `${topic.id}/${lesson.id}` : ''

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className={topic ? 'arch-crumb-pill arch-crumb-parent' : 'arch-crumb-pill'} href="/databases">Databases</a>
        {topic && <a className="arch-crumb-pill" href={`/databases/${topic.id}`}>{topic.name}</a>}
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {TOTAL_LESSONS}<span className="arch-chip-label"> lessons</span></a>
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
              <span className="arch-eyebrow"><Database size={15}/>4 complete courses · {TOTAL_LESSONS} deep lessons</span>
              <h1>Learn <span>Databases</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Master SQL, PostgreSQL, SQLite, and MongoDB through 24 structured lessons with worked input/output tables, interactive query practice, bug hunts, and production case studies.</p>
              <div className="actions">
                <a className="button primary" href="/databases/sql/1.1">Start SQL Lesson 1 <ArrowRight size={20}/></a>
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
          {([
            {cat: 'relational', pill: '01 · Relational Databases', note: 'Structured tables, foreign keys, joins, indexes, MVCC, WAL mode, and ACID guarantees.'},
            {cat: 'non-relational', pill: '02 · Non-Relational (NoSQL) Databases', note: 'Flexible BSON documents, embedding vs referencing patterns, aggregation pipelines, and sharding.'},
          ] as const).map(group => (
            <div key={group.cat} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{group.pill}</span>
                <p>{group.note}</p>
              </div>
              <div className="arch-topic-grid">
                {dbTopics.filter(t => t.category === group.cat).map(item => {
                  const lessons = dbLessons[item.id]
                  const countDone = lessons.filter(l => done.includes(`${item.id}/${l.id}`)).length
                  return <a key={item.id} href={`/databases/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${countDone === lessons.length ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{countDone === lessons.length ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><BookOpen size={14}/>{lessons.length} lessons · {countDone > 0 ? `${countDone}/${lessons.length} done` : item.category === 'relational' ? 'Relational' : 'NoSQL'}</span>
                    </div>
                    <div className="arch-topic-main db-card-main">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                      <div className="db-thumb"><TrackCardArt kind={item.id}/></div>
                    </div>
                    <div className="arch-topic-foot">
                      <span>{lessons.length} progressive lessons · practice &amp; case studies</span>
                      <ArrowRight size={17}/>
                    </div>
                  </a>
                })}
              </div>
            </div>
          ))}
        </section>
      </main>
    ) : !lesson ? (
      <main className="wrap narrow subpage arch-lesson">
        <div className="arch-lesson-nav">
          <a className="back" href="/databases"><ArrowLeft size={17}/>All 4 database courses</a>
          <span className="arch-read-time"><BookOpen size={14}/>{courseLessons.length} structured lessons · {topic.categoryLabel}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': topic.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{topic.categoryLabel}</span>
            <h1>Learn {topic.name} in Depth</h1>
            <p className="arch-lead">{topic.tagline}</p>
            <div style={{marginTop: 14}}>
              <a className="button primary" href={`/databases/${topic.id}/${courseLessons.find(l => !done.includes(`${topic.id}/${l.id}`))?.id ?? courseLessons[0].id}`}>
                {courseLessons.some(l => done.includes(`${topic.id}/${l.id}`)) ? `Continue ${topic.name}` : `Start Lesson 1`} <ArrowRight size={18}/>
              </a>
            </div>
          </div>
          <div className="db-banner-art"><TrackCardArt kind={topic.id}/></div>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{topic.analogyTitle}</strong></div>
          <p><RichText text={topic.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><BookOpen size={21}/>{topic.name} Curriculum ({courseLessons.length} Lessons)</h2>
          <p><RichText text={topic.summary}/></p>
          <div className="db-lesson-list">
            {courseLessons.map(l => {
              const key = `${topic.id}/${l.id}`
              const finished = done.includes(key)
              return <a key={l.id} href={`/databases/${topic.id}/${l.id}`} className={`db-lesson-row ${finished ? 'done' : ''}`}>
                <span className="arch-step-num">{finished ? <Check size={16}/> : l.id}</span>
                <div className="db-lesson-meta">
                  <h3>{l.title}</h3>
                  <p><RichText text={l.subtitle}/></p>
                  <div className="db-lesson-tags">
                    <span>{l.examples.length} worked examples</span>
                    <span>Case study</span>
                    <span>Spot the bug</span>
                    <span>Query practice</span>
                    <span className="db-tag-time"><Clock size={12}/>{l.readTime}</span>
                  </div>
                </div>
                <ArrowRight size={20}/>
              </a>
            })}
          </div>
        </section>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive {topic.name} simulator</h2>
          <DbSimulator id={topic.id}/>
        </section>

        <section className="arch-section">
          <h2><Scale size={21}/>Trade-offs &amp; when to choose {topic.name}</h2>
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
          <h2><AlertTriangle size={20}/>Top {topic.name} pitfalls to watch for</h2>
          <ul>
            {topic.pitfalls.map(p => <li key={p}><RichText text={p}/></li>)}
          </ul>
        </section>
      </main>
    ) : (
      <main className="wrap narrow subpage arch-lesson">
        <div className="arch-lesson-nav">
          <a className="back" href={`/databases/${topic.id}`}><ArrowLeft size={17}/>All {topic.name} lessons ({courseLessons.length})</a>
          <span className="arch-read-time"><Clock size={14}/>{lesson.readTime} study · Lesson {lessonIdx + 1} of {courseLessons.length}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': topic.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{topic.name} · Lesson {lesson.id}</span>
            <h1>{lesson.title}</h1>
            <p className="arch-lead"><RichText text={lesson.subtitle}/></p>
          </div>
          <div className="db-banner-art"><TrackCardArt kind={topic.id}/></div>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{lesson.analogyTitle}</strong></div>
          <p><RichText text={lesson.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><BookOpen size={21}/>Core mental model</h2>
          <div className="arch-concept-grid">
            {lesson.concepts.map(c => (
              <article key={c.name} className="arch-concept-card">
                <div className="arch-concept-top">
                  <h3>{c.name}</h3>
                  {c.badge && <span className="arch-num-badge">{c.badge}</span>}
                </div>
                <p className="arch-plain"><RichText text={c.plain}/></p>
                <p className="arch-detail"><RichText text={c.detail}/></p>
              </article>
            ))}
          </div>
        </section>

        <section className="arch-section">
          <h2><Code2 size={21}/>Worked examples ({lesson.examples.length})</h2>
          <WorkedExamples examples={lesson.examples}/>
        </section>

        <section className="arch-section">
          <h2><Layers size={21}/>Practice &amp; check your query</h2>
          <QueryWorkbench practice={lesson.practice} langLabel={topic.name}/>
        </section>

        <section className="arch-section">
          <h2>Real-world production study</h2>
          <CaseStudyCard study={lesson.caseStudy}/>
        </section>

        <section className="arch-section">
          <h2>Debug a real mistake</h2>
          <BugHuntCard bug={lesson.bugHunt}/>
        </section>

        <MultiQuiz
          quizzes={lesson.quizzes}
          completed={done.includes(lessonKey)}
          onComplete={() => toggleDone(lessonKey, true)}
          resetKey={lessonKey}
        />

        <div className="arch-footer-actions">
          <button
            data-sound={done.includes(lessonKey) ? 'back' : 'finish'}
            className="button"
            aria-pressed={done.includes(lessonKey)}
            onClick={e => {if (!done.includes(lessonKey)) celebrate(e); toggleDone(lessonKey)}}
          >
            <Sparks>{done.includes(lessonKey) ? <Check size={18}/> : <CheckCircle2 size={18}/>}</Sparks>
            {done.includes(lessonKey) ? 'Lesson completed' : 'Mark lesson complete'}
          </button>
          <div className="arch-pager">
            {prevLesson && <a className="button outline" href={`/databases/${topic.id}/${prevLesson.id}`}><ArrowLeft size={17}/>Lesson {prevLesson.id}</a>}
            {nextLesson
              ? <a className="button primary" href={`/databases/${topic.id}/${nextLesson.id}`}>Next: {nextLesson.title} <ArrowRight size={17}/></a>
              : <a className="button primary" href={`/databases/${topic.id}`}>Finish {topic.name} course <ArrowRight size={17}/></a>}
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
