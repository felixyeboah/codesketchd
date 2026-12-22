import {useEffect, useId, useRef, useState} from 'react'
import {ArrowRight, Binary, Brain, Check, ChevronsUpDown, Cloud, GitBranch, Compass, Database, Factory, Layers, ShieldCheck, Target} from 'lucide-react'
import {hrefFor, type Language} from './route'
import outline from 'virtual:outline'
import {useProgress} from './progress'
import {track} from './analytics'
import {courseTiers} from './roadmap'
import './switcher.css'
import {Mascot} from './Mascot'

const preservePages = new Set(['playground', 'reference', 'bookmarks', 'progress', 'path'])

function destinationFor(target: Language, page: string, param?: string) {
  if (page === 'projects') {
    const stage = param && ['intermediate', 'advanced'].includes(param) ? '/' + param : ''
    return hrefFor(target, 'projects' + stage)
  }
  if (preservePages.has(page)) return hrefFor(target, page)
  return hrefFor(target)
}

export function LanguageSwitcher({page, param}: {page: string, param?: string}) {
  const {language, name, tracks} = useProgress()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Close whenever the user switches course or navigates
  useEffect(() => { setOpen(false) }, [language, page, param])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
      const items = [...(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-switch-item]') ?? [])]
      if (!items.length) return
      e.preventDefault()
      const idx = items.indexOf(document.activeElement as HTMLAnchorElement)
      const next = e.key === 'Home' ? 0
        : e.key === 'End' ? items.length - 1
        : e.key === 'ArrowDown' ? (idx + 1) % items.length
        : (idx <= 0 ? items.length - 1 : idx - 1)
      items[next]?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const contextHint = page === 'playground' ? 'Stays in Playground'
    : page === 'reference' ? 'Stays in Glossary'
    : page === 'projects' ? 'Stays in Sketch Café'
    : page === 'bookmarks' ? 'Stays in Bookmarks'
    : page === 'progress' ? 'Stays in My progress'
    : 'Jump to any course'

  return <div className="lang-switcher" ref={rootRef}>
    <button
      ref={triggerRef}
      type="button"
      className="switch-course"
      data-sound="tap"
      aria-expanded={open}
      aria-haspopup="menu"
      aria-controls={menuId}
      aria-label={`Switch language (currently ${name})`}
      title="Switch language"
      onClick={() => setOpen(v => !v)}
    >
      <ChevronsUpDown size={16}/>
    </button>

    {open && <div id={menuId} ref={panelRef} className="switcher-menu" role="menu" aria-label="Switch programming language">
      <div className="switcher-head">
        <span>Switch language</span>
        <small>{contextHint}</small>
      </div>

      <div className="switcher-groups">
        {courseTiers.map(tier => (
          <div key={tier.id} className="switcher-group" role="group" aria-label={tier.label}>
            <div className={'switcher-tier ' + tier.id}>
              <i aria-hidden="true"/>
              <span>{tier.label}</span>
            </div>
            <div className="switcher-list">
              {tier.languages.map(lang => {
                const course = outline.languages[lang]
                const done = tracks[lang].completed.length
                const total = course.lessons.length
                const pct = Math.round((done / total) * 100)
                const active = lang === language
                return <a
                  key={lang}
                  href={destinationFor(lang, page, param)}
                  role="menuitemradio"
                  aria-checked={active}
                  data-switch-item=""
                  data-sound={lang}
                  className={'switcher-item' + (active ? ' current' : '')}
                  onClick={() => {if (!active) track('language_switched', {from: language, to: lang}); setOpen(false)}}
                >
                  <span className={'switcher-icon ' + lang}>
                    <Mascot src={course.mascot}/>
                  </span>
                  <span className="switcher-copy">
                    <strong>{course.name}</strong>
                    <small>{done > 0 ? `${done} / ${total} done · ${pct}%` : `${course.chapters.length} ch · ${total} lessons`}</small>
                  </span>
                  {active ? (
                    <span className="switcher-check" aria-label="Current course"><Check size={15}/></span>
                  ) : done > 0 ? (
                    <span className="switcher-mini-bar" aria-hidden="true"><b style={{width: pct + '%'}}/></span>
                  ) : null}
                </a>
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="switcher-footers">
        <a
          href="/git"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <GitBranch size={16}/>
          <span>Git &amp; GitHub</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/architecture"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Layers size={16}/>
          <span>Architecture &amp; System Design</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/databases"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Database size={16}/>
          <span>Databases · SQL &amp; NoSQL</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/factories"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Factory size={16}/>
          <span>Software Factories</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/ai-engineering"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Brain size={16}/>
          <span>AI Engineering &amp; LLM Systems</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/dsa"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Binary size={16}/>
          <span>Visual DSA &amp; Algorithms</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/security"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <ShieldCheck size={16}/>
          <span>Web Security &amp; Cryptography</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/cloud"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Cloud size={16}/>
          <span>Cloud, Docker &amp; Kubernetes</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/practice"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Target size={16}/>
          <span>Mock Interview &amp; Practice Arena</span>
          <ArrowRight size={15}/>
        </a>
        <a
          href="/"
          role="menuitem"
          data-switch-item=""
          className="switcher-footer"
          onClick={() => setOpen(false)}
        >
          <Compass size={16}/>
          <span>All courses &amp; learning planner</span>
          <ArrowRight size={15}/>
        </a>
      </div>
    </div>}
  </div>
}
