import {gitLessons} from './git/catalog'
import {useEffect, useMemo, useRef, useState} from 'react'
import {ArrowRight, Binary, BookOpen, Brain, Cloud, GitBranch, Compass, Database, Factory, Layers, Search, ShieldCheck, X} from 'lucide-react'
import {hrefFor, type Language} from './course'
import {languages} from './languages'
import {allArchTopics} from './architecture/catalog'
import {dbLessons, dbTopics} from './databases/topics'
import {factoryModules} from './factories/catalog'
import {aiModules} from './ai/catalog'
import {dsaModules} from './dsa/catalog'
import {securityModules} from './security/catalog'
import {cloudModules} from './cloud/catalog'
import './commandPalette.css'

type Category = 'all' | 'languages' | 'architecture' | 'databases' | 'factories' | 'ai' | 'dsa' | 'security' | 'cloud' | 'git'

interface SearchItem {
  id: string
  category: Exclude<Category, 'all'>
  badge: string
  title: string
  subtitle: string
  href: string
  keywords: string
  priority: number
}

const OPEN_EVENT = 'codesketch:open-search'
const langOrder: Language[] = ['html-css', 'javascript', 'python', 'typescript', 'csharp', 'go', 'rust', 'cpp', 'zig']

function buildIndex(): SearchItem[] {
  const items: SearchItem[] = [
    {id: 'hub-home', category: 'languages', badge: 'Hub', title: 'All Courses & Learning Planner', subtitle: 'Pick a language or track from Beginner to Advanced', href: '/', keywords: 'home picker roadmap planner courses', priority: 10},
    {id: 'hub-practice', category: 'architecture', badge: 'Arena', title: 'Mock Interview & Practice Arena', subtitle: '195 questions · Timed 15-min mock, scenarios & weak-spot review', href: '/practice', keywords: 'practice mock interview quiz drill timed scenarios weak spots prep test arena', priority: 10},
    {id: 'hub-progress', category: 'languages', badge: 'Hub', title: 'My Progress Hub · Backup & Share Card', subtitle: 'Unified progress across all 9 languages & 7 engineering tracks', href: '/progress', keywords: 'progress backup export import restore share card dashboard', priority: 10},
    {id: 'hub-arch', category: 'architecture', badge: 'Hub', title: 'Systems Architecture & System Design', subtitle: '16 visual modules · Core, Backend & Frontend System Design', href: '/architecture', keywords: 'systems architecture backend frontend design scale', priority: 10},
    {id: 'hub-db', category: 'databases', badge: 'Hub', title: 'Databases — SQL, PostgreSQL, SQLite & MongoDB', subtitle: 'Relational vs. Non-Relational · 24 deep lessons & query practice', href: '/databases', keywords: 'databases sql postgres postgresql sqlite mongodb nosql', priority: 10},
    {id: 'hub-fact', category: 'factories', badge: 'Hub', title: 'Software Factories — CI/CD & AI Agent Pipelines', subtitle: '9 deep modules · Golden Paths, Digital Twins, Holdout Evals', href: '/factories', keywords: 'software factories ci cd golden paths dark factory digital twins holdout', priority: 10},
    {id: 'hub-ai', category: 'ai', badge: 'Hub', title: 'AI Engineering & LLM Systems', subtitle: '9 deep modules · Tokens, KV Cache, Hybrid RAG, MCP & Evals', href: '/ai-engineering', keywords: 'ai engineering llm rag embeddings mcp agents evals prompt cache', priority: 10},
    {id: 'hub-dsa', category: 'dsa', badge: 'Hub', title: 'Data Structures & Algorithms, Visually', subtitle: '9 visual modules · Interactive steppers & Python, TS, Go, Rust, C++', href: '/dsa', keywords: 'dsa algorithms data structures big o sliding window lru bst heap trie dijkstra dp', priority: 10},
    {id: 'hub-sec', category: 'security', badge: 'Hub', title: 'Web Security & Cryptography, Visually', subtitle: '9 visual modules · TLS 1.3, Passkeys, CSP, SQLi, SSRF & IDOR', href: '/security', keywords: 'security cryptography argon2 aes gcm tls https jwt oauth pkce passkeys xss csrf cors csp sqli ssrf idor bola oidc headers', priority: 10},
    {id:'hub-git',category:'git',badge:'Hub',title:'Git & GitHub',subtitle:'20 case studies and 10 interactive labs',href:'/git',keywords:'version control git github',priority:10},
    {id: 'hub-cloud', category: 'cloud', badge: 'Hub', title: 'Cloud, Containers & Networking, Visually', subtitle: '9 visual modules · TCP, DNS, HTTP/3, Docker, Kubernetes, Terraform & OTel', href: '/cloud', keywords: 'cloud docker kubernetes k8s pods services probes tcp dns bgp anycast http3 quic terraform iac serverless workers otel slo', priority: 10},
  ]

  for (const lang of langOrder) {
    const course = languages[lang]
    items.push({
      id: `lang-${lang}`,
      category: 'languages',
      badge: course.name,
      title: `Learn ${course.name}`,
      subtitle: `${course.chapters.length} chapters · ${course.lessons.length} visual lessons & runnable playground`,
      href: hrefFor(lang),
      keywords: `${course.name} ${lang} course playground glossary sketch cafe`,
      priority: 9,
    })
    for (const lesson of course.lessons) {
      const ch = course.chapters[lesson.chapter]
      items.push({
        id: `l-${lang}-${lesson.id}`,
        category: 'languages',
        badge: `${course.name} ${lesson.id}`,
        title: lesson.title,
        subtitle: `${ch.title} — ${lesson.idea}`,
        href: hrefFor(lang, 'lesson/' + lesson.id),
        keywords: `${course.name} ${lang} ${ch.title} ${lesson.title} ${lesson.idea} ${lesson.id}`,
        priority: 3,
      })
    }
  }

  for (const t of allArchTopics) {
    items.push({
      id: `arch-${t.id}`,
      category: 'architecture',
      badge: `Arch ${t.step}`,
      title: t.title,
      subtitle: t.subtitle,
      href: `/architecture/${t.id}`,
      keywords: `${t.title} ${t.subtitle} ${t.tierLabel} ${t.summary} ${t.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  for (const db of dbTopics) {
    items.push({
      id: `db-${db.id}`,
      category: 'databases',
      badge: db.name,
      title: `${db.name} Course (6 Lessons)`,
      subtitle: db.tagline,
      href: `/databases/${db.id}`,
      keywords: `${db.name} ${db.categoryLabel} ${db.tagline} ${db.highlights.join(' ')}`,
      priority: 8,
    })
    for (const l of dbLessons[db.id]) {
      items.push({
        id: `dbl-${db.id}-${l.id}`,
        category: 'databases',
        badge: `${db.name} ${l.id}`,
        title: l.title,
        subtitle: l.subtitle,
        href: `/databases/${db.id}/${l.id}`,
        keywords: `${db.name} ${l.title} ${l.subtitle} ${l.concepts.map(c => c.name).join(' ')}`,
        priority: 6,
      })
    }
  }

  for (const m of factoryModules) {
    items.push({
      id: `fact-${m.id}`,
      category: 'factories',
      badge: `Factory ${m.step}`,
      title: m.title,
      subtitle: m.subtitle,
      href: `/factories/${m.id}`,
      keywords: `${m.title} ${m.subtitle} ${m.trackLabel} ${m.summary} ${m.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  for (const m of aiModules) {
    items.push({
      id: `ai-${m.id}`,
      category: 'ai',
      badge: `AI ${m.step}`,
      title: m.title,
      subtitle: m.subtitle,
      href: `/ai-engineering/${m.id}`,
      keywords: `${m.title} ${m.subtitle} ${m.trackLabel} ${m.summary} ${m.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  for (const m of dsaModules) {
    items.push({
      id: `dsa-${m.id}`,
      category: 'dsa',
      badge: `DSA ${m.step}`,
      title: m.title,
      subtitle: m.subtitle,
      href: `/dsa/${m.id}`,
      keywords: `${m.title} ${m.subtitle} ${m.trackLabel} ${m.summary} ${m.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  for (const m of securityModules) {
    items.push({
      id: `sec-${m.id}`,
      category: 'security',
      badge: `Sec ${m.step}`,
      title: m.title,
      subtitle: m.subtitle,
      href: `/security/${m.id}`,
      keywords: `${m.title} ${m.subtitle} ${m.trackLabel} ${m.summary} ${m.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  for (const m of cloudModules) {
    items.push({
      id: `cloud-${m.id}`,
      category: 'cloud',
      badge: `Cloud ${m.step}`,
      title: m.title,
      subtitle: m.subtitle,
      href: `/cloud/${m.id}`,
      keywords: `${m.title} ${m.subtitle} ${m.trackLabel} ${m.summary} ${m.concepts.map(c => c.name).join(' ')}`,
      priority: 7,
    })
  }

  gitLessons.forEach((l,i)=>items.push({
    id:'git-'+l.id,category:'git',badge:'Git '+(i+1),title:l.title,subtitle:l.goal,href:'/git/'+l.id,
    keywords:'git github '+l.track+' '+l.steps.flat().join(' '),priority:7
  }))
  return items
}

export function SearchTrigger() {
  return <button
    type="button"
    className="cmd-trigger"
    aria-label="Search CodeSketch (Command K)"
    title="Search everything (⌘K)"
    onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT))}
  >
    <Search size={16}/>
    <span className="cmd-trigger-label">Search</span>
    <kbd className="cmd-trigger-kbd">⌘K</kbd>
  </button>
}

function CategoryIcon({category}: {category: Exclude<Category, 'all'>}) {
  if (category === 'architecture') return <Layers size={15}/>
  if (category === 'databases') return <Database size={15}/>
  if (category === 'factories') return <Factory size={15}/>
  if (category === 'ai') return <Brain size={15}/>
  if (category === 'dsa') return <Binary size={15}/>
  if (category === 'security') return <ShieldCheck size={15}/>
  if (category === 'git') return <GitBranch size={15}/>
  if (category === 'cloud') return <Cloud size={15}/>
  return <BookOpen size={15}/>
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<Category>('all')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const onOpen = () => { setOpen(true); setActive(0) }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(v => !v)
        setActive(0)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const id = window.setTimeout(() => inputRef.current?.focus(), 10)
    return () => window.clearTimeout(id)
  }, [open])

  const index = useMemo(() => (open ? buildIndex() : []), [open])

  const results = useMemo(() => {
    if (!open) return []
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const pool = cat === 'all' ? index : index.filter(item => item.category === cat)
    if (!tokens.length) {
      return pool.filter(i => i.priority >= 7).slice(0, 14)
    }
    const scored: {item: SearchItem, score: number}[] = []
    for (const item of pool) {
      const hay = `${item.title} ${item.badge} ${item.subtitle} ${item.keywords}`.toLowerCase()
      if (!tokens.every(t => hay.includes(t))) continue
      const titleLow = item.title.toLowerCase()
      let score = item.priority
      for (const t of tokens) {
        if (titleLow === t) score += 25
        else if (titleLow.startsWith(t)) score += 14
        else if (titleLow.includes(t)) score += 8
        else score += 2
      }
      scored.push({item, score})
    }
    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, 18).map(s => s.item)
  }, [open, index, query, cat])

  useEffect(() => { setActive(0) }, [query, cat])

  if (!open) return null

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive(i => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(i => (i - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      linkRefs.current[active]?.click()
    }
  }

  return <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Search CodeSketch" onClick={e => { if (e.target === e.currentTarget) setOpen(false) }}>
    <div className="cmd-modal" onKeyDown={handleKeyDown}>
      <div className="cmd-input-row">
        <Search size={19}/>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search 9 languages, Arch, DBs, Factories, AI, DSA, Security, Cloud, Git…"
          aria-label="Search lessons and modules"
        />
        <button type="button" className="cmd-close" onClick={() => setOpen(false)} aria-label="Close search"><X size={18}/></button>
      </div>

      <div className="cmd-cats" role="group" aria-label="Filter results by section">
        {([
          {id: 'all', label: 'All'},
          {id: 'languages', label: 'Languages'},
          {id: 'architecture', label: 'Arch'},
          {id: 'databases', label: 'DBs'},
          {id: 'factories', label: 'Factories'},
          {id: 'ai', label: 'AI'},
          {id: 'dsa', label: 'DSA'},
          {id: 'security', label: 'Security'},
          {id: 'cloud', label: 'Cloud'},
          {id:'git',label:'Git'},
        ] as const).map(c => (
          <button key={c.id} type="button" className="cmd-cat" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="cmd-list" role="listbox" aria-label="Search results">
        {results.length === 0 ? (
          <div className="cmd-empty">
            <Compass size={26}/>
            <p>No lessons or modules matched <strong>“{query}”</strong>. Try “MVCC”, “KV cache”, “Digital Twins”, “Rust”, or “SQL JOIN”.</p>
          </div>
        ) : results.map((item, i) => (
          <a
            key={item.id}
            ref={el => { linkRefs.current[i] = el }}
            href={item.href}
            role="option"
            aria-selected={i === active}
            className={`cmd-item ${i === active ? 'active' : ''}`}
            onMouseEnter={() => setActive(i)}
            onClick={() => { setOpen(false); setQuery('') }}
          >
            <span className={`cmd-icon ${item.category}`}><CategoryIcon category={item.category}/></span>
            <span className="cmd-copy">
              <strong>{item.title}</strong>
              <small>{item.subtitle}</small>
            </span>
            <span className={`cmd-badge ${item.category}`}>{item.badge}</span>
            <ArrowRight size={15} className="cmd-arrow"/>
          </a>
        ))}
      </div>

      <div className="cmd-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
        <span><kbd>↵</kbd> open</span>
        <span><kbd>Esc</kbd> close</span>
      </div>
    </div>
  </div>
}
