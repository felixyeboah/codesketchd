import { useState, useEffect, useRef, lazy, Suspense, createContext, useContext, type CSSProperties, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Bookmark, Check, ChevronRight, CirclePlay, LayoutGrid, List, Moon, Play, Search, SquareTerminal, Sun, X } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/caveat'
import '@fontsource-variable/jetbrains-mono'
import { chapterLessons, chapters, findLesson, lessons, pad, type Entry } from './course'
import { ChapterArt, paper } from './ChapterArt'
import Illustration from './Illustration'
import { Lookup } from './Lookup'
import { terms } from './terms'
import './style.css'

const Study = lazy(() => import('./Study'))
const Intro = lazy(() => import('./Intro'))

function useLocal<T>(key: string, fallback: T) {
  const name = 'gosketch-' + key
  const [val, set] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(name) || 'null') ?? fallback }
    catch { return fallback }
  })
  useEffect(() => {
    try { localStorage.setItem(name, JSON.stringify(val)) } catch { /* Keep session state in private browsers. */ }
  }, [name,val])
  return [val,set] as const
}

function useCourse() {
  const [done, setDone] = useLocal<string[]>('done', [])
  const [saved, setSaved] = useLocal<string[]>('saved', [])
  const [last, visit] = useLocal<string>('last', '')
  const [dark, setDark] = useLocal('dark', false)
  const [list, setList] = useLocal('list', false)
  const completed = lessons.filter(l => done.includes(l.id))
  const bookmarks = lessons.filter(l => saved.includes(l.id))
  const next = lessons.find(l => !done.includes(l.id))
  const resume = (!done.includes(last) && findLesson(last)) || next || lessons[0]
  const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]
  return {done, saved, completed, bookmarks, visit, last, resume, dark, setDark, list, setList,
    mark: (id: string) => setDone(prev => toggle(prev, id)),
    save: (id: string) => setSaved(prev => toggle(prev, id))}
}

const Course = createContext<ReturnType<typeof useCourse> | null>(null)
export const useProgress = () => useContext(Course)!
export function Save({lesson}: {lesson: Entry}) {
  const {saved, save} = useProgress()
  const on = saved.includes(lesson.id)
  const label = (on ? 'Remove bookmark for ' : 'Bookmark ') + lesson.title
  return <button className={'icon-btn save' + (on ? ' saved' : '')} aria-label={label} title={label} aria-pressed={on} onClick={() => save(lesson.id)}>
    <Bookmark size={20} fill={on ? 'var(--yellow)' : 'none'}/>
  </button>
}

function Header({page}: {page: string}) {
  const {completed, dark, setDark} = useProgress()
  const percent = completed.length / lessons.length * 100
  const active = ['playground','bookmarks','progress'].includes(page) ? page : 'learn'
  return <header><div className="wrap bar">
    <a className="brand" href="#home"><img src="/gopher.svg" alt=""/>GoSketch</a>
    <nav>
      <a className={active==='learn'?'active':''} href="#path"><BookOpen/>Learn</a>
      <a className={active==='playground'?'active':''} href="#playground"><SquareTerminal/>Playground</a>
      <a className={active==='bookmarks'?'active':''} href="#bookmarks"><Bookmark/>Bookmarks</a>
    </nav>
    <div className="tools">
      <a href="#progress" className="progress-link">
        <span className="ring" style={{background:`conic-gradient(var(--blue) ${percent}%,var(--ring) 0)`}}/>
        My progress
      </a>
      <button className="icon-btn" onClick={()=>setDark(!dark)} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun/>:<Moon/>}</button>
    </div>
  </div></header>
}

function Start() {
  const {resume, completed} = useProgress()
  return <a className="button primary" href={'#lesson/'+resume.id}>{completed.length===lessons.length?'Review lessons':resume.id!==lessons[0].id || completed.length?'Continue learning':'Start learning'} <ArrowRight size={21}/></a>
}

function Hero() {
  const [intro,setIntro] = useState(false)
  return <div className="hero dotted">
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <h1>Learn <span>Go</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
          <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
          <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
        </svg></span></h1>
        <p>Start from scratch with hand-drawn animations, plain English, and real Go code you can run.</p>
        <div className="actions"><Start/><button className="preview" onClick={()=>setIntro(true)}><span><Play size={16} fill="currentColor"/></span>Watch intro</button></div>
      </div>
      <Illustration/>
    </div>
    {intro && <Suspense><Intro close={()=>setIntro(false)}/></Suspense>}
  </div>
}

function LessonList({items, showChapter=true}: {items: Entry[], showChapter?:boolean}) {
  const {done} = useProgress()
  return <div className="lesson-list">
    {items.map(l => <div key={l.id} className="row">
      <a href={'#lesson/'+l.id}>
        <span className={'index ' + (done.includes(l.id)?'completed':'')}>{done.includes(l.id)?<Check aria-label="Completed" size={19}/>:pad(l.index+1)}</span>
        <div>{showChapter && <small>{chapters[l.chapter].title}</small>}<strong>{l.title}</strong></div>
        <ChevronRight className="row-arrow" size={20}/>
      </a>
      <Save lesson={l}/>
    </div>)}
  </div>
}

export function tint(i: number) {
  return {'--wash':paper[i % paper.length]} as CSSProperties
}

function ChapterLink({n}: {n: number}) {
  const {completed} = useProgress()
  const c = chapters[n]
  const count = completed.filter(l => l.chapter===n).length
  return <a className="chapter" style={tint(n)} href={'#chapter/'+(n+1)}>
    <span className="chapter-num">Chapter {pad(n+1)}</span>
    <ArrowUpRight className="corner" size={21}/>
    <ChapterArt index={n}/>
    <div className="chapter-title">
      <h3>{c.title}</h3>
      <span>{count>0 ? `${count} of ${c.lessons.length} completed` : c.lessons.length + ' lessons'}</span>
    </div>
    {count>0 && <progress aria-label={c.title} value={count} max={c.lessons.length}/>}
  </a>
}

function LearningPath({query, setQuery}: {query: string, setQuery:(s:string)=>void}) {
  const {list,setList} = useProgress()
  const search = useRef<HTMLInputElement>(null)
  useEffect(()=>{
    const focus = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement!==search.current && !document.querySelector('dialog[open]')) {
        e.preventDefault()
        search.current?.focus()
        search.current?.scrollIntoView({block:'center'})
      }
    }
    window.addEventListener('keydown',focus)
    return ()=>window.removeEventListener('keydown',focus)
  },[])
  const term = query.toLowerCase().trim()
  const singular = term.length>3 && term.endsWith('s') && !terms.has(term) ? term.slice(0,-1) : term
  const definition = terms.get(query.trim()) || terms.get(singular)
  const matches = term ? lessons.flatMap(l => {
    const fields = [l.title,chapters[l.chapter].title,l.idea,...l.steps,l.code]
    const rank = fields.findIndex(t=>t.toLowerCase().includes(singular))
    return rank<0 ? [] : [{l,rank}]
  }).sort((a,b)=>a.rank-b.rank).map(item=>item.l) : []
  return <section className="wrap path" id="path">
    <div className="path-heading">
      <h2>Learning path</h2>
      <span className="stats">{chapters.length} chapters <b>·</b> {lessons.length} lessons</span>
      <div className="browse"><div className="search"><Search size={19}/><input ref={search} type="text" aria-label="Search lessons" value={query} onKeyDown={e=>{if(e.key==='Escape') setQuery('')}} onChange={e=>setQuery(e.target.value)} placeholder="Search lessons..."/>
        {query?<button aria-label="Clear search" onClick={()=>{setQuery('');search.current?.focus()}}><X size={16}/></button>:<kbd>/</kbd>}
      </div>
      {!term && <div className="views">
        <button aria-label="Grid view" aria-pressed={!list} onClick={()=>setList(false)}><LayoutGrid size={18}/></button>
        <button aria-label="List view" aria-pressed={list} onClick={()=>setList(true)}><List size={21}/></button>
      </div>}</div>
    </div>
    {term && definition && <p className="definition"><code>{query.trim()}</code> {definition} <a href="#reference">Go glossary</a></p>}
    {term ? <><p role="status">{matches.length ? `${matches.length} matching lesson${matches.length===1?'':'s'}` : 'No lessons found. Try “loops”, “slice” or “channels”.'}</p><LessonList items={matches}/></> :
      <div className={list?'grid listing':'grid'}>{chapters.map((c,n)=><ChapterLink n={n} key={c.title}/>)}</div>}
  </section>
}

export function Back({to='#path',children='Learning path'}:{to?:string, children?:ReactNode}) {
  return <a href={to} className="back"><ArrowLeft size={17}/>{children}</a>
}

function ChapterPage({n}:{n:number}) {
  const c = chapters[n]
  const {completed}=useProgress()
  const count=completed.filter(l=>l.chapter===n).length
  return <div className="wrap narrow subpage">
    <Back/>
    <div className="chapter-banner" style={tint(n)}>
      <ChapterArt index={n}/>
      <div><span className="chapter-num">Chapter {pad(n+1)}</span><h1>{c.title}</h1><p>{c.description}</p></div>
    </div>
    <div className="section-head"><h2>Lessons</h2><span>{count} of {c.lessons.length} completed</span></div>
    <LessonList items={chapterLessons(n)} showChapter={false}/>
    {n+1<chapters.length && <div className="end"><a className="button outline" href={'#chapter/'+(n+2)}>Next chapter <ArrowRight size={18}/></a></div>}
  </div>
}

function Library({progress}: {progress:boolean}) {
  const {bookmarks, completed, resume} = useProgress()
  const items = progress ? completed : bookmarks
  return <div className="wrap narrow subpage">
    <Back/>
    <h1>{progress?'My progress':'Bookmarks'}</h1>
    {progress && <div className="summary">
      <h2>{completed.length} of {lessons.length} lessons completed</h2>
      <progress value={completed.length} max={lessons.length} aria-label="Course progress"/>
      <p>{completed.length===lessons.length?'You finished the learning path! Review any lesson whenever you like.':'Up next · '+resume.title}</p>
      <Start/>
    </div>}
    {progress && <h2>Completed lessons</h2>}
    {items.length===0?<div className="empty">
      {progress?<Check/>:<Bookmark/>}
      <h3>{progress?'No completed lessons yet':'Save a lesson for later'}</h3>
      <p>{progress?'Mark a lesson complete to see it here.':'Use the bookmark icon on any lesson to keep it here.'}</p>
      <a href="#path" className="button outline">Browse chapters <ArrowRight size={18}/></a>
    </div>:<LessonList items={items}/>}
    <p className="note">Your progress and bookmarks are stored in this browser.</p>
  </div>
}

function route() {return location.hash.slice(1) || 'home'}

function App() {
  const progress = useCourse()
  const [path,setPath] = useState(route)
  const [query,setQuery] = useState('')
  const [page,param] = path.split('/')
  const chapter = Number(param)-1
  const lesson = findLesson(param)
  const playground = page === 'playground'
  const study = playground || (page === 'lesson' && lesson)
  useEffect(()=>{
    const navigate=()=>setPath(route())
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange', navigate)
  },[])
  useEffect(()=>{
    document.documentElement.dataset.theme = progress.dark ? 'dark' : 'light'
  },[progress.dark])
  useEffect(()=>{
    if (page==='lesson' && lesson) progress.visit(lesson.id)
    if (page==='home') setQuery('')
    if (page==='path') document.getElementById('path')?.scrollIntoView()
    else window.scrollTo(0,0)
    const title = page==='chapter' ? chapters[chapter]?.title : playground ? 'Playground' : lesson?.title ?? ({reference:'Go glossary',bookmarks:'Bookmarks',progress:'My progress'} as Record<string,string>)[page]
    document.title = title ? title+' • GoSketch' : 'GoSketch • Learn Go visually'
  },[path])
  return <Course.Provider value={progress}>
    <Header page={page}/>
    <main>{study ? <Suspense fallback={<div className="wrap subpage">Opening editor…</div>}><Study key={path} lesson={lesson ?? lessons[0]} playground={playground}/></Suspense> :
      page==='reference' ? <div className="wrap narrow subpage"><Back/><Lookup/></div> :
      page==='bookmarks'||page==='progress' ? <Library progress={page==='progress'}/> :
      page==='chapter' && chapters[chapter] ? <ChapterPage n={chapter}/> :
      <><Hero/><LearningPath query={query} setQuery={setQuery}/></>}
    </main>
    <footer className="wrap"><a href="#home">GoSketch</a><a href="#reference">Go glossary</a><a href="https://go.dev/doc/" target="_blank" rel="noreferrer">Go documentation <ArrowUpRight size={15}/></a></footer>
  </Course.Provider>
}

createRoot(document.getElementById('root')!).render(<App/>)
