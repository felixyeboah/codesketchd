import { Sparks, celebrate } from './Sparks'
import {useState, useEffect, createContext, useContext, type ReactNode} from 'react'
import {ArrowLeft, Bookmark} from 'lucide-react'
import {findLesson, lessons, type Entry} from './course'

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

export function useCourse() {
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

export const Course = createContext<ReturnType<typeof useCourse> | null>(null)
export const useProgress = () => useContext(Course)!
export function Save({lesson}: {lesson: Entry}) {
  const {saved, save} = useProgress()
  const on = saved.includes(lesson.id)
  const label = (on ? 'Remove bookmark for ' : 'Bookmark ') + lesson.title
  return <button className={'icon-btn save' + (on ? ' saved' : '')} aria-label={label} title={label} aria-pressed={on} onClick={e=>{if(!on) celebrate(e);save(lesson.id)}}>
    <Sparks><Bookmark size={20} fill={on ? 'var(--yellow)' : 'none'}/></Sparks>
  </button>
}

export function Back({to='#path',children='Learning path'}:{to?:string, children?:ReactNode}) {
  return <a href={to} className="back"><ArrowLeft size={17}/>{children}</a>
}
