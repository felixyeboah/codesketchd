import {useEffect, useId, useRef, useState} from 'react'
import {Binary, Brain, ChevronsUpDown, Cloud, GitBranch, Compass, Database, Factory, Layers, ShieldCheck, Target} from 'lucide-react'
import {hrefFor, type Language} from './route'
import outline from 'virtual:outline'
import {useProgress} from './progress'
import {track} from './analytics'
import {courseTiers} from './roadmap'
import './switcher.css'
import {Mascot} from './Mascot'

const topics = [
  {href: '/git', name: 'Git & GitHub', Icon: GitBranch},
  {href: '/architecture', name: 'System design', Icon: Layers},
  {href: '/databases', name: 'Databases', Icon: Database},
  {href: '/dsa', name: 'Algorithms', Icon: Binary},
  {href: '/security', name: 'Security', Icon: ShieldCheck},
  {href: '/cloud', name: 'Cloud', Icon: Cloud},
  {href: '/ai-engineering', name: 'AI engineering', Icon: Brain},
  {href: '/factories', name: 'Software factories', Icon: Factory},
  {href: '/practice', name: 'Interviews', Icon: Target},
]

// The menu is a grid, so arrow keys go to the nearest item in that direction.
function nearestItem(items: HTMLElement[], from: HTMLElement, key: string) {
  const centre = (el: HTMLElement) => {
    const box = el.getBoundingClientRect()
    return {x: box.left + box.width / 2, y: box.top + box.height / 2}
  }
  const start = centre(from)
  const sideways = key === 'ArrowLeft' || key === 'ArrowRight'
  const sign = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : -1
  let best: HTMLElement | undefined
  let bestScore = Infinity
  for (const item of items) {
    const {x, y} = centre(item)
    const along = (sideways ? x - start.x : y - start.y) * sign
    const across = Math.abs(sideways ? y - start.y : x - start.x)
    if (along < 4 || (sideways && across > 4)) continue
    const score = along + across * 2
    if (score < bestScore) {best = item; bestScore = score}
  }
  return best
}

// Fetch the mascots as someone reaches for the button, so the menu opens with them in place.
// Holding on to the images keeps the browser from dropping them before the menu shows.
let mascots: HTMLImageElement[] | undefined
function loadMascots() {
  mascots ??= Object.values(outline.languages).map(({mascot}) => {
    const image = new Image()
    image.src = mascot
    return image
  })
}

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
      if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
      const items = [...(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-switch-item]') ?? [])]
      if (!items.length) return
      e.preventDefault()
      const from = items.find(item => item === document.activeElement)
      const next = e.key === 'Home' ? items[0]
        : e.key === 'End' ? items[items.length - 1]
        : from ? nearestItem(items, from, e.key)
        : items[0]
      next?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return <div className="lang-switcher" ref={rootRef}>
    <button
      ref={triggerRef}
      type="button"
      className="switch-course"
      data-sound="tap"
      aria-expanded={open}
      aria-haspopup="menu"
      aria-controls={menuId}
      aria-label={`Switch course (currently ${name})`}
      title="Switch course"
      onPointerEnter={loadMascots}
      onPointerDown={loadMascots}
      onFocus={loadMascots}
      onClick={() => setOpen(v => !v)}
    >
      <ChevronsUpDown size={16}/>
    </button>

    {open && <div id={menuId} ref={panelRef} className="switcher-menu" role="menu" aria-label="Switch course">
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
                    {done > 0 && <span className="switcher-progress" role="img" aria-label={`${done} of ${total} lessons done`}>
                      <i style={{width: `${done / total * 100}%`}}/>
                    </span>}
                  </span>
                </a>
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="switcher-topics" role="group" aria-label="Topics">
        {topics.map(({href, name, Icon}) => (
          <a key={href} href={href} role="menuitem" data-switch-item="" className="switcher-topic" onClick={() => setOpen(false)}>
            <Icon size={17}/>
            <span>{name}</span>
          </a>
        ))}
      </div>

      <a href="/" role="menuitem" data-switch-item="" className="switcher-all" onClick={() => setOpen(false)}>
        <Compass size={16}/>
        All courses
      </a>
    </div>}
  </div>
}
