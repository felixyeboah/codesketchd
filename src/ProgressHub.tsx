import {gitLessons} from './git/catalog'
import {useEffect, useMemo, useRef, useState, type ChangeEvent, type CSSProperties} from 'react'
import {ArrowRight, Award, Binary, Bookmark, Brain, Check, Cloud, GitBranch, Copy, Database, Download, Factory, Layers, Moon, Share2, ShieldCheck, Sparkles, Sun, Target, Upload} from 'lucide-react'
import {hrefFor, type Language} from './course'
import {languages} from './languages'
import {courseMeta, courseTiers} from './roadmap'
import {allArchTopics} from './architecture/catalog'
import {dbLessons, dbTopics} from './databases/topics'
import {factoryModules} from './factories/catalog'
import {aiModules} from './ai/catalog'
import {dsaModules} from './dsa/catalog'
import {securityModules} from './security/catalog'
import {cloudModules} from './cloud/catalog'
import {PRACTICE_BANK, emptyPracticeStore, loadPracticeStore, overallPracticeAccuracy} from './practice/bank'
import type {PracticeStore} from './practice/types'
import {useProgress} from './progress'
import {useBrowserValue} from './browserState'
import {Mascot} from './Mascot'
import {SoundButton} from './SoundButton'
import {SearchTrigger} from './CommandPalette'
import {celebrate} from './Sparks'
import './architecture/architecture.css'
import './switcher.css'
import './progressHub.css'

const ALL_LANGS: Language[] = ['html-css', 'javascript', 'python', 'typescript', 'csharp', 'go', 'rust', 'cpp', 'zig']
const TOTAL_DB = Object.values(dbLessons).reduce((n, list) => n + list.length, 0)

function readStringList(key: string): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  } catch { return [] }
}

interface TrackCounts {
  arch: string[]
  db: string[]
  factory: string[]
  ai: string[]
  dsa: string[]
  sec: string[]
  git: string[]
  cloud: string[]
}

function readTrackCounts(): TrackCounts {
  return {
    arch: readStringList('gosketch-arch-done'),
    db: readStringList('gosketch-db-lessons-done'),
    factory: readStringList('gosketch-factory-done'),
    ai: readStringList('gosketch-ai-done'),
    dsa: readStringList('gosketch-dsa-done'),
    sec: readStringList('gosketch-security-done'),
    git: readStringList('gosketch-git-done'),
    cloud: readStringList('gosketch-cloud-done'),
  }
}

function drawShareCard(
  canvas: HTMLCanvasElement,
  opts: {
    displayName: string
    totalDone: number
    totalItems: number
    pct: number
    langDone: number
    langTotal: number
    archDone: number
    archTotal: number
    dbDone: number
    dbTotal: number
    factoryDone: number
    factoryTotal: number
    aiDone: number
    aiTotal: number
    dsaDone: number
    dsaTotal: number
    secDone: number
    secTotal: number
    gitDone: number
    cloudDone: number
    cloudTotal: number
  }
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = 1200, H = 630
  canvas.width = W
  canvas.height = H

  // Warm sketchbook paper + dot grid
  ctx.fillStyle = '#fffef9'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = '#1925311a'
  for (let x = 22; x < W; x += 26) {
    for (let y = 22; y < H; y += 26) {
      ctx.beginPath()
      ctx.arc(x, y, 1.35, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Outer card frame with hard offset shadow
  ctx.fillStyle = '#182028'
  ctx.beginPath()
  ctx.roundRect(42, 42, W - 76, H - 76, 30)
  ctx.fill()

  ctx.fillStyle = '#ffffff'
  ctx.strokeStyle = '#182028'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.roundRect(34, 34, W - 76, H - 76, 30)
  ctx.fill()
  ctx.stroke()

  // Top yellow highlight pill
  ctx.fillStyle = '#ffd04f'
  ctx.strokeStyle = '#182028'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.roundRect(74, 70, 316, 42, 21)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#182028'
  ctx.font = '800 17px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
  ctx.fillText('CODESKETCH · LEARNING CARD', 96, 97)

  // Title
  const heading = opts.displayName.trim()
    ? `${opts.displayName.trim()}’s Progress`
    : 'My CodeSketch Progress'
  ctx.fillStyle = '#182028'
  ctx.font = '800 54px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
  ctx.fillText(heading.slice(0, 28), 74, 184)

  // Subtitle
  ctx.fillStyle = '#49515a'
  ctx.font = '500 24px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
  ctx.fillText(`${opts.totalDone} of ${opts.totalItems} visual lessons & engineering modules completed`, 74, 226)

  // Big percentage badge on top-right
  ctx.fillStyle = '#dff7ec'
  ctx.strokeStyle = '#182028'
  ctx.lineWidth = 3.2
  ctx.beginPath()
  ctx.roundRect(928, 72, 198, 134, 24)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#0e4727'
  ctx.font = '800 56px "JetBrains Mono Variable", "JetBrains Mono", monospace'
  const pctStr = `${opts.pct}%`
  const pctW = ctx.measureText(pctStr).width
  ctx.fillText(pctStr, 928 + (198 - pctW) / 2, 146)
  ctx.font = '700 16px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
  const subStr = 'OVERALL'
  const subW = ctx.measureText(subStr).width
  ctx.fillText(subStr, 928 + (198 - subW) / 2, 180)

  // Progress bar
  ctx.fillStyle = '#f0f1ea'
  ctx.strokeStyle = '#182028'
  ctx.lineWidth = 2.6
  ctx.beginPath()
  ctx.roundRect(74, 256, 1052, 26, 13)
  ctx.fill()
  ctx.stroke()

  if (opts.pct > 0) {
    ctx.fillStyle = '#02afd2'
    ctx.beginPath()
    ctx.roundRect(76, 258, Math.max(24, Math.round(1048 * opts.pct / 100)), 22, 11)
    ctx.fill()
  }

  // Center four tiles under the first five.
  const pillars = [
    {label: '9 Languages', val: `${opts.langDone}/${opts.langTotal}`, fill: '#fff1c2'},
    {label: 'Architecture', val: `${opts.archDone}/${opts.archTotal}`, fill: '#e2f4ff'},
    {label: 'Databases', val: `${opts.dbDone}/${opts.dbTotal}`, fill: '#dff7eb'},
    {label: 'Factories', val: `${opts.factoryDone}/${opts.factoryTotal}`, fill: '#ffe7db'},
    {label: 'AI Systems', val: `${opts.aiDone}/${opts.aiTotal}`, fill: '#ece4ff'},
    {label: 'Visual DSA', val: `${opts.dsaDone}/${opts.dsaTotal}`, fill: '#ffe4d3'},
    {label: 'Security', val: `${opts.secDone}/${opts.secTotal}`, fill: '#d7f6e6'},
    {label: 'Cloud & K8s', val: `${opts.cloudDone}/${opts.cloudTotal}`, fill: '#d4f4ff'},
    {label: 'Git & GitHub', val: `${opts.gitDone}/${gitLessons.length}`, fill: '#fff1c2'},
  ]
  const cardW = 197, cardH = 86, gapX = 16, gapY = 14
  pillars.forEach((p, i) => {
    const col = i % 5
    const row = Math.floor(i / 5)
    const x = 74 + (col + row * 0.5) * (cardW + gapX)
    const y = 302 + row * (cardH + gapY)
    ctx.fillStyle = '#182028'
    ctx.beginPath()
    ctx.roundRect(x + 3, y + 4, cardW, cardH, 16)
    ctx.fill()

    ctx.fillStyle = p.fill
    ctx.strokeStyle = '#182028'
    ctx.lineWidth = 2.4
    ctx.beginPath()
    ctx.roundRect(x, y, cardW, cardH, 16)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#33414c'
    ctx.font = '700 16px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
    ctx.fillText(p.label, x + 16, y + 32)

    ctx.fillStyle = '#182028'
    ctx.font = '800 25px "JetBrains Mono Variable", "JetBrains Mono", monospace'
    ctx.fillText(p.val, x + 16, y + 66)
  })

  // Footer
  ctx.fillStyle = '#182028'
  ctx.font = '800 26px "DM Sans Variable", "DM Sans", system-ui, sans-serif'
  ctx.fillText('CodeSketch', 74, 530)

  ctx.fillStyle = '#49515a'
  ctx.font = '600 20px "JetBrains Mono Variable", "JetBrains Mono", monospace'
  ctx.fillText('codesketchd.vercel.app', 854, 530)
}

export default function ProgressHub() {
  const {dark, setDark, tracks} = useProgress()
  const [ext, setExt] = useBrowserValue<TrackCounts>(readTrackCounts, {arch: [], db: [], factory: [], ai: [], dsa: [], sec: [], git: [], cloud: []})
  const [practice, setPractice] = useBrowserValue<PracticeStore>(loadPracticeStore, emptyPracticeStore())
  const [displayName, setDisplayName] = useState('')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<{ok: boolean, message: string} | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const stats = useMemo(() => {
    const langDone = ALL_LANGS.reduce((n, l) => n + tracks[l].completed.length, 0)
    const langTotal = ALL_LANGS.reduce((n, l) => n + languages[l].lessons.length, 0)
    const totalBookmarks = ALL_LANGS.reduce((n, l) => n + tracks[l].bookmarks.length, 0)
    const startedLangs = ALL_LANGS.filter(l => tracks[l].completed.length > 0).length
    const archDone = ext.arch.length
    const dbDone = ext.db.length
    const factoryDone = ext.factory.length
    const aiDone = ext.ai.length
    const dsaDone = ext.dsa.length
    const secDone = ext.sec.length
    const gitDone = gitLessons.filter(l=>ext.git.includes(l.id)).length
    const cloudDone = ext.cloud.length
    const totalDone = langDone + archDone + dbDone + factoryDone + aiDone + dsaDone + secDone + cloudDone + gitDone
    const totalItems = langTotal + allArchTopics.length + TOTAL_DB + factoryModules.length + aiModules.length + dsaModules.length + securityModules.length + cloudModules.length + gitLessons.length
    const pct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0
    return {langDone, langTotal, totalBookmarks, startedLangs, archDone, dbDone, factoryDone, aiDone, dsaDone, secDone, cloudDone, gitDone, totalDone, totalItems, pct}
  }, [tracks, ext])

  useEffect(() => {
    if (!canvasRef.current) return
    drawShareCard(canvasRef.current, {
      displayName,
      totalDone: stats.totalDone,
      totalItems: stats.totalItems,
      pct: stats.pct,
      langDone: stats.langDone,
      langTotal: stats.langTotal,
      archDone: stats.archDone,
      archTotal: allArchTopics.length,
      dbDone: stats.dbDone,
      dbTotal: TOTAL_DB,
      factoryDone: stats.factoryDone,
      factoryTotal: factoryModules.length,
      aiDone: stats.aiDone,
      aiTotal: aiModules.length,
      dsaDone: stats.dsaDone,
      dsaTotal: dsaModules.length,
      secDone: stats.secDone,
      secTotal: securityModules.length,
      gitDone: stats.gitDone,
      cloudDone: stats.cloudDone,
      cloudTotal: cloudModules.length,
    })
  }, [displayName, stats])

  function downloadCard(e: React.MouseEvent<HTMLButtonElement>) {
    if (!canvasRef.current) return
    celebrate(e)
    const url = canvasRef.current.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = 'codesketch-progress.png'
    a.click()
  }

  async function copyShareText() {
    const pAcc = overallPracticeAccuracy(practice)
    const pPart = pAcc.attempts > 0 ? ` · Practice Arena ${practice.masteredIds.length}/${PRACTICE_BANK.length} (${pAcc.pct}% acc)` : ''
    const text = `My CodeSketch progress: ${stats.totalDone}/${stats.totalItems} (${stats.pct}%) — Languages ${stats.langDone}/${stats.langTotal} · Systems Architecture ${stats.archDone}/${allArchTopics.length} · Databases ${stats.dbDone}/${TOTAL_DB} · Software Factories ${stats.factoryDone}/${factoryModules.length} · AI Engineering ${stats.aiDone}/${aiModules.length} · Visual DSA ${stats.dsaDone}/${dsaModules.length} · Security ${stats.secDone}/${securityModules.length} · Cloud & K8s ${stats.cloudDone}/${cloudModules.length} · Git ${stats.gitDone}/${gitLessons.length}${pPart}\nhttps://codesketchd.vercel.app`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setStatus({ok: false, message: 'Clipboard access was blocked by the browser.'})
    }
  }

  function exportBackup() {
    try {
      const data: Record<string, string> = {}
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('gosketch-')) {
          const val = localStorage.getItem(key)
          if (val !== null) data[key] = val
        }
      }
      const payload = {
        app: 'CodeSketch',
        version: 1,
        exportedAt: new Date().toISOString(),
        data,
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'})
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const day = new Date().toISOString().slice(0, 10)
      a.href = url
      a.download = `codesketch-backup-${day}.json`
      a.click()
      URL.revokeObjectURL(url)
      setStatus({ok: true, message: `Exported ${Object.keys(data).length} saved progress records to codesketch-backup-${day}.json.`})
    } catch {
      setStatus({ok: false, message: 'Could not read browser storage to export backup.'})
    }
  }

  async function importBackup(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text())
      if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
        setStatus({ok: false, message: 'That file does not look like a valid CodeSketch backup JSON.'})
        return
      }
      const entries = Object.entries(parsed.data as Record<string, unknown>)
        .filter(([k, v]) => k.startsWith('gosketch-') && typeof v === 'string') as [string, string][]
      if (!entries.length) {
        setStatus({ok: false, message: 'No CodeSketch progress entries were found inside that file.'})
        return
      }
      for (const [k, v] of entries) localStorage.setItem(k, v)
      setExt(readTrackCounts())
      setPractice(loadPracticeStore())
      setStatus({ok: true, message: `Restored ${entries.length} progress records! Reloading to sync every course…`})
      window.setTimeout(() => window.location.reload(), 900)
    } catch {
      setStatus({ok: false, message: 'Could not parse that JSON file. Make sure it is an unmodified CodeSketch backup.'})
    }
  }

  const nextLang = ALL_LANGS.find(l => tracks[l].completed.length > 0 && tracks[l].completed.length < languages[l].lessons.length) ?? 'python'
  const nextResume = tracks[nextLang].resume

  return <>
    <header><div className="wrap bar picker-bar">
      <div className="course-brand">
        <a className="brand" href="/"><Mascot src="/notebook.svg"/>CodeSketch</a>
        <a className="arch-crumb-pill" href="/progress">My Progress</a>
      </div>
      <div className="tools">
        <SearchTrigger/>
        <span className="arch-progress-chip">{stats.totalDone} / {stats.totalItems}<span className="arch-chip-label"> done</span></span>
        <SoundButton/>
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          {dark ? <Sun/> : <Moon/>}
        </button>
      </div>
    </div></header>

    <main className="wrap subpage hub-page">
      {/* Top unified hero banner */}
      <section className="hub-hero dotted">
        <div className="hub-hero-copy">
          <span className="arch-eyebrow"><Award size={15}/>Unified Progress Hub · Saved locally in your browser</span>
          <h1>Your CodeSketch Journey</h1>
          <p>Track completion across all 9 programming languages and 8 visual engineering pillars—back up to JSON anytime or download a shareable card.</p>
          <div className="hub-hero-actions">
            <a className="button primary" href={hrefFor(nextLang, 'lesson/' + nextResume.id)}>
              {stats.totalDone > 0 ? `Continue ${languages[nextLang].name}` : 'Start your first lesson'} <ArrowRight size={18}/>
            </a>
            <button type="button" className="button" onClick={exportBackup}><Download size={17}/>Export JSON backup</button>
            <button type="button" className="button" onClick={() => fileRef.current?.click()}><Upload size={17}/>Import backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importBackup}/>
          </div>
          {status && (
            <div className={`hub-status ${status.ok ? 'ok' : 'err'}`} role="status">{status.message}</div>
          )}
        </div>

        <div className="hub-scorecard">
          <div className="hub-pct-row">
            <strong>{stats.pct}%</strong>
            <span>{stats.totalDone} of {stats.totalItems} completed</span>
          </div>
          <div className="hub-bar" aria-hidden="true"><i style={{width: `${stats.pct}%`}}/></div>
          <div className="hub-mini-stats">
            <div><Sparkles size={15}/><span><strong>{stats.startedLangs}/9</strong> languages started</span></div>
            <div><Bookmark size={15}/><span><strong>{stats.totalBookmarks}</strong> bookmarked lessons</span></div>
          </div>
        </div>
      </section>

      {/* Engineering Tracks */}
      <section className="hub-section">
        <div className="hub-sec-head">
          <h2>Mock Interview &amp; Practice Arena</h2>
          <p>Timed mock interviews, production incident scenarios, and automatic weak-spot review across all 7 engineering pillars.</p>
        </div>
        {(() => {
          const pAcc = overallPracticeAccuracy(practice)
          const masterPct = Math.round((practice.masteredIds.length / Math.max(1, PRACTICE_BANK.length)) * 100)
          return <div className="hub-practice-card">
            <div className="hub-practice-copy">
              <div className="hub-practice-title">
                <span className="hub-pillar-icon"><Target size={19}/></span>
                <div>
                  <h3>{practice.masteredIds.length} of {PRACTICE_BANK.length} questions mastered</h3>
                  <small>
                    {pAcc.attempts > 0
                      ? `${pAcc.pct}% overall accuracy · ${practice.history.length} drill${practice.history.length === 1 ? '' : 's'} logged · ${practice.missedIds.length} weak spot${practice.missedIds.length === 1 ? '' : 's'} queued`
                      : 'Take a Quick 10 Sprint, Timed 15-min Mock, or Production Scenarios drill to benchmark readiness'}
                  </small>
                </div>
              </div>
              <div className="hub-bar" aria-label={`Practice mastery ${masterPct}%`}><i style={{width: `${masterPct}%`}}/></div>
            </div>
            <a className="button primary" href="/practice">
              {practice.missedIds.length > 0 ? `Review ${practice.missedIds.length} weak spot${practice.missedIds.length === 1 ? '' : 's'}` : pAcc.attempts > 0 ? 'Launch next drill' : 'Open Practice Arena'} <ArrowRight size={17}/>
            </a>
          </div>
        })()}
      </section>

      <section className="hub-section">
        <div className="hub-sec-head">
          <h2>Engineering Tracks (8 Pillars)</h2>
          <p>Systems Architecture, Databases, Software Factories, AI Engineering, Visual DSA, Web Security, Cloud, and Git &amp; GitHub.</p>
        </div>
        <div className="hub-pillars-grid">
          {([
            {
              title: 'Systems Architecture & Design',
              href: '/architecture',
              done: stats.archDone,
              total: allArchTopics.length,
              paper: '#e2f4ff',
              icon: <Layers size={18}/>,
              note: 'Core infra, Backend & Frontend System Design',
            },
            {
              title: 'Databases (SQL · PG · SQLite · Mongo)',
              href: '/databases',
              done: stats.dbDone,
              total: TOTAL_DB,
              paper: '#dff7eb',
              icon: <Database size={18}/>,
              note: dbTopics.map(d => `${d.name} ${dbLessons[d.id].filter(l => ext.db.includes(`${d.id}/${l.id}`)).length}/6`).join(' · '),
            },
            {
              title: 'Software Factories',
              href: '/factories',
              done: stats.factoryDone,
              total: factoryModules.length,
              paper: '#ffe7db',
              icon: <Factory size={18}/>,
              note: 'CI/CD Golden Paths, Digital Twins & Holdouts',
            },
            {
              title: 'AI Engineering & LLM Systems',
              href: '/ai-engineering',
              done: stats.aiDone,
              total: aiModules.length,
              paper: '#ece4ff',
              icon: <Brain size={18}/>,
              note: 'Tokens, KV Cache, Hybrid RAG, MCP & Evals',
            },
            {
              title: 'Data Structures & Algorithms',
              href: '/dsa',
              done: stats.dsaDone,
              total: dsaModules.length,
              paper: '#ffe4d3',
              icon: <Binary size={18}/>,
              note: '9 interactive steppers & 5-language implementations',
            },
            {
              title: 'Web Security & Cryptography',
              href: '/security',
              done: stats.secDone,
              total: securityModules.length,
              paper: '#d7f6e6',
              icon: <ShieldCheck size={18}/>,
              note: 'TLS 1.3, Passkeys, CSP, SQLi, SSRF, IDOR & OIDC',
            },
            {
              title: 'Cloud, Containers & Networking',
              href: '/cloud',
              done: stats.cloudDone,
              total: cloudModules.length,
              paper: '#d4f4ff',
              icon: <Cloud size={18}/>,
              note: 'TCP, DNS, HTTP/3, Docker, Kubernetes, IaC & OTel',
            },
            {
              title: 'Git & GitHub', href: '/git', done: stats.gitDone, total: gitLessons.length,
              paper: '#fff1c2', icon: <GitBranch size={18}/>, note: 'Branches, reviews, Actions, Copilot and releases',
            },
          ]).map(p => {
            const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0
            return <a key={p.href} href={p.href} className="hub-pillar-card" style={{'--wash': p.paper} as CSSProperties}>
              <div className="hub-pillar-top">
                <span className="hub-pillar-icon">{p.icon}</span>
                <span className="hub-pillar-count">{p.done} / {p.total}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.note}</p>
              <div className="hub-bar"><i style={{width: `${pct}%`}}/></div>
              <div className="hub-pillar-foot">
                <span>{p.done === p.total ? 'Completed!' : p.done > 0 ? 'Continue track' : 'Start track'}</span>
                <ArrowRight size={16}/>
              </div>
            </a>
          })}
        </div>
      </section>

      {/* All 9 Programming Languages */}
      <section className="hub-section">
        <div className="hub-sec-head">
          <h2>Programming Languages (9 Courses)</h2>
          <p>{stats.langDone} of {stats.langTotal} visual lessons completed across Beginner, Intermediate, and Advanced tiers.</p>
        </div>
        <div className="hub-lang-tiers">
          {courseTiers.map(tier => (
            <div key={tier.id} className="hub-tier-group">
              <div className="hub-tier-label">
                <span className={`tier-pill ${tier.id}`}>{tier.step} · {tier.label}</span>
              </div>
              <div className="hub-lang-grid">
                {tier.languages.map(lang => {
                  const course = languages[lang]
                  const meta = courseMeta[lang]
                  const {completed, bookmarks, resume} = tracks[lang]
                  const total = course.lessons.length
                  const pct = Math.round((completed.length / total) * 100)
                  return <article key={lang} className="hub-lang-card">
                    <div className="hub-lang-top">
                      <span className={`switcher-icon ${lang}`}><Mascot src={course.mascot}/></span>
                      <div className="hub-lang-title">
                        <h3>{course.name}</h3>
                        <small>{meta.badge}</small>
                      </div>
                      <span className="hub-lang-pct">{pct}%</span>
                    </div>
                    <div className="hub-bar"><i style={{width: `${pct}%`}}/></div>
                    <div className="hub-lang-meta">
                      <span>{completed.length} / {total} lessons</span>
                      {bookmarks.length > 0 && <span>{bookmarks.length} saved</span>}
                    </div>
                    <div className="hub-lang-links">
                      <a className="hub-continue" href={hrefFor(lang, 'lesson/' + resume.id)}>
                        {completed.length === total ? 'Review' : completed.length > 0 ? 'Continue' : 'Start'} · {resume.title} <ArrowRight size={15}/>
                      </a>
                      <a className="hub-sub-link" href={hrefFor(lang, 'progress')}>Details</a>
                    </div>
                  </article>
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shareable Progress Card Generator */}
      <section className="hub-section hub-share-section">
        <div className="hub-sec-head">
          <h2><Share2 size={21}/>Shareable Progress Card</h2>
          <p>Generate a crisp 1200×630 hand-drawn CodeSketch summary PNG right in your browser (nothing leaves your device).</p>
        </div>
        <div className="hub-share-box">
          <div className="hub-share-controls">
            <label className="hub-name-field">
              <span>Optional name on card</span>
              <input
                type="text"
                maxLength={24}
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                placeholder="e.g. Nana Yaw"
              />
            </label>
            <div className="hub-share-btns">
              <button type="button" className="button primary" onClick={downloadCard}><Download size={17}/>Download PNG card</button>
              <button type="button" className="button" onClick={copyShareText}>
                {copied ? <Check size={17}/> : <Copy size={17}/>}
                {copied ? 'Copied summary!' : 'Copy share text'}
              </button>
            </div>
          </div>
          <div className="hub-canvas-wrap">
            <canvas ref={canvasRef} className="hub-canvas" aria-label="Preview of your downloadable CodeSketch progress card"/>
          </div>
        </div>
      </section>
    </main>

    <footer className="wrap">
      <a href="/">All coding languages</a>
      <a href="/practice">Practice Arena</a>
      <a href="/architecture">Systems Architecture</a>
      <a href="/databases">Databases</a>
      <a href="/factories">Software Factories</a>
      <a href="/ai-engineering">AI Engineering</a>
      <a href="/dsa">Visual DSA</a>
      <a href="/security">Security &amp; Crypto</a>
      <a href="/git">Git &amp; GitHub</a>
      <a href="/cloud">Cloud &amp; K8s</a>
    </footer>
  </>
}
