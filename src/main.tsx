import {SoundButton} from './SoundButton'
import { useState, useEffect, useRef, lazy, Suspense, startTransition, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, ArrowLeftRight, FlaskConical, BookOpen, Bookmark, ChartNoAxesColumn, Check, ChevronRight, LayoutGrid, List, Moon, Play, Search, SquareTerminal, Sun, X } from 'lucide-react'
import '@fontsource-variable/source-sans-3'
import '@fontsource/kalam/latin-700.css'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/caveat'
import '@fontsource-variable/jetbrains-mono'
import {isLanguage, parseRoute, pad} from './route'
import { pageMeta, applyMeta, notFound } from './seo'
import outline from 'virtual:outline'
import type {OutlineLesson} from './outline/source'
import {collectionLesson} from './depth/workshops'
import {loadPack} from './depth/pack'
import {loadCourse} from './courseLoader'
import {loadParser} from './parserLoader'
import {recover} from './loadFailure'
import { ChapterArt, paper } from './ChapterArt'
import {LanguagePortrait} from './LanguagePortrait'
import {Back, Save, useCourse, Course, useProgress} from './progress'
import {firstPage, ownsScroll} from './browserState'
import { Lookup } from './Lookup'
import './style.css'
import Picker from './Picker'
import {CourseStory} from './CourseStory'
import {LanguageSwitcher} from './LanguageSwitcher'
import {chapterTiers} from './roadmap'
import {ProjectPath} from './projects/ProjectPath'
import {Mascot} from './Mascot'
import {preloadable} from './preloadable'
import {ConsentPrompt, ConsentSwitch} from './Consent'
import {CommandPalette, SearchTrigger} from './CommandPalette'
import {track} from './analytics'

const Projects = preloadable(()=>import('./projects/Projects'))
const Study = preloadable(() => import('./Study'))
const Architecture = preloadable(() => import('./architecture/Architecture'))
const Databases = preloadable(() => import('./databases/Databases'))
const Factories = preloadable(() => import('./factories/Factories'))
const AiEngineering = preloadable(() => import('./ai/AiEngineering'))
const Dsa = preloadable(() => import('./dsa/Dsa'))
const Security = preloadable(() => import('./security/Security'))
const GitCourse = preloadable(() => import('./git/GitCourse'))
const Cloud = preloadable(() => import('./cloud/Cloud'))
const Practice = preloadable(() => import('./practice/Practice'))
const ProgressHub = preloadable(() => import('./ProgressHub'))
const Intro = lazy(() => import('./Intro'))

const sections: Record<string, {preload: () => Promise<unknown>}> = {
  architecture: Architecture, databases: Databases, factories: Factories, 'ai-engineering': AiEngineering, dsa: Dsa,
  security: Security, git: GitCourse, cloud: Cloud, practice: Practice, 'progress-hub': ProgressHub,
}

/** Everything a page needs before it can render: its view and, for a language page, that
 *  language's lessons. Runs before hydration, before each navigation and in the prerender. */
export async function preloadParts(path: string) {
  if (!pageMeta(path)) return
  const {language, page} = parseRoute(path)
  if (sections[page]) return void await sections[page].preload()
  if (!isLanguage(path.split('/')[1])) return
  await Promise.all([
    loadCourse(language),
    page === 'lesson' && Promise.all([Study.preload(), loadPack(language), loadParser(language)]),
    page === 'playground' && Study.preload().then(m => m.preloadPlayground()),
    page === 'projects' && Projects.preload(),
  ])
}

function Header({page, param}: {page: string, param?: string}) {
  const {completed, dark, setDark, lessons, mascot, brand, href} = useProgress()
  const percent = completed.length / lessons.length * 100
  const active = ['playground','bookmarks','progress'].includes(page) ? page : 'learn'
  return <header><div className="wrap bar">
    <div className="course-brand"><a className="brand" href={href()}><Mascot src={mascot}/>{brand}</a>
      <LanguageSwitcher page={page} param={param}/></div>
    <nav>
      <a className={active==='learn'?'active':''} href={href('path')}><BookOpen/>Learn</a>
      <a className={active==='playground'?'active':''} href={href('playground')}><SquareTerminal/>Playground</a>
      <a className={active==='bookmarks'?'active':''} href={href('bookmarks')}><Bookmark/>Bookmarks</a>
    </nav>
    <div className="tools">
      <SearchTrigger/>
      <a href={href('progress')} className="progress-link" aria-label="My progress" title="My progress">
        <span className="ring" style={{background:`conic-gradient(var(--blue) ${percent}%,var(--ring) 0)`}}/>
        <ChartNoAxesColumn className="compact-progress"/><span className="progress-text">My progress</span>
      </a>
      <SoundButton/>
      <button className="icon-btn" onClick={()=>setDark(!dark)} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun/>:<Moon/>}</button>
    </div>
  </div></header>
}

function Start() {
  const {resume, completed, href, lessons} = useProgress()
  return <a className="button primary" href={href('lesson/'+resume.id)}>{completed.length===lessons.length?'Review lessons':resume.id!==lessons[0].id || completed.length?'Continue learning':'Start learning'} <ArrowRight size={21}/></a>
}

function Hero() {
  const {language,name}=useProgress()
  const [intro,setIntro] = useState(false)
  return <div className="hero dotted">
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <h1>Learn <span>{name}</span>,<br/><span className="under">visually.<svg viewBox="0 0 330 28" aria-hidden="true">
          <path fill="currentColor" d="M4 17Q100 -3 211 3Q305 6 325 16Q331 21 320 21Q213 8 89 16L8 25Q-2 24 4 17Z"/>
          <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M65 25Q161 11 279 22"/>
        </svg></span></h1>
        <p>Start from scratch with hand‑drawn animations, plain English, and real {name} code you can run.</p>
        <div className="actions"><Start/><button className="preview" onClick={()=>{track('intro_watched');setIntro(true)}}><span><Play size={16} fill="currentColor"/></span>Watch intro</button></div>
      </div>
      <LanguagePortrait language={language}/>
    </div>
    {intro && <Suspense><Intro close={()=>setIntro(false)}/></Suspense>}
  </div>
}

function LessonList({items, showChapter=true}: {items: OutlineLesson[], showChapter?:boolean}) {
  const {done,chapters,href} = useProgress()
  return <div className="lesson-list">
    {items.map(l => <div key={l.id} className="row">
      <a href={href('lesson/'+l.id)}>
        <span className={'index ' + (done.includes(l.id)?'completed':'')}>{done.includes(l.id)?<Check aria-label="Completed" size={19}/>:pad(l.index+1)}</span>
        <div>{showChapter && <small>{chapters[l.chapter].title}</small>}<strong>{l.title}</strong></div>
        <ChevronRight className="row-arrow" size={20}/>
      </a>
      <Save lesson={l}/>
    </div>)}
  </div>
}

function tint(i: number) {
  return {'--wash':paper[i % paper.length]} as CSSProperties
}

function ChapterLink({n}: {n: number}) {
  const {completed,chapterOrder,chapters,href,language} = useProgress()
  const c = chapters[n]
  const count = completed.filter(l => l.chapter===n).length
  return <a className="chapter" style={tint(n)} href={href('chapter/'+(n+1))}>
    <span className="chapter-num">Chapter {pad(chapterOrder.indexOf(n)+1)}</span>
    <ArrowUpRight className="corner" size={21}/>
    <ChapterArt index={n} language={language}/>
    <div className="chapter-title">
      <h3>{c.title}</h3>
      <span>{count>0 ? `${count} of ${c.lessons.length} completed` : c.lessons.length + ' lessons'}</span>
    </div>
    {count>0 && <progress aria-label={c.title} value={count} max={c.lessons.length}/>}
  </a>
}

function LearningPath({query, setQuery}: {query: string, setQuery:(s:string)=>void}) {
  const {list,setList,terms,chapterOrder,chapters,lessons,completed,language,name,href,searchHelp} = useProgress()
  const tiers = chapterTiers[language]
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
    {term && definition && <p className="definition"><code>{query.trim()}</code> {definition} <a href={href('reference')}>{name} glossary</a></p>}
    {term ? <><p role="status">{matches.length ? `${matches.length} matching lesson${matches.length===1?'':'s'}` : `No matching chapter lessons. Try ${searchHelp}.`}</p><LessonList items={matches}/></> :
      <div className="path-tiers">
        {tiers.map((tier, idx) => {
          const slice = chapterOrder.slice(tier.start, tier.end)
          const tierLessons = lessons.filter(l => slice.includes(l.chapter))
          const tierDone = completed.filter(l => slice.includes(l.chapter)).length
          return <div key={tier.id} className={'path-tier ' + tier.id} id={'tier-' + tier.id}>
            <div className="path-tier-head">
              <span className={'tier-pill ' + tier.id}>0{idx + 1} · {tier.label}</span>
              <p>{tier.note}</p>
              <span className="path-tier-count">{tierDone > 0 ? `${tierDone} of ${tierLessons.length} lessons done` : `${slice.length} chapters · ${tierLessons.length} lessons`}</span>
            </div>
            <div className={list ? 'grid listing' : 'grid'}>{slice.map(n => <ChapterLink n={n} key={n}/>)}</div>
          </div>
        })}
      </div>}
    <ProjectPath term={singular}/>
  </section>
}

function ChapterPage({n}:{n:number}) {
  const {completed,chapterOrder,chapters,chapterLessons,href,language}=useProgress()
  const c = chapters[n]
  const next=chapterOrder[chapterOrder.indexOf(n)+1]
  const chapterLab=outline.languages[language].chapters[n].lab
  const lab=chapterLab?.id
  const memory=lab===collectionLesson[language]
  const count=completed.filter(l=>l.chapter===n).length
  return <div className="wrap narrow subpage">
    <Back/>
    <div className="chapter-banner" style={tint(n)}>
      <ChapterArt index={n} language={language}/>
      <div><span className="chapter-num">Chapter {pad(chapterOrder.indexOf(n)+1)}</span><h1>{c.title}</h1><p>{c.description}</p></div>
    </div>
    <div className="section-head"><h2>Lessons</h2><span>{count} of {c.lessons.length} completed</span></div>
    <LessonList items={chapterLessons(n)} showChapter={false}/>
    {lab && <a className="chapter-lab" href={href('lesson/'+lab+(memory?'/memory':'/repair'))}>
      <FlaskConical size={24}/>
      <span><small>{memory?(language==='html-css'?'Box model lab':language==='typescript'?'Narrowing lab':'Memory lab'):'Bug hunt'}</small>
        {memory?(language==='html-css'?'Inside a CSS box':language==='javascript'?'Two variables, one array':language==='typescript'?'Watch TypeScript narrow a union':language==='csharp'?'Value types vs reference types':language==='cpp'?'Stack values, references & unique ownership':language==='zig'?'Explicit allocators & defer':language==='python'?'Two names, one list':language==='rust'?'Inside a vector':'Inside a slice'):chapterLab!.title.replaceAll('`','')}</span>
      <ArrowRight size={20}/>
    </a>}
    {next===undefined && <ProjectPath/>}
    {next!==undefined && <div className="end"><a className="button outline" href={href('chapter/'+(next+1))}>Next chapter <ArrowRight size={18}/></a></div>}
  </div>
}

function Library({progress}: {progress:boolean}) {
  const {bookmarks, completed, resume, lessons, href} = useProgress()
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
      <a href={href('path')} className="button outline">Browse chapters <ArrowRight size={18}/></a>
    </div>:<LessonList items={items}/>}
    {progress && <ProjectPath/>}
    <p className="note">Your progress and bookmarks are stored in this browser.</p>
  </div>
}

const route = () => location.pathname
const appPath = /^\/(?:(?:go|rust|python|html-css|javascript|typescript|csharp|cpp|zig|architecture|databases|factories|ai-engineering|dsa|security|cloud|git|practice|progress)(?:\/.*)?)?$/

function NotFound() {
  return <main className="wrap narrow subpage"><div className="empty">
    <h1>Page not found</h1>
    <p>This page doesn’t exist. Pick a language to keep learning.</p>
    <a className="button primary" href="/">Choose a language <ArrowRight size={18}/></a>
  </div></main>
}

export function App({url}: {url?: string}) {
  // The build renders each page from its URL; the browser reads its own.
  const [path,setPath] = useState(()=>url ?? route())
  const [query,setQuery] = useState('')
  const meta = pageMeta(path)
  const {language,page,param,section}=parseRoute(path)
  const progress = useCourse(language)
  const {lessons, name, docs, href} = progress
  const picker = page==='languages'
  const arch = page==='architecture'
  const dbs = page==='databases'
  const fact = page==='factories'
  const ai = page==='ai-engineering'
  const dsa = page==='dsa'
  const sec = page==='security'
  const cld = page==='cloud'
  const prac = page==='practice'
  const hub = page==='progress-hub'
  const chapter = Number(param)-1
  const lesson = page==='lesson' && meta ? progress.findLesson(param ?? null) : undefined
  const playground = page === 'playground'
  const study = playground || (page === 'lesson' && lesson)
  useEffect(()=>{
    // Load first, then switch, so the current page stays up meanwhile. The latest click wins.
    const navigate=()=>{
      firstPage.first=false
      const to=route()
      preloadParts(to).then(()=>{ if(to===route()) startTransition(()=>setPath(to)) }, recover)
    }
    // Same-origin app links update history in place instead of reloading the page.
    const follow=(e:MouseEvent)=>{
      if (e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a=(e.target as Element | null)?.closest?.('a')
      if (!a || a.hasAttribute('download') || (a.target && a.target!=='_self')) return
      const to=new URL(a.href, location.href)
      if (to.origin!==location.origin || !appPath.test(to.pathname)) return
      e.preventDefault()
      if (to.pathname!==location.pathname) history.pushState(null,'',to.pathname)
      navigate()
    }
    window.addEventListener('popstate',navigate)
    document.addEventListener('click',follow)
    return ()=>{window.removeEventListener('popstate',navigate); document.removeEventListener('click',follow)}
  },[])
  useEffect(()=>{
    document.documentElement.dataset.theme = progress.dark ? 'dark' : 'light'
  },[progress.dark])
  useEffect(()=>{
    document.documentElement.dataset.language = picker || arch || dbs || fact || ai || dsa || sec || cld || prac || hub ? '' : language
    document.querySelector('link[rel=icon]')?.setAttribute('href',picker || arch || dbs || fact || ai || dsa || sec || cld || prac || hub ?'/notebook.svg':progress.mascot)
    if (page==='lesson' && lesson) progress.visit(lesson.id)
    if (page==='home' || picker) setQuery('')
    if (page==='path') { if (ownsScroll()) document.getElementById('path')?.scrollIntoView() }
    else if (!firstPage.first) window.scrollTo(0,0)
    applyMeta(meta ?? notFound)
  },[path])
  return <Course.Provider value={progress}>
    {!meta ? <NotFound/> : picker ? <Picker/> : hub ? <Suspense fallback={<div className="wrap subpage">Opening My Progress…</div>}><ProgressHub/></Suspense> : prac ? <Suspense fallback={<div className="wrap subpage">Opening Practice Arena…</div>}><Practice/></Suspense> : arch ? <Suspense fallback={<div className="wrap subpage">Opening Systems Architecture…</div>}><Architecture topicId={param}/></Suspense> : dbs ? <Suspense fallback={<div className="wrap subpage">Opening Databases…</div>}><Databases topicId={param} lessonParam={section}/></Suspense> : fact ? <Suspense fallback={<div className="wrap subpage">Opening Software Factories…</div>}><Factories topicId={param}/></Suspense> : ai ? <Suspense fallback={<div className="wrap subpage">Opening AI Engineering…</div>}><AiEngineering topicId={param}/></Suspense> : dsa ? <Suspense fallback={<div className="wrap subpage">Opening Visual DSA…</div>}><Dsa topicId={param}/></Suspense> : sec ? <Suspense fallback={<div className="wrap subpage">Opening Security &amp; Cryptography…</div>}><Security topicId={param}/></Suspense> : page==='git' ? <Suspense fallback={<div className="wrap subpage">Opening Git…</div>}><GitCourse key={path} id={param}/></Suspense> : cld ? <Suspense fallback={<div className="wrap subpage">Opening Cloud &amp; Networking…</div>}><Cloud topicId={param}/></Suspense> : <>
    <Header page={page} param={param}/>
    <main>{study ? <Suspense fallback={<div className="wrap subpage">Opening editor…</div>}><Study key={path} lesson={lesson ?? lessons[0]} playground={playground} section={section}/></Suspense> :
      page==='projects' ? <Suspense fallback={<div className="wrap subpage">Opening the café…</div>}><Projects key={language} stage={param} section={section}/></Suspense> :
      page==='reference' ? <div className="wrap narrow subpage"><Back/><Lookup/></div> :
      page==='bookmarks'||page==='progress' ? <Library progress={page==='progress'}/> :
      page==='chapter' ? <ChapterPage n={chapter}/> :
      <><Hero/><CourseStory key={language}/><LearningPath query={query} setQuery={setQuery}/></>}
    </main>
    <footer className="wrap"><a href="/"><ArrowLeftRight size={16}/> Switch language</a><a href={href('reference')}>{name} glossary</a><a href={docs} target="_blank" rel="noreferrer">{name} documentation <ArrowUpRight size={15}/></a><ConsentSwitch/></footer></>}
    <CommandPalette/>
    <ConsentPrompt/>
  </Course.Provider>
}

