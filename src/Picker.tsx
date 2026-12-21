import {Graph} from './git/Graph'
import type {scenes as engineering} from './art/EngineeringScenes'
import {useEffect, useState} from 'react'
import {ArrowLeft, ArrowRight, BookOpen, BookmarkCheck, ChartNoAxesColumn, Check, Compass, Layers, Moon, RotateCcw, Sparkles, Sun, X} from 'lucide-react'
import {LanguagePortrait} from './LanguagePortrait'
import {dbTopics} from './databases/topics'
import {factoryTracks} from './factories/catalog'
import {aiTracks} from './ai/catalog'
import {dsaTracks} from './dsa/catalog'
import {securityTracks} from './security/catalog'
import {cloudTracks} from './cloud/catalog'
import {PRACTICE_BANK} from './practice/bank'
import {SearchTrigger} from './CommandPalette'
import './architecture/architecture.css'
import {languages} from './languages'
import {hrefFor, type Language} from './course'
import {useProgress} from './progress'
import {track} from './analytics'
import {SoundButton} from './SoundButton'
import {Sparks, celebrate} from './Sparks'
import {courseMeta, courseTiers, experienceOptions, goalOptions, recommendPlan, type Experience, type Goal, type LevelId} from './roadmap'
import {useBeforePaint} from './browserState'
import './picker.css'
import {Mascot} from './Mascot'

const PLAN_KEY = 'gosketch-plan'

type SavedPlan = {experience: Experience, goal: Goal}

function loadSavedPlan(): SavedPlan | null {
  try {
    const raw = JSON.parse(localStorage.getItem(PLAN_KEY) || 'null')
    if (raw && experienceOptions.some(e => e.id === raw.experience) && goalOptions.some(g => g.id === raw.goal)) {
      return raw
    }
  } catch { /* Private browser storage fallback */ }
  return null
}

function CardSketch({kind}: {kind: keyof typeof engineering}) {
  return <span className="sketch-layers" data-scene={kind}>
    <img src={`/sketches/${kind}.webp`} loading="lazy" decoding="async" alt=""/>
    <img className="moving-part" src={`/sketches/${kind}-motion.webp`} loading="lazy" decoding="async" alt=""/>
  </span>
}

function Choice({language, wide = false}: {language: Language, wide?: boolean}) {
  const {name, chapters, lessons} = languages[language]
  const meta = courseMeta[language]
  const {tracks} = useProgress()
  const count = tracks[language].completed.length
  const pct = Math.floor(count / lessons.length * 100)
  return <a data-sound={language} className={`choice ${language}${wide ? ' wide' : ''}`} href={hrefFor(language)} aria-label={'Learn ' + name}>
    <div className="scene"><LanguagePortrait language={language}/></div>
    <div className="choice-info">
      <div className="choice-top">
        <h2>{name}</h2>
        <div className="counts"><BookOpen/>{chapters.length} chapters<span className="count-dot">·</span><Layers/>{lessons.length} lessons</div>
      </div>
      <p>{meta.description}</p>
      <ul className="choice-tags" aria-label={name + ' topics'}>
        {meta.highlights.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="learn-link">{count > 0 ? `Continue ${name}` : `Learn ${name}`}<ArrowRight size={21}/></div>
      <span className={'score' + (count > 0 ? ' progress-badge' : '')}>{count > 0 ? `${pct}% complete` : meta.badge}</span>
    </div>
  </a>
}

export default function Picker() {
  const {dark, setDark, tracks} = useProgress()
  const [filter, setFilter] = useState<'all' | LevelId>('all')
  const [savedPlan, setSavedPlan] = useState<SavedPlan | null>(null)
  const [experience, setExperience] = useState<Experience>('new')
  const [goal, setGoal] = useState<Goal>('unsure')
  const [plannerOpen, setPlannerOpen] = useState(false)
  const [plannerStep, setPlannerStep] = useState<1 | 2 | 3>(1)
  useBeforePaint(() => {
    const saved = loadSavedPlan()
    if (!saved) return
    setSavedPlan(saved)
    setExperience(saved.experience)
    setGoal(saved.goal)
  }, [])

  useEffect(() => {
    if (!plannerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlannerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [plannerOpen])

  const plan = recommendPlan(experience, goal)
  const activePlan = savedPlan ? recommendPlan(savedPlan.experience, savedPlan.goal) : null
  const isSavedCurrent = savedPlan?.experience === experience && savedPlan?.goal === goal

  // Determine the next incomplete step for the active saved plan banner
  const nextSavedStep = activePlan?.steps.find(s => tracks[s.language].completed.length < languages[s.language].lessons.length) ?? activePlan?.steps[0]
  const nextSavedIndex = activePlan && nextSavedStep ? activePlan.steps.indexOf(nextSavedStep) + 1 : 1

  function savePlan(e: React.MouseEvent<HTMLButtonElement>) {
    celebrate(e)
    const next = {experience, goal}
    track('learning_plan_saved', next)
    setSavedPlan(next)
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(next)) } catch { /* Session only */ }
  }

  function clearPlan() {
    setSavedPlan(null)
    try { localStorage.removeItem(PLAN_KEY) } catch { /* Session only */ }
  }

  function openPlanner(step?: 1 | 2 | 3) {
    setPlannerStep(step ?? (savedPlan ? 3 : 1))
    setPlannerOpen(true)
  }

  const visibleTiers = filter === 'all' ? courseTiers : courseTiers.filter(t => t.id === filter)

  return <>
    <header><div className="wrap bar picker-bar">
      <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
      <div className="tools">
        <SearchTrigger/>
        <a className="progress-link" href="/progress" aria-label="My progress" title="Unified Progress Hub"><ChartNoAxesColumn/><span className="progress-text">My progress</span></a>
        <SoundButton/>
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>{dark ? <Sun/> : <Moon/>}</button>
      </div>
    </div></header>

    <main className="picker dotted">
      <div className="pick-heading">
        <h1>Pick your <span>language<svg viewBox="0 0 315 24" aria-hidden="true"><path d="M4 14Q135-10 308 9Q317 11 307 17Q125 5 7 23Q-2 22 4 14M70 20Q144 7 266 19L282 23Q140 14 70 23Z"/></svg></span></h1>
        <p>Start at <strong>Beginner</strong> with HTML &amp; CSS, JavaScript or Python, work up to <strong>Advanced</strong> — or create a personalized learning journey.</p>
        {[false, true].map(right => <svg key={String(right)} className={'swoop' + (right ? ' flip' : '')} viewBox="0 0 110 78" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M103 10Q70 0 56 20C38 47 84 44 67 23Q44 0 13 67m-6-19 5 22 21-9"/>
        </svg>)}
      </div>

      {/* Quick guidance / active saved plan strip */}
      <div className="picker-toolbar">
        {activePlan && nextSavedStep ? (
          <div className="saved-banner">
            <Mascot src={languages[nextSavedStep.language].mascot}/>
            <div>
              <span className="banner-eyebrow"><Sparkles size={14}/>Your saved learning plan · Step {nextSavedIndex} of {activePlan.steps.length}</span>
              <strong>{languages[nextSavedStep.language].name} · {tracks[nextSavedStep.language].resume.title}</strong>
            </div>
            <div className="banner-actions">
              <a className="button primary" href={hrefFor(nextSavedStep.language, 'lesson/' + tracks[nextSavedStep.language].resume.id)}>
                {tracks[nextSavedStep.language].completed.length > 0 ? 'Continue step' : 'Start Step ' + nextSavedIndex} <ArrowRight size={17}/>
              </a>
              <button className="banner-edit" onClick={() => openPlanner(3)}>Edit journey</button>
            </div>
          </div>
        ) : (
          <div className="start-nudge">
            <span>Not sure what to pick?</span>
            <button onClick={() => openPlanner(1)}><Compass size={18}/>Create a learning journey</button>
          </div>
        )}

        <div className="level-filters" role="group" aria-label="Filter courses by level">
          {([
            {id: 'all', label: 'All levels'},
            {id: 'beginner', label: 'Beginner'},
            {id: 'intermediate', label: 'Intermediate'},
            {id: 'advanced', label: 'Advanced'},
          ] as const).map(tab => (
            <button key={tab.id} className={'filter-pill ' + tab.id} aria-pressed={filter === tab.id} onClick={() => setFilter(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Beginner -> Intermediate -> Advanced sections */}
      <div className="level-sections">
        {visibleTiers.map(tier => (
          <section key={tier.id} className={'level-section ' + tier.id} aria-labelledby={'tier-' + tier.id}>
            <div className="tier-head">
              <span className={'tier-badge ' + tier.id}><b>{tier.step}</b>{tier.label}</span>
              <div>
                <h2 id={'tier-' + tier.id}>{tier.headline}</h2>
                <p>{tier.note}</p>
              </div>
            </div>
            <div className={tier.languages.length === 1 ? 'language-single' : tier.languages.length === 3 ? 'language-trio' : 'language-pair'}>
              {tier.languages.map(lang => <Choice key={lang} language={lang} wide={tier.languages.length === 1}/>)}
            </div>
          </section>
        ))}

        {/* 04 · Systems Architecture & System Design (Core + Backend + Frontend) */}
        <section className="level-section architecture" aria-labelledby="tier-architecture">
          <div className="tier-head">
            <span className="tier-badge arch-badge"><b>04</b>Architecture</span>
            <div>
              <h2 id="tier-architecture">Systems Architecture &amp; System Design</h2>
              <p>Learn how real apps scale end to end — core infrastructure, backend system design, and frontend system design explained in plain English.</p>
            </div>
          </div>
          <div className="language-trio">
            <a className="choice arch-core" href="/architecture" aria-label="Learn Systems Architecture">
              <div className="scene"><CardSketch kind="core"/></div>
              <div className="choice-info">
                <div className="choice-top">
                  <h2>Systems Architecture</h2>
                  <div className="counts"><BookOpen/>8 modules<span className="count-dot">·</span><Layers/>Interactive labs</div>
                </div>
                <p>Follow a request across DNS, CDNs, load balancers, caches, queues, microservices, and circuit breakers.</p>
                <ul className="choice-tags" aria-label="Systems Architecture topics">
                  <li>Load Balancers</li><li>Caching &amp; Queues</li><li>Circuit Breakers</li>
                </ul>
                <div className="learn-link">Explore Architecture<ArrowRight size={21}/></div>
                <span className="score">Core infra</span>
              </div>
            </a>

            <a className="choice arch-backend" href="/architecture/backend" aria-label="Learn Backend System Design">
              <div className="scene"><CardSketch kind="backend"/></div>
              <div className="choice-info">
                <div className="choice-top">
                  <h2>Backend Design</h2>
                  <div className="counts"><BookOpen/>4 modules<span className="count-dot">·</span><Layers/>Case studies &amp; labs</div>
                </div>
                <p>Design APIs, JWT/Redis auth, token-bucket rate limiters, idempotent payments, outbox events, and social feeds.</p>
                <ul className="choice-tags" aria-label="Backend System Design topics">
                  <li>Auth &amp; Rate Limits</li><li>Idempotency</li><li>Feeds &amp; Search</li>
                </ul>
                <div className="learn-link">Explore Backend<ArrowRight size={21}/></div>
                <span className="score">Backend</span>
              </div>
            </a>

            <a className="choice arch-frontend" href="/architecture/frontend" aria-label="Learn Frontend System Design">
              <div className="scene"><CardSketch kind="frontend"/></div>
              <div className="choice-info">
                <div className="choice-top">
                  <h2>Frontend Design</h2>
                  <div className="counts"><BookOpen/>4 modules<span className="count-dot">·</span><Layers/>Case studies &amp; labs</div>
                </div>
                <p>Master browser rendering, CSR vs SSR vs SSG, Core Web Vitals, optimistic UI, 100K-row virtualization, and offline sync.</p>
                <ul className="choice-tags" aria-label="Frontend System Design topics">
                  <li>SSR &amp; Web Vitals</li><li>Optimistic UI</li><li>Virtualization</li>
                </ul>
                <div className="learn-link">Explore Frontend<ArrowRight size={21}/></div>
                <span className="score">Frontend</span>
              </div>
            </a>
          </div>
        </section>

        {/* 05 · Databases (Relational & Non-Relational: SQL, PostgreSQL, SQLite, MongoDB) */}
        <section className="level-section databases" aria-labelledby="tier-databases">
          <div className="tier-head">
            <span className="tier-badge db-badge"><b>05</b>Databases</span>
            <div>
              <h2 id="tier-databases">Databases — Relational &amp; Non-Relational</h2>
              <p>Understand tables vs documents in depth: <a className="tier-inline-link" href="/databases">compare Relational vs Non-Relational</a>, or dive straight into SQL, PostgreSQL, SQLite, or MongoDB.</p>
            </div>
          </div>
          <div className="language-pair db-grid">
            {dbTopics.map(db => (
              <a key={db.id} className={`choice db-card db-${db.id}`} href={`/databases/${db.id}`} aria-label={'Learn ' + db.name}>
                <div className="scene"><CardSketch kind={db.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{db.name}</h2>
                    <div className="counts"><BookOpen/>6 lessons<span className="count-dot">·</span><Layers/>{db.categoryLabel}</div>
                  </div>
                  <p>{db.description}</p>
                  <ul className="choice-tags" aria-label={db.name + ' topics'}>
                    {db.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Learn {db.name}<ArrowRight size={21}/></div>
                  <span className="score">{db.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 06 · Software Factories (Platform CI/CD -> AI Agent Floor -> Verification & Governance) */}
        <section className="level-section factories" aria-labelledby="tier-factories">
          <div className="tier-head">
            <span className="tier-badge factory-badge"><b>06</b>Factories</span>
            <div>
              <h2 id="tier-factories">Software Factories — CI/CD &amp; AI Agent Pipelines</h2>
              <p>Go beyond single-prompt coding: <a className="tier-inline-link" href="/factories">explore all 9 Software Factory modules</a> covering Golden Paths, Digital Twin sandboxes, Light vs. Dark factories, and holdout verification.</p>
            </div>
          </div>
          <div className="language-trio">
            {factoryTracks.map(tr => (
              <a key={tr.id} className={`choice factory-${tr.id}`} href={`/factories/${tr.id}`} aria-label={'Learn ' + tr.title}>
                <div className="scene"><CardSketch kind={tr.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{tr.title}</h2>
                    <div className="counts"><BookOpen/>3 modules<span className="count-dot">·</span><Layers/>Labs &amp; case studies</div>
                  </div>
                  <p>{tr.description}</p>
                  <ul className="choice-tags" aria-label={tr.title + ' topics'}>
                    {tr.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Explore {tr.title}<ArrowRight size={21}/></div>
                  <span className="score">{tr.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 07 · AI Engineering & LLM Systems */}
        <section className="level-section ai-engineering" aria-labelledby="tier-ai">
          <div className="tier-head">
            <span className="tier-badge ai-badge"><b>07</b>AI Systems</span>
            <div>
              <h2 id="tier-ai">AI Engineering &amp; LLM Systems</h2>
              <p>Move beyond weekend prompts: <a className="tier-inline-link" href="/ai-engineering">explore all 9 AI Engineering modules</a> covering tokens &amp; KV caches, structured schemas, hybrid RAG, MCP tools, bounded agents, and CI evals.</p>
            </div>
          </div>
          <div className="language-trio">
            {aiTracks.map(tr => (
              <a key={tr.id} className={`choice ai-${tr.id}`} href={`/ai-engineering/${tr.id}`} aria-label={'Learn ' + tr.title}>
                <div className="scene"><CardSketch kind={tr.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{tr.title}</h2>
                    <div className="counts"><BookOpen/>3 modules<span className="count-dot">·</span><Layers/>Labs &amp; case studies</div>
                  </div>
                  <p>{tr.description}</p>
                  <ul className="choice-tags" aria-label={tr.title + ' topics'}>
                    {tr.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Explore {tr.title}<ArrowRight size={21}/></div>
                  <span className="score">{tr.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 08 · Data Structures & Algorithms, Visually */}
        <section className="level-section dsa" aria-labelledby="tier-dsa">
          <div className="tier-head">
            <span className="tier-badge dsa-badge"><b>08</b>Visual DSA</span>
            <div>
              <h2 id="tier-dsa">Data Structures &amp; Algorithms, Visually</h2>
              <p>Step through algorithms instead of memorizing tricks: <a className="tier-inline-link" href="/dsa">explore all 9 Visual DSA modules</a> with interactive steppers and live 5-language code (Python, TS, Go, Rust, C++).</p>
            </div>
          </div>
          <div className="language-trio">
            {dsaTracks.map(tr => (
              <a key={tr.id} className={`choice dsa-${tr.id}`} href={`/dsa/${tr.id}`} aria-label={'Learn ' + tr.title}>
                <div className="scene"><CardSketch kind={tr.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{tr.title}</h2>
                    <div className="counts"><BookOpen/>3 modules<span className="count-dot">·</span><Layers/>Steppers &amp; 5 langs</div>
                  </div>
                  <p>{tr.description}</p>
                  <ul className="choice-tags" aria-label={tr.title + ' topics'}>
                    {tr.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Explore {tr.title}<ArrowRight size={21}/></div>
                  <span className="score">{tr.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 09 · Web Security & Cryptography, Visually */}
        <section className="level-section security" aria-labelledby="tier-security">
          <div className="tier-head">
            <span className="tier-badge security-badge"><b>09</b>Security</span>
            <div>
              <h2 id="tier-security">Web Security &amp; Cryptography, Visually</h2>
              <p>Ship code that survives the real internet: <a className="tier-inline-link" href="/security">explore all 9 Security &amp; Crypto modules</a> with interactive attack-vs-defense labs covering TLS 1.3, Passkeys, CSP, SQLi, SSRF, and IDOR.</p>
            </div>
          </div>
          <div className="language-trio">
            {securityTracks.map(tr => (
              <a key={tr.id} className={`choice security-${tr.id}`} href={`/security/${tr.id}`} aria-label={'Learn ' + tr.title}>
                <div className="scene"><CardSketch kind={tr.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{tr.title}</h2>
                    <div className="counts"><BookOpen/>3 modules<span className="count-dot">·</span><Layers/>Attack &amp; defense labs</div>
                  </div>
                  <p>{tr.description}</p>
                  <ul className="choice-tags" aria-label={tr.title + ' topics'}>
                    {tr.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Explore {tr.title}<ArrowRight size={21}/></div>
                  <span className="score">{tr.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 10 · Cloud, Containers & Networking, Visually */}
        <section className="level-section cloud" aria-labelledby="tier-cloud">
          <div className="tier-head">
            <span className="tier-badge cloud-badge"><b>10</b>Cloud &amp; K8s</span>
            <div>
              <h2 id="tier-cloud">Cloud, Containers &amp; Networking, Visually</h2>
              <p>Own the infrastructure underneath your apps: <a className="tier-inline-link" href="/cloud">explore all 9 Cloud &amp; Networking modules</a> covering TCP/DNS/HTTP3, Docker layers, Kubernetes zero-downtime deploys, Terraform IaC, and OpenTelemetry SLOs.</p>
            </div>
          </div>
          <div className="language-trio">
            {cloudTracks.map(tr => (
              <a key={tr.id} className={`choice cloud-${tr.id}`} href={`/cloud/${tr.id}`} aria-label={'Learn ' + tr.title}>
                <div className="scene"><CardSketch kind={tr.id}/></div>
                <div className="choice-info">
                  <div className="choice-top">
                    <h2>{tr.title}</h2>
                    <div className="counts"><BookOpen/>3 modules<span className="count-dot">·</span><Layers/>Interactive infra labs</div>
                  </div>
                  <p>{tr.description}</p>
                  <ul className="choice-tags" aria-label={tr.title + ' topics'}>
                    {tr.highlights.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="learn-link">Explore {tr.title}<ArrowRight size={21}/></div>
                  <span className="score">{tr.badge}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 11 · Mock Interview & Drill Arena */}
        <section className="level-section practice" aria-labelledby="tier-practice">
          <div className="tier-head">
            <span className="tier-badge practice-badge"><b>11</b>Practice</span>
            <div>
              <h2 id="tier-practice">Mock Interview &amp; Drill Arena</h2>
              <p>Test your instincts across all 7 engineering pillars with Quick-10 sprints, timed 15-minute mock screens, real production outage scenarios, and automatic weak-spot review.</p>
            </div>
          </div>
          <div className="language-single">
            <a className="choice wide practice-arena" href="/practice" aria-label="Open Mock Interview and Drill Arena">
              <div className="scene"><CardSketch kind="practice"/></div>
              <div className="choice-info">
                <div className="choice-top">
                  <h2>Practice Arena</h2>
                  <div className="counts"><BookOpen/>{PRACTICE_BANK.length} questions<span className="count-dot">·</span><Layers/>7 engineering pillars</div>
                </div>
                <p>Drill Systems Architecture, Databases, Factories, AI Engineering, Visual DSA, Web Security, and Cloud &amp; K8s — with instant explanations linking straight back to every guide.</p>
                <ul className="choice-tags" aria-label="Practice Arena modes">
                  <li>Quick 10 Sprint</li><li>Timed 15-min Mock</li><li>Production Scenarios</li><li>Weak-Spot Review</li>
                </ul>
                <div className="learn-link">Launch Practice Arena<ArrowRight size={21}/></div>
                <span className="score">Interview prep</span>
              </div>
            </a>
          </div>
        </section>
        <section className="level-section" aria-labelledby="tier-git">
          <div className="tier-head">
            <span className="tier-badge practice-badge"><b>12</b>Git</span>
            <div><h2 id="tier-git">Git &amp; GitHub</h2><p>From your first commit to a team release.</p></div>
          </div>
          <div className="language-single">
            <a className="choice wide practice-arena" href="/git">
              <div className="scene"><Graph/></div>
              <div className="choice-info">
                <div className="choice-top"><h2>Version control</h2><div className="counts"><BookOpen/>20 lessons</div></div>
                <p>Follow two branches, resolve a conflict and take a café menu through review and deployment.</p>
                <ul className="choice-tags"><li>Git CLI</li><li>Pull requests</li><li>Actions</li><li>Copilot</li></ul>
                <div className="learn-link">Explore Git &amp; GitHub<ArrowRight size={21}/></div>
              </div>
            </a>
          </div>
        </section>
      </div>

      {/* Quiet opt-in invitation — opens the guided Learning Journey modal only when requested */}
      <section className="planner-invite" aria-label="Create a personalized learning journey">
        <div className="planner-invite-copy">
          <span className="planner-invite-icon" aria-hidden="true"><Compass size={22}/></span>
          <div>
            <h2>{savedPlan ? 'Your saved learning journey is ready' : 'Not sure where to start?'}</h2>
            <p>{savedPlan ? `${activePlan?.title} · ${activePlan?.steps.length} guided steps saved in this browser.` : 'Answer 2 quick questions to build a calm, step-by-step learning journey.'}</p>
          </div>
        </div>
        <button type="button" className="button primary" onClick={() => openPlanner(savedPlan ? 3 : 1)}>
          {savedPlan ? 'View learning journey' : 'Create a learning journey'} <ArrowRight size={17}/>
        </button>
      </section>

      {/* On-demand Learning Journey Modal (3 calm, spacious steps) */}
      {plannerOpen && (
        <div
          className="planner-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="planner-heading"
          onClick={e => { if (e.target === e.currentTarget) setPlannerOpen(false) }}
        >
          <div className="planner-modal">
            <div className="planner-modal-top">
              <div className="planner-steps-dots" aria-label={`Step ${plannerStep} of 3`}>
                {[1, 2, 3].map(n => (
                  <span key={n} className={'planner-dot' + (plannerStep === n ? ' active' : plannerStep > n ? ' done' : '')}/>
                ))}
                <small>Step {plannerStep} of 3</small>
              </div>
              <button
                type="button"
                className="planner-close"
                aria-label="Close learning journey builder"
                onClick={() => setPlannerOpen(false)}
              >
                <X size={19}/>
              </button>
            </div>

            {plannerStep === 1 && (
              <div className="planner-pane">
                <div className="planner-head">
                  <span className="planner-kicker"><Compass size={15}/>Learning journey</span>
                  <h2 id="planner-heading">Where are you starting from?</h2>
                  <p>Pick the option that sounds closest to you right now.</p>
                </div>
                <div className="planner-stack" role="group" aria-label="Your current experience">
                  {experienceOptions.map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      className="journey-option"
                      aria-pressed={experience === opt.id}
                      onClick={() => { setExperience(opt.id); setPlannerStep(2) }}
                    >
                      <div>
                        <strong>{opt.label}</strong>
                        <small>{opt.hint}</small>
                      </div>
                      <ArrowRight size={18} className="journey-arrow"/>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {plannerStep === 2 && (
              <div className="planner-pane">
                <div className="planner-head">
                  <span className="planner-kicker"><Compass size={15}/>Learning journey</span>
                  <h2 id="planner-heading">What do you want to build?</h2>
                  <p>We’ll put together the cleanest order of courses for your goal.</p>
                </div>
                <div className="planner-goal-grid" role="group" aria-label="Your learning goal">
                  {goalOptions.filter(o => o.id !== 'unsure').map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      className="journey-option"
                      aria-pressed={goal === opt.id}
                      onClick={() => { setGoal(opt.id); setPlannerStep(3) }}
                    >
                      <div>
                        <strong>{opt.label}</strong>
                        <small>{opt.hint}</small>
                      </div>
                      <ArrowRight size={18} className="journey-arrow"/>
                    </button>
                  ))}
                  {goalOptions.filter(o => o.id === 'unsure').map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      className="journey-option full"
                      aria-pressed={goal === opt.id}
                      onClick={() => { setGoal(opt.id); setPlannerStep(3) }}
                    >
                      <div>
                        <strong>{opt.label}</strong>
                        <small>{opt.hint}</small>
                      </div>
                      <ArrowRight size={18} className="journey-arrow"/>
                    </button>
                  ))}
                </div>
                <div className="planner-foot">
                  <button type="button" className="planner-back" onClick={() => setPlannerStep(1)}>
                    <ArrowLeft size={15}/> Back
                  </button>
                </div>
              </div>
            )}

            {plannerStep === 3 && (
              <div className="planner-pane">
                <div className="planner-head">
                  <span className="planner-kicker"><Sparkles size={15}/>Your recommended journey</span>
                  <h2 id="planner-heading">{plan.title}</h2>
                  <p>{plan.summary}</p>
                </div>

                <ol className="journey-steps">
                  {plan.steps.map((step, idx) => {
                    const course = languages[step.language]
                    const meta = courseMeta[step.language]
                    const {completed, resume} = tracks[step.language]
                    const total = course.lessons.length
                    const doneAll = completed.length === total
                    const firstIncomplete = plan.steps.findIndex(s => tracks[s.language].completed.length < languages[s.language].lessons.length)
                    const isCurrent = idx === (firstIncomplete < 0 ? 0 : firstIncomplete)

                    return <li key={step.language} className={'journey-step' + (isCurrent ? ' current' : '') + (doneAll ? ' finished' : '')}>
                      <span className="step-num" aria-hidden="true">{doneAll ? <Check size={16}/> : idx + 1}</span>
                      <Mascot src={course.mascot}/>
                      <div className="journey-step-copy">
                        <div className="journey-step-head">
                          <h4>{course.name}</h4>
                          <span className={'tier-pill ' + meta.level}>{meta.levelLabel}</span>
                        </div>
                        <p>{step.why}</p>
                      </div>
                      <div className="journey-step-action">
                        <small>{completed.length}/{total} lessons</small>
                        <a
                          className={'step-cta ' + (isCurrent ? 'primary' : 'secondary')}
                          href={hrefFor(step.language, 'lesson/' + resume.id)}
                          onClick={() => setPlannerOpen(false)}
                        >
                          {doneAll ? 'Review' : completed.length > 0 ? 'Continue' : 'Start'} <ArrowRight size={15}/>
                        </a>
                      </div>
                    </li>
                  })}
                </ol>

                <div className="planner-foot">
                  <button type="button" className="planner-back" onClick={() => setPlannerStep(1)}>
                    <ArrowLeft size={15}/> Change answers
                  </button>
                  <div className="roadmap-save">
                    {isSavedCurrent ? (
                      <>
                        <span className="saved-pill"><BookmarkCheck size={16}/>Saved journey</span>
                        <button type="button" className="clear-plan" onClick={() => { clearPlan(); setPlannerStep(1) }}>
                          <RotateCcw size={14}/>Reset
                        </button>
                      </>
                    ) : (
                      <button type="button" data-sound="win" className="button primary save-plan-btn" onClick={savePlan}>
                        <Sparks><Sparkles size={16}/></Sparks>Save journey
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  </>
}
