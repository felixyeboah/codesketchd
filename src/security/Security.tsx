import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Bug, Check, CheckCircle2, Clock, Code2, Eye, Layers, Lightbulb, Moon, Scale, ShieldCheck, Sparkles, Sun} from 'lucide-react'
import {findSecurityModule, securityModules, securityTracks} from './catalog'
import type {SecurityModule, SecurityTrackId} from './types'
import {SecurityHeroArt, SecurityModuleArt} from './SecurityArt'
import {SecurityLab, SecuritySummaryBanner} from './SecurityLabs'
import {RichText} from '../architecture/RichText'
import {SearchTrigger} from '../CommandPalette'
import {Mascot} from '../Mascot'
import {SoundButton} from '../SoundButton'
import {Sparks, celebrate} from '../Sparks'
import {useProgress} from '../progress'
import {useBrowserValue} from '../browserState'
import {track} from '../analytics'
import '../architecture/architecture.css'

const DONE_KEY = 'gosketch-security-done'

function loadDone(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

function FlawChallenge({flaw}: {flaw: SecurityModule['flawChallenge']}) {
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setHint(false); setRevealed(false) }, [flaw.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the Security Vulnerability</span>
        <h3>{flaw.title}</h3>
      </div>
    </div>
    <p><RichText text={flaw.brokenScenario}/></p>
    <pre className="study-code study-broken"><code>{flaw.brokenSnippet}</code></pre>
    <div className="study-bug-actions">
      <button className="study-btn" onClick={() => setHint(h => !h)}><Lightbulb size={15}/>{hint ? 'Hide hint' : 'Need a hint?'}</button>
      <button className="study-btn primary" onClick={() => setRevealed(r => !r)}><Eye size={15}/>{revealed ? 'Hide production fix' : 'Reveal exploit & fix'}</button>
    </div>
    {hint && <div className="study-hint-box"><strong>Hint:</strong> <RichText text={flaw.hint}/></div>}
    {revealed && (
      <div className="study-fix-reveal">
        <p><strong>How attackers exploit this:</strong> <RichText text={flaw.whatBreaks}/></p>
        <pre className="study-code study-fixed"><code>{flaw.productionFix}</code></pre>
        <p className="study-takeaway"><strong>Takeaway:</strong> <RichText text={flaw.takeaway}/></p>
      </div>
    )}
  </article>
}

function ModuleQuizzes({mod, completed, onComplete}: {mod: SecurityModule, completed: boolean, onComplete: () => void}) {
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

const trackSlugs = new Set<SecurityTrackId>(['crypto', 'auth-browser', 'backend-defense'])

export default function Security({topicId}: {topicId?: string}) {
  const {dark, setDark} = useProgress()
  const [done, setDone] = useBrowserValue<string[]>(loadDone, [])
  const initialFilter: 'all' | SecurityTrackId = topicId && trackSlugs.has(topicId as SecurityTrackId)
    ? (topicId as SecurityTrackId)
    : 'all'
  const [trackFilter, setTrackFilter] = useState<'all' | SecurityTrackId>(initialFilter)
  const mod = topicId && !trackSlugs.has(topicId as SecurityTrackId) ? findSecurityModule(topicId) : undefined

  useEffect(() => {
    if (topicId && trackSlugs.has(topicId as SecurityTrackId)) setTrackFilter(topicId as SecurityTrackId)
    else if (!topicId) setTrackFilter('all')
  }, [topicId])

  function toggleDone(id: string, forceAdd = false) {
    const exists = done.includes(id)
    if (forceAdd && exists) return
    const next = exists ? done.filter(x => x !== id) : [...done, id]
    if (!exists) track('lesson_completed', {course: 'security', lesson: id})
    setDone(next)
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  const idx = mod ? securityModules.findIndex(m => m.id === mod.id) : -1
  const prev = idx > 0 ? securityModules[idx - 1] : undefined
  const next = idx >= 0 && idx < securityModules.length - 1 ? securityModules[idx + 1] : undefined

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/security">Security &amp; Crypto</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <a href="/progress" className="arch-progress-chip" title="Open Unified Progress Hub">{done.length} / {securityModules.length}<span className="arch-chip-label"> done</span></a>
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
              <span className="arch-eyebrow"><ShieldCheck size={15}/>{securityModules.length} deep modules · 9 attack-vs-defense labs</span>
              <h1>Learn <span>Security</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
                <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
                <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
              </svg></span></h1>
              <p>Ship software that survives the real internet: master Argon2id, AES-256-GCM, TLS 1.3, OAuth 2.1 + PKCE, Passkeys, XSS/CSRF/CSP, SQLi, SSRF, IDOR/BOLA, and keyless OIDC secrets.</p>
              <div className="actions">
                <a className="button primary" href={`/security/${securityModules.find(m => !done.includes(m.id))?.id ?? securityModules[0].id}`}>
                  {done.length > 0 ? 'Continue guide' : 'Start Module 01'} <ArrowRight size={20}/>
                </a>
                <a className="button outline" href="/dsa">Visual DSA</a>
              </div>
            </div>
            <SecurityHeroArt/>
          </div>
        </section>

        <section className="wrap arch-cheatsheet">
          <div className="arch-cheat-head">
            <h2>The 4 security numbers every engineer should know</h2>
            <p>Security isn’t obscure math—it’s knowing where default choices collapse and applying structural defenses once.</p>
          </div>
          <div className="arch-numbers-grid">
            <div><strong>50B → 60/s</strong><span>SHA-256 vs Argon2id</span><small>Memory-hard KDFs neutralize GPU cracking rigs by 8 orders of magnitude.</small></div>
            <div><strong>1-RTT</strong><span>TLS 1.3 + PFS</span><small>Faster handshakes with mandatory ephemeral forward secrecy.</small></div>
            <div><strong>&lt;10 sec</strong><span>Public secret scrape</span><small>Bots harvest leaked Git keys in seconds—rotate immediately, never just force-push.</small></div>
            <div><strong>#1 API bug</strong><span>IDOR / BOLA</span><small>Scope every DB query by authenticated tenant (`AND org_id = $auth`).</small></div>
          </div>
          <div style={{marginTop: 22}}><SecuritySummaryBanner/></div>
        </section>

        <section className="wrap arch-curriculum">
          <div className="arch-track-tabs" role="group" aria-label="Filter Web Security tracks">
            {([
              {id: 'all', label: `All ${securityModules.length} modules`},
              {id: 'crypto', label: 'Crypto & TLS (3)'},
              {id: 'auth-browser', label: 'Auth & Browsers (3)'},
              {id: 'backend-defense', label: 'Backend & Cloud (3)'},
            ] as const).map(tab => (
              <button key={tab.id} className="arch-tab-btn" aria-pressed={trackFilter === tab.id} onClick={() => setTrackFilter(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          {securityTracks.filter(t => trackFilter === 'all' || t.id === trackFilter).map(group => {
            const list = securityModules.filter(m => m.track === group.id)
            return <div key={group.id} className="arch-tier-block">
              <div className="arch-tier-head">
                <span className="arch-tier-pill">{group.pill}</span>
                <p>{group.note}</p>
              </div>
              <div className="arch-topic-grid">
                {list.map(item => {
                  const finished = done.includes(item.id)
                  return <a key={item.id} href={`/security/${item.id}`} style={{'--wash': item.paper} as CSSProperties} className={`arch-topic-card ${finished ? 'done' : ''}`}>
                    <div className="arch-topic-top">
                      <span className="arch-step-num">{finished ? <Check size={16}/> : item.step}</span>
                      <span className="arch-read-time"><Clock size={14}/>{item.readTime}</span>
                    </div>
                    <div className="arch-topic-main">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <SecurityModuleArt id={item.id}/>
                    </div>
                    <div className="arch-topic-foot">
                      <span>Interactive lab · Real code · Breach study · Bug hunt</span>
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
          <a className="back" href="/security"><ArrowLeft size={17}/>All {securityModules.length} Security &amp; Crypto modules</a>
          <span className="arch-read-time"><Clock size={14}/>{mod.readTime} study · Module {mod.step} of {String(securityModules.length).padStart(2, '0')}</span>
        </div>

        <div className="arch-lesson-banner" style={{'--wash': mod.paper} as CSSProperties}>
          <div className="arch-lesson-head">
            <span className="arch-tier-pill">{mod.trackLabel} · Module {mod.step}</span>
            <h1>{mod.title}</h1>
            <p className="arch-lead"><RichText text={mod.subtitle}/></p>
          </div>
          <SecurityModuleArt id={mod.id}/>
        </div>

        <aside className="arch-analogy">
          <div className="arch-analogy-title"><Lightbulb size={20}/><strong>{mod.analogyTitle}</strong></div>
          <p><RichText text={mod.analogy}/></p>
        </aside>

        <section className="arch-section">
          <h2><Layers size={21}/>Interactive attack-vs-defense lab</h2>
          <SecurityLab id={mod.id}/>
        </section>

        <section className="arch-section">
          <h2><BookOpen size={21}/>Core security building blocks</h2>
          <p><RichText text={mod.summary}/></p>
          <div className="arch-concept-grid">
            {mod.concepts.map(c => (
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
          <h2><Code2 size={21}/>Hardened production code ({mod.examples.length})</h2>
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
          <h2>Real-world incident &amp; defense case study</h2>
          <article className="study-case-card">
            <div className="study-case-kicker"><Sparkles size={16}/>Threat Model &amp; Remediation Walkthrough</div>
            <h3>{mod.caseStudy.title}</h3>
            <p className="study-case-scenario"><RichText text={mod.caseStudy.context}/></p>
            <div className="study-numbers-row">
              {mod.caseStudy.numbers.map(n => <span key={n}>{n}</span>)}
            </div>
            <p className="study-root-cause"><strong>Root Vulnerability:</strong> <RichText text={mod.caseStudy.bottleneck}/></p>
            <ol className="study-fix-steps">
              {mod.caseStudy.architectureFix.map((s, si) => <li key={si}><RichText text={s}/></li>)}
            </ol>
            <div className="study-metric good"><span>Result</span><strong>{mod.caseStudy.outcome}</strong></div>
          </article>
        </section>

        <section className="arch-section">
          <h2>Spot the vulnerability</h2>
          <FlawChallenge flaw={mod.flawChallenge}/>
        </section>

        <section className="arch-section">
          <h2>Production hardening checklist</h2>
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
          <h2><Scale size={21}/>Trade-offs: choosing the right defense</h2>
          <div className="arch-table-wrap">
            <table className="arch-table">
              <thead>
                <tr><th>Defense / Primitive</th><th>Best for</th><th>Watch out for</th></tr>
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
          <h2><AlertTriangle size={20}/>Common mistakes attackers love</h2>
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
            {prev && <a className="button outline" href={`/security/${prev.id}`}><ArrowLeft size={17}/>{prev.shortTitle}</a>}
            {next
              ? <a className="button primary" href={`/security/${next.id}`}>Next: {next.shortTitle} <ArrowRight size={17}/></a>
              : <a className="button primary" href="/security">Back to overview <ArrowRight size={17}/></a>}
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
