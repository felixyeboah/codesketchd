import {FieldNotes} from '../architecture/FieldNotes'
import {Tradeoffs} from '../architecture/Tradeoffs'
import {Playbook} from '../architecture/Playbook'
import {ConceptNotes} from '../architecture/ConceptNotes'
import {useEffect, useState, type CSSProperties} from 'react'
import {AlertTriangle, ArrowLeft, ArrowRight, Bug, Check, CheckCircle2, Clock, Code2, Eye, Layers, Lightbulb, Moon, ShieldCheck, Sparkles, Sun, Fingerprint, Lock, KeyRound} from 'lucide-react'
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

        <FieldNotes title="Four security decisions in a web app" notes={[
          {
            icon: Fingerprint, label: "Passwords",
            question: "Why slow down a password check?",
            answer: "A password hash should take work to compute. Argon2id also needs memory, which makes testing large numbers of guesses more expensive.",
            example: "A login checks one password. Someone guessing a million passwords has to pay that cost a million times.",
            href: "/security/hashing-passwords-hmac",
          },
          {
            icon: Lock, label: "HTTPS",
            question: "What happens before the first page loads?",
            answer: "With HTTPS, the browser checks the server’s certificate and establishes encryption keys before exchanging private data.",
            example: "A fresh TLS 1.3 handshake typically takes one round trip after the connection is established.",
            href: "/security/https-tls-certificates",
          },
          {
            icon: KeyRound, label: "Leaked keys",
            question: "Is deleting a leaked key enough?",
            answer: "Someone may already have copied the key. Revoke it, replace it wherever it was used and check the logs for unexpected activity.",
            example: "Removing the key from a commit changes the repository. Revoking the key stops it from working.",
            href: "/security/secrets-supply-chain-headers",
          },
          {
            icon: ShieldCheck, label: "Access checks",
            question: "Who can open this invoice?",
            answer: "Signing in proves who you are. The server still needs to check whether you can read each invoice you request.",
            example: "If Sam changes the invoice number in a link, the server must check access to the new invoice too.",
            href: "/security/authz-idor-rate-limits",
          },
        ]}>
          <SecuritySummaryBanner/>
        </FieldNotes>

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

        <ConceptNotes key={mod.id} items={mod.concepts} summary={mod.summary}/>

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

        <Playbook key={mod.id} title="Production hardening checklist" steps={mod.steps}/>

        <Tradeoffs options={mod.tradeoffs} title="Which defense fits?"/>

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
