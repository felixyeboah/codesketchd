import { Sparks, celebrate } from './Sparks'
import {useEffect, useRef, createContext, useContext, type ReactNode} from 'react'
import {ArrowLeft, Bookmark} from 'lucide-react'
import {hrefFor, type Language} from './route'
import outline from 'virtual:outline'
import type {OutlineLesson} from './outline/source'
import {loadedCourse, type FullCourse} from './courseLoader'
import {useBrowserValue} from './browserState'
import {track} from './analytics'

function useLocal<T>(key: string, fallback: T) {
  const name = 'gosketch-' + key
  const [val, set] = useBrowserValue<T>(() => {
    try { return JSON.parse(localStorage.getItem(name) || 'null') ?? fallback }
    catch { return fallback }
  }, fallback)
  // The first run holds the build-time default, not a choice: don't overwrite storage with it.
  const loaded = useRef(false)
  useEffect(() => {
    if (!loaded.current) { loaded.current = true; return }
    try { localStorage.setItem(name, JSON.stringify(val)) } catch { /* Keep session state in private browsers. */ }
  }, [name,val])
  return [val,set] as const
}

function useTrack(language:Language) {
  // Progress needs only ids and titles, so every language can be counted without its lessons.
  const {lessons} = outline.languages[language]
  const prefix = language==='go' ? '' : language+'-'
  const [done, setDone] = useLocal<string[]>(prefix+'done', [])
  const [saved, setSaved] = useLocal<string[]>(prefix+'saved', [])
  const [last, visit] = useLocal<string>(prefix+'last', '')
  const completed = lessons.filter(l => done.includes(l.id))
  const bookmarks = lessons.filter(l => saved.includes(l.id))
  const next = lessons.find(l => !done.includes(l.id))
  const resume = (!done.includes(last) && lessons.find(l => l.id === last)) || next || lessons[0]
  const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]
  return {done, saved, completed, bookmarks, visit, last, resume,
    mark: (id: string) => setDone(prev => toggle(prev, id)),
    save: (id: string) => setSaved(prev => toggle(prev, id))}
}

export function useCourse(language:Language) {
  const [soundOn,setSoundOn] = useLocal('sounds',true)
  const [dark, setDark] = useLocal('dark', false)
  const [list, setList] = useLocal('list', false)
  const go = useTrack('go')
  const rust = useTrack('rust')
  const python = useTrack('python')
  const web = useTrack('html-css')
  const javascript = useTrack('javascript')
  const typescript = useTrack('typescript')
  const csharp = useTrack('csharp')
  const cpp = useTrack('cpp')
  const zig = useTrack('zig')
  const tracks = {go, rust, python, 'html-css': web, javascript, typescript, csharp, cpp, zig}
  // Section pages and the homepage show no lessons, so they run on the outline alone.
  // App loads the full course before it renders any page under /go, /rust and so on.
  const course = loadedCourse(language) ?? outline.languages[language] as unknown as FullCourse
  return {
    ...course, ...tracks[language], language, tracks, soundOn, setSoundOn, dark, setDark, list, setList,
    href:(path='')=>hrefFor(language,path)
  }
}

export const Course = createContext<ReturnType<typeof useCourse> | null>(null)
export const useProgress = () => useContext(Course)!
export function Save({lesson}: {lesson: Pick<OutlineLesson, 'id' | 'title'>}) {
  const {saved, save} = useProgress()
  const on = saved.includes(lesson.id)
  const label = (on ? 'Remove bookmark for ' : 'Bookmark ') + lesson.title
  return <button className={'icon-btn save' + (on ? ' saved' : '')} aria-label={label} title={label} aria-pressed={on} onClick={e=>{if(!on){celebrate(e);track('bookmark_added')};save(lesson.id)}}>
    <Sparks><Bookmark size={20} fill={on ? 'var(--yellow)' : 'none'}/></Sparks>
  </button>
}

export function Back({to='path',children='Learning path'}:{to?:string, children?:ReactNode}) {
  const {href}=useProgress()
  return <a href={href(to)} className="back"><ArrowLeft size={17}/>{children}</a>
}
